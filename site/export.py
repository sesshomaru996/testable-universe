"""Build the site input without running any hypothesis code."""
import json
from pathlib import Path
import re
import subprocess
import sys

SITE = Path(__file__).resolve().parent
sys.path.insert(0, str(SITE.parent / 'tools'))
import check
import translations
from common import ROOT, CALL, dump, hypotheses, languages, load, page, read, write


def article(h, lang):
    state = translations.state(h, lang) if lang != 'en' else 'source'
    source = 'en' if state == 'missing' else lang
    meta, text = page(h['dir'] / f'index.{source}.md')
    heading, _, body = translations.filled(h, text).strip().partition('\n')
    return dict(title=heading.lstrip('# '), body=body.strip(), lang=source,
                state=state, reviewer=meta.get('checked_by'))


def record(h, all_h, langs):
    tests = []
    for t in h['tests']:
        tests.append({**t, 'verdict': check.verdict(h, t), 'runs': check.runs(h, t),
                      'command': f"python tools/run.py {h['id']} {t['id']}"})
    return {**{k: v for k, v in h.items() if k != 'dir'}, 'tests': tests,
            'folder': h['dir'].relative_to(ROOT).as_posix(),
            'model': check.model_label(h), 'warnings': check.base_changed(h, all_h),
            'pages': {lang: article(h, lang) for lang in langs}}


def export():
    items = hypotheses()
    errors = check.problems(items)
    if errors:
        raise ValueError('\n'.join(errors))
    langs = languages()
    return dict(project=load(ROOT / 'project.yml'), catalogue=load(ROOT / 'catalogue/catalogue.yml'),
                languages={c: langs[c]['name'] for c in ('en', 'vi')},
                translations={c: l['name'] for c, l in langs.items() if l['role'] != 'source'},
                ui={c: json.loads(read(ROOT / f'i18n/{c}/ui.json')) for c in ('en', 'vi')},
                items=[record(h, items, langs) for h in items.values() if h['stage'] != 'draft'])


def self_check(data):
    original = hypotheses()
    assert {i['id'] for i in data['items']} == {k for k, h in original.items() if h['stage'] != 'draft'}
    for item in data['items']:
        h = original[item['id']]
        assert item['model'] == check.model_label(h)
        assert not CALL.search(dump(item['pages']))
        assert [(t['verdict'], t['runs']) for t in item['tests']] == [
            (check.verdict(h, t), check.runs(h, t)) for t in h['tests']]
    print('Export OK:', len(data['items']))

    h = original['H-0001']
    expected = float(re.search(r'([\d.]+) Gyr', h['claim']['consequence'])[1])
    source = read(h['dir'] / 'model/model.js') + '\n' + read(SITE / 'src/expansion.js')
    subprocess.run(['node', '--permission', '-'], check=True, input=(source + f"""
const turn = expansion(Space, {h['claim']['value']['x']}).turn;
if (!(Math.abs(turn - {expected}) < 5)) throw Error('Unexpected turnaround: ' + turn);
console.log('H-0001 turnaround (Gyr):', turn);
""").encode())


if __name__ == '__main__':
    output = dump(export())
    if '--check' in sys.argv:
        self_check(json.loads(output))
    else:
        translations.api(SITE / 'public')
        write(SITE / 'generated.json', output)
