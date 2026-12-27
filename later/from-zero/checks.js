// node later/from-zero/checks.js      about 20 universes; add a number for more
const { Universe } = require('./model.js');
const run = o => { const u = new Universe({ seed: '2026', split: 51, mode: 'pair', expand: true, gravity: true, ...o }); while (!u.done) u.tick(); return u; };
let bad = 0; const ok = (c, m) => { if (!c) bad++; console.log((c ? 'ok    ' : 'WRONG ') + m); };
for (const [o, want] of [[{}, 112], [{ split: 50 }, 0], [{ split: 50, mode: 'coin' }, -74]]) {
  const u = run(o); ok(u.total === want, JSON.stringify(o) + ' leaves ' + u.total + ', recorded ' + want + ', code ' + u.code);
}
ok(run({}).code === run({}).code, 'same seed, same universe');
const many = +process.argv[2] || 16; let kept = true, zero = true, sq = 0;
for (let i = 0; i < many; i++) {
  const a = run({ seed: 'p' + i, split: 50 }), b = run({ seed: 'c' + i, split: 50, mode: 'coin' });
  kept = kept && a.made === a.left + a.light && b.made === b.left + b.light; zero = zero && a.total === 0; sq += b.total ** 2;
}
ok(kept, 'nothing is lost: made = left + light, ' + 2 * many + ' universes');
ok(zero, '50:50 in pairs always leaves nothing');
console.log('      50:50 by coin leaves ' + Math.sqrt(sq / many).toFixed(0) + ' of 6000 on average; the square root of 6000 is 77');
process.exit(bad ? 1 : 0);
