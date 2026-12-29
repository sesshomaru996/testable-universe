export default {
  title: { en: 'A satellite clock against a ground clock', vi: 'So đồng hồ vệ tinh với đồng hồ dưới đất' },
  intro: {
    en: 'Start at GPS altitude, then try 400 km. Press Start to accumulate the difference over a day. Left means behind, right means ahead.',
    vi: 'Thử ở độ cao của vệ tinh GPS rồi hạ xuống 400 km. Bấm Chạy để xem độ lệch tích lũy trong một ngày. Bên trái là chậm, bên phải là nhanh.',
  },
  real: {
    en: ['In the weak-field approximation, the clock gains time from height and loses time from orbital motion. We add the two signed changes.'],
    vi: ['Khi trường hấp dẫn yếu, ta có thể tính gần đúng bằng cách lấy phần thời gian đồng hồ chạy nhanh thêm nhờ độ cao trừ đi phần bị chậm do chuyển động trên quỹ đạo.'],
  },
  toy: {
    en: ['Circular orbit around a spherical, nonrotating Earth. No clock corrections. The animation compresses a day into seconds.'],
    vi: ['Ta cho vệ tinh bay tròn quanh Trái Đất hình cầu không tự quay, chưa hiệu chỉnh đồng hồ và tua nhanh một ngày còn vài giây.'],
  },
  controls: [
    { id: 'h', type: 'range', min: 200, max: 40000, step: 100, value: 20200, label: { en: 'Altitude (km)', vi: 'Độ cao (km)' } },
  ],
  seconds: 6,
  model({ h }) {
    const R = 6378, r = R + h; // km
    const scale = 398600 * 86400e6 / 299792.458 ** 2; // GM × microseconds per day / c²
    const motion = -scale / (2 * r);
    const gravity = scale * (1 / R - 1 / r);
    return { motion, gravity, net: motion + gravity };
  },
  init(params) { return this.model(params); },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', fraction = t / this.seconds;
    const signed = n => (n > 0 ? '+' : '') + n.toFixed(2).replace('.', vi ? ',' : '.');
    const labels = vi ? ['Tốc độ', 'Hấp dẫn', 'Tổng cộng'] : ['Speed', 'Gravity', 'Net'];
    const values = [m.motion, m.gravity, m.net];
    const colors = ['#bdacff', '#f6bf94', '#85e4d4'];
    const zero = 130, scale = 3.6;
    ctx.font = '14px system-ui';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#cbd1e4';
    ctx.fillText(vi ? 'Độ lệch sau một ngày (µs)' : 'Difference after one day (µs)', 180, 21);
    ctx.fillStyle = '#9199b8';
    ctx.fillRect(zero, 57, 1, 155);
    values.forEach((n, i) => {
      const y = 70 + 62 * i;
      ctx.fillStyle = '#354257';
      ctx.fillRect(zero, y - 6, scale * n, 12);
      ctx.fillStyle = colors[i];
      ctx.fillRect(zero, y - 6, scale * n * fraction, 12);
      ctx.fillRect(zero + scale * n * fraction - 1, y - 9, 2, 18);
      ctx.textAlign = 'left';
      ctx.fillText(labels[i], 18, y - 18);
      ctx.textAlign = 'right';
      ctx.fillText(signed(n) + ' µs', 342, y - 18);
    });
    ctx.fillStyle = '#cbd1e4';
    ctx.textAlign = 'center';
    for (const n of [-30, 0, 30, 60]) ctx.fillText(String(n), zero + scale * n, 227);
    ctx.fillStyle = colors[2];
    ctx.fillText((24 * fraction).toFixed(1).replace('.', vi ? ',' : '.') + ' h  ·  ' + signed(m.net * fraction) + ' µs', 180, 260);
    return values.map((n, i) => labels[i] + ': ' + signed(n)).join(' · ') + (vi ? ' µs/ngày' : ' µs/day');
  },
  check() {
    const gps = this.model({ h: 20200 });
    if (!(Math.abs(gps.motion + 7.21) < 0.01 && Math.abs(gps.gravity - 45.66) < 0.01 &&
          Math.abs(gps.net - 38.45) < 0.01)) throw Error('GPS daily offsets');
    if (!(Math.abs(this.model({ h: 6378 / 2 }).net) < 1e-10 &&
          Math.abs(this.model({ h: 400 }).net + 24.72) < 0.01)) throw Error('Balance point or low orbit');
  },
};
