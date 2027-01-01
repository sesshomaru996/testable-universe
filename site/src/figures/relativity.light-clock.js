export default {
  title: { en: 'Same light, longer path', vi: 'Ánh sáng đi đường dài hơn' },
  intro: {
    en: 'The left clock stays on the platform; the right one rides the train. The picture runs by platform time. Each trip from one mirror to the other counts as one tick. Increase the train’s speed to see the diagonal grow.',
    vi: 'Đồng hồ bên trái ở sân ga, đồng hồ bên phải ở trên tàu. Hình chạy theo giờ sân ga; mỗi lượt ánh sáng đi từ gương này sang gương kia tính là một nhịp. Tăng tốc độ tàu để xem đường chéo dài thêm.',
  },
  real: {
    en: ['Light has the same speed on both paths. When the train moves, the light’s first leg on the train is the diagonal of a right triangle as measured from the platform.'],
    vi: ['Ánh sáng truyền nhanh như nhau trên hai đường. Khi tàu chạy, đường đi của xung sáng ở lượt đầu là cạnh huyền của tam giác vuông nếu đo từ sân ga.'],
  },
  toy: {
    en: ['The mirrors are four light-seconds apart (four seconds of light travel), so the sides are 3, 4 and 5 at three fifths of light speed. The animation replays the train clock’s first round trip.'],
    vi: ['Ta đặt hai gương cách nhau 4 giây ánh sáng, tức quãng đường ánh sáng đi trong 4 giây. Khi tàu chạy bằng ba phần năm tốc độ ánh sáng, ba cạnh dài 3, 4 và 5 giây ánh sáng. Hình lặp lại lượt đi và về đầu tiên của xung sáng trên tàu.'],
  },
  controls: [
    { id: 'v', type: 'range', min: 0, max: 75, step: 1, value: 60, label: { en: 'Train speed (% of light speed)', vi: 'Tốc độ tàu (% tốc độ ánh sáng)' } },
  ],
  seconds: 7,
  loop: true,
  model({ v }) {
    const speed = v / 100; // light-seconds per second
    const height = 4;
    const gamma = 1 / Math.sqrt(1 - speed ** 2);
    const diagonal = height * gamma; // also the time in seconds at light speed
    const sideways = speed * diagonal;
    return { height, gamma, diagonal, sideways };
  },
  init(params) { return this.model(params); },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi';
    const mint = '#85e4d4', gold = '#f6bf94', violet = '#bdacff', ink = '#cbd1e4';
    const number = n => n.toFixed(2).replace(/\.?0+$/, '').replace('.', vi ? ',' : '.');
    const gamma = m.gamma.toFixed(3).replace('.', vi ? ',' : '.');
    const now = Math.min(1, t / (this.seconds * 0.82)) * 2 * m.diagonal;
    const restLegs = now / m.height, movingLegs = now / m.diagonal;
    const pulseHeight = legs => 1 - Math.abs(legs % 2 - 1);
    const top = 81, base = 161, start = 146, rest = 60;
    const step = m.sideways * 20, moving = start + step * movingLegs;
    const label = (value, x, y, color = ink, size = 14, align = 'left') => {
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const line = (x1, y1, x2, y2, color, width, dash = []) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.setLineDash([]);
    };
    const mirrors = (x, color) => {
      ctx.fillStyle = '#1a283a';
      ctx.fillRect(x - 13, top, 26, base - top);
      for (const y of [top, base]) line(x - 13, y, x + 13, y, color, 3);
    };
    const pulse = (x, legs, color) => {
      const y = base - (base - top) * pulseHeight(legs);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    line(119, 17, 119, 178, '#29364a', 1);
    label(vi ? 'Sân ga' : 'Platform', rest, 25, mint, 16, 'center');
    label(vi ? 'Trên tàu' : 'On the train', 238, 25, gold, 16, 'center');
    const ticks = legs => {
      const n = Math.floor(legs);
      return vi ? `${n} nhịp` : `${n} ${n === 1 ? 'tick' : 'ticks'}`;
    };
    label(ticks(restLegs), rest, 50, ink, 14, 'center');
    label(ticks(movingLegs), 238, 50, ink, 14, 'center');
    mirrors(rest, mint);
    pulse(rest, restLegs, mint);

    // First outbound triangle, followed by the return leg.
    const horizontal = start + step;
    line(horizontal, top, start + 2 * step, base, '#465473', 2, [4, 4]);
    mirrors(moving, gold);
    line(start, base, horizontal, base, violet, 2);
    line(horizontal, base, horizontal, top, mint, 2, [4, 4]);
    line(start, base, horizontal, top, gold, 2);
    if (step >= 12) {
      line(horizontal - 9, base, horizontal - 9, base - 9, ink, 1);
      line(horizontal - 9, base - 9, horizontal, base - 9, ink, 1);
    }
    // Keep the moving pulse above the triangle on both legs.
    pulse(moving, movingLegs, gold);

    line(18, 189, 342, 189, '#29364a', 1);
    const sideNames = vi ? ['Ngang', 'Đứng', 'Chéo'] : ['Sideways', 'Up', 'Diagonal'];
    const sideValues = [m.sideways, m.height, m.diagonal];
    for (const [i, color] of [violet, mint, gold].entries()) {
      label(`${sideNames[i]}  ${number(sideValues[i])}`, 60 + 120 * i, 214, color, 14, 'center');
    }
    label(vi ? 'Độ dài cạnh tính bằng giây ánh sáng' : 'Side lengths in light-seconds', 180, 236, ink, 13, 'center');
    label(vi ? `Nhịp trên tàu dài gấp ${gamma} lần` : `Train tick takes ${gamma}× as long`, 180, 262, gold, 15, 'center');
    const time = number(m.diagonal);
    return vi
      ? `Theo giờ sân ga, mỗi nhịp trên tàu mất ${time} giây, mỗi nhịp ở sân ga mất ${number(m.height)} giây. Tỉ số hai thời gian (γ) là ${gamma}.`
      : `By platform clocks, a train tick takes ${time} seconds and a platform tick takes ${number(m.height)} seconds. The ratio (γ) is ${gamma}.`;
  },
  check() {
    const still = this.model({ v: 0 });
    const example = this.model({ v: 60 });
    if (still.gamma !== 1 || still.diagonal !== still.height || still.sideways !== 0) throw Error('Clocks at rest must tick together');
    if (example.gamma !== 5 / 4 || example.sideways !== 3 || example.diagonal !== 5) throw Error('The light-clock example must give a 3–4–5 triangle');
    for (const v of [1, 35, 60, 75]) {
      const { height, diagonal, sideways } = this.model({ v });
      if (Math.abs(diagonal ** 2 - sideways ** 2 - height ** 2) > 1e-10) throw Error('The moving pulse must follow the Pythagorean path');
    }
  },
};
