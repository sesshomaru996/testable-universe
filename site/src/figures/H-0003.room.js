export default {
  title: { en: 'A tape measure to the lamp', vi: 'Căng thước dây đến bóng đèn' },
  intro: {
    en: 'Follow the coloured steps along the room, across the floor and up to the lamp. The gold tape runs straight from the corner to the lamp. Move the lamp to change the last step.',
    vi: 'Theo các vạch màu để đi dọc phòng, đi ngang qua sàn rồi lên đến đèn. Vạch vàng là thước dây kéo thẳng từ góc sàn đến đèn. Đổi độ cao của đèn để thay đổi chặng cuối.',
  },
  real: {
    en: ['The three steps are at right angles to one another. Add their squares, then take the square root to get the length of the tape.'],
    vi: ['Ba hướng đi vuông góc từng đôi một. Cộng bình phương độ dài ba chặng rồi lấy căn bậc hai, ta được chiều dài thước dây.'],
  },
  toy: {
    en: ['The lengths are made up and the room is flat. The drawing squashes a room onto a screen, so the angles and lengths on screen are not the ones you would measure in the room.'],
    vi: ['Các độ dài do ta chọn làm ví dụ và ta coi căn phòng là phẳng. Khi vẽ căn phòng lên màn hình, ta không giữ nguyên các góc và độ dài đo trong phòng.'],
  },
  controls: [
    { id: 'height', type: 'range', min: 1, max: 4, step: 1, value: 2, label: { en: 'Lamp height (m)', vi: 'Độ cao của đèn (m)' } },
  ],
  seconds: 6,
  loop: true,
  init({ height }) {
    const along = 1, across = 2;
    return { along, across, height, tape: Math.hypot(along, across, height) };
  },
  draw(ctx, { along, across, height, tape }, t, lang) {
    const vi = lang === 'vi';
    const mint = '#85e4d4', blue = '#9fceff', violet = '#bdacff', gold = '#f6bf94';
    const project = (x, y, z = 0) => [55 + 38 * x + 59 * y, 178 - 18 * x + 12 * y - 25 * z];
    const origin = project(0, 0);
    const corner = project(along, 0);
    const foot = project(along, across);
    const lamp = project(along, across, height);
    const ceiling = 4.7;
    const steps = [origin, corner, foot, lamp];
    const colors = [mint, blue, violet];
    const line = (from, to, color, width = 1, dash = []) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(...from);
      ctx.lineTo(...to);
      ctx.stroke();
      ctx.setLineDash([]);
    };
    const face = (points, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      for (const point of points.slice(1)) ctx.lineTo(...point);
      ctx.closePath();
      ctx.fill();
    };
    const dot = ([x, y], radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fill();
    };
    const label = (value, x, y, color, size = 14, align = 'left') => {
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    face([origin, project(2, 0), project(2, 0, ceiling), project(0, 0, ceiling)], '#202b41');
    face([project(2, 0), project(2, 3), project(2, 3, ceiling), project(2, 0, ceiling)], '#293953');
    face([origin, project(2, 0), project(2, 3), project(0, 3)], '#213641');
    for (const y of [0.5, 1, 1.5, 2, 2.5]) {
      line(project(0, y), project(2, y), '#36505c');
    }
    line(origin, project(0, 3), '#53647a');
    line(project(0, 3), project(2, 3), '#53647a');
    line(project(2, 0), project(2, 0, ceiling), '#53647a');

    // A small window makes the back wall's orientation visible.
    face([project(2, 1.65, 2), project(2, 2.72, 2), project(2, 2.72, 3.6), project(2, 1.65, 3.6)], '#142033');
    face([project(2, 1.73, 2.12), project(2, 2.64, 2.12), project(2, 2.64, 3.48), project(2, 1.73, 3.48)], '#446d88');
    line(project(2, 2.2, 2.12), project(2, 2.2, 3.48), '#142033', 2);
    line(project(2, 1.73, 2.8), project(2, 2.64, 2.8), '#142033', 2);

    const [lampX, lampY] = lamp;
    line(project(along, across, ceiling), [lampX, lampY - 12], '#a0afc3', 1.5);
    for (const [i, color] of colors.entries()) {
      line(steps[i], steps[i + 1], color, 2.5);
    }
    line(origin, lamp, gold, 2, [6, 4]);
    dot(origin, 4, gold);
    dot(corner, 3, mint);
    dot(foot, 3, blue);

    dot(lamp, 10, '#624b39');
    dot(lamp, 5, gold);
    face([[lampX - 6, lampY - 13], [lampX + 6, lampY - 13], [lampX + 11, lampY - 3], [lampX - 11, lampY - 3]], '#b7786b');
    line([lampX - 11, lampY - 3], [lampX + 11, lampY - 3], '#e2a793');

    const phase = Math.min(3, 3 * t / (this.seconds * 0.82));
    const leg = Math.min(2, Math.floor(phase));
    const progress = phase - leg;
    const from = steps[leg], to = steps[leg + 1];
    const trace = from.map((coord, i) => coord + (to[i] - coord) * progress);
    dot(trace, 4, '#f2f6f8');
    label(vi ? 'Góc sàn' : 'Floor corner', 21, 204, '#d8dfed', 13);
    label(vi ? 'Đèn' : 'Lamp', lampX - 17, lampY - 15, gold, 13, 'right');

    line([15, 216], [345, 216], '#29364a');
    const names = vi ? ['Dọc', 'Ngang', 'Lên'] : ['Along', 'Across', 'Up'];
    [along, across, height].forEach((distance, i) => {
      label(`${names[i]} ${distance} m`, 65 + i * 115, 239, colors[i], 14, 'center');
    });
    const length = String(Number(tape.toFixed(2))).replace('.', vi ? ',' : '.');
    label((vi ? 'Số đo thước dây: ' : 'Tape length: ') + length + ' m', 180, 266, gold, 16, 'center');
    return vi
      ? `Đi dọc ${along} m, sang ngang ${across} m, rồi lên ${height} m. Từ góc sàn đến đèn theo đường thẳng là khoảng ${length} m.`
      : `Go ${along} m along, ${across} m across, then ${height} m up. The straight line from floor corner to lamp is about ${length} m.`;
  },
  check() {
    const example = this.init({ height: 2 });
    if (example.tape !== 3) throw Error('The article’s room must give a 3 m diagonal');
    for (const height of [1, 4]) {
      const { along, across, tape } = this.init({ height });
      if (Math.abs(tape ** 2 - along ** 2 - across ** 2 - height ** 2) > 1e-9) {
        throw Error('The squared tape length must equal the sum of the squared steps');
      }
    }
  },
};
