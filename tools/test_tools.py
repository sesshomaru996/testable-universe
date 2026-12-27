#!/usr/bin/env python3
"""Breaks a copy of the repository on purpose and expects every tool to notice. python tools/test_tools.py"""
import copy, json, pathlib, re, shutil, subprocess, sys, tempfile, unittest
from common import ROOT, fingerprint, hypotheses, page, read, write
import screen, translations as tr

class Repo(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(); self.r = pathlib.Path(self.tmp.name) / 'repo'
        shutil.copytree(ROOT, self.r, ignore=shutil.ignore_patterns('.git', '__pycache__', 'later', 'dist')); self.h = next((self.r / 'hypotheses').glob('H-0001*'))
    def tearDown(self): self.tmp.cleanup()
    def check(self):
        p = subprocess.run([sys.executable, 'tools/check.py'], cwd=self.r, capture_output=True, text=True, encoding='utf-8'); return p.returncode, p.stdout + p.stderr
    def change(self, name, old, new):
        t = read(self.h / name); self.assertIn(old, t); write(self.h / name, t.replace(old, new, 1))
    def result(self, name, **kw):
        p = next((self.h / 'results').glob(name)); r = json.loads(read(p)); r.update(kw); write(p.with_name('T1-extra.json'), json.dumps(r))
    def expect(self, words, code=1):
        c, out = self.check(); self.assertEqual(c, code, out); self.assertIn(words, out)

    def test_clean(self): self.expect('errors: none', 0)
    def test_condition_moved_after_registration(self): self.change('hypothesis.yml', 'refuted_if: ">= 9"', 'refuted_if: ">= 99"'); self.expect('differ from what was registered')
    def test_condition_removed(self): self.change('hypothesis.yml', '    refuted_if: ">= 9"\n', ''); self.expect('missing T1.refuted_if')
    def test_typed_number(self): self.change('index.vi.md', 'co lại.', 'co lại sau 60,5 tỷ năm.'); self.expect('numbers typed')
    def test_unknown_topic(self): self.change('hypothesis.yml', 'topic: dark-energy', 'topic: magic'); self.expect('not in catalogue.yml')
    def test_link_to_nothing(self): self.change('hypothesis.yml', 'links: []', 'links: [{type: extends, to: H-0404@1.0.0, part: claim}]'); self.expect('does not exist')
    def test_runs_disagree(self): self.result('T1-owner-2*', value=7.7); self.expect('void: runs disagree', 0)
    def test_sanity_off(self): self.result('T1-owner-2*', sanity=.5); self.expect('void: sanity check failed', 0)
    def test_someone_else_reran(self): self.result('T1-owner-2*', independent_of_author=True); self.expect('M2 rerun by someone else', 0)
    def test_someone_else_rewrote(self): self.result('T1-owner-2*', independent_of_author=True, rewritten=True); self.expect('M3 rewritten', 0)

class Languages(unittest.TestCase):
    def setUp(self): self.H = hypotheses(); self.s = tr.as_submission(self.H['H-0001'], 'vi')
    def bad(self, words, **kw): self.assertIn(words, ' '.join(tr.check_submission({**self.s, **kw})))
    def test_good(self): self.assertEqual(tr.check_submission(self.s), [])
    def test_old_source(self): self.bad('older English text', source_hash='000000000000')
    def test_closed_language(self): self.bad('not open', language='fr')
    def test_english_is_the_source(self): self.bad('English is the source', language='en')
    def test_lost_number_call(self): self.bad('number calls differ', text=self.s['text'].replace('{{T1.refuted_if}}', 'chín'))
    def test_new_link(self): self.bad('links differ', text=self.s['text'] + '\nhttps://example.com')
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
