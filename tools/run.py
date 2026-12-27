#!/usr/bin/env python3
"""One command to run a test, on Windows, macOS and Linux.
   python tools/run.py H-0001 T1                       run and show the number, write nothing
   python tools/run.py H-0001 T1 --save --by @name     also write a result file
   python tools/run.py H-0001 T1 --save --by @name --independent    you are not the author
   python tools/run.py H-0001 T1 --rewrite 1           run the rewritten program instead
   python tools/run.py H-0001 T1 --all                 run every program and compare them with the recorded runs"""
import argparse, datetime, json, platform, re, shlex, shutil, subprocess, sys
from common import dump, hypotheses
from check import finite, runs

RESERVED = {'test', 'version', 'runner', 'independent_of_author', 'rewritten', 'code', 'machine', 'ran_on'}

def output(text):
    try: out = json.loads(text.strip().splitlines()[-1])
    except (ValueError, IndexError): sys.exit('expected JSON on the last line')
    if not isinstance(out, dict) or not {'value', 'sanity'} <= out.keys(): sys.exit('expected value and sanity')
    if RESERVED.intersection(out): sys.exit(f'reserved result fields: {sorted(RESERVED.intersection(out))}')
    if not all(map(finite, out.values())): sys.exit('expected only finite numbers')
    return out

def save(target, result):
    target.parent.mkdir(parents=True, exist_ok=True); p = target; i = 1
    while True:
        try:
            with p.open('x', encoding='utf-8', newline='\n') as f: f.write(dump(result))
            return p
        except FileExistsError:
            i += 1; p = target.with_name(f'{target.stem}-{i}.json')

def execute(h, command):
    parts = shlex.split(command); name = parts[0]
    program = sys.executable if name == 'python' else shutil.which(name)
    if not program: sys.exit(f'{name} is not installed on this computer')
    p = subprocess.run([program] + parts[1:], cwd=h['dir'], capture_output=True, text=True, encoding='utf-8', timeout=600)
    if p.returncode: sys.exit(f'the program stopped with an error:\n{p.stderr[-1500:]}')
    version = subprocess.run([program, '--version'], capture_output=True, text=True).stdout.strip()
    return output(p.stdout), f'{name} {version.split()[-1].lstrip("v")}, {platform.system()} {platform.machine()}'

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('hypothesis'); a.add_argument('test'); a.add_argument('--by', default='')
    a.add_argument('--ai', default='none'); a.add_argument('--rewrite', type=int, default=0)
    for flag in ('save', 'independent', 'rewritten', 'all'): a.add_argument('--' + flag, action='store_true')
    a = a.parse_args()
    if a.all and a.save: sys.exit('cannot use --all together with --save')
    h = hypotheses()[a.hypothesis]; t = next(t for t in h['tests'] if t['id'] == a.test)
    programs = [t['run']] + t.get('rewrites', [])
    recorded = [r['value'] for r in runs(h, t) if r['version'] == h['version']]
    worst = 0
    for command in programs if a.all else [programs[a.rewrite]]:
        out, machine = execute(h, command); s = t['sanity']
        ok = abs(out['sanity'] - s['published']) <= s['error']
        print(f"{command}\n  sanity: {out['sanity']} against {s['published']} +- {s['error']}  {'ok' if ok else 'FAILED'}")
        print(f"  value: {out['value']}   recorded runs: {recorded or 'none'}   allowed difference: {t['tolerance']}")
        gap = max((abs(out['value'] - v) for v in recorded), default=0); worst = max(worst, gap if ok else 9e9)
    if a.save:
        if not re.fullmatch(r'@[\w-]+', a.by): sys.exit('--save needs --by @yourname')
        today = datetime.date.today().isoformat(); tail = f'-rewrite{a.rewrite}' if a.rewrite else ''
        target = h['dir'] / 'results' / f'{a.test}-{a.by[1:]}{tail}-{today}.json'
        target = save(target, {'test': a.test, 'version': h['version'], 'runner': {'human': a.by, 'ai': a.ai},
              'independent_of_author': a.independent, 'rewritten': a.rewritten, 'code': command, 'machine': machine, 'ran_on': today, **out})
        print('  written:', target.name)
    if not recorded: print('no recorded run to compare with'); sys.exit(worst > t['tolerance'])
    print('agrees with the recorded runs' if worst <= t['tolerance'] else 'DOES NOT AGREE with the recorded runs'); sys.exit(worst > t['tolerance'])
