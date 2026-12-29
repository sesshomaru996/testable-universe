export default {
  title: { en: 'How often does the lamp flash?', vi: 'Bao lâu đèn lại lóe sáng?' },
  intro: {
    en: 'Hold the lamp just outside the horizon. Move it closer and compare its flashes with those of an identical lamp far away. What would a distant receiver see?',
    vi: 'Giữ đèn đứng yên bên ngoài chân trời sự kiện. Thử đưa đèn lại gần chân trời hơn rồi nhìn từ xa, so nhịp chớp của nó với một chiếc đèn giống hệt đặt cạnh bạn.',
  },
  real: {
    en: ['For a stationary lamp outside a nonrotating, uncharged black hole, the distant tick rate and light frequency both scale by √(1 − rₛ/r). Locally, light still travels at its usual speed.'],
    vi: ['Với đèn đứng yên ngoài lỗ đen không quay, không tích điện, người ở rất xa thấy cả nhịp đồng hồ và tần số ánh sáng giảm theo hệ số √(1 − rₛ/r). Ở cạnh đèn, ta vẫn đo được tốc độ ánh sáng như thường.'],
  },
  toy: {
    en: ['Colour suggests redshift. We compare steady rhythms, leaving out travel delays and the motion of a falling lamp.'],
    vi: ['Màu chỉ gợi ý độ dịch đỏ. Ta so hai nhịp đều, bỏ qua thời gian truyền tin và chuyển động của đèn khi rơi.'],
  },
  controls: [
    { id: 'r', type: 'range', min: 1.01, max: 5, step: 0.01, value: 1.25, label: { en: 'Radius from centre (× horizon radius)', vi: 'Bán kính tính từ tâm (lần bán kính chân trời)' } },
  ],
  seconds: 10,
  model({ r }) { return { r, rate: Math.sqrt(1 - 1 / r) }; },
  init(params) { return this.model(params); },
  draw(ctx, { r, rate }, t, lang) {
    const vi = lang === 'vi', turn = 2 * Math.PI;
    ctx.font = '13px system-ui'; ctx.textAlign = 'center';
    const ring = (x, y, radius, color) => {
      ctx.strokeStyle = color; ctx.beginPath(); ctx.arc(x, y, radius, 0, turn); ctx.stroke();
    };
    ctx.lineWidth = 2;
    ring(53, 50, 36, '#bdacff');
    ctx.fillStyle = '#cbd1e4';
    ctx.fillText(vi ? 'chân trời' : 'horizon', 53, 55);
    ctx.fillRect(90, 49, 143, 1);
    ctx.fillText('r = ' + r.toFixed(2) + ' rₛ', 217, 29);
    ctx.fillStyle = '#f6bf94';
    ctx.fillRect(53 + 36 * r - 3, 44, 6, 12);
    const row = (y, speed, color, label) => {
      const ticks = speed * t, a = turn * ticks;
      ctx.fillStyle = color; ctx.fillText(label, 214, y - 31);
      ring(44, y, 25, color);
      ctx.beginPath(); ctx.moveTo(44, y);
      ctx.lineTo(44 + 21 * Math.sin(a), y - 21 * Math.cos(a)); ctx.stroke();
      ctx.globalAlpha = (1 - ticks % 1) ** 5;
      ctx.beginPath(); ctx.arc(44, y, 23, 0, turn); ctx.fill(); ctx.globalAlpha = 1;
      // Same travel speed on both strips; lower frequency stretches the wave.
      ctx.beginPath();
      for (let x = 0; x <= 250; x++) ctx.lineTo(88 + x, y - 17 * Math.sin(turn * speed * (t - x / 34)));
      ctx.stroke();
      for (let n = 0; n <= 250 * speed / 34; n++) {
        const x = 34 * (n + ticks % 1) / speed;
        if (x <= 250) ctx.fillRect(87 + x, y + 24, 3, 8);
      }
    };
    row(130, 1, '#85e4d4', vi ? 'Đèn cạnh bạn' : 'Lamp beside you');
    const tint = [246,191,148].map((v,i) => Math.round(v + rate * ([133,228,212][i] - v)));
    row(226, rate, 'rgb(' + tint.join(',') + ')', vi ? 'Đèn gần lỗ đen' : 'Lamp near the hole');
    const near = (rate * t).toFixed(1), far = t.toFixed(1), pct = (100 * rate).toFixed(1);
    return vi ? `Đồng hồ cạnh bạn đi được ${far} vòng, đồng hồ trên đèn đi được ${near} vòng. Tần số ánh sáng nhận được còn ${pct}% so với lúc phát.`
      : `Your clock has made ${far} turns and the lamp’s clock ${near}. You receive the light at ${pct}% of its original frequency.`;
  },
  check() {
    if (this.model({ r: 4 / 3 }).rate !== 0.5 || this.model({ r: 1 }).rate !== 0) throw Error('Wrong Schwarzschild factor');
  },
};
