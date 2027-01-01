export default {
  title: { en: 'The reply has to catch the desk', vi: 'Lời đáp phải đuổi kịp bàn An' },
  intro: {
    en: 'Ride with Bình. His ship stays still. The desk moves left even while he waits. Try giving him a few seconds to decide what to say.',
    vi: 'Bạn ngồi cùng Bình trên tàu. Tàu đứng yên. Bàn An cứ đi sang trái ngay cả trong lúc Bình chờ. Thử cho anh vài giây để nghĩ xem nên trả lời thế nào.',
  },
  real: {
    en: ['All positions and travel times here use Bình’s row. Each second of flight closes the gap by the difference between the two speeds. At the meeting we convert the time to An’s clock.'],
    vi: ['Vị trí và thời gian đi đều tính theo dãy của Bình. Mỗi giây, lời đáp rút ngắn khoảng cách một đoạn bằng hiệu hai tốc độ nhân với một giây. Khi lời đáp đến, ta tính xem đồng hồ của An chỉ bao nhiêu.'],
  },
  toy: {
    en: ['The transmitter is imaginary. The desk and the reply are drawn at different heights for clarity. The animation rescales time to fit each chase in one replay.'],
    vi: ['Máy phát chỉ có trong tưởng tượng. Ta vẽ bàn và lời đáp ở hai độ cao cho dễ nhìn. Mỗi lần diễn lại, hình chạy nhanh hay chậm tùy thời gian đuổi kịp.'],
  },
  controls: [
    { id: 'wait', type: 'range', min: 0, max: 5, step: 1, value: 0, label: { en: 'Bình waits (seconds)', vi: 'Bình chờ (giây)' } },
  ],
  seconds: 8,
  loop: true,
  init({ wait }) {
    const v = 3/5, u = 4, ship = 85/4, start = -35/4;
    const flight = (ship + v * (start + wait)) / (u - v);
    const end = wait + flight;
    return { v, u, ship, start, wait, flight, end, deskTime: (start + end) * 4/5 };
  },
  positions(m, elapsed) {
    const desk = -m.v * (m.start + elapsed);
    const reply = m.ship - m.u * Math.max(0, elapsed - m.wait);
    return { desk, reply, gap: Math.max(0, reply - desk) };
  },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi';
    const mint = '#85e4d4', violet = '#c4acff', gold = '#ffcd88', ink = '#e5edf7';
    const elapsed = m.end * Math.min(1, t / 6);
    const { desk, reply, gap } = this.positions(m, elapsed);
    const X = x => 49 + x * 12.5;
    const a = X(desk), b = X(reply), ship = X(m.ship);
    const number = n => String(Number(n.toFixed(2))).replace('-', '−').replace('.', vi ? ',' : '.');
    const label = (s, x, y, color, size = 14, align = 'left') => {
      ctx.fillStyle = color;
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = align;
      ctx.fillText(s, x, y);
    };
    const rect = (x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };
    const disk = (x, y, r, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fill();
    };
    label(vi ? 'Giờ theo đồng hồ của Bình' : 'Time by Bình’s clocks', 16, 26, ink, 15);
    label(number(m.start + elapsed) + ' s', 344, 26, gold, 17, 'right');
    rect(16, 39, 328, 1, '#344b67');

    // Objects sit above the route, so the letter and desk stay distinct at arrival.
    label('An', a, 70, mint, 16, 'center');
    rect(a - 23, 109, 46, 5, '#daad78');
    for (const dx of [-18, 14]) rect(a + dx, 114, 4, 14, '#a17a52');
    rect(a - 13, 101, 4, 8, '#abc2d8');
    rect(a - 20, 106, 18, 3, '#abc2d8');
    rect(a - 25, 82, 29, 21, '#8ba4c0');
    rect(a - 22, 85, 23, 15, '#172c41');
    rect(a - 19, 89, 15, 2, mint);
    rect(a - 19, 94, 10, 2, mint);
    disk(a + 15, 99, 10, mint);
    disk(a + 15, 99, 8, '#173246');
    rect(a + 14, 93, 2, 7, ink);
    rect(a + 15, 98, 5, 2, ink);

    label('Bình', ship, 70, gold, 16, 'center');
    rect(ship - 28, 98, 46, 16, '#65759a');
    rect(ship - 29, 95, 6, 22, '#99afd2');
    disk(ship, 99, 18, '#c2d2e8');
    disk(ship, 99, 13, '#36517b');
    disk(ship - 5, 94, 4, '#87bad9');
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.ellipse(ship, 110, 34, 9, 0, 0, 2 * Math.PI);
    ctx.fill();
    for (const dx of [-16, 0, 16]) disk(ship + dx, 110, 3, '#674ca1');

    const waiting = elapsed < m.wait;
    const stage = waiting ? (vi ? 'Bình chờ' : 'Waiting') :
      t < 6 ? (vi ? '← Lời đáp' : '← Reply') : (vi ? 'Đã tới bàn' : 'At desk');
    label(stage, 203, 105, violet, 15, 'center');
    rect(a - 1, 128, 2, 45, mint);
    rect(a, 157, b - a, 2, violet);
    rect(b, 157, ship - b, 2, '#455377');
    disk(a, 158, 5, mint);
    if (!waiting) {
      rect(b - 1, 158, 2, 15, violet);
      rect(b - 13, 149, 26, 18, violet);
      ctx.strokeStyle = '#3e345c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(b - 13, 149);
      ctx.lineTo(b, 160);
      ctx.lineTo(b + 13, 149);
      ctx.stroke();
    }

    label(vi ? 'Còn cách bàn' : 'Gap to desk', 16, 202, ink, 15);
    label(number(gap) + (vi ? ' giây ánh sáng' : ' light-seconds'), 344, 202, violet, 15, 'right');
    rect(16, 219, 328, 1, '#344b67');
    label(vi ? 'Giờ An nhận lời đáp' : 'Arrival on An’s clock', 16, 252, ink, 15);
    label(number(m.deskTime) + ' s', 344, 252, mint, 18, 'right');
    return vi
      ? `Bình chờ ${m.wait} giây. Theo dãy của anh, lời đáp đi mất ${number(m.flight)} giây. Khi nhận, đồng hồ của An chỉ ${number(m.deskTime)} s.`
      : `Bình waits ${m.wait} s. The reply travels for ${number(m.flight)} s by his clocks. On arrival An’s clock reads ${number(m.deskTime)} s.`;
  },
  check() {
    const m = this.init({ wait: 0 });
    if (this.positions(m, 0).gap !== 16 || Math.abs(m.flight - 80/17) > 1e-9 ||
        Math.abs(m.deskTime + 55/17) > 1e-9) throw Error('Immediate reply must match the worked example');
    for (let wait = 0; wait <= 5; wait++) {
      const delayed = this.init({ wait });
      const { reply, desk } = this.positions(delayed, delayed.end);
      if (Math.abs(reply - desk) > 1e-9 || this.positions(delayed, wait).reply !== delayed.ship) {
        throw Error('The reply must wait on the ship, then meet the desk');
      }
    }
  },
};
