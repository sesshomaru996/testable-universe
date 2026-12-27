"""Private intake. Run one process; only the local admin can approve."""
import hashlib, hmac, json, os, queue, re, secrets, sqlite3, sys, threading, time, urllib.request
from contextlib import contextmanager
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from socketserver import TCPServer

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
from common import hypotheses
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
    db.execute("DELETE FROM items WHERE state='declined' AND declined <= ?", (time.time()-90*DAY,))
    db.execute('DELETE FROM hits WHERE stamp <= ?', (time.time()-3600,))

def waiting(db):
    return db.execute("SELECT count(*) FROM items WHERE kind='submission' AND state IN ('received','waiting','question')").fetchone()[0]

def verify(secret, token):
    if not secret: return os.getenv('INTAKE_TEST') == '1'
    if not isinstance(token, str) or not 0 < len(token) <= 2048: return False
    data = json.dumps({'secret': secret, 'response': token}).encode()
    req = urllib.request.Request(VERIFY, data, {'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=6) as r:
        return json.load(r).get('success') is True

class Intake(ThreadingHTTPServer):
    server_bind = TCPServer.server_bind  # no reverse DNS lookup on startup

    def __init__(self, address, ai=None):
        self.path = location()
        self.path.parent.mkdir(parents=True, exist_ok=True)
        self.H = hypotheses()
        self.ai = ai or (ask if os.getenv('SCREEN_URL') else None)
        self.salt = secrets.token_bytes(32)
        self.slots = threading.BoundedSemaphore(12)
        self.jobs = queue.Queue()
        with database(self.path) as db:
            db.executescript("""
                BEGIN;
                CREATE TABLE IF NOT EXISTS items(
                    id TEXT PRIMARY KEY, kind TEXT, body TEXT, state TEXT, author TEXT,
                    report TEXT, note TEXT, replied INTEGER DEFAULT 0, declined REAL);
                CREATE UNIQUE INDEX IF NOT EXISTS open_author ON items(author)
                    WHERE state NOT IN ('public','declined');
                CREATE TABLE IF NOT EXISTS hits(address BLOB, stamp REAL);
                CREATE INDEX IF NOT EXISTS expiry ON hits(stamp);
                CREATE INDEX IF NOT EXISTS by_address ON hits(address);
            """)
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

    def process_request(self, request, client_address):
        request.settimeout(10)
        if self.slots.acquire(False): super().process_request(request, client_address)
        else: self.shutdown_request(request)

    def process_request_thread(self, *args):
        try: super().process_request_thread(*args)
        finally: self.slots.release()

    def handle_error(self, *args): pass  # default prints the peer and traceback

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
        match = ITEM.fullmatch(self.path)
        if self.command == 'GET':
            with database(self.server.path) as db:
                if self.path == '/v1/health':
                    n = waiting(db)
                    return 200, {'open': enabled and n <= 8, 'waiting': n}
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
        if len(length) > 5 or int(length) > 20*1024: return 413, 'too large'
        if self.headers.get_content_type() != 'application/json': return 415, 'JSON required'
        try:
            raw = self.rfile.read(int(length))
            if len(raw) != int(length): return 400, 'incomplete'
            data = json.loads(raw.decode())
            json.dumps(data, ensure_ascii=False, allow_nan=False).encode()
        except (ValueError, RecursionError): return 400, 'invalid JSON'
        if not isinstance(data, dict): return 422, ['expected an object']
        if self.path == '/v1/translations': return self.translation(data)
        if match and match[2]: return self.submit(data.get('submission', data), match[1])
        if self.path != '/v1/submissions': return 404, 'not found'
        if not enabled: return 503, 'closed'
        if data.get('website'): return 202, {'id': secrets.token_urlsafe(16)}
        address = self.client_address[0]
        if os.getenv('TRUST_CF') == '1': address = self.headers.get('CF-Connecting-IP') or address
        digest = hmac.digest(self.server.salt, address.encode(), 'sha256')
        with database(self.server.path, True) as db:
            db.execute('DELETE FROM hits WHERE stamp <= ?', (time.time()-3600,))
            if db.execute('SELECT count(*) FROM hits WHERE address=?', (digest,)).fetchone()[0] >= 3:
                return 429, 'try later'
            if waiting(db) > 8: return 503, 'closed'
            db.execute('INSERT INTO hits VALUES (?,?)', (digest, time.time()))
        if not verify(secret, data.get('human')): return 403, 'human check failed'
        return self.submit(data.get('submission'))

    def submit(self, s, reply=None):
        bad = machine(s, [h['title'] for h in self.server.H.values()])
        if bad: return 422, bad
        author = s['author'].strip().casefold()
        with database(self.server.path, True) as db:
            if reply:
                changed = db.execute("""UPDATE items SET body=?, state='waiting', replied=1, note=NULL
                    WHERE id=? AND author=? AND state='question' AND replied=0""", (json.dumps(s), reply, author))
                return (202, {'state': 'waiting'}) if changed.rowcount else (409, 'reply unavailable')
            if waiting(db) > 8: return 503, 'closed'
            key = secrets.token_urlsafe(16)
            try:
                db.execute("INSERT INTO items(id,kind,body,state,author) VALUES (?,'submission',?,'received',?)",
                           (key, json.dumps(s), author))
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
        with database(self.server.path) as db:
            db.execute("INSERT INTO items(id,kind,body,state) VALUES (?,'translation',?,'waiting')",
                       (secrets.token_urlsafe(16), json.dumps(data)))
        return 202, 'accepted for review'

if __name__ == '__main__':
    with Intake(('', 8080)) as server: server.serve_forever()
