const multiplier = 38;
const maxInput = 2;

export default {
  title: { en: 'One small change on two rulers', vi: 'Hai thước đo mức thay đổi' },
  intro: {
    en: 'Choose how many parts α changes by. The picture shows the change in μ proposed by H-0010. One step on the upper ruler represents one part; one step on the lower ruler represents 38 parts.',
    vi: 'Chọn α tăng hay giảm bao nhiêu phần. Hình cho thấy μ sẽ thay đổi thế nào theo H-0010. Mỗi nấc của thước phía trên ứng với một phần; mỗi nấc của thước phía dưới ứng với 38 phần.',
  },
  real: {
    en: ['A part means the same fraction of each quantity’s own starting value. The proposed multiplier compares those fractions.'],
    vi: ['Mỗi mức thay đổi được tính so với giá trị ban đầu của đại lượng đó. Trên cả hai thước, một phần chỉ cùng một tỉ lệ của giá trị ban đầu, nên ta so được hai mức thay đổi bằng phép nhân.'],
  },
  toy: {
    en: ['The input is made up. No clock measurements appear here. The animation traces the multiplication, not the passage of time.'],
    vi: ['Con số đầu vào do ta chọn làm ví dụ. Hình không dùng số đo đồng hồ. Chuyển động chỉ minh họa phép nhân, không biểu diễn thời gian trôi.'],
  },
  controls: [{
    id: 'parts', type: 'range', min: -maxInput, max: maxInput, step: 1, value: 1,
    label: { en: 'Change in α (parts)', vi: 'Mức thay đổi của α (số phần)' },
  }],
  seconds: 5,
  loop: true,
  init({ parts }) {
    return { alpha: parts, mu: parts * multiplier };
  },
  draw(ctx, { alpha, mu }, t, lang) {
    const vi = lang === 'vi';
    const mint = '#85e4d4', gold = '#f6bf94', ink = '#f4f1e8', muted = '#cbd1e4';
    const signed = n => n < 0 ? `−${Math.abs(n)}` : n > 0 ? `+${n}` : '0';
    const count = n => `${signed(n)} ${vi ? 'phần' : Math.abs(n) === 1 ? 'part' : 'parts'}`;
    const label = (value, x, y, color, size = 14, align = 'left') => {
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const capsule = (x, y, w, h, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, radius);
      ctx.fill();
    };
    const ruler = (name, value, unit, top, color, phase) => {
      label(name, 18, top + 17, color, 15);
      label(count(value), 342, top + 17, ink, 15, 'right');
      const y = top + 42, center = 180, spacing = 68;
      capsule(18, y - 12, 324, 24, 6, '#213246');
      for (let tick = -maxInput; tick <= maxInput; tick++) {
        const x = center + tick * spacing;
        ctx.fillStyle = tick === 0 ? muted : '#7086a0';
        ctx.fillRect(x - 1, y - 8, 2, 16);
        label(signed(tick * unit), x, y + 30, muted, 13, 'center');
      }

      const pointer = center + value / unit * spacing;
      if (value !== 0 && phase > 0) {
        const trace = center + (pointer - center) * phase;
        capsule(Math.min(center, trace), y - 2, Math.abs(trace - center), 4, 2, color);
      }
      capsule(pointer - 6, y - 8, 12, 16, 5, color);
      capsule(pointer - 1, y - 4, 2, 8, 1, '#0b131e');
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    label(vi ? 'Ví dụ với số tự chọn' : 'Made-up example', 18, 25, muted);
    const phase = delay => t === 0 ? 1 : Math.max(0, Math.min(1, (t - delay) / 1.3));
    ruler(vi ? 'Hằng số cấu trúc tinh tế (α)' : 'Fine-structure constant (α)', alpha, 1, 40, mint, phase(0));
    ruler(vi ? 'Tỉ số khối lượng (μ)' : 'Mass ratio (μ)', mu, multiplier, 131, gold, phase(1.3));

    capsule(18, 226, 324, 38, 7, '#142335');
    label(`${signed(alpha)} × ${multiplier} → ${signed(mu)}`, 180, 251, ink, 16, 'center');
    return vi
      ? `Ví dụ tự chọn: α đổi ${count(alpha)}. Nhân với ${multiplier}, ta được mức đổi ${count(mu)} cho μ.`
      : `Made-up example: α changes by ${count(alpha)}. Multiplying by ${multiplier} gives ${count(mu)} for μ.`;
  },
  check() {
    if (this.init({ parts: 1 }).mu !== 38 || this.init({ parts: 0 }).mu !== 0 ||
        this.init({ parts: -2 }).mu !== -76 || this.init({ parts: 2 }).mu !== 76) {
      throw Error('The proposal multiplies the signed fractional change by 38');
    }
  },
};
