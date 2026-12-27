/* ---------- GIAO DIỆN ---------- */
const $ = id => document.getElementById(id), all = q => [...document.querySelectorAll(q)];
const nf = (v, d = 0) => new Intl.NumberFormat('vi-VN', { maximumFractionDigits: d }).format(v), sup = n => `10<sup>${String(Math.round(n)).replace('-', '−')}</sup>`;
const BASE = { seed: '2026', truly: false, ties: 6, same: true, local: true, decay: true, level: 1, change: 0, surplus: 1, bounce: false }, SURPLUS = [0, .25, .5, 1, 2, 3];
const PRESET = [
  { key: 'even', name: 'Không đổi', set: { level: 1, change: 0, bounce: false }, title: 'Sức đẩy không đổi' },
  { key: 'weak', name: 'Yếu dần', set: { level: 1, change: -50, bounce: false }, title: 'Sức đẩy yếu dần' },
  { key: 'strong', name: 'Mạnh dần', set: { level: 1, change: 50, bounce: false }, title: 'Sức đẩy mạnh dần' },
  { key: 'none', name: 'Không có', set: { level: 0, change: 0, bounce: false }, title: 'Không có sức đẩy' },
  { key: 'again', name: 'Yếu dần rồi nảy lại', set: { level: 1, change: -50, bounce: true } }];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

function years(y) { // số năm thành chữ
  if (y >= 9.99e14) return sup(L10(y)) + ' năm';
  if (y >= 1) { const [d, w] = y >= 1e12 ? [1e12, 'nghìn tỷ năm'] : y >= 1e9 ? [1e9, 'tỷ năm'] : y >= 1e6 ? [1e6, 'triệu năm'] : y >= 1e3 ? [1e3, 'nghìn năm'] : [1, 'năm']; const v = y / d; return nf(v, v < 20 ? 1 : 0) + ' ' + w; }
  const s = y * 3.156e7; for (const [d, w] of [[2.63e6, 'tháng'], [86400, 'ngày'], [3600, 'giờ'], [60, 'phút'], [1, 'giây']]) if (s >= d) return nf(s / d, s / d < 3 ? 1 : 0) + ' ' + w;
  return sup(L10(s)) + ' giây';
}
const size = l => { const n = l / Math.LN10; return n > 5.5 ? n > 9999 ? `×10^${sup(L10(n))}` : '×' + sup(n) : n < -2 ? '1/' + nf(10 ** -n) : '×' + nf(10 ** n, n < 1 ? 2 : 0); };
const kelvin = l => 2.725 * Math.exp(-l);
const heat = l => { const k = kelvin(l), c = k - 273.15; return k < .5 ? (l > 700 ? 'gần 0 K' : k < .001 ? 'gần 0 K' : nf(k, 3) + ' K') : nf(c) .replace('-', '−') + ' °C'; };

/* màu nền trời theo nhiệt độ của ánh sáng cũ */
const HEAT = [[60, 26, 6, 11], [400, 42, 11, 20], [700, 84, 17, 20], [1000, 146, 34, 22], [1500, 217, 78, 34], [2200, 250, 150, 74], [3000, 255, 206, 150]];
function tone(k) { if (k <= HEAT[0][0]) return HEAT[0].slice(1); for (let i = 1; i < HEAT.length; i++) if (k < HEAT[i][0]) { const a = HEAT[i - 1], b = HEAT[i], u = (L10(k) - L10(a[0])) / (L10(b[0]) - L10(a[0])); return [1, 2, 3].map(j => Math.round(a[j] + (b[j] - a[j]) * u)); } return HEAT[HEAT.length - 1].slice(1); }
const STAR = ['#9fd0ff', '#f4f8ff', '#ffe9b8', '#ffb57c', '#ff7355'], DUST = '#a27f80', ICE = '#a8e6f7';

/* khung hình ứng với một bậc thời gian */
Universe.prototype.frameAt = function (L) { let f = 0; for (const e of this.eras) { if (e.K && L <= e.to) for (let i = 1; i < e.K.length; i++) { const [p, q] = [e.K[i - 1], e.K[i]]; if (L <= q[1]) return f + (p[0] + (q[0] - p[0]) * (L - p[1]) / (q[1] - p[1])) * e.n; } f += e.n; } return 1e9; };
Universe.prototype.group = function (i, m) { this.pack = this.pack || new Map(); let g = this.pack.get(i); if (!g || g.m !== m || g.life !== this.life) { const k = this.net.m[i]; this.net.m[i] = m; g = { m, life: this.life, s: this.stars(i), gone: this.life && this.life.gone[i] || this.gone(i), tilt: (i * 2.399) % 3.14, spin: i & 1 ? 1 : -1 }; this.net.m[i] = k; for (const p of g.s) { p.fo = this.frameAt(p.out); p.fr = this.rules.decay ? this.frameAt(p.rot) : 1e9; p.fh = this.frameAt(p.hole); } g.fg = this.frameAt(g.gone); this.pack.set(i, g); } return g; };
Universe.prototype.since = function (level, f) { const F = this.frames; this.tear = this.tear || []; if (this.tear[level] === undefined) { const k = F.findIndex(q => q.torn >= level); if (k < 0) return -1; this.tear[level] = k; } return f - this.tear[level]; };

const seals = {}, web = { c: document.createElement('canvas'), key: '' }; web.g = web.c.getContext('2d');
function glow(r) { const n = Math.max(4, Math.round(r / 3) * 6), k = 'g' + n; if (!seals[k]) { const c = document.createElement('canvas'), g = c.getContext('2d'), f = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); c.width = c.height = n; f.addColorStop(0, 'rgb(255 176 150/.5)'); f.addColorStop(.45, 'rgb(255 150 126/.17)'); f.addColorStop(1, 'rgb(255 130 110/0)'); g.fillStyle = f; g.fillRect(0, 0, n, n); seals[k] = c; } return seals[k]; }
function paint(g, W, U, f, now) {
  const F = U.frames[Math.floor(f)], Q = F.shot >= 0 ? U.shots[F.shot] : null; if (!Q) return;
  const T = kelvin(F.lna), bg = tone(T), hot = T > 1250, L = L10(F.y), css = W / 390, wrapd = (x, y, r, fn) => { for (let a = x < r ? 1 : 0, A = x > W - r ? -1 : 0, i = A; i <= a; i++) for (let b = y < r ? 1 : 0, B = y > W - r ? -1 : 0, j = B; j <= b; j++) fn(x + i * W, y + j * W); };
  const { p, e, ids } = Q, key = U.id + ':' + F.shot + ':' + W + ':' + bg; // nền và liên kết chỉ vẽ lại khi sang khung hình mới
  if (web.key !== key) {
    const g = web.g, lines = [[], [], [], []]; if (web.c.width !== W) web.c.width = web.c.height = W; web.key = key;
    g.globalAlpha = 1; g.fillStyle = `rgb(${bg})`; g.fillRect(0, 0, W, W);
    for (let k = 0; k < e.length; k += 3) { const q = e[k + 2]; lines[q < 930 ? 0 : q < 1080 ? 1 : q < 1500 ? 2 : 3].push(e[k], e[k + 1]); }
    g.strokeStyle = hot ? '#5a1408' : '#ffc9bd'; g.lineCap = 'butt';
    lines.forEach((A, b) => {
      g.globalAlpha = [.13, .27, .5, .85][b]; g.lineWidth = css * [.7, .8, 1.1, 1.7][b]; g.beginPath();
      for (let k = 0; k < A.length; k += 2) { const a = A[k] * 3, c = A[k + 1] * 3, x = p[a], y = p[a + 1], dx = near(p[c] - x), dy = near(p[c + 1] - y); g.moveTo(x * W, y * W); g.lineTo((x + dx) * W, (y + dy) * W); const X = p[c], Y = p[c + 1]; if (Math.abs(x + dx - X) > .5 || Math.abs(y + dy - Y) > .5) { g.moveTo(X * W, Y * W); g.lineTo((X - dx) * W, (Y - dy) * W); } }
      g.stroke();
    });
  }
  g.globalAlpha = 1; g.drawImage(web.c, 0, 0);
  if (!U.lit) { g.globalAlpha = .5; g.fillStyle = hot ? '#5a1408' : '#ffc9bd'; for (let k = 0; k < p.length; k += 3) g.fillRect(p[k] * W - css, p[k + 1] * W - css, 2 * css, 2 * css); return; }
  const rip = U.fate === 'rip', t1 = rip ? U.since(1, f) : -1, t2 = rip ? U.since(2, f) : -1, t5 = rip ? U.since(5, f) : -1, crash = U.fate === 'crunch' && F.left < U.end * GY / 2 ? clamp((-1.4 - F.lna / Math.LN10) / 1.2) : 0;
  const dots = [[], [], [], [], [], []], holes = [];
  ids.forEach((i, k) => {
    const m = p[k * 3 + 2], x = p[k * 3] * W, y = p[k * 3 + 1] * W, awake = U.wake[i] < F.y / GY;
    if (!awake) { dots[5].push(x, y, (hot ? 1.5 : 1.1) * css * Math.min(3, Math.sqrt(m)), .9); return; }
    const G = U.group(i, m), R = W * (.0045 + .0068 * Math.sqrt(m)) * (t1 > 0 ? 1 + Math.min(.6, t1 * .03) : 1), c = Math.cos(G.tilt), s = Math.sin(G.tilt), turn = U.fate === 'cold' || U.fate === 'open' ? L < 19.5 ? now * .16 : 0 : now * .16;
    if (m > 1.5 && !hot && L < 13.6 && t2 < 0) { g.globalAlpha = Math.min(1, .3 + .4 * F.lit[1] + .35 * F.lit[2]); const h = glow(R * 2.1); wrapd(x, y, R * 2.1, (X, Y) => g.drawImage(h, X - h.width / 2, Y - h.width / 2)); }
    for (const q of G.s) {
      if (f > q.fr + 5) continue;
      let r = R * q.rad, a = q.ang + turn * G.spin / (.35 + q.rad), out = 0, op = 1;
      if (f > q.fo) { out = Math.min(1, (f - q.fo) / 26); r += out * W * (.018 + .05 * q.u); op = 1 - out * .45; }
      if (t2 > 0) { r += t2 * t2 * W * .00006 * (.4 + q.u) + t2 * W * .0006; op = 1; }
      if (t5 > 0) op *= Math.max(0, 1 - t5 / 9 - q.u * .2);
      if (op <= 0) continue;
      const u = Math.cos(a) * r, v = Math.sin(a) * r * .72, X = x + u * c - v * s, Y = y + u * s + v * c, on = q.u < F.lit[q.c];
      if (f > q.fr) { dots[1].push(X, Y, css * 1.5, 1 - (f - q.fr) / 5); continue; }
      if (on) dots[q.c].push(X, Y, css * [1.7, 1.45, 1.25, 1.15, 1.1][q.c], op);
      else if (F.y / GY > STARS[q.c].life * .4 + .3) dots[5].push(X, Y, css * .85, op * .75);
    }
    if (G.s.length > 9 && Math.abs(f - G.s[0].fh - 6) < 6) holes.push([x + R * 1.6 * c, y + R * 1.6 * s, 2 * css, (f - G.s[0].fh) / 12]);
    const big = R * .3 + W * .003, show = crash ? 1 : clamp((L - 13.4) / 1.5);
    if (show && t5 < 0) { if (f < G.fg) holes.push([x, y, big * (1 + crash * 1.4), -1, show]); else if (f < G.fg + 26) holes.push([x, y, big, (f - G.fg) / 26]); }
  });
  dots.forEach((A, c) => { // mỗi chấm là hai hình chữ nhật chồng thành chữ thập: tròn vừa đủ mà nhẹ máy
    g.fillStyle = c < 5 ? STAR[c] : hot ? '#5a1408' : DUST; let last = -1;
    for (let k = 0; k < A.length; k += 4) { const r = A[k + 2], o = Math.round(A[k + 3] * 8) / 8; if (o !== last) g.globalAlpha = last = o; let X = A[k], Y = A[k + 1]; X = X < 0 ? X + W : X >= W ? X - W : X; Y = Y < 0 ? Y + W : Y >= W ? Y - W : Y; const q = r * .55; if (r > .8) { g.fillRect(X - r, Y - q, 2 * r, 2 * q); g.fillRect(X - q, Y - r, 2 * q, 2 * r); } else g.fillRect(X - r, Y - r, 2 * r, 2 * r); }
  });
  for (const [x, y, r, u, show] of holes) wrapd(x, y, r * 6, (X, Y) => {
    if (u < 0) { g.globalAlpha = show; g.fillStyle = '#000'; g.beginPath(); g.arc(X, Y, r, 0, 7); g.fill(); g.strokeStyle = hot ? '#5a1408' : ICE; g.lineWidth = Math.min(3 * css, Math.max(css, r * .16)); g.stroke(); return; }
    g.globalAlpha = 1 - u; g.fillStyle = '#fff'; g.beginPath(); g.arc(X, Y, r * Math.max(.1, 1.2 - u * 1.4), 0, 7); g.fill(); g.strokeStyle = ICE; g.lineWidth = 1.6 * css; g.beginPath(); g.arc(X, Y, r + u * W * .05, 0, 7); g.stroke();
  });
  for (const d of U.drops) { const u = (f - d.f) / 34; if (u < 0 || u > 1) continue; const k = ids.indexOf(d.i); const x = (k < 0 ? d.x : p[k * 3]) * W, y = (k < 0 ? d.y : p[k * 3 + 1]) * W; for (let j = 0; j < 26; j++) { const a = j * 2.4, r = W * .05 * Math.sqrt(j / 26); g.globalAlpha = 1 - u; g.fillStyle = STAR[j % 5]; g.fillRect(x + Math.cos(a) * r - 1.4 * css, y + Math.sin(a) * r - 1.4 * css, 2.8 * css, 2.8 * css); } g.globalAlpha = 1 - u; g.strokeStyle = '#fff'; g.lineWidth = 2 * css; g.beginPath(); g.arc(x, y, W * (.02 + .08 * u), 0, 7); g.stroke(); }
  g.globalAlpha = 1;
}

/* ---------- lời kể ---------- */
const D = 'đo được', G2 = 'suy luận', S3 = 'suy đoán';
function tell(U, f) {
  const F = U.frames[Math.floor(f)], { y, left } = F, L = L10(y), k = F.era.key, r = U.rules, end = f >= U.total - 1;
  const d = U.drops.find(d => f >= d.f && f < d.f + 45); if (d) return !F.ties && y > 1e14 ? ['Sao mới bừng lên trong đảo bạn chạm, rồi tắt ngay.', 'Cả đời một ngôi sao giờ ngắn hơn một nét trên trục thời gian. Không đưa thêm gì vào thì mọi thứ lại yên.', S3] : ['Bạn vừa thả thêm vật chất vào một đảo.', 'Nó hút mạnh hơn, nên từ đây lịch sử quanh nó khác đi. Kéo về trước và bỏ can thiệp bằng nút “Từ đầu”.', S3];
  if (k === 'hot') return ['Khắp nơi nóng và gần như đều nhau. Mỗi nút chỉ biết hàng xóm của nó.', 'Từ khoảng 380 nghìn năm sau Big Bang, ánh sáng bắt đầu đi tự do.', D];
  if (!U.lit) return F.ties ? ['Không có phần dư nên không có vật chất, chỉ còn ánh sáng loãng dần.', 'Không có gì để hút nhau, nên mạng chỉ giãn ra.', G2] : U.fate === 'crunch' ? ['Không gian co lại mà chẳng có gì bên trong.', '', S3] : ['Liên kết cuối cùng đã đứt. Một vũ trụ trống, và nó sẽ trống mãi.', 'Thử tăng phần vật chất dư ở luật số 6.', G2];
  if (Math.abs(f - U.now) < 9) return ['Bạn đang ở đây: 13,8 tỷ năm.', 'Tới lúc này, đổi sức đẩy gần như chưa tạo ra khác biệt. Từ đây trở đi thì có.', D];
  if (k === 'form') return y < 1.2e9 ? ['Chỗ nào liên kết hơi ngắn thì hút mạnh hơn một chút. Những ngôi sao đầu tiên sáng lên ở đó.', 'Ngoài đời, sao đầu tiên có lẽ sáng từ khoảng 100 triệu năm.', G2] : ['Các nút gần nhau nhập lại thành đảo thiên hà. Chỗ thưa thì rỗng dần.', r.same ? 'Lệch ban đầu rất nhỏ, luật chỉ khuếch đại nó lên.' : 'Nửa bên phải hút mạnh gấp đôi nên dồn cục nhanh hơn hẳn.', D];
  if (k === 'stars') {
    if (y < 2e10) return ['Khoảng 5 tỷ năm nữa, Mặt Trời phình to rồi tắt.', 'Trái Đất có lẽ cạn nước sớm hơn nhiều, sau chừng 1 tỷ năm.', G2];
    if (U.fate === 'open' && y < 1e13) return ['Không có gì đẩy ra, nên không gian nở chậm dần và các đảo vẫn tiếp tục nhập lại.', 'Liên kết không bao giờ đứt: tín hiệu luôn đuổi kịp.', G2];
    if (y < 1e13 && F.ties && r.local) return y < 1.15e11 ? ['Không gian nở ngày càng nhanh. Các đảo rời xa nhau.', 'Trong một đảo thì lực hút vẫn thắng, nên đảo không bị kéo giãn.', D] : ['Liên kết giữa các đảo đang đứt: tín hiệu không còn đuổi kịp.', 'Từ nay mỗi đảo một mình, và người ở trong không thấy đảo nào khác nữa.', G2];
    if (y < 1e13) return [r.local ? 'Mỗi đảo giờ là cả một vũ trụ riêng. Sao mới sinh ra ít dần.' : 'Không có tốc độ tối đa, nên liên kết chỉ dài ra chứ không đứt.', 'Sao lớn đã tắt từ lâu, chỉ còn sao lùn đỏ cháy dè.', G2];
    return ['Khí đã cạn. Những ngôi sao cuối cùng tắt.', 'Ngoài đời, việc này xảy ra quanh ' + sup(13) + ' đến ' + sup(14) + ' năm.', G2];
  }
  if (k === 'dead') {
    if (L < 18.2) return ['Không còn ngôi sao nào sáng. Trong mỗi đảo chỉ còn xác sao và lỗ đen.', 'Từ đây mỗi khi số mũ tăng thêm 1, thời gian lại dài gấp 10.', G2];
    if (L < 21) return ['Xác sao lướt qua nhau và văng khỏi đảo. Một phần nhỏ rơi vào lỗ đen ở giữa.', 'Lỗ đen lớn lên, và entropy nhảy vọt theo.', G2];
    if (L < 35.8) return ['Rất lâu không có gì. Xác sao nguội trôi rải rác, mỗi cái một mình.', '', G2];
    return r.decay ? ['Vật chất tự rã. Xác sao tan dần thành ánh sáng yếu.', 'Chỉ đúng nếu proton có tuổi thọ. Thử tắt luật số 4.', S3] : ['Vật chất bền mãi, nên xác sao vẫn còn đó, lạnh và tối.', 'Chưa ai biết proton có rã hay không.', S3];
  }
  if (k === 'holes') {
    if (L < 69) return ['Lỗ đen là thứ to lớn cuối cùng. Chúng rò năng lượng ra cực kỳ chậm.', 'Hawking tính ra điều này năm 1974, chưa ai nhìn thấy.', G2];
    if (L < 72.5) return ['Các lỗ đen nhỏ, cỡ một ngôi sao, bay hơi hết.', 'Nặng gấp 10 thì sống lâu gấp 1.000 lần.', G2];
    if (L < 94.6) return ['Chỉ còn lỗ đen khổng lồ ở giữa mỗi đảo.', 'Nặng gấp 10 thì sống lâu gấp 1.000 lần, nên đảo nhỏ sẽ tắt trước.', G2];
    return F.holes || L < (U.life.last || 0) ? ['Từng đảo lóe lên lần cuối khi lỗ đen của nó bay hơi hết.', '', G2] : ['Lỗ đen cuối cùng đã bay hơi.', '', G2];
  }
  if (k === 'dark' && L < U.life.last) return ['Những lỗ đen nặng nhất vẫn chưa bay hơi xong.', 'Vật chất càng nhiều thì cái kết càng lâu tới.', G2];
  if (k === 'dark') return ['Không còn gì xảy ra. Luật vẫn chạy, nhưng chẳng còn gì để chúng tác động.', end ? 'Mô hình dừng ở đây vì bước sau giống hệt bước trước. Kéo xuống phần “Chạy mãi thì sao?” để xem tiếp.' : r.decay ? 'Chỉ còn ánh sáng loãng tới mức gần như không có.' : 'Chỉ còn ánh sáng rất loãng và những xác sao nguội.', G2];
  if (k === 'slow') return ['Sức đẩy không thắng nổi nữa. Không gian vẫn nở, nhưng chậm lại.', 'Sẽ có một lúc nó đứng yên, rồi quay đầu.', S3];
  if (k === 'back') return ['Không gian quay đầu. Mọi liên kết ngắn lại, các đảo lao vào nhau.', 'Ánh sáng cũ bị nén nên nền trời ấm lên trở lại.', S3];
  if (k === 'crash') return end ? r.bounce ? ['Mật độ chạm mức tối đa. Không gian bật ra.', 'Vũ trụ thứ ' + (U.cycle + 1) + ' bắt đầu.', S3] : ['Sập. Tất cả ở cùng một chỗ, nóng như lúc đầu.', 'Mô hình dừng ở đây. Luật số 7 cho nó nảy lại.', S3] : kelvin(F.lna) < 320 ? ['Các đảo nhập làm một. Nền trời ấm dần lên.', 'Càng gần lúc sập, mọi thứ càng nhanh.', S3] : ['Nền trời nóng rực như thuở đầu, và lỗ đen nuốt gần hết.', 'Entropy vọt lên: một lỗ đen chứa tất cả là trạng thái rối nhất có thể.', S3];
  if (k === 'fast') return ['Sức đẩy mạnh lên sau mỗi lần không gian nở. Các đảo rời nhau ngày càng nhanh.', F.ties ? '' : 'Mọi liên kết giữa các đảo đã đứt.', S3];
  if (end) return ['Hết. Thời gian của vũ trụ này dừng ở đây.', 'Không phải vì đứng yên, mà vì độ giãn đã thành vô hạn.', S3];
  return [['Sức đẩy bắt đầu thắng cả lực hút bên trong các đảo.', ''], ['Các cụm thiên hà bị kéo rời.', ''], ['Thiên hà tan ra, sao bay đi khắp phía.', ''], ['Hành tinh rời khỏi ngôi sao của mình.', ''], ['Sao và hành tinh vỡ ra.', ''], ['Tới lượt nguyên tử bị xé.', '']][F.torn].map((t, i) => t || 'Cùng một công thức với liên kết giữa các đảo, chỉ khác là mối này chặt hơn nên đứt sau.').concat(S3);
}

/* ---------- trạng thái ---------- */
let U, rules = { ...BASE }, draft = { ...BASE }, pos = 0, playing = true, fast = false, hold = 0, prevT = 0, spin = 0, door = false, W = 0, sayKey = '', chartN = -1, want = null, slow = 0, fine = 2, drops = [], old = null;
const sky = $('sky'), ctx = sky.getContext('2d'), chart = $('chart'), WIDE = { hot: 1.15, form: 2.5, stars: 2, dead: 2, holes: 2, dark: 1.3, slow: 1.7, back: 1.9, crash: 1.9, fast: 2.2, rip: 3.2 };
const nowFrame = u => u.eras[0].n + u.eras[1].n - 1;
function start(cycle = 1, at = 0, tape) {
  U = new Universe(rules, { cycle, drops, tape }); U.now = nowFrame(U); let s = 0, f = 0; const sum = U.eras.reduce((a, e) => a + WIDE[e.key], 0);
  U.map = U.eras.map(e => { const o = { f, n: e.n, x: s / sum, w: WIDE[e.key] / sum }; f += e.n; s += WIDE[e.key]; return o; });
  pos = at; want = at || null; hold = 0; chartN = -1; sayKey = '';
  $('eras').style.gridTemplateColumns = U.eras.map(e => WIDE[e.key] + 'fr').join(' ');
  $('eras').innerHTML = U.eras.map((e, i) => `<button data-f="${U.map[i].f}">${e.name}</button>`).join('');
  all('#preset button').forEach((b, i) => b.setAttribute('aria-pressed', Object.entries(PRESET[i].set).every(([k, v]) => rules[k] === v)));
}
const toX = f => { for (const o of U.map) if (f <= o.f + o.n) return o.x + clamp((f - o.f) / o.n) * o.w; return 1; }, toF = x => { for (const o of U.map) if (x <= o.x + o.w + 1e-9) return Math.min(U.total - 1, o.f + clamp((x - o.x) / o.w) * o.n); return U.total - 1; };

function drawChart() {
  const w = chart.clientWidth, h = 88, d = Math.min(2, devicePixelRatio || 1); if (chart.width !== Math.round(w * d)) { chart.width = Math.round(w * d); chart.height = h * d; }
  const g = chart.getContext('2d'), pad = 10, X = f => pad + toX(f) * (w - 2 * pad), F = U.frames; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
  const bins = new Float32Array(Math.ceil((w - 2 * pad) / 4)); F.forEach((q, f) => { let s = 0; for (const k of KINDS) s += q.hit[k]; bins[Math.min(bins.length - 1, Math.floor(toX(f) * bins.length))] += s; });
  g.fillStyle = 'rgb(224 179 172/.55)'; bins.forEach((v, i) => { if (v) { const t = Math.min(44, 2 + Math.sqrt(v) * 2.6); g.fillRect(pad + i * 4, h - t, 3, t); } });
  const lo = 79, hi = U.fate === 'crunch' ? 109.5 : 103; g.strokeStyle = '#ffe9e0'; g.lineWidth = 2.2; g.lineJoin = 'round'; g.beginPath(); for (let f = 0; f < F.length; f += 3) { const y = h - 10 - (h - 34) * clamp((F[f].S - lo) / (hi - lo)); f ? g.lineTo(X(f), y) : g.moveTo(X(f), y); } g.stroke();
  const n = X(U.now); g.strokeStyle = ICE; g.lineWidth = 1; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(n, 14); g.lineTo(n, h); g.stroke(); g.setLineDash([]);
  g.font = '600 13px Archivo, sans-serif'; g.fillStyle = ICE; g.textAlign = 'center'; g.fillText('hôm nay', n, 11);
  g.fillStyle = '#ffe9e0'; g.textAlign = 'right'; g.fillText('độ rối (entropy)', w - pad, 11);
}
function panel(f) {
  const F = U.frames[Math.floor(f)], Q = U.shots[Math.max(0, F.shot)], cell = (id, h) => { if ($(id).innerHTML !== h) $(id).innerHTML = h; }, soon = F.left !== undefined && F.left < F.y * .12;
  const nth = U.cycle > 1 ? 'vũ trụ thứ ' + U.cycle : '', rest = soon ? `tới lúc ${U.fate === 'rip' ? 'bị xé hết' : 'sập'}, tuổi ${years(F.y)}` : F.left !== undefined && f > U.now + 5 ? 'còn ' + years(F.left) : '';
  cell('clock', (soon ? 'còn ' + years(F.left) : years(F.y)) + (nth || rest ? `<small>${[nth, rest].filter(Boolean).join(', ')}</small>` : ''));
  $('view').classList.toggle('hot', kelvin(F.lna) > 1250);
  cell('n1', nf(!U.lit ? Q.ids.length : F.torn > 1 ? 0 : U.end === Infinity && U.life && F.y > 1e30 ? Q.ids.reduce((s, i) => s + (U.life.gone[i] > L10(F.y)), 0) : Q.ids.length)); cell('n2', nf(Q.e.length / 3)); cell('n3', heat(F.lna)); cell('n4', size(F.lna));
  const [a, b, c] = tell(U, f), key = a + b; if (key !== sayKey) { sayKey = key; $('say').innerHTML = a + `<small>${b ? b + ' ' : ''}Nhãn: <b>${c}</b>.</small>`; }
  const e = U.eras.indexOf(F.era); all('#eras button').forEach((q, i) => i === e ? q.setAttribute('aria-current', 'step') : q.removeAttribute('aria-current'));
  if (document.activeElement !== $('seek') || playing) $('seek').value = Math.round(toX(f) * 1000); $('seek').setAttribute('aria-valuetext', years(F.y).replace(/<sup>(.*?)<\/sup>/g, ' mũ $1'));
  $('play').textContent = pos >= U.total - 1 && !(rules.bounce && U.fate === 'crunch') ? 'Chạy lại' : playing ? 'Dừng' : 'Chạy';
}
/* phần "chạy mãi": đọc số từ chính vũ trụ vừa chạy */
function ending(u) {
  const F = u.frames, Z = F[F.length - 1], last = u.life && u.life.last, r = u.rules, ln = Math.LN2 / H0 / Math.sqrt(Math.max(1e-9, u.space.k));
  if (u.fate === 'cold' || u.fate === 'open') {
    const cut = u.lit ? last : L10(F.reduce((s, q) => q.hit.dut ? q.y : s, 1e9)), quiet = Math.floor(L10(Z.y) - cut);
    return { name: u.fate === 'cold' ? 'Nở mãi, lạnh và vắng' : 'Nở mãi nhưng chậm dần', big: sup(cut) + ' năm', say: u.lit ? 'là lúc chuyện cuối cùng xảy ra trong vũ trụ bạn vừa chạy: lỗ đen nặng nhất bay hơi hết.' : 'là lúc liên kết cuối cùng đứt. Vũ trụ không vật chất này gần như không có chuyện gì để kể.',
      settle: `Sau đó mô hình chạy thêm ${quiet} bậc nữa, tức là dài gấp ${sup(quiet)} lần toàn bộ quãng trước, mà không có chuyện nào. Entropy đứng yên ở khoảng ${sup(Z.S)}. ` + (u.fate === 'cold' ? `Thứ duy nhất còn đổi là khoảng cách, cứ ${nf(ln)} tỷ năm lại gấp đôi.` : 'Không gian vẫn nở, nhưng ngày càng chậm, và các đảo còn liên lạc được thì có thể còn nhập vào nhau thêm.'),
      told: 'Máy không chạy tới vô tận được, và cũng không cần: khi bước sau giống hệt bước trước thì chạy thêm bao lâu cũng vậy. Từ chỗ đó trở đi, trang này kể chứ không còn mô phỏng. Luật không tắt. Chỉ là mọi thứ đã trải đều, không còn chênh lệch nào để luật biến thành chuyện.', row: `Chuyện cuối cùng ở ${sup(cut)} năm.` };
  }
  if (u.fate === 'crunch') return { name: r.bounce ? 'Co sập rồi nảy lại' : 'Co sập', big: years(u.end * GY), say: r.bounce ? 'là một vòng: nở ra, quay đầu, sập, rồi nảy lại.' : 'là toàn bộ thời gian của vũ trụ bạn vừa chạy.',
    settle: `Không gian ngừng nở ở ${years(u.space.turn * GY)}, rộng nhất bằng ${nf(u.space.top, 1)} lần hôm nay, rồi co lại.` + (r.bounce ? ' Vô tận ở đây là lặp lại không dứt, mỗi vòng một hạt giống mới. Mô hình tính từng vòng một, nên không có vòng nào là cuối.' : ' Vô tận không có chỗ trong vũ trụ này: hỏi sau lúc sập có gì thì luật của nó không trả lời được.'),
    told: 'Mô hình dừng khi nền trời nóng lại như lúc bắt đầu, còn khoảng 380 nghìn năm nữa là tới lúc sập. Từ đó trở đi là phỏng đoán, vì ở mật độ quá lớn chưa có lý thuyết nào được kiểm chứng.', row: `Hết ở ${years(u.end * GY)}, quay đầu ở ${years(u.space.turn * GY)}.` };
  return { name: 'Bị xé toạc', big: years(u.end * GY), say: 'là toàn bộ thời gian của vũ trụ bạn vừa chạy.',
    settle: `Độ giãn thành vô hạn trong thời gian hữu hạn. Thiên hà tan khi còn ${years(F.find(q => q.torn >= 2).left)}, hành tinh rời sao khi còn ${years(F.find(q => q.torn >= 3).left)}, nguyên tử vỡ khi còn ${years(F.find(q => q.torn >= 5).left)}.`,
    told: 'Vũ trụ này không có vô tận: tích phân thời gian của nó dừng ở một con số. Mô hình cũng dừng ở đó, không phải vì mọi thứ đã yên mà vì không còn lúc sau.', row: `Hết ở ${years(u.end * GY)}.` };
}
function finale() { const e = ending(U); $('bignum').innerHTML = e.big; $('bigsay').textContent = e.say; $('settle').innerHTML = e.settle; $('told').textContent = e.told; }

/* ---------- so các vũ trụ ---------- */
const mid = u => u.fate === 'crunch' ? u.eras.slice(0, 4).reduce((s, e) => s + e.n, 0) - 45 : u.fate === 'rip' ? u.frames.findIndex(q => q.torn >= 2) + 22 : Math.round(u.frameAt(19.6));
let rows = [];
function thumbs(u, box) { const cs = box.querySelectorAll('canvas'), at = [u.now, mid(u), u.fate === 'rip' ? u.total - 1 : u.total - 1]; cs.forEach((c, i) => { c.width = c.height = 240; paint(c.getContext('2d'), 240, u, Math.min(u.frames.length - 1, at[i]), 3); }); }
function row(u, title, first) {
  const e = ending(u), li = document.createElement('li'), m = u.frames[Math.min(u.frames.length - 1, mid(u))], tx = m.left !== undefined && m.left < m.y * .12 ? 'còn ' + years(m.left) : years(m.y);
  li.innerHTML = `<button><h3></h3><div class="trip"><span><canvas></canvas>hôm nay</span><span><canvas></canvas>${tx}</span><span><canvas></canvas>tận cùng</span></div><span><b>${e.name}.</b> ${e.row}${first ? ` Mã ${u.code}${u.rules.truly ? ', không lặp lại được' : ', chạy lại y như cũ sẽ ra đúng mã này'}.` : ''}</span></button>`;
  li.querySelector('h3').textContent = title; thumbs(u, li); const keep = { ...u.rules }, dp = u.drops;
  li.firstChild.onclick = () => { rules = { ...keep }; drops = dp.slice(); sync(); start(1, 0); playing = true; $('stage').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); };
  if (first) { $('worlds').prepend(li); rows.unshift(li); if (rows.length > 4) rows.pop().remove(); } else $('worlds').append(li);
}
const same = (a, b) => Object.keys(BASE).every(k => a[k] === b[k]), samples = PRESET.slice(0, 4).map(p => ({ title: p.title, rules: { ...BASE, ...p.set } })), seen = new Set(); let bg = null;
function describe(r) { const t = []; const p = PRESET.find(q => Object.entries(q.set).every(([k, v]) => r[k] === v)); t.push(p ? p.name === 'Không có' ? 'Không có sức đẩy' : 'Sức đẩy ' + p.name.toLowerCase() : 'Sức đẩy ' + nf(r.level, 1) + ', ' + (r.change ? (r.change > 0 ? '+' : '−') + Math.abs(r.change) + '%' : 'không đổi')); if (!r.same) t.push('lệch luật'); if (!r.local) t.push('không giới hạn tốc độ'); if (r.ties !== 6) t.push(r.ties + ' hàng xóm'); if (r.surplus !== 1) t.push('vật chất ×' + nf(r.surplus, 2)); if (!r.decay) t.push('vật chất bền'); return t.join(', '); }
function finished() {
  finale(); const id = JSON.stringify([rules, drops]); if (seen.has(id) || samples.some(s => same(s.rules, rules)) && !drops.length) return; seen.add(id);
  row(U, 'Của bạn: ' + describe(rules) + (drops.length ? ', can thiệp ' + drops.length + ' lần' : '') + (rules.truly ? '' : ', hạt giống ' + rules.seed), true);
}

/* ---------- vòng lặp ---------- */
function fit() { const w = sky.clientWidth || 360, n = Math.round(w * Math.min(fine, devicePixelRatio || 1)); if (n !== W) { W = sky.width = sky.height = n; chartN = -1; } }
function tick(t) {
  const dt = Math.min(.12, (t - prevT) / 1000 || 0); prevT = t; slow += ((dt > .034 ? 1 : 0) - slow) * .03; if (slow > .8 && fine > 1) { fine = Math.max(1, fine - .5); slow = 0; } /* máy yếu thì vẽ thưa điểm hơn */ const T0 = performance.now(); fit();
  if (!U.done) { while (performance.now() - T0 < 9 && !U.gen.next().done); if (U.done) finished(); }
  else if (samples.length) { bg = bg || (() => { const u = new Universe(samples[0].rules, { keep: false }); u.now = nowFrame(u); return u; })(); while (performance.now() - T0 < 6 && !bg.done) bg.gen.next(); if (bg.done) { row(bg, samples.shift().title); bg = null; } }
  const ready = U.frames.length - 1;
  if (want !== null) { if (ready >= want) { pos = want; want = null; } else if (old) { requestAnimationFrame(tick); return; } }
  if (playing && want === null && ready >= 0) {
    spin += dt; if (hold > 0) hold -= dt; else {
      const was = pos; pos = Math.min(ready, U.total - 1, pos + dt * 30 * (fast ? 3 : 1));
      if (!fast && was < U.now && pos >= U.now) { pos = U.now; hold = 2.2; }
      if (!fast && U.frames[Math.floor(pos)].torn > U.frames[Math.floor(was)].torn) hold = 1.5;
      if (pos >= U.total - 1 && U.done) { if (rules.bounce && U.fate === 'crunch') { hold = 1.6; if (U.leap) { drops = []; start(U.cycle + 1); } else U.leap = true; } else playing = false; }
    }
  }
  if (ready >= 0) { old = null; paint(ctx, W, U, Math.min(pos, ready), spin); panel(Math.min(pos, ready)); }
  if (chartN !== U.frames.length) { chartN = U.frames.length; drawChart(); }
  requestAnimationFrame(tick);
}
const go = f => { hold = 0; want = clamp(f, 0, U.total - 1); };

/* ---------- nút bấm ---------- */
$('play').onclick = () => { if (pos >= U.total - 1) { if (U.cycle > 1) start(); else go(0); playing = true; } else playing = !playing; hold = 0; };
$('fast').onclick = () => { fast = !fast; $('fast').setAttribute('aria-pressed', fast); };
$('zero').onclick = () => { if (drops.length) { drops = []; start(U.cycle, 0, U.tape); } else go(0); playing = true; }; $('today').onclick = () => { go(U.now); playing = false; }; $('last').onclick = () => { go(U.total - 1); playing = false; };
$('seek').oninput = e => { playing = false; go(toF(e.target.value / 1000)); };
$('eras').onclick = e => { const b = e.target.closest('button'); if (b) go(+b.dataset.f + 1); };
$('preset').innerHTML = PRESET.map(p => `<button>${p.name}</button>`).join('');
all('#preset button').forEach((b, i) => b.onclick = () => { const at = Math.min(pos, U.now - 12); rules = { ...rules, ...PRESET[i].set }; if (U.cycle > 1) drops = []; drops = drops.filter(d => d.f <= at); sync(); start(1, Math.max(0, Math.floor(at)), U.tape); playing = true; });
$('door').onclick = () => { door = !door; $('door').setAttribute('aria-checked', door); $('tb').textContent = door ? 'Chạm vào một đảo trên hình. Thử cả lúc này lẫn lúc mọi thứ đã tối.' : 'Bật rồi chạm vào một đảo để thả thêm vật chất vào đó.'; };
sky.onclick = e => {
  if (!door || !U.lit || !U.frames.length) return; const f = Math.floor(pos), Q = U.shots[U.frames[f].shot], b = sky.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height; if (f >= U.total - 3) return;
  let best = -1, bd = 9; Q.ids.forEach((i, k) => { const dx = near(Q.p[k * 3] - x), dy = near(Q.p[k * 3 + 1] - y), d = (dx * dx + dy * dy) / Math.sqrt(Q.p[k * 3 + 2]); if (d < bd) { bd = d; best = k; } });
  drops = drops.filter(d => d.f <= f).concat({ f: f + 1, i: Q.ids[best], m: 12, x: Q.p[best * 3], y: Q.p[best * 3 + 1] }); old = U; start(U.cycle, f + 1, U.tape); playing = true; $('tb').textContent = 'Đã can thiệp ' + drops.length + ' lần. Muốn có chuyện xảy ra tiếp thì phải đưa thứ gì đó từ ngoài vào.';
};
const mark = (id, v) => all('#' + id + ' button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(+v)));
function form() { // hiện luật đang chọn trong bản nháp
  mark('ties', draft.ties); mark('truly', draft.truly); mark('bounce', draft.bounce); for (const k of ['same', 'local', 'decay']) $(k).setAttribute('aria-checked', draft[k]);
  $('level').value = draft.level; $('change').value = draft.change; $('surplus').value = SURPLUS.indexOf(draft.surplus); if ($('seed').value !== draft.seed) $('seed').value = draft.seed; $('seed').disabled = $('dice').disabled = draft.truly;
  $('olevel').textContent = draft.level === 1 ? 'như ngoài đời' : draft.level === 0 ? 'không có' : draft.level < 0 ? 'kéo vào, ×' + nf(-draft.level, 1) : '×' + nf(draft.level, 1) + ' ngoài đời';
  $('ochange').textContent = !draft.change ? 'không đổi' : draft.change > 0 ? 'mạnh thêm ' + draft.change + '%' : 'yếu đi ' + -draft.change + '%';
  $('osurplus').textContent = draft.surplus === 1 ? 'như ngoài đời' : draft.surplus ? '×' + nf(draft.surplus, 2) + ' ngoài đời' : 'bằng nhau, không dư';
  $('go').hidden = same(draft, rules); curve();
}
function sync() { draft = { ...rules }; form(); }
const edit = o => { draft = { ...draft, ...o }; form(); };
for (const k of ['same', 'local', 'decay']) $(k).onclick = () => edit({ [k]: !draft[k] });
$('ties').onclick = e => { const v = e.target.dataset.v; if (v) edit({ ties: +v }); };
for (const k of ['truly', 'bounce']) $(k).onclick = e => { const v = e.target.dataset.v; if (v) edit({ [k]: v === '1' }); };
$('level').oninput = e => edit({ level: +e.target.value }); $('change').oninput = e => edit({ change: +e.target.value }); $('surplus').oninput = e => edit({ surplus: SURPLUS[+e.target.value] });
$('seed').oninput = e => edit({ seed: e.target.value || '0' }); $('dice').onclick = () => edit({ seed: String(1 + Math.floor(Math.random() * 99999)) });
$('undo').onclick = sync; $('run').onclick = () => { rules = { ...draft }; drops = []; start(); playing = true; form(); $('stage').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); };

/* đường cong cỡ không gian: tính thẳng từ luật đang chọn */
const track = r => { const S = new Space(r), top = S.end === Infinity ? 1e9 : S.end; return { S, top }; }, ghosts = PRESET.slice(0, 4).map(p => track({ ...BASE, ...p.set }));
function curve() {
  const svg = $('curve'), w = svg.clientWidth || 340, h = 190, me = track(draft), far = me.S.end === Infinity ? 110 : clamp(me.S.end * 1.08, 60, 560), X = t => 4 + (w - 8) * t / far, Y = a => h - 22 - (h - 44) * Math.min(1.25, Math.log(1 + a) / Math.log(1 + 12));
  const path = ({ S, top }) => { let d = ''; for (let k = 0; k <= 240; k++) { const t = Math.max(1e-4, Math.min(far, top * .99999) * k / 240), a = Math.exp(Math.min(20, S.fate === 'rip' && t > S.last ? 20 : S.lna(t))); d += (d ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(a).toFixed(1); if (Y(a) < -8) break; } return d; };
  const n = X(NOW), step = far > 300 ? 100 : far > 150 ? 50 : 20; let ticks = ''; for (let t = step; t < far * .84; t += step) if (Math.abs(X(t) - n) > 62) ticks += `<text x="${X(t)}" y="${h - 4}" text-anchor="middle">${t}</text>`;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.innerHTML = `<defs><clipPath id="cut"><rect x="0" y="0" width="${w}" height="${h}"/></clipPath></defs><style>#curve text{font:600 13px Archivo,sans-serif;fill:var(--soft)}</style><path d="M4 ${h - 20}H${w - 4}" stroke="var(--soft)"/><g clip-path="url(#cut)" fill="none" stroke-linejoin="round">${ghosts.map(q => `<path d="${path(q)}" stroke="var(--soft)" stroke-opacity=".38" stroke-width="1.6"/>`).join('')}<path d="${path(me)}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/></g><circle cx="${n}" cy="${Y(Math.exp(me.S.lna(NOW)))}" r="6" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/><text x="${n}" y="${h - 4}" text-anchor="${n < 34 ? 'start' : 'middle'}" ${n < 34 ? `dx="${-n + 4}"` : ''} style="fill:var(--ink)">hôm nay</text>${ticks}<text x="${w - 4}" y="${h - 4}" text-anchor="end">tỷ năm</text><text x="4" y="13">cỡ không gian</text>`;
  const S = me.S; $('fate').innerHTML = S.fate === 'crunch' ? `Luật này làm không gian quay đầu ở ${years(S.turn * GY)} và ${draft.bounce ? 'nảy lại' : 'sập'} ở ${years(S.end * GY)}.` : S.fate === 'rip' ? `Luật này xé mọi thứ ở ${years(S.end * GY)}.` : S.fate === 'cold' ? `Luật này cho không gian nở mãi, cứ ${nf(Math.LN2 / H0 / Math.sqrt(S.k))} tỷ năm lại rộng gấp đôi.` : 'Luật này cho không gian nở mãi, nhưng ngày càng chậm.';
}
let lastW = 0; const ro = new ResizeObserver(() => { const w = $('curve').clientWidth; if (w !== lastW) { lastW = w; curve(); } }); ro.observe($('curve'));

const boot = d => { const s = d && d.rules; if (s) { rules = { ...BASE, ...s }; } sync(); if (d && d.draft) edit(d.draft); start(); if (calm) { playing = false; want = U.now; } requestAnimationFrame(tick); };
window.claude?.hot?.snapshot?.(() => ({ rules, draft }));
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
