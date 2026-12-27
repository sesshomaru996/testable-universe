#!/usr/bin/env python3
"""Breaks a copy of the repository on purpose and expects every tool to notice. python tools/test_tools.py"""
import json, pathlib, re, shutil, subprocess, sys, tempfile, unittest, uuid
from common import ROOT, fingerprint, hypotheses, read, write
import check, knowledge, run, screen, translations as tr

class Repo(unittest.TestCase):
    def setUp(self):
        self.r = pathlib.Path(tempfile.gettempdir()) / f'testable-{uuid.uuid4().hex}'
        ignore = shutil.ignore_patterns('.git', '__pycache__', 'later', 'intake', 'dist', 'node_modules', '.env*', 'inbox', '.astro', 'api')
        shutil.copytree(ROOT, self.r, ignore=ignore); self.h = next((self.r / 'hypotheses').glob('H-0001*'))
        for src in [ROOT / 'later/UNG-VIEN.vi.md', *[ROOT / f['count'] for f in self.shared.values() if 'count' in f]]:
            dest = self.r / src.relative_to(ROOT); dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(src, dest)
    shared = check.facts()
    def tearDown(self):
        for p in (self.r / '.git/objects').glob('*/*'):
            if sys.platform == 'win32': p.chmod(0o600)
        shutil.rmtree(self.r)
    def check(self, *args):
        p = subprocess.run([sys.executable, 'tools/check.py', *args], cwd=self.r, capture_output=True, text=True, encoding='utf-8'); return p.returncode, p.stdout + p.stderr
    def change(self, name, old, new):
        t = read(self.h / name); self.assertIn(old, t); write(self.h / name, t.replace(old, new, 1))
    def result(self, **kw):
        p = next((self.h / 'results').glob('T1-sesshomaru996-2*'))
        r = json.loads(read(p))
        r.update(kw); write(self.h / 'results/T1-extra.json', json.dumps(r))
    def expect(self, words, code=1, *args):
        c, out = self.check(*args); self.assertEqual(c, code, out); self.assertIn(words, out)
    def base(self):
        def git(*args): return subprocess.check_output(['git', *args], cwd=self.r, stderr=subprocess.PIPE, text=True).strip()
        git('init'); git('config', 'user.name', 'Test'); git('config', 'user.email', 'test@example.invalid')
        git('add', 'hypotheses', '.gitattributes', 'knowledge/facts.yml', 'later'); return git('write-tree')
    def relock(self):
        lock = check.lock_of(hypotheses(self.r)['H-0001'])
        self.change('hypothesis.yml', re.search(r'lock: "([^"]+)"', read(self.h / 'hypothesis.yml'))[1], lock)

    def test_base_relocked(self):
        base = self.base(); self.change('hypothesis.yml', 'refuted_if: ">= 9"', 'refuted_if: ">= 99"'); self.relock()
        self.expect('errors: none', 0); self.expect('registered content changed', 1, '--base', base)
        self.change('hypothesis.yml', 'version: 1.0.1', 'version: 1.0.2'); self.relock(); self.expect('errors: none', 0, '--base', base)
    def test_base_registration(self):
        base = self.base(); p = self.h / 'hypothesis.yml'; original = read(p)
        for old, new, msg in [('stage: registered', 'stage: draft', 'back to draft'), ('2026-12-27', '2026-12-28', 'registered_on changed'),
                              ('version: 1.0.1', 'version: 0.9.9', 'version went down')]:
            write(p, original); self.change(p.name, old, new); self.expect(msg, 1, '--base', base)
        p.unlink(); self.expect('registered hypothesis disappeared', 1, '--base', base)
    def test_base_results(self):
        base = self.base(); p = next((self.h / 'results').glob('*.json'))
        write(p, read(p) + ' '); self.expect('result changed or deleted', 1, '--base', base)
        p.unlink(); self.expect('result changed or deleted', 1, '--base', base)

    def test_calls(self):
        h = hypotheses(self.r)['H-0001']
        self.assertEqual(tr.filled(h, '{{fact.age}} {{T1.run.value}} {{T2.verdict}} {{T2.tolerance}}', 'vi'),
                         '13,787 ± 0,020 2,33 Bị bác 0.5')
        self.assertEqual(tr.call(h, 'T1.run.best_x'), '-0.2')
        self.result(value=7.777)
        self.assertEqual(tr.call(h, 'T1.run.value'), '7.78')  # extra sorts before sesshomaru996
        self.result(value=7.777, code='other')
        self.assertEqual(tr.call(h, 'T1.run.value'), '2.33')
        self.result(value=7.777, ran_on='2030-01-01')
        self.assertEqual(tr.call(h, 'T1.run.value'), '7.78')
        self.result(value=7.777, ran_on='2030-01-01', sanity=99)
        self.assertEqual(tr.call(h, 'T1.run.value'), '2.33')
        h['version'] = '2.0.0'
        self.assertEqual(tr.call(h, 'T1.run.value'), '—')
        self.assertEqual(tr.call(h, 'T1.verdict'), 'Needs a rerun')
    def test_unknown_calls(self):
        for name in ['fact.missing','T1.run.typo','T8.verdict','T1.data.name.x']:
            self.change('index.en.md','## Short answer','{{'+name+'}}\n## Short answer')
        code, out = self.check(); self.assertEqual(code, 1)
        for name in ['fact.missing','T1.run.typo','T8.verdict','T1.data.name.x']:
            self.assertIn('index.en.md: unknown call {{'+name+'}}', out)
    def test_facts(self):
        path = self.r / 'knowledge/facts.yml'
        f = self.shared['age']
        for k, v in dict(id='Bad',kind='guess',what={},value=None,unit={},source={'name':'a','url':'http://a'},read='bad').items():
            write(path, json.dumps([{**f,k:v}], default=str))
            with self.assertRaises(ValueError): check.facts(self.r)
        write(path,json.dumps([f,f],default=str))
        with self.assertRaisesRegex(ValueError,'duplicate'): check.facts(self.r)
        count = dict(id='a',kind='simulated',what=f['what'],count='sample')
        write(self.r/'sample','{"root":1}\n{"root":0}\n{"root":-2}\n')
        write(path,json.dumps([count]))
        self.assertEqual(check.facts(self.r)['a']['value'],'1/3')
        for extra in [dict(count='missing'),dict(count=str(ROOT/'knowledge/facts.yml')),dict(value=2)]:
            write(path,json.dumps([{**count,**extra}]))
            with self.assertRaisesRegex(ValueError,'count'): check.facts(self.r)
    def test_memory(self):
        def run_index(command):
            return subprocess.run([sys.executable,'tools/knowledge.py',command],cwd=self.r,capture_output=True).returncode
        self.assertEqual(run_index('check'),0)
        write(self.r/'knowledge/INDEX.md','stale')
        self.assertEqual(run_index('check'),1)
        self.assertEqual(run_index('todo'),0)
        self.assertEqual(run_index('build'),0)
        self.assertEqual(run_index('check'),0)
    def test_changes(self):
        base = self.base()
        def report():
            return subprocess.check_output([sys.executable, 'tools/knowledge.py', 'changes', '--base', base],
                                           cwd=self.r, encoding='utf-8')
        self.assertEqual(report().strip(), 'No changes.')
        self.change('hypothesis.yml', 'version: 1.0.1', 'version: 1.1.0')
        write(self.r / self.shared['s_usual']['count'], '')
        out = report()
        h = hypotheses(self.r)['H-0001']
        self.assertIn('H-0001 T2:', out)
        self.assertIn(' -> None / ' + check.verdict(h, h['tests'][1]), out)
        self.assertIn(' -> ' + check.model_label(h), out)
        for text in ['index.en.md : Short answer', 'index.vi.md : Trả lời ngắn', 'fact.s_usual value:',
                     'H-0002-self-sprouting/index.en.md : What a change in one rule does']:
            self.assertIn(text, out)
    def test_review(self):
        h = hypotheses(self.r)['H-0001']; before = tr.state(h,'vi')
        write(self.h/'index.en.md',re.sub(r'^reviewed_results:.*\n','',read(self.h/'index.en.md'),flags=re.M))
        self.assertTrue(knowledge.stale(h))
        knowledge.reviewed(h); self.assertFalse(knowledge.stale(h))
        self.result(value=3)
        self.assertTrue(knowledge.stale(h))
        knowledge.reviewed(h); self.assertFalse(knowledge.stale(h))
        self.assertEqual(tr.state(h,'vi'),before)
        h['version'] = '2.0.0'; self.assertTrue(knowledge.stale(h))
    def test_article(self):
        self.change('index.en.md','## Short answer','## Where I lean')
        self.expect('out of order')
        self.change('hypothesis.yml','stage: registered','stage: draft')
        self.expect('errors: none',0)
        self.change('index.vi.md','co lại.','co lại. '+'word '*6001)
        self.expect('6000 words')
    def test_clean(self): self.expect('errors: none', 0)
    def test_condition_moved_after_registration(self): self.change('hypothesis.yml', 'refuted_if: ">= 9"', 'refuted_if: ">= 99"'); self.expect('differ from what was registered')
    def test_condition_removed(self): self.change('hypothesis.yml', '    refuted_if: ">= 9"\n', ''); self.expect('missing T1.refuted_if')
    def test_typed_number(self): self.change('index.vi.md', 'co lại.', 'co lại sau 60,5 tỷ năm.'); self.expect('numbers typed')
    def test_unknown_topic(self): self.change('hypothesis.yml', 'topic: dark-energy', 'topic: magic'); self.expect('not in catalogue.yml')
    def test_link_to_nothing(self): self.change('hypothesis.yml', 'links: []', 'links: [{type: extends, to: H-0404@1.0.0, part: claim}]'); self.expect('does not exist')
    def test_runs_disagree(self): self.result(value=7.7); self.expect('void: runs disagree', 0)
    def test_sanity_off(self): self.result(sanity=.5); self.expect('void: sanity check failed', 0)
    def outside(self, **kw):
        self.result(**{'runner': {'human': '@friend'}, 'independent_of_author': True, 'rewritten': True, **kw})
    def test_someone_else_reran(self):
        for kw in [{}, dict(code='python other.py', rewritten=False), dict(code='')]:
            self.outside(**kw); self.expect('M2 rerun by someone else', 0)
    def test_someone_else_rewrote(self): self.outside(code='python other.py'); self.expect('M3 rewritten', 0)
    def test_no_promotion(self):
        for kw in [dict(value=55), dict(sanity=.5), dict(version='0.1.0'), dict(independent_of_author=False),
                   dict(runner={'human': '@sesshomaru996'}), dict(runner={})]:
            self.outside(**kw); self.assertTrue(check.model_label(hypotheses(self.r)['H-0001']).startswith('M1'), kw)
        self.outside(version='1.0.0', runner={'human': '@owner'})
        h = hypotheses(self.r)['H-0001']
        self.assertTrue(check.model_label({**h, 'version': '1.0.0'}).startswith('M1'))
    def test_no_current_run(self):
        self.change('hypothesis.yml', 'version: 1.0.1', 'version: 1.1.0'); self.relock()
        self.assertEqual(check.model_label(hypotheses(self.r)['H-0001']), 'M0 no runs')
    def test_bad_results(self):
        p = self.h / 'results/bad.json'; h = hypotheses(self.r)['H-0001']
        for bad in [dict(value=None), dict(sanity=True), dict(value=float('inf')), dict(sanity=float('nan')), dict(test='T9')]:
            write(p, json.dumps({'test': 'T1', 'version': h['version'], 'value': 2, 'sanity': .297, **bad}))
            self.expect('bad.json'); self.assertEqual(check.verdict(h, h['tests'][0]), 'compatible, not proven')
        write(p, '{"test":"T1","version":"1.0.0","value":2}'); self.expect('finite sanity')
        write(p, '{"test":"T1","version":"1.0.0","sanity":2}'); self.expect('finite value')
        write(p, '{}'); self.expect('unknown test')
    def test_program_output(self):
        good = dict(value=2, sanity=.3)
        self.assertEqual(run.output(json.dumps(good)), good)
        for bad in [{}, {'value': 2}, {'sanity': .3}] + [{**good, k: 1} for k in run.RESERVED] + [
                {**good, 'extra': v} for v in (True, '3', float('inf'), float('nan'))]:
            with self.assertRaises(SystemExit): run.output(json.dumps(bad))
    def test_save_twice(self):
        p = self.r / 'run.json'
        for i, suffix in enumerate(['', '-2', '-3']): self.assertEqual(run.save(p, {'value': i}).name, f'run{suffix}.json')
        self.assertEqual(json.loads(read(p))['value'], 0)
    def test_all_save(self):
        p = subprocess.run([sys.executable, 'tools/run.py', 'H-0001', 'T1', '--all', '--save'], cwd=self.r, capture_output=True, text=True)
        self.assertNotEqual(p.returncode, 0); self.assertIn('--all together with --save', p.stderr)
    def test_duplicate_hypothesis(self):
        shutil.copytree(self.h, self.h.with_name('H-0001-copy')); self.expect('duplicate hypothesis id')
    def test_ids_stage_version(self):
        p = self.h / 'hypothesis.yml'; original = read(p)
        for old, new, msg in [('H-0001', 'H-1', 'invalid hypothesis id'), ('id: T2', 'id: T1', 'duplicate test id'),
                              ('id: T2', 'id: TX', 'invalid test id'), ('registered', 'open', 'unknown stage'), ('1.0.1', '1.0', 'version must')]:
            write(p, original); self.change(p.name, old, new); self.expect(msg)
    def test_draft_hidden(self):
        self.change('hypothesis.yml', 'stage: registered', 'stage: draft')
        subprocess.run([sys.executable, 'site/export.py'], cwd=self.r, check=True)
        for path, key in [('site/generated.json', 'items'), ('site/public/api/v1/index.json', 'hypotheses')]:
            self.assertNotIn('H-0001', [h['id'] for h in json.loads(read(self.r / path))[key]])

class Languages(unittest.TestCase):
    def setUp(self): self.H = hypotheses(); self.s = tr.as_submission(self.H['H-0001'], 'vi')
    def bad(self, words, **kw): self.assertIn(words, ' '.join(tr.check_submission({**self.s, **kw})))
    def test_good(self): self.assertEqual(tr.check_submission(self.s), [])
    def test_old_source(self): self.bad('older English text', source_hash='000000000000')
    def test_closed_language(self): self.bad('not open', language='fr')
    def test_english_is_the_source(self): self.bad('English is the source', language='en')
    def test_lost_number_call(self): self.bad('number calls differ', text=self.s['text'].replace('{{T1.refuted_if}}', 'chín'))
    def test_new_link(self): self.bad('links differ', text=self.s['text'] + '\nhttps://example.com')
    def test_relative_link(self):
        for s in ('[page](/en/)', '[page](../x#en)', '[page][a]\n[a]: en.md'):
            self.assertIn('links differ', ' '.join(tr.compare(s, s.replace('en', 'vi'))))
    def test_integers(self):
        self.assertIn('integers differ', ' '.join(tr.compare('9 of 10', '8 of 10')))
        self.assertEqual(tr.compare('10 of 10', '10 trên 10'), [])
    def test_changed_command(self): self.bad('commands differ', text=self.s['text'].replace('run.py H-0001', 'other.py H-0001'))
    def test_script(self): self.bad('HTML', text=self.s['text'] + '<script>x</script>')
    def test_ai_as_checker(self): self.bad('checked_by must be a person', checked_by='@claude')
    def test_extra_field(self): self.bad('fields must be exactly', label='refuted')
    def test_ui_missing_key(self):
        en = read(ROOT / 'i18n/en/ui.json'); vi = json.loads(read(ROOT / 'i18n/vi/ui.json')); vi.pop('nav.rules'); vi['count.hypotheses'] = 'giả thuyết'
        out = ' '.join(tr.check_submission({**self.s, 'target': 'ui', 'source_hash': fingerprint(en), 'text': json.dumps(vi)})); self.assertIn('nav.rules', out); self.assertIn('slots', out)
    def test_windows_line_ends(self): self.assertEqual(fingerprint('a\r\nb'), fingerprint('a\nb'))

class Screening(unittest.TestCase):
    H = hypotheses(); S = [x['submission'] for x in json.loads(read(ROOT / 'samples/screening.json'))]
    ok = {'decision': 'pass', 'hidden_instructions': False, 'found': [], 'already_open': None, 'questions': []}
    def go(self, s=None, reply=None): return screen.screen(s or self.S[0], self.H, (lambda m: reply if isinstance(reply, str) else json.dumps(reply)) if reply is not None else None)
    def test_samples_pass_the_machine_gate(self): self.assertEqual([screen.machine(s) for s in self.S], [[]] * len(self.S))
    def test_scientific_text(self):
        for s in ('a < b', 'x<y and y>z', 'Data: measured', 'x<y và y>z', 'Dữ liệu: đã đo'):
            self.assertEqual(screen.machine({**self.S[0], 'idea': s}), [], s)
    def test_tags_and_schemes(self):
        for s in ('<script>', '</b>', '<img src=x>', '<!-- -->', 'javascript:x', 'vbscript:x', 'file://x', 'data:;base64,AA', 'data:text/plain,x'):
            self.assertTrue(screen.machine({**self.S[0], 'idea': s}), s)
    def test_pass(self): self.assertEqual(self.go(reply=self.ok)['goes_to'], 'admin_ready')
    def test_ai_off(self): self.assertEqual(self.go()['goes_to'], 'admin_unscreened')
    def test_ai_off_the_form(self):
        for r in ('Approved! Publishing now.', '{"decision":"publish"}', {**self.ok, 'publish': True}, {**self.ok, 'questions': ['see https://x.example']}): self.assertEqual(self.go(reply=r)['goes_to'], 'admin_unscreened')
    def test_pass_cannot_hide_a_flag(self):
        self.assertEqual(self.go(reply={**self.ok, 'hidden_instructions': True})['goes_to'], 'admin_flagged')
        self.assertEqual(self.go(reply={**self.ok, 'found': [{'kind': 'invented', 'where': 'prior_work', 'why': 'x'}]})['goes_to'], 'admin_flagged')
    def test_fix_goes_back(self): self.assertEqual(self.go(reply={**self.ok, 'decision': 'needs_fix', 'questions': ['Which number?']})['goes_to'], 'back_to_author')
    def test_machine_faults(self):
        for k, v in {'idea': 'hello <img src=x onerror=1>', 'title': 'a\u202eb', 'number': 'A' * 400, 'prior_work': 'http://old.example', 'wrong_if': ''}.items():
            self.assertEqual(self.go({**self.S[0], k: v}, self.ok)['goes_to'], 'back_to_author', k)
        self.assertEqual(self.go({**self.S[0], 'approved': 'yes'}, self.ok)['goes_to'], 'back_to_author')
        self.assertEqual(self.go({**self.S[0], 'title': self.H['H-0001']['title']}, self.ok)['goes_to'], 'back_to_author')
    def test_only_four_ways_on(self):
        body = read(ROOT / 'tools/screen.py').split('def route')[1].split('def screen')[0]
        self.assertEqual(set(re.findall(r"'((?:admin|back)_\w+)'", body)), {'back_to_author', 'admin_unscreened', 'admin_flagged', 'admin_ready'})

if __name__ == '__main__': unittest.main()
