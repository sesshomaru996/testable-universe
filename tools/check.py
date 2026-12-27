#!/usr/bin/env python3
"""Reads every hypothesis, computes every label, and fails on a broken rule.
   python tools/check.py            check everything
   python tools/check.py --base HEAD   also protect registrations and results in HEAD
   python tools/check.py --lock H-0001   print the lock line for a hypothesis being registered"""
import argparse, json, math, re, subprocess, sys, yaml
from common import ROOT, TYPED, fingerprint, hypotheses, load, page

NEED = ['id', 'version', 'rules', 'stage', 'title', 'topic', 'level', 'author', 'claim', 'baseline', 'links', 'tests']
TEST_NEED = ['id', 'run', 'applies_to', 'bridge', 'data', 'data_known_before', 'fitted', 'sanity', 'statistic',
             'refuted_if', 'compatible_if', 'tolerance', 'not_covered']
LINKS = {'cites', 'extends', 'corrects', 'disputes', 'competes_with', 'uses_model_of', 'supersedes'}
CARRY = {'extends', 'uses_model_of'}          # a change in the base reaches these

def limit(rule):
    op, number = re.match(r'\s*(>=|<)\s*([\d.e+-]+)$', rule).groups(); number = float(number)
    return (lambda q: q >= number) if op == '>=' else (lambda q: q < number)

def lock_of(h):
    """Covers the claim, the baseline and every test condition, not the commands that run them."""
    tests = [{k: v for k, v in t.items() if k not in ('run', 'rewrites')} for t in h['tests']]
    body = json.dumps([h['version'], h['claim'], h['baseline'], tests], sort_keys=True, ensure_ascii=False, default=str)
    return f"{h['version']}:{fingerprint(body)}"

def finite(v):
    try: return type(v) in (int, float) and math.isfinite(v)
    except OverflowError: return False

def results(h, err=None):
    ids = [t.get('id') for t in h['tests']]
    for p in sorted((h['dir'] / 'results').glob('*.json')):
        try:
            r = json.loads(p.read_text(encoding='utf-8'))
            if not isinstance(r, dict): raise ValueError('expected an object')
            if r.get('test') not in ids: raise ValueError(f"unknown test {r.get('test')}")
            if not r.get('version'): raise ValueError('no version')
            for k in ('value', 'sanity'):
                if not finite(r.get(k)): raise ValueError(f'expected finite {k}')
            if not finite(r.get('gain_over_baseline', 0)): raise ValueError('expected finite gain_over_baseline')
            yield r
        except ValueError as e:
            if err is not None: err.append(f"{h['id']} {p.name}: {e}")

def runs(h, t): return [r for r in results(h) if r['test'] == t['id']]

def sane(r, t): return abs(r['sanity'] - t['sanity']['published']) <= t['sanity']['error']

def verdict(h, t):
    every = runs(h, t); now = [r for r in every if r['version'] == h['version']]
    if not every: return 'not run'
    if not now: return 'needs rerun'
    if not all(sane(r, t) for r in now): return 'void: sanity check failed'
    values = sorted(r['value'] for r in now)
    if values[-1] - values[0] > t['tolerance']: return 'void: runs disagree'
    middle = values[len(values) // 2]; gain = min(r.get('gain_over_baseline', 0) for r in now)
    if t['data_known_before'] == 'unseen' and 'beats_baseline_if' in t and limit(t['beats_baseline_if'])(gain):
        return 'beats the baseline on unseen data'
    if limit(t['refuted_if'])(middle): return 'refuted'
    return 'compatible, not proven' if limit(t['compatible_if'])(middle) else 'undecided'

def human(r):
    runner = r.get('runner'); name = runner.get('human') if isinstance(runner, dict) else None
    return name.strip().casefold() if isinstance(name, str) else ''

def model_label(h):
    label = 0; authors = {h['author']['human'].strip().casefold()}
    if (h['id'], h['version']) == ('H-0001', '1.0.0'): authors.add('@owner')  # original runner name
    for t in h['tests']:
        now = [r for r in runs(h, t) if r['version'] == h['version'] and sane(r, t)]
        own = [r['value'] for r in now if human(r) in authors]
        if not own: continue
        label = max(label, 1)
        for r in now:
            if r.get('independent_of_author') is not True or not human(r) or human(r) in authors: continue
            if any(abs(r['value'] - v) > t['tolerance'] for v in own): continue
            code = r.get('code')
            if r.get('rewritten') is True and isinstance(code, str) and code.split() and code.split() != t['run'].split():
                return 'M3 rewritten by someone else'
            label = 2
    return ('M0 no runs', 'M1 runs, author only', 'M2 rerun by someone else')[label]

def base_changed(h, H, seen=()):
    if h['id'] in seen: return ['circular links']
    out = []
    for l in h['links']:
        i, _, v = l['to'].partition('@'); base = H.get(i)
        if base and l['type'] in CARRY:
            if v != base['version']: out.append(f"{i} moved from {v} to {base['version']}")
            if any(verdict(base, t) == 'refuted' for t in base['tests']): out.append(f'{i} has a refuted test')
            out += base_changed(base, H, seen + (h['id'],))
    return out

def version(h):
    v = str(h.get('version'))
    if re.fullmatch(r'[0-9]+\.[0-9]+\.[0-9]+', v): return tuple(map(int, v.split('.')))

def history(H, base):
    def git(*args): return subprocess.check_output(['git', *args], cwd=ROOT)
    if not base or base.startswith('-'): sys.exit('invalid --base ref')
    err = []
    for path in git('ls-tree', '-rz', '--name-only', base, '--', 'hypotheses').decode().split('\0'):
        if re.fullmatch(r'hypotheses/[^/]+/results/[^/]+\.json', path):
            p = ROOT / path
            if not p.is_file() or p.read_bytes() != git('show', f'{base}:{path}'): err.append(f'{path}: result changed or deleted')
        elif re.fullmatch(r'hypotheses/[^/]+/hypothesis\.yml', path):
            old = yaml.safe_load(git('show', f'{base}:{path}'))
            if old['stage'] == 'draft': continue
            i = old['id']; h = H.get(i)
            if not h: err.append(f'{i}: registered hypothesis disappeared'); continue
            if h.get('stage') == 'draft': err.append(f'{i}: went back to draft')
            current, previous = version(h), version(old)
            if not current: continue
            if current < previous: err.append(f'{i}: version went down')
            if current == previous:
                if h.get('registered_on') != old.get('registered_on'): err.append(f'{i}: registered_on changed')
                if all(k in h for k in NEED) and lock_of(h) != lock_of(old): err.append(f'{i}: registered content changed without a new version')
    return err

def problems(H, root=ROOT):
    err = []; cat = load(root / 'catalogue/catalogue.yml')
    topics, levels = {t['id'] for t in cat['topics']}, {l['id'] for l in cat['levels']}
    for h in H.values():
        n = h.get('id') or h['dir'].name
        missing = [k for k in NEED if k not in h]
        for t in h.get('tests') or []: missing += [f"{t.get('id')}.{k}" for k in TEST_NEED if k not in t]
        if missing: err.append(f"{n}: missing {', '.join(missing)}"); continue
        if h['stage'] not in ('draft', 'registered', 'closed'): err.append(f'{n}: unknown stage')
        if not version(h): err.append(f'{n}: version must be x.y.z')
        ids = [t['id'] for t in h['tests']]
        for i in ids:
            if not re.fullmatch(r'T[0-9]', str(i)): err.append(f'{n}: invalid test id {i}')
            if ids.count(i) > 1: err.append(f'{n}: duplicate test id {i}')
        list(results(h, err))
        if not h['dir'].name.startswith(n + '-'): err.append(f'{n}: folder name must start with {n}-')
        if h['topic'] not in topics: err.append(f"{n}: topic {h['topic']} is not in catalogue.yml")
        if h['level'] not in levels: err.append(f"{n}: level {h['level']} is not in catalogue.yml")
        if not h['tests'] and not h.get('why_not_testable'): err.append(f'{n}: no test, and why_not_testable is empty')
        if h['stage'] == 'registered' and h.get('lock') != lock_of(h):
            err.append(f'{n}: claim or tests differ from what was registered. Make a new version, then: check.py --lock {n}')
        for l in h['links']:
            if l['type'] not in LINKS: err.append(f"{n}: unknown link type {l['type']}")
            if l['to'].partition('@')[0] not in H: err.append(f"{n}: links to {l['to']}, which does not exist")
        if not (h['dir'] / 'index.en.md').exists(): err.append(f'{n}: index.en.md is missing')
        for p in sorted(h['dir'].glob('index.*.md')):
            typed = TYPED.findall(page(p)[1])
            if typed: err.append(f'{n} {p.name}: numbers typed in the text {typed}, call them as {{{{T1.name}}}}')
    return err

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('--base'); a.add_argument('--lock'); a = a.parse_args()
    try: H = hypotheses()
    except ValueError as e: sys.exit(str(e))
    if a.lock: print(f'lock: "{lock_of(H[a.lock])}"'); sys.exit()
    err = problems(H)
    if a.base is not None:
        try: err += history(H, a.base)
        except subprocess.CalledProcessError: sys.exit(f'cannot read base {a.base}')
    if not any('missing' in e for e in err):
        for h in H.values():
            print(f"\n{h['id']}@{h['version']}  {h['title']}\n  model: {model_label(h)}")
            for t in h['tests']:
                scope = ' (about the model only)' if t.get('about') == 'model' else ''
                print(f"  {t['id']}: {verdict(h, t)}{scope}   (runs: {[r['value'] for r in runs(h, t)]}, data known before: {t['data_known_before']})")
            if not h['tests']: print('  not testable yet:', h['why_not_testable'])
            for x in base_changed(h, H): print('  base changed:', x)
            for o in H.values():
                for l in o['links']:
                    if l['to'].partition('@')[0] == h['id']: print(f"  linked from {o['id']} ({l['type']})")
    print('\nerrors:', 'none' if not err else ''); [print(' -', e) for e in err]; sys.exit(bool(err))
