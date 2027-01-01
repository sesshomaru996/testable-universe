export default {
  title: { en: 'Late leaving or slow in flight?', vi: 'Xuất phát muộn hay đi chậm?' },
  intro: {
    en: 'Change when the higher-energy flash leaves. Compare the arrival times when it starts together with the other flash and travels more slowly, or starts late and travels just as fast.',
    vi: 'Thử đổi lúc chớp sáng có năng lượng cao hơn rời nguồn. So giờ đến trong hai trường hợp: nó xuất phát cùng lúc nhưng đi chậm hơn, hoặc xuất phát muộn nhưng đi nhanh ngang chớp kia.',
  },
  real: {
    en: ['Arrival time includes both when the light left and how long it spent travelling. A head start can hide extra time spent in flight.'],
    vi: ['Giờ đến bằng giờ rời nguồn cộng với thời gian đi đường. Nếu ánh sáng xuất phát sớm, ta có thể không nhận ra nó mất thêm thời gian trên đường.'],
  },
  toy: {
    en: ['The clock readings and speeds are made up. The distances are equal in both lanes and are not to scale. This picture ignores expansion; it shows no data from a burst.'],
    vi: ['Các mốc giờ và tốc độ do ta tự đặt. Hai quãng đường dài bằng nhau và hình không vẽ theo tỉ lệ. Hình bỏ qua sự giãn nở của vũ trụ và không dùng số liệu từ vụ nổ nào.'],
  },
  controls: [
    {
      id: 'departure', type: 'select', value: 'together',
      label: { en: 'Higher-energy flash', vi: 'Chớp sáng có năng lượng cao hơn' },
      options: [
        { value: 'together', en: 'leaves together; travels more slowly', vi: 'xuất phát cùng lúc, đi chậm hơn' },
        { value: 'later', en: 'leaves late; travels just as fast', vi: 'xuất phát muộn, đi nhanh ngang chớp kia' },
        { value: 'earlier', en: 'leaves early; travels more slowly', vi: 'xuất phát sớm, đi chậm hơn' },
      ],
    },
  ],
  seconds: 8,
  loop: true,
  init({ departure }) {
    const low = { sent: 2, duration: 4 };
    const high = {
      together: { sent: 2, duration: 6 },
      later: { sent: 4, duration: 4 },
      earlier: { sent: 0, duration: 6 },
    }[departure];
    return [low, high].map(({ sent, duration }) => ({ sent, duration, arrived: sent + duration }));
  },
  draw(ctx, flashes, t, lang) {
    const vi = lang === 'vi';
    const now = Math.min(8, t / (this.seconds * 0.8) * 8);
    const mint = '#85e4d4', gold = '#f6bf94', ink = '#e2e8f5', faint = '#a8bdd5';
    const label = (value, x, y, color = ink, align = 'left') => {
      ctx.font = '14px system-ui';
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const dot = (x, y, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fill();
    };
    const line = (x1, y1, x2, y2, color, width = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    ctx.fillStyle = '#14233a';
    ctx.fillRect(12, 10, 336, 151);
    label(vi ? 'Nguồn' : 'Source', 23, 32);
    label(vi ? 'Trái Đất' : 'Earth', 337, 32, ink, 'right');

    // A drawn flash and a dish with a receiver, linked by the two lanes.
    const start = 63, end = 294;
    const route = '#4e688a';
    line(49, 101, 54, 101, route);
    line(54, 77, 54, 132, route);
    line(305, 77, 305, 132, route);
    line(305, 101, 319, 101, route);
    dot(34, 101, 16, '#3e3155');
    for (const [x, y] of [[34, 81], [47, 89], [51, 105], [25, 115], [20, 93], [39, 119]]) {
      line(34, 101, x, y, gold, 2);
    }
    dot(34, 101, 7, '#ffe0ad');
    dot(34, 101, 3, '#ffffff');
    ctx.strokeStyle = '#a6c5e8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(318, 92, 15, 0, Math.PI / 2);
    ctx.stroke();
    line(325, 104, 316, 96, '#a6c5e8', 2);
    dot(316, 96, 2, gold);
    line(327, 106, 327, 120, '#a6c5e8', 2);
    line(319, 120, 335, 120, '#a6c5e8', 2);

    ctx.fillStyle = '#182638';
    ctx.fillRect(12, 195, 336, 54);
    label(vi ? 'Lúc đi' : 'Leaves', 146, 184, faint, 'center');
    label(vi ? 'Lúc đến' : 'Arrives', 229, 184, faint, 'center');
    label(vi ? 'Thời gian đi' : 'Trip time', 307, 184, faint, 'center');
    flashes.forEach(({ sent, duration, arrived }, index) => {
      const y = 77 + 55 * index, row = 215 + 25 * index;
      const color = index === 0 ? mint : gold;
      label(index === 0 ? (vi ? 'Năng lượng thấp' : 'Lower energy') : (vi ? 'Năng lượng cao' : 'Higher energy'),
        start, y - 13, color);
      line(54, y, 305, y, route, 2);
      dot(start, y, 3, route);
      dot(end, y, 4, route);
      if (now >= sent) {
        const position = start + (end - start) * Math.min(1, (now - sent) / duration);
        line(start, y, position, y, color, 2);
        dot(position, y, 6, color);
        dot(position, y, 2, '#ffffff');
      }
      label(index === 0 ? (vi ? 'Thấp' : 'Lower') : (vi ? 'Cao' : 'Higher'), 24, row, color);
      label(sent, 146, row, now >= sent ? color : ink, 'center');
      label(arrived, 229, row, now >= arrived ? color : ink, 'center');
      label(duration, 307, row, ink, 'center');
    });
    label((vi ? 'Đồng hồ minh họa: ' : 'Toy clock: tick ') + Math.floor(now) + (vi ? ' nhịp' : ''), 17, 270, faint);

    const [low, high] = flashes;
    return vi
      ? 'Chớp sáng có năng lượng thấp hơn rời nguồn ở nhịp ' + low.sent + ' và đến ở nhịp ' + low.arrived +
        '. Chớp sáng có năng lượng cao hơn rời nguồn ở nhịp ' + high.sent + ' và đến ở nhịp ' + high.arrived + '.'
      : 'The lower-energy flash leaves at tick ' + low.sent + ' and arrives at tick ' + low.arrived +
        '. The higher-energy flash leaves at tick ' + high.sent + ' and arrives at tick ' + high.arrived + '.';
  },
  check() {
    const [low, together] = this.init({ departure: 'together' });
    const [, later] = this.init({ departure: 'later' });
    const [, earlier] = this.init({ departure: 'earlier' });
    if (together.sent !== low.sent || together.duration <= low.duration ||
        later.sent <= low.sent || later.duration !== low.duration ||
        together.arrived !== later.arrived || together.arrived - low.arrived !== 2) {
      throw Error('Leaving late must mimic the chosen delay in flight');
    }
    if (earlier.sent >= low.sent || earlier.duration !== together.duration || earlier.arrived !== low.arrived) {
      throw Error('The head start must exactly cancel the chosen delay in flight');
    }
  },
};
