export default {
  title: { en: 'The same unit, two different starting values', vi: 'Cùng đơn vị, khác giá trị ban đầu' },
  intro: {
    en: 'Each dial counts parts per million of its own starting value. Start with a loss of one part for α. Then try no change or a gain.',
    vi: 'Mỗi mặt số đếm số phần triệu so với giá trị ban đầu của chính đại lượng đó. Hãy thử cho α giảm một phần triệu, rồi cho α đứng yên hoặc tăng.',
  },
  real: {
    en: ['A fractional change is measured against the starting value of the quantity that changes. Using the same unit of fractional change lets us compare the sizes of the two changes.'],
    vi: ['Mức thay đổi tương đối được tính so với giá trị ban đầu của chính đại lượng đó. Dùng cùng đơn vị giúp ta so sánh độ lớn của hai mức thay đổi.'],
  },
  toy: {
    en: ['The input is made up for the example. The second needle applies the proposed multiplier of 38. The dials do not measure anything, and the travelling light just shows which way the calculation goes.'],
    vi: ['Ta tự chọn mức thay đổi của α để làm ví dụ. Kim thứ hai dùng hệ số 38 mà giả thuyết đề xuất. Hai mặt số không đo gì cả; chấm sáng cho biết ta tính từ α sang μ.'],
  },
  controls: [
    { id: 'alpha', type: 'select', value: '-1', label: { en: 'Change in α', vi: 'Mức thay đổi của α' }, options: [
      { value: '-1', en: 'lose one part', vi: 'giảm một phần' },
      { value: '0', en: 'no change', vi: 'không đổi' },
      { value: '1', en: 'gain one part', vi: 'tăng một phần' },
    ] },
  ],
  seconds: 4,
  loop: true,
  init({ alpha }) {
    const shares = Number(alpha);
    return { alpha: shares, mu: 38 * shares };
  },
  draw(ctx, state, t, lang) {
    const vi = lang === 'vi';
    const mint = '#91eadc', gold = '#ffd39b', ink = '#e5edf7', muted = '#adc0d8';
    const signed = value => value < 0 ? '−' + Math.abs(value) : value > 0 ? '+' + value : '0';
    const label = (value, x, y, color = ink, size = 14) => {
      ctx.fillStyle = color;
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = 'center';
      ctx.fillText(value, x, y);
    };
    const disc = (x, y, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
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
    const dial = (x, title, value, color) => {
      const y = 125;
      const angle = reading => -Math.PI / 2 + reading * Math.PI / 120;
      const point = (reading, radius) => [
        x + radius * Math.cos(angle(reading)),
        y + radius * Math.sin(angle(reading)),
      ];
      label(title, x, 40, color, 16);
      disc(x, y + 4, 63, '#0b1420');
      disc(x, y, 63, '#4b6078');
      disc(x, y, 59, '#25384d');
      disc(x, y, 54, '#101e2f');
      ctx.strokeStyle = '#607890';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x, y, 49, angle(-40), angle(40));
      ctx.stroke();
      for (let tick = -40; tick <= 40; tick += 10) {
        line(...point(tick, 49), ...point(tick, tick % 20 === 0 ? 40 : 44), tick === 0 ? ink : muted, 2);
      }
      const [tipX, tipY] = point(value, 42);
      line(x, y, tipX, tipY, color, 3);
      disc(x, y, 7, '#344a63');
      disc(x, y, 3, color);
      label(signed(value), x, 160, color, 23);
      for (const tick of [-40, 0, 40]) {
        const [labelX, labelY] = point(tick, 70);
        label(signed(tick), labelX, labelY + 4, muted, 13);
      }
    };

    const backdrop = ctx.createLinearGradient(0, 0, 0, 280);
    backdrop.addColorStop(0, '#15263c');
    backdrop.addColorStop(1, '#0b131e');
    ctx.fillStyle = backdrop;
    ctx.fillRect(0, 0, 360, 280);
    dial(80, vi ? 'Mức đổi của α' : 'Change in α', state.alpha, mint);
    dial(280, vi ? 'Dự đoán μ' : 'Predict μ', state.mu, gold);
    label('× 38', 180, 109, gold, 17);
    line(150, 125, 209, 125, '#a17e58', 2);
    line(204, 120, 209, 125, '#a17e58', 2);
    line(204, 130, 209, 125, '#a17e58', 2);
    const phase = t % this.seconds / this.seconds;
    disc(151 + phase * 51, 125, 3, gold);
    line(16, 225, 344, 225, '#344a64');
    label(vi ? 'Số phần triệu so với giá trị ban đầu' : 'Parts per million of the starting value', 180, 252);

    return vi
      ? `Mức đổi đã chọn của α: ${signed(state.alpha)} phần triệu. Mức đổi dự đoán của μ: ${signed(state.mu)} phần triệu.`
      : `Chosen α change: ${signed(state.alpha)} parts per million. Predicted μ change: ${signed(state.mu)} parts per million.`;
  },
  check() {
    const loss = this.init({ alpha: '-1' });
    const steady = this.init({ alpha: '0' });
    const gain = this.init({ alpha: '1' });
    if (loss.alpha !== -1 || loss.mu !== -38 || steady.mu !== 0 || gain.mu !== 38) {
      throw Error('The dials must preserve the sign and show 38 parts of μ per part of α');
    }
  },
};
