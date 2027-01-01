export default {
  title: { en: 'One tick, two ways to read a row', vi: 'Một nhịp, hai cách đọc một hàng đèn' },
  intro: {
    en: 'Only the leftmost lamp starts out lit. Each other lamp switches on if its left neighbour is lit. Follow the pointer through one tick, then reverse the scan. The rule still looks left.',
    vi: 'Lúc đầu chỉ có đèn ngoài cùng bên trái sáng. Mỗi đèn khác bật lên nếu đèn ngay bên trái nó sáng. Theo dõi dấu chỉ vị trí trong một nhịp rồi đổi chiều quét. Luật vẫn là xét đèn bên trái.',
  },
  real: {
    en: ['Reading a snapshot keeps the order of the calculations from changing what reaches the next lamp in one tick.'],
    vi: ['Nếu chỉ nhìn ảnh chụp đầu nhịp thì thứ tự tính không làm thay đổi tín hiệu truyền tới đèn kế bên trong nhịp ấy.'],
  },
  toy: {
    en: ['The lamps are game cells. We slow down a single pass to show the calculations. Neither a grid nor a clock for the universe follows from this example.'],
    vi: ['Mỗi đèn là một ô trong trò chơi. Ta chiếu chậm một lượt tính. Ví dụ này không cho biết vũ trụ có lưới hay đồng hồ chung hay không.'],
  },
  controls: [
    { id: 'order', type: 'select', value: 'right', label: { en: 'Scan', vi: 'Chiều quét' }, options: [
      { value: 'right', en: 'Left to right', vi: 'Từ trái sang phải' },
      { value: 'left', en: 'Right to left', vi: 'Từ phải sang trái' },
    ] },
  ],
  loop: true,
  seconds: 8,
  init({ order }) {
    const photo = [true, false, false, false, false, false, false, false];
    const fresh = photo.slice(), live = photo.slice();
    const frames = [{ fresh: fresh.slice(), live: live.slice() }];
    for (let step = 1; step < photo.length; step++) {
      const i = order === 'right' ? step : photo.length - step;
      fresh[i] ||= photo[i - 1];
      live[i] ||= live[i - 1];
      frames.push({ i, fresh: fresh.slice(), live: live.slice() });
    }
    return { frames, order };
  },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', mint = '#85e4d4', gold = '#ffce87', ink = '#e1e6f1';
    const last = m.frames.length - 1;
    const step = Math.min(last, Math.floor(t / 0.85));
    const { i, fresh, live } = m.frames[step];
    const label = (text, x, y, color = ink, align = 'left') => {
      ctx.fillStyle = color;
      ctx.font = '15px system-ui';
      ctx.textAlign = align;
      ctx.fillText(text, x, y);
    };
    const disk = (x, y, r, c) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };
    const line = (points, color, width) => {
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      for (const p of points.slice(1)) ctx.lineTo(...p);
      ctx.lineWidth = width;
      ctx.strokeStyle = color;
      ctx.stroke();
    };
    const row = (values, y, color, title) => {
      label(title, 16, y - 32, color);
      const count = values.filter(Boolean).length;
      label(vi ? count + ' đèn sáng' : count + ' lit', 344, y - 32, color, 'right');
      line([[33, y + 21], [327, y + 21]], '#526484', 2);
      values.forEach((on, k) => {
        const x = 33 + k * 42;
        if (on) {
          disk(x, y, 19, color + '18');
          disk(x, y, 15, color + '33');
        }
        ctx.fillStyle = '#7586a3';
        ctx.fillRect(x - 5, y + 8, 10, 13);
        disk(x, y, 12, on ? color : '#627490');
        disk(x, y, 10, on ? '#fff8dc' : '#19283c');
        line([[x - 3, y + 10], [x - 4, y - 2], [x, y + 1], [x + 4, y - 2], [x + 3, y + 10]],
          on ? '#946332' : '#637797', 1.5);
        line([[x - 6, y + 14], [x + 6, y + 14]], '#263852', 2);
        if (i === k && t < 6.9) {
          line([[x - 7, y + 37], [x, y + 30], [x + 7, y + 37]], ink, 3);
        }
      });
    };
    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    const direction = m.order === 'right' ? (vi ? 'Quét sang phải →' : 'Scan right →')
      : (vi ? '← Quét sang trái' : '← Scan left');
    label(direction, 16, 25);
    label(!step ? (vi ? 'Đầu nhịp' : 'Start of tick') : step === last ? (vi ? 'Cuối nhịp' : 'End of tick')
      : (vi ? 'Đang xét từng đèn' : 'Checking lamps'), 344, 25, ink, 'right');
    for (const y of [39, 151]) line([[16, y], [344, y]], '#324259', 1);
    row(fresh, 97, mint, vi ? 'Đọc ảnh đầu nhịp' : 'Read the snapshot');
    row(live, 210, gold, vi ? 'Dùng ngay thay đổi' : 'Reuse changes');
    return vi
      ? `Dùng ảnh: ${fresh.filter(Boolean).length} đèn sáng. Dùng ngay thay đổi: ${live.filter(Boolean).length} đèn sáng.`
      : `Reading the snapshot: ${fresh.filter(Boolean).length} lit. Reusing changes: ${live.filter(Boolean).length} lit.`;
  },
  check() {
    for (const order of ['left', 'right']) {
      const { frames } = this.init({ order });
      const { fresh, live } = frames.at(-1);
      if (fresh.some((lit, i) => lit !== (i < 2))) throw Error('Snapshot must permit exactly one hop');
      if (live.some((lit, i) => lit !== (order === 'right' || i < 2))) throw Error('In-place propagation must follow scan order');
    }
  },
};
