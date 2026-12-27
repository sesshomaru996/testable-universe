// The JavaScript engine against recorded checksums. No C compiler needed.
//   node checks.js                 six short universes, about half a minute
//   node checks.js full 24         universe 24 from start to end against runs-200.txt, about half a minute
//   node checks.js new 201 205     universes nobody has run yet: which ones sprout
const fs = require('fs'), path = require('path'), Engine = require('./engine.js');
const LAW = { W: 160, T: 10000, R: 2, ban: 0, rad: 1e-3, light: 1, flat: 0, sow: 0, nudge: -1 };
const run = (seed, law) => { const p = { ...LAW, ...law, seed }, e = Engine(p); while (e.now < p.T) e.tick(); return e; };
const [mode, a, b] = process.argv.slice(2); let bad = 0;
const say = (ok, m) => { if (!ok) bad++; console.log((ok ? 'ok    ' : 'WRONG ') + m); };
if (!mode) for (const [seed, law, sum] of [[3, { T: 1500 }, '69979c0c'], [5, { T: 1500, rad: .01 }, '2d6fdf3a'], [7, { T: 1500, R: 0 }, 'c6b8ae76'],
  [9, { T: 1500, sow: 1 }, '5e245581'], [11, { T: 1200, ban: 512 }, 'e9bc57db'], [24, { T: 2000, nudge: 77 }, 'd8727371']]) {
  const got = run(seed, law).checksum(); say(got === sum, 'universe ' + seed + ' ' + JSON.stringify(law) + ' ' + got + ', recorded ' + sum);
} else if (mode === 'full') {
  const old = fs.readFileSync(path.join(__dirname, 'runs-200.txt'), 'utf8').trim().split('\n').map(l => JSON.parse(l)).find(x => x.seed === +a);
  const e = run(+a, {}); say(e.checksum() === old.sum, 'universe ' + a + ' ' + e.checksum() + ', recorded ' + old.sum);
} else if (mode === 'new') {
  let n = 0; for (let s = +a; s <= +(b || a); s++) { const e = run(s, {}); if (e.nroot) n++; console.log('universe ' + s + (e.nroot ? ' sprouts' : ' stays bare') + ', checksum ' + e.checksum()); }
  console.log(n + ' of ' + (+(b || a) - a + 1) + ' sprout. Recorded for universes 1 to 200: 99');
}
process.exit(bad ? 1 : 0);
