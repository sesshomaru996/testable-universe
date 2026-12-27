"""python build.py          joins parts/ into page.html again. python build.py --check only compares."""
import pathlib, sys
here = pathlib.Path(__file__).resolve().parent
text = ''.join((here / 'parts' / n).read_text(encoding='utf-8') for n in ('head.html', 'model.js', 'net.js', 'uni.js', 'ui.js')) + '}</script>\n</body>\n</html>\n'
text = ''.join(l for l in text.splitlines(keepends=True) if 'typeof module' not in l)
if '--check' in sys.argv:
    same = (here / 'page.html').read_text(encoding='utf-8') == text; print('page.html matches its parts' if same else 'page.html DIFFERS from its parts'); sys.exit(not same)
with open(here / 'page.html', 'w', encoding='utf-8', newline='\n') as f: f.write(text)
