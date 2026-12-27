// Engine for a universe with 16 particle types. Each cell holds a string of 16 particles. No rule mentions "life".
// Particles: 0 zero ? 1 < ? 2 > ? 3 { ? 4 } ? 5 - ? 6 + ? 7 . ? 8 , ? 9 [ ? 10 ] ? 11..15 inert
function Engine(p) {
  const L = 16, N = 32, TH = 14, W = p.W, H = p.W, n = W * H, T = p.T, MS = 512, CAP = 512 * 16, R = p.R, ban = p.ban | 0, NS = 14, MAXLIN = 65536;
  const S = new Uint8Array(n * L), E = new Uint16Array(n), LT = new Uint16Array(n), GN = new Uint16Array(n), D = new Uint8Array(n), G = new Int32Array(n);
  const linT = new Int32Array(MAXLIN), linCell = new Int32Array(MAXLIN), linS = new Uint8Array(MAXLIN * L), linN = new Int32Array(MAXLIN), linMax = new Int32Array(MAXLIN), linPop = new Int32Array(MAXLIN), linPeak = new Int32Array(MAXLIN), linRoot = new Int32Array(MAXLIN);
  const KL = [18, 28, 42, 64, 100], KR = [16, 20, 24, 30, 38], KT = [0.9, 0.55, 0.36, 0.22, 0.13], KW = [34, 26, 20, 13, 7];
  const SEED = [3, 9, 7, 2, 3, 10, 10, 3, 3, 10, 10, 3, 2, 7, 9, 3];
  const t = new Uint8Array(N), o = new Uint8Array(N), acc = new Float64Array(n), stars = [];
  let now = 0, used = 0, cpEv = 0, crEv = 0, nlin = 0, nroot = 0, rad = p.rad, lum = p.light, radAcc = 0, touched = 0;

  // Seeded random number generator (xoshiro128**)
  function Rng(x) {
    const s = [0, 0, 0, 0]; x = x | 0;
    for (let i = 0; i < 4; i++) { x = (x + 0x9e3779b9) | 0; let z = x; z = Math.imul(z ^ (z >>> 16), 0x85ebca6b); z = Math.imul(z ^ (z >>> 13), 0xc2b2ae35); s[i] = z ^ (z >>> 16); }
    use(s); for (let i = 0; i < 16; i++) rnd();
  }
  let a0, a1, a2, a3;
  function rnd() {
    let x = Math.imul(a1, 5); x = Math.imul((x << 7) | (x >>> 25), 9); const u = a1 << 9;
    a2 ^= a0; a3 ^= a1; a1 ^= a2; a0 ^= a3; a2 ^= u; a3 = (a3 << 11) | (a3 >>> 21);
    return x >>> 0;
  }
  function below(m) { return (rnd() * m / 4294967296) | 0; }
  function use(s) { [a0, a1, a2, a3] = s; }

  function makeStars() {
    for (let i = 0; i < NS; i++) {
      const x = below(W), y = below(H); let z = below(100), k = 0; while (z >= KW[k]) { z -= KW[k]; k++; }
      let t0 = Math.trunc(T * 0.62 * (rnd() / 4294967296)); if (i < 3) t0 = Math.trunc(t0 / 12);
      let t1 = t0 + Math.trunc(T * KT[k] * (0.8 + 0.4 * (rnd() / 4294967296))); if (t1 > T * 0.86) t1 = Math.trunc(T * 0.86);
      stars.push({ x, y, k, t0, t1 });
    }
  }
  function ramp(s, at) {
    const a = Math.trunc(T / 60), b = Math.trunc(T / 40); if (at < s.t0 || at >= s.t1) return 0; let x = 256;
    if (at < s.t0 + a) x = Math.trunc((at - s.t0) * 256 / a);
    if (at > s.t1 - b) { const y = Math.trunc((s.t1 - at) * 256 / b); if (y < x) x = y; } return x;
  }
  function light() {
    acc.fill(0);
    for (const s of stars) {
      const q = ramp(s, now); if (!q) continue; const lu = KL[s.k] * lum * 16 * q / 256, r2 = KR[s.k] * KR[s.k];
      for (let y = 0; y < H; y++) {
        let dy = Math.abs(y - s.y); if (dy > H / 2) dy = H - dy;
        for (let x = 0, i = y * W; x < W; x++, i++) { let dx = Math.abs(x - s.x); if (dx > W / 2) dx = W - dx; const d = (dx * dx + dy * dy) / r2; acc[i] += lu / ((1 + d) * (1 + d)); }
      }
    }
    for (let i = 0; i < n; i++) LT[i] = acc[i] > 4000 ? 4000 : acc[i];
  }

  // Read the 32-particle tape from left to right, one step per particle, stopping when energy runs out.
  function run(t, ms) {
    let ip = 0, h0 = 0, h1 = 0, k = 0;
    while (k < ms) {
      k++; const c = t[ip];
      if (!(ban >> c & 1)) switch (c) {
        case 1: h0 = (h0 - 1) & 31; break; case 2: h0 = (h0 + 1) & 31; break;
        case 3: h1 = (h1 - 1) & 31; break; case 4: h1 = (h1 + 1) & 31; break;
        case 5: t[h0] = (t[h0] - 1) & 15; break; case 6: t[h0] = (t[h0] + 1) & 15; break;
        case 7: t[h1] = t[h0]; break; case 8: t[h0] = t[h1]; break;
        case 9: if (t[h0] === 0) { let d = 1, j = ip + 1; for (; j < 32; j++) { if (t[j] === 9) d++; else if (t[j] === 10 && --d === 0) break; } if (j >= 32) return k; ip = j; } break;
        case 10: if (t[h0] !== 0) { let d = 1, j = ip - 1; for (; j >= 0; j--) { if (t[j] === 10) d++; else if (t[j] === 9 && --d === 0) break; } if (j < 0) return k; ip = j; } break;
      }
      if (++ip >= 32) break;
    }
    return k;
  }

  // Observation only: track which string copied which. This does not affect the universe.
  function same(x, i, y, j) { let m = 0; for (let k = 0; k < 16; k++) if (x[i + k] === y[j + k]) m++; return m; }
  function samr(x, i, y, j) { let m = 0; for (let k = 0; k < 16; k++) if (x[i + k] === y[j + 15 - k]) m++; return m; }
  // Plain strings (crystals): only one or two particle types, or one type occupying at least 12 of 16 positions.
  const cnt = new Uint8Array(16);
  function plain(x, i) { cnt.fill(0); let d = 0, m = 0; for (let k = 0; k < 16; k++) { const z = ++cnt[x[i + k]]; if (z === 1) d++; if (z > m) m = z; } return d <= 2 || m >= 12; }
  function kin(i, j) {
    for (let d = -8; d <= 8; d++) { let m = 0, q = 0; for (let k = 0; k < 16; k++) { const z = k + d; if (z >= 0 && z < 16) { if (t[i + k] === o[j + z]) m++; if (t[i + k] === o[j + 15 - z]) q++; } } if (m >= 8 || q >= 8) return true; }
    return false;
  }
  function setG(c, g, gen) {
    const h = G[c];
    if (h !== g) { if (h) linPop[h]--; if (g) { if (++linPop[g] > linPeak[g]) linPeak[g] = linPop[g]; } G[c] = g; }
    GN[c] = g ? gen : 0; D[c] = 0;
  }
  function inherit(from, to, i) {
    if (plain(t, i)) { crEv++; setG(to, 0, 0); return; }
    cpEv++;
    if (!G[from]) { if (nlin >= 65535) return; nlin++; linT[nlin] = now; linCell[nlin] = from; for (let k = 0; k < 16; k++) linS[nlin * 16 + k] = t[i + k]; setG(from, nlin, 0); }
    const g = GN[from] < 65535 ? GN[from] + 1 : 65535, z = G[from]; setG(to, z, g); linN[z]++; if (g > linMax[z]) linMax[z] = g;
    if (!linRoot[z] && linPeak[z] * 100 >= n && linN[z] >= 200 && linMax[z] >= 10) { linRoot[z] = now; nroot++; } // Taking root: 1% cell coverage, 200 copies, 10 generations
  }

  function meet(a, b) {
    const ea = E[a], eb = E[b]; let bud = (ea + eb) >> 4; if (bud < L) return; if (bud > MS) bud = MS;
    const pa = a * 16, pb = b * 16;
    for (let k = 0; k < 16; k++) { o[k] = t[k] = S[pa + k]; o[16 + k] = t[16 + k] = S[pb + k]; }
    const u = run(t, bud); used += u;
    const c = u * 16; let ca = c >> 1; if (ca > ea) ca = ea; let cb = c - ca; if (cb > eb) { ca += cb - eb; cb = eb; } E[a] = ea - ca; E[b] = eb - cb;
    let k = 0; while (k < 32 && t[k] === o[k]) k++; if (k === 32) return;
    const ka = same(t, 0, o, 0) >= TH, kb = same(t, 16, o, 16) >= TH, ga = G[a], gb = G[b];
    if (!(ka && kb) || (ga === 0) !== (gb === 0)) {
      const was = same(o, 16, o, 0) >= TH || samr(o, 16, o, 0) >= TH;
      if (!was && ka && !kb && (same(t, 16, o, 0) >= TH || samr(t, 16, o, 0) >= TH)) inherit(a, b, 16);
      else if (!was && kb && !ka && (same(t, 0, o, 16) >= TH || samr(t, 0, o, 16) >= TH)) inherit(b, a, 0);
      else if (ga || gb) {
        const na = GN[a], nb = GN[b];
        if (!ka) { if (plain(t, 0)) setG(a, 0, 0); else if (ga && same(t, 0, o, 0) >= 9) D[a] = 0; else if (gb && linMax[gb] >= 3 && kin(0, 16)) setG(a, gb, nb < 65535 ? nb + 1 : nb); else if (ga && kin(0, 0)) D[a] = 0; else setG(a, 0, 0); }
        if (!kb) { if (plain(t, 16)) setG(b, 0, 0); else if (gb && same(t, 16, o, 16) >= 9) D[b] = 0; else if (ga && linMax[ga] >= 3 && kin(16, 0)) setG(b, ga, na < 65535 ? na + 1 : na); else if (gb && kin(16, 16)) D[b] = 0; else setG(b, 0, 0); }
      }
      if (was) { if (ka && G[a] && !G[b]) setG(b, G[a], GN[a]); else if (kb && G[b] && !G[a]) setG(a, G[b], GN[b]); }
    }
    for (k = 0; k < 16; k++) { S[pa + k] = t[k]; S[pb + k] = t[16 + k]; }
  }

  function sow(x, y) { touched++; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const c = ((y + dy + H) % H) * W + (x + dx + W) % W; for (let k = 0; k < 16; k++) S[c * 16 + k] = SEED[k]; setG(c, 0, 0); } }

  function tick() {
    now++;
    if (p.sow && now === T / 10) { let b = 0; for (let i = 0; i < n; i++) if (LT[i] > LT[b]) b = i; sow(b % W, (b / W) | 0); }
    if ((now & 15) === 0) light();
    for (let i = 0; i < n; i++) { const e = E[i] + LT[i]; E[i] = e > CAP ? CAP : e; }
    const w = 2 * R + 1;
    for (let k = n >> 1; k > 0; k--) {
      const a = below(n); let b;
      if (R) { let dx, dy; do { dx = below(w) - R; dy = below(w) - R; } while (!dx && !dy); let x = a % W + dx, y = ((a / W) | 0) + dy; x = x < 0 ? x + W : x >= W ? x - W : x; y = y < 0 ? y + H : y >= H ? y - H : y; b = y * W + x; }
      else b = below(n);
      if (a !== b) meet(a, b);
    }
    radAcc += rad * n * L;
    while (radAcc >= 1) { radAcc -= 1; const q = below(n * L); S[q] = rnd() >>> 28; const c = q >> 4; if (G[c] && ++D[c] >= 5) setG(c, 0, 0); }
  }

  // Initialization
  Rng(p.seed); for (let i = 0; i < n * L; i++) S[i] = p.flat ? 0 : rnd() >>> 28;
  { const keep = [a0, a1, a2, a3]; Rng(p.seed ^ 0x5bd1e995); makeStars(); use(keep); }
  light(); if (p.nudge >= 0) S[p.nudge] = (S[p.nudge] + 1) & 15;

  function checksum() { let h = 2166136261 | 0; for (let i = 0; i < n * L; i++) h = Math.imul(h ^ S[i], 16777619); for (let i = 0; i < n; i++) { h = Math.imul(h ^ E[i], 16777619); h = Math.imul(h ^ (G[i] & 255), 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); }
  // Test a string in isolation with K random partners: 1 self-copying, 2 mirror pair, 0 neither
  function assay(src, at, K, q) {
    const test = x => { let d = 0, m = 0; for (let k = 0; k < K; k++) { for (let i = 0; i < 16; i++) { t[i] = x[i]; q = Math.imul(q ^ (q >>> 15), 0x2c1b3c6d) + 0x9e3779b9 | 0; t[16 + i] = q >>> 28; } run(t, MS); if (same(t, 16, x, 0) >= TH) d++; else if (samr(t, 16, x, 0) >= TH) m++; } return [d, m]; };
    const x = src.slice(at, at + 16); if (plain(x, 0)) return 0;
    const [d, m] = test(x); if ((d + m) * 2 < K) return 0; if (d * 2 >= K) return 1;
    const [d2, m2] = test(x.slice().reverse()); return (d2 + m2) * 2 >= K ? 2 : d ? 1 : 0;
  }
  return {
    W, n, T, S, E, LT, G, GN, stars, linT, linCell, linS, linN, linMax, linPop, linPeak, linRoot, tick, sow, checksum, assay, plain, ramp,
    get now() { return now; }, get used() { return used; }, get copies() { return cpEv; }, get crystals() { return crEv; }, get nlin() { return nlin; }, get nroot() { return nroot; }, get touched() { return touched; },
    set rad(v) { rad = v; }, set light(v) { lum = v; light(); }
  };
}
if (typeof module !== 'undefined') module.exports = Engine;
