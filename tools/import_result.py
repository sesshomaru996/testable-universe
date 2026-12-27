"""python tools/import_result.py ID.json — validate a private export, never run it."""
import datetime, json, re, sys
from pathlib import Path
from check import finite
from common import hypotheses
from run import save

LIMIT = 20 * 1024
FIELDS = {'test', 'version', 'runner', 'independent_of_author', 'rewritten', 'code', 'machine', 'ran_on',
          'value', 'sanity'}
# Numeric outputs of the registered programs, in addition to value and sanity.
EXTRA = {'H-0001': {'gain_over_baseline', 'best_x'}, 'H-0002': {'sprouted', 'universes'}}
INVISIBLE = re.compile('[\u034f\u115f\u1160\u17b4\u17b5\u180b-\u180f\u2800\u3164\ufe00-\ufe0f\uffa0\U000e0100-\U000e01ef]')

def unique(pairs):
    obj = dict(pairs)
    if len(obj) != len(pairs): raise ValueError('duplicate JSON key')
    return obj

def validate(body, H):
    if not isinstance(body, dict) or body.keys() != {'hypothesis', 'result'}:
        raise ValueError('expected hypothesis and result')
    i, r = body['hypothesis'], body['result']
    if not isinstance(i, str) or i not in H or H[i]['stage'] != 'registered':
        raise ValueError('unknown or unregistered hypothesis')
    h = H[i]
    extra = EXTRA.get(i, set())
    if not isinstance(r, dict) or r.keys() != FIELDS | extra:
        raise ValueError('missing or unexpected result fields')
    runner = r['runner']
    if not isinstance(runner, dict) or runner.keys() != {'human', 'ai'}:
        raise ValueError('expected runner.human and runner.ai')
    for s in [*runner.values(), *(r[k] for k in ('test','version','code','machine','ran_on'))]:
        if not isinstance(s, str) or not s.strip() or len(s) > 160 or not s.isprintable() or INVISIBLE.search(s):
            raise ValueError('expected short visible text')
    name = runner['human']
    if not re.fullmatch(r'@[\w-]{1,39}', name) or name.casefold() == h['author']['human'].strip().casefold():
        raise ValueError('expected an independent @name')
    if r['independent_of_author'] is not True or r['rewritten'] is not False:
        raise ValueError('only independent reruns, not new implementations')
    t = next((t for t in h['tests'] if t['id'] == r['test']), None)
    if not t or not re.fullmatch('T[0-9]', r['test']) or r['version'] != h['version']:
        raise ValueError('unknown test or outdated version')
    if r['code'] not in [t['run'], *t.get('rewrites', [])]:
        raise ValueError('unknown program')
    if datetime.date.fromisoformat(r['ran_on']).isoformat() != r['ran_on']:
        raise ValueError('expected YYYY-MM-DD')
    if not all(finite(r[k]) for k in extra | {'value', 'sanity'}):
        raise ValueError('expected finite numbers')
    if any(type(r[k]) is not int for k in extra & {'sprouted', 'universes'}):
        raise ValueError('expected integer counts')
    return h, t

def import_result(path):
    with path.open('rb') as f: raw = f.read(LIMIT + 1)
    if len(raw) > LIMIT: raise ValueError('export too large')
    body = json.loads(raw.decode(), object_pairs_hook=unique)
    h, t = validate(body, hypotheses())
    r = body['result']
    filename = f"{t['id']}-{r['runner']['human'][1:]}-{r['ran_on']}.json"
    return save(h['dir'] / 'results' / filename, r)

if __name__ == '__main__':
    if len(sys.argv) != 2: sys.exit(__doc__)
    try: print(import_result(Path(sys.argv[1])))
    except (OSError, ValueError, RecursionError) as e: sys.exit(f'Cannot import: {e}')
