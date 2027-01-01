export default {
  title: { en: 'A satellite clock against a ground clock', vi: 'So đồng hồ vệ tinh với đồng hồ dưới đất' },
  intro: {
    en: 'Start at GPS altitude, then try 400 km. Times are relative to a ground clock, in millionths of a second (µs). Plus means the satellite clock gets ahead; minus means it falls behind.',
    vi: 'Thử ở độ cao GPS rồi hạ xuống 400 km. Độ lệch so với đồng hồ mặt đất tính bằng microgiây (µs), tức một phần triệu giây. Dấu cộng là đồng hồ vệ tinh chạy trước, dấu trừ là chạy chậm hơn.',
  },
  real: {
    en: ['In the weak-field approximation, the clock gains time from height and loses time from orbital motion. We add the two signed changes.'],
    vi: ['Khi trường hấp dẫn yếu, ta có thể tính gần đúng bằng cách lấy phần thời gian đồng hồ chạy nhanh thêm nhờ độ cao trừ đi phần bị chậm do chuyển động trên quỹ đạo.'],
  },
  toy: {
    en: ['The model uses a circular orbit around a spherical, nonrotating Earth and no clock corrections. One drawn loop stands for one day on the ground clock, not one actual orbit. Distances are not to scale, and the numbers are rounded separately.'],
    vi: ['Mô hình cho vệ tinh bay tròn quanh Trái Đất hình cầu không tự quay, với đồng hồ chưa hiệu chỉnh. Một vòng trên hình tượng trưng cho một ngày theo đồng hồ mặt đất, không phải một vòng bay thật. Hình không theo đúng tỉ lệ và từng số được làm tròn riêng.'],
  },
  controls: [
    { id: 'h', type: 'range', min: 200, max: 40000, step: 100, value: 20200, label: { en: 'Altitude (km)', vi: 'Độ cao (km)' } },
  ],
  seconds: 6,
  loop: true,
  model({ h }) {
    const R = 6378, r = R + h; // km
    const scale = 398600 * 86400e6 / 299792.458 ** 2; // GM × microseconds per day / c²
    const motion = -scale / (2 * r);
    const gravity = scale * (1 / R - 1 / r);
    return { motion, gravity, net: motion + gravity };
  },
  init(params) { return { ...this.model(params), altitude: params.h }; },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', fraction = Math.min(1, t / (this.seconds * 0.82));
    const mint = '#85e4d4', gold = '#f6bf94', violet = '#bdacff', ink = '#cbd1e4';
    const decimal = (n, places) => n.toFixed(places).replace('.', vi ? ',' : '.');
    const signed = n => (n >= 0.005 ? '+' : n <= -0.005 ? '−' : '') + decimal(Math.abs(n), 2) + ' µs';
    const label = (value, x, y, color = ink, size = 14, align = 'left') => {
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const line = (y, color = '#29364a') => {
      ctx.fillStyle = color;
      ctx.fillRect(18, y, 324, 1);
    };
    const circle = (x, y, r, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };
    const shape = (points, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      for (const p of points.slice(1)) ctx.lineTo(...p);
      ctx.closePath();
      ctx.fill();
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    const orbitWidth = 44 + 16 * m.altitude / 40000;
    const orbitHeight = 35 + 12 * m.altitude / 40000;
    const angle = -Math.PI / 3 + fraction * Math.PI * 2;
    const x = 81 + orbitWidth * Math.cos(angle), y = 71 + orbitHeight * Math.sin(angle);
    ctx.strokeStyle = '#536383';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.ellipse(81, 71, orbitWidth, orbitHeight, 0, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.setLineDash([]);
    circle(81, 71, 30, '#344a72');
    circle(81, 71, 27, '#213959');
    shape([[59, 62], [64, 55], [76, 52], [85, 56], [82, 63], [74, 66], [71, 73], [64, 70]], '#71b6af');
    shape([[76, 73], [87, 69], [94, 75], [88, 82], [85, 92], [79, 85]], '#71b6af');
    shape([[95, 54], [103, 60], [107, 72], [101, 77], [97, 70], [90, 66]], '#71b6af');
    circle(103, 83, 3, mint);

    ctx.fillStyle = violet;
    ctx.fillRect(x - 16, y - 3, 32, 6);
    ctx.fillStyle = '#4e537a';
    for (const wing of [-12, -8, 7, 11]) ctx.fillRect(x + wing, y - 3, 1, 6);
    ctx.fillStyle = gold;
    ctx.fillRect(x - 5, y - 6, 10, 12);
    circle(x, y, 2, '#0b131e');
    label(vi ? 'Trái Đất và vệ tinh' : 'Earth and satellite', 81, 131, ink, 13, 'center');

    const direction = Math.abs(m.net) < 0.005
      ? (vi ? 'Độ lệch làm tròn về 0' : 'Difference rounds to zero')
      : m.net > 0 ? (vi ? 'Đồng hồ vệ tinh nhanh hơn' : 'Satellite clock ahead')
        : (vi ? 'Đồng hồ vệ tinh chậm hơn' : 'Satellite clock behind');
    label(vi ? 'Sau một ngày' : 'After one day', 173, 39, ink, 15);
    label(signed(m.net), 173, 73, mint, 27);
    label(direction, 174, 99, mint, 13);
    line(145);
    label(vi ? 'Ở cao: chạy nhanh thêm' : 'Higher up: gains time', 18, 167, gold);
    label(signed(m.gravity), 342, 167, gold, 15, 'right');
    label(vi ? 'Bay nhanh: chạy chậm đi' : 'In motion: loses time', 18, 194, violet);
    label(signed(m.motion), 342, 194, violet, 15, 'right');
    line(210);

    label((vi ? 'Đã qua ' : 'Elapsed: ') + decimal(24 * fraction, 1) + (vi ? ' giờ' : ' h'), 18, 236);
    label(signed(m.net * fraction), 342, 236, mint, 16, 'right');
    ctx.fillStyle = '#29364a';
    ctx.fillRect(18, 249, 324, 4);
    ctx.fillStyle = mint;
    ctx.fillRect(18, 249, 324 * fraction, 4);
    return vi
      ? `Sau một ngày: ${direction.toLowerCase()}. Độ cao: ${signed(m.gravity)}; chuyển động: ${signed(m.motion)}; cộng lại: ${signed(m.net)}.`
      : `After one day: ${direction.toLowerCase()}. Height: ${signed(m.gravity)}; motion: ${signed(m.motion)}; together: ${signed(m.net)}.`;
  },
  check() {
    const gps = this.model({ h: 20200 });
    if (!(Math.abs(gps.motion + 7.21) < 0.01 && Math.abs(gps.gravity - 45.66) < 0.01 &&
          Math.abs(gps.net - 38.45) < 0.01)) throw Error('GPS daily offsets');
    if (!(Math.abs(this.model({ h: 6378 / 2 }).net) < 1e-10 &&
          Math.abs(this.model({ h: 400 }).net + 24.72) < 0.01)) throw Error('Balance point or low orbit');
  },
};
