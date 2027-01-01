export default {
  title: { en: 'Will the light get there in time?', vi: 'Ánh sáng có tới kịp không?' },
  intro: {
    en: 'The left lamp sends a pulse. Set the right lamp’s timer to 3, 4 or 5 seconds. Watch the gold pulse when the violet lamp flashes.',
    vi: 'Đèn bên trái phát một xung sáng. Hẹn cho đèn bên phải lóe sau 3, 4 hoặc 5 giây. Khi đèn tím lóe, xung sáng màu vàng đã tới đâu?',
  },
  real: {
    en: ['Light in empty space travels one light-second per second. The lamps stay at rest relative to each other and their clocks are set alike.'],
    vi: ['Trong chân không, mỗi giây ánh sáng đi được một giây ánh sáng. Hai đèn đứng yên so với nhau và đồng hồ hai bên được chỉnh khớp giờ.'],
  },
  toy: {
    en: ['We choose a gap of 4 light-seconds in flat spacetime. Only the part of the pulse heading right is drawn. It continues past the lamp. The picture pauses at the second flash.'],
    vi: ['Ta chọn khoảng cách 4 giây ánh sáng trong không-thời gian phẳng. Hình chỉ vẽ phần xung đi sang phải và cho xung đi tiếp qua đèn. Hình dừng lại lúc đèn thứ hai lóe.'],
  },
  controls: [
    { id: 'delay', type: 'range', min: 3, max: 5, step: 1, value: 4,
      label: { en: 'Second flash (seconds)', vi: 'Hẹn giờ đèn phải (giây)' } },
  ],
  seconds: 7,
  loop: true,
  init({ delay }) { return { delay, gap: 4 }; },
  model({ delay, gap }, t) {
    const elapsed = Math.min(t, delay);
    return { elapsed, distance: elapsed, flash: t >= delay, interval: gap ** 2 - delay ** 2 };
  },
  draw(ctx, state, t, lang) {
    const vi = lang === 'vi', { delay, gap } = state;
    const { elapsed, distance, flash, interval } = this.model(state, t);
    const mint = '#85e4d4', gold = '#ffd18b', violet = '#c6b5ff', ink = '#dce4ef';
    const left = 35, unit = 57, right = left + gap * unit, pulse = left + distance * unit;
    const label = (text, x, y, color = ink, size = 14, align = 'center') => {
      ctx.font = size + 'px system-ui'; ctx.textAlign = align;
      ctx.fillStyle = color; ctx.fillText(text, x, y);
    };
    const line = (x, y, x2, y2, color, width = 1) => {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2);
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
    };
    const dot = (x, y, r, color) => {
      ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fillStyle = color; ctx.fill();
    };
    const lamp = (x, color, on) => {
      line(x, 112, x, 139, '#7286a4', 6);
      line(x - 15, 139, x + 15, 139, '#b4c2d5', 4);
      dot(x, 97, 18, '#34465d'); dot(x, 97, 14, '#0b131e');
      dot(x, 97, 11, on ? color : '#435772');
      dot(x - 3, 93, 3, on ? '#fffbe2' : color);
      if (on) {
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          line(x + 21 * Math.cos(a), 97 + 21 * Math.sin(a),
            x + 27 * Math.cos(a), 97 + 27 * Math.sin(a), color, 2);
        }
      }
    };

    label(vi ? 'Đồng hồ' : 'Clock', 17, 27, ink, 15, 'left');
    label(elapsed.toFixed(1).replace('.', vi ? ',' : '.') + ' s', 342, 27, mint, 18, 'right');
    line(17, 39, 343, 39, '#34465d');
    label(vi ? 'Lóe lúc 0 s' : 'Flash at 0 s', 52, 60, gold);
    label((vi ? 'Lóe lúc ' : 'Flash at ') + delay + ' s', right, 60, violet);
    lamp(left, gold, t < 0.5); lamp(right, violet, flash);
    for (const x of [left, right]) line(x, 142, x, 183, '#586d89');
    line(left, 162, left + 5 * unit, 162, '#33475e', 2);
    line(left, 162, pulse, 162, gold, 2);
    for (let i = 0; i <= 5; i++) {
      const x = left + i * unit;
      line(x, 178, x, 184, '#879ab7', 2);
      label(String(i), x, 201, i === gap ? violet : ink);
    }
    for (const r of [10, 16]) {
      ctx.beginPath(); ctx.arc(pulse - 6, 162, r, -0.72, 0.72);
      ctx.strokeStyle = gold; ctx.lineWidth = 2; ctx.stroke();
    }
    dot(pulse, 162, 5, '#fffbe2');
    label(vi ? 'Cách đèn trái (giây ánh sáng)' : 'Distance from left lamp (light-seconds)', 180, 222);
    line(17, 234, 343, 234, '#34465d');

    const kind = interval > 0 ? (vi ? 'Kiểu không gian' : 'Spacelike')
      : interval < 0 ? (vi ? 'Kiểu thời gian' : 'Timelike') : (vi ? 'Kiểu ánh sáng' : 'Lightlike');
    const timing = interval > 0 ? (vi ? 'Chưa tới' : 'Still short')
      : interval < 0 ? (vi ? 'Đã đi qua' : 'Already past') : (vi ? 'Vừa tới' : 'Just arriving');
    if (!flash) {
      const inFlight = vi ? 'Xung sáng đang đi' : 'Pulse in flight';
      label(inFlight, 180, 260, gold, 16);
      return inFlight;
    }
    label(timing + '  ·  ' + kind, 180, 260, mint, 16);
    const where = interval > 0 ? (vi ? 'chưa tới' : 'has yet to reach')
      : interval < 0 ? (vi ? 'đã đi qua' : 'has passed') : (vi ? 'vừa tới' : 'has just reached');
    return vi
      ? `Khi đèn bên phải lóe sau ${delay} giây, xung sáng ${where} đèn ấy. Khoảng giữa hai lần lóe thuộc ${kind.toLowerCase()}.`
      : `At the second flash after ${delay} seconds, the pulse ${where} the right lamp. The separation is ${kind.toLowerCase()}.`;
  },
  check() {
    for (const [delay, expected] of [[3, 7], [4, 0], [5, -9]]) {
      const state = this.init({ delay });
      const before = this.model(state, delay - 1), at = this.model(state, delay);
      if (before.flash || !at.flash || at.distance - before.distance !== 1 ||
          at.distance !== delay || at.interval !== expected ||
          Math.sign(at.interval) !== Math.sign(state.gap - at.distance)) throw Error('Lamp timing or interval');
    }
  },
};
