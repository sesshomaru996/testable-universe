"""Private review behind Cloudflare Access. No trusted local bypass."""
import base64, hashlib, hmac, html, json, math, os, re, threading, time, urllib.request
import xml.etree.ElementTree as ET
from contextlib import contextmanager
from datetime import date, datetime, timedelta
from http.server import BaseHTTPRequestHandler
from pathlib import Path
from urllib.parse import parse_qsl

import admin
import subscribe
from server import Bounded, database, location, unique

def fetch(url):
    with urllib.request.urlopen(url, timeout=4) as r:
        data = r.read(2**21+1)
        if len(data) > 2**21: raise ValueError
        return data

def decode(s):
    if not re.fullmatch('[A-Za-z0-9_-]+', s): raise ValueError
    raw = base64.urlsafe_b64decode(s+'='*(-len(s)%4))
    if base64.urlsafe_b64encode(raw).rstrip(b'=').decode() != s: raise ValueError
    return raw

class Access:
    def __init__(self):
        self.lock = threading.Lock()
        self.keys = {}
        self.team = None
        self.refresh = self.expiry = 0

    def key(self, team, kid):
        with self.lock:
            now = time.monotonic()
            if team != self.team or now >= self.expiry or kid not in self.keys:
                if now < self.refresh: raise ValueError
                self.refresh = now+60
                keys = json.loads(fetch(team+'/cdn-cgi/access/certs'))['keys']
                self.keys = unique([(k['kid'], k) for k in keys if k['kty']=='RSA'
                                    and k.get('alg','RS256')=='RS256' and k.get('use','sig')=='sig'])
                self.team, self.expiry = team, now+3600
            return self.keys[kid]

    def valid(self, headers):
        try:
            url, team, aud, email = (os.environ[k] for k in ('ADMIN_URL','ACCESS_TEAM','ACCESS_AUD','ADMIN_EMAIL'))
            if not (url.strip() and team.startswith('https://') and aud.strip() and email.strip()): return False
            token, = headers.get_all('Cf-Access-Jwt-Assertion', [])
            head, body, signature = token.split('.')
            h, c = (json.loads(decode(s).decode(), object_pairs_hook=unique) for s in (head, body))
            if h['alg']!='RS256' or not isinstance(h['kid'], str) or not h['kid'] or 'crit' in h: return False
            if c['iss']!=team or c['email']!=email: return False
            audiences = c['aud'] if isinstance(c['aud'], list) else [c['aud']]
            if aud not in audiences or not all(isinstance(a,str) for a in audiences): return False
            start, end = c.get('nbf', 0), c['exp']
            if not all(type(x) in (int,float) and math.isfinite(x) for x in (start,end)): return False
            if not start<=time.time()<end: return False
            raw = decode(signature)
            key = self.key(team, h['kid'])
            n, e = (int.from_bytes(decode(s), 'big') for s in (key['n'],key['e']))
            sig = int.from_bytes(raw, 'big')
            size = (n.bit_length()+7)//8
            if len(raw)!=size or sig>=n or not 3<=e<=2**32 or e%2==0: return False
            digest = hashlib.sha256((head+'.'+body).encode()).digest()
            tail = bytes.fromhex('3031300d060960864801650304020105000420') + digest
            padding = size-len(tail)-3
            if padding < 8: return False
            expected = b'\x00\x01' + b'\xff'*padding + b'\x00' + tail
            return hmac.compare_digest(pow(sig,e,n).to_bytes(size,'big'), expected) and start<=time.time()<end
        except Exception: return False

def private():
    return Path(os.environ['ADMIN_DIR'])/'admin.sqlite3'

@contextmanager
def review(write=False):
    with database(private()) as db:
        db.execute('ATTACH DATABASE ? AS queue', (str(location()),))
        db.execute('BEGIN IMMEDIATE' if write else 'BEGIN')
        if write: db.execute('DELETE FROM notes WHERE id NOT IN (SELECT id FROM queue.items)')
        yield db

def backup():
    today = date.today()
    folder = private().parent/'backups'
    folder.mkdir(exist_ok=True)
    # Wait for intake's migration before taking the first copy.
    with review(True) as db: db.execute('SELECT created FROM queue.items LIMIT 0')
    with review() as db:
        # Pin both read snapshots before copying either database.
        db.execute('SELECT EXISTS(SELECT 1 FROM queue.items), EXISTS(SELECT 1 FROM notes)').fetchone()
        for name, schema in [('queue','queue'), ('admin','main')]:
            path = folder/f'{name}-{today}.sqlite3'
            if path.exists(): continue
            tmp = path.with_suffix('.tmp')
            with database(tmp) as target: db.backup(target, name=schema)
            tmp.replace(path)
    for path in folder.glob('*.sqlite3'):
        match = re.fullmatch(r'(?:queue|admin)-(\d{4}-\d\d-\d\d)\.sqlite3', path.name)
        if match and match[1] < str(today-timedelta(days=14)): path.unlink()

def nightly():
    while True:
        try: backup()
        except Exception as e:
            print('backup failed:', type(e).__name__, flush=True)
            time.sleep(60)
            continue
        time.sleep(3600)

KINDS = dict(submission='Giả thuyết', result='Chạy lại', translation='Bản dịch')
OPEN = dict(received='Đang sàng lọc', waiting='Chờ duyệt', question='Đã hỏi', approved='Đã duyệt')
CLOSED = dict(public='Đã đăng', declined='Đã từ chối')
STATUS = dict(new='Mới', doing='Đang làm', done='Đã xong', parked='Để sau')
ACTIONS = dict(approve='Duyệt', ask='Gửi câu hỏi', decline='Từ chối', published='Đánh dấu đã đăng',
               note='Lưu ghi chú', idea='Tạo ý tưởng từ bài này')
NAV = {'/':'Hàng chờ','/history':'Lịch sử','/ideas':'Ý tưởng','/comments':'Thảo luận','/subscribers':'Người đăng ký'}

def esc(value):  # keep line breaks, or saving a note would turn them into a literal \n
    return html.escape('\n'.join(admin.visible(line) for line in str(value).replace('\r\n', '\n').split('\n')))

def link(value):
    safe = esc(value)
    if isinstance(value,str) and re.fullmatch(r'https?://[^\s/\\]+[^\s\\]*', value, re.I):
        return f'<a href="{safe}" rel="noreferrer">{safe}</a>'
    return safe

def page(title, body):
    current = ' aria-current="page"'
    nav = ''.join(f'<a href="{path}"{current if label==title else ""}>{label}</a>' for path,label in NAV.items())
    return f'''<!doctype html><html lang="vi"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · Quản trị</title><link rel="stylesheet" href="/style.css">
<header><strong>Testable Universe</strong> · Quản trị<nav>{nav}</nav></header>
<main><h1>{title}</h1>{body}</main></html>'''

def select(name, choices, current):
    options = ''.join(f'<option value="{k}"{" selected" if k==current else ""}>{v}</option>' for k,v in choices.items())
    return f'<select name="{name}">{options}</select>'

def title(r):
    body = json.loads(r['body'])
    return body.get('title') or body.get('hypothesis') or body.get('target') or r['id']

def info(r):
    stamp = datetime.fromtimestamp(r['created']).strftime('%d/%m/%Y %H:%M') if r['created'] else 'Chưa rõ ngày'
    return (f'<span class="meta"><span>{esc(KINDS[r["kind"]])}</span>'
            f'<span class="{esc(r["state"])}">{esc((OPEN|CLOSED)[r["state"]])}</span>'
            f'<span>{esc(stamp)}</span></span>')

def inbox(db, path, fields):
    states = OPEN if path=='/' else CLOSED
    kind, state = fields.get('kind',''), fields.get('state','')
    filters = ('<form><label>Loại '+select('kind', {'':'Tất cả', **KINDS}, kind)+'</label>'
               '<label>Trạng thái '+select('state', {'':'Tất cả', **states}, state)+'</label><button>Lọc</button></form>')
    rows = db.execute("""SELECT id,kind,state,created,body FROM items WHERE (state IN ('public','declined'))=?
                         AND (?='' OR kind=?) AND (?='' OR state=?) ORDER BY rowid DESC""",
                      (path=='/history',kind,kind,state,state))
    items = ''.join(f'<a class="card" href="/item/{esc(r["id"])}"><h2>{esc(title(r))}</h2>{info(r)}</a>'
                    for r in rows)
    return filters+(items or '<p class="empty">Không có bài.</p>')

def version(r):
    fields = [r[k] for k in ('body','state','note','report','private_note','replied')]
    return hashlib.sha256(json.dumps(fields).encode()).hexdigest()

LABELS = dict(title='Tiêu đề', idea='Ý tưởng', wrong_if='Sai nếu', author='Tác giả', language='Ngôn ngữ',
              goes_to='Chuyển tới', found='Phát hiện', questions='Câu hỏi')

def fields(obj):
    out = ''
    for k,v in obj.items():
        if isinstance(v,list): v = '\n'.join(map(str,v)) or 'Không có'
        out += f'<dt>{esc(LABELS.get(k,k))}</dt><dd data-field="{esc(k)}">{link(v)}</dd>'
    return out

def detail(db, r):
    body = json.loads(r['body'])
    out = f'<p>{info(r)}</p><h2>Nội dung chưa kiểm chứng</h2><dl>{fields(body)}</dl>'
    if r['kind']=='result': out += '<h2>So sánh lần chạy</h2>'+esc(admin.compare(body))
    if r['report']:
        when = ' trước khi tác giả trả lời' if r['replied'] else ''
        out += f'<section class="report"><h2>Nhận xét AI{when}</h2><dl>'+fields(json.loads(r['report']))+'</dl></section>'
    if r['note']: out += '<h2>Lời nhắn cho tác giả</h2>'+esc(r['note'])
    if r['state']=='approved': out += f'<p><a href="/item/{esc(r["id"])}/json">Tải JSON</a></p>'
    inputs = dict(note='<label>Ghi chú riêng<textarea name="text">'+esc(r['private_note'] or '')+'</textarea></label>',
                  ask='<label>Câu hỏi cho tác giả<textarea name="text" required></textarea></label>',
                  decline='<label>Lý do từ chối<textarea name="text" required></textarea></label>')
    stamp = version(r)
    out += '<h2>Thao tác</h2><div class="actions">'
    for cmd in ['note', *admin.act(db,None,r['id'],''), 'idea']:
        out += (f'<form method="post"><input type="hidden" name="version" value="{stamp}">{inputs.get(cmd,"")}'
                f'<button name="cmd" value="{cmd}">{ACTIONS[cmd]}</button></form>')
    return out+'</div>'

def ideas(db):
    out = ('<form method="post"><label>Tiêu đề<input name="title" required></label>'
           '<label>Nội dung<textarea name="text"></textarea></label><label>Liên kết<input name="link"></label>'
           '<label>Trạng thái '+select('status',STATUS,'new')+'</label><button name="cmd" value="create">Thêm</button></form>')
    for r in db.execute('SELECT * FROM ideas ORDER BY id DESC'):
        out += f'''<article><h2>{esc(r['title'])}</h2><p class="text">{esc(r['text'])}</p>{link(r['link'])}
<form method="post"><input type="hidden" name="id" value="{esc(r['id'])}">
<label>Trạng thái {select('status',STATUS,r['status'])}</label><button name="cmd" value="status">Lưu</button></form></article>'''
    return out

def subscribers(post, data):
    cmd = data['cmd'] if post else None
    if cmd not in (None,'send','skip','resume'): raise ValueError
    # Don't hold a database lock while fetching, or depend on RSS to resume.
    entries = None
    if cmd!='resume':
        try: entries = subscribe.feeds(fetch)
        except Exception: pass
    with review(post) as db:
        pending = db.execute('SELECT count(*) FROM outbox').fetchone()[0]
        items, stamp = subscribe.fresh(db, entries or [])
        if not post:
            rows = db.execute('SELECT * FROM subscribers WHERE confirmed IS NOT NULL ORDER BY confirmed DESC').fetchall()
            out = f'<p>Còn {pending} thư chờ gửi.</p>'
            if pending:
                out += '<form method="post"><button name="cmd" value="resume">Gửi tiếp</button></form>'
            if entries is None: out += '<p>Không tải được danh sách bài mới. Hãy thử lại sau.</p>'
            elif not items: out += '<p class="empty">Chưa có bài mới.</p>'
            else:
                out += '<h2>Bài mới</h2>'
                for item in items:
                    out += '<article>'+'<br>'.join(f'<a href="{esc(u)}">{esc(t)}</a>' for t,u in item.values())+'</article>'
                out += f'<form method="post"><input type="hidden" name="version" value="{stamp}">'
                if not pending and rows and subscribe.configured():
                    out += f'<button name="cmd" value="send">Gửi thư cho {len(rows)} người</button>'
                out += '<button name="cmd" value="skip">Bỏ qua, không gửi</button></form>'
            for lang,label in [('vi','Tiếng Việt'),('en','Tiếng Anh')]:
                group = [r for r in rows if r['language']==lang]
                out += f'<h2>{label}: {len(group)} người đã xác nhận</h2>'
                if group:
                    out += '<table><tr><th>Email</th><th>Xác nhận</th></tr>'+''.join(
                        f'<tr><td>{esc(r["email"])}</td><td>{datetime.fromtimestamp(r["confirmed"]):%d/%m/%Y}</td></tr>'
                        for r in group)+'</table>'
            return 200,page(NAV['/subscribers'],out)
        if cmd!='skip' and not subscribe.configured(): return 503,'Chưa cấu hình gửi thư.'
        if cmd!='resume':
            if not items or stamp!=data.get('version') or (cmd=='send' and (pending or subscribe.sending.locked())):
                return 409,page('Danh sách đã thay đổi','Hãy tải lại trang trước khi thao tác.')
            subscribe.announce(db,items,cmd=='send')
        db.execute("INSERT INTO actions VALUES (?,'subscribers',?)",(time.time(),cmd))
    if cmd!='skip': subscribe.resume(database,location())
    return 303,'',{'Location':'/subscribers'}

def comments():
    repo = 'sesshomaru996/testable-universe'
    out = ''
    for atom, label, url in [(True,'Thảo luận mới','https://github.com/'+repo+'/discussions.atom'),
                             (False,'Vấn đề và đề nghị hợp nhất đang mở','https://api.github.com/repos/'+repo+'/issues')]:
        out += f'<h2>{label}</h2>'
        try:
            data = fetch(url)
            if atom:
                pairs = [(e.findtext('{*}title'), e.find('{*}link').get('href'))
                         for e in ET.fromstring(data).findall('{*}entry')]
            else: pairs = [(i['title'], i['html_url']) for i in json.loads(data)]
            out += ''.join(f'<a class="card" href="{esc(u)}" rel="noreferrer">{esc(t)}</a>'
                           for t,u in pairs if u.startswith('https://github.com/')) or '<p class="empty">Chưa có mục nào.</p>'
        except Exception: out += '<p>Không tải được từ GitHub. Hãy thử lại sau.</p>'
    return out

class Admin(Bounded):
    def __init__(self, address):
        private().parent.mkdir(parents=True, exist_ok=True)
        with database(private()) as db:
            db.executescript("""
                CREATE TABLE IF NOT EXISTS notes(id TEXT PRIMARY KEY, text TEXT);
                CREATE TABLE IF NOT EXISTS ideas(id INTEGER PRIMARY KEY, title TEXT, text TEXT, link TEXT, status TEXT);
                CREATE TABLE IF NOT EXISTS actions(stamp REAL, kind TEXT, action TEXT);
            """)
        self.access = Access()
        self.lock = threading.Lock()
        self.expiry = 0
        super().__init__(address, Handler)

    def feed(self):
        with self.lock:
            if time.monotonic() >= self.expiry:
                self.cached = comments()
                self.expiry = time.monotonic()+600
            return self.cached

def change(db, r, data):
    cmd, text = data['cmd'], data.get('text','')
    target = '/ideas'
    if r:
        kind, key = r['kind'], r['id']
        target = '/item/'+key
        if cmd=='note':
            db.execute('INSERT OR REPLACE INTO notes VALUES (?,?)', (key,text))
        elif cmd=='idea':
            db.execute("INSERT INTO ideas(title,text,link,status) VALUES (?,?,?,'new')",
                       (str(title(r)), str(json.loads(r['body']).get('idea','')), os.environ['ADMIN_URL']+target))  # no author kept
            target = '/ideas'
        else: admin.act(db,cmd,key,text)
    else:
        kind = 'idea'
        if data['status'] not in STATUS: raise ValueError
        if cmd=='create' and data['title'].strip():
            db.execute('INSERT INTO ideas(title,text,link,status) VALUES (?,?,?,?)',
                       (data['title'],text,data.get('link',''),data['status']))
        elif cmd=='status':
            if not db.execute('UPDATE ideas SET status=? WHERE id=?',(data['status'],data['id'])).rowcount: raise ValueError
        else: raise ValueError
    db.execute('INSERT INTO actions VALUES (?,?,?)', (time.time(),kind,cmd))
    return 303, '', {'Location':target}

class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args): pass

    def send_error(self, code, *args, **kwargs):
        self.answer(code, 'Yêu cầu không hợp lệ.')

    def answer(self, code, text, headers=None, mime='text/html; charset=utf-8'):
        body = text.encode()
        self.close_connection = True
        self.send_response(code)
        self.send_header('Content-Type', mime)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Content-Security-Policy', "default-src 'none'; style-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'")
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Cache-Control','no-store')
        self.send_header('Referrer-Policy','same-origin')
        for k,v in (headers or {}).items(): self.send_header(k,v)
        self.end_headers()
        if self.command!='HEAD': self.wfile.write(body)

    def parse_request(self):
        if not super().parse_request(): return False
        if not self.server.access.valid(self.headers) or (self.command=='POST' and
                self.headers.get_all('Origin') != [os.environ['ADMIN_URL']]):
            self.answer(403,'Không có quyền truy cập.')
            return False
        return True

    def do_GET(self):
        try: result = self.route()
        except (ValueError,KeyError): result = 400, 'Dữ liệu hoặc thao tác không hợp lệ.'
        except Exception: result = 503, 'Tạm thời không truy cập được.'
        self.answer(*result)

    do_POST = do_GET

    def route(self):
        path, _, query = self.path.partition('?')
        post = self.command=='POST'
        item = re.fullmatch(r'/item/([\w-]{22})(/json)?', path, re.ASCII)
        if post:
            if 'Transfer-Encoding' in self.headers or len(self.headers.get_all('Content-Length',[]))!=1: return 400,''
            length = self.headers['Content-Length']
            if not re.fullmatch('[0-9]{1,5}',length) or int(length)>65536: return 413,''
            if len(self.headers.get_all('Content-Type',[]))!=1 or self.headers.get_content_type()!='application/x-www-form-urlencoded':
                return 415,''
            raw = self.rfile.read(int(length))
            if len(raw)!=int(length): return 400,''
            query = raw.decode()
            if path not in ('/ideas','/subscribers') and not (item and not item[2]): return 405,''
        data = unique(parse_qsl(query, keep_blank_values=True, errors='strict', max_num_fields=10))
        if path=='/style.css': return 200, Path(__file__).with_name('style.css').read_text('utf-8'), {}, 'text/css'
        if path=='/comments': return 200,page(NAV[path],self.server.feed())
        if path=='/subscribers': return subscribers(post,data)
        with review(post) as db:
            if path in ('/','/history'): return 200,page(NAV[path],inbox(db,path,data))
            if path=='/ideas':
                if post: return change(db,None,data)
                return 200,page(NAV[path],ideas(db))
            if item:
                r = db.execute('SELECT items.*, notes.text AS private_note FROM items LEFT JOIN notes USING(id) WHERE items.id=?',
                               (item[1],)).fetchone()
                if post:
                    if not r or version(r)!=data.get('version'):
                        return 409,page('Bài đã thay đổi','Hãy tải lại trang trước khi thao tác.')
                    return change(db,r,data)
                if r and not item[2]: return 200,page(esc(title(r)),detail(db,r))
                if r and r['state']=='approved':
                    return 200,r['body'],{'Content-Disposition':f'attachment; filename="{item[1]}.json"'},'application/json'
        return 404,'Không tìm thấy.'

if __name__ == '__main__':
    with Admin(('',8081)) as server:
        threading.Thread(target=nightly, daemon=True).start()
        server.serve_forever()
