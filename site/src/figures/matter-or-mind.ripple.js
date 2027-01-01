export default {
  title: { en: 'The ripple moves; the leaves bob', vi: 'Sóng lan đi, lá nhấp nhô' },
  intro: {
    en: 'Follow the crest from left to right, and watch the leaves as it passes. Then keep the disturbance at the left edge. The dashed guides let you see that the leaves don’t move sideways.',
    vi: 'Dõi theo đỉnh sóng từ trái sang phải và xem lá nhấp nhô khi sóng đi qua. Sau đó, thử giữ dao động ở mép trái. Nhìn các vạch đứt, bạn sẽ thấy lá không trôi ngang.',
  },
  real: {
    en: ['A ripple can pass across a pond as neighbouring bits of water affect one another. The water doesn’t have to travel across the pond with the crest.'],
    vi: ['Gợn sóng có thể lan qua mặt ao nhờ những phần nước kề nhau tác động qua lại. Nước không cần đi hết mặt ao cùng đỉnh sóng.'],
  },
  toy: {
    en: ['We draw a single crest and keep the leaves from drifting sideways so the bobbing is easy to see. The switch confines the drawn disturbance to the left edge; it wouldn’t work on a real pond. This is an example of what a whole can do, not a model of feeling.'],
    vi: ['Hình chỉ vẽ một đỉnh sóng và giữ cho lá không trôi ngang để dễ thấy chúng nhấp nhô. Nút bật tắt giữ dao động trong hình ở mép trái; trên ao thật không có nút nào làm được vậy. Gợn sóng minh họa điều các phần có thể làm khi tác động lên nhau, chứ không mô phỏng cảm giác.'],
  },
  controls: [
    { id: 'isolated', type: 'checkbox', value: false, label: { en: 'Keep the disturbance at the left edge', vi: 'Giữ dao động ở mép trái' } },
  ],
  seconds: 6,
  init({ isolated }) {
    return { isolated, leaves: [102, 180, 258], startX: 36, endX: 391 };
  },
  loop: true,
  crest(m, t) {
    return m.isolated ? m.startX : m.startX + (m.endX - m.startX) * t / this.seconds;
  },
  surface(m, x, t) {
    const offset = Math.abs(x - this.crest(m, t)) / 37;
    if (offset >= 1) return 135;
    const height = m.isolated ? 16 * Math.sin(Math.PI * t / 2) ** 2 : 22;
    return 135 - height * (1 + Math.cos(Math.PI * offset)) / 2;
  },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', mint = '#85e4d4', gold = '#f7c596', ink = '#e6edf6';
    const title = m.isolated ? (vi ? 'Dao động chỉ ở mép trái' : 'Disturbance stays at the left')
      : (vi ? 'Đỉnh sóng lan qua mặt ao' : 'The crest crosses the pond');
    const footer = m.isolated ? (vi ? 'Không có sóng truyền tới chỗ lá.' : 'No ripple reaches the leaves.')
      : (vi ? 'Lá nhấp nhô khi đỉnh sóng đi qua.' : 'The leaves bob as the crest passes.');
    const label = (value, x, y, color, size = 14) => {
      ctx.textAlign = 'center';
      ctx.font = `${size}px system-ui`;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const line = (x, y, endX, endY, color, width = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(endX, endY);
      ctx.stroke();
    };
    const traceSurface = () => {
      ctx.beginPath();
      ctx.moveTo(16, this.surface(m, 16, t));
      for (let x = 20; x <= 344; x += 4) ctx.lineTo(x, this.surface(m, x, t));
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    label(title, 180, 29, mint, 16);
    line(16, 44, 344, 44, '#344059');
    ctx.fillStyle = '#172b3c';
    ctx.fillRect(16, 57, 328, 145);

    // Reed silhouettes along the far bank, with the water drawn in front.
    for (const x of [23, 28, 37, 324, 332, 338]) {
      ctx.strokeStyle = '#3c6666';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, 137);
      ctx.quadraticCurveTo(x + 3, 115, x - 4, x % 3 ? 94 : 101);
      ctx.stroke();
      line(x, 120, x + 6, 109, '#3c6666', 2);
    }
    traceSurface();
    ctx.lineTo(344, 202);
    ctx.lineTo(16, 202);
    ctx.closePath();
    ctx.fillStyle = '#1b465c';
    ctx.fill();
    ctx.setLineDash([4, 5]);
    for (const x of m.leaves) line(x, 142, x, 188, '#84afb5');
    ctx.setLineDash([]);

    traceSurface();
    ctx.strokeStyle = mint;
    ctx.lineWidth = 2;
    ctx.stroke();
    for (const x of m.leaves) {
      const y = this.surface(m, x, t);
      ctx.fillStyle = gold;
      ctx.beginPath();
      ctx.moveTo(x - 12, y - 3);
      ctx.quadraticCurveTo(x, y - 16, x + 13, y - 6);
      ctx.quadraticCurveTo(x + 5, y + 4, x - 12, y - 3);
      ctx.closePath();
      ctx.fill();
      line(x - 8, y - 3, x + 7, y - 6, '#956c52');
    }

    const x = this.crest(m, t);
    if (x >= 32 && x <= 328 && this.surface(m, x, t) < 131) {
      const y = this.surface(m, x, t);
      label(vi ? 'Đỉnh' : 'Crest', x, 79, mint, 13);
      line(x, 86, x, y - 17, mint);
    }

    line(16, 218, 344, 218, '#344059');
    label(footer, 180, 241, ink, 15);
    label(vi ? 'Lá giữ nguyên vị trí theo chiều ngang.' : 'The leaves stay in the same horizontal spots.', 180, 263, ink, 13);
    return vi ? `${title}. ${footer} Lá không trôi ngang trong hình.`
      : `${title}. ${footer} The leaves don’t drift sideways in this drawing.`;
  },
  check() {
    const spreading = this.init({ isolated: false }), local = this.init({ isolated: true });
    const crossings = spreading.leaves.map(x => this.seconds * (x - spreading.startX) / (spreading.endX - spreading.startX));
    for (const [i, x] of spreading.leaves.entries()) {
      const t = crossings[i];
      if (this.surface(spreading, x, 0) !== 135 || this.surface(spreading, x, t) >= 135 ||
          this.surface(spreading, x, this.seconds) !== 135 || (i > 0 && crossings[i - 1] >= t)) {
        throw Error('The crest must lift each leaf in turn and leave it at rest again');
      }
      if (this.surface(local, x, t) !== 135) throw Error('A disturbance at the edge must not reach the leaves');
    }
    if (this.surface(local, local.startX, 1) >= 135) throw Error('The isolated disturbance must still move locally');
  },
};
