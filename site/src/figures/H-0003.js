export default {
  title: { en: 'Which way can a flash go?', vi: 'Ánh sáng từ đèn có thể đi theo hướng nào?' },
  intro: {
    en: 'Move the slider from +1 to −1. It changes the multiplier on the squared step up the diagram. Try zero, too. The moving line shows one level at a time.',
    vi: 'Kéo thanh trượt từ +1 đến −1 để đổi hệ số nhân với bình phương của bước theo trục đứng. Bạn thử cả mức 0. Vạch ngang lần lượt quét qua từng độ cao trên hình.',
  },
  real: {
    en: ['Only a negative multiplier lets the two nonzero squared terms cancel. The two mint edges mark the light paths. The gold dashed line marks the path of a clock that stays in place.'],
    vi: ['Chỉ khi hệ số âm thì hai số hạng bình phương khác không mới triệt tiêu được nhau. Hai đường xanh ngọc chỉ đường đi của ánh sáng. Nét đứt màu vàng chỉ đường đi của một chiếc đồng hồ đứng yên trong phòng.'],
  },
  toy: {
    en: ['The drawing leaves out two directions in space and shows only the part of the cone above the flash. The sweep scans a picture. It does not show time passing before time exists, or what would make the sign change.'],
    vi: ['Hình bỏ qua hai chiều không gian và chỉ vẽ phần nón phía trên điểm đèn lóe. Vạch ngang chỉ quét qua hình. Nó không mô phỏng thời gian trôi khi chưa có thời gian, cũng không giải thích vì sao dấu có thể đổi.'],
  },
  controls: [
    { id: 'a', type: 'range', min: -1, max: 1, step: 0.1, value: 1, label: { en: 'Multiplier on the vertical step squared', vi: 'Hệ số của bình phương bước theo trục đứng' } },
  ],
  seconds: 6,
  loop: true,
  model({ a }) { return { a, slope: a < 0 ? Math.sqrt(-a) : null }; },
  init(params) { return this.model(params); },
  draw(ctx, { a, slope }, t, lang) {
    const vi = lang === 'vi';
    const mint = '#85e4d4', gold = '#f6bf94', violet = '#bdacff', ink = '#d8dfed';
    const x = 180, base = 207, span = 140;
    const fraction = Math.min(1, t / (this.seconds * 0.84));
    const slice = base - span * fraction;
    const number = (n, digits = 2) => String(Number(n.toFixed(digits))).replace('-', '−').replace('.', vi ? ',' : '.');
    const label = (value, x, y, color = ink, size = 14, align = 'left') => {
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const line = (x1, y1, x2, y2, color, width = 1, dash = []) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.setLineDash([]);
    };
    const dot = (x, y, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fill();
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    const coefficient = (a > 0 ? '+' : '') + number(a);
    label((vi ? 'Hệ số: ' : 'Multiplier: ') + coefficient, 15, 24, violet, 15);
    const mode = a < 0 ? (vi ? 'Có chiều thời gian' : 'A time direction')
      : a === 0 ? (vi ? 'Một số hạng bằng 0' : 'One term vanishes')
        : (vi ? 'Chỉ có không gian' : 'Space only');
    label(mode, 345, 24, a < 0 ? mint : ink, 14, 'right');
    line(15, 34, 345, 34, '#29364a');
    label(a < 0 ? (vi ? 'Thời gian ↑' : 'Time ↑') : (vi ? 'Trục thứ tư ↑' : 'Fourth axis ↑'), x, 55, ink, 14, 'center');

    ctx.fillStyle = '#141e2c';
    ctx.fillRect(22, base - span, 316, span);
    for (let i = -4; i <= 4; i++) {
      const tick = x + i * 35;
      line(tick, base - span, tick, base, '#26354b');
    }
    for (let i = 0; i <= 4; i++) {
      const tick = base - i * 35;
      line(22, tick, 338, tick, '#26354b');
    }
    line(x, base, x, base - span, '#6b7b93');
    line(22, base, 338, base, '#6b7b93');
    label(vi ? 'Ngang phòng →' : 'Across the room →', 338, 229, ink, 13, 'right');

    if (slope !== null) {
      const edge = span * slope;
      ctx.fillStyle = '#1b3c43';
      ctx.beginPath();
      ctx.moveTo(x, base);
      ctx.lineTo(x - edge, base - span);
      ctx.lineTo(x + edge, base - span);
      ctx.closePath();
      ctx.fill();
      line(x, base, x, base - span, gold, 1.5, [4, 4]);
      for (const side of [-1, 1]) {
        line(x, base, x + side * edge, base - span, mint, 2);
      }
    }
    line(22, slice, 338, slice, violet, 1, [3, 4]);
    if (slope !== null && fraction > 0) {
      for (const side of [-1, 1]) {
        const pulseX = x + side * span * fraction * slope;
        dot(pulseX, slice, 7, '#32665f');
        dot(pulseX, slice, 3.5, mint);
      }
    }

    // The flash is at the bulb; the socket sits below the plot.
    dot(x, base, 12, '#65503e');
    dot(x, base, 6, gold);
    ctx.fillStyle = '#a48a76';
    ctx.fillRect(x - 3, base + 5, 6, 5);
    for (const side of [-1, 1]) {
      line(x + side * 8, base - 7, x + side * 14, base - 12, gold);
      line(x + side * 10, base, x + side * 16, base, gold);
    }
    line(15, 241, 345, 241, '#29364a');

    const level = number(fraction);
    if (slope === null) {
      label(a === 0 ? (vi ? 'Không tính bước theo trục đứng' : 'Vertical step adds nothing')
        : (vi ? 'Các bình phương đều được cộng' : 'All squared steps add'), x, 263, violet, 14, 'center');
      if (a === 0) {
        return vi
          ? 'Nếu chỉ bước theo trục đứng thì tổng luôn bằng 0. Đường này không tạo thành nón ánh sáng.'
          : 'Any step along the vertical axis alone gives zero. That line is not a light cone.';
      }
      const term = number(a * fraction ** 2, 3);
      return vi
        ? `Ở mức ${level}, số hạng theo trục đứng xấp xỉ ${term}. Bước ngang chỉ làm tổng tăng thêm, nên không có đường cho ánh sáng.`
        : `At level ${level}, the vertical term is about ${term}. Moving sideways only adds to it, so there is no light path.`;
    }

    dot(23, 258, 4, mint);
    label(vi ? 'Đường ánh sáng' : 'Light path', 34, 263, mint);
    dot(179, 258, 8, gold);
    line(179, 258, 179, 253, '#17202e', 1.5);
    line(179, 258, 183, 260, '#17202e', 1.5);
    label(vi ? 'Đồng hồ đứng yên' : 'Clock at rest', 194, 263, gold);
    const distance = number(slope * fraction);
    return vi
      ? `Ở mức ${level}, ánh sáng đi được khoảng ${distance} đơn vị về mỗi phía. Trên hai cạnh nón, hai số hạng triệt tiêu nhau.`
      : `At level ${level}, the flash reaches about ${distance} units to either side. On the edges of the cone, the terms cancel exactly.`;
  },
  check() {
    const s = this.model({ a: -.4 }).slope;
    if (Math.abs(s*s - .4) > 1e-9 || [0,1].some(a => this.model({ a }).slope !== null)) throw Error('Wrong null directions');
  },
};
