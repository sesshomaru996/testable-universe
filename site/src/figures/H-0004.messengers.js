export default {
  title: { en: 'Two signals, two ways to arrive late', vi: 'Hai tín hiệu, hai cách đến muộn' },
  intro: {
    en: 'Watch a wave and a flash cross the same distance. Switch between starting the flash later and making its trip take longer. Compare the clocks at departure and arrival.',
    vi: 'Hãy xem sóng hấp dẫn và chớp sáng đi cùng một quãng đường. Thử cho chớp sáng phát muộn hơn hoặc mất nhiều thời gian hơn để tới nơi. So giờ phát và giờ đến.',
  },
  real: {
    en: ['A gap between arrivals can come from a gap between departures or a difference in time spent travelling.'],
    vi: ['Hai tín hiệu có thể đến vào hai lúc khác nhau vì phát ra không cùng lúc hoặc vì mất thời gian đi đường khác nhau.'],
  },
  toy: {
    en: ['We choose the timings and draw straight paths over an arbitrary distance. The slower flash is a scenario for comparison, not a measurement or a claim about the merger.'],
    vi: ['Ta tự chọn thời gian và vẽ đường đi thẳng trên một quãng đường tùy ý. Trường hợp chớp sáng đi chậm chỉ để so sánh, không phải số đo hay kết luận về vụ hợp nhất.'],
  },
  controls: [
    { id: 'cause', type: 'select', value: 'departure', label: { en: 'Why the flash arrives late', vi: 'Vì sao chớp sáng đến muộn' }, options: [
      { value: 'departure', en: 'send it later', vi: 'phát muộn hơn' },
      { value: 'travel', en: 'give it a longer travel time', vi: 'đi lâu hơn' },
    ] },
  ],
  seconds: 9,
  loop: true,
  init({ cause }) {
    const wave = { sent: 0, travel: 6 };
    const flash = cause === 'departure' ? { sent: 2, travel: 6 } : { sent: 0, travel: 8 };
    return [wave, flash].map(signal => ({ ...signal, arrival: signal.sent + signal.travel }));
  },
  draw(ctx, signals, t, lang) {
    const vi = lang === 'vi';
    const mint = '#85e4d4', gold = '#ffd29b', ink = '#e2e8f5', quiet = '#a8bad1';
    const labels = vi ? ['Sóng hấp dẫn', 'Chớp sáng'] : ['Gravitational wave', 'Light flash'];
    const now = Math.min(t, signals[1].arrival);
    const time = now.toFixed(1).replace('.', vi ? ',' : '.');
    const label = (value, x, y, color, size = 13) => {
      ctx.font = size + 'px system-ui';
      ctx.textAlign = 'center';
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const dot = (x, y, r, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fill();
    };
    const line = (x1, y1, x2, y2, color, width = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    const left = 46, right = 314;
    label(vi ? 'Nguồn phát' : 'Source', left, 23, ink, 14);
    label(vi ? 'Nơi nhận' : 'Receiver', right, 23, ink, 14);
    dot(left - 5, 43, 9, '#6f5a9f');
    dot(left + 5, 41, 8, '#b196e6');
    dot(left + 5, 41, 3, '#e7dbff');
    ctx.strokeStyle = '#96b4d1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(right, 38, 12, 0.15, Math.PI - 0.15);
    ctx.stroke();
    line(right, 49, right, 55, '#96b4d1', 2);
    line(right - 8, 55, right + 8, 55, '#96b4d1', 2);
    dot(right, 41, 2.5, '#96b4d1');

    signals.forEach(({ sent, travel, arrival }, i) => {
      const y = 91 + 87 * i;
      const color = i === 0 ? mint : gold;
      ctx.fillStyle = '#142235';
      ctx.fillRect(12, y - 28, 336, 80);
      label(labels[i], 180, y - 10, color, 15);
      line(left, y + 9, right, y + 9, '#546884');
      dot(left, y + 9, 4, now >= sent ? color : '#546884');
      dot(right, y + 9, 5, now >= arrival ? color : '#546884');
      if (now >= sent && now < arrival) {
        const x = left + (right - left) * (now - sent) / travel;
        if (i === 0) {
          ctx.strokeStyle = color;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x - 11, y + 9);
          ctx.quadraticCurveTo(x - 5, y - 2, x, y + 9);
          ctx.quadraticCurveTo(x + 5, y + 20, x + 11, y + 9);
          ctx.stroke();
        } else {
          line(x - 8, y + 9, x + 8, y + 9, color, 2);
          line(x, y + 3, x, y + 15, color, 2);
          dot(x, y + 9, 4, '#fff4d2');
        }
      }
      label((vi ? 'Phát lúc ' : 'Sent at ') + sent, 62, y + 37, quiet);
      label((vi ? 'Đi mất ' : 'Travels for ') + travel, 180, y + 37, quiet);
      label((vi ? 'Đến lúc ' : 'Arrives at ') + arrival, 298, y + 37, now >= arrival ? color : quiet);
    });

    const gap = signals[1].arrival - signals[0].arrival;
    label(vi ? 'Đồng hồ: ' + time + ' nhịp' : 'Clock: ' + time + ' ticks', 180, 249, ink, 14);
    label(vi ? 'Chớp sáng đến muộn ' + gap + ' nhịp' : 'Flash arrives ' + gap + ' ticks later', 180, 269, ink, 14);
    return vi
      ? 'Theo nhịp tự đặt, sóng phát lúc ' + signals[0].sent + ' và đến lúc ' + signals[0].arrival +
        '; ánh sáng phát lúc ' + signals[1].sent + ' và đến lúc ' + signals[1].arrival + '.'
      : 'In toy ticks, the wave leaves at ' + signals[0].sent + ' and arrives at ' + signals[0].arrival +
        '; light leaves at ' + signals[1].sent + ' and arrives at ' + signals[1].arrival + '.';
  },
  check() {
    const [wave, late] = this.init({ cause: 'departure' });
    const [, slow] = this.init({ cause: 'travel' });
    if (late.travel !== wave.travel || slow.sent !== wave.sent) {
      throw Error('Vary only emission or travel time in each scenario');
    }
    if (late.arrival - wave.arrival !== 2 || slow.arrival !== late.arrival) {
      throw Error('Either scenario must account for the same toy arrival gap');
    }
  },
};
