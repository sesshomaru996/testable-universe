export default {
  title: { en: 'Same clocks, different readings', vi: 'Đồng hồ vẫn vậy, số đọc lại khác' },
  intro: {
    en: 'In one second, A ticks six times and B ticks three times. Make both counters report three extra ticks per second. The readouts change, but the arms keep swinging at the same pace.',
    vi: 'Mỗi giây, A chạy sáu nhịp còn B chạy ba nhịp. Hãy cho cả hai bộ đếm báo thừa ba nhịp mỗi giây. Số đọc sẽ đổi, còn hai cần gạt vẫn đung đưa theo nhịp cũ.',
  },
  real: {
    en: ['Dividing two rates in the same units gives a number without units. Adding the same amount to two unequal rates changes that ratio.'],
    vi: ['Chia hai tần số có cùng đơn vị thì được một số không có đơn vị. Cộng cùng một lượng vào hai tần số khác nhau sẽ làm đổi tỉ số.'],
  },
  toy: {
    en: ['The rates and the counting error are made up. A full swing back and forth is one tick. The animation takes six seconds to show one second of ticks. These are not drawings of atomic clocks.'],
    vi: ['Số nhịp mỗi giây và phần đếm thừa đều do ta chọn làm ví dụ. Cần gạt đung đưa sang bên kia rồi trở lại thì tính là một nhịp. Hình chạy trong sáu giây để diễn lại số nhịp của một giây. Hình không mô tả cấu tạo của đồng hồ nguyên tử.'],
  },
  controls: [
    { id: 'extra', type: 'checkbox', value: false, label: { en: 'Both counters report 3 extra ticks per second', vi: 'Cả hai bộ đếm báo thừa 3 nhịp mỗi giây' } },
  ],
  seconds: 6,
  loop: true,
  init({ extra }) {
    const offset = extra ? 3 : 0;
    const clocks = [6, 3].map(ticks => ({ ticks, reported: ticks + offset }));
    return { clocks, ratio: clocks[0].reported / clocks[1].reported, extra };
  },
  draw(ctx, { clocks, ratio, extra }, t, lang) {
    const vi = lang === 'vi';
    const mint = '#85e4d4', violet = '#bdacff', gold = '#f6bf94', ink = '#cbd1e4';
    const value = String(ratio).replace('.', vi ? ',' : '.');
    const label = (s, x, y, color = ink, size = 14, align = 'center') => {
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(s, x, y);
    };
    const dot = (x, y, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    label(vi ? 'Nhịp thật của hai đồng hồ không đổi' : 'The clocks keep the same pace', 180, 28, ink, 15);

    clocks.forEach(({ ticks, reported }, i) => {
      const x = 94 + 172 * i, color = i === 0 ? mint : violet;
      const name = i === 0 ? 'A' : 'B';
      ctx.fillStyle = '#152235';
      ctx.fillRect(x - 78, 41, 156, 158);
      label((vi ? 'Đồng hồ ' : 'Clock ') + name, x, 62, color, 15);

      // Wooden case, scale and swinging arm of a desk metronome.
      ctx.fillStyle = i === 0 ? '#355862' : '#504263';
      ctx.beginPath();
      ctx.moveTo(x - 38, 152);
      ctx.lineTo(x - 19, 76);
      ctx.lineTo(x + 19, 76);
      ctx.lineTo(x + 38, 152);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#0e1a2a';
      ctx.fillRect(x - 11, 83, 22, 57);
      ctx.fillStyle = '#7787a3';
      for (let y = 89; y < 133; y += 8) ctx.fillRect(x - 7, y, 14, 1);
      ctx.fillStyle = color;
      ctx.fillRect(x - 41, 149, 82, 4);
      const swing = 0.56 * Math.sin(2 * Math.PI * ticks * t / this.seconds);
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, 138);
      ctx.lineTo(x + 58 * Math.sin(swing), 138 - 58 * Math.cos(swing));
      ctx.stroke();
      dot(x + 35 * Math.sin(swing), 138 - 35 * Math.cos(swing), 5, color);
      dot(x, 138, 4, ink);

      ctx.fillStyle = '#0d1827';
      ctx.fillRect(x - 69, 165, 138, 26);
      const rate = vi ? `Bộ đếm: ${reported} nhịp/s` : `Counter: ${reported} ticks/s`;
      label(rate, x, 183, extra ? gold : ink, 14);
    });

    ctx.fillStyle = '#203247';
    ctx.fillRect(16, 214, 328, 52);
    label(vi ? 'Tỉ số A/B theo bộ đếm' : 'Reported ratio: A over B', 29, 245, ink, 15, 'left');
    label(value, 329, 248, extra ? gold : mint, 24, 'right');
    const [a, b] = clocks;
    return vi
      ? `Nhịp của hai đồng hồ không đổi. Bộ đếm báo A chạy ${a.reported} nhịp mỗi giây, B chạy ${b.reported} nhịp mỗi giây. Tỉ số theo số đọc là ${value}.`
      : `The clocks keep the same pace. The counters report ${a.reported} ticks per second for A and ${b.reported} for B. The ratio from the readings is ${value}.`;
  },
  check() {
    const usual = this.init({ extra: false }), shifted = this.init({ extra: true });
    if (usual.ratio !== 2 || shifted.ratio !== 3 / 2 ||
        shifted.clocks.some((clock, i) =>
          clock.ticks !== usual.clocks[i].ticks || clock.reported - usual.clocks[i].reported !== 3)) {
      throw Error('A shared count error must change the reported ratio without changing the clocks');
    }
  },
};
