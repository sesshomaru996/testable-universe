export default {
  title: { en: 'Same wavelength, fewer crests?', vi: 'Cùng bước sóng mà ít đỉnh sóng hơn?' },
  intro: {
    en: 'Give the wave momentum along the second time axis. Watch the bands tilt. The receiver stays at the dot and records only our time. Now lengthen the wave. Do the crests still go by?',
    vi: 'Thử tăng động lượng theo chiều thời gian thứ hai xem các dải sóng nghiêng đi thế nào. Máy thu ở chấm tròn chỉ ghi theo thời gian của ta. Khi tăng bước sóng, bạn còn thấy các đỉnh sóng lần lượt đi qua không?',
  },
  real: {
    en: ['In the flat wave equation here, the extra momentum subtracts its square from the ordinary squared frequency. A negative remainder allows exponential growth.'],
    vi: ['Trong phương trình sóng với hình học phẳng này, ta lấy bình phương tần số thường trừ bình phương động lượng thêm. Nếu hiệu âm, nhiễu động có thể tăng theo hàm mũ.'],
  },
  toy: {
    en: ['The second time is hypothetical. We use scaled units and rescale the growing solution to fit. No source or stable theory is assumed.'],
    vi: ['Chiều thời gian thứ hai là giả định. Ta dùng đơn vị quy ước và thu nhỏ đường tăng theo hàm mũ cho vừa hình. Chưa có nguồn phát hay lý thuyết ổn định nào ở đây.'],
  },
  controls: [
    { id: 'length', type: 'range', min: 1, max: 5, step: .25, value: 2, label: { en: 'Wavelength', vi: 'Bước sóng' } },
    { id: 'q', type: 'range', min: 0, max: 3, step: .25, value: 2.5, label: { en: 'Extra momentum', vi: 'Động lượng thêm' } },
  ],
  seconds: 6,
  model({ length, q }) {
    const k = 2*Math.PI/length, square = k*k - q*q;
    return { k, q, square, w: Math.sqrt(Math.max(0,square)), growth: Math.sqrt(Math.max(0,-square)) };
  },
  init(params) { return this.model(params); },
  wave(m, t, x = 0, second = 0) {
    return Math.cos(m.k*x + m.q*second - m.w*t) * Math.exp(m.growth*(t-this.seconds));
  },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', ordinary = '#bdacff', extra = '#85e4d4';
    ctx.font = '13px system-ui'; ctx.textAlign = 'center'; ctx.fillStyle = '#cbd1e4';
    ctx.fillText(vi ? '↑ Thời gian thứ hai' : '↑ Second time',88,20);
    ctx.fillText(vi ? 'Không gian →' : 'Space →',280,20);
    ctx.fillStyle = extra;
    for (let x = -160; x < 160; x += 3) {
      for (let y = -45; y < 45; y += 3) {
        ctx.globalAlpha = .5 + .48*this.wave(m,t,x/34,-y/34);
        ctx.fillRect(180+x,78+y,3,3);
      }
    }
    ctx.globalAlpha = 1; ctx.fillStyle = '#f6bf94';
    ctx.beginPath(); ctx.arc(180,78,5,0,2*Math.PI); ctx.fill();
    ctx.strokeStyle = '#0a0d19'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = ordinary; ctx.fillText(vi ? 'Sóng thường' : 'Ordinary wave',85,151);
    ctx.fillStyle = extra; ctx.fillText(vi ? 'Sóng đang xét' : 'Selected wave',267,151);
    ctx.fillStyle = '#cbd1e4'; ctx.fillRect(20,204,320,1);
    for (const normal of [true,false]) {
      ctx.strokeStyle = normal ? ordinary : extra; ctx.lineWidth = 2;
      ctx.setLineDash(normal ? [] : [5,3]); ctx.beginPath();
      for (let i=0;i<=320;i++) {
        const s = t*i/320, value = normal ? Math.cos(m.k*s) : this.wave(m,s);
        ctx.lineTo(20+320*s/this.seconds,204-37*value);
      }
      ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.fillStyle = '#cbd1e4'; ctx.fillText(vi ? 'Máy thu: thời gian của ta →' : 'Receiver: our time →',180,267);
    if (m.square < 0) {
      const factor = Math.exp(m.growth*t).toFixed(1);
      return vi ? `Bình phương tần số âm. Nhiễu động đã lớn gấp ${factor} lần lúc đầu thay vì dao động.`
        : `Squared frequency is negative. Instead of oscillating, this disturbance has grown to ${factor} times its starting size.`;
    }
    const cycles = w => (w*t/(2*Math.PI)).toFixed(2);
    return vi ? `Máy thu đếm được ${cycles(m.k)} chu kỳ thường và ${cycles(m.w)} chu kỳ của sóng đang xét. Hai bình phương tần số góc chênh nhau ${(m.q*m.q).toFixed(3)}.`
      : `The receiver counts ${cycles(m.k)} ordinary cycles and ${cycles(m.w)} selected cycles. The squared angular frequencies differ by ${(m.q*m.q).toFixed(3)}.`;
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
