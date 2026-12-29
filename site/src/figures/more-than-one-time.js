export default {
  title: { en: 'Can the arrow turn all the way round?', vi: 'Mũi tên có thể quay trọn một vòng không?' },
  intro: {
    en: 'Stay in the same place in space. Follow the arrow along one time axis, then add another. Can you get back to the starting event without ever stopping?',
    vi: 'Bạn cứ đứng yên một chỗ trong không gian. Hãy dõi theo mũi tên trên một trục thời gian rồi thử thêm trục nữa. Liệu bạn có thể trở về đúng sự kiện ban đầu mà không hề dừng lại?' },
  real: {
    en: ['On a flat plane with two time signs, every nonzero tangent to the circle is timelike. On a single flat time axis a future-pointing path keeps going forward.'],
    vi: ['Trên mặt phẳng có hai dấu thời gian, mọi tiếp tuyến của đường tròn đều thuộc kiểu thời gian. Trên một trục thời gian thẳng, nếu luôn đi về tương lai thì ta không thể quay lại.'],
  },
  toy: {
    en: ['We impose no extra constraints on the plane. A theory could forbid this trip. Other geometries can allow loops even with one time.'],
    vi: ['Ta không đặt thêm ràng buộc trên mặt phẳng. Một lý thuyết có thể cấm chuyến đi này. Với hình học khác, ngay cả một chiều thời gian cũng có thể cho phép vòng kín.'],
  },
  controls: [
    { id: 'two', type: 'checkbox', value: true, label: { en: 'Add a second time direction', vi: 'Thêm chiều thời gian thứ hai' } },
  ],
  seconds: 8,
  model({ two }, u = 0) {
    const a = u * 2 * Math.PI;
    return two ? { two, x: Math.sin(a), y: 1 - Math.cos(a), dx: Math.cos(a), dy: Math.sin(a) }
      : { two, x: 2 * u, y: 0, dx: 1, dy: 0 };
  },
  init(params) { return this.model(params); },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', u = t / this.seconds, p = this.model(m, u);
    const X = x => (p.two ? 170 : 57) + 86 * x, Y = y => (p.two ? 222 : 144) - 86 * y;
    ctx.font = '13px system-ui'; ctx.fillStyle = '#cbd1e4';
    ctx.fillRect(18, Y(0), 322, 1);
    ctx.fillText(vi ? 'thời gian 1 →' : 'time 1 →', 250, Y(0) + 45);
    if (p.two) {
      ctx.fillRect(X(0), 30, 1, 210);
      ctx.fillText(vi ? 'thời gian 2 ↑' : 'time 2 ↑', 180, 21);
    }
    ctx.fillStyle = '#f6bf94'; ctx.fillText(vi ? 'điểm đầu' : 'start', X(0) - 24, Y(0) + 44);
    for (const end of [1, u]) {
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const q = this.model(m, end * i / 120);
        ctx.lineTo(X(q.x), Y(q.y));
      }
      ctx.strokeStyle = '#85e4d4'; ctx.lineWidth = 3;
      ctx.globalAlpha = end === 1 && u < 1 ? 0.23 : 1; ctx.stroke();
    }
    ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(X(0), Y(0), 5, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.translate(X(p.x), Y(p.y)); ctx.rotate(Math.atan2(-p.dy, p.dx));
    ctx.fillStyle = '#bdacff'; ctx.fillRect(0, -2, 19, 4);
    ctx.beginPath(); ctx.moveTo(28, 0); ctx.lineTo(17, -7); ctx.lineTo(17, 7); ctx.fill(); ctx.restore();
    if (!p.two) return vi ? `Đã đi ${Math.round(u*100)}% quãng đường. Thời gian chỉ tăng nên điểm đầu cứ lùi xa.`
      : `${Math.round(u*100)}% along the line. The time reading only increases, so the start gets farther away.`;
    if (u === 1) return vi ? 'Cả hai tọa độ đều trở về giá trị ban đầu. Ta gặp lại chính sự kiện đã qua.' : 'Both time readings are back where they started. You’ve reached the very event you left.';
    const angle = Math.floor(360*u);
    return vi ? `Mũi tên đã quay ${angle}°. Dù quay theo hướng nào, nó vẫn chỉ theo một hướng kiểu thời gian.`
      : `The arrow has turned ${angle}°. Even as it turns, it stays timelike.`;
  },
  check() {
    const end = this.model({ two: true }, 1), half = this.model(end, .5);
    if (Math.hypot(end.x, end.y) > 1e-9 || half.dx >= 0 || half.y !== 2 || this.model({ two: false }, 1).x <= 0) throw Error('Wrong path or tangent');
  },
};
