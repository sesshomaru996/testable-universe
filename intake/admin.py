"""Local only: list | show ID | approve ID | ask ID TEXT | decline ID TEXT | published ID | export ID"""
import json, sys
from server import database, location

def visible(value):
    return ''.join(c if c.isprintable() else ascii(c)[1:-1] for c in str(value))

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
            for k, v in json.loads(r['body']).items(): print(visible(k)+':', visible(v))
            if r['report']:
                print('AI (untrusted; before reply)' if r['replied'] else 'AI (untrusted)')
                for k, v in json.loads(r['report']).items(): print(k+':', visible(v))
            if r['note']: print('Admin:', visible(r['note']))
            return
        if cmd == 'export' and state == 'approved': return print(r['body'])
        if cmd == 'published' and state == 'approved':
            db.execute("UPDATE items SET state='public' WHERE id=?", (key,))
        elif cmd == 'approve' and state in ('waiting','question'):
            db.execute("UPDATE items SET state='approved' WHERE id=?", (key,))
        elif cmd == 'decline' and state in ('waiting','question','approved') and rest[1].strip():
            db.execute("UPDATE items SET state='declined', note=?, declined=strftime('%s','now') WHERE id=?", (rest[1], key))
        elif cmd == 'ask' and state in ('waiting','question') and r['author'] and not r['replied'] and rest[1].strip():
            db.execute("UPDATE items SET state='question', note=? WHERE id=?", (rest[1], key))
        else: sys.exit('Action not available')

if __name__ == '__main__': main(sys.argv[1:])
