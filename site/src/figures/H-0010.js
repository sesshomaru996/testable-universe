export default {
  title: { en: 'What drift in μ would we expect?', vi: 'Ta dự đoán μ trôi bao nhiêu?' },
  intro: {
    en: 'Choose a drift for α and a multiplier R. The dot marks your prediction for μ. Press Start to trace the line for other choices of α at the same R.',
    vi: 'Chọn mức trôi của α và hệ số R. Chấm tròn là mức trôi dự đoán của μ. Bấm Chạy để vẽ đường dự đoán khi mức trôi của α thay đổi còn R giữ nguyên.',
  },
  real: {
    en: ['The dashed line marks the central μ drift estimated by Lange and colleagues from atomic clocks. The shaded band extends one reported uncertainty on either side.'],
    vi: ['Đường nét đứt đánh dấu ước lượng trung tâm của Lange và cộng sự về mức trôi của μ, suy ra từ đồng hồ nguyên tử. Dải màu kéo dài về mỗi phía một khoảng bằng độ bất định mà nhóm công bố.'],
  },
  toy: {
    en: ['You supply the drift of α and R. The line multiplies them, ignoring uncertainty in α. The animation draws possible pairs, not a history of the constants.'],
    vi: ['Bạn tự chọn mức trôi của α và R. Đường thẳng biểu diễn tích của hai số đó, bỏ qua độ bất định của α. Hình vẽ lần lượt các cặp giá trị có thể có, không diễn tả diễn biến theo thời gian.'],
  },
  controls: [
    { id: 'alpha', type: 'range', min: -2, max: 2, step: 0.1, value: 1, label: { en: 'Drift of α (10⁻¹⁸ per year)', vi: 'Mức trôi của α (10⁻¹⁸ mỗi năm)' } },
    { id: 'ratio', type: 'range', min: 0, max: 50, step: 1, value: 38, label: { en: 'Multiplier R', vi: 'Hệ số R' } },
  ],
  seconds: 4,
  model({ alpha, ratio }) {
    // Fractional rates in 10⁻¹⁸ per year, as in T1 and fact.mu_clock.
    const centre = -8, uncertainty = 36;
    return { alpha, ratio, mu: alpha * ratio, centre, low: centre - uncertainty, high: centre + uncertainty };
  },
  init(params) { return this.model(params); },
  draw(ctx, { alpha, ratio, mu, centre, low, high }, t, lang) {
    const vi = lang === 'vi';
    const mint = '#91eadc', gold = '#ffd39b', ink = '#d7e5f4', muted = '#adc0d8';
    const x = a => 194 + 66 * a, y = m => 156 - 0.65 * m;
    const fmt = n => n.toFixed(1).replace('-', '−').replace('.', vi ? ',' : '.');
    const tick = n => String(n).replace('-', '−');
    const unit = vi ? '10⁻¹⁸ mỗi năm' : '10⁻¹⁸ per year';
    const label = (value, px, py, color = ink, align = 'left', size = 14) => {
      ctx.fillStyle = color;
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = align;
      ctx.fillText(value, px, py);
    };
    const line = (x1, y1, x2, y2, color, width = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };
    const dot = (px, py, r, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, 2 * Math.PI);
      ctx.fill();
    };

    const backdrop = ctx.createLinearGradient(0, 0, 0, 280);
    backdrop.addColorStop(0, '#17293e');
    backdrop.addColorStop(1, '#0b131e');
    ctx.fillStyle = backdrop;
    ctx.fillRect(0, 0, 360, 280);

    // An instrument face identifies the clock band; a gold marker identifies a trial prediction.
    line(18, 18, 18, 46, '#527985', 2);
    line(42, 18, 42, 46, '#527985', 2);
    dot(30, 32, 14, '#284953');
    dot(30, 32, 11, '#112a38');
    line(30, 25, 30, 32, mint, 2);
    line(30, 32, 35, 35, mint, 2);
    dot(30, 32, 2, mint);
    label(vi ? 'Khoảng từ đồng hồ' : 'Clock band for μ', 53, 27, mint);
    label(`${tick(low)} … ${tick(high)}`, 53, 47, ink);
    dot(205, 32, 14, '#4e3940');
    dot(205, 32, 6, gold);
    label(vi ? 'Dự đoán' : 'Prediction', 227, 27, gold);
    label(`μ: ${fmt(mu)}`, 227, 47, ink);
    line(16, 59, 344, 59, '#344a64');

    label(vi ? 'Mức trôi của μ' : 'Drift of μ', 16, 80);
    ctx.fillStyle = '#102033';
    ctx.fillRect(x(-2), y(100), x(2) - x(-2), y(-100) - y(100));
    ctx.fillStyle = '#234c54';
    ctx.fillRect(x(-2), y(high), x(2) - x(-2), y(low) - y(high));
    for (const a of [-2, -1, 0, 1, 2]) {
      line(x(a), y(100), x(a), y(-100) + 4, a === 0 ? '#7893ac' : '#344b61');
      label(tick(a), x(a), 245, muted, 'center', 13);
    }
    for (const m of [-100, low, 0, high, 100]) {
      const color = m === low || m === high ? mint : muted;
      line(x(-2) - 5, y(m), x(-2), y(m), color);
      label(tick(m), 49, y(m) + 5, color, 'right', 13);
    }
    line(x(-2), y(0), x(2), y(0), '#7893ac');
    ctx.setLineDash([4, 4]);
    line(x(-2), y(centre), x(2), y(centre), mint);
    ctx.setLineDash([]);
    const end = -2 + 4 * Math.min(1, t / this.seconds);
    line(x(-2), y(-2 * ratio), x(end), y(end * ratio), gold, 2);
    dot(x(alpha), y(mu), 8, '#0e1c2c');
    dot(x(alpha), y(mu), 5, gold);
    label((vi ? 'Mức trôi của α · Hai trục: ' : 'Drift of α · Both axes: ') + unit, 180, 267, ink, 'center', 13);

    return (vi ? 'Mức trôi đã chọn của α: ' : 'Chosen α drift: ') + fmt(alpha) + ' × ' + ratio +
      (vi ? ' → Mức trôi dự đoán của μ: ' : ' → Predicted μ drift: ') + fmt(mu) + '. ' +
      (vi ? 'Khoảng ước lượng cho μ từ đồng hồ: ' : 'Clock band for μ: ') + tick(low) + ' … ' + tick(high) + ' (' + unit + ').';
  },
  check() {
    const predict = (alpha, ratio) => this.model({ alpha, ratio });
    const { low, high, mu } = predict(1, 38);
    if (low !== -44 || high !== 28 || mu !== 38 || predict(-1, 38).mu !== -38 ||
        predict(0, 50).mu !== 0 || predict(2, 14).mu !== high)
      throw Error('Check signed fractional drifts and the Lange uncertainty band');
  },
};
