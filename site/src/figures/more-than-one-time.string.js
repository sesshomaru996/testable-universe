export default {
  title: { en: 'What’s missing from the photo?', vi: 'Bức ảnh còn thiếu gì?' },
  intro: {
    en: 'Both strings start straight. Watch the beads in the middle. Hide the arrows showing the starting motion and try to tell from the first picture which way each bead will go.',
    vi: 'Ban đầu cả hai dây đều thẳng. Hãy nhìn hạt ở giữa mỗi dây. Thử giấu các mũi tên chỉ chuyển động ban đầu rồi đoán xem mỗi hạt sẽ đi về đâu chỉ từ bức ảnh đầu tiên.',
  },
  real: {
    en: ['Two ideal stretched strings can have exactly the same shape at an instant while their marked points move in opposite directions. The ends stay fixed. The arrows show the direction and relative speed at the start.'],
    vi: ['Hai sợi dây căng lý tưởng có thể có cùng hình dạng tại một thời điểm dù các điểm đánh dấu trên hai dây chuyển động ngược hướng nhau. Hai đầu dây cố định. Mũi tên chỉ hướng và cho biết chỗ nào đi nhanh hơn lúc đầu.'],
  },
  toy: {
    en: ['We slow down and replay part of one simple vibration. The beads are painted marks with no added weight. Both strings use ordinary time. This is not a calculation of error growth in a two-time world.'],
    vi: ['Hoạt ảnh phát chậm rồi lặp lại một đoạn dao động đơn giản. Các hạt chỉ là dấu sơn, không làm dây nặng thêm. Cả hai dây dùng thời gian thông thường. Hình không tính sai số tăng thế nào trong thế giới có hai chiều thời gian.'],
  },
  controls: [
    { id: 'arrows', type: 'checkbox', value: true, label: { en: 'Show starting motion', vi: 'Hiện hướng và tốc độ lúc đầu' } },
    { id: 'same', type: 'checkbox', value: false, label: { en: 'Start both upwards', vi: 'Cho cả hai dây cùng đi lên lúc đầu' } },
  ],
  seconds: 6,
  loop: true,
  init({ arrows, same }) { return { arrows, directions: [1, same ? 1 : -1] }; },
  // One standing wave between fixed ends, from the straight position to the first extreme.
  height(position, direction, phase) {
    return direction * Math.sin(Math.PI * position) * Math.sin(phase * Math.PI / 2);
  },
  draw(ctx, state, t, lang) {
    const vi = lang === 'vi', phase = Math.max(0, Math.min(1, (t - 2) / 3));
    const mint = '#85e4d4', gold = '#ffcc88', ink = '#dce4ef';
    const label = (text, x, y, color, size) => {
      ctx.fillStyle = color; ctx.textAlign = 'center';
      ctx.font = size + 'px system-ui'; ctx.fillText(text, x, y);
    };
    const dot = (x, y, r, color) => {
      ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fillStyle = color; ctx.fill();
    };
    const line = (x, y, x2, y2, color, width = 1) => {
      ctx.strokeStyle = color; ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke();
    };
    label(phase === 0 ? (vi ? 'Lúc chụp ảnh' : 'At the snapshot') : (vi ? 'Sau đó' : 'A moment later'), 180, 24, ink, 16);
    line(16, 35, 344, 35, '#33475e');
    line(16, 153, 344, 153, '#33475e');
    state.directions.forEach((direction, row) => {
      const y = 94 + 118 * row, color = row === 0 ? mint : gold;
      const left = 56, right = 334, width = right - left;
      label(row === 0 ? 'A' : 'B', 22, y + 6, color, 17);
      for (const x of [left, right]) {
        ctx.fillStyle = '#324660'; ctx.fillRect(x - 9, y - 29, 18, 58);
        for (const h of [-21, 21]) {
          dot(x, y + h, 4, '#8a9eb7');
          line(x - 2, y + h - 2, x + 2, y + h + 2, '#1a283a', 2);
        }
        dot(x, y, 7, '#a3b7c9'); dot(x, y, 4, '#18283d');
      }
      ctx.setLineDash([4, 5]); line(left, y, right, y, '#7286a4'); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(left, y);
      for (let i = 1; i <= 80; i++) {
        ctx.lineTo(left + width * i / 80, y - 42 * this.height(i / 80, direction, phase));
      }
      ctx.lineWidth = 3; ctx.strokeStyle = color; ctx.stroke();
      for (let i = 1; i <= 5; i++) {
        const x = left + width * i / 6, h = this.height(i / 6, direction, phase);
        const r = i === 3 ? 8 : 4;
        dot(x, y - 42 * h, r, '#142538');
        dot(x, y - 42 * h, r - 1, color);
        if (i === 3) dot(x - 2, y - 42 * h - 2, 2, '#fff9ed');
        if (phase === 0 && state.arrows) {
          const tip = y - 42 * this.height(i / 6, direction, 1);
          line(x, y - direction * (r + 3), x, tip, color, 2);
          for (const side of [-1, 1]) line(x, tip, x + side * 5, tip + direction * 7, color, 2);
        }
      }
    });
    if (!state.arrows && phase === 0) return vi ? 'Hai dây đều thẳng. Chỉ nhìn hình dạng, bạn đoán được hướng đi không?'
      : 'Both strings are straight. Can you tell the direction from the shape alone?';
    return state.directions[1] === 1
      ? (vi ? 'Cả hai dây đều thẳng lúc đầu. Hai hạt ở giữa cùng đi lên.' : 'Both strings start straight. Both centre beads rise.')
      : (vi ? 'Hai dây cùng thẳng lúc đầu, nhưng hạt giữa dây A đi lên còn hạt giữa dây B đi xuống.'
        : 'Both strings start straight, but the centre bead on A rises while the one on B falls.');
  },
  check() {
    const { directions: [a, b] } = this.init({ same: false });
    for (const u of [0, 1/4, 1/2, 1]) {
      if (this.height(u, a, 0) !== 0 || this.height(u, b, 0) !== 0 ||
          this.height(u, a, 1) !== -this.height(u, b, 1) ||
          Math.abs(this.height(0, a, u)) + Math.abs(this.height(1, b, u)) > 1e-10) throw Error('String shape or fixed ends');
    }
    if (this.height(1/2, a, 1) !== 1 || this.height(1/2, this.init({ same: true }).directions[1], 1) !== 1) throw Error('Initial direction');
  },
};
