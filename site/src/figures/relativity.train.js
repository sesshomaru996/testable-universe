export default {
  title: { en: 'Two flashes on a passing train', vi: 'Hai đầu tàu lóe sáng' },
  intro: {
    en: 'The train moves at three fifths of light speed relative to the platform. Switch which clocks set the times for the whole scene. Negative times are before you and the passenger pass each other.',
    vi: 'So với sân ga, tàu chạy bằng ba phần năm tốc độ ánh sáng. Hãy đổi dãy đồng hồ dùng để tính giờ cho cả cảnh. Giờ mang dấu trừ là trước lúc bạn và hành khách ngang qua nhau.',
  },
  real: {
    en: ['The lamps flash together by platform clocks. By train clocks the front flashes first. Light from the front reaches the passenger first in both cases. Both pulses reach you together.'],
    vi: ['Theo đồng hồ sân ga, hai đèn lóe cùng lúc. Theo đồng hồ trên tàu, đèn ở đầu tàu lóe trước. Dùng đồng hồ nào thì ánh sáng từ đầu tàu cũng tới hành khách trước. Còn hai xung sáng tới chỗ bạn cùng lúc.'],
  },
  toy: {
    en: ['The train’s length is made up. Each lamp sends light in many directions; we draw only the part travelling inward along the track, on separate rows so both are visible.'],
    vi: ['Độ dài đoàn tàu do ta chọn làm ví dụ. Mỗi đèn phát sáng theo nhiều hướng; hình chỉ vẽ phần ánh sáng đi dọc đường ray vào giữa. Hai xung được vẽ ở hai hàng cho dễ nhìn.'],
  },
  controls: [
    { id: 'view', type: 'select', value: 'platform', label: { en: 'Watch from', vi: 'Nhìn từ' }, options: [
      { value: 'platform', en: 'the platform', vi: 'sân ga' },
      { value: 'train', en: 'the train', vi: 'trên tàu' },
    ] },
  ],
  seconds: 9,
  loop: true,
  model({ view }) {
    const speed = 3 / 5, gamma = 5 / 4;
    const train = view === 'train';
    const transform = (x, time) => train
      ? { x: gamma * (x - speed * time), time: gamma * (time - speed * x) }
      : { x, time };
    const flashes = [4, -4].map(x => {
      const direction = -Math.sign(x);
      const arrival = x / (speed - direction); // passenger and light at the same x
      return {
        direction,
        sent: transform(x, 0),
        hit: transform(speed * arrival, arrival),
      };
    });
    return {
      train, speed, flashes, youSee: transform(0, 4).time,
      halfLength: train ? 5 : 4, minTime: train ? -4 : -1, maxTime: train ? 9 : 11,
    };
  },
  init(params) { return this.model(params); },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi';
    const mint = '#85e4d4', gold = '#f6bf94', violet = '#bdacff', ink = '#cbd1e4';
    const colors = [gold, violet];
    const phase = Math.min(1, t / (this.seconds * 0.86));
    const now = m.minTime + (m.maxTime - m.minTime) * phase;
    const X = x => m.train ? 180 + 24 * x : 111 + 21 * x;
    const center = X(m.train ? 0 : m.speed * now);
    const you = X(m.train ? -m.speed * now : 0);
    const halfWidth = m.halfLength * (m.train ? 24 : 21);
    const left = center - halfWidth, right = center + halfWidth;
    const time = n => String(Number(n.toFixed(1))).replace('-', '−').replace('.', vi ? ',' : '.') + ' s';
    const label = (value, x, y, color = ink, size = 14, align = 'left') => {
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const line = (x1, y1, x2, y2, color, width = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };
    const dot = (x, y, r, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };
    const person = (x, y, color) => {
      dot(x, y, 4, color);
      line(x, y + 4, x, y + 13, color, 2);
      line(x - 4, y + 8, x + 4, y + 8, color, 2);
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    const view = m.train ? (vi ? 'Giờ trên tàu' : 'Train time') : (vi ? 'Giờ sân ga' : 'Platform time');
    label(view, 17, 26, mint, 16);
    label(time(now), 343, 26, ink, 16, 'right');
    line(16, 39, 344, 39, '#29364a');
    line(14, 146, 346, 146, '#465473', 2);

    ctx.fillStyle = '#293951';
    ctx.strokeStyle = '#6a7b97';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left, 130);
    ctx.lineTo(left, 98);
    ctx.lineTo(left + 9, 87);
    ctx.lineTo(right - 15, 87);
    ctx.lineTo(right, 109);
    ctx.lineTo(right, 130);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    for (const x of [left + 26, right - 26]) {
      ctx.fillStyle = '#162333';
      ctx.fillRect(x - 11, 98, 22, 17);
      dot(x, 137, 7, '#7182a0');
      dot(x, 137, 3, '#131f30');
    }
    for (const [i, x] of [right, left].entries()) {
      const elapsed = now - m.flashes[i].sent.time;
      dot(x, 111, 4, elapsed >= 0 && elapsed < 0.4 ? colors[i] : '#6a7b97');
    }
    person(center, 113, mint);
    label(vi ? 'Hành khách' : 'Passenger', center, 103, ink, 13, 'center');
    if (now >= m.youSee && now - m.youSee < 0.55) {
      ctx.strokeStyle = mint;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(you, 162, 12, 0, 2 * Math.PI);
      ctx.stroke();
    }
    person(you, 157, ink);
    label(vi ? 'Bạn' : 'You', you, 187, ink, 14, 'center');

    m.flashes.forEach(({ sent, hit, direction }, i) => {
      const color = colors[i], y = 54 + 17 * i;
      const since = now - sent.time;
      const x = X(sent.x + direction * since); // light travels one light-second per second in either view
      if (since >= 0) {
        dot(X(sent.x), y, 3, color);
        if (x >= 10 && x <= 350) {
          line(X(sent.x), y, x, y, '#465473');
          ctx.strokeStyle = color;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(x - 5 * direction, y, 6, direction < 0 ? 2.15 : -0.99, direction < 0 ? 4.13 : 0.99);
          ctx.stroke();
        }
      }
      if (now >= hit.time && now - hit.time < 0.55) {
        line(center, y, center, 91, color, 2);
        dot(center, 88, 5, color);
      }
      const panel = 14 + 170 * i;
      ctx.fillStyle = now >= hit.time ? '#243343' : '#162333';
      ctx.fillRect(panel, 200, 162, 68);
      label(i === 0 ? (vi ? 'Đèn đầu tàu' : 'Front lamp') : (vi ? 'Đèn đuôi tàu' : 'Rear lamp'), panel + 10, 220, color, 15);
      label((vi ? 'Lóe lúc ' : 'Flashes at ') + time(sent.time), panel + 10, 240, now >= sent.time ? ink : '#a4aec5', 13);
      label((vi ? 'Tới hành khách: ' : 'Reaches rider: ') + time(hit.time), panel + 10, 259, now >= hit.time ? color : ink, 13);
    });

    const [front, rear] = m.flashes;
    return vi
      ? `Theo ${view.toLowerCase()}, ánh sáng từ đầu tàu tới hành khách lúc ${time(front.hit.time)}, từ đuôi tàu lúc ${time(rear.hit.time)}. Cả hai tới chỗ bạn cùng lúc ${time(m.youSee)}.`
      : `By ${view.toLowerCase()}, front light reaches the rider at ${time(front.hit.time)} and rear light at ${time(rear.hit.time)}. Both reach you at ${time(m.youSee)}.`;
  },
  check() {
    const platform = this.model({ view: 'platform' }), train = this.model({ view: 'train' });
    const times = (m, event) => m.flashes.map(f => f[event].time).join(',');
    if (times(platform, 'sent') !== '0,0' || times(train, 'sent') !== '-3,3') throw Error('The same flashes must be simultaneous only on the platform');
    if (times(platform, 'hit') !== '2.5,10' || times(train, 'hit') !== '2,8') throw Error('Light must reach the passenger at the article’s events');
    for (const m of [platform, train]) {
      const you = m.train ? -m.speed * m.youSee : 0;
      for (const { sent, hit, direction } of m.flashes) {
        const frontAt = time => sent.x + direction * (time - sent.time);
        if (Math.abs(frontAt(hit.time) - hit.x) > 1e-9 || Math.abs(frontAt(m.youSee) - you) > 1e-9) {
          throw Error('The pulse must move at light speed to the passenger and platform observer');
        }
      }
    }
  },
};
