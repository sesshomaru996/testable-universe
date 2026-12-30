export default {
  title: { en: 'What drift in μ would we expect?', vi: 'Ta dự đoán μ trôi bao nhiêu?' },
  intro: {
    en: 'Choose a drift for α and a multiplier R. The dot marks your prediction for μ. Start traces the line for other choices of α at the same R.',
    vi: 'Chọn mức trôi của α và hệ số R. Chấm tròn là mức trôi dự đoán của μ. Bấm Chạy để vẽ đường dự đoán khi mức trôi của α thay đổi còn R giữ nguyên.',
  },
  real: {
    en: ['The shaded band spans one reported uncertainty either side of the μ drift inferred by Lange and colleagues from atomic clocks. The horizontal line marks their central estimate.'],
    vi: ['Dải màu trải sang hai bên giá trị trung tâm (đường ngang) một khoảng bằng độ bất định mà Lange và cộng sự công bố khi suy ra mức trôi của μ từ đồng hồ nguyên tử.'],
  },
  toy: {
    en: ['You supply the drift of α and R. The line multiplies them, ignoring uncertainty in α. The animation draws possible pairs, not a history of the constants.'],
    vi: ['Bạn tự chọn mức trôi của α và R. Đường thẳng biểu diễn tích của hai số đó, bỏ qua độ bất định của α. Hình vẽ lần lượt các cặp giá trị có thể có, không diễn tả diễn biến theo thời gian.'],
  },
  controls: [
    { id: 'alpha', type: 'range', min: -2, max: 2, step: 0.1, value: 1, label: { en: 'Drift of α (10⁻¹⁸ per year)', vi: 'Mức trôi α (10⁻¹⁸ mỗi năm)' } },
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
    const x = a => 192 + 70 * a, y = m => 128 - 0.84 * m;
    const fmt = n => n.toFixed(1).replace('.', vi ? ',' : '.');
    const unit = vi ? '10⁻¹⁸ mỗi năm' : '10⁻¹⁸ per year';
    ctx.textAlign = 'left';
    ctx.font = '14px system-ui';
    ctx.fillStyle = '#85e4d4';
    ctx.fillText(vi ? 'μ · Dải đồng hồ' : 'μ · Clock band', 12, 22);
    ctx.fillStyle = '#f6bf94';
    ctx.fillText((vi ? '● Dự đoán: ' : '● Prediction: ') + fmt(mu), 178, 22);
    ctx.fillStyle = '#204749';
    ctx.fillRect(x(-2), y(high), 280, y(low) - y(high));
    ctx.fillStyle = '#85e4d4';
    ctx.fillRect(x(-2), y(centre), 280, 2);
    ctx.fillStyle = '#cbd1e4';
    ctx.textAlign = 'right';
    for (const m of [-100, low, 0, high, 100]) ctx.fillText(String(m), 44, y(m) + 5);
    ctx.fillRect(x(0), y(100), 1, 168);
    ctx.fillRect(x(-2), y(0), 280, 1);
    ctx.textAlign = 'center';
    for (let a = -2; a <= 2; a++) {
      ctx.fillRect(x(a), y(0) - 3, 1, 7);
      ctx.fillText(String(a), x(a), 235);
    }
    ctx.fillText((vi ? 'Mức trôi α · Hai trục: ' : 'Drift of α · Both axes: ') + unit, 180, 263);
    const end = -2 + 4 * t / this.seconds;
    ctx.strokeStyle = ctx.fillStyle = '#f6bf94';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x(-2), y(-2 * ratio)); ctx.lineTo(x(end), y(end * ratio)); ctx.stroke();
    ctx.beginPath(); ctx.arc(x(alpha), y(mu), 6, 0, Math.PI * 2); ctx.fill();
    return 'α: ' + fmt(alpha) + ' × ' + ratio + ' → μ: ' + fmt(mu) + '. ' +
      (vi ? 'Dải đồng hồ cho μ: ' : 'Clock band for μ: ') + low + ' … ' + high + ' (' + unit + ').';
  },
  check() {
    const predict = (alpha, ratio) => this.model({ alpha, ratio });
    const { low, high, mu } = predict(1, 38);
    if (low !== -44 || high !== 28 || mu !== 38 || predict(-1, 38).mu !== -38 ||
        predict(0, 50).mu !== 0 || predict(2, 14).mu !== high)
      throw Error('Check signed fractional drifts and the Lange uncertainty band');
  },
};
