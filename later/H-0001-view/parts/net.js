/* Mạng liên kết */
class Net {
  constructor(rules, space, rand) {
    Object.assign(this, { rules, space, rand });
    const { ties } = rules, n = NODES;
    this.m = new Float64Array(n).fill(1); this.alive = new Uint8Array(n).fill(1); this.count = n;
    this.x = new Float32Array(n); this.y = new Float32Array(n); this.zone = new Uint8Array(n);
    this.age = new Float32Array(n); this.links = []; this.at = Array.from({ length: n }, () => new Map());
    const id = (r, c) => (r + SIDE) % SIDE * SIDE + (c + SIDE) % SIDE;
    for (let r = 0; r < SIDE; r++) for (let c = 0; c < SIDE; c++) {
      const i = id(r, c); this.x[i] = (c + .5) / SIDE; this.y[i] = (r + .5) / SIDE; this.zone[i] = c >= SIDE / 2 ? 1 : 0;
    }
    const bump = this.lumps();
    const tie = (i, j, base) => { const s = base * (1 + (bump[i] + bump[j]) / 2 + .02 * (rand() - .5)); this.tie(i, j, s, base * base * base); };
    for (let r = 0; r < SIDE; r++) for (let c = 0; c < SIDE; c++) {
      const i = id(r, c), odd = (r + c) & 1; tie(i, id(r, c + 1), 1); tie(i, id(r + 1, c), 1);
      if (ties === 6) odd ? tie(i, id(r + 1, c + 1), Math.SQRT2) : tie(id(r, c + 1), id(r + 1, c), Math.SQRT2);
      if (ties === 8) { tie(i, id(r + 1, c + 1), Math.SQRT2); tie(id(r, c + 1), id(r + 1, c), Math.SQRT2); }
    }
    this.t = 0; this.a = 0; this.merges = 0; this.cuts = 0;
  }
  /* độ lệch ban đầu: ngẫu nhiên từng nút, rồi hỏi hàng xóm vài lượt cho mượt */
  lumps() {
    const r = this.rand, n = NODES, raw = Float64Array.from({ length: n }, () => r() + r() + r() - 1.5), out = new Float64Array(n); let b = raw;
    for (const w of [.5, 1.1, 1.6]) {
      const s = new Float64Array(n);
      for (let i = 0; i < n; i++) { const R = i / SIDE | 0, C = i % SIDE, g = (p, q) => b[(p + SIDE) % SIDE * SIDE + (q + SIDE) % SIDE]; s[i] = (2 * b[i] + g(R + 1, C) + g(R - 1, C) + g(R, C + 1) + g(R, C - 1)) / 6; }
      for (let i = 0; i < n; i++) out[i] += w * s[i]; b = s;
    }
    let q = 0; for (const v of out) q += v * v; q = LUMP / Math.sqrt(q / n); let mean = 0; for (const v of out) mean += v / n;
    return out.map(v => (v - mean) * q);
  }
  tie(i, j, s, w) { const L = { i, j, s, l: 0, v: 0, w, on: 1 }; this.links.push(L); this.at[i].set(j, L); this.at[j].set(i, L); }
  begin(t) {
    this.t = t; const a = Math.exp(this.space.lna(t)), h = this.space.H(t); this.a = a;
    for (const L of this.links) { L.l = a * L.s; L.v = h * L.l; }
  }
  /* Luật chung cho mọi liên kết: gia tốc = sức đẩy × độ dài − lực hút của hai đầu ÷ độ dài² */
  step(dt) {
    const { m, zone, rules, space } = this, t = this.t + dt, a = Math.exp(space.lna(t)), D = space.push(a), H = Math.abs(space.H(t));
    const G = .5 * space.m * H0 * H0, c = REACH * H0, hub = []; let cut = 0;
    for (const L of this.links) {
      if (!L.on) continue;
      const q = L.l / a; let M = Math.max((m[L.i] + m[L.j]) / 2 * L.w, q * q * q); // ít nhất là mức trung bình của cả vũ trụ
      if (!rules.same && (zone[L.i] || zone[L.j])) M *= 2;
      const A = D * L.l - G * M / (L.l * L.l);
      L.v += A * dt; L.l += L.v * dt;
      if (L.l > (L.top || 0)) L.top = L.l;
      if (rules.local && L.v > c) { L.on = 0; this.at[L.i].delete(L.j); this.at[L.j].delete(L.i); this.cuts++; cut = 1; }
      else if (L.v < 0 && (L.l < .4 * L.top || L.l < .1 * a * L.s)) hub.push(L);
    }
    this.t = t; this.a = a;
    for (const L of hub) if (L.on) this.join(L);
    if (cut || hub.length) this.links = this.links.filter(L => L.on);
  }
  /* hai đầu đã giữ chặt nhau: từ nay là một nút, thừa hưởng liên kết của cả hai */
  join(L) {
    let { i, j } = L; const { m, at, x, y } = this; if (m[j] > m[i]) [i, j] = [j, i];
    const M = m[i] + m[j], f = m[j] / M, h = this.a * L.s, H = this.space.H(this.t); L.on = 0; at[i].delete(j); at[j].delete(i);
    /* hàng xóm vẫn đứng yên, còn hai đầu đã chạy về phía nhau: khoảng cách tới nút mới dài ra đúng phần đã chạy */
    const far = (B, q) => { B.l += h * q; B.v += H * h * q; B.s += L.s * q; B.top = Math.max(B.top || 0, B.l); };
    for (const B of at[i].values()) far(B, f * NEAR);
    for (const [k, B] of at[j]) {
      far(B, (1 - f) * FAR); at[k].delete(j); const A = at[i].get(k);
      if (A) { A.l += (B.l - A.l) * f; A.v += (B.v - A.v) * f; A.s += (B.s - A.s) * f; A.top = Math.max(A.l, A.top); B.on = 0; }
      else { if (B.i === j) B.i = i; else B.j = i; at[i].set(k, B); at[k].set(i, B); }
    }
    at[j].clear(); x[i] = wrap(x[i] + near(x[j] - x[i]) * f); y[i] = wrap(y[i] + near(y[j] - y[i]) * f);
    m[i] = M; this.alive[j] = 0; this.count--; this.merges++; this.joined && this.joined(i, j, f);
  }
  /* Vẽ: xê dịch các nút sao cho khoảng cách trên hình khớp độ dài liên kết */
  relax(rounds) {
    const { x, y, m, a } = this, u = 1 / SIDE / a;
    for (let r = 0; r < rounds; r++) for (const L of this.links) {
      const { i, j } = L, dx = near(x[j] - x[i]), dy = near(y[j] - y[i]), d = Math.sqrt(dx * dx + dy * dy) + 1e-9;
      let want = L.l * u; if (want > .3) want = .3;
      const k = (d > want ? .25 : .25) * (d - want) / d, q = m[j] / (m[i] + m[j]);
      x[i] = wrap(x[i] + dx * k * q); y[i] = wrap(y[i] + dy * k * q); x[j] = wrap(x[j] - dx * k * (1 - q)); y[j] = wrap(y[j] - dy * k * (1 - q));
    }
  }
}
