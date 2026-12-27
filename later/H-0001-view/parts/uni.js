/* Một vũ trụ trọn đời: chạy mạng liên kết, rồi chạy tiếp sao, xác sao, lỗ đen theo thang bậc 10.
   Cùng luật, cùng hạt giống, cùng lần can thiệp thì ra đúng cùng một vũ trụ. */
const L10 = Math.log10, clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, GY = 1e9, KINDS = ['nhap', 'dut', 'sang', 'tat', 'vang', 'ra', 'bay', 'xe'];
const SHARE = [.08, .14, .2, .22, .36], EVAP = 19, PROTON = 37, FIRST = .05;

let births = 0;
class Universe {
  constructor(rules, { keep = true, drops = [], cycle = 1, tape = [] } = {}) {
    this.id = ++births; Object.assign(this, { rules, keep, drops, cycle, tape });
    const start = hashText(rules.seed + (cycle > 1 ? '#' + cycle : ''));
    this.rand = rules.truly ? noise(tape) : seeded(start);
    this.space = new Space(rules); this.fate = this.space.fate; this.end = this.space.end;
    this.net = new Net(rules, this.space, this.rand);
    this.frames = []; this.shots = []; this.done = false; this.log = []; this.lit = rules.surplus > 0;
    const n = NODES, r = this.rand;
    /* tinh tú trong từng nút: hạng sao và may rủi riêng, rút sẵn từ hạt giống */
    this.specks = []; this.wake = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      let tight = 0, k = 0; for (const L of this.net.at[i].values()) { tight += L.s / Math.cbrt(L.w); k++; }
      this.wake[i] = Math.min(1.5, .22 * (tight / k) ** 14); // tỷ năm: chỗ chặt hơn thì sao sáng sớm hơn
    }
    this.salt = r() * 4294967296 >>> 0; const j = seeded(this.salt ^ 77); this.sway = Float32Array.from({ length: n * 2 }, () => j() * 2 - 1); const heft = this.heft = Float64Array.from({ length: n }, () => 10 ** (j() - .5)); // lỗ đen mỗi nơi nặng nhẹ khác nhau
    this.net.joined = (a, b, f) => { heft[a] += (heft[b] - heft[a]) * f; };
    this.eras = this.plan(); this.total = this.eras.reduce((s, e) => s + e.n, 0);
    this.sky = this.burn(); this.gen = this.run();
  }
  /* Sao: khí thành sao với nhịp chậm dần, mỗi hạng sao cháy hết theo tuổi thọ của nó. Tính một lần cho cả đời vũ trụ. */
  burn() {
    const live = STARS.map(() => 0), peak = STARS.map(() => 1e-12), out = [], first = Float32Array.from(this.wake).sort(); let gas = this.lit ? 1 : 0, made = 0, last = 0, up = 0;
    for (const era of this.eras) for (let k = 0; k < era.n; k++) {
      const g = era.at((k + 1) / era.n).y / GY, dt = g - last, was = up; while (up < NODES && first[up] < g) up++;
      const rate = this.lit && gas > .02 ? up / NODES * .6 / Math.max(3, 1.5 * g) : 0, born = gas * (1 - Math.exp(-rate * dt)); gas -= born; made += born; last = g;
      STARS.forEach((q, c) => { live[c] = (live[c] + born * q.f) / (1 + dt / q.life); peak[c] = Math.max(peak[c], live[c]); });
      out.push({ gas, made, woke: this.lit ? up - was : 0, lit: live.slice() });
    }
    for (const o of out) o.lit = o.lit.map((v, c) => v / peak[c] < .004 ? 0 : v / peak[c]);
    return out;
  }
  /* trục thời gian: mỗi chặng có số khung hình và cách đi từ đầu tới cuối chặng */
  plan() {
    const { space, end } = this, E = [];
    /* knots: [phần của chặng, số mũ của 10]; đoạn nhiều chuyện được chiếu chậm hơn */
    const log = (name, a, b, n, key, knots = []) => { const K = [[0, a], ...knots, [1, b]]; E.push({ name, n, key, K, to: b, at: u => { let i = 1; while (i < K.length - 1 && u > K[i][0]) i++; const [p, q] = [K[i - 1], K[i]]; return { y: 10 ** (p[1] + (q[1] - p[1]) * (u - p[0]) / (q[0] - p[0])) }; } }); };
    const now = L10(NOW * GY); log('Nóng', 5.58, 8, 70, 'hot'); log(this.lit ? 'Kết mạng' : 'Loãng dần', 8, now, 250, 'form');
    if (end === Infinity) {
      log(this.lit ? 'Sao' : 'Đứt', now, 14, 230, 'stars', [[.2, 10.95], [.55, 11.4]]);
      if (this.lit) { log('Xác sao', 14, 40, 230, 'dead', [[.1, 18], [.48, 20.6], [.6, 35.4], [.95, 38.5]]); log('Lỗ đen', 40, 105, 250, 'holes', [[.08, 68.5], [.22, 72.5], [.32, 94.4], [.92, 102.4]]); log('Tối', 105, 118, 110, 'dark'); }
      else log('Trống', 14, 24, 110, 'dark');
      return E;
    }
    const T = end * GY, line = (name, a, b, n, key) => E.push({ name, n, key, at: u => ({ y: a + (b - a) * u, left: T - a - (b - a) * u }) });
    const left = (name, a, b, n, key) => E.push({ name, n, key, at: u => { const q = 10 ** (a + (b - a) * u); return { y: T - q, left: q }; }, away: [a, b] });
    if (this.fate === 'crunch') {
      const top = space.turn * GY, mid = top + (T - top) * .8;
      line('Nở chậm lại', NOW * GY, top, 130, 'slow'); line('Co lại', top, mid, 150, 'back'); left('Sập', L10(T - mid), 5.58, 150, 'crash');
    } else {
      const last = Math.min(9.5, L10((T - NOW * GY) * .5));
      line('Nở nhanh dần', NOW * GY, T - 10 ** last, 180, 'fast'); left('Xé toạc', last, -29, 280, 'rip');
    }
    return E;
  }
  /* mỗi lần gọi next() tính một khung hình */
  *run() {
    const { net, space } = this;
    let f = 0, frozen = false, shot = -1, began = false;
    this.life = null;
    for (const era of this.eras) for (let k = 0; k < era.n; k++, f++) {
      const { y, left } = era.at((k + 1) / era.n), g = y / GY, hit = { nhap: 0, dut: 0, sang: 0, tat: 0, vang: 0, ra: 0, bay: 0, xe: 0 };
      for (const d of this.drops) if (d.f === f) { this.drop(d, y); if (frozen) shot = this.snap(); }
      /* 1. mạng */
      if (!frozen) {
        const m0 = net.merges, c0 = net.cuts;
        if (g > FIRST) {
          if (!began) { net.begin(FIRST); began = true; }
          while (net.t < g * (1 - 1e-12)) {
            const h = Math.max(Math.abs(space.H(net.t)), space.fate === 'open' ? 0 : .02), safe = Math.min(.012 / h, g - net.t);
            net.step(Math.max(safe, g * 1e-12)); if (g - net.t < g * 1e-10) break;
          }
          net.relax(k % 2 ? 3 : 4);
        }
        hit.nhap = net.merges - m0; hit.dut = net.cuts - c0;
        if (this.keep || f % 4 === 0 || k === era.n - 1) shot = this.snap();
        if (began && this.end === Infinity && (!net.links.length || y > (this.fate === 'open' ? 9.9e13 : 1e12)) || began && this.fate === 'rip' && !net.links.length) { frozen = true; shot = this.snap(); this.settle(y); }
      }
      /* 2. sao */
      const { gas, made, lit, woke } = this.sky[f]; hit.sang = woke;
      if (this.life) while (this.life.next < this.life.list.length && this.life.list[this.life.next][0] <= L10(y)) hit[this.life.list[this.life.next++][1]]++;
      const prev = this.frames[f - 1]; if (prev) for (let c = 0; c < 5; c++) { const d = Math.floor(prev.lit[c] * 40) - Math.floor(lit[c] * 40); if (d > 0) hit.tat += d * 2; }
      /* 3. các mối quan hệ bên trong đảo cũng theo đúng công thức của liên kết: đẩy > hút thì rời nhau */
      let lna, torn = 0;
      if (left !== undefined && this.fate === 'rip' && left < 1e-3 * y) { const q = 2 / space.grow; lna = q * -Math.log(left / GY * H0 * Math.sqrt(space.k) / q); }
      else lna = space.lna(g);
      if (this.fate === 'rip') {
        const n = space.grow, D = Math.exp(Math.min(690, lna * n)) * space.k * (1 + n / 2) * H0 * H0 / 1e18; // 1/năm²
        for (const [, P] of BOUND) if (D > 39.478 / P / P) torn++;
        const was = prev ? prev.torn : 0; if (torn > was) hit.xe = 40 * (torn - was);
      }
      /* 4. entropy: ánh sáng nền + lỗ đen theo Bekenstein và Hawking */
      const S = this.entropy(y, made, lna, left);
      this.frames.push({ y, left, lna, H: this.fate === 'rip' && left < 1e-3 * y ? 2 / (space.grow * left / GY) : space.H(g), lit, gas, S, torn, shot, hit, n: net.count, ties: net.links.length, era });
      yield f;
    }
    if (!this.life) this.settle(this.frames[f - 1].y);
    this.done = true; this.code = this.print();
  }
  bh(i, y) { const m = this.net.m[i] * CELL * this.rules.surplus * this.heft[i]; return m * (2e-5 * clamp(y / GY / NOW) + 9e-4 * (1 - Math.exp(-(y / 10 ** EVAP)))); }
  gone(i) { return HAWK + 3 * L10(this.bh(i, 1e30)); }
  entropy(y, made, lna, left) {
    const s = this.rules.surplus; let S = 7.3e81 * (s || .01), n = this.net;
    if (!this.lit) return L10(S);
    if (this.fate === 'crunch' && left < this.end * GY / 2) { const u = clamp((-1.5 - lna / Math.LN10 - L10(1)) / 1.2); if (u > 0) { const M = NODES * CELL * s * u; S += 1.05e77 * M * M; } }
    const L = L10(y); for (let i = 0; i < NODES; i++) if (n.alive[i]) { const M = this.bh(i, y) * clamp(made * 3); S += 1.05e77 * M * M * (this.life && this.fate !== 'crunch' && this.fate !== 'rip' && L > this.life.gone[i] ? 4 / 3 : 1); }
    return L10(S);
  }
  /* khi mạng đã yên, số phận còn lại của từng đảo được rút từ luật chậm hơn */
  settle(y) {
    const { net } = this, list = [], gone = new Float32Array(NODES), far = this.end === Infinity;
    if (this.lit && far) for (let i = 0; i < NODES; i++) if (net.alive[i]) {
      gone[i] = this.gone(i); list.push([gone[i], 'bay']); const sp = this.stars(i);
      for (const p of sp) { list.push([p.out, 'vang']); if (this.rules.decay) list.push([p.rot, 'ra']); }
      if (sp.length > 9) list.push([sp[0].hole, 'bay']);
    }
    list.sort((a, b) => a[0] - b[0]); let next = 0; const L = L10(y); while (next < list.length && list[next][0] <= L) next++;
    this.life = { list, gone, next, last: list.length ? list[list.length - 1][0] : null };
  }
  /* các chấm sao của một nút, luôn rút lại y hệt từ hạt giống của nút đó */
  stars(i) {
    const m = this.net.m[i], n = Math.min(54, Math.round(4 + 5.2 * Math.sqrt(m))), r = seeded(this.salt + i * 7919), out = [];
    for (let k = 0; k < n; k++) {
      const u = r(); let c = 0, q = u; while (c < 4 && q >= SHARE[c]) q -= SHARE[c++];
      const e = -Math.log(1 - r() * .99999);
      out.push({ c, u: q / SHARE[c], rad: Math.sqrt(r()), ang: r() * 6.2832, out: EVAP + L10(e) + .3 * L10(m), rot: PROTON + L10(-Math.log(1 - r() * .99999)), hole: HAWK + 3 * L10(5 + 25 * r()) });
    }
    return out;
  }
  /* cửa hậu: thả vật chất từ ngoài vào một nút */
  drop(d, y) {
    const { net, life } = this, { i } = d; if (!net.alive[i]) return; net.m[i] += d.m;
    if (life && this.end === Infinity) { const g = this.gone(i), L = L10(y); life.gone[i] = g > L + 2 ? g : L10(10 ** (L - g) + 1) + g; life.list = life.list.slice(life.next).concat([[life.gone[i], 'bay']]).sort((a, b) => a[0] - b[0]); life.next = 0; life.last = Math.max(L, life.list[life.list.length - 1][0]); }
  }
  snap() {
    const { net } = this, ids = [], pos = new Uint16Array(NODES); for (let i = 0; i < NODES; i++) if (net.alive[i]) { pos[i] = ids.length; ids.push(i); }
    const loose = clamp((net.t - .3) / 6) * .5 / SIDE, sway = this.sway; // chỉ để hình bớt thẳng hàng, không ảnh hưởng luật
    const p = new Float32Array(ids.length * 3); ids.forEach((i, k) => { p[k * 3] = wrap(net.x[i] + sway[i * 2] * loose); p[k * 3 + 1] = wrap(net.y[i] + sway[i * 2 + 1] * loose); p[k * 3 + 2] = net.m[i]; });
    const e = new Uint16Array(net.links.length * 3); net.links.forEach((L, k) => { e[k * 3] = pos[L.i]; e[k * 3 + 1] = pos[L.j]; e[k * 3 + 2] = net.a ? clamp(net.a * Math.cbrt(L.w) / L.l * (this.rules.local ? 1 - clamp(L.v / REACH / H0) ** 3 : 1), .01, 2) * 1000 : 1000; });
    this.shots.push({ ids: Uint16Array.from(ids), p, e }); return this.shots.length - 1;
  }
  /* mã của vũ trụ: hai lần chạy giống hệt nhau thì mã giống nhau */
  print() { let h = 2166136261; const s = this.shots[this.shots.length - 1]; for (const v of s.p) h = Math.imul(h ^ Math.round(v * 1e4), 16777619); for (const f of this.frames) if (f.hit.nhap || f.hit.dut) h = Math.imul(h ^ f.hit.nhap * 131 + f.hit.dut, 16777619); return (h >>> 0).toString(16).toUpperCase().padStart(8, '0').slice(0, 6); }
  finish() { while (!this.gen.next().done); return this; }
}
