"""Shared by every tool. Python 3.9+ and PyYAML."""
import hashlib, json, pathlib, re, sys, yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent
CALL = re.compile(r'\{\{\s*([^}]+?)\s*\}\}')              # {{T1.refuted_if}}
TYPED = re.compile(r'(?<![\w.@-])\d+[.,]\d+(?![\w-])')     # a decimal typed into a page
for stream in (sys.stdout, sys.stderr):                    # Windows consoles default to another encoding
    if hasattr(stream, 'reconfigure'): stream.reconfigure(encoding='utf-8')

def read(path): return pathlib.Path(path).read_text(encoding='utf-8').replace('\r\n', '\n')
def write(path, text):
    path = pathlib.Path(path); path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, 'w', encoding='utf-8', newline='\n') as f: f.write(text)
def load(path): return yaml.safe_load(read(path))
def fingerprint(text): return hashlib.sha256(text.replace('\r\n', '\n').encode('utf-8')).hexdigest()[:12]

def page(path):
    """A page is a header between two --- lines, then text."""
    parts = read(path).split('---\n', 2)
    if len(parts) < 3 or parts[0].strip(): raise ValueError(f'{path}: no header between --- lines')
    return yaml.safe_load(parts[1]) or {}, parts[2]

def hypotheses(root=ROOT):
    out = {}
    for f in sorted((root / 'hypotheses').glob('*/hypothesis.yml')):
        h = load(f); h['dir'] = f.parent; i = h.get('id')
        if not isinstance(i, str) or not re.fullmatch(r'H-[0-9]{4}', i): raise ValueError(f'{f}: invalid hypothesis id {i}')
        if i in out: raise ValueError(f'{i}: duplicate hypothesis id')
        out[i] = h
    return out

def languages(root=ROOT): return {p.stem: load(p) for p in sorted((root / 'languages').glob('*.yml'))}
def dump(obj): return json.dumps(obj, ensure_ascii=False, indent=2, default=str) + '\n'
