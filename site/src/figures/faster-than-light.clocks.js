export default {
  title: { en: 'Which came first: sending or receiving?', vi: 'Việc nào xảy ra trước: gửi hay nhận?' },
  intro: {
    en: 'Choose one row of clocks. Watch the clock where An sends and the one where Bình receives. Each lights up at its event. The readings underneath stay on the page so you can compare them.',
    vi: 'Chọn một dãy đồng hồ. Chiếc bên trái ở nơi An gửi, chiếc bên phải ở nơi Bình nhận. Khi việc nào xảy ra, đồng hồ ở đó sáng lên. Hai mốc giờ hiện bên dưới để bạn so sánh.',
  },
  real: {
    en: ['Within each row the clocks are set alike and tick forward. The Lorentz transformation gives the two readings, which can differ for the same distant event.'],
    vi: ['Trong mỗi dãy, các đồng hồ được chỉnh khớp giờ và đều chạy xuôi. Phép biến đổi Lorentz cho ta hai mốc giờ. Cùng một sự kiện ở xa có thể có hai mốc giờ khác nhau.'],
  },
  toy: {
    en: ['We assume An can send at four times light speed. The clocks mark the places where the events happen, not the paths of the people. Each dial makes one turn in a minute. The two replays take equal screen time.'],
    vi: ['Ta giả sử An gửi được tin nhanh gấp bốn lần ánh sáng. Các đồng hồ đặt tại nơi xảy ra sự việc, không đi theo người. Kim quay một vòng mỗi phút. Hai lượt diễn lại trên màn hình dài như nhau.'],
  },
  controls: [
    { id: 'row', type: 'select', value: 'an', label: { en: 'Clock row', vi: 'Dãy đồng hồ' }, options: [
      { value: 'an', en: 'An’s row', vi: 'dãy của An' },
      { value: 'binh', en: 'Bình’s row', vi: 'dãy của Bình' },
    ] },
  ],
  seconds: 8,
  loop: true,
  init({ row }) {
    const ship = row === 'binh', hit = 20 / 4;
    const receive = ship ? (5 * hit - 3 * 20) / 4 : hit;
    return { ship, receive, first: Math.min(0, receive), last: Math.max(0, receive) };
  },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi';
    const mint = '#85e4d4', gold = '#ffcd88', ink = '#e5edf7';
    const name = m.ship ? 'Bình' : 'An';
    const heading = vi ? `Dãy của ${name}` : `${name}’s row`;
    const now = m.first + (m.last - m.first) * (t - 1) / 5;
    const time = n => String(Number(n.toFixed(2))).replace('-', '−').replace('.', vi ? ',' : '.') + ' s';
    const text = (str, x, y, color, size) => {
      ctx.textAlign = 'center';
      ctx.fillStyle = color;
      ctx.font = `${size}px system-ui`;
      ctx.fillText(str, x, y);
    };
    const dot = (x, y, r, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fill();
    };
    const clock = (x, stamp, caption, color) => {
      const lit = now >= stamp;
      const rim = lit ? color : '#546783';
      dot(x, 104, 53, lit ? color + '33' : '#162436');
      dot(x, 104, 48, rim);
      dot(x, 104, 45, '#111e2f');
      const hand = (seconds, start, end, width, stroke) => {
        const angle = seconds * Math.PI / 30;
        const dx = Math.sin(angle), dy = -Math.cos(angle);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(x + start * dx, 104 + start * dy);
        ctx.lineTo(x + end * dx, 104 + end * dy);
        ctx.stroke();
      };
      for (let i = 0; i < 60; i++) hand(i, i % 5 ? 40 : 36, 42, i % 5 ? 1 : 2, '#879bb7');
      hand(stamp, 36, 48, 4, color);
      hand(now, -8, 36, 3, ink);
      dot(x, 104, 5, ink);
      dot(x, 104, 3, '#253951');
      text(time(now), x, 182, ink, 17);
      ctx.fillStyle = lit ? color + '20' : '#152235';
      ctx.fillRect(x - 76, 198, 152, 68);
      ctx.fillStyle = rim;
      ctx.fillRect(x - 76, 198, 152, 3);
      text(caption, x, 224, color, 15);
      text(time(stamp), x, 252, lit ? color : ink, 20);
    };
    text(heading, 180, 29, ink, 17);
    clock(94, 0, vi ? 'An gửi' : 'An sends', mint);
    clock(266, m.receive, vi ? 'Bình nhận' : 'Bình receives', gold);
    return vi
      ? `${heading}: An gửi lúc 0 s, Bình nhận lúc ${time(m.receive)}. ${m.ship ? 'Nhận trước khi gửi.' : 'Gửi trước khi nhận.'}`
      : `${heading}: An sends at 0 s, Bình receives at ${time(m.receive)}. ${m.ship ? 'Receipt comes first.' : 'Sending comes first.'}`;
  },
  check() {
    const an = this.init({ row: 'an' }), binh = this.init({ row: 'binh' });
    if (an.receive !== 5 || binh.receive !== -35/4 || an.first !== 0 || binh.last !== 0) {
      throw Error('Only the ship clocks put receipt before sending');
    }
  },
};
