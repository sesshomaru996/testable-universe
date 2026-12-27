/* ---------- MÔ HÌNH ----------
   Trạng thái của vũ trụ này là danh sách liên kết: [đầu này, đầu kia, độ dài, tốc độ đổi độ dài].
   Không có tọa độ nào trong luật. Vị trí trên hình được suy ra từ độ dài các liên kết, chỉ để vẽ. */
const H0 = .0689, NOW = 13.8, OM = .315, OR = 9.1e-5, OL = .685;   // 1/tỷ năm, tỷ năm, tỉ phần đo được (Planck 2018)
const SIDE = 26, NODES = SIDE * SIDE, REACH = 890;                 // tầm tín hiệu c/H0 tính bằng khoảng cách hai nút (5 Mpc)
const LUMP = .06, NEAR = .35, FAR = .5;                                 // độ lệch ban đầu; phần quãng đường hai đầu đã chạy khi nhập
const CELL = 5e12, HAWK = 67.32;                                   // khối lượng một nút (Mặt Trời); log10 số năm để lỗ đen 1 Mặt Trời bay hơi
const STARS = [{ m: 15, f: .16 }, { m: 2, f: .2 }, { m: 1, f: .2 }, { m: .5, f: .2 }, { m: .12, f: .24 }]
  .map(s => ({ ...s, life: 10 / (s.m >= 1 ? s.m * s.m * Math.sqrt(s.m) : s.m * s.m * s.m) })); // tỷ năm
const BOUND = [ // các mối quan hệ bên trong một đảo: chu kỳ quay (năm) quyết định độ bền, cùng một công thức với liên kết lớn
  ['cụm thiên hà', 4e9], ['thiên hà', 2.5e8], ['hệ hành tinh', 1], ['hành tinh', 1.6e-4], ['nguyên tử', 1.1e-26]];

function hashText(t) { let h = 2166136261; for (const c of String(t)) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; }
function seeded(a) { return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
/* ngẫu nhiên thật: xin nhiễu của máy, ghi lại vào băng để khi bạn can thiệp giữa chừng thì phần trước đó vẫn y nguyên */
function noise(tape) { const b = new Uint32Array(1); let i = 0; return () => { if (i === tape.length) { crypto.getRandomValues(b); tape.push(b[0]); } return tape[i++] / 4294967296; }; }
const wrap = v => v < 0 ? v + 1 : v >= 1 ? v - 1 : v, near = d => d > .5 ? d - 1 : d < -.5 ? d + 1 : d;

/* Không gian nở ra sao: tích phân phương trình Friedmann với luật đang chọn.
   Không có tham số "kết thúc": quay đầu, xé toạc hay nở mãi là do tích phân ra thế. */
class Space {
  constructor({ level, change, surplus }) {
    this.k = OL * level; this.x = change / 100; this.m = OM * surplus;
    if (!this.canExpand(1e-5)) throw new RangeError('No expanding solution from a=1e-5 to today');
    const T = [0], A = [Math.log(1e-5)], dn = .01; let t = 0, n = A[0], top = null, h = Math.sqrt(this.h2(Math.exp(n)));
    t = 1 / (2 * h * H0); T[0] = t;
    while (n < 300) {
      let d = dn, q = this.h2(Math.exp(n + d));
      if (q <= 0) { // H² chạm 0: không gian ngừng nở
        let lo = 0, hi = d; for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; this.h2(Math.exp(n + mid)) > 0 ? lo = mid : hi = mid; }
        const w = lo, e = 1e-6 * w; // H² ~ tuyến tính gần đỉnh: tích phân được chính xác
        const s = Math.max(1e-12, (this.h2(Math.exp(n + w * .5)))/(w * .5)); t += 2 * Math.sqrt(w / s) / H0; top = n + w; T.push(t); A.push(top); break;
      }
      const mid = Math.sqrt(this.h2(Math.exp(n + d / 2))), end = Math.sqrt(q);
      t += d / 6 * (1 / h + 4 / mid + 1 / end) / H0; n += d; h = end; T.push(Math.fround(t)); A.push(n);
      if (this.k <= 0 && t > 1e5) break;
      if (this.k > 0 && this.x === 0 && n > 60) break;
    }
    this.T = T; this.A = A; this.last = t;
    if (top !== null) { this.fate = 'crunch'; this.turn = t; this.end = 2 * t; this.top = Math.exp(top); }
    else { this.fate = this.k > 0 ? 'cold' : 'open'; this.end = Infinity; }
  }
  g(a) { return 1 + this.x * Math.log2(a); }
  canExpand(start) {
    // H? is convex in ln(a). Check its minimum, even between integration steps.
    if (!(this.h2(start) > 0 && this.h2(1) > 0)) return false;
    const slope = this.k * this.x / Math.LN2;
    if (slope <= 3 * this.m + 4 * OR) return true;
    let lo = start, hi = 1;
    for (let i = 0; i < 60; i++) {
      const a = (lo + hi) / 2;
      if (slope < 3 * this.m / a**3 + 4 * OR / a**4) lo = a;
      else hi = a;
    }
    return this.h2(hi) > 0;
  }
  h2(a) { return OR / (a * a * a * a) + this.m / (a * a * a) + this.k * this.g(a); }
  /* sức đẩy (hay kéo) mà mọi liên kết cùng chịu, đã nhân H0² */
  push(a) { const g = this.g(a), s = this.x / Math.LN2; return H0 * H0 * (this.k * (g + s / 2) - OR / (a * a * a * a)); }
  lna(t) {
    if (this.turn && t > this.turn) t = Math.max(this.T[0], this.end - t);
    const { T, A } = this, z = T.length - 1;
    if (t <= T[0]) return A[0] + Math.log(t / T[0]) / 2;
    if (t >= T[z] && this.fate === 'cold') {
      // Beyond the table matter and radiation are negligible: integrate H? linear in ln(a).
      const dt = H0 * Math.sqrt(this.k) * (t - T[z]);
      return A[z] + dt * (Math.sqrt(1 + this.x * A[z] / Math.LN2) + dt * this.x / (4 * Math.LN2));
    }
    if (t >= T[z]) return this.fate === 'open' ? A[z] + Math.log(t / T[z]) * (this.m ? 2 / 3 : .5) : A[z];
    let lo = 0, hi = z; while (hi - lo > 1) { const m = lo + hi >> 1; T[m] <= t ? lo = m : hi = m; }
    return A[lo] + (A[hi] - A[lo]) * (t - T[lo]) / (T[hi] - T[lo]);
  }
  H(t) { return H0 * Math.sqrt(Math.max(0, this.h2(Math.exp(this.lna(t))))) * (this.turn && t > this.turn ? -1 : 1); }
}
if (typeof module !== 'undefined') module.exports = { Space, STARS, BOUND, seeded, hashText, H0, NOW };
