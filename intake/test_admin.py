"""Loopback only. Throwaway RSA key and databases; no external services."""
import base64, hashlib, json, os, re, secrets, shutil, threading, time, unittest
from datetime import date, timedelta
from http.client import HTTPConnection
from pathlib import Path
from unittest.mock import patch
from urllib.parse import urlencode
import server, admin_web as web

URL, TEAM = 'https://admin.invalid', 'https://team.invalid'
JWT = 'Cf-Access-Jwt-Assertion'
KEY = 'a'*22
ITEM = '/item/'+KEY
HOSTILE = '</textarea><script>"&\u202e'
ENV = dict(ADMIN_URL=URL, ACCESS_TEAM=TEAM, ACCESS_AUD='aud', ADMIN_EMAIL='review@example.invalid')

def prime():
    # Miller-Rabin, test fixtures only.
    while True:
        n = secrets.randbits(512) | (1<<511) | 1
        if (n-1)%65537==0: continue
        d = n-1
        while d%2==0: d //= 2
        for _ in range(24):
            x, k = pow(2+secrets.randbelow(n-3),d,n), d
            if x==1: continue
            while x!=n-1 and k<n-1: x, k = x*x%n, k*2
            if k==n-1: break
        else: return n

def encode(raw):
    return base64.urlsafe_b64encode(raw).rstrip(b'=').decode()

class Tests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        p,q = prime(),prime()
        cls.n, cls.d = p*q, pow(65537,-1,(p-1)*(q-1))
        cls.jwk = dict(kid='one', kty='RSA', n=encode(cls.n.to_bytes(128,'big')), e='AQAB')

    def sign(self, header=None, missing='', bad_padding=False, **changes):
        claims = dict(iss=TEAM,aud=['other','aud'],email=ENV['ADMIN_EMAIL'],exp=time.time()+300)
        claims.update(changes)
        claims.pop(missing,None)
        h = dict(kid='one',alg='RS256')
        h.update(header or {})
        message = '.'.join(encode(json.dumps(v).encode()) for v in (h,claims))
        digest = hashlib.sha256(message.encode()).digest()
        block = b'\0\1'+b'\xff'*74 + bytes.fromhex('003031300d060960864801650304020105000420') + digest
        if bad_padding: block = block[:10]+b'\xfe'+block[11:]
        sig = pow(int.from_bytes(block,'big'),self.d,self.n)
        return message+'.'+encode(sig.to_bytes(128,'big'))

    def setUp(self):
        temp = Path(__file__).parent / ("tmp-"+secrets.token_hex(10))
        temp.mkdir()
        self.addCleanup(shutil.rmtree,temp)
        env = patch.dict(os.environ, **ENV, DATA_DIR=str(temp), ADMIN_DIR=str(temp/'private'))
        env.start()
        self.addCleanup(env.stop)
        fake = patch.object(web,'fetch',return_value=json.dumps(dict(keys=[self.jwk])).encode())
        self.fetch = fake.start()
        self.addCleanup(fake.stop)
        with server.database(server.location()) as db:
            db.execute('''CREATE TABLE items(id TEXT PRIMARY KEY, kind TEXT, body TEXT, state TEXT, author TEXT,
                          report TEXT, note TEXT, replied INTEGER DEFAULT 0, declined REAL)''')
            db.execute("INSERT INTO items(id,kind,body,state,report) VALUES (?,'submission',?,'waiting',?)",
                       (KEY,json.dumps(dict(title=HOSTILE,link='javascript:alert(1)',source='https://example.invalid/')),
                        json.dumps(dict(found=HOSTILE))))
        with server.Intake(('127.0.0.1',0)): pass
        self.http = web.Admin(('127.0.0.1',0))
        self.addCleanup(self.http.server_close)
        thread = threading.Thread(target=self.http.serve_forever,args=(.01,))
        thread.start()
        self.addCleanup(thread.join)
        self.addCleanup(self.http.shutdown)
        self.token = self.sign()

    def request(self, path=ITEM, status=200, data=None, token=None, origins=(URL,), mime='application/x-www-form-urlencoded'):
        conn = HTTPConnection(*self.http.server_address,timeout=4)
        try:
            headers = {JWT:self.token if token is None else token, 'Content-Type':mime}
            if not headers[JWT]: del headers[JWT]
            for name,value in zip(('Origin','origin'), origins): headers[name] = value
            body = None if data is None else urlencode(data)
            if status==413:
                headers['Content-Length'] = str(len(body))
                body = ''
            conn.request('GET' if data is None else 'POST',path,body,headers)
            res = conn.getresponse()
            text = res.read().decode()
            self.assertEqual(res.status,status,text)
            self.assertEqual(res.getheader('Referrer-Policy'),'same-origin')
            self.assertEqual(res.getheader('Cache-Control'),'no-store')
            self.assertEqual(res.getheader('X-Content-Type-Options'),'nosniff')
            self.assertIn("default-src 'none'",res.getheader('Content-Security-Policy'))
            return text
        finally: conn.close()

    def stamp(self): return re.search('name="version" value="(.*?)"',self.request())[1]

    def test_access(self):
        self.request('/')
        self.request('/style.css',token=self.sign(aud='aud',nbf=time.time()-5))
        self.fetch.assert_called_once_with(TEAM+'/cdn-cgi/access/certs')
        for k in ENV:
            with patch.dict(os.environ,{k:''}): self.request(status=403)
        for k in ('iss','aud','email','exp'): self.request(status=403,token=self.sign(missing=k))
        for change in [dict(iss=TEAM+'.evil'),dict(email='other'),dict(aud='not-aud'),dict(aud=['bad']),
                       dict(aud={'aud':1}),dict(exp=time.time()-1),dict(exp='9999999999'),dict(exp=float('inf')),
                       dict(nbf=time.time()+600),dict(nbf=None),dict(nbf=False),dict(bad_padding=True),
                       dict(header={'alg':'none'}),dict(header={'alg':'HS256'}),dict(header={'kid':''}),
                       dict(header={'kid':'two'}),dict(header={'kid':None}),dict(header={'crit':['unknown']})]:
            with self.subTest(change=change): self.request(status=403,token=self.sign(**change))
        msg,sig = self.token.rsplit('.',1)
        for token in ('','junk','!.!.!',self.token+'.',msg+'.',msg+'.AA',msg+'.'+encode(bytes(128)),
                      msg+'.'+encode(b'\0'+web.decode(sig)),msg+'.'+encode(b'\xff'*128),msg+'.'+sig+'='):
            self.request('/style.css',403,token=token)
        self.http.access.refresh = 0
        self.fetch.side_effect = TimeoutError
        for _ in range(3): self.request(status=403,token=self.sign(header={'kid':'new'}))
        self.assertEqual(self.fetch.call_count,2)
        self.http.access.refresh = 0
        self.fetch.side_effect = None
        self.fetch.return_value = json.dumps(dict(keys=[dict(self.jwk,kid='new')])).encode()
        self.request(token=self.sign(header={'kid':'new'}))
        self.request(status=403)
        self.assertEqual(self.fetch.call_count,3)

    def test_origin(self):
        data = dict(cmd='approve',version=self.stamp())
        for origins in [(),('null',),(URL+'.bad',),(URL,URL)]:
            self.request(status=403,data={},origins=origins)
        self.request(status=403,data={},token='')
        self.request(status=415,data={},mime='text/plain')
        self.request(status=413,data=dict(text='a'*65537))
        self.request(status=303,data=data)

    def test_review(self):
        self.assertNotIn('<script>',self.request('/'))
        self.assertIn(ITEM,self.request('/?kind=submission&state=waiting'))
        self.assertNotIn(ITEM,self.request('/?kind=result'))
        self.assertNotIn(ITEM,self.request('/?state=approved'))
        self.assertIn(r'&lt;/textarea&gt;&lt;script&gt;&quot;&amp;\u202e',self.request())
        self.assertNotIn('href="javascript:',self.request())
        self.assertIn('href="https://example.invalid/"',self.request())
        self.request(ITEM+'/json',404)
        self.request(status=400,data=dict(cmd='published',version=self.stamp()))
        old = self.stamp()
        self.request(status=303,data=dict(cmd='ask',version=old,text='Why?'))
        self.assertIn('Why?',self.request())
        self.assertIn('đã thay đổi',self.request(status=409,data=dict(cmd='approve',version=old)))
        self.request(status=303,data=dict(cmd='approve',version=self.stamp()))
        self.assertEqual(json.loads(self.request(ITEM+'/json'))['title'],HOSTILE)
        self.request(status=303,data=dict(cmd='published',version=self.stamp()))
        self.request(ITEM+'/json',404)
        self.assertIn(ITEM,self.request('/history'))
        self.assertNotIn(ITEM,self.request('/'))

    def test_private(self):
        with web.review() as db: self.assertIsNone(db.execute('SELECT created FROM items').fetchone()[0])
        for column in ('body','note','report'):
            old = self.stamp()
            with web.review(True) as db: db.execute(f"UPDATE items SET {column}=coalesce({column},'')||' '")
            self.request(status=409,data=dict(cmd='approve',version=old))
        self.request(status=303,data=dict(cmd='note',text=HOSTILE,version=self.stamp()))
        self.assertNotIn('<script>',self.request())
        self.request(status=303,data=dict(cmd='idea',version=self.stamp()))
        self.assertIn(URL+ITEM,self.request('/ideas'))
        self.request('/ideas',303,dict(cmd='create',title=HOSTILE,status='new',link='javascript:alert(1)'))
        self.request('/ideas',303,dict(cmd='status',id=2,status='done'))
        self.assertNotIn('<script>',self.request('/ideas'))
        self.request(status=400,data=dict(cmd='decline',version=self.stamp(),text=' '))
        self.request(status=303,data=dict(cmd='decline',version=self.stamp(),text='Off topic'))
        with server.database(server.location()) as db:
            self.assertEqual(db.execute('SELECT note FROM items').fetchone()[0],'Off topic')
            db.execute('DELETE FROM items')
        web.backup()
        with web.review() as db:
            self.assertFalse(db.execute('SELECT * FROM notes').fetchall())
            self.assertEqual([r[0] for r in db.execute('SELECT action FROM actions')],['note','idea','create','status','decline'])

    def test_backup(self):
        web.backup()
        folder = web.private().parent/'backups'
        def path(name,age): return folder/f'{name}-{date.today()-timedelta(days=age)}.sqlite3'
        for age in (14,15): path('admin',age).touch()
        with web.review(True) as db: db.execute('DELETE FROM items')
        web.backup()
        self.assertTrue(path('admin',14).exists())
        self.assertFalse(path('admin',15).exists())
        with server.database(path('queue',0)) as db:
            self.assertEqual(db.execute('SELECT id FROM items').fetchone()[0],KEY)
        with server.database(path('admin',0)) as db: db.execute('SELECT * FROM ideas')

    def test_subscribers(self):
        path = '/subscribers'
        self.request('/')  # cache Access keys before mocking RSS
        os.environ.update(ALLOWED_ORIGIN=URL,MAIL_FROM='news@example.invalid',MAIL_PASSWORD='fake',API_URL=URL)
        def feed(url):
            title = 'Bài mới' if '/vi/' in url else 'News &amp; views'
            return f'<rss><channel><item><title>{title}</title><link>{url[:-8]}{slug}/</link></item></channel></rss>'.encode()
        self.fetch.side_effect = feed
        slug = 'first'
        with web.review(True) as db:
            db.executemany('INSERT INTO subscribers VALUES (?,?,?,?,0)',
                           [('a&b@example.invalid','en','one',1),('b@example.invalid','vi','t'*43,2),
                            ('pending@example.invalid','vi','three',None)])
        def form(cmd):
            text = self.request(path)
            self.assertIn('a&amp;b@example.invalid',text)
            self.assertNotIn('pending@example.invalid',text)
            self.assertIn('News &amp; views',text)
            self.assertIn('Gửi thư cho 2 người',text)
            return dict(cmd=cmd,version=re.search('name="version" value="(.*?)"',text)[1])
        old = form('send')
        slug = 'second'
        self.request(path,403,old,origins=())
        self.request(path,409,old)
        self.request(path,303,form('skip'))
        self.assertNotIn('Gửi thư cho',self.request(path))
        slug = 'first'
        sent = []
        started, release = threading.Event(), threading.Event()
        def deliver(mail):
            started.set()
            release.wait(3)
            if len(sent)==1 and not failed.is_set():
                failed.set()
                raise TimeoutError
            sent.append(mail)
        failed = threading.Event()
        def wait():
            self.assertTrue(web.subscribe.sending.acquire(timeout=4))
            web.subscribe.sending.release()
        with patch.object(server.smtplib,'SMTP_SSL') as smtp:
            smtp.return_value.__enter__.return_value.send_message.side_effect = deliver
            self.request(path,303,old)
            try:
                self.assertTrue(started.wait(3))
                self.request(path,303,dict(cmd='resume'))
                smtp.assert_called_once()
            finally: release.set()
            wait()
            self.assertTrue(failed.is_set())
            self.request(path,409,old)
            self.fetch.side_effect = TimeoutError
            text = self.request(path)
            self.assertIn('Không tải được',text)
            self.assertIn('Còn 1 thư',text)
            self.request(path,303,dict(cmd='resume'))
            wait()
            self.assertEqual(smtp.call_count,2)
        self.assertEqual(len(sent),2)
        self.assertIn(URL+'/first/',sent[0].get_content())
        self.assertIn('Bài mới',sent[1].get_content())
        self.assertIn(URL+'/vi/first/',sent[1].get_content())
        self.assertIn(URL+'/vi/subscribe/#unsubscribe='+'t'*43,sent[1].get_content())
        header = 'List-Unsubscribe: <'+URL+'/v1/unsubscribe/'+'t'*43+'>'
        self.assertIn(header.encode(),sent[1].as_bytes().splitlines())
        self.assertEqual(sent[1]['List-Unsubscribe-Post'],'List-Unsubscribe=One-Click')
        with web.review() as db:
            self.assertFalse(db.execute('SELECT * FROM outbox').fetchall())
            self.assertEqual([r[0] for r in db.execute('SELECT action FROM actions')],['skip','send','resume','resume'])

    def test_comments(self):
        self.fetch.side_effect = [self.fetch.return_value,
            b'<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>News</title><link href="https://github.com/a"/></entry></feed>',
            json.dumps([dict(title=HOSTILE,html_url='https://github.com/b'),dict(title='bad',html_url='https://github.com.evil/')])]
        text = self.request('/comments')
        self.assertIn('News',text)
        self.assertIn('github.com/b',text)
        self.assertNotIn('evil',text)
        self.assertNotIn('<script>',text)
        self.assertEqual(self.request('/comments'),text)
        self.http.expiry = 0
        self.fetch.side_effect = TimeoutError
        self.assertIn('Không tải',self.request('/comments'))

if __name__ == '__main__': unittest.main()
