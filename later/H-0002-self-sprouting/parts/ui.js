const $ = id => document.getElementById(id), vn = (x, d = 0) => Number(x).toLocaleString('vi-VN', { maximumFractionDigits: d, minimumFractionDigits: d });
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const INK = ['#18362f', '#48a0d6', '#8cd0f0', '#f0be46', '#fde296', '#a88cd6', '#d2bef0', '#ff6242', '#ff9c4a', '#baf28a', '#54b854', '#406e5c', '#4a7a64', '#386254', '#54826a', '#30584c'];
const SIGN = ['0', '<', '>', '{', '}', '−', '+', '.', ',', '[', ']', '·', '·', '·', '·', '·'];
const ATOM = [['Số không', 'nằm yên, và là dấu để thoát vòng'], ['A lùi', 'đầu A lùi một chỗ'], ['A tiến', 'đầu A tiến một chỗ'], ['B lùi', 'đầu B lùi một chỗ'], ['B tiến', 'đầu B tiến một chỗ'], ['Bớt', 'hạt dưới đầu A giảm một bậc'], ['Thêm', 'hạt dưới đầu A tăng một bậc'], ['Chép A sang B', 'chép đúng một hạt'], ['Chép B sang A', 'chép đúng một hạt'], ['Mở vòng', 'gặp số không thì nhảy ra'], ['Đóng vòng', 'gặp hạt khác thì quay lại'], ['Năm loại trơ', 'nằm yên, chỉ chiếm chỗ']];
const STAR = ['#ff9a6b', '#ffb97a', '#ffe08a', '#fff6df', '#bfe4ff'];
const HOME = { seed: 24, light: 1, rad: 0.001, R: 2, ban: 0, flat: 0 };
let laws = { ...HOME }, rate = 100, on = !calm, f = null, series = [], sowing = false, marks = {}, picked = null;

/* ---- phần chạy nền ---- */
const SRC = Engine + '\n' + Brain;
let send, crew = null;
function hire(hear) {
  try {
    const w = new Worker(URL.createObjectURL(new Blob([SRC + '\nconst on = Brain((m, t) => postMessage(m, t || [])); onmessage = e => on(e.data);'], { type: 'text/javascript' })));
    w.onmessage = e => hear(e.data, w); return w;
  } catch (e) { return null; }
}
let heard = false, alone = false;
const main = hire(m => { heard = true; hear(m); });
const local = () => { const q = Brain(m => setTimeout(() => hear(m), 0)); send = m => q(m); };
if (main) { send = (m, t) => main.postMessage(m, t || []); main.onerror = () => { if (!heard) { alone = true; local(); start(); } }; } else { alone = true; local(); }
function start() { series = []; marks = {}; picked = null; send({ do: 'begin', laws, play: on, rate }); sync(); }

/* ---- sân khấu ---- */
const sky = $('sky'), sc = sky.getContext('2d'), lens = $('lens'), lc = lens.getContext('2d'), tile = document.createElement('canvas'); let tc = null;
function hear(m) {
  if (m.t !== 'frame') return;
  if (!tc) { tile.width = tile.height = m.w; tc = tile.getContext('2d'); }
  tc.putImageData(new ImageData(new Uint8ClampedArray(m.buf), m.w, m.w), 0, 0); send({ buf: m.buf }, [m.buf]);
  f = m; marks = m.marks; if (m.series) series = m.series; on = m.playing; draw(); panel();
}
function fit(c, x) { const r = Math.min(3, devicePixelRatio || 1), w = Math.round(c.clientWidth * r), h = Math.round(c.clientHeight * r); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } x.setTransform(r, 0, 0, r, 0, 0); return [c.clientWidth, c.clientHeight]; }
function draw() {
  if (!f) return; const [w] = fit(sky, sc), q = w / 160; sc.imageSmoothingEnabled = true; sc.imageSmoothingQuality = 'high'; sc.drawImage(tile, 0, 0, w, w);
  sc.globalCompositeOperation = 'lighter';
  if (laws.light) for (const [x, y, k, p] of f.stars) if (p) { const R = [7, 8, 10, 12, 15][k] * q * (0.5 + p / 512), cx = (x + .5) * q, cy = (y + .5) * q, g = sc.createRadialGradient(cx, cy, 0, cx, cy, R); g.addColorStop(0, STAR[k]); g.addColorStop(.16, STAR[k]); g.addColorStop(.3, STAR[k] + '55'); g.addColorStop(1, STAR[k] + '00'); sc.globalAlpha = p / 256 * .9; sc.fillStyle = g; sc.beginPath(); sc.arc(cx, cy, R, 0, 7); sc.fill(); }
  sc.globalAlpha = 1; sc.globalCompositeOperation = 'source-over';
  const fx = f.focus % 160, fy = (f.focus / 160) | 0; sc.strokeStyle = '#0a1f1b'; sc.lineWidth = 5; sc.strokeRect((fx - 2) * q - 2, (fy - 2) * q - 2, 5 * q + 4, 5 * q + 4); sc.strokeStyle = '#fffae8'; sc.lineWidth = 2; sc.strokeRect((fx - 2) * q - 2, (fy - 2) * q - 2, 5 * q + 4, 5 * q + 4);
  glass(lc, lens, f.lens, f.lk, f.lb, 5);
}
function glass(c, el, s, kind, bright, K) {
  const [w] = fit(el, c), q = w / K, d = q / 4; c.clearRect(0, 0, w, w); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 ' + Math.round(d * 1.02) + 'px ui-monospace,Menlo,Consolas,monospace';
  for (let z = 0; z < K * K; z++) { const x = (z % K) * q, y = ((z / K) | 0) * q; for (let i = 0; i < 16; i++) { const v = s[z * 16 + i], b = bright ? .4 + .6 * bright[z] / 63 : 1; c.globalAlpha = (kind[z] === 1 ? 1 : kind[z] === 2 ? .75 : .36) * b; c.fillStyle = kind[z] === 2 ? '#9fc4cf' : INK[v]; c.fillRect(x + (i % 4) * d + .5, y + ((i / 4) | 0) * d + .5, d - .7, d - .7); if (d > 5 && v && v < 11) { c.globalAlpha = .8; c.fillStyle = kind[z] === 1 || kind[z] === 2 ? '#0c2822' : '#cfe3d6'; c.fillText(SIGN[v], x + (i % 4 + .5) * d, y + (((i / 4) | 0) + .55) * d); } } }
  c.globalAlpha = 1; c.strokeStyle = '#0a1f1b'; c.lineWidth = 1.5; for (let i = 1; i < K; i++) { c.beginPath(); c.moveTo(i * q, 0); c.lineTo(i * q, w); c.moveTo(0, i * q); c.lineTo(w, i * q); c.stroke(); }
}
const str = s => Array.from(s, v => SIGN[v]).join('');
const chart = $('chart'), hc = chart.getContext('2d');
function drawChart() {
  const [w, h] = fit(chart, hc), X = t => 10 + (w - 20) * t / 10000, base = h - 20, top = 8; hc.clearRect(0, 0, w, h);
  const area = (get, col, line) => { if (series.length < 2) return; hc.beginPath(); hc.moveTo(X(0), base); for (const s of series) hc.lineTo(X(s.now), base - (base - top) * get(s)); hc.lineTo(X(series[series.length - 1].now), base); hc.closePath(); hc.fillStyle = col; hc.fill(); if (line) { hc.beginPath(); series.forEach((s, i) => hc[i ? 'lineTo' : 'moveTo'](X(s.now), base - (base - top) * get(s))); hc.strokeStyle = line; hc.lineWidth = 2; hc.stroke(); } };
  hc.fillStyle = '#123a31'; hc.fillRect(X(0), top, w - 20, base - top);
  area(s => Math.min(1, s.light / (48 * laws.light || 1)), '#f7d77433', '#f7d774'); area(s => s.ice, '#9fc4cf88', '#9fc4cf'); area(s => s.live, '#93d873aa', '#93d873');
}
function panel() {
  const p = f.live * 100, lit = f.stars.filter(s => s[3]).length;
  $('clock').innerHTML = 'Lượt ' + vn(f.now) + '<small>' + (!laws.light ? 'không có ánh sao' : f.now >= 8600 || (f.now > 200 && !lit) ? 'mọi ngôi sao đã tắt' : lit + ' ngôi sao đang sáng') + '</small>';
  $('n1').textContent = p >= 10 ? vn(p) + '%' : p > 0 ? vn(p, 1) + '%' : '0%'; $('n2').textContent = vn(f.copies); $('n3').textContent = marks.root ? vn(marks.gen || 0) : '0'; $('n4').textContent = vn(marks.fail || 0);
  $('play').textContent = f.playing ? 'Dừng' : f.end >= 10000 ? 'Chạy lại' : 'Chạy'; if (document.activeElement !== seek || f.playing) seek.value = f.now; seek.setAttribute('aria-valuetext', 'lượt ' + f.now);
  drawChart(); say(); tell();
}
let said = '';
function say() {
  const r = marks.root, live = f.live, end = f.now >= 10000, dark = f.now >= 8600; let a, b;
  if (laws.light === 0) [a, b] = ['Không có ánh sao thì không hạt nào làm được việc gì.', 'Phóng xạ vẫn đổi hạt này thành hạt khác, nhưng không có năng lượng để chép.'];
  else if (r && f.now >= r.t) {
    if (f.now < r.at + 150 && live < .2) [a, b] = ['Một chuỗi vừa tự chép được chính nó.', 'Nó hiện ra ở lượt ' + vn(r.t) + '. Khung vuông trên hình đánh dấu chỗ đó, phóng to ở kính lúp.'];
    else if (dark && live > .01) [a, b] = ['Sao đã tắt hết, và các bản sao ngừng lại.', 'Không còn năng lượng để chép. Phóng xạ đang gặm dần từng chuỗi về lại hỗn độn.'];
    else if (dark) [a, b] = [end ? 'Hết. Vũ trụ này lại giống hệt đống hỗn độn lúc đầu.' : 'Không còn dòng giống nào.', 'Từ đây chạy thêm bao lâu cũng vậy, vì không còn nguồn năng lượng nào để dựng lại trật tự.'];
    else if (live < .005 && f.now > r.at + 300) [a, b] = ['Nó đã nảy mầm rồi tuyệt chủng.', 'Dòng giống sinh ở lượt ' + vn(r.t) + ' không qua được. Nếu còn sao sáng thì vẫn có thể có mầm khác.'];
    else [a, b] = [live > .85 ? 'Con cháu của một chuỗi duy nhất phủ gần khắp vũ trụ.' : live > .5 ? 'Con cháu của một chuỗi duy nhất phủ hơn nửa vũ trụ.' : live > .1 ? 'Dòng giống bám quanh những ngôi sao.' : 'Dòng giống đang sống ở một góc nhỏ.', roles() || 'Vùng màu tươi là bản sao, vùng xám là hạt ngẫu nhiên.'];
    if (f.ice > .25 && !dark) [a, b] = [f.ice > live ? 'Tinh thể đang lấn át sự sống.' : 'Tinh thể đang mọc lên giữa dòng giống sống.', 'Những mảng nhạt màu là chuỗi chỉ gồm một loại hạt lặp lại. Phóng xạ quá ít nên không có gì phá chúng ra.'];
  } else if (f.ice > .12) [a, b] = ['Trật tự đang lan ra, nhưng không phải sự sống.', 'Những mảng nhạt màu là tinh thể: cả chuỗi chỉ gồm một loại hạt lặp lại, không tự chép được.'];
  else if (end || dark) [a, b] = ['Hết sao mà chưa có gì nảy mầm.', 'Đã có ' + vn(marks.fail || 0) + ' mầm hụt: chuỗi được chép vài lần rồi mất. Thử một vũ trụ khác cùng luật xem.'];
  else if (f.now < 60) [a, b] = ['Lúc đầu chỉ có hạt ngẫu nhiên.', '409.600 hạt thuộc 16 loại, rải đều và không có thứ tự gì.'];
  else [a, b] = ['Vẫn đang hỗn độn.', marks.fail ? 'Đã có ' + vn(marks.fail) + ' mầm hụt: chuỗi được chép vài lần rồi mất.' : 'Các ô được sao chiếu sáng đang ghép đôi và chạy thử lẫn nhau.'];
  if (f.touched) b += ' Bạn đã gieo mầm vào vũ trụ này, nên nó không còn tự nhiên nữa.';
  const t = a + '|' + b; if (t !== said) { said = t; $('say').innerHTML = a + '<small></small>'; $('say').lastChild.textContent = b; }
}
function roles() { const r = f.roles; if (!r) return ''; const n = r[0] + r[1] + r[2]; if (n < 60) return ''; return 'Lấy mẫu trong dòng giống: ' + vn(r[0] * 100 / n) + '% tự chép ra chính mình, ' + vn(r[1] * 100 / n) + '% chép ra bản soi gương, ' + vn(r[2] * 100 / n) + '% là bản lỗi không chép được.'; }
function tell() { const s = f.lens.slice(12 * 16, 13 * 16), k = f.lk[12]; $('cell').textContent = str(s); $('what').textContent = k === 1 ? (f.gen ? 'Bản sao đời thứ ' + vn(f.gen) + '.' : 'Thuộc một dòng giống.') : k === 2 ? 'Tinh thể, chỉ một hai loại hạt.' : 'Hạt ngẫu nhiên, chưa là bản sao của ai.'; $('back').hidden = f.auto; }

const seek = $('seek');
seek.oninput = () => send({ do: 'seek', now: +seek.value });
$('play').onclick = () => { if (f && f.end >= 10000 && !f.playing) { on = true; start(); } else { on = !on; send({ do: 'play', on }); } };
$('fast').onclick = () => { rate = rate === 100 ? 1000 : 100; $('fast').setAttribute('aria-pressed', rate > 100); send({ do: 'rate', rate }); if (!on && f && f.end < 10000) { on = true; send({ do: 'play', on }); } };
$('zero').onclick = () => { on = true; start(); };
$('other').onclick = () => { laws.seed = 1 + Math.floor(Math.random() * 999999); on = true; start(); };
$('sow').onclick = () => { sowing = !sowing; $('sow').setAttribute('aria-pressed', sowing); $('sow').textContent = sowing ? 'Chạm vào hình' : 'Gieo mầm'; };
sky.onclick = e => { const b = sky.getBoundingClientRect(), x = Math.max(0, Math.min(159, Math.floor((e.clientX - b.left) / b.width * 160))), y = Math.max(0, Math.min(159, Math.floor((e.clientY - b.top) / b.height * 160))); if (sowing) { send({ do: 'sow', x, y }); $('sow').click(); if (!on && f.end < 10000) { on = true; send({ do: 'play', on }); } } else send({ do: 'focus', cell: y * 160 + x }); };
$('back').onclick = () => send({ do: 'focus', cell: -1 });
new ResizeObserver(() => { if (f) { draw(); drawChart(); } }).observe($('view'));

/* ---- luật ---- */
const DIAL = [['light', 'Ánh sao', [[0, 'tắt'], [.1, '1/10'], [.25, '1/4'], [.5, '1/2'], [1, 'thường'], [2, 'gấp đôi']]], ['rad', 'Phóng xạ', [[0, 'không có'], [.0001, '1/10'], [.001, 'thường'], [.003, '3 lần'], [.01, '10 lần'], [.03, '30 lần']]], ['R', 'Mỗi ô gặp được ai', [[1, '8 ô sát bên'], [2, '24 ô gần'], [0, 'bất kỳ ô nào']]], ['flat', 'Lúc khởi đầu', [[0, 'hỗn độn'], [1, 'đồng đều']]]];
$('dials').innerHTML = DIAL.map(([k, t, o]) => `<div class="dial"><h3 id="d-${k}">${t}</h3><div class="seg" role="group" aria-labelledby="d-${k}">${o.map(([v, s]) => `<button data-k="${k}" data-v="${v}">${s}</button>`).join('')}</div></div>`).join('');
$('atoms').innerHTML = ATOM.map(([a, b], i) => { const act = i > 0 && i < 11, body = `<i style="background:${i ? INK[i] : '#8fb0a0'}">${i === 11 ? '·' : SIGN[i]}</i><span><b>${a}</b><small>${b}</small></span>`; return `<li>${act ? `<button data-op="${i}">${body}</button>` : `<div>${body}</div>`}</li>`; }).join('');
$('dials').onclick = e => { const b = e.target.closest('button'); if (b) { laws[b.dataset.k] = +b.dataset.v; on = true; start(); } };
$('atoms').onclick = e => { const b = e.target.closest('button'); if (b) { laws.ban ^= 1 << b.dataset.op; on = true; start(); } };
$('seed').onchange = () => { const v = $('seed').value.replace(/\D/g, '').slice(0, 9); laws.seed = +v || 1; on = true; start(); };
$('reset').onclick = () => { laws = { ...HOME, seed: laws.seed }; on = true; start(); };
$('watch').onclick = () => { on = true; send({ do: 'play', on }); $('stage').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); };
function load(l) { laws = { ...HOME, ...l }; on = true; start(); $('stage').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); }
function sync() {
  for (const b of $('dials').querySelectorAll('button')) b.setAttribute('aria-pressed', laws[b.dataset.k] === +b.dataset.v);
  for (const b of $('atoms').querySelectorAll('button')) b.setAttribute('aria-pressed', !(laws.ban >> b.dataset.op & 1));
  $('seed').value = laws.seed; const std = ['light', 'rad', 'R', 'ban', 'flat'].every(k => laws[k] === HOME[k]) && !laws.sow;
  $('which').textContent = 'Hạt giống ' + laws.seed + (std ? ', luật thường' : ', luật đã đổi'); $('reset').disabled = std; $('reset').style.opacity = std ? .45 : 1;
  for (const b of $('many').children) b.firstChild.toggleAttribute('aria-current', std && +b.firstChild.dataset.s === laws.seed);
}

/* ---- chạy thêm 12 vũ trụ ---- */
$('try').onclick = () => {
  if (crew) { crew.forEach(w => w.terminate()); crew = null; $('try').textContent = 'Chạy 12 vũ trụ với luật này'; $('tryNote').textContent = 'Đã dừng.'; return; }
  const l = { ...laws }, first = 1000 + Math.floor(Math.random() * 900000), box = $('tries'); let next = 0, done = 0, yes = 0; box.innerHTML = Array.from({ length: 12 }, (_, i) => `<button data-s="${first + i}" aria-label="Vũ trụ ${first + i}"></button>`).join('');
  box.onclick = e => { const b = e.target.closest('button'); if (b) load({ ...l, seed: +b.dataset.s }); };
  const give = w => { if (next < 12) { w.postMessage({ do: 'trial', id: next, laws: { ...l, seed: first + next } }); next++; } else w.terminate(); };
  const got = (m, w) => { const b = box.children[m.id]; if (m.t === 'part') b.style.setProperty('--h', m.p * 100 + '%'); if (m.t === 'done') { b.className = m.root ? 'yes' : 'no'; b.setAttribute('aria-label', 'Vũ trụ ' + b.dataset.s + (m.root ? ': nảy mầm' : ': không')); done++; yes += m.root ? 1 : 0; $('tryNote').textContent = done < 12 ? `Xong ${done} trên 12, ${yes} nảy mầm.` : `${yes} trên 12 nảy mầm. Bấm vào một ô để xem vũ trụ đó.`; if (done === 12) { crew = null; $('try').textContent = 'Chạy 12 vũ trụ khác'; } give(w); } };
  crew = alone ? [] : Array.from({ length: Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1)) }, () => hire(got)).filter(Boolean);
  if (!crew.length) { crew = null; $('tryNote').textContent = 'Trình duyệt này không cho chạy nền, nên chưa thử hàng loạt được.'; return; }
  $('try').textContent = 'Dừng lại'; $('tryNote').textContent = 'Đang chạy. Có thể mất vài phút, bạn cứ xem tiếp phần khác.'; crew.forEach(give);
};

/* ---- 200 vũ trụ đã chạy ---- */
$('many').innerHTML = BASE.map(([s, r, p]) => `<li><button data-s="${s}" style="--h:${r ? Math.max(8, p) : 0}%" aria-label="Vũ trụ ${s}: ${r ? 'nảy mầm ở lượt ' + r + ', có lúc phủ ' + p + '%' : 'không nảy mầm'}"></button></li>`).join('');
$('many').onclick = $('picks').onclick = e => { const b = e.target.closest('button'); if (b) load({ seed: +b.dataset.s }); };

/* ---- thử từng biến ---- */
const ref = BASE.filter(b => b[1]).length / BASE.length * 100;
const group = ([g, rows]) => `<h3>${g}</h3>` + rows.map(([t, k, n, l, also]) => `<div class="v${l ? '' : ' x'}"><span>${t}</span><b>${k}/${n}</b>${l ? `<button data-l='${JSON.stringify(l)}' aria-label="Xem thử: ${t.replace(/<[^>]*>/g, '')}">Xem</button>` : ''}<div class="bar" aria-hidden="true"><i style="width:${k / n * 100}%"></i><u style="left:${ref}%"></u></div>${also ? `<span class="also">${also}</span>` : ''}</div>`).join('');
$('vars').innerHTML = `<div>${VARS.slice(0, 4).map(group).join('')}</div><div>${VARS.slice(4).map(group).join('')}</div>`;
$('vars').onclick = $('kinds').onclick = e => { const b = e.target.closest('button'); if (b) load(JSON.parse(b.dataset.l)); };

/* ---- các thể ---- */
for (const c of document.querySelectorAll('#kinds canvas')) { const s = c.dataset.s.split(' '), k = c.dataset.k.split('').map(Number), n = Math.sqrt(k.length), all = new Uint8Array(k.length * 16); k.forEach((_, z) => { const q = s[z % s.length]; for (let i = 0; i < 16; i++) all[z * 16 + i] = q === '?' ? Math.floor(16 * ((Math.sin(z * 91.7 + i * 47.3) * 9973 % 1 + 1) % 1)) : Math.max(0, SIGN.indexOf(q[i] === '-' ? '−' : q[i] === '_' ? '·' : q[i])); }); const x = c.getContext('2d'), go = () => glass(x, c, all, k, null, n); go(); new ResizeObserver(go).observe(c); }

/* ---- xem chậm một lần sao chép ---- */
{
  const HOST = '[{.>]>.{[<_<>><>', code = c => c === '_' ? 11 : c === '-' ? 5 : SIGN.indexOf(c); let t, ip, a, b, n, note, clock = 0;
  const DO = ['Số không: nằm yên.', 'Đầu A lùi một chỗ.', 'Đầu A tiến một chỗ.', 'Đầu B lùi một chỗ.', 'Đầu B tiến một chỗ.', 'Hạt dưới đầu A giảm một bậc.', 'Hạt dưới đầu A tăng một bậc.', 'Chép hạt ở đầu A sang chỗ đầu B.', 'Chép hạt ở đầu B sang chỗ đầu A.'];
  const reset = () => { t = [...HOST].map(code).concat([12, 4, 0, 5, 14, 10, 1, 13, 6, 15, 2, 8, 11, 9, 5, 3]); ip = a = b = n = 0; note = 'Bên trái là một chuỗi biết tự chép, bên phải là hàng xóm toàn hạt ngẫu nhiên. Hai đầu A và B cùng đứng ở ô đầu tiên.'; show(); };
  const show = () => { $('tape').innerHTML = t.map((v, i) => `<span class="${i === ip ? 'ip' : ''}" ${a === i || b === i ? `data-h="${(a === i ? 'A' : '') + (b === i ? 'B' : '')}"` : ''} style="background:${v ? INK[v] : '#8fb0a0'};${i > 15 && n === 0 ? 'opacity:.55' : ''}">${SIGN[v]}</span>`).join(''); $('slowSay').textContent = note; $('slowN').textContent = 'Bước ' + n; };
  const step = () => {
    if (ip > 31) return false; const c = t[ip]; n++;
    if (c === 1) a = (a + 31) % 32; if (c === 2) a = (a + 1) % 32; if (c === 3) b = (b + 31) % 32; if (c === 4) b = (b + 1) % 32; if (c === 5) t[a] = (t[a] + 15) % 16; if (c === 6) t[a] = (t[a] + 1) % 16; if (c === 7) t[b] = t[a]; if (c === 8) t[a] = t[b]; note = DO[c] || 'Hạt trơ, bỏ qua.';
    if (c === 9) { note = 'Mở vòng: hạt dưới đầu A khác số không nên đi tiếp vào vòng.'; if (!t[a]) { let d = 1, j = ip + 1; for (; j < 32; j++) { if (t[j] === 9) d++; else if (t[j] === 10 && !--d) break; } ip = j; note = 'Mở vòng: gặp số không nên nhảy ra.'; } }
    if (c === 10) { note = 'Đóng vòng: hạt dưới đầu A là số không nên đi tiếp.'; if (t[a]) { let d = 1, j = ip - 1; for (; j >= 0; j--) { if (t[j] === 10) d++; else if (t[j] === 9 && !--d) break; } if (j < 0) { ip = 99; note = 'Không tìm thấy chỗ mở vòng, băng dừng.'; } else { ip = j; note = 'Đóng vòng: quay lại chép hạt kế tiếp.'; } } }
    ip++; const m = t.slice(16).every((v, i) => v === code(HOST[15 - i])); if (m) { note = 'Xong sau ' + n + ' bước: nửa bên phải giờ là bản soi gương của nửa bên trái. Bản soi gương này cũng có một vòng chép ở đầu chuỗi, nên lần sau nó chép ngược lại thành đúng chuỗi ban đầu.'; stop(); }
    show(); return !m;
  };
  const stop = () => { clearInterval(clock); clock = 0; $('slowPlay').textContent = 'Chạy'; };
  $('slowStep').onclick = () => { stop(); step(); }; $('slowZero').onclick = () => { stop(); reset(); };
  $('slowPlay').onclick = () => { if (clock) return stop(); if (n > 60) reset(); $('slowPlay').textContent = 'Dừng'; clock = setInterval(() => { if (!step()) stop(); }, 170); };
  reset();
}

const hot = self.claude && self.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => ({ laws }));
const boot = d => { if (d && d.laws) laws = { ...HOME, ...d.laws }; start(); };
hot && hot.ready ? hot.ready(boot) : boot((hot && hot.data) || {});
