#!/usr/bin/env python3
"""Reads every hypothesis, computes every label, and fails on a broken rule.
   python tools/check.py            check everything
   python tools/check.py --base HEAD   also protect registrations and results in HEAD
   python tools/check.py --lock H-0001   print the lock line for a hypothesis being registered"""
import datetime, argparse, json, math, re, subprocess, sys, yaml
from common import CALL, ROOT, read, TYPED, fingerprint, hypotheses, load, page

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

def middle_value(now):
    values = sorted(r['value'] for r in now)
    return values[len(values) // 2] if values else None

def verdict(h, t, get_runs=runs):
    every = get_runs(h, t); now = [r for r in every if r['version'] == h['version']]
    if not every: return 'not run'
    if not now: return 'needs rerun'
    if not all(sane(r, t) for r in now): return 'void: sanity check failed'
    values = [r['value'] for r in now]
    if max(values) - min(values) > t['tolerance']: return 'void: runs disagree'
    middle = middle_value(now); gain = min(r.get('gain_over_baseline', 0) for r in now)
    if t['data_known_before'] == 'unseen' and 'beats_baseline_if' in t and limit(t['beats_baseline_if'])(gain):
        return 'beats the baseline on unseen data'
    if limit(t['refuted_if'])(middle): return 'refuted'
    return 'compatible, not proven' if limit(t['compatible_if'])(middle) else 'undecided'

def human(r):
    runner = r.get('runner'); name = runner.get('human') if isinstance(runner, dict) else None
    return name.strip().casefold() if isinstance(name, str) else ''

def model_label(h, get_runs=runs):
    label = 0; authors = {h['author']['human'].strip().casefold()}
    if (h['id'], h['version']) == ('H-0001', '1.0.0'): authors.add('@owner')  # original runner name
    for t in h['tests']:
        now = [r for r in get_runs(h, t) if r['version'] == h['version'] and sane(r, t)]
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

HEADINGS = ['Short answer', 'The idea, step by step', 'Next to the other hypotheses', 'What would settle it',
            'Where I lean', 'What changed on this page', 'Limits of this page', 'Read next']

def counted_value(text):
    roots = [json.loads(line)['root'] for line in text.splitlines() if line.strip()]
    if not all(map(finite, roots)): raise ValueError('invalid root')
    return f'{sum(x > 0 for x in roots)}/{len(roots)}'

def facts(root=ROOT, err=None):
    """Validate shared facts and resolve counts inside the repository."""
    out = {}
    def report(message):
        if err is None: raise ValueError(message)
        err.append(f'knowledge/facts.yml: {message}')
    try: rows = load(root / 'knowledge/facts.yml')
    except (OSError, yaml.YAMLError) as e: report(str(e)); return out
    if not isinstance(rows, list): report('expected a list'); return out
    def text(v): return isinstance(v, str) and v.strip()
    def pair(v): return isinstance(v, dict) and all(text(v.get(c)) for c in ('en','vi'))
    seen = set()
    for n, f in enumerate(rows, 1):
        i = f.get('id') if isinstance(f, dict) else None
        if not text(i) or not re.fullmatch('[a-z][a-z0-9_]*', i): report(f'row {n}: invalid id'); continue
        if i in seen: report(f'{i}: duplicate id'); continue
        seen.add(i)
        if f.get('kind') not in ('measured','derived','simulated'): report(f'{i}: invalid kind')
        if not pair(f.get('what')): report(f'{i}: what needs en and vi')
        if 'count' in f:
            try:
                if 'value' in f or not text(f['count']): raise ValueError('expected count instead of value')
                p = (root / f['count']).resolve()
                if not p.is_relative_to(root.resolve()) or not p.is_file(): raise ValueError('expected a file inside the repository')
                if p.name.lower().startswith('.env'): raise ValueError('not a run file')
                f['value'] = counted_value(read(p))
            except (OSError, RuntimeError, KeyError, TypeError, ValueError) as e:
                report(f'{i}: invalid count: {e}'); continue
        else:
            if not (text(f.get('value')) or finite(f.get('value'))): report(f'{i}: missing value')
            if not pair(f.get('unit')): report(f'{i}: unit needs en and vi')
            s = f.get('source')
            if not (isinstance(s, dict) and text(s.get('name')) and text(s.get('url')) and
                    re.fullmatch(r'https://[^\s/]+(?:/\S*)?|H-[0-9]{4}', s['url'])): report(f'{i}: invalid source name or url')
            try:
                date = str(f.get('read'))
                if date != datetime.date.fromisoformat(date).isoformat(): raise ValueError
            except ValueError: report(f'{i}: invalid read date')
        out[i] = f
    return out

def problems(H, root=ROOT):
    from translations import call
    err = []; shared = facts(root, err); cat = load(root / 'catalogue/catalogue.yml')
    for i, f in shared.items():
        source = f.get('source')
        url = source.get('url') if isinstance(source, dict) else None
        if isinstance(url, str) and url.startswith('H-') and url not in H: err.append(f'{i}: unknown source {url}')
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
            body = page(p)[1]; where = f'{n} {p.name}'
            if len(body.split()) > 6000: err.append(f'{where}: more than 6000 words')
            if p.name == 'index.en.md' and h['stage'] == 'registered':
                headings = iter(re.findall(r'^##[ \t]+(.+?)\s*$', body, re.M))
                for title in HEADINGS:
                    if title not in headings: err.append(f'{where}: missing or out of order: {title}'); break
            for name in sorted(set(CALL.findall(body))):
                try: call(h, name, p.name[6:-3], shared)
                except (KeyError, TypeError, IndexError): err.append(f'{where}: unknown call {{{{{name}}}}}')
            typed = TYPED.findall(re.sub(r'https?://[^\s)>\]]+', '', body))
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
