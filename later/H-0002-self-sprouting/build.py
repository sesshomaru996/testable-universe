"""python build.py          joins parts/, engine.js and the recorded runs into page.html again
   python build.py --check  only compares"""
import json, pathlib, sys
here = pathlib.Path(__file__).resolve().parent
part = lambda n: (here / 'parts' / n).read_text(encoding='utf-8')
def runs(n): return [json.loads(l) for l in (here / ('runs-200.txt' if n == 'base' else f'runs/{n}.txt')).read_text(encoding='utf-8').splitlines() if l.strip()]
short = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
body = part('body.html').replace('%%ANSWERS%%', part('answers.html')).replace('%%REST%%', part('rest.html'))
for k, v in json.loads(part('facts.json')).items(): body = body.replace('{{' + k + '}}', v)
base = [[x['seed'], x['root'], round(x['peak'] * 100)] for x in sorted(runs('base'), key=lambda x: x['seed'])]
rows = [[g, [[t, sum(1 for x in runs(n) if x['root']), len(runs(n)), law] for t, n, law in rs]] for g, rs in json.loads(part('vars.json'))]
engine = (here / 'engine.js').read_text(encoding='utf-8').replace("if (typeof module !== 'undefined') module.exports = Engine;\n", '')
text = part('head.html') + body + 'const BASE = ' + short(base) + ';\nconst VARS = ' + short(rows) + ';\n' + engine + part('brain.js') + part('ui.js') + '}</script>\n</body>\n</html>\n'
if '--check' in sys.argv:
    same = (here / 'page.html').read_text(encoding='utf-8') == text; print('page.html matches its parts' if same else 'page.html DIFFERS from its parts'); sys.exit(not same)
with open(here / 'page.html', 'w', encoding='utf-8', newline='\n') as f: f.write(text)
