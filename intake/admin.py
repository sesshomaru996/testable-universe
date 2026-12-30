"""Local only: list | show ID | approve ID | ask ID TEXT | decline ID TEXT | published ID | export ID"""
import json, sys
from server import database, location
from common import hypotheses
from check import runs, sane
from import_result import validate

def compare(body):
    try: h, t = validate(body, hypotheses())
    except ValueError: return 'No longer valid for the current registration'
    r = body['result']
    values = [old['value'] for old in runs(h, t) if old['version'] == h['version']]
    within = all(abs(v - r['value']) <= t['tolerance'] for v in values)
    verdict = ('yes' if within else 'no') if values else 'unknown'
    return (f"value: {r['value']} recorded: {values} tolerance: {t['tolerance']} "
            f"within tolerance: {verdict} sanity: {'ok' if sane(r, t) else 'FAILED'}")

def visible(value):
    return ''.join(c if c.isprintable() else ascii(c)[1:-1] for c in str(value))

def act(db, cmd, key, text):
    """With no command, list available actions. Writes require BEGIN IMMEDIATE."""
    r = db.execute('SELECT state,kind,replied FROM items WHERE id=?', (key,)).fetchone()
    if not r: raise ValueError('Unknown ID')
    allowed = []
    if r['state'] in ('waiting','question'):
        allowed = ['approve','decline']
        if r['kind']=='submission' and not r['replied']: allowed.append('ask')
    if r['state']=='approved': allowed = ['published','decline']
    if cmd is None: return allowed
    if cmd not in allowed or (cmd in ('ask','decline') and not text.strip()):
        raise ValueError('Action not available')
    if cmd == 'decline':
        db.execute("UPDATE items SET state='declined', note=?, declined=strftime('%s','now') WHERE id=?", (text, key))
    elif cmd == 'ask':
        db.execute("UPDATE items SET state='question', note=? WHERE id=?", (text, key))
    else:
        db.execute("UPDATE items SET state=? WHERE id=?", ('approved' if cmd=='approve' else 'public', key))

def main(args):
    cmd, *rest = args or ['']
    sizes = {'list': 0, 'show': 1, 'approve': 1, 'ask': 2, 'decline': 2, 'published': 1, 'export': 1}
    if len(rest) != sizes.get(cmd): sys.exit(__doc__)
    with database(location(), True) as db:
        if cmd == 'list':
            for r in db.execute("SELECT * FROM items WHERE state NOT IN ('public','declined') ORDER BY rowid"):
                print(r['id'], r['kind'], r['state'], json.loads(r['report'] or '{}').get('goes_to', '-'))
            return
        key = rest[0]
        r = db.execute('SELECT * FROM items WHERE id=?', (key,)).fetchone()
        if not r: sys.exit('Unknown ID')
        state = r['state']
        if cmd == 'show':
            print(r['kind'], state, '(untrusted text)')
            body = json.loads(r['body'])
            for k, v in body.items(): print(visible(k)+':', visible(v))
            if r['kind'] == 'result': print(compare(body))
            if r['report']:
                print('AI (untrusted; before reply)' if r['replied'] else 'AI (untrusted)')
                for k, v in json.loads(r['report']).items(): print(k+':', visible(v))
            if r['note']: print('Admin:', visible(r['note']))
            return
        if cmd == 'export' and state == 'approved': return print(r['body'])
        try: act(db, cmd, key, rest[1] if len(rest)>1 else '')
        except ValueError as e: sys.exit(str(e))

if __name__ == '__main__': main(sys.argv[1:])
