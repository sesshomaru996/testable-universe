#!/usr/bin/env python3
"""Reads every hypothesis, computes every label, and fails on a broken rule.
   python tools/check.py            check everything
   python tools/check.py --lock H-0001   print the lock line for a hypothesis being registered"""
import json, re, sys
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

def runs(h, t):
    every = (json.loads(p.read_text(encoding='utf-8')) for p in sorted((h['dir'] / 'results').glob('*.json')))
    return [r for r in every if r['test'] == t['id']]

def verdict(h, t):
    every = runs(h, t); now = [r for r in every if r['version'] == h['version']]
    if not every: return 'not run'
    if not now: return 'needs rerun'
    if any(abs(r['sanity'] - t['sanity']['published']) > t['sanity']['error'] for r in now): return 'void: sanity check failed'
    values = sorted(r['value'] for r in now)
    if values[-1] - values[0] > t['tolerance']: return 'void: runs disagree'
    middle = values[len(values) // 2]; gain = min(r.get('gain_over_baseline', 0) for r in now)
    if t['data_known_before'] == 'unseen' and 'beats_baseline_if' in t and limit(t['beats_baseline_if'])(gain):
        return 'beats the baseline on unseen data'
    if limit(t['refuted_if'])(middle): return 'refuted'
    return 'compatible, not proven' if limit(t['compatible_if'])(middle) else 'undecided'

def model_label(h):
    every = [r for t in h['tests'] for r in runs(h, t)]; others = [r for r in every if r['independent_of_author']]
    if any(r.get('rewritten') for r in others): return 'M3 rewritten by someone else'
    return 'M2 rerun by someone else' if others else 'M1 runs, author only' if every else 'M0 no runs'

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

def problems(H, root=ROOT):
    err = []; cat = load(root / 'catalogue/catalogue.yml')
    topics, levels = {t['id'] for t in cat['topics']}, {l['id'] for l in cat['levels']}
    for h in H.values():
        n = h.get('id') or h['dir'].name
        missing = [k for k in NEED if k not in h]
        for t in h.get('tests') or []: missing += [f"{t.get('id')}.{k}" for k in TEST_NEED if k not in t]
        if missing: err.append(f"{n}: missing {', '.join(missing)}"); continue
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
    H = hypotheses()
    if sys.argv[1:2] == ['--lock']: print(f'lock: "{lock_of(H[sys.argv[2]])}"'); sys.exit()
    err = problems(H)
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
