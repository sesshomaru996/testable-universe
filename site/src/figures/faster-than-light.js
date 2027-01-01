export default {
  title: { en: 'When does the reply reach An?', vi: 'Lời đáp đến chỗ An lúc nào?' },
  intro: {
    en: 'Follow the envelopes, then compare the two marks on An’s clock below. Time runs to the right. Try stopping the ship or making both senders use An’s clocks.',
    vi: 'Theo dõi hai phong thư rồi so hai mốc giờ trên đồng hồ của An ở dưới. Thời gian tăng từ trái sang phải. Thử cho tàu đứng yên hoặc cho cả hai người gửi dùng dãy đồng hồ của An.',
  },
  real: {
    en: ['The Lorentz transformation of special relativity converts the time of arrival at the desk from Bình’s clocks to An’s. Times are in seconds. The timeline widens its range when the reply arrives farther from the time An sends.'],
    vi: ['Khi lời đáp tới bàn, ta dùng phép biến đổi Lorentz của thuyết tương đối hẹp để tính đồng hồ của An chỉ bao nhiêu, dựa vào giờ theo dãy của Bình. Các mốc giờ tính bằng giây. Thang thời gian mở rộng khi giờ gửi và giờ nhận cách xa nhau hơn.'],
  },
  toy: {
    en: ['Nobody has sent a signal faster than light. We assume an immediate reply. Normally each sender measures the signal speed in their own frame. Tick the box to set both speeds in An’s frame and make both signals go forward in her time.', 'The ship meets the message at An’s 20 light-second mark. We adjust its starting place. The envelopes trace the route in story order, not elapsed time.'],
    vi: ['Chưa ai gửi được tín hiệu nhanh hơn ánh sáng. Ta giả sử Bình trả lời ngay. Mặc định, mỗi người đo tốc độ truyền tin theo hệ quy chiếu của mình. Nếu đánh dấu vào ô bên dưới, cả hai lượt đều tính tốc độ theo An và đều đến sau lúc gửi theo dãy đồng hồ của cô.', 'Ta đổi nơi xuất phát của tàu để tin luôn gặp tàu ở vạch 20 giây ánh sáng theo An. Hai phong thư chỉ đường đi theo mạch câu chuyện, không diễn tả thời gian trôi.'],
  },
  controls: [
    { id: 'signal', type: 'range', min: 110, max: 1000, step: 10, value: 400, label: { en: 'Signal speed (% of light speed)', vi: 'Tốc độ tín hiệu (% tốc độ ánh sáng)' } },
    { id: 'ship', type: 'range', min: 0, max: 95, step: 5, value: 60, label: { en: 'Ship speed (% of light speed)', vi: 'Tốc độ tàu (% tốc độ ánh sáng)' } },
    { id: 'home', type: 'checkbox', value: false, label: { en: 'Use An’s clocks for both speeds', vi: 'Đo cả hai tốc độ truyền tin theo An' } },
  ],
  seconds: 7,
  loop: true,
  model({ u, v, home }) {
    const x = 20, hit = x / u;
    // Calculate the chase on board. No division by a return velocity
    // in An’s frame: the two ends of that leg can be simultaneous there.
    const g = 1 / Math.sqrt(1 - v * v);
    const sent = g * (hit - v * x);
    const gap = g * (x - v * hit) + v * sent;
    const back = home ? hit + x / u : (sent + gap / (u - v)) / g;
    return { hit, x, back, v };
  },
  init({ signal, ship, home }) {
    return this.model({ u: signal / 100, v: ship / 100, home });
  },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi';
    const mint = '#85e4d4', violet = '#c4acff', ink = '#e5edf7', gold = '#ffcd88';
    const label = (s, x, y, color, size = 14, align = 'center') => {
      ctx.fillStyle = color;
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = align;
      ctx.fillText(s, x, y);
    };
    const dot = (x, y, r, color) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.fill();
    };
    const shape = (points, color) => {
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      for (const p of points.slice(1)) ctx.lineTo(...p);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };
    const sky = ctx.createLinearGradient(0, 0, 0, 160);
    sky.addColorStop(0, '#0c1627');
    sky.addColorStop(1, '#192b44');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 360, 160);
    for (let i = 1; i <= 47; i++) dot(i * 79 % 358, 31 + i * i * 7 % 97, i % 4 === 0 ? 1 : 1/2, '#647999');

    // Home and the ship at the meeting point, not a simultaneous snapshot.
    dot(43, 80, 31, '#274b71');
    dot(43, 80, 28, '#386b9a');
    shape([[17, 73], [28, 59], [38, 57], [45, 63], [41, 70], [32, 71], [30, 81], [24, 78]], '#8adabb');
    shape([[32, 82], [42, 78], [52, 87], [41, 103], [37, 94]], '#66b999');
    shape([[50, 60], [60, 62], [69, 75], [57, 78], [53, 70]], '#8adabb');
    dot(64, 81, 5, '#112133');
    dot(64, 81, 3, gold);

    if (m.v) {
      const tail = 11 + 15 * m.v + 2 * Math.sin(12 * t);
      shape([[289, 74], [289 - tail, 80], [289, 86]], '#fd9961');
      shape([[289, 76], [295 - tail, 80], [289, 84]], gold);
    }
    shape([[288, 72], [280, 56], [293, 57], [315, 71], [315, 89], [293, 103], [280, 104], [288, 88]], '#9182d7');
    shape([[286, 69], [317, 69], [345, 80], [317, 91], [286, 91]], ink);
    shape([[286, 83], [337, 83], [317, 91], [286, 91]], '#92aace');
    for (const x of [303, 317]) {
      dot(x, 79, 6, '#182d48');
      dot(x, 79, 3, mint);
    }
    label('An', 43, 24, ink, 16);
    label('Bình', 311, 24, ink, 16);
    label(vi ? 'Yêu cầu →' : 'Request →', 172, 24, mint);
    label(vi ? '← Lời đáp' : '← Reply', 172, 147, violet);
    label(vi ? '20 giây ánh sáng' : '20 light-seconds', 172, 85, ink);

    const leg = (out, progress, color) => {
      const a = out ? 81 : 263, b = out ? 263 : 81;
      const y = out ? 65 : 95, bend = out ? -50 : 50;
      ctx.beginPath();
      ctx.moveTo(a, y);
      ctx.quadraticCurveTo(172, y + bend, b, y);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
      if (progress < 0) return;
      const p = Math.min(1, progress);
      const x = a + (b - a) * p, top = y + 2 * bend * p * (1 - p) - 7;
      ctx.fillStyle = color;
      ctx.fillRect(x - 10, top, 20, 14);
      shape([[x - 10, top], [x, top + 10], [x + 10, top]], '#233552');
      shape([[x - 9, top], [x, top + 7], [x + 9, top]], color);
    };
    leg(true, t / 3, mint);
    leg(false, (t - 3) / 3, violet);

    const zero = Math.abs(m.back) < 1e-9;
    const seconds = n => Math.abs(n).toFixed(Math.abs(n) < 1/100 && !zero ? 5 : 2).replace('.', vi ? ',' : '.');
    const stamp = (m.back < 0 && !zero ? '−' : '') + seconds(m.back) + ' s';
    const scale = [5, 10, 20, 40].find(limit => Math.abs(m.back) <= limit);
    const x = 180 + 145 * m.back / scale;
    label(vi ? 'Đồng hồ của An' : 'An’s desk clock', 15, 185, ink, 15, 'left');
    label(vi ? 'Thời gian →' : 'Time →', 345, 185, ink, 14, 'right');
    label(vi ? 'Gửi · 0 s' : 'Send · 0 s', 180, 211, mint, 15);
    ctx.fillStyle = '#637899';
    ctx.fillRect(14, 229, 332, 2);
    for (let i = -5; i <= 5; i++) ctx.fillRect(179 + 29 * i, 226, 2, 8);
    label('−' + scale + ' s', 35, 217, ink, 13);
    label('+' + scale + ' s', 325, 217, ink, 13);
    ctx.fillStyle = mint;
    ctx.fillRect(179, 216, 2, 13);
    dot(180, 228, 4, mint);
    ctx.fillStyle = violet;
    ctx.fillRect(x - 1, 231, 2, 14);
    dot(x, 233, 4, violet);
    label((vi ? 'Nhận · ' : 'Reply · ') + stamp, Math.min(284, Math.max(76, x)), 264, violet, 15);
    const departure = vi
      ? `Theo dãy đồng hồ của An, Bình nhận tin và trả lời lúc ${seconds(m.hit)} s.`
      : `By An’s clocks, Bình gets the request and replies at ${seconds(m.hit)} s.`;
    if (zero) return departure + (vi ? ' An nhận lời đáp đúng lúc gửi yêu cầu.' : ' An gets the reply at the instant she sends.');
    const when = m.back < 0 ? (vi ? 'trước' : 'before') : (vi ? 'sau' : 'after');
    return vi
      ? `${departure} An nhận lời đáp ${when} lúc gửi ${seconds(m.back)} giây.`
      : `${departure} The reply reaches An ${seconds(m.back)} seconds ${when} she sends.`;
  },
  check() {
    const slow = this.model({ u: 4, v: 0 }), fast = this.model({ u: 4, v: 3/5 });
    if (Math.abs(slow.back - 10) > 1e-9) throw Error('ship at rest: round trip should take 10 s');
    if (Math.abs(fast.back + 55 / 17) > 1e-9) throw Error('the article example should give -55/17 s');
    if (this.model({ u: 4, v: 3/5, home: true }).back !== 10) throw Error('both legs timed at home');
    if (Math.abs(this.model({ u: 4, v: 1/4 }).back - 5) > 1e-9) throw Error('simultaneous return endpoints');
  },
};
