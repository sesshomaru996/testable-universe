export default {
  title: { en: 'A launch from a moving ship', vi: 'Phóng tàu thăm dò từ một con tàu đang bay' },
  intro: {
    en: 'Set both speeds as fractions of light speed c. Press Start to follow one second of motion by shore clocks. At u = 1 the ship sends light instead.',
    vi: 'Chọn hai tốc độ theo tỉ lệ so với tốc độ ánh sáng c. Bấm Chạy để xem tàu thăm dò đi được bao xa trong một giây theo đồng hồ trên bờ. Khi u = 1, tàu mẹ phát ánh sáng.',
  },
  real: {
    en: ['For motion along one line, compare u + v with (u + v)/(1 + uv). The second rule keeps light in vacuum at c.'],
    vi: ['Khi cả hai đi trên một đường thẳng, ta so u + v với (u + v)/(1 + uv). Theo quy tắc sau, ánh sáng trong chân không luôn đi với tốc độ c.'],
  },
  toy: {
    en: ['You choose the speeds. Both rows describe the same launch, ignoring gravity. The Galileo row extrapolates the everyday rule beyond its useful range.'],
    vi: ['Ta tự chọn tốc độ và bỏ qua hấp dẫn. Hai hàng cùng mô tả một lần phóng. Hàng Galileo áp dụng cách cộng quen thuộc cả ở tốc độ cao, khi cách ấy không còn chính xác.'],
  },
  controls: [
    { id: 'v', type: 'range', min: 0, max: 0.95, step: 0.05, value: 0.6, label: { en: 'Ship relative to shore (v)', vi: 'Tàu mẹ so với bờ (v)' } },
    { id: 'u', type: 'range', min: 0, max: 1, step: 0.05, value: 0.6, label: { en: 'Probe relative to ship (u)', vi: 'Tàu thăm dò so với tàu mẹ (u)' } },
  ],
  seconds: 5,
  model({ u, v }) {
    return { galileo: u + v, einstein: (u + v) / (1 + u * v) };
  },
  init(params) { return this.model(params); },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', progress = t / this.seconds;
    const speed = n => n.toFixed(3).replace('.', vi ? ',' : '.') + ' c';
    ctx.font = '14px system-ui';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#cbd1e4';
    ctx.fillText(vi ? 'Quãng đường từ lúc phóng (giây ánh sáng)' : 'Distance since launch (light-seconds)', 180, 24);
    for (let i = 0; i <= 4; i++) {
      const x = 24 + i * 78;
      ctx.fillStyle = i === 2 ? '#f6bf94' : '#45536b';
      ctx.fillRect(x, 84, 1, 50);
      ctx.fillRect(x, 180, 1, 36);
      ctx.fillStyle = '#cbd1e4';
      ctx.fillText(String(i / 2).replace('.', vi ? ',' : '.'), x, 237);
    }
    const row = (label, value, y, color) => {
      ctx.fillStyle = color;
      ctx.textAlign = 'left';
      ctx.fillText(label, 24, y - 26);
      ctx.textAlign = 'right';
      ctx.fillText(speed(value), 336, y - 26);
      const width = 156 * value;
      ctx.fillStyle = '#354257';
      ctx.fillRect(24, y - 4, width, 8);
      ctx.fillStyle = color;
      ctx.fillRect(24, y - 4, width * progress, 8);
      ctx.beginPath();
      ctx.arc(24 + width * progress, y, 6, 0, 2 * Math.PI);
      ctx.fill();
    };
    row('Galileo', m.galileo, 98, '#bdacff');
    row('Einstein', m.einstein, 192, '#85e4d4');
    ctx.fillStyle = '#f6bf94';
    ctx.textAlign = 'center';
    ctx.fillText(vi ? 'Vạch vàng: một giây ánh sáng' : 'Gold line: one light-second', 180, 264);
    const values = 'Galileo: ' + speed(m.galileo) + ' · Einstein: ' + speed(m.einstein);
    return (vi ? 'Tốc độ so với bờ. ' : 'Speed relative to shore. ') + values;
  },
  check() {
    const example = this.model({ u: 0.6, v: 0.6 });
    if (!(example.galileo === 6 / 5 && Math.abs(example.einstein - 15 / 17) < 1e-12)) throw Error('Launch example');
    for (const v of [0, 0.25, 0.95]) {
      if (this.model({ u: 1, v }).einstein !== 1 || this.model({ u: 0, v }).einstein !== v) throw Error('Light or stationary payload');
    }
  },
};
