export default {
  title: { en: 'A launch from a moving ship', vi: 'Phóng tàu thăm dò từ một tàu mẹ đang bay' },
  intro: {
    en: 'Choose each speed as a percentage of light speed (c). Both rows show the same one second after launch by shore clocks. The ruler is in light-seconds: one light-second is how far light goes in a vacuum in one second. Press Start if the figure is paused. At a probe setting of 100%, the ship sends light instead.',
    vi: 'Chọn mỗi tốc độ theo phần trăm tốc độ ánh sáng (c). Cả hai hàng đều cho thấy chuyển động trong một giây sau khi phóng, theo đồng hồ trên bờ. Thước chia theo giây ánh sáng: một giây ánh sáng là quãng đường ánh sáng đi được trong một giây ở chân không. Nếu hình đang dừng, bấm Chạy. Nếu chọn 100% cho tàu thăm dò, tàu mẹ sẽ phát ánh sáng thay vì phóng tàu thăm dò.',
  },
  real: {
    en: ['Let u be the probe’s speed relative to the ship and v the ship’s speed relative to shore, both as fractions of light speed. For a launch straight ahead, compare u + v with (u + v)/(1 + uv). The second rule keeps light in vacuum at c.'],
    vi: ['Gọi u là tốc độ tàu thăm dò so với tàu mẹ, còn v là tốc độ tàu mẹ so với bờ, đều tính theo tỉ lệ với tốc độ ánh sáng. Khi phóng thẳng về phía trước, ta so u + v với (u + v)/(1 + uv). Theo quy tắc sau, ánh sáng trong chân không đi với tốc độ c.'],
  },
  toy: {
    en: ['The speeds are yours to choose, and we ignore gravity. Galileo’s row extends the everyday rule beyond its useful range. The trail marks distance, not the shape or size of the spacecraft.'],
    vi: ['Ta tự chọn tốc độ và bỏ qua hấp dẫn. Hàng Galileo áp dụng cách cộng quen thuộc cả ở tốc độ cao, khi cách ấy không còn chính xác. Vệt phía sau đánh dấu quãng đường, không biểu thị hình dạng hay kích thước tàu.'],
  },
  controls: [
    { id: 'shipPercent', type: 'range', min: 0, max: 95, step: 5, value: 60, label: { en: 'Ship relative to shore (%)', vi: 'Tàu mẹ so với bờ (%)' } },
    { id: 'probePercent', type: 'range', min: 0, max: 100, step: 5, value: 60, label: { en: 'Probe relative to ship (%)', vi: 'Tàu thăm dò so với tàu mẹ (%)' } },
  ],
  seconds: 5,
  loop: true,
  model({ u, v }) {
    return { galileo: u + v, einstein: (u + v) / (1 + u * v) };
  },
  init({ shipPercent, probePercent }) {
    const u = probePercent / 100;
    const v = shipPercent / 100;
    return { ...this.model({ u, v }), v, light: u === 1 };
  },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi';
    const mint = '#85e4d4', lilac = '#bdacff', gold = '#f6cd91', ink = '#d7e1ef';
    const progress = Math.min(1, t / (this.seconds * 0.76));
    const X = distance => 32 + 148 * distance;
    const number = n => String(Number(n.toFixed(3))).replace('.', vi ? ',' : '.');
    const speed = value => {
      const rounded = Number(value.toFixed(3));
      const prefix = Math.abs(value - rounded) < 1e-12 ? '' : '≈ ';
      return prefix + number(rounded) + ' × c';
    };

    const label = (value, x, y, size, color = ink, align = 'left') => {
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const line = (x1, y1, x2, y2, color, width = 1) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    };
    const ship = (x, y) => {
      ctx.fillStyle = '#546883';
      ctx.beginPath();
      ctx.moveTo(x - 13, y - 4);
      ctx.lineTo(x - 6, y - 4);
      ctx.lineTo(x - 3, y - 8);
      ctx.lineTo(x + 5, y - 8);
      ctx.lineTo(x + 14, y);
      ctx.lineTo(x + 6, y + 5);
      ctx.lineTo(x - 13, y + 5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#b5c8df';
      ctx.fillRect(x - 1, y - 5, 5, 3);
    };
    const payload = (x, y, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      if (m.light) {
        ctx.moveTo(x, y - 7);
        ctx.lineTo(x + 5, y);
        ctx.lineTo(x, y + 7);
        ctx.lineTo(x - 5, y);
      } else {
        ctx.moveTo(x - 10, y - 6);
        ctx.lineTo(x - 3, y - 3);
        ctx.lineTo(x + 2, y - 3);
        ctx.lineTo(x + 10, y);
        ctx.lineTo(x + 2, y + 3);
        ctx.lineTo(x - 3, y + 3);
        ctx.lineTo(x - 10, y + 6);
      }
      ctx.closePath();
      ctx.fill();
    };

    const sky = ctx.createLinearGradient(0, 0, 0, 280);
    sky.addColorStop(0, '#18263d');
    sky.addColorStop(1, '#0c131e');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 360, 280);

    label(vi ? 'Nhìn từ bờ' : 'View from shore', 18, 27, 17);
    label(`${number(progress)} s`, 342, 27, 15, gold, 'right');
    for (const [name, value, y, color] of [
      ['Galileo', m.galileo, 91, lilac],
      ['Einstein', m.einstein, 177, mint],
    ]) {
      ctx.fillStyle = '#112034';
      ctx.fillRect(16, y - 49, 328, 78);
      label(name, 27, y - 26, 16, color);
      label(speed(value), 333, y - 26, 16, color, 'right');
      line(X(0), y, X(2), y, '#354761');
      line(X(1), y - 15, X(1), y + 21, gold);
      const end = X(value * progress);
      line(X(0), y, end, y, color, 2);
      ship(X(m.v * progress), y + 17);
      payload(end, y, color);
    }

    const ruler = 219;
    line(X(0), ruler, X(2), ruler, '#41516b');
    for (const distance of [0, 0.5, 1, 1.5, 2]) {
      const color = distance === 1 ? gold : ink;
      line(X(distance), ruler - 4, X(distance), ruler + 4, color);
      label(number(distance), X(distance), 241, 13, color, 'center');
    }
    label(vi ? 'Quãng đường (giây ánh sáng) · Vạch vàng: 1' : 'Distance (light-seconds) · Gold mark: 1', 180, 266, 14, gold, 'center');

    return vi
      ? `Tốc độ so với bờ: Galileo ${speed(m.galileo)}, Einstein ${speed(m.einstein)}. Biểu tượng nhỏ phía dưới là tàu mẹ; phía trên là ${m.light ? 'xung sáng' : 'tàu thăm dò'}.`
      : `Speed relative to shore: Galileo ${speed(m.galileo)}, Einstein ${speed(m.einstein)}. The small shape below is the ship; the shape above is ${m.light ? 'the light pulse' : 'the probe'}.`;
  },
  check() {
    const example = this.model({ u: 0.6, v: 0.6 });
    if (!(example.galileo === 6 / 5 && Math.abs(example.einstein - 15 / 17) < 1e-12)) throw Error('Launch example');
    for (const v of [0, 0.25, 0.95]) {
      if (this.model({ u: 1, v }).einstein !== 1 || this.model({ u: 0, v }).einstein !== v) throw Error('Light or stationary payload');
    }
    const defaults = Object.fromEntries(this.controls.map(({ id, value }) => [id, value]));
    const { galileo, einstein } = this.init(defaults);
    if (galileo !== example.galileo || einstein !== example.einstein) throw Error('The sliders must start at the article’s launch speeds');
  },
};
