export default {
  title: { en: 'How often does the lamp flash?', vi: 'Bao lâu đèn lại lóe sáng?' },
  intro: {
    en: 'Keep one lamp beside you, far from the black hole. Hold the other still at the gold dot. The horizon is at mark 100. Use the slider to move the dot and compare the rhythms you receive. One turn of a hand marks one beat.',
    vi: 'Bạn ở rất xa lỗ đen và đặt một đèn bên cạnh. Đèn kia đứng yên ở chấm vàng. Chân trời nằm ở vạch 100. Dùng thanh trượt để dời chấm vàng rồi so hai nhịp bạn nhận được. Kim quay một vòng là một nhịp.',
  },
  real: {
    en: ['For a stationary lamp outside a nonrotating, uncharged black hole, a very distant observer receives both the flashes and the waves within each flash at a lower rate, by the same factor. The calculation below gives the factor in the limit of a receiver infinitely far away. Locally, light still travels at its usual speed.'],
    vi: ['Nếu đèn đứng yên ngoài lỗ đen không quay, không mang điện, người ở rất xa nhận cả nhịp đèn lẫn nhịp sóng trong mỗi chớp sáng chậm đi theo cùng một tỉ lệ. Phép tính bên dưới cho tỉ lệ đó trong giới hạn máy thu ở xa vô hạn. Ở cạnh đèn, ta vẫn đo được tốc độ ánh sáng như thường.'],
  },
  toy: {
    en: ['The circle marks the horizon, not a photograph. The animation shows the flashes as received far away. The crests mark individual flashes, not crests of light waves. The warmer colour suggests the shift towards red. We leave out travel delays and the motion of a falling lamp. Each move of the slider compares a new pair of steady rhythms.'],
    vi: ['Vòng tròn đánh dấu chân trời, không phải ảnh chụp. Hình minh họa nhịp đèn mà người ở xa nhận được. Mỗi đỉnh trên đường lượn sóng đánh dấu một chớp sáng, không phải một đỉnh sóng ánh sáng. Màu ấm hơn gợi ý ánh sáng dịch về phía đỏ. Hình bỏ qua thời gian truyền và chuyển động của đèn khi rơi. Mỗi lần dời thanh trượt, ta so một cặp nhịp đều mới.'],
  },
  controls: [
    { id: 'mark', type: 'range', min: 101, max: 500, step: 1, value: 125,
      label: { en: 'Lamp radius (horizon at 100)', vi: 'Vạch đặt đèn (chân trời ở 100)' } },
  ],
  seconds: 10,
  loop: true,
  model({ r }) { return { r, rate: Math.sqrt(1 - 1 / r) }; },
  init({ mark }) { return this.model({ r: mark / 100 }); },
  draw(ctx, { r, rate }, t, lang) {
    const vi = lang === 'vi', turn = Math.PI * 2;
    const mint = '#85e4d4', gold = '#ffcc85', ink = '#e2e8f6', violet = '#c6b8ff';
    const number = n => n.toFixed(1).replace('.', vi ? ',' : '.');
    const label = (text, x, y, color, align = 'left', size = 14) => {
      ctx.fillStyle = color;
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = align;
      ctx.fillText(text, x, y);
    };
    const line = (x, y, u, v, color, width = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(u, v);
      ctx.stroke();
    };
    const disc = (x, y, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, turn);
      ctx.fill();
    };
    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    for (let i = 1; i <= 48; i++) {
      disc((i * 107) % 357, 4 + (i * i * 31) % 70, i % 4 ? 0.6 : 1, '#526684');
    }

    // Radius marks, not a view through a telescope. The dot is the source.
    const x = 60 + 43 * r;
    disc(60, 56, 51, '#1b233d');
    disc(60, 56, 47, '#353555');
    disc(60, 56, 44, violet);
    disc(60, 56, 42, '#02060d');
    label(vi ? 'Chân trời' : 'Horizon', 60, 51, violet, 'center', 13);
    label('100', 60, 72, ink, 'center', 16);
    line(103, 56, 275, 56, '#7788a8');
    for (let i = 2; i <= 5; i++) line(60 + i * 43, 51, 60 + i * 43, 61, ink);
    line(x, 33, x, 56, gold);
    disc(x, 56, 4, gold);
    const flash = (1 - (t * rate) % 1) ** 5;
    ctx.globalAlpha = flash / 2;
    disc(x, 20, 18, gold);
    ctx.globalAlpha = 1;
    disc(x, 20, 10, '#a56440');
    disc(x, 20, 8, gold);
    disc(x, 19, 4 + 3 * flash, '#fff7d9');
    line(x - 5, 30, x + 5, 30, '#91a6c7', 4);
    line(x - 4, 34, x + 4, 34, '#91a6c7', 2);
    label((vi ? 'Đèn ở vạch ' : 'Lamp at ') + Math.round(r * 100), 341, 87, gold, 'right', 16);
    line(16, 114, 344, 114, '#33425b');

    // Each crest and each sweep of a hand mark the same received beat.
    const row = (y, speed, color, name) => {
      const ticks = t * speed, angle = turn * ticks;
      disc(46, y, 29, '#26374b');
      disc(46, y, 27, '#101b2b');
      for (let i = 0; i < 12; i++) {
        const a = i * turn / 12;
        disc(46 + 23 * Math.sin(a), y - 23 * Math.cos(a), i % 3 ? 1 : 2, color);
      }
      ctx.globalAlpha = (1 - ticks % 1) ** 5 / 2;
      disc(46, y, 21, color);
      ctx.globalAlpha = 1;
      line(46, y, 46 + 20 * Math.sin(angle), y - 20 * Math.cos(angle), color, 3);
      disc(46, y, 4, ink);
      label(name, 91, y - 14, color);
      label(number(ticks) + (vi ? ' vòng' : ' turns'), 342, y - 14, ink, 'right');
      line(91, y + 11, 342, y + 11, '#33425b');
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let u = 0; u <= 251; u++) {
        const v = y + 11 - 14 * Math.cos(turn * speed * (t - u / 43));
        if (u === 0) ctx.moveTo(91, v);
        else ctx.lineTo(91 + u, v);
      }
      ctx.stroke();
      for (let u = (ticks % 1) * 43 / speed; u <= 251; u += 43 / speed) {
        disc(91 + u, y - 3, 3, ink);
      }
    };
    row(155, 1, mint, vi ? 'Đèn cạnh bạn' : 'Lamp beside you');
    line(16, 195, 344, 195, '#33425b');
    const tint = [255, 148, 115].map((v, i) => Math.round(v + rate * ([133, 228, 212][i] - v)));
    row(235, rate, 'rgb(' + tint.join(',') + ')', vi ? 'Đèn gần lỗ đen' : 'Lamp near the hole');
    const pct = number(100 * rate);
    return vi
      ? `Ở xa, bạn đo được nhịp đèn và tần số ánh sáng bằng ${pct}% so với lúc phát. Trong lúc kim đồng hồ bên bạn quay ${number(t)} vòng, bạn thấy kim đồng hồ trên đèn kia quay ${number(t * rate)} vòng.`
      : `You receive the flashes and the light waves at ${pct}% of their original rates. While your clock’s hand makes ${number(t)} turns, you see the other lamp’s clock hand make ${number(t * rate)} turns.`;
  },
  check() {
    if (this.model({ r: 4 / 3 }).rate !== 0.5 || this.model({ r: 1 }).rate !== 0) throw Error('Wrong Schwarzschild factor');
    if (Math.round(100 * this.init({ mark: 125 }).rate) !== 45) throw Error('Lamp example');
  },
};
