export default {
  title: { en: 'Three newborn universes', vi: 'Ba vũ trụ vừa ra đời' },
  intro: {
    en: 'Change the starting number to assign new limits. The flashes share a ruler and a reference clock. Compare how far they get and how many turns the second clock makes.',
    vi: 'Đổi số khởi đầu để đặt lại các giới hạn. Các chớp sáng dùng chung thước và đồng hồ chuẩn. Hãy so quãng đường mỗi chớp sáng đi được và số vòng quay của kim đồng hồ thứ hai.',
  },
  real: {
    en: ['The fine-structure constant measures the strength of electromagnetism. If its value changes, the ratio of two atomic clock rates can change. Comparing speeds also requires specified rulers and clocks.'],
    vi: ['Hằng số cấu trúc tinh tế cho biết độ mạnh của tương tác điện từ. Nếu nó thay đổi, tỉ số tần số của hai đồng hồ nguyên tử cũng có thể đổi. Muốn so tốc độ, ta cần nói rõ dùng thước và đồng hồ nào.'],
  },
  toy: {
    en: ['We assign the speed limit in ruler divisions per reference tick. The purple dial shows the toy value of the fine-structure constant, α; we make the second clock tick faster for larger α. The rules and units are made up, not derived from a collapse.'],
    vi: ['Ta tự đặt giới hạn tốc độ, tính bằng số vạch thước trên mỗi nhịp chuẩn. Vòng tím chỉ giá trị giả định của hằng số cấu trúc tinh tế, ký hiệu α; ta cho đồng hồ thứ hai chạy nhanh hơn khi α lớn hơn. Cả quy luật lẫn đơn vị đều do ta đặt, không phải tính từ sự co sập.'],
  },
  controls: [
    { id: 'seed', type: 'range', min: 1, max: 99, step: 1, value: 7, label: { en: 'Starting number', vi: 'Số khởi đầu' } },
  ],
  seconds: 8,
  loop: true,
  model({ seed }) {
    const random = () => (seed = (1664525*seed + 1013904223) >>> 0) / 4294967296;
    return ['A','B','C'].map(name => {
      const speed = .3 + .7*random(), strength = random();
      return { name, speed, strength, rate: .5 + strength };
    });
  },
  init(params) { return this.model(params); },
  draw(ctx, worlds, t, lang) {
    const vi = lang === 'vi';
    const mint = '#85e4d4', violet = '#c4adff', gold = '#ffd29b', ink = '#e2e8f5';
    const tau = 2 * Math.PI;
    const elapsed = Math.min(t / 0.9, this.seconds);
    const number = (value, places = 1) => value.toFixed(places).replace('.', vi ? ',' : '.');
    const label = (value, x, y, color = ink, size = 13) => {
      ctx.font = size + 'px system-ui';
      ctx.textAlign = 'center';
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const dot = (x, y, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, tau);
      ctx.fill();
    };
    const arc = (x, y, radius, from, to, color, width) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.arc(x, y, radius, from, to);
      ctx.stroke();
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    label(vi ? 'Đường ánh sáng' : 'Light path', 140, 24, mint, 15);
    label('α', 254, 24, violet, 16);
    label(vi ? 'Đồng hồ 2' : 'Clock 2', 317, 24, gold, 14);

    const readings = worlds.map(({ name, speed, strength, rate }, i) => {
      const y = 63 + 73 * i;
      const planet = ['#457dad', '#9a619e', '#3d8b78'][i];
      const distance = speed * elapsed;
      const turns = rate * elapsed;
      const pulseX = 63 + 19 * distance;
      ctx.fillStyle = '#142235';
      ctx.fillRect(10, y - 24, 340, 66);
      const shade = ctx.createRadialGradient(23, y - 7, 1, 29, y, 17);
      shade.addColorStop(0, planet);
      shade.addColorStop(1, '#172538');
      dot(29, y, 17, shade);
      ctx.strokeStyle = planet;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(29, y, 22, 6, -0.35, 0, tau);
      ctx.stroke();
      dot(27, y - 5, 2, planet);
      dot(36, y + 4, 3, planet);
      label(name, 29, y + 34);

      ctx.fillStyle = '#546884';
      ctx.fillRect(63, y, 152, 1);
      for (let k = 0; k <= 8; k++) ctx.fillRect(63 + 19 * k, y - 5, 1, 11);
      ctx.fillStyle = '#397f85';
      ctx.fillRect(63, y - 1, pulseX - 63, 3);
      const glow = ctx.createRadialGradient(pulseX, y, 1, pulseX, y, 10);
      glow.addColorStop(0, '#85e4d4c0');
      glow.addColorStop(1, '#85e4d400');
      dot(pulseX, y, 10, glow);
      dot(pulseX, y, 3.5, '#e4fff9');
      label(number(distance) + (vi ? ' vạch' : ' div.'), 95, y + 29, mint);
      label((vi ? 'Giới hạn: ' : 'Limit: ') + number(speed, 3), 183, y + 29, mint);

      dot(254, y, 14, '#26223d');
      arc(254, y, 13, -Math.PI / 2, 3 * Math.PI / 2, '#51416e', 2);
      arc(254, y, 13, -Math.PI / 2, tau * strength - Math.PI / 2, violet, 3);
      dot(254, y, 3, violet);
      label(number(strength, 2), 254, y + 29, violet);

      dot(317, y, 19, '#322a2c');
      arc(317, y, 18, 0, tau, gold, 1.5);
      for (let k = 0; k < 4; k++) {
        const a = k * Math.PI / 2;
        dot(317 + 14 * Math.sin(a), y - 14 * Math.cos(a), 1.3, gold);
      }
      const hand = tau * turns;
      ctx.beginPath();
      ctx.moveTo(317, y);
      ctx.lineTo(317 + 12 * Math.sin(hand), y - 12 * Math.cos(hand));
      ctx.stroke();
      dot(317, y, 2, gold);
      label(number(turns) + (vi ? ' vòng' : ' turns'), 317, y + 29, gold);
      return name + ': ' + number(distance) + (vi ? ' vạch, ' : ' divisions, ') + number(turns) + (vi ? ' vòng' : ' turns');
    });
    label((vi ? 'Nhịp chuẩn: ' : 'Reference ticks: ') + number(elapsed), 180, 269, ink, 14);
    const fastest = worlds.reduce((a, b) => a.speed > b.speed ? a : b).name;
    return vi
      ? 'Sau ' + number(elapsed) + ' nhịp chuẩn, số vạch ánh sáng đi được và số vòng quay của kim đồng hồ thứ hai: ' + readings.join('; ') + '. Vũ trụ ' + fastest + ' có giới hạn tốc độ cao nhất.'
      : 'After ' + number(elapsed) + ' reference ticks, light’s distance and turns of the second clock: ' + readings.join('; ') + '. World ' + fastest + ' has the highest speed limit.';
  },
  check() {
    const [a,b] = this.model({ seed: 7 });
    if (a.speed === b.speed || a.speed === this.model({ seed: 8 })[0].speed || (a.rate-b.rate)*(a.strength-b.strength) <= 0) throw Error('Birth rules lost their effect');
  },
};
