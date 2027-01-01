export default {
  title: { en: 'Can the arrow turn all the way round?', vi: 'Mũi tên có thể quay trọn một vòng không?' },
  intro: {
    en: 'Keep the position in space fixed. Watch the tip of the paper dart trace a path from the gold ring. Try removing the second time axis. Which coordinates return to the start?',
    vi: 'Giữ nguyên vị trí trong không gian. Dõi theo mũi máy bay giấy từ điểm xuất phát có vòng vàng. Thử bỏ trục thời gian thứ hai. Tọa độ nào trở về giá trị ban đầu?',
  },
  real: {
    en: ['On a flat plane with two time signs, every nonzero tangent to the circle is timelike. Along a single flat time axis a future-pointing path keeps going forward.'],
    vi: ['Trên mặt phẳng có hai dấu thời gian, mọi hướng tiếp tuyến của đường tròn đều thuộc kiểu thời gian. Trên một trục thời gian thẳng, nếu luôn đi về tương lai thì ta không thể quay lại.'],
  },
  toy: {
    en: ['The dart marks a direction, not a possible flight. The coordinates use grid squares, not clock readings. We impose no further constraints on the plane. A theory could forbid the trip. Other geometries can allow loops even with one time.'],
    vi: ['Máy bay giấy chỉ cho biết hướng, không chứng tỏ vật có thể đi theo đường đó. Ta đọc tọa độ theo ô lưới, không phải theo đồng hồ. Ta không đặt thêm ràng buộc trên mặt phẳng. Một lý thuyết có thể cấm chuyến đi này. Với hình học khác, ngay cả một chiều thời gian cũng có thể cho phép vòng kín.'],
  },
  controls: [
    { id: 'two', type: 'checkbox', value: true, label: { en: 'Add a second time direction', vi: 'Thêm chiều thời gian thứ hai' } },
  ],
  seconds: 9,
  loop: true,
  model({ two }, u = 0) {
    const a = u * 2 * Math.PI;
    return two ? { two, x: Math.sin(a), y: 1 - Math.cos(a), dx: Math.cos(a), dy: Math.sin(a) }
      : { two, x: 2 * u, y: 0, dx: 1, dy: 0 };
  },
  init(params) { return this.model(params); },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', u = Math.min(1, t / (this.seconds - 1));
    const p = this.model(m, u);
    const mint = '#85e4d4', gold = '#ffd18b', violet = '#c6b5ff', blue = '#99caff';
    const time1 = vi ? 'Thời gian 1' : 'Time 1', time2 = vi ? 'Thời gian 2' : 'Time 2';
    const number = n => (Math.abs(n) < 0.005 ? 0 : n).toFixed(2).replace('.', vi ? ',' : '.').replace('-', '−');
    const label = (text, x, y, color, size = 14) => {
      ctx.font = size + 'px system-ui';
      ctx.textAlign = 'center'; ctx.fillStyle = color;
      ctx.fillText(text, x, y);
    };
    const line = (x1, y1, x2, y2, color, width = 1) => {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
      ctx.lineWidth = width; ctx.strokeStyle = color; ctx.stroke();
    };
    const triangle = (a, b, c, color) => {
      ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c);
      ctx.fillStyle = color; ctx.fill();
    };

    const ox = p.two ? 180 : 60, oy = p.two ? 186 : 122, unit = p.two ? 72 : 120;
    const x = ox + unit * p.x, y = oy - unit * p.y;
    ctx.fillStyle = '#101e2d'; ctx.fillRect(12, 12, 336, 218);
    for (let i = -2; i <= 2; i++) {
      const column = 180 + unit * i;
      if (column > 12 && column < 348) line(column, 41, column, oy + 9, '#263a50');
    }
    if (p.two) {
      for (const row of [oy - unit, oy - 2 * unit]) line(22, row, 338, row, '#263a50');
      line(ox, oy, ox, 26, violet);
      triangle([ox, 19], [ox - 5, 29], [ox + 5, 29], violet);
      label(time2, 71, 32, violet);
      ctx.setLineDash([3, 4]);
      line(x, y, x, oy, blue);
      line(x, y, ox, y, violet);
      ctx.setLineDash([]);
      line(x, oy - 4, x, oy + 4, blue, 3);
      line(ox - 4, y, ox + 4, y, violet, 3);
    }
    line(22, oy, 332, oy, blue);
    triangle([340, oy], [330, oy - 5], [330, oy + 5], blue);
    label(time1, 294, oy + 35, blue);
    label(vi ? 'Điểm đầu' : 'Start', ox, oy + 35, gold);

    const path = (end, color, width) => {
      ctx.beginPath();
      if (p.two) ctx.arc(ox, oy - unit, unit, Math.PI / 2, Math.PI / 2 - end * 2 * Math.PI, true);
      else { ctx.moveTo(ox, oy); ctx.lineTo(ox + 2 * unit * end, oy); }
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
    };
    ctx.setLineDash([5, 5]); path(1, '#507e88', 3); ctx.setLineDash([]);
    path(u, mint, 3);
    ctx.beginPath(); ctx.arc(ox, oy, 8, 0, 2 * Math.PI);
    ctx.strokeStyle = gold; ctx.lineWidth = 3; ctx.stroke();

    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(-p.dy, p.dx));
    triangle([0, 0], [-28, -12], [-21, 0], '#fff4da');
    triangle([0, 0], [-28, 12], [-21, 0], '#edac64');
    triangle([0, 0], [-23, 4], [-21, 0], '#a46747');
    ctx.restore();

    const first = time1 + ': ' + number(p.x), second = time2 + ': ' + number(p.y);
    label(first, p.two ? 91 : 180, 260, blue, 16);
    if (p.two) label(second, 269, 260, violet, 16);
    if (!p.two) {
      const progress = Math.round(u * 100);
      return vi ? `Đã đi ${progress}% đoạn thẳng. Tọa độ thời gian chỉ tăng, không quay lại điểm đầu.`
        : `${progress}% along the line. The time coordinate only increases; it doesn’t return to the start.`;
    }
    if (u === 1) return vi ? 'Cả hai tọa độ đều trở về giá trị ban đầu. Đường tròn khép lại ngay tại sự kiện xuất phát.'
      : 'Both coordinates return to their starting values. The circle closes at the same event.';
    const angle = Math.floor(360 * u);
    return vi ? `Mũi tên đã quay ${angle}°. Đi nửa vòng, mũi tên chỉ ngược hướng lúc đầu mà vẫn thuộc kiểu thời gian.`
      : `The dart has turned ${angle}°. Halfway round it points opposite to its starting direction but is still timelike.`;
  },
  check() {
    const end = this.model({ two: true }, 1), half = this.model(end, .5);
    if (Math.hypot(end.x, end.y) > 1e-9 || half.dx >= 0 || half.y !== 2 || this.model({ two: false }, 1).x <= 0) throw Error('Wrong path or tangent');
    for (const u of [0, 1/8, 1/4, 3/4, 1]) {
      const { x, y, dx, dy } = this.model(end, u);
      if (Math.abs(x * dx + (y - 1) * dy) > 1e-9 || !(dx * dx + dy * dy > 0)) throw Error('Expected a nonzero tangent');
    }
  },
};
