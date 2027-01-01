export default {
  title: { en: 'Do two catalogues lean the same way?', vi: 'Hai danh sách có lệch cùng một phía không?' },
  intro: {
    en: 'Each disc is a made-up sky seen by one catalogue, and each dot is a galaxy. Make the sky more lopsided, then give the second catalogue an axis of its own. When can you see the arrow’s direction just by looking at the dots?',
    vi: 'Mỗi đĩa tròn là bầu trời tưởng tượng trong một danh sách, mỗi chấm là một thiên hà. Hãy tăng độ lệch, rồi cho danh sách thứ hai một trục riêng. Lệch tới mức nào thì bạn nhìn chấm là đoán được hướng mũi tên?',
  },
  real: {
    en: ['If one axis lies behind both catalogues, their arrows must agree apart from chance. With a small excess, chance alone turns the arrows noticeably.'],
    vi: ['Nếu một trục đứng sau cả hai danh sách, hai mũi tên phải khớp nhau, trừ phần sai khác do may rủi. Khi độ lệch nhỏ, chỉ riêng may rủi cũng làm mũi tên xoay đi thấy rõ.'],
  },
  toy: {
    en: ['The galaxies are random dots on a flat disc, and the lopsidedness is far greater than in real catalogues. The arrows are not the measured ones, and our own motion is left out.'],
    vi: ['Các thiên hà là những chấm ngẫu nhiên trên đĩa phẳng, và độ lệch lớn hơn nhiều so với danh sách thật. Các mũi tên không phải số đo thật, và hình bỏ qua chuyển động của chính ta.'],
  },
  controls: [
    { id: 'lean', type: 'range', min: 0, max: 80, step: 5, value: 50, label: { en: 'Lopsidedness (%)', vi: 'Độ lệch (%)' } },
    { id: 'shared', type: 'checkbox', value: true, label: { en: 'One shared axis', vi: 'Chung một trục' } },
  ],
  seconds: 6,
  loop: true,
  sky(seed, count, lean, axis) {
    const random = () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296;
    const dots = [];
    while (dots.length < count) {
      const a = 2 * Math.PI * random(), r = Math.sqrt(random());
      // Keep a dot more often when it lies towards the axis.
      if (random() * (1 + lean) < 1 + lean * Math.cos(a - axis)) dots.push({ x: r * Math.cos(a), y: r * Math.sin(a), a });
    }
    const x = dots.reduce((s, d) => s + Math.cos(d.a), 0), y = dots.reduce((s, d) => s + Math.sin(d.a), 0);
    return { dots, found: Math.atan2(y, x), length: 2 * Math.hypot(x, y) / count };
  },
  init({ lean, shared }) {
    const first = this.sky(7, 260, lean / 100, -0.6), second = this.sky(21, 260, lean / 100, shared ? -0.6 : 1.6);
    const turn = Math.abs(Math.atan2(Math.sin(first.found - second.found), Math.cos(first.found - second.found)));
    return { skies: [first, second], gap: Math.round(turn * 180 / Math.PI) };
  },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', colors = ['#85e4d4', '#bdacff'], gold = '#ffce87', ink = '#e1e6f1';
    const grown = Math.min(1, t / 3);
    ctx.fillStyle = '#0b131e'; ctx.fillRect(0, 0, 360, 280);
    ctx.textAlign = 'center'; ctx.font = '15px system-ui';
    m.skies.forEach((s, i) => {
      const cx = 92 + 176 * i, cy = 128, R = 78;
      ctx.fillStyle = colors[i]; ctx.fillText((vi ? 'Danh sách ' : 'Catalogue ') + (i + 1), cx, 30);
      ctx.fillStyle = '#16263a'; ctx.beginPath(); ctx.arc(cx, cy, R + 5, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = colors[i];
      for (const d of s.dots.slice(0, Math.ceil(grown * s.dots.length))) {
        ctx.beginPath(); ctx.arc(cx + R * d.x, cy + R * d.y, 1.7, 0, 2 * Math.PI); ctx.fill();
      }
      if (t < 3.3) return;
      const L = 20 + 50 * Math.min(1, s.length), c = Math.cos(s.found), n = Math.sin(s.found);
      const tip = [cx + L * c, cy + L * n];
      ctx.strokeStyle = gold; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(...tip); ctx.stroke();
      for (const side of [-7, 7]) {
        ctx.beginPath(); ctx.moveTo(...tip); ctx.lineTo(cx + (L - 11) * c - side * n, cy + (L - 11) * n + side * c); ctx.stroke();
      }
    });
    ctx.fillStyle = ink; ctx.font = '17px system-ui';
    ctx.fillText(t < 3.3 ? (vi ? 'Đang đếm thiên hà…' : 'Counting galaxies…') : (vi ? 'Góc giữa hai mũi tên: ' : 'Angle between arrows: ') + m.gap + '°', 180, 252);
    return vi ? `Hai mũi tên trong bầu trời tưởng tượng lệch nhau ${m.gap} độ.` : `The arrows in these made-up skies are ${m.gap} degrees apart.`;
  },
  check() {
    const off = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
    for (const axis of [-2, 0, 1.3]) {
      const s = this.sky(5, 20000, 0.5, axis);
      if (off(s.found, axis) > 0.06 || Math.abs(s.length - 0.5) > 0.04) throw Error('A large sky must give back the axis and lopsidedness put in');
    }
  },
};
