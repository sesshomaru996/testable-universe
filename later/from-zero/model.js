// The model of page.html, copied out unchanged so that it runs without a browser.
/* ---------- Mô hình: chỉ dùng + − × ÷ và căn bậc hai, bước thời gian cố định,
   nên cùng hạt giống thì mọi máy đều ra đúng cùng một vũ trụ. ---------- */
const PAIRS = 3000, S0 = 50, S1 = 380, S2 = 800, S3 = 2000, G = 64;

function hashText(t) { let h = 2166136261; for (const c of String(t)) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; }
function rng(a) { return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const wrap = v => v < 0 ? v + 1 : v >= 1 ? v - 1 : v;
const near = d => d > .5 ? d - 1 : d < -.5 ? d + 1 : d;

class Universe {
  /* split: phần trăm hạt cộng (45..55); mode: 'pair' | 'coin' */
  constructor({ seed, split, mode, expand, gravity }) {
    Object.assign(this, { split, mode, expand, gravity });
    this.rand = rng(hashText(seed));
    const M = PAIRS * 2;
    this.x = new Float64Array(M); this.y = new Float64Array(M);
    this.vx = new Float64Array(M); this.vy = new Float64Array(M);
    this.q = new Int8Array(M); this.born = new Int32Array(M);
    this.mate = new Int32Array(M).fill(-1); this.meet = new Int32Array(M);
    this.live = []; this.step = 0; this.made = 0; this.pairs = 0;
    this.plus = 0; this.minus = 0; this.light = 0; this.flips = 0;
    this.a = 1; this.bodies = null; this.trail = []; this.events = [];
    this.print = hashText(seed);
    this.head = new Int32Array(G * G); this.next = new Int32Array(M);
  }
  get left() { return this.plus + this.minus; }
  get total() { return this.plus - this.minus; }
  get done() { return this.step >= S3; }
  get phase() { return this.step < S0 ? 0 : this.step < S1 ? 1 : this.step < S2 ? 2 : 3; }
  mark(x, y, k) { this.print = Math.imul(this.print ^ (Math.floor(x * 65536) * 31 + Math.floor(y * 65536) + k), 16777619) >>> 0; }
  get code() { return this.print.toString(16).toUpperCase().padStart(8, '0').slice(0, 6); }

  tick() {
    if (this.done) return;
    this.step++;
    if (this.step > S0 && this.step <= S1) this.create();
    if (this.step <= S2) this.drift();
    if (this.step > S0 && this.step < S1) this.collide();
    if (this.step === S1) this.match();
    if (this.step > S1 && this.step <= S2) this.fall();
    if (this.step === S2) this.gather();
    if (this.step > S2) this.grow();
    if (this.done) for (const b of this.bodies) this.mark(b.x, b.y, b.m);
  }
  /* Luật 1 và 2: 0 tách thành +1 và −1, có thể kèm luật lật */
  create() {
    const u = (this.step - S0) / (S1 - S0), goal = Math.floor(PAIRS * u * u), r = this.rand;
    while (this.pairs < goal) {
      const x = r(), y = r(); let dx, dy, d;
      do { dx = r() * 2 - 1; dy = r() * 2 - 1; d = dx * dx + dy * dy; } while (d > 1 || d < .01);
      const v = (.0025 + .0035 * r()) / Math.sqrt(d), u1 = r(), u2 = r();
      let a = 1, b = -1;
      if (this.mode === 'coin') { a = u1 * 100 < this.split ? 1 : -1; b = u2 * 100 < this.split ? 1 : -1; }
      else {
        const bias = (this.split - 50) / 50;
        if (bias > 0 && u1 < bias) b = 1;
        if (bias < 0 && u1 < -bias) a = -1;
        if (a === b) { this.flips++; this.mark(x, y, 7); this.events.push({ x, y, t: this.step, flip: true }); }
      }
      this.add(x, y, dx * v, dy * v, a); this.add(x, y, -dx * v, -dy * v, b);
      this.pairs++;
    }
  }
  add(x, y, vx, vy, q) {
    const i = this.made++;
    this.x[i] = x; this.y[i] = y; this.vx[i] = vx; this.vy[i] = vy; this.q[i] = q; this.born[i] = this.step;
    q > 0 ? this.plus++ : this.minus++; this.live.push(i);
  }
  drift() {
    for (const i of this.live) {
      this.x[i] = wrap(this.x[i] + this.vx[i]); this.y[i] = wrap(this.y[i] + this.vy[i]);
      this.vx[i] *= .985; this.vy[i] *= .985;
    }
  }
  /* Luật 3: cộng gặp trừ thì cả hai thành ánh sáng */
  burn(i, j) {
    const x = wrap(this.x[i] + near(this.x[j] - this.x[i]) / 2), y = wrap(this.y[i] + near(this.y[j] - this.y[i]) / 2);
    this.q[i] = this.q[j] = 0; this.plus--; this.minus--; this.light += 2;
    this.mark(x, y, 1); this.events.push({ x, y, t: this.step });
  }
  sweep() { this.live = this.live.filter(i => this.q[i]); }
  collide() {
    const { x, y, q, head, next, born, step } = this, R = .0022 * .0022;
    head.fill(-1);
    for (const i of this.live) if (q[i] < 0 && step - born[i] > 24) { const c = Math.floor(y[i] * G) * G + Math.floor(x[i] * G); next[i] = head[c]; head[c] = i; }
    let hit = false;
    for (const i of this.live) {
      if (q[i] <= 0 || step - born[i] <= 24) continue;
      const cx = Math.floor(x[i] * G), cy = Math.floor(y[i] * G);
      seek: for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++)
        for (let j = head[(cy + dy + G) % G * G + (cx + dx + G) % G]; j >= 0; j = next[j]) {
          if (q[j] >= 0) continue;
          const ex = near(x[j] - x[i]), ey = near(y[j] - y[i]);
          if (ex * ex + ey * ey < R) { this.burn(i, j); hit = true; break seek; }
        }
    }
    if (hit) this.sweep();
  }
  /* Ghép mỗi hạt của bên ít hơn với hạt đối lập gần nhất, để triệt tiêu xong trong vài giây */
  match() {
    const { x, y, q, mate, meet } = this, few = this.plus <= this.minus ? 1 : -1;
    const A = this.live.filter(i => q[i] === few), B = this.live.filter(i => q[i] === -few), dist = [];
    let far = 1e-9;
    for (const i of A) {
      let best = -1, bd = 9;
      for (let k = 0; k < B.length; k++) { const j = B[k], ex = near(x[j] - x[i]), ey = near(y[j] - y[i]), d = ex * ex + ey * ey; if (d < bd) { bd = d; best = k; } }
      const j = B[best]; B[best] = B[B.length - 1]; B.pop();
      mate[i] = j; mate[j] = i; dist.push([i, Math.sqrt(bd)]); if (dist[dist.length - 1][1] > far) far = dist[dist.length - 1][1];
    }
    const span = S2 - S1 - 50;
    for (const [i, d] of dist) meet[i] = meet[mate[i]] = S1 + 20 + Math.floor(span * Math.min(1, Math.sqrt(d / far) * .8 + .2 * this.rand()));
  }
  fall() {
    const { x, y, q, mate, meet, step } = this; let hit = false;
    for (const i of this.live) {
      const j = mate[i]; if (j < i || !q[i]) continue;
      const rem = meet[i] - step;
      if (rem <= 0) { this.burn(i, j); hit = true; continue; }
      const f = Math.min(.5, .32 / rem), ex = near(x[j] - x[i]) * f, ey = near(y[j] - y[i]) * f;
      x[i] = wrap(x[i] + ex); y[i] = wrap(y[i] + ey); x[j] = wrap(x[j] - ex); y[j] = wrap(y[j] - ey);
    }
    if (hit) this.sweep();
  }
  gather() {
    this.bodies = this.live.map(i => ({ x: this.x[i], y: this.y[i], vx: this.vx[i], vy: this.vy[i], m: 1, ax: 0, ay: 0 }));
    this.live = [];
  }
  /* Luật 4 và 5: không gian nở, hạt còn lại hút nhau rồi nhập thành cụm */
  grow() {
    const B = this.bodies, n = B.length;
    if (this.expand) this.a += .0062;
    if (!n) return;
    if (this.gravity) {
      const g = 2.2e-8 / (this.a * this.a), e = 2.5e-5; let join = false;
      for (const b of B) b.ax = b.ay = 0;
      for (let i = 0; i < n; i++) {
        const p = B[i]; if (!p.m) continue;
        for (let j = i + 1; j < n; j++) {
          const o = B[j]; if (!o.m) continue;
          const dx = near(o.x - p.x), dy = near(o.y - p.y), d = dx * dx + dy * dy;
          if (d > .25) continue;
          const reach = .0035 * Math.sqrt(p.m + o.m);
          if (d < reach * reach) {
            const m = p.m + o.m, w = o.m / m;
            p.x = wrap(p.x + dx * w); p.y = wrap(p.y + dy * w);
            p.vx += (o.vx - p.vx) * w; p.vy += (o.vy - p.vy) * w; p.m = m; o.m = 0; join = true; continue;
          }
          const c = 1 - 4 * d, f = g * c * c / (d + e);
          p.ax += dx * f * o.m; p.ay += dy * f * o.m; o.ax -= dx * f * p.m; o.ay -= dy * f * p.m;
        }
      }
      if (join) this.bodies = B.filter(b => b.m);
    }
    const drag = this.expand ? 1 - .009 / this.a : .9985;
    for (const b of this.bodies) {
      b.vx = (b.vx + b.ax) * drag; b.vy = (b.vy + b.ay) * drag;
      b.x = wrap(b.x + b.vx); b.y = wrap(b.y + b.vy);
      if (this.step % 3 === 0) this.trail.push(b.x, b.y, b.m);
    }
  }
}
if (typeof module !== 'undefined') module.exports = { Universe, PAIRS, S3 };
