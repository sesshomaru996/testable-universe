// Every page has an illustration (docs/PAGES.md, "Figures"), and each one runs in both languages.
import { existsSync, readdirSync } from 'node:fs';
import { readFileSync } from 'node:fs';

const own = ['H-0001', 'H-0002']; // these two have their own components
const data = JSON.parse(readFileSync(new URL('./generated.json', import.meta.url)));
const articles = readdirSync(new URL('./src/text/', import.meta.url)).map(f => f.split('.')[0])
  .filter(s => !['about', 'contact', 'guide'].includes(s));
const pages = new Set([...articles, ...data.items.map(h => h.id)].filter(p => !own.includes(p)));
const missing = [...pages].filter(p => !existsSync(new URL(`./src/figures/${p}.js`, import.meta.url)));
if (missing.length) throw Error('Pages without an illustration: ' + missing.join(', '));

const ctx = new Proxy({}, { get: (o, k) => k in o ? o[k] : (o[k] = k === 'measureText' ? () => ({ width: 10 }) : () => ({ addColorStop() {} })) });
const files = readdirSync(new URL('./src/figures/', import.meta.url)).map(f => f.slice(0, -3));
for (const f of readdirSync(new URL('./src/text/', import.meta.url)))
  for (const [, mark] of readFileSync(new URL('./src/text/' + f, import.meta.url), 'utf8').matchAll(/\]\(#figure-([\w-]+)\)/g))
    if (mark !== 'main' && !files.includes(f.split('.')[0] + '.' + mark)) throw Error(f + ': no figure ' + mark);
for (const name of files) {
  const { default: f } = await import(`./src/figures/${name}.js`);
  const params = Object.fromEntries((f.controls ?? []).map(c => [c.id, c.value]));
  // Also run every control at both ends, so an extreme setting cannot break the drawing.
  const sets = [params, ...(f.controls ?? []).flatMap(c =>
    (c.type === 'checkbox' ? [true, false] : c.type === 'select' ? c.options.map(o => o.value) : [c.min, c.max])
      .map(v => ({ ...params, [c.id]: v })))];
  for (const lang of ['en', 'vi']) {
    for (const t of ['title', 'intro', 'real', 'toy']) if (!f[t]?.[lang]?.length) throw Error(`${name}: ${t}.${lang}`);
    for (const p of sets) {
      const state = f.init(p);
      for (const at of [0, f.seconds / 2, f.seconds]) {
        const text = f.draw(ctx, state, at, lang);
        if (!text || /NaN|undefined|Infinity/.test(text)) throw Error(`${name}: bad readout "${text}" for ${JSON.stringify(p)}`);
      }
    }
  }
  f.check();
}
console.log('Illustrations OK:', files.length);
