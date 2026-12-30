"""Loopback only. No endpoint or secrets needed."""
import hashlib, io, json, os, secrets, shutil, threading, time, unittest
from contextlib import redirect_stdout
from http.client import HTTPConnection
from unittest.mock import patch
import server, admin, import_result
from check import runs
from common import ROOT, read, fingerprint

BASE = '/v1/submissions'
RESULTS = '/v1/results'
GOOD = dict(title='A new pendulum', idea='Change its length.', wrong_if='The period stays the same.',
            author='@Writer', language='en')
ORIGIN = 'https://example.invalid'

def answer(decision='pass', found=None, questions=None):
    return json.dumps(dict(decision=decision, hidden_instructions=False, found=found or [],
                           already_open=None, questions=questions or []))

class Tests(unittest.TestCase):
    def setUp(self):
        folder = ROOT / 'intake' / ('tmp-'+secrets.token_hex(10))
        folder.mkdir()
        self.addCleanup(shutil.rmtree, folder)
        env = patch.dict(os.environ, DATA_DIR=str(folder), INTAKE_TEST='1', TURNSTILE_SECRET='',
                         TRUST_CF='0', ALLOWED_ORIGIN=ORIGIN, SCREEN_URL='', KEEPER_TOKENS='',
                         MAIL_PASSWORD='', MAIL_FROM='', SMTP_USER='', SMTP_PASSWORD='', NOTIFY_TO='', NOTIFY_COMMAND='')
        env.start()
        self.addCleanup(env.stop)
        # These throwaway databases need no power-loss protection.
        connect = server.sqlite3.connect
        def temporary(path):
            db = connect(path)
            db.execute('PRAGMA synchronous=OFF')
            return db
        fast = patch.object(server.sqlite3, 'connect', temporary)
        fast.start()
        self.addCleanup(fast.stop)
        self.calls = 0
        self.result = answer()
        self.start()
        self.addCleanup(self.stop)

    def start(self):
        def fake(messages):
            self.calls += 1
            if not self.result: raise TimeoutError
            return self.result
        self.http = server.Intake(('127.0.0.1', 0), fake)
        self.thread = threading.Thread(target=self.http.serve_forever, args=(.01,))
        self.thread.start()

    def stop(self):
        self.http.shutdown()
        self.thread.join()
        self.http.server_close()

    def request(self, path, data=None, status=200, headers=None, method=None):
        conn = HTTPConnection(*self.http.server_address, timeout=3)
        try:
            body = data if isinstance(data, bytes) or data is None else json.dumps(data)
            conn.request(method or ('POST' if body else 'GET'), path, body,
                         {'Content-Type':'application/json', **(headers or {})})
            res = conn.getresponse()
            payload = json.loads(res.read())
            self.assertEqual(res.status, status, payload)
            self.assertEqual(res.getheader('X-Content-Type-Options'), 'nosniff')
            self.assertEqual(res.getheader('Cache-Control'), 'no-store')
            self.headers = res.headers
            return payload
        finally: conn.close()

    def send(self, status=202, website='', headers=None, **fields):
        return self.request(BASE, dict(submission={**GOOD, **fields}, website=website, human='fake'), status, headers)

    def item(self, state='waiting', **fields):
        key = self.send(**fields)['id']
        until = time.monotonic()+2
        while time.monotonic() < until:
            res = self.request(BASE+'/'+key)
            if res['state'] == state: return key
            time.sleep(.01)
        self.fail(res)

    def cli(self, *args):
        buf = io.StringIO()
        with redirect_stdout(buf): admin.main(list(args))
        return buf.getvalue()

    def rerun(self, name='@Writer', i='H-0001', test='T1'):
        h = self.http.H[i]
        t = next(t for t in h['tests'] if t['id'] == test)
        r = next(r for r in runs(h, t) if r['version'] == h['version'])
        return dict(hypothesis=i, human='fake', website='',
                    result=dict(r, runner=dict(human=name, ai='none'), independent_of_author=True))

    def test_subscription(self):
        path = '/v1/subscriptions'
        data = dict(email='Reader+1@example.invalid', language='vi', website='', human='fake')
        self.request(path,data,503)
        os.environ.update(MAIL_FROM='news@example.invalid',MAIL_PASSWORD='fake')
        self.assertTrue(self.request('/v1/health')['subscribe'])
        sent = threading.Event()
        with patch.object(server.smtplib,'SMTP_SSL') as smtp:
            mail = smtp.return_value.__enter__.return_value.send_message
            mail.side_effect = lambda m: sent.set()
            self.assertEqual(self.request(path,dict(data,website='trap'),202),{})
            self.assertEqual(self.request(path,data,202),{})
            self.assertTrue(sent.wait(3))
            msg = mail.call_args.args[0]
            self.assertEqual(msg['To'],data['email'].lower())
            token = msg.get_content().split(ORIGIN+'/vi/subscribe/#confirm=')[1].strip()
            self.assertEqual(self.request(path,data,202),{})
            self.request(path+'/confirm',dict(token='unknown'),404)
            self.request(path+'/confirm',dict(token=token))
            with server.database(server.location()) as db:
                self.assertTrue(db.execute('SELECT confirmed FROM subscribers').fetchone()[0])
                db.execute('UPDATE subscribers SET sent=0')
                db.execute("INSERT INTO outbox SELECT email,'[]' FROM subscribers")
            self.assertEqual(self.request(path,dict(data,language='en'),202),{})
            self.request(path,data,429)
            mail.assert_called_once()
        self.request(path+'/unsubscribe',dict(token=token))
        self.request(path+'/unsubscribe',dict(token=token),404)
        with server.database(server.location()) as db:
            self.assertFalse(db.execute('SELECT * FROM outbox').fetchall())

    def test_subscription_limits(self):
        path = '/v1/subscriptions'
        os.environ.update(MAIL_FROM='news@example.invalid',MAIL_PASSWORD='fake',TRUST_CF='1')
        data = dict(email='reader@example.invalid',language='en',human='fake')
        with patch.object(server.subscribe,'confirmation') as send:
            for i,address in enumerate(['bad',[], 'a@b..cz','a@-b.cz','a b','a,b','a"','<x>','a\n','é','a'*255]):
                self.request(path,dict(data,email=address+'@example.invalid' if i>=4 else address),422,
                             {'CF-Connecting-IP':str(i)})
            self.request(path,dict(data,language='fr'),422)
            with patch.object(server,'verify',return_value=False): self.request(path,data,403)
            for i in range(31):
                self.request(path,dict(data,email=str(i)+data['email']),503 if i==30 else 202,
                             {'CF-Connecting-IP':'reader'+str(i)})
            self.assertEqual(send.call_count,30)
        token = send.call_args.args[2]
        click = '/v1/unsubscribe/'+token
        headers = {'Content-Type':'application/x-www-form-urlencoded'}
        self.request(click,status=404)
        self.request(click,b'no',400,headers)
        self.request(click,b'List-Unsubscribe=One-Click',200,headers)
        self.request(click,b'List-Unsubscribe=One-Click',404,headers)
        with server.database(server.location()) as db:
            db.execute('UPDATE subscribers SET sent=0')
            db.execute('UPDATE subscribers SET confirmed=1 WHERE rowid=1')
            server.cleanup(db)
            self.assertEqual(db.execute('SELECT count(*) FROM subscribers').fetchone()[0],1)

    def test_result_review_and_import(self):
        data = self.rerun()
        with patch.object(server, 'notify') as mail:
            key = self.request(RESULTS, data, 202)['id']
            mail.assert_called_once_with(key, 'result')
        self.assertEqual(self.calls, 0)
        self.request(BASE+'/'+key, status=404)
        self.assertIn('result waiting', self.cli('list'))
        self.assertIn('within tolerance: yes', self.cli('show', key))
        with self.assertRaises(SystemExit): self.cli('ask', key, 'why?')
        with self.assertRaises(SystemExit): self.cli('export', key)
        self.cli('approve', key)
        exported = self.cli('export', key)
        self.assertEqual(json.loads(exported), {k:data[k] for k in ('hypothesis','result')})
        folder = server.location().parent
        path = folder / 'export.json'
        path.write_text(exported, encoding='utf-8')
        local = dict(self.http.H['H-0001'], dir=folder)
        with patch.object(import_result, 'hypotheses', return_value={'H-0001':local}):
            first = import_result.import_result(path)
            self.assertEqual(first.parent, folder / 'results')
            self.assertNotEqual(first, import_result.import_result(path))
            self.assertEqual(json.loads(read(first)), data['result'])
            local['version'] = '2.0.0'
            with self.assertRaises(ValueError): import_result.import_result(path)
            local['version'] = data['result']['version']
            path.write_text(exported.replace('@Writer', '@../bad'), encoding='utf-8')
            with self.assertRaises(ValueError): import_result.import_result(path)
        self.cli('published', key)
        self.assertNotIn(key, self.cli('list'))

    def test_result_disagreement(self):
        data = self.rerun()
        data['result']['value'] += 100
        key = self.request(RESULTS, data, 202)['id']
        self.assertIn('within tolerance: no', self.cli('show', key))
        self.cli('decline', key, 'not reproducible')
        with self.assertRaises(SystemExit): self.cli('export', key)
        self.request(RESULTS, data, 202)

    def test_result_migration_and_scope(self):
        key = self.item()
        self.stop()
        with server.database(server.location()) as db:
            db.executescript("""DROP INDEX open_result; DROP INDEX open_submission;
                CREATE UNIQUE INDEX open_author ON items(author) WHERE state NOT IN ('public','declined');""")
        self.start()
        self.assertIn(key, self.cli('list'))
        self.request(RESULTS, self.rerun(), 202)
        self.request(RESULTS, self.rerun('@WRITER'), 409)
        self.request(RESULTS, self.rerun(test='T2'), 202)
        self.send(429, author='other')
        self.stop()
        self.start()
        self.send(409)
        self.request(RESULTS, self.rerun(i='H-0002'), 202)
        self.request(RESULTS, self.rerun(), 409)

    def test_result_cap(self):
        os.environ['TRUST_CF'] = '1'
        for i in range(9):
            key = self.request(RESULTS, self.rerun('@n'+str(i)), 202, {'CF-Connecting-IP':str(i)})['id']
        self.request(RESULTS, self.rerun(), 503)
        self.assertTrue(self.request('/v1/health')['open'])
        self.send()
        self.cli('approve', key)
        self.request(RESULTS, self.rerun(), 202)

    def test_result_gate(self):
        data = self.rerun()
        self.request(RESULTS, data, 403, {'Origin':ORIGIN+'.bad'})
        self.request(RESULTS, dict(data, website='trap'), 202)
        self.request(RESULTS, dict(data, extra='x'*20480), 413)
        with patch.object(server, 'verify', return_value=False) as verify:
            self.request(RESULTS, data, 403)
            verify.assert_called_once_with('', 'fake')
        del os.environ['INTAKE_TEST']
        self.request(RESULTS, data, 503)
        self.assertEqual(self.cli('list'), '')

    def test_result_invalid(self):
        os.environ['TRUST_CF'] = '1'
        data = self.rerun()
        r = data['result']
        bad = [dict(data, hypothesis='H-9999'), dict(data, hypothesis=[]), dict(data, extra=True),
               dict(data, result=[]), dict(data, result={k:v for k,v in r.items() if k!='sanity'})]
        for change in [dict(test='T9'), dict(version='old'), dict(value=True), dict(best_x='1'),
                       dict(sanity=None), dict(unknown=2), dict(machine='a\u200bb'), dict(machine='x\n'),
                       dict(machine='a'*161), dict(code='other'), dict(ran_on='2026-02-30'),
                       dict(rewritten=0), dict(independent_of_author=False), dict(independent_of_author=1),
                       dict(runner=dict(r['runner'], more='x')), dict(runner=dict(r['runner'], ai=[]))]:
            bad.append(dict(data, result=dict(r, **change)))
        bad.extend(self.rerun(n) for n in ['@SESSHOMARU996', '@../bad', '@'+'x'*40, 'name', '@a\u3164'])
        for i, payload in enumerate(bad):
            with self.subTest(i=i): self.request(RESULTS, payload, 422, {'CF-Connecting-IP':str(i)})
        self.request(RESULTS, dict(data, result=dict(r, value=float('inf'))), 400)
        duplicate = json.dumps(data).replace('"result": {', '"result": {"value":0,')
        self.request(RESULTS, duplicate.encode(), 400)
        self.http.H['H-0001']['stage'] = 'closed'
        self.request(RESULTS, data, 422)
        self.assertEqual(self.cli('list'), '')

    def test_admin(self):
        key = self.item(idea='x\ny')
        self.assertIn('admin_ready', self.cli('list'))
        shown = self.cli('show', key)
        self.assertIn(r'x\ny', shown)
        self.assertIn('AI (untrusted', shown)
        with self.assertRaises(SystemExit): self.cli('export', key)
        with self.assertRaises(SystemExit): self.cli('published', key)
        self.cli('ask', key, 'Why?')
        self.assertEqual(self.request(BASE+'/'+key), {'state':'question','questions':['Why?']})
        self.cli('approve', key)
        self.assertEqual(json.loads(self.cli('export', key)), dict(GOOD, idea='x\ny'))
        self.assertEqual(self.request(BASE+'/'+key), {'state':'waiting'})
        self.cli('published', key)
        self.assertEqual(self.request(BASE+'/'+key), {'state':'public'})
        self.assertNotIn(key, self.cli('list'))

    def test_faults(self):
        self.assertIn('title is empty', self.send(422, title=''))
        self.request(BASE, {}, 413, {'Content-Length':'20481'})
        self.request(BASE, {}, 415, {'Content-Type':'text/plain'})
        self.assertEqual(self.cli('list'), '')

    def test_trap(self):
        key = self.send(website='filled')['id']
        self.request(BASE+'/'+key, status=404)
        self.assertEqual(self.cli('list'), '')

    def test_rate(self):
        for i in range(4):
            self.send(429 if i==3 else 202, author=str(i), headers={'CF-Connecting-IP':f'192.0.2.{i}'})

    def test_author(self):
        self.item()
        self.send(409, author=' @WRITER ')

    def test_full(self):
        os.environ['TRUST_CF'] = '1'
        for i in range(9):
            self.send(author=str(i), headers={'CF-Connecting-IP':f'192.0.2.{i}'})
        self.assertEqual(self.request('/v1/health'), {'waiting':9, 'open':False, 'subscribe':False})
        self.send(503)

    def test_failure(self):
        self.result = None
        self.item()
        self.assertIn('admin_unscreened', self.cli('list'))

    def test_flag(self):
        self.result = answer(found=[{'kind':'invented','why':'private finding'}])
        key = self.item()
        self.assertIn('admin_flagged', self.cli('list'))
        self.assertEqual(self.request(BASE+'/'+key), {'state':'waiting'})
        with self.assertRaises(SystemExit): self.cli('export', key)

    def test_reply(self):
        self.result = answer('needs_fix', questions=['How long?'])
        key = self.item('question')
        path = BASE+'/'+key
        self.assertEqual(self.request(path), {'state':'question','questions':['How long?']})
        self.request(path+'/reply', {}, 422)
        self.request(path+'/reply', dict(GOOD, number='10'), 202)
        self.request(path+'/reply', GOOD, 409)
        self.assertEqual(self.request(path), {'state':'waiting'})
        self.assertEqual(self.calls, 1)
        with self.assertRaises(SystemExit): self.cli('ask', key, 'Again?')
        self.cli('approve', key)
        self.assertEqual(json.loads(self.cli('export', key))['number'], '10')

    def test_translation(self):
        os.environ['KEEPER_TOKENS'] = 'vi:'+hashlib.sha256(b'test').hexdigest()
        path = '/v1/translations'
        text = read(ROOT/'i18n/en/ui.json')
        data = dict(language='vi', target='ui', source_hash=fingerprint(text), text=text,
                    translated_by={'human':'@person'}, checked_by='none')
        auth = {'Authorization':'Bearer test'}
        self.request(path, data, 401, {'Authorization':'Bearer wrong'})
        self.request(path, dict(data, language='fr'), 401, auth)
        self.request(path, dict(data, source_hash='old'), 422, auth)
        self.assertEqual(self.request(path, data, 202, auth), 'accepted for review')
        self.assertIn('translation waiting', self.cli('list'))

    def test_cors(self):
        self.request(BASE, status=403, headers={'Origin':ORIGIN+'.bad'}, method='OPTIONS')
        self.assertNotIn('Access-Control-Allow-Origin', self.headers)
        self.request(BASE, headers={'Origin':ORIGIN}, method='OPTIONS')
        self.assertEqual(self.headers['Access-Control-Allow-Origin'], ORIGIN)
        self.assertEqual(self.headers['Access-Control-Allow-Headers'], 'Content-Type')

    def test_closed(self):
        del os.environ['INTAKE_TEST']
        self.assertFalse(self.request('/v1/health')['open'])
        self.assertEqual(self.send(503), 'closed')

    def test_turnstile(self):
        os.environ['TURNSTILE_SECRET'] = 'test-only'
        with patch.object(server.urllib.request, 'urlopen') as call:
            call.return_value.__enter__.side_effect = [io.BytesIO(b'{"success":false}'), io.BytesIO(b'{"success":true}')]
            self.send(403)
            self.assertEqual(self.cli('list'), '')
            self.item()
            req = call.call_args.args[0]
            self.assertEqual(req.full_url, server.VERIFY)
            self.assertEqual(json.loads(req.data), {'secret':'test-only','response':'fake'})

    def test_background(self):
        release = threading.Event()
        def slow(messages):
            release.wait(4)
            return answer()
        self.http.ai = slow
        try:
            key = self.send()['id']
            self.assertEqual(self.request(BASE+'/'+key), {'state':'received'})
            with self.assertRaises(SystemExit): self.cli('approve', key)
        finally: release.set()

    def test_no_endpoint(self):
        self.http.ai = None
        self.item()
        self.assertIn('admin_unscreened', self.cli('list'))

    def test_cleanup(self):
        key = self.item()
        self.cli('decline', key, 'Off topic')
        self.assertEqual(self.request(BASE+'/'+key), {'state':'declined','reason':'Off topic'})
        with server.database(server.location()) as db:
            db.execute('UPDATE items SET declined=?', (time.time()-91*server.DAY,))
        self.http.next_cleanup = 0
        self.request('/v1/health')
        time.sleep(.05)
        self.request(BASE+'/'+key, status=404)

    def test_restart(self):
        key = self.item()
        old = self.item(author='another')
        self.cli('decline', old, 'Not a hypothesis')
        self.stop()
        with server.database(server.location()) as db:
            db.execute("UPDATE items SET state='received', report=NULL WHERE id=?", (key,))
            db.execute('UPDATE items SET declined=0 WHERE id=?', (old,))
        self.start()
        self.request(BASE+'/'+old, status=404)
        for _ in range(100):
            if self.request(BASE+'/'+key)['state'] == 'waiting': break
            time.sleep(.01)
        self.assertEqual(self.calls, 3)

    def test_mail_carries_commands_and_no_submitted_text(self):
        sent = threading.Event(); mails = []
        class Fake:
            def __init__(self, *a, **k): pass
            def __enter__(self): return self
            def __exit__(self, *a): pass
            def login(self, *a): mails.append(a)
            def send_message(self, mail): mails.append(mail); sent.set()
        with patch.object(server.smtplib, 'SMTP_SSL', Fake), patch.dict(os.environ, ADMIN_URL=ORIGIN,
                SMTP_USER='a\ufffd@example.invalid', SMTP_PASSWORD='ab\xa0cd'):
            key = self.request(BASE, {'submission': GOOD}, 202)['id']
            self.assertTrue(sent.wait(3))
        self.assertEqual(mails[0], ('a@example.invalid', 'abcd'))
        text = mails[1].get_content()
        self.assertIn('admin.py show ' + key, text)
        self.assertIn(ORIGIN+'/item/'+key, text)
        with server.database(server.location()) as db:
            self.assertGreater(db.execute('SELECT created FROM items WHERE id=?',(key,)).fetchone()[0], 0)
        self.assertNotIn(GOOD['title'], text)

if __name__ == '__main__': unittest.main()
