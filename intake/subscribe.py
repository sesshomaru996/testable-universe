"""Double opt-in and publication mail. Only the private admin drains the outbox."""
import hashlib, json, os, re, secrets, smtplib, ssl, threading, time
import xml.etree.ElementTree as ET
from contextlib import contextmanager
from email.message import EmailMessage
from email.policy import SMTP

ATOM = r"[a-z0-9!#$%&'*+/=?^_\x60{|}~-]+"
LABEL = r'[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?'
ADDRESS = re.compile(rf'{ATOM}(?:\.{ATOM})*@(?:{LABEL}\.)+[a-z]{{2,63}}')
sending = threading.Lock()

def configured():
    return all(os.getenv(k) for k in ('MAIL_PASSWORD','MAIL_FROM','ALLOWED_ORIGIN'))

def register(db, email, language):
    if not isinstance(email,str) or not email.isascii() or len(email)>254 or language not in ('en','vi'):
        return 422, None
    email = email.lower()
    if not ADDRESS.fullmatch(email) or email.index('@')>64: return 422, None
    now = time.time()
    # Anonymous hits survive unsubscribe and restart. Check before looking up the address.
    if db.execute('SELECT count(*) FROM hits WHERE address IS NULL AND stamp>?',(now-3600,)).fetchone()[0]>=30:
        return 503, None
    row = db.execute('SELECT confirmed,sent FROM subscribers WHERE email=?',(email,)).fetchone()
    if row and (row['confirmed'] is not None or row['sent']>now-3600): return 202, None
    token = secrets.token_urlsafe(32)
    db.execute('INSERT OR REPLACE INTO subscribers VALUES (?,?,?,NULL,?)',(email,language,token,now))
    db.execute('INSERT INTO hits VALUES (NULL,?)',(now,))
    return 202, token

def action(db, cmd, token):
    if not isinstance(token,str): return 404, {}
    if cmd=='confirm':
        changed = db.execute('''UPDATE subscribers SET confirmed=coalesce(confirmed,?)
                                WHERE token=? AND (confirmed IS NOT NULL OR sent>?)''',
                             (time.time(),token,time.time()-48*3600))
    else:
        db.execute('DELETE FROM outbox WHERE email=(SELECT email FROM subscribers WHERE token=?)',(token,))
        changed = db.execute('DELETE FROM subscribers WHERE token=?',(token,))
    return (200 if changed.rowcount else 404), {}

@contextmanager
def connection():
    with smtplib.SMTP_SSL(os.getenv('MAIL_HOST') or 'smtp.resend.com', int(os.getenv('MAIL_PORT') or 465),
                          timeout=20, context=ssl.create_default_context()) as smtp:
        smtp.login(os.getenv('MAIL_USER') or 'resend', os.environ['MAIL_PASSWORD'])
        yield smtp

def message(email, language, token, items=None):
    vi = language=='vi'
    page = os.environ['ALLOWED_ORIGIN'].rstrip('/') + ('/vi/' if vi else '/') + 'subscribe/#'
    # Keep the one-click URL literal rather than folding it into encoded words.
    mail = EmailMessage(policy=SMTP.clone(max_line_length=998))
    mail['From'], mail['To'] = os.environ['MAIL_FROM'], email
    if items is None:
        subject = 'Xác nhận đăng ký nhận bài' if vi else 'Confirm your subscription'
        text = ('Để nhận thư khi có bài viết hoặc giả thuyết mới, hãy mở liên kết này và bấm xác nhận trong 48 giờ:'
                if vi else 'To hear about new articles and hypotheses, open this link and confirm within 48 hours:')
        text += '\n\n'+page+'confirm='+token
    else:
        subject = 'Bài mới' if vi else 'New publications'
        text = '\n\n'.join(title+'\n'+url for title,url in items)
        text += '\n\n'+('Ngừng nhận thư' if vi else 'Unsubscribe')+':\n'+page+'unsubscribe='+token
        api = os.getenv('API_URL')
        if api:
            mail['List-Unsubscribe'] = '<'+api.rstrip('/')+'/v1/unsubscribe/'+token+'>'
            mail['List-Unsubscribe-Post'] = 'List-Unsubscribe=One-Click'
    mail['Subject'] = 'Testable Universe: '+subject
    mail.set_content(text)
    return mail

def confirmation(email, language, token):
    def send():
        try:
            with connection() as smtp: smtp.send_message(message(email,language,token))
        except Exception as e: print('confirmation failed:', type(e).__name__, flush=True)
    threading.Thread(target=send, daemon=True).start()

def feeds(fetch):
    site = os.environ['ALLOWED_ORIGIN'].rstrip('/')+'/'
    def read(base):
        channel = ET.fromstring(fetch(base+'feed.xml')).find('channel')
        entries = {}
        for item in channel.findall('item'):
            url, title = item.findtext('link'), item.findtext('title')
            if not url.startswith(base) or re.search(r'[\s\\]',url) or not title: raise ValueError
            entries[url[len(base):]] = (' '.join(title.split()),url)
        return entries
    en, vi = read(site), read(site+'vi/')
    return [dict(en=en[path],vi=vi[path]) for path in en]

def fresh(db, entries):
    known = {r[0] for r in db.execute('SELECT url FROM announced')}
    items = [item for item in entries if item['en'][1] not in known]
    return items, hashlib.sha256(json.dumps(items).encode()).hexdigest()

def announce(db, items, send):
    if send:
        for lang in ('en','vi'):
            body = json.dumps([item[lang] for item in items])
            db.execute('INSERT INTO outbox SELECT email,? FROM subscribers WHERE confirmed IS NOT NULL AND language=?',
                       (body,lang))
    db.executemany('INSERT INTO announced VALUES (?,?)',[(i['en'][1],time.time()) for i in items])

def resume(database, path):
    def run():
        try:
            with connection() as smtp:
                while True:
                    with database(path) as db:
                        r = db.execute('''SELECT email,language,token,items FROM outbox JOIN subscribers USING(email)
                                          WHERE confirmed IS NOT NULL ORDER BY outbox.rowid LIMIT 1''').fetchone()
                    if not r: break
                    # One refused address must not hold back everyone behind it; a quota or server error stops.
                    try: smtp.send_message(message(r['email'],r['language'],r['token'],json.loads(r['items'])))
                    except smtplib.SMTPRecipientsRefused: print('announcement refused one address', flush=True)
                    with database(path) as db:
                        db.execute('DELETE FROM outbox WHERE email=?',(r['email'],))
        except Exception as e: print('announcement failed:', type(e).__name__, flush=True)
        finally: sending.release()
    if sending.acquire(False): threading.Thread(target=run, daemon=True).start()
