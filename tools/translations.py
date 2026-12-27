#!/usr/bin/env python3
"""The language contract, as code. docs/LANGUAGES.md explains it.
   python tools/translations.py status            what is missing, outdated or unchecked, per language
   python tools/translations.py check             check every translation in the repository
   python tools/translations.py check FILE.json   check one submission (same shape as POST /v1/translations)
   python tools/translations.py stamp vi H-0001   record that vi was made from today's English text
   python tools/translations.py api OUT_DIR       write the read-only API as plain files"""
import json, pathlib, re, sys
from common import CALL, ROOT, TYPED, dump, fingerprint, hypotheses, languages, load, page, read, write
from check import facts, sane, base_changed, model_label, runs, verdict

LINK = re.compile(r'https?://[^\s)>\]]+'); HEAD = re.compile(r'^#{1,4} ', re.M); BOLD = re.compile(r'\*\*[^*]+\*\*')
CODE = re.compile(r'`[^`]+`'); HTML = re.compile(r'<\s*/?\s*[a-zA-Z!]'); HIDDEN = re.compile('[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]')
SLOT = re.compile(r'\{[a-z]+\}'); AI = re.compile(r'\b(ai|claude|gpt|gemini|copilot|llama|bot|deepl)\b', re.I)

DEST = re.compile(r'(?:\]\(\s*|^ {0,3}\[[^\]\n]+\]:\s*)(<[^>\n]*>|(?:\\.|[^\s()\\]|\([^()]*\))*)', re.M)
INTEGER = re.compile(r'\b\d+\b')

def compare(source, text):
    """Everything a machine can say about a translation without knowing the language."""
    err = []
    for name, rule in (('number calls', CALL), ('links', LINK), ('links', DEST), ('commands', CODE)):
        a, b = sorted(rule.findall(source)), sorted(rule.findall(text))
        if a != b: err.append(f'{name} differ: expected {a}, got {b}')
    def integers(s): return sorted(INTEGER.findall(LINK.sub(' ', CALL.sub(' ', CODE.sub(' ', s)))))
    if integers(source) != integers(text): err.append('standalone integers differ')
    if len(HEAD.findall(source)) != len(HEAD.findall(text)): err.append('the number of headings differs')
    if len(BOLD.findall(source)) != len(BOLD.findall(text)): err.append('the number of bold labels differs')
    typed = TYPED.findall(LINK.sub('', CODE.sub('', text)))
    if typed: err.append(f'numbers typed in the text: {typed}')
    if HTML.search(text): err.append('HTML is not allowed')
    if HIDDEN.search(text): err.append('hidden characters are not allowed')
    if not .4 <= len(text.strip()) / max(1, len(source.strip())) <= 2.5: err.append('far shorter or longer than the original')
    return err

def check_submission(s, root=ROOT):
    """One translation of one page or of the interface. Returns a list of problems; empty means it may go to a reviewer."""
    need = {'language', 'target', 'source_hash', 'text', 'translated_by', 'checked_by'}
    if set(s) != need: return [f'fields must be exactly {sorted(need)}']
    lang = languages(root).get(s['language'])
    if not lang: return [f"language {s['language']} is not open. Someone has to offer to keep it first"]
    if lang['role'] == 'source': return ['English is the source. Change it in the repository, not as a translation']
    H = hypotheses(root)
    if s['target'] == 'ui': source = read(root / 'i18n/en/ui.json')
    elif s['target'] in H: source = page(H[s['target']]['dir'] / 'index.en.md')[1]
    else: return [f"target {s['target']} does not exist"]
    err = []
    if s['source_hash'] != fingerprint(source): err.append('made from an older English text. Fetch the current one and try again')
    who = s['translated_by'] if isinstance(s['translated_by'], dict) else {}
    if not re.fullmatch(r'@[\w-]+', str(who.get('human', ''))): err.append('translated_by.human must be a person, written @name')
    if s['checked_by'] != 'none' and (not re.fullmatch(r'@[\w-]+', str(s['checked_by'])) or AI.search(str(s['checked_by']))):
        err.append('checked_by must be a person who reads both languages, or none')
    if s['target'] == 'ui':
        try: a, b = json.loads(source), json.loads(s['text'])
        except ValueError: return err + ['the interface text is not valid JSON']
        if set(a) != set(b): err.append(f'interface keys differ: {sorted(set(a) ^ set(b))}')
        for k in set(a) & set(b):
            if sorted(SLOT.findall(a[k])) != sorted(SLOT.findall(str(b[k]))): err.append(f'{k}: the {{slots}} differ')
            if HTML.search(str(b[k])) or HIDDEN.search(str(b[k])): err.append(f'{k}: HTML or hidden characters')
        return err
    return err + compare(source, s['text'])

def as_submission(h, code):
    m, text = page(h['dir'] / f'index.{code}.md')
    return {'language': code, 'target': h['id'], 'source_hash': m.get('source_hash'), 'text': text,
            'translated_by': m.get('translated_by'), 'checked_by': m.get('checked_by', 'none')}

def state(h, code):
    p = h['dir'] / f'index.{code}.md'
    if not p.exists(): return 'missing'
    m, _ = page(p)
    if m.get('source_hash') != fingerprint(page(h['dir'] / 'index.en.md')[1]): return 'outdated'
    return 'unchecked' if m.get('checked_by', 'none') == 'none' else 'checked'

def decimal(value, mark):
    return re.sub(r'(?<=\d)\.(?=\d)', mark, str(value))

def call(h, name, lang='en', shared=None):
    root = h['dir'].parents[1] if 'dir' in h else ROOT
    first, *rest = name.split('.')
    t = next((t for t in h['tests'] if t['id'] == first), None)
    if t and rest == ['verdict']:
        word = re.split('[ :,]', verdict(h, t))[0]
        key = {'not':'not_run', 'needs':'rerun'}.get(word, word)
        ui = root / f'i18n/{lang}/ui.json'
        return json.loads(read(ui if ui.exists() else root / 'i18n/en/ui.json'))['label.' + key]
    if first == 'fact' and len(rest) == 1:
        value = (shared if shared is not None else facts(root))[rest[0]]['value']
    elif t and len(rest) == 2 and rest[0] == 'run':
        every = runs(h, t); field = rest[1]
        known = ('value','sanity','sprouted','universes','best_x','gain_over_baseline')
        if not any(field in r for r in every) and (every or field not in known):
            raise KeyError(field)
        now = [r for r in every if r['version'] == h['version'] and sane(r, t)]
        # runs() is in filename order; max keeps the first tie.
        if not now: return '—'
        latest = max(now, key=lambda r: (str(r.get('ran_on','')), r.get('code') == t['run']))
        value = latest.get(field, '—')
        if isinstance(value, float): value = f'{value:.2f}'.rstrip('0').rstrip('.')
    else:
        here = t or h
        for k in (rest if t else [first] + rest): here = here[k]
        return str(here)
    return decimal(value, languages(root).get(lang, {}).get('decimal', '.'))

def filled(h, text, lang='en', shared=None):
    if shared is None and 'fact.' in text: shared = facts(h['dir'].parents[1] if 'dir' in h else ROOT)
    return CALL.sub(lambda m: call(h, m.group(1), lang, shared), text)

def api(out, root=ROOT):
    out = pathlib.Path(out) / 'api/v1'; H = hypotheses(root); L = languages(root); others = [c for c, l in L.items() if l['role'] != 'source']
    H = {i: h for i, h in H.items() if h['stage'] != 'draft'}
    from knowledge import references
    memory = references(H, root)
    write(out / 'knowledge.json', dump(memory))
    cards = []
    for h in H.values():
        titles = {c: page(h['dir'] / f'index.{c}.md')[1].strip().splitlines()[0].lstrip('# ') for c in L if (h['dir'] / f'index.{c}.md').exists()}
        card = {'id': h['id'], 'version': h['version'], 'title': titles, 'topic': h['topic'], 'level': h['level'], 'stage': h['stage'],
                'model': model_label(h), 'tests': {t['id']: verdict(h, t) for t in h['tests']}, 'base_changed': base_changed(h, H),
                'model_only': {t['id']: t.get('about') == 'model' for t in h['tests']},
                'languages': {c: state(h, c) for c in others}}
        cards.append(card)
        write(out / f"hypotheses/{h['id']}.json", dump({**card, 'claim': h['claim'], 'baseline': h['baseline'], 'links': h['links'],
              'runs': {t['id']: runs(h, t) for t in h['tests']},
              'conditions': [{k: t.get(k) for k in ('id', 'data', 'data_known_before', 'refuted_if', 'compatible_if', 'tolerance', 'not_covered')} for t in h['tests']],
              'text': {c: filled(h, page(h['dir'] / f'index.{c}.md')[1], c, memory["facts"]).strip() for c in titles}}))
    write(out / 'index.json', dump({'api': 'v1', 'project': load(root / 'project.yml'), 'languages': L, 'catalogue': load(root / 'catalogue/catalogue.yml'), 'hypotheses': cards}))
    ui = read(root / 'i18n/en/ui.json')
    for c in others:
        todo = [{'target': 'ui', 'state': 'present' if (root / f'i18n/{c}/ui.json').exists() else 'missing', 'source_hash': fingerprint(ui), 'source': ui}]
        for h in H.values():
            source = page(h['dir'] / 'index.en.md')[1]
            todo.append({'target': h['id'], 'state': state(h, c), 'source_hash': fingerprint(source), 'source': source})
        write(out / f'translate/{c}.json', dump({'language': c, 'keeper': L[c]['keeper'], 'items': todo}))
    return out

if __name__ == '__main__':
    what, *rest = sys.argv[1:] or ['status']; H = hypotheses(); others = [c for c, l in languages().items() if l['role'] != 'source']
    if what == 'status':
        for c in others: print(c, {h['id']: state(h, c) for h in H.values()})
    elif what == 'stamp':
        p = H[rest[1]]['dir'] / f'index.{rest[0]}.md'; new = fingerprint(page(p.parent / 'index.en.md')[1])
        write(p, re.sub(r'^source_hash:.*$', f'source_hash: "{new}"', read(p), count=1, flags=re.M)); print('stamped', p.name, new)
    elif what == 'api': print('written to', api(rest[0]))
    elif what == 'check':
        if rest: found = {rest[0]: check_submission(json.loads(read(rest[0])))}
        else:
            found = {f"{h['id']} {c}": [e for e in check_submission(as_submission(h, c)) if 'older English' not in e] for h in H.values() for c in others if state(h, c) != 'missing'}
            for c in others:
                p = ROOT / f'i18n/{c}/ui.json'
                if p.exists(): found[f'ui {c}'] = check_submission({'language': c, 'target': 'ui', 'source_hash': fingerprint(read(ROOT / 'i18n/en/ui.json')), 'text': read(p), 'translated_by': {'human': '@sesshomaru996'}, 'checked_by': 'none'})
        for k, e in found.items(): print(k, 'ok' if not e else ''); [print('  -', x) for x in e]
        sys.exit(any(found.values()))
