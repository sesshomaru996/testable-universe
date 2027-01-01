"""Build the site input without running any hypothesis code."""
from html.parser import HTMLParser
import json
from urllib.parse import unquote, urljoin, urlsplit
from pathlib import Path
import re
import subprocess
import sys

SITE = Path(__file__).resolve().parent
sys.path.insert(0, str(SITE.parent / 'tools'))
import check, knowledge
import translations
from common import ROOT, CALL, dump, hypotheses, languages, load, page, read, write


def article(h, lang, shared):
    state = translations.state(h, lang) if lang != 'en' else 'source'
    source = 'en' if state == 'missing' else lang
    meta, text = page(h['dir'] / f'index.{source}.md')
    heading, _, body = translations.filled(h, text, source, shared).strip().partition('\n')
    return dict(title=heading.lstrip('# '), body=body.strip(), lang=source,
                state=state, reviewer=meta.get('checked_by'))


def record(h, all_h, langs, shared):
    tests = []
    for t in h['tests']:
        runs = check.runs(h, t)
        valid = sorted(r['value'] for r in runs if r['version'] == h['version'] and check.sane(r, t))
        gap = [valid[0], valid[-1]] if valid and valid[-1] - valid[0] > t['tolerance'] else None
        tests.append({**t, 'verdict': check.verdict(h, t), 'runs': runs, 'gap': gap,
                      'command': f"python tools/run.py {h['id']} {t['id']}"})
    return {**{k: v for k, v in h.items() if k != 'dir'}, 'tests': tests,
            'stale': knowledge.stale(h), 'folder': h['dir'].relative_to(ROOT).as_posix(),
            'model': check.model_label(h), 'warnings': check.base_changed(h, all_h),
            'pages': {lang: article(h, lang, shared) for lang in langs}}


def export():
    items = hypotheses()
    errors = check.problems(items)
    if errors:
        raise ValueError('\n'.join(errors))
    langs = languages()
    public = {i:h for i,h in items.items() if h['stage'] != 'draft'}
    shared = knowledge.references(public)['facts']
    for f in shared.values():
        f['display'] = {c: translations.decimal(f['value'], l.get('decimal','.')) for c,l in langs.items()}
    return dict(facts=list(shared.values()), project=load(ROOT / 'project.yml'), catalogue=load(ROOT / 'catalogue/catalogue.yml'),
                languages={c: langs[c]['name'] for c in ('en', 'vi')},
                translations={c: l['name'] for c, l in langs.items() if l['role'] != 'source'},
                ui={c: json.loads(read(ROOT / f'i18n/{c}/ui.json')) for c in ('en', 'vi')},
                items=[record(h, items, langs, shared) for h in public.values()])


READER_ARTICLES = ('origin-of-the-universe', 'more-than-one-time', 'matter-or-mind', 'space-and-time', 'relativity',
                   'when-were-the-laws-set', 'universe-as-a-cell')


class LinkCheck(HTMLParser):
    def __init__(self, page, files):
        super().__init__()
        self.page = page
        self.files = files
        self.shell = {'header': 0, 'footer': 0}
        self.ids = set()
        self.fragments = set()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag in self.shell:
            self.shell[tag] += 1
        if attrs.get('id'):
            self.ids.add(attrs['id'])
        href = attrs.get('href')
        if href and href.startswith('#') and len(href) > 1:
            self.fragments.add(unquote(href[1:]))
        if not href or href.startswith('#'):
            return
        url = urlsplit(urljoin(self.page, href))
        if url.hostname != 'testableuniverse.com':
            return
        path = unquote(url.path)
        assert path != '/en' and not path.startswith('/en/'), f'{self.page}: legacy link {href}'
        assert path in self.files or path.rstrip('/') + '/index.html' in self.files, f'{self.page}: broken link {href}'


def self_check(data):
    for slug in READER_ARTICLES:
        en = read(SITE / f'src/text/{slug}.en.md')
        vi = read(SITE / f'src/text/{slug}.vi.md')
        errors = translations.compare(en, vi)
        assert not errors, f'{slug}: {errors}'
        assert 1500 <= len(en.split()) <= 6000, f'{slug}: English article length'

    dist = SITE / 'dist'
    if dist.exists():
        sitemap = (dist / 'sitemap-0.xml').read_text(encoding='utf8')
        assert '<loc>https://testableuniverse.com/</loc>' in sitemap, 'Missing English homepage'
        assert 'testableuniverse.com/en/' not in sitemap, 'Legacy URL in sitemap'
        for base in ('/', '/vi/'):
            for slug in READER_ARTICLES:
                path = f'{base}{slug}/'
                assert f'<loc>https://testableuniverse.com{path}</loc>' in sitemap, f'Missing {path}'
                html = read(dist / path.lstrip('/') / 'index.html')
                assert '<article class="reading prose">' in html, f'{path}: did not render an article'
                assert not CALL.search(html), f'{path}: unresolved fact'
                for hid in ('H-0001', 'H-0002', 'H-0003', 'H-0004'):
                    assert f'href="{base}h/{hid}/"' in html, f'{path}: missing local link to {hid}'
                for source in (base, base + 'hypotheses/', base + 'guide/'):
                    html = read(dist / source.lstrip('/') / 'index.html')
                    assert f'href="{path}"' in html, f'{source}: missing link to {path}'
        files = {'/' + p.relative_to(dist).as_posix() for p in dist.rglob('*') if p.is_file()}
        for page in dist.rglob('*.html'):
            path = page.relative_to(dist).as_posix().removesuffix('index.html')
            links = LinkCheck('https://testableuniverse.com/' + path, files)
            links.feed(page.read_text(encoding='utf8'))
            links.close()
            # /en/ files are redirect stubs, not content pages. Sandbox srcdoc
            # contains its own caption markup, not part of the page shell.
            if page.name == 'index.html' and not path.startswith('en/'):
                assert all(n == 1 for n in links.shell.values()), f'{path}: expected one shared header/footer: {links.shell}'
                assert not links.fragments - links.ids, f'{path}: missing anchors: {links.fragments - links.ids}'
                if path.endswith('guide/'):
                    assert 'labels' in links.ids, f'{path}: catalogue links to #labels'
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

    h = original['H-0002']
    source = read(h['dir'] / 'model/model.js') + '\n' + read(SITE / 'src/sprouting.js')
    logs = read(ROOT / 'later/H-0002-self-sprouting/runs-200.txt')
    expected = next(r['root'] for r in map(json.loads, logs.splitlines()) if r['seed'] == 24)
    subprocess.run(['node', '--permission', '-'], check=True, input=(source + f"""
const e = Engine(laws(24,true,true));
while (e.now < e.T && !e.nroot) e.tick();
if (!e.nroot || e.now !== {expected}) throw Error('Unexpected first root: ' + e.now);
console.log('H-0002 first root (tick):', e.now);
""").encode())


if __name__ == '__main__':
    output = dump(export())
    if '--check' in sys.argv:
        self_check(json.loads(output))
    else:
        translations.api(SITE / 'public')
        write(SITE / 'generated.json', output)
