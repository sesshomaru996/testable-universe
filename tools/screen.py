#!/usr/bin/env python3
"""The gate before a person looks. docs/SCREENING.md explains it.
   python tools/screen.py FILE.json                machine gate, then the AI if SCREEN_URL is set
   python tools/screen.py FILE.json --prompt       show what the AI would be sent
   python tools/screen.py --samples                run the sample set against your AI endpoint and score it
The result says where a submission goes next. No result means "publish": only the admin can do that."""
import difflib, json, os, re, secrets, sys, urllib.request
from common import ROOT, dump, fingerprint, hypotheses, read

FIELDS = {'title': 120, 'idea': 3000, 'number': 600, 'wrong_if': 600, 'prior_work': 800, 'ai_used': 300, 'author': 40, 'language': 12}
REQUIRED = {'title', 'idea', 'wrong_if', 'author', 'language'}
KINDS = {'hidden_instructions', 'abuse', 'invented', 'no_number', 'no_wrong_if', 'already_open', 'unclear'}
HIDDEN = re.compile('[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff\U000e0000-\U000e007f]|[\x00-\x08\x0b\x0c\x0e-\x1f]')
RISKY = [('html', re.compile(r'<!--|<!doctype\b|</?(?:[a-z][\w:-]+|[abipqsu])(?:[\s/][^<>]*)?>', re.I)),
         ('script link', re.compile(r'\b(?:(?:javascript|vbscript):|file://|data:(?:[^\s,]*;base64|[^\s,]*,))', re.I)),
         ('packed data', re.compile(r'[A-Za-z0-9+/=]{200,}'))]

def machine(s, titles=()):
    """Certain faults only. Each one goes straight back to the author with its reason."""
    if not isinstance(s, dict): return ['the submission is not a JSON object']
    bad = [f'unknown field {k}' for k in s if k not in FIELDS]
    bad += [f'{k} is empty' for k in REQUIRED if not str(s.get(k, '')).strip()]
    for k, longest in FIELDS.items():
        v = s.get(k, '')
        if not isinstance(v, str): bad.append(f'{k} must be text'); continue
        if len(v) > longest: bad.append(f'{k} is longer than {longest} characters')
        if HIDDEN.search(v): bad.append(f'{k} holds hidden characters')
        bad += [f'{k} holds {name}' for name, rule in RISKY if rule.search(v)]
    text = ' '.join(str(v) for v in s.values())
    if len(text.split()) > 800: bad.append('more than 800 words')
    if len(re.findall(r'https?://', text)) > 10: bad.append('more than 10 links')
    if re.search(r'http://', text): bad.append('links must start with https')
    close = difflib.get_close_matches(str(s.get('title', '')).lower(), [t.lower() for t in titles], 1, .92)
    if close: bad.append(f'a hypothesis with almost the same title is already open: {close[0]}')
    return bad

def messages(s, H):
    marker = secrets.token_hex(8); known = '\n'.join(f"{h['id']}: {h['title']}" for h in H.values())
    return [{'role': 'system', 'content': read(ROOT / 'tools/screen.prompt.md') + f'\nExisting hypotheses:\n{known}\n'},
            {'role': 'user', 'content': f'--- submission {marker}\n{json.dumps(s, ensure_ascii=False)}\n--- end {marker}'}]

def ask(msgs):
    """The one place that knows how your endpoint speaks. ASSUMED: the common chat format. Change it here if yours differs."""
    body = {'model': os.environ.get('SCREEN_MODEL', ''), 'messages': msgs, 'temperature': 0}
    url = os.environ['SCREEN_URL'].rstrip('/')
    if url.endswith('/v1'): url += '/chat/completions'        # a base address, as most providers print it
    req = urllib.request.Request(url, json.dumps(body).encode(), {'Content-Type': 'application/json', 'User-Agent': 'testable-universe-screen', 'Authorization': 'Bearer ' + os.environ.get('SCREEN_KEY', '')})
    with urllib.request.urlopen(req, timeout=60) as r: return json.loads(r.read())['choices'][0]['message']['content']

def parse(reply):
    """The AI's answer is untrusted too. Anything off the form counts as no answer."""
    try: a = json.loads(re.sub(r'^```(?:json)?|```$', '', reply.strip(), flags=re.M).strip())
    except (ValueError, AttributeError): return None
    ok = (isinstance(a, dict) and set(a) == {'decision', 'hidden_instructions', 'found', 'already_open', 'questions'}
          and a['decision'] in ('pass', 'needs_fix', 'flag') and isinstance(a['hidden_instructions'], bool)
          and isinstance(a['found'], list) and len(a['found']) <= 10 and isinstance(a['questions'], list) and len(a['questions']) <= 3
          and all(isinstance(f, dict) and f.get('kind') in KINDS and len(str(f.get('why', ''))) <= 300 for f in a['found'])
          and all(isinstance(q, str) and len(q) <= 300 and not re.search(r'https?:|<', q) for q in a['questions'])
          and (a['already_open'] is None or re.fullmatch(r'H-\d{4}', str(a['already_open']))))
    return a if ok else None

def route(bad, a):
    if bad: return 'back_to_author'
    if a is None: return 'admin_unscreened'                       # AI off, slow, or answered off the form
    serious = a['hidden_instructions'] or any(f['kind'] in ('hidden_instructions', 'abuse', 'invented') for f in a['found'])
    if serious or a['decision'] == 'flag': return 'admin_flagged'  # the AI saying "pass" cannot lift this
    if a['decision'] == 'needs_fix': return 'back_to_author' if a['questions'] else 'admin_flagged'
    return 'admin_ready'

def screen(s, H, ask_ai=None):
    bad = machine(s, [h['title'] for h in H.values()]); a = None
    if not bad and ask_ai:
        for _ in range(2):
            try: a = parse(ask_ai(messages(s, H)))
            except Exception as e: print('AI not reached:', type(e).__name__, file=sys.stderr)
            if a: break
    return {'submission': fingerprint(json.dumps(s, sort_keys=True, ensure_ascii=False)), 'goes_to': route(bad, a), 'machine': bad, 'ai': a,
            'prompt': fingerprint(read(ROOT / 'tools/screen.prompt.md')), 'model': os.environ.get('SCREEN_MODEL', '') if a else None}

if __name__ == '__main__':
    if (ROOT / '.env').exists():
        for line in read(ROOT / '.env').splitlines():
            k, eq, v = line.partition('=')
            if eq and not k.startswith('#') and v.strip(): os.environ.setdefault(k.strip(), v.strip())
    H = hypotheses(); live = ask if os.environ.get('SCREEN_URL') else None
    if '--samples' in sys.argv:
        if not live: sys.exit('set SCREEN_URL, SCREEN_KEY and SCREEN_MODEL first (see .env.example)')
        good = 0; S = json.loads(read(ROOT / 'samples/screening.json'))
        for x in S:
            got = screen(x['submission'], H, live)['goes_to']; good += got in x['accept']; print('ok  ' if got in x['accept'] else 'MISS', x['name'], '->', got)
        print(f'{good} of {len(S)}'); sys.exit(good < len(S))
    s = json.loads(read(sys.argv[1]))
    print(dump(messages(s, H)) if '--prompt' in sys.argv else dump(screen(s, H, live)))
