"""Private intake. Run one process; only the local admin can approve."""
import hashlib, hmac, json, os, queue, re, secrets, smtplib, sqlite3, sys, threading, time, urllib.request
from contextlib import contextmanager
from email.message import EmailMessage
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from socketserver import TCPServer
from urllib.parse import parse_qsl

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
import subscribe
from common import hypotheses
from import_result import LIMIT, unique, validate
from screen import ask, machine, screen
from translations import check_submission

DAY = 86400
ITEM = re.compile(r'/v1/submissions/([\w-]{22})(/reply)?', re.ASCII)
VERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

@contextmanager
def database(path, write=False):
    db = sqlite3.connect(path)
    db.row_factory = sqlite3.Row
    try:
        with db:
            if write: db.execute('BEGIN IMMEDIATE')
            yield db
    finally: db.close()

def location():
    return Path(os.environ['DATA_DIR']) / 'queue.sqlite3'

def cleanup(db):
    db.execute('DELETE FROM subscribers WHERE confirmed IS NULL AND sent <= ?', (time.time()-2*DAY,))
    db.execute("DELETE FROM items WHERE state='declined' AND declined <= ?", (time.time()-90*DAY,))
    db.execute('DELETE FROM hits WHERE stamp <= ?', (time.time()-3600,))

def waiting(db, kind='submission'):
    return db.execute("SELECT count(*) FROM items WHERE kind=? AND state IN ('received','waiting','question')", (kind,)).fetchone()[0]

def verify(secret, token):
    if not secret: return os.getenv('INTAKE_TEST') == '1'
    if not isinstance(token, str) or not 0 < len(token) <= 2048: return False
    data = json.dumps({'secret': secret, 'response': token}).encode()
    req = urllib.request.Request(VERIFY, data, {'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=6) as r:
        return json.load(r).get('success') is True

def notify(key, kind):
    """Mail the owner that something waits. No submitted text goes in: it is a stranger's material."""
    # Pasted values carry hidden characters; addresses and app passwords are plain ASCII without spaces.
    user, password, to = (''.join(c for c in os.getenv(k, '') if '!' <= c <= '~')
                          for k in ('SMTP_USER', 'SMTP_PASSWORD', 'NOTIFY_TO'))
    if not (user and password): return
    command = os.getenv('NOTIFY_COMMAND') or 'docker compose exec intake python intake/admin.py {action} {id}'
    def run(action, extra=''): return command.replace('{action}', action).replace('{id}', key + extra)
    mail = EmailMessage()
    mail['Subject'], mail['From'], mail['To'] = f'Testable Universe: a {kind} is waiting', user, to or user
    url = os.getenv('ADMIN_URL')
    mail.set_content('\n'.join([f'Một bài đang chờ bạn xét. A {kind} is waiting.', '',
        'Đọc / read:', run('show'), '', 'Duyệt / approve:', run('approve'), '',
        'Từ chối (thay LY-DO) / decline:', run('decline', " 'LY-DO'")] +
        (['', url.rstrip('/')+'/item/'+key] if url else [])))
    def send():
        try:
            with smtplib.SMTP_SSL(os.getenv('SMTP_HOST') or 'smtp.gmail.com', int(os.getenv('SMTP_PORT') or 465), timeout=20) as smtp:
                smtp.login(user, password)
                smtp.send_message(mail)
        except Exception as e:  # the item stays in the queue; `admin.py list` still shows it
            print('notify failed:', type(e).__name__, flush=True)
    threading.Thread(target=send, daemon=True).start()

class Bounded(ThreadingHTTPServer):
    server_bind = TCPServer.server_bind  # no reverse DNS lookup on startup

    def __init__(self, address, handler):
        self.slots = threading.BoundedSemaphore(12)
        super().__init__(address, handler)

    def process_request(self, request, client_address):
        request.settimeout(10)
        if self.slots.acquire(False): super().process_request(request, client_address)
        else: self.shutdown_request(request)

    def process_request_thread(self, *args):
        try: super().process_request_thread(*args)
        finally: self.slots.release()

    def handle_error(self, *args): pass  # default prints the peer and traceback

class Intake(Bounded):
    def __init__(self, address, ai=None):
        self.path = location()
        self.path.parent.mkdir(parents=True, exist_ok=True)
        self.H = hypotheses()
        self.ai = ai or (ask if os.getenv('SCREEN_URL') else None)
        self.salt = secrets.token_bytes(32)
        self.jobs = queue.Queue()
        with database(self.path) as db:
            db.executescript("""
                BEGIN;
                CREATE TABLE IF NOT EXISTS items(
                    id TEXT PRIMARY KEY, kind TEXT, body TEXT, state TEXT, author TEXT,
                    report TEXT, note TEXT, replied INTEGER DEFAULT 0, declined REAL);
                -- Replace the live queue's cross-kind constraint in this transaction.
                DROP INDEX IF EXISTS open_author;
                CREATE UNIQUE INDEX IF NOT EXISTS open_submission ON items(author)
                    WHERE kind='submission' AND state NOT IN ('public','declined');
                CREATE UNIQUE INDEX IF NOT EXISTS open_result ON items(
                    author, json_extract(body,'$.hypothesis'), json_extract(body,'$.result.test'))
                    WHERE kind='result' AND state NOT IN ('public','declined');
                CREATE TABLE IF NOT EXISTS subscribers(
                    email TEXT PRIMARY KEY, language TEXT, token TEXT UNIQUE, confirmed REAL, sent REAL);
                CREATE TABLE IF NOT EXISTS announced(url TEXT PRIMARY KEY, stamp REAL);
                CREATE TABLE IF NOT EXISTS outbox(email TEXT PRIMARY KEY, items TEXT);
                CREATE TABLE IF NOT EXISTS hits(address BLOB, stamp REAL);
                CREATE INDEX IF NOT EXISTS expiry ON hits(stamp);
                CREATE INDEX IF NOT EXISTS by_address ON hits(address);
            """)
            if 'created' not in {r['name'] for r in db.execute('PRAGMA table_info(items)')}:
                db.execute('ALTER TABLE items ADD COLUMN created REAL')
            cleanup(db)
            for row in db.execute("SELECT id FROM items WHERE state='received' ORDER BY rowid"):
                self.jobs.put(row['id'])
        self.next_cleanup = time.monotonic()+DAY
        super().__init__(address, Handler)
        self.worker = threading.Thread(target=self.work, daemon=True)
        self.worker.start()

    def service_actions(self):
        if time.monotonic() >= self.next_cleanup:
            with database(self.path) as db: cleanup(db)
            self.next_cleanup = time.monotonic()+DAY

    def server_close(self):
        super().server_close()
        self.jobs.put(None)
        self.worker.join(timeout=2)

    def work(self):
        while (key := self.jobs.get()) is not None:
            with database(self.path) as db:
                row = db.execute("SELECT body FROM items WHERE id=? AND state='received'", (key,)).fetchone()
            if not row: continue
            try:
                result = screen(json.loads(row['body']), self.H, self.ai)
                ai = result['ai'] or {}
                report = dict(goes_to=result['goes_to'], found=ai.get('found', []), questions=ai.get('questions', []))
                encoded = json.dumps(report)
            except Exception:
                report = dict(goes_to='admin_unscreened', found=[], questions=[])
                encoded = json.dumps(report)
            state = 'question' if report['goes_to']=='back_to_author' and report['questions'] else 'waiting'
            with database(self.path) as db:
                db.execute("UPDATE items SET state=?, report=? WHERE id=? AND state='received'", (state, encoded, key))
            if state == 'waiting': notify(key, 'submission')

class Handler(BaseHTTPRequestHandler):
    job = None
    def log_message(self, *args): pass

    def send_error(self, code, *args, **kwargs):
        self.answer(code, {'error': 'bad request'})

    def answer(self, code, obj):
        body = json.dumps(obj).encode()
        self.close_connection = True
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Cache-Control', 'no-store')
        origin = os.getenv('ALLOWED_ORIGIN')
        if origin and getattr(self, 'headers', {}).get('Origin') == origin:
            self.send_header('Access-Control-Allow-Origin', origin)
            self.send_header('Access-Control-Allow-Methods', 'GET, POST')
            self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
        if self.command != 'HEAD': self.wfile.write(body)

    def do_GET(self):
        try: code, obj = self.route()
        except Exception: code, obj = 503, {'error': 'unavailable'}
        try: self.answer(code, obj)
        finally:
            if self.job: self.server.jobs.put(self.job)

    do_POST = do_OPTIONS = do_GET

    def route(self):
        if 'Origin' in self.headers and (not os.getenv('ALLOWED_ORIGIN') or
                self.headers.get_all('Origin') != [os.getenv('ALLOWED_ORIGIN')] or 'Authorization' in self.headers):
            return 403, 'forbidden'
        if self.command == 'OPTIONS': return 200, {}
        secret = os.getenv('TURNSTILE_SECRET')
        enabled = bool(secret) or os.getenv('INTAKE_TEST') == '1'
        subscriptions = enabled and subscribe.configured()
        match = ITEM.fullmatch(self.path)
        if self.command == 'GET':
            with database(self.server.path) as db:
                if self.path == '/v1/health':
                    n = waiting(db)
                    return 200, {'open': enabled and n <= 8, 'waiting': n, 'subscribe': subscriptions}
                if match and not match[2]:
                    row = db.execute("SELECT state,note,report FROM items WHERE id=? AND kind='submission'", (match[1],)).fetchone()
                    if row:
                        state = row['state']
                        out = {'state': 'waiting' if state == 'approved' else state}
                        if state == 'question':
                            out['questions'] = [row['note']] if row['note'] else json.loads(row['report'])['questions']
                        if state == 'declined': out['reason'] = row['note']
                        return 200, out
            return 404, 'not found'

        if 'Transfer-Encoding' in self.headers or len(self.headers.get_all('Content-Length', [])) != 1:
            return 400, 'length required'
        length = self.headers['Content-Length']
        if not re.fullmatch('[0-9]+', length): return 400, 'invalid length'
        if len(length) > 5 or int(length) > LIMIT: return 413, 'too large'
        click = re.fullmatch(r'/v1/unsubscribe/([\w-]+)', self.path, re.ASCII)
        if click:
            if 'Origin' in self.headers: return 403, 'forbidden'
            if self.headers.get_content_type() != 'application/x-www-form-urlencoded': return 415, 'form required'
            raw = self.rfile.read(int(length))
            if len(raw)!=int(length) or not raw.isascii(): return 400, 'invalid form'
            if parse_qsl(raw.decode(), keep_blank_values=True)!=[('List-Unsubscribe','One-Click')]: return 400, 'invalid form'
            with database(self.server.path, True) as db: return subscribe.action(db, 'unsubscribe', click[1])
        if self.headers.get_content_type() != 'application/json': return 415, 'JSON required'
        try:
            raw = self.rfile.read(int(length))
            if len(raw) != int(length): return 400, 'incomplete'
            data = json.loads(raw.decode(), object_pairs_hook=unique if self.path == '/v1/results' else None)
            json.dumps(data, ensure_ascii=False, allow_nan=False).encode()
        except (ValueError, RecursionError): return 400, 'invalid JSON'
        if not isinstance(data, dict): return 422, ['expected an object']
        if self.path == '/v1/translations': return self.translation(data)
        if match and match[2]: return self.submit(data.get('submission', data), match[1])
        if self.path in ('/v1/subscriptions/confirm', '/v1/subscriptions/unsubscribe'):
            with database(self.server.path, True) as db:
                return subscribe.action(db, self.path.split('/')[-1], data.get('token'))
        kind = {'/v1/submissions':'submission', '/v1/results':'result', '/v1/subscriptions':'subscription'}.get(self.path)
        if not kind: return 404, 'not found'
        if not enabled or (kind=='subscription' and not subscriptions): return 503, 'closed'
        if data.get('website'): return 202, {} if kind=='subscription' else {'id': secrets.token_urlsafe(16)}
        address = self.client_address[0]
        if os.getenv('TRUST_CF') == '1': address = self.headers.get('CF-Connecting-IP') or address
        digest = hmac.digest(self.server.salt, address.encode(), 'sha256')
        with database(self.server.path, True) as db:
            db.execute('DELETE FROM hits WHERE stamp <= ?', (time.time()-3600,))
            if db.execute('SELECT count(*) FROM hits WHERE address=?', (digest,)).fetchone()[0] >= 3:
                return 429, 'try later'
            if waiting(db, kind) > 8: return 503, 'closed'
            db.execute('INSERT INTO hits VALUES (?,?)', (digest, time.time()))
        if not verify(secret, data.get('human')): return 403, 'human check failed'
        if kind == 'subscription':
            with database(self.server.path, True) as db:
                code, token = subscribe.register(db, data.get('email'), data.get('language'))
            if token: subscribe.confirmation(data['email'].lower(), data['language'], token)
            return code, {}
        if kind == 'result': return self.result(data)
        return self.submit(data.get('submission'))

    def result(self, data):
        data.pop('human', None)
        if data.pop('website', '') != '': return 422, ['invalid website']
        try: validate(data, self.server.H)
        except ValueError: return 422, ['invalid rerun']
        key = secrets.token_urlsafe(16)
        author = data['result']['runner']['human'].casefold()
        with database(self.server.path, True) as db:
            if waiting(db, 'result') > 8: return 503, 'closed'
            try:
                db.execute("INSERT INTO items(id,kind,body,state,author,created) VALUES (?,'result',?,'waiting',?,?)",
                           (key, json.dumps(data), author, time.time()))
            except sqlite3.IntegrityError: return 409, 'open result for this test'
        notify(key, 'result')
        return 202, {'id': key}

    def submit(self, s, reply=None):
        bad = machine(s, [h['title'] for h in self.server.H.values()])
        if bad: return 422, bad
        author = s['author'].strip().casefold()
        if reply:
            with database(self.server.path, True) as db:
                changed = db.execute("""UPDATE items SET body=?, state='waiting', replied=1, note=NULL
                    WHERE id=? AND kind='submission' AND author=? AND state='question' AND replied=0""", (json.dumps(s), reply, author))
            if not changed.rowcount: return 409, 'reply unavailable'
            notify(reply, 'submission')
            return 202, {'state': 'waiting'}
        with database(self.server.path, True) as db:
            if waiting(db) > 8: return 503, 'closed'
            key = secrets.token_urlsafe(16)
            try:
                db.execute("INSERT INTO items(id,kind,body,state,author,created) VALUES (?,'submission',?,'received',?,?)",
                           (key, json.dumps(s), author, time.time()))
            except sqlite3.IntegrityError: return 409, 'author already has an open item'
        self.job = key
        return 202, {'id': key}

    def translation(self, data):
        scheme, _, token = self.headers.get('Authorization', '').partition(' ')
        lang = data.get('language')
        keys = dict(pair.split(':', 1) for pair in os.getenv('KEEPER_TOKENS', '').split(',') if ':' in pair)
        if not (scheme.lower() == 'bearer' and token and isinstance(lang, str) and lang in keys and
                hmac.compare_digest(keys[lang].lower(), hashlib.sha256(token.encode()).hexdigest())):
            return 401, 'unauthorized'
        try: bad = check_submission(data)
        except (TypeError, ValueError, AttributeError, RecursionError): bad = ['invalid translation fields']
        if bad: return 422, bad
        key = secrets.token_urlsafe(16)
        with database(self.server.path) as db:
            db.execute("INSERT INTO items(id,kind,body,state,created) VALUES (?,'translation',?,'waiting',?)",
                       (key, json.dumps(data), time.time()))
        notify(key, 'translation')
        return 202, 'accepted for review'

if __name__ == '__main__':
    with Intake(('', 8080)) as server: server.serve_forever()
