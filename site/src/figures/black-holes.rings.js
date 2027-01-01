export default {
  title: { en: 'How wide does a ring look?', vi: 'Nhìn từ xa, vành rộng bao nhiêu?' },
  intro: {
    en: 'Follow the angle at the eye as a hoop moves away and back. Try a larger hoop. Below, the two rings are drawn at the same angular scale, with diameters in microarcseconds.',
    vi: 'Quan sát góc ở mắt khi chiếc vòng ra xa rồi lại về gần. Thử đổi sang vòng lớn hơn. Hai vành sáng bên dưới dùng cùng một tỉ lệ xích, với đường kính tính bằng micro giây cung.',
  },
  real: {
    en: ['The angle between the two lines of sight gives the apparent diameter. The ring diameters and their uncertainties come from the EHT measurements cited above.'],
    vi: ['Góc giữa hai đường ngắm cho ta đường kính biểu kiến. Đường kính và độ bất định của hai vành lấy từ các phép đo của EHT dẫn ở trên.'],
  },
  toy: {
    en: ['The moving hoop shows the geometry from the side, at much larger angles. It does not represent either source. The rings are drawings, not telescope images. The quoted diameters run across the middle of the drawn bands; their colour, thickness and brightness pattern are invented.'],
    vi: ['Trong hình, ta nhìn chiếc vòng từ bên cạnh và dùng góc lớn hơn rất nhiều. Vòng không tượng trưng cho nguồn sáng nào trong hai nguồn đang xét. Hai vành là hình vẽ, không phải ảnh chụp. Số đo đường kính ứng với đường nối từ giữa dải sáng bên này qua tâm đến giữa dải sáng bên kia. Màu sắc, bề dày và các chỗ sáng tối là do ta tự chọn.'],
  },
  controls: [
    { id: 'large', type: 'checkbox', value: false, label: { en: 'Use a larger hoop', vi: 'Đổi sang vòng lớn hơn' } },
  ],
  seconds: 8,
  loop: true,
  model({ large }) {
    return {
      radius: large ? 40 : 25,
      rings: [
        { name: 'Sgr A*', diameter: 518 / 10, uncertainty: 23 / 10 },
        { name: 'M87', diameter: 42, uncertainty: 3 },
      ],
    };
  },
  init(params) { return this.model(params); },
  sightAngle(radius, distance) { return 2 * Math.atan(radius / distance); },
  draw(ctx, { radius, rings }, t, lang) {
    const vi = lang === 'vi', turn = Math.PI * 2;
    const gold = '#ffcb7d', mint = '#85e4d4', ink = '#e2e8f6';
    const label = (text, x, y, color, size = 14) => {
      ctx.font = `${size}px system-ui`;
      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.fillText(text, x, y);
    };
    const disc = (x, y, r, color) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, turn);
      ctx.fillStyle = color;
      ctx.fill();
    };
    const number = n => String(n).replace('.', vi ? ',' : '.');
    const width = ring => number(ring.diameter) + ' ± ' + number(ring.uncertainty);
    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);

    // Show the two sight lines in a plane through the hoop's diameter.
    const eye = 41, y = 53;
    const d = 187 - 91 * Math.cos(turn * t / this.seconds);
    const angle = this.sightAngle(radius, d) / 2;
    ctx.beginPath();
    ctx.moveTo(eye, y);
    ctx.lineTo(eye + d, y - radius);
    ctx.lineTo(eye + d, y + radius);
    ctx.closePath();
    ctx.fillStyle = '#143444';
    ctx.fill();
    ctx.strokeStyle = mint;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(eye, y, 71, -angle, angle);
    ctx.strokeStyle = gold;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(eye + d, y, 6, radius, 0, 0, turn);
    ctx.strokeStyle = gold;
    ctx.lineWidth = 3;
    ctx.stroke();
    for (const side of [-1, 1]) disc(eye + d, y + side * radius, 4, '#fff4df');
    disc(27, y, 15, '#ccd8e7');
    disc(34, y, 10, '#548b9d');
    disc(37, y, 6, '#0b131e');
    disc(38, y - 3, 2, '#fff4df');
    label(vi ? 'Mắt' : 'Eye', 28, 89, ink);
    label(vi ? 'Góc' : 'Angle', 95, 103, gold);
    label(vi ? 'Vòng' : 'Hoop', eye + d, 114, gold);

    ctx.fillStyle = '#33425b';
    ctx.fillRect(15, 122, 330, 1);
    label(vi ? 'Đường kính biểu kiến (micro giây cung)' : 'Apparent diameter (microarcseconds)', 180, 142, ink);
    rings.forEach((ring, i) => {
      const x = 92 + 176 * i, cy = 194;
      const r = ring.diameter * 0.65;
      disc(x, cy, r, '#02060d');
      // The middle of the bright band marks the quoted diameter.
      for (const [weight, color] of [[0.58, '#532936'], [0.42, '#a53f30'], [0.27, '#eb7038'], [0.14, '#ffb959']]) {
        ctx.beginPath();
        ctx.arc(x, cy, r, 0, turn);
        ctx.strokeStyle = color;
        ctx.lineWidth = weight * r;
        ctx.stroke();
      }
      for (let k = 0; k < 60; k++) {
        const a = turn * k / 60;
        const heat = (1 + Math.sin(a - i)) / 2;
        ctx.beginPath();
        ctx.arc(x, cy, r, a, a + turn / 60);
        ctx.strokeStyle = `rgba(255,234,166,${heat})`;
        ctx.lineWidth = 1 + 5 * heat;
        ctx.stroke();
      }
      label(ring.name, x, 254, ink);
      label(width(ring), x, 274, gold, 16);
    });
    const sizes = rings.map(ring => ring.name + ': ' + width(ring)).join('; ');
    return vi
      ? `Cùng một chiếc vòng, càng xa mắt thì góc càng nhỏ. ${sizes} (micro giây cung).`
      : `The same hoop spans a smaller angle further away. ${sizes} (microarcseconds).`;
  },
  check() {
    const small = this.model({ large: false }), big = this.model({ large: true });
    const angle = this.sightAngle(small.radius, 100);
    if (!(angle > this.sightAngle(small.radius, 200) && angle < this.sightAngle(big.radius, 100) &&
          angle > this.sightAngle(big.radius, 200))) throw Error('Apparent size must depend on distance as well as diameter');
  },
};
