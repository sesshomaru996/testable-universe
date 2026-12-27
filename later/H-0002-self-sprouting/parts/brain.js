// Phần chạy nền: giữ một vũ trụ, chạy nó, vẽ nó và ghi lại mốc thời gian.
function Brain(post) {
  let e = null, laws = null, playing = false, rate = 100, view = -1, focus = null, busy = 0, need = false, timer = 0, debt = 0, last = 0, snaps = [], series = [], marks = {}, roles = null, free = [];
  const STEP = 100;
  // màu của 16 loại hạt: [đỏ, lục, lam]
  const C = [[24, 54, 47], [72, 160, 214], [140, 208, 240], [240, 190, 70], [253, 226, 150], [168, 140, 214], [210, 190, 240], [255, 98, 66], [255, 156, 74], [186, 242, 138], [84, 184, 84], [64, 110, 92], [74, 122, 100], [56, 98, 84], [84, 130, 106], [48, 88, 76]];
  const LUT = new Uint32Array(3 * 64 * 16);
  for (let k = 0; k < 3; k++) for (let b = 0; b < 64; b++) for (let c = 0; c < 16; c++) {
    let [r, g, u] = C[c]; const v = b / 63, y = r * 0.3 + g * 0.5 + u * 0.2;
    if (k === 0) { const q = 0.2 + 0.36 * v; r = (r * 0.22 + y * 0.42 + 8) * q + 5; g = (g * 0.22 + y * 0.5 + 22) * q + 13; u = (u * 0.22 + y * 0.46 + 18) * q + 12; }
    else if (k === 1) { const q = 0.34 + 0.66 * v; r = r * q; g = g * q; u = u * q; }
    else { const q = 0.3 + 0.62 * v; r = (130 + r * 0.3) * q; g = (175 + g * 0.3) * q; u = (190 + u * 0.24) * q; }
    LUT[k * 1024 + b * 16 + c] = (255 << 24) | (Math.min(255, u) << 16) | (Math.min(255, g) << 8) | Math.min(255, r);
  }
  const bright = new Uint8Array(4097); for (let i = 0; i <= 4096; i++) bright[i] = Math.min(63, Math.round(63 * Math.sqrt(Math.min(1, i / 16 / 40))));

  function kinds(out) { let live = 0, ice = 0; for (let i = 0; i < e.n; i++) { if (e.plain(e.S, i * 16)) { out[i] = 2; ice++; } else if (e.G[i]) { out[i] = 1; live++; } else out[i] = 0; } return [live, ice]; }
  function snap() {
    const m = e.n * 8, s = new Uint8Array(m), k = new Uint8Array(e.n); for (let i = 0; i < m; i++) s[i] = e.S[2 * i] | (e.S[2 * i + 1] << 4);
    const [live, ice] = kinds(k); let lt = 0; for (let i = 0; i < e.n; i++) lt += e.LT[i];
    // hỏi riêng 160 ô trong dòng họ: tự chép được không?
    let self = 0, pair = 0, dead = 0; if (live > 200) { let tries = 0, i = (e.now * 7919) % e.n; while (self + pair + dead < 160 && tries++ < e.n) { i = (i + 9973) % e.n; if (!e.G[i]) continue; const z = e.assay(e.S, i * 16, 6, i + 1); z === 1 ? self++ : z === 2 ? pair++ : dead++; } }
    snaps.push({ s, k, lt: e.LT.slice() }); series.push({ now: e.now, live: live / e.n, ice: ice / e.n, light: lt / e.n / 16, self, pair, dead });
    if (!marks.root && e.nroot) { let r = 0; for (let g = 1; g <= e.nlin; g++) if (e.linRoot[g] && (!r || e.linRoot[g] < e.linRoot[r])) r = g; marks.root = { t: e.linT[r], at: e.linRoot[r], cell: e.linCell[r], s: Array.from(e.linS.slice(r * 16, r * 16 + 16)), id: r }; if (!focus || focus.auto) focus = { c: marks.root.cell, auto: true }; }
    if (marks.root) { let g = 0; for (let i = 1; i <= e.nlin; i++) if (e.linMax[i] > g) g = e.linMax[i]; marks.gen = g; if (live * 200 < e.n && marks.root.at < e.now - 200) marks.gone = marks.gone || e.now; else marks.gone = 0; }
    if (!marks.root) { let f = 0; for (let i = 1; i <= e.nlin; i++) if (e.linN[i] >= 3 && e.linPop[i] === 0) f++; marks.fail = f; } marks.first = e.nlin ? e.linT[1] : 0;
  }
  function frame() {
    if (busy > 1) { need = true; return; } need = false; const W = e.W, w4 = W * 4, buf = free.pop() || new ArrayBuffer(w4 * w4 * 4), px = new Uint32Array(buf); let live = 0;
    const old = view >= 0 && snaps[view], k = old ? old.k : kk, lt = old ? old.lt : e.LT; if (!old) live = kinds(kk)[0]; else live = series[view].live * e.n;
    for (let c = 0, y = 0; y < W; y++) for (let x = 0; x < W; x++, c++) {
      const o = k[c] * 1024 + bright[lt[c]] * 16; let p = (y * w4 + x) * 4;
      if (old) for (let r = 0, q = c * 8; r < 4; r++, p += w4) { const a = old.s[q++], b = old.s[q++]; px[p] = LUT[o + (a & 15)]; px[p + 1] = LUT[o + (a >> 4)]; px[p + 2] = LUT[o + (b & 15)]; px[p + 3] = LUT[o + (b >> 4)]; }
      else for (let r = 0, q = c * 16; r < 4; r++, p += w4) { px[p] = LUT[o + e.S[q++]]; px[p + 1] = LUT[o + e.S[q++]]; px[p + 2] = LUT[o + e.S[q++]]; px[p + 3] = LUT[o + e.S[q++]]; }
    }
    const at = old ? series[view].now : e.now, stars = e.stars.map(s => [s.x, s.y, s.k, e.ramp(s, at)]);
    const f = focus ? focus.c : 0, K = 5, lens = new Uint8Array(K * K * 16), lk = new Uint8Array(K * K), lb = new Uint8Array(K * K), fx = f % W, fy = (f / W) | 0;
    for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { const c = ((fy + j - 2 + W) % W) * W + (fx + i - 2 + W) % W, z = j * K + i; lk[z] = k[c]; lb[z] = bright[lt[c]]; for (let q = 0; q < 16; q++) lens[z * 16 + q] = old ? (old.s[c * 8 + (q >> 1)] >> (q & 1 ? 4 : 0)) & 15 : e.S[c * 16 + q]; }
    const cur = old ? series[view] : series[series.length - 1] || {};
    busy++;
    post({ t: 'frame', buf, w: w4, now: at, end: e.now, live: live / e.n, ice: cur.ice || 0, roles: cur.live ? [cur.self, cur.pair, cur.dead] : null, copies: e.copies, used: e.used, stars, focus: f, auto: !focus || focus.auto, lens, lk, lb, gen: old ? 0 : e.GN[f], marks, touched: e.touched, playing, live_view: !old, series: series.length !== sent ? series : null }, [buf]); sent = series.length;
  }
  let kk = null, sent = -1;
  function loop() {
    timer = 0; if (!e) return; const t0 = performance.now(), gap = Math.min(100, t0 - last); last = t0;
    if (playing && view < 0 && e.now < e.T) {
      debt = Math.min(debt + gap * rate / 1000, rate / 8 + 1);
      while (debt >= 1 && e.now < e.T) { e.tick(); debt--; if (e.now % STEP === 0) snap(); if (performance.now() - t0 > 28) { debt = Math.min(debt, 2); break; } }
      if (e.now >= e.T) playing = false;
      frame(); go(Math.max(0, 15 - (performance.now() - t0)));
    }
  }
  function go(ms) { if (!timer) timer = setTimeout(loop, ms || 0); }
  function begin(l) {
    laws = l; e = Engine({ W: 160, T: 10000, sow: 0, nudge: -1, ...l }); kk = new Uint8Array(e.n); snaps = []; series = []; marks = {}; view = -1; sent = -1; debt = 0; last = performance.now();
    let b = 0; for (const s of e.stars) if (s.t0 < e.stars[b].t0) b = e.stars.indexOf(s); focus = { c: e.stars[b].y * e.W + e.stars[b].x, auto: true };
    snap(); frame();
  }
  return function on(m) {
    if (m.buf) { busy = Math.max(0, busy - 1); if (free.length < 3) free.push(m.buf); if (need) frame(); }
    if (m.do === 'begin') { begin(m.laws); playing = m.play; rate = m.rate; if (playing) go(); }
    if (m.do === 'play') { playing = m.on; view = -1; last = performance.now(); if (playing) go(); else frame(); }
    if (m.do === 'rate') rate = m.rate;
    if (m.do === 'seek') { const i = Math.round(m.now / STEP); if (m.now >= e.now - STEP / 2) view = -1; else { view = Math.min(i, snaps.length - 1); playing = false; } frame(); }
    if (m.do === 'focus') { focus = m.cell < 0 ? { c: marks.root ? marks.root.cell : focus.c, auto: true } : { c: m.cell, auto: false }; if (!playing) frame(); }
    if (m.do === 'sow') { if (view < 0 && e.now < e.T) { e.sow(m.x, m.y); focus = { c: m.y * e.W + m.x, auto: false }; frame(); } }
    if (m.do === 'trial') { // chạy một vũ trụ khác tới khi nảy mầm hoặc hết giờ
      const q = Engine({ W: 160, T: 10000, sow: 0, nudge: -1, ...m.laws }); let t = performance.now();
      while (q.now < q.T && !q.nroot) { q.tick(); if (performance.now() - t > 250) { t = performance.now(); post({ t: 'part', id: m.id, p: q.now / q.T }); } }
      post({ t: 'done', id: m.id, root: q.nroot ? q.now : 0 });
    }
  };
}
