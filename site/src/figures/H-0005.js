const quarterSteps = (min, max) => Array.from({ length: (max - min) * 4 + 1 }, (_, step) => {
  const value = String(min + step / 4);
  return { value, en: value, vi: value.replace('.', ',') };
});

export default {
  title: { en: 'Same wavelength, fewer crests?', vi: 'Cùng bước sóng mà ít đỉnh sóng hơn?' },
  intro: {
    en: 'The mint bands highlight the crests of the proposed wave. Give it more momentum along the second time direction and watch its crests tilt. The receiver stays put and records only our time. Now lengthen the wave and watch the lower trace: do the crests still pass?',
    vi: 'Các dải xanh ngọc làm nổi bật đỉnh của sóng giả định. Tăng động lượng theo chiều thời gian thứ hai để xem các đỉnh sóng nghiêng đi. Máy thu đứng yên và chỉ ghi tín hiệu theo thời gian của ta. Bây giờ hãy tăng bước sóng và nhìn đồ thị phía dưới: các đỉnh sóng còn lần lượt đi qua không?',
  },
  real: {
    en: ['In this flat wave equation and these units, subtract the square of the extra momentum from the square of the ordinary angular frequency. Angular frequency is the angle swept out per unit of time, in radians, with one full turn per cycle. A negative remainder allows exponential growth.'],
    vi: ['Trong phương trình sóng và hệ đơn vị đang dùng, ta lấy bình phương tần số góc của sóng thường trừ bình phương động lượng theo chiều thời gian thứ hai. Tần số góc cho biết góc quét được trong một đơn vị thời gian, tính bằng radian; mỗi chu kỳ ứng với một vòng tròn. Nếu hiệu âm, nhiễu động có thể tăng theo hàm mũ.'],
  },
  toy: {
    en: ['The second time is hypothetical. We choose units in which the ordinary wave speed is one. The receiver samples at a fixed reading of the second time. We shrink the growing trace to fit and replay the same interval. No source or stable theory is assumed.'],
    vi: ['Chiều thời gian thứ hai là giả định. Ta chọn đơn vị sao cho tốc độ của sóng thường bằng một. Máy thu lấy tín hiệu tại một số đo cố định của chiều thời gian thứ hai. Ta thu nhỏ đồ thị tăng theo hàm mũ cho vừa hình rồi phát lại cùng một khoảng thời gian. Hình không giả định có nguồn phát hay lý thuyết ổn định.'],
  },
  controls: [
    { id: 'length', type: 'select', value: '2', options: quarterSteps(1, 5), label: { en: 'Wavelength', vi: 'Bước sóng' } },
    { id: 'q', type: 'select', value: '2.5', options: quarterSteps(0, 3), label: { en: 'Momentum along the second time', vi: 'Động lượng theo chiều thời gian thứ hai' } },
  ],
  seconds: 6,
  loop: true,
  model({ length, q }) {
    const k = 2*Math.PI/length, square = k*k - q*q;
    return { k, q, square, w: Math.sqrt(Math.max(0,square)), growth: Math.sqrt(Math.max(0,-square)) };
  },
  init({ length, q }) { return this.model({ length: Number(length), q: Number(q) }); },
  wave(m, t, x = 0, second = 0) {
    return Math.cos(m.k*x + m.q*second - m.w*t) * Math.exp(m.growth*(t-this.seconds));
  },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', ordinary = '#bdacff', extra = '#85e4d4';
    const ink = '#cbd1e4', gold = '#f6bf94', panel = '#152335';
    const label = (value, x, y, color = ink, align = 'left') => {
      ctx.font = '14px system-ui';
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const dot = (x, y, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fill();
    };
    const elapsed = Math.min(t, this.seconds);
    const format = (n, places) => n.toFixed(places).replace('.', vi ? ',' : '.');

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    label(vi ? '↑ Thời gian thứ hai' : '↑ Second time', 20, 24);
    label(vi ? 'Không gian →' : 'Space →', 340, 24, ink, 'right');
    ctx.fillStyle = '#102536';
    ctx.fillRect(20, 36, 320, 96);
    ctx.fillStyle = '#1c3547';
    for (let x = 40; x < 340; x += 20) ctx.fillRect(x, 36, 1, 96);
    for (let y = 48; y < 132; y += 12) ctx.fillRect(20, y, 320, 1);
    ctx.fillStyle = extra;
    for (let x = 20; x < 340; x += 4) {
      for (let y = 36; y < 132; y += 4) {
        const height = this.wave(m, elapsed, (x + 2 - 180) / 38, (84 - y - 2) / 38);
        ctx.globalAlpha = 0.78 * Math.max(0, height) ** 2;
        ctx.fillRect(x, y, 4, 4);
      }
    }
    ctx.globalAlpha = 1;

    // The antenna tip is the fixed sampling point in the wave field.
    ctx.fillStyle = '#826b63';
    ctx.fillRect(179, 96, 2, 43);
    ctx.fillStyle = gold;
    ctx.fillRect(179, 83, 2, 13);
    ctx.fillRect(169, 94, 22, 15);
    ctx.fillStyle = '#132033';
    ctx.fillRect(172, 97, 16, 9);
    dot(180, 84, 7, '#132033');
    dot(180, 84, 4, gold);
    dot(183, 101, 2.5, 0.12 + this.wave(m, elapsed) > 0 ? extra : '#4a6275');
    label(vi ? 'Máy thu cố định' : 'Fixed receiver', 180, 155, gold, 'center');

    const left = 140, right = 330;
    const cursor = left + (right - left) * elapsed / this.seconds;
    const trace = (y, name, color, signal) => {
      ctx.fillStyle = panel;
      ctx.fillRect(20, y - 17, 320, 34);
      label(name, 28, y + 5, color);
      ctx.fillStyle = '#3d4c61';
      ctx.fillRect(left, y, right - left, 1);
      ctx.fillRect(cursor, y - 14, 1, 28);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(left, y - 12 * signal(0));
      for (let i = 1; i <= 190; i++) {
        const s = elapsed * i / 190;
        ctx.lineTo(left + (cursor - left) * i / 190, y - 12 * signal(s));
      }
      ctx.stroke();
      dot(cursor, y - 12 * signal(elapsed), 3, color);
    };
    trace(183, vi ? 'Sóng thường' : 'Ordinary wave', ordinary, s => Math.cos(m.k * s));
    trace(226, vi ? 'Sóng giả định' : 'Proposed wave', extra, s => this.wave(m, s));
    label(vi ? 'Thời gian ở máy thu →' : 'Time at the receiver →', 340, 266, ink, 'right');

    if (m.square < 0) {
      const factor = format(Math.exp(m.growth * elapsed), 1);
      return vi ? `Phương trình cho bình phương tần số góc âm. Sóng không dao động; nhiễu động trong hình lớn gấp ${factor} lần lúc đầu.`
        : `The equation gives a negative squared angular frequency. Instead of oscillating, the drawn disturbance is ${factor} times its starting size.`;
    }
    const cycles = w => format(w * elapsed / (2 * Math.PI), 2);
    if (m.q === 0) {
      return vi ? `Không có dao động theo chiều thời gian thứ hai. Hai đồ thị trùng nhau: máy thu ghi nhận ${cycles(m.k)} chu kỳ ở mỗi sóng.`
        : `No oscillation along the second time. The traces are identical: each wave has advanced by ${cycles(m.k)} cycles.`;
    }
    const gap = format(m.q * m.q, 3);
    return vi ? `Máy thu ghi nhận ${cycles(m.k)} chu kỳ của sóng thường và ${cycles(m.w)} chu kỳ của sóng giả định. Hai bình phương tần số góc chênh nhau ${gap} theo đơn vị của hình.`
      : `At the receiver, the ordinary wave has advanced by ${cycles(m.k)} cycles and the proposed wave by ${cycles(m.w)} cycles. The squared angular frequencies differ by ${gap} in the figure’s units.`;
  },
  check() {
    for (const length of [1,2]) {
      const m = this.model({ length, q: 2 });
      if (Math.abs(m.k*m.k-m.w*m.w-4)>1e-9) throw Error('Offset must be in squared frequency');
    }
    const g = this.model({ length: 5, q: 2 });
    if (g.w || this.wave(g,2) <= this.wave(g,1) || Math.abs(this.wave(g,1)**2-this.wave(g,0)*this.wave(g,2)) > 1e-10) throw Error('Expected exponential growth');
  },
};
