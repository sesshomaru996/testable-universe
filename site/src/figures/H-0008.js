export default {
  title: { en: 'One flash, two energy bands', vi: 'Một chớp sáng, hai dải năng lượng' },
  intro: {
    en: 'The peaks coincide at the source. Watch how the predicted gap changes on the way to Earth. Try doubling the energy gap, then doubling the scale too.',
    vi: 'Hai đỉnh sáng trùng nhau lúc phát. Xem độ trễ dự đoán thay đổi thế nào trên đường tới Trái Đất. Thử tăng độ chênh năng lượng lên gấp đôi, rồi tăng cả thang năng lượng lên gấp đôi.',
  },
  real: {
    en: ['For the proposed linear delay on a fixed journey, the time shift scales with the energy gap divided by the energy scale.'],
    vi: ['Theo quy luật tuyến tính đang xét, trên cùng một hành trình, độ lệch giờ tỉ lệ với độ chênh năng lượng chia cho thang năng lượng.'],
  },
  toy: {
    en: ['The pulses start together and have invented shapes. One tick is the assumed delay for a gap of one unit over the full trip at the Planck scale. We exaggerate the separation and ignore expansion. These are not recordings of GRB 221009A.'],
    vi: ['Ta tự vẽ hai xung cùng xuất phát, phóng đại độ lệch và bỏ qua sự giãn nở của vũ trụ. Một nhịp là độ trễ giả định sau cả hành trình khi năng lượng chênh một đơn vị và thang năng lượng bằng năng lượng Planck. Đây không phải dữ liệu của GRB 221009A.'],
  },
  controls: [
    { id: 'gap', type: 'range', min: 0, max: 8, step: 1, value: 4, label: { en: 'Energy gap (relative units)', vi: 'Độ chênh năng lượng (đơn vị quy ước)' } },
    { id: 'scale', type: 'range', min: 1, max: 10, step: 1, value: 1, label: { en: 'Scale (× Planck energy)', vi: 'Thang (× năng lượng Planck)' } },
  ],
  seconds: 6,
  model({ gap, scale }, fraction) { return fraction * gap / scale; },
  init(params) { return params; },
  draw(ctx, params, t, lang) {
    const vi = lang === 'vi', fraction = t / this.seconds;
    const shift = this.model(params, fraction), peak = 72 + 28 * shift;
    const mint = '#85e4d4', gold = '#f6bf94';
    ctx.font = '14px system-ui';
    ctx.fillStyle = '#cbd1e4';
    ctx.fillText(vi ? 'Nguồn' : 'Source', 14, 22);
    ctx.fillText(vi ? 'Trái Đất' : 'Earth', 286, 22);
    ctx.fillRect(78, 16, 195, 1);
    ctx.fillStyle = mint;
    ctx.beginPath(); ctx.arc(78 + fraction * 195, 16, 5, 0, Math.PI * 2); ctx.fill();
    const pulse = (x, y, color, label) => {
      ctx.fillStyle = color;
      ctx.fillText(label, 16, y - 59);
      ctx.strokeStyle = color; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 16; i <= 344; i++) {
        const d = (i - x) / (i < x ? 7 : 16);
        ctx.lineTo(i, y - 46 * Math.exp(-d * d));
      }
      ctx.stroke();
    };
    pulse(72, 115, mint, params.gap === 0 ? (vi ? 'Xung thứ nhất' : 'First pulse') : vi ? 'Dải năng lượng thấp' : 'Lower energy');
    pulse(peak, 211, gold, params.gap === 0 ? (vi ? 'Xung cùng năng lượng' : 'Same energy') : vi ? 'Dải năng lượng cao' : 'Higher energy');
    ctx.fillStyle = '#cbd1e4';
    for (const x of [72, peak]) ctx.fillRect(x, 215, 1, 24);
    ctx.fillRect(72, 227, peak - 72, 2);
    ctx.fillText(vi ? 'Thời gian so với đỉnh đầu →' : 'Time from first peak →', 16, 262);
    const ticks = shift.toFixed(2);
    return vi ? 'Hai đỉnh cách nhau ' + ticks.replace('.', ',') + ' nhịp.' : 'The peaks are ' + ticks + ' ticks apart.';
  },
  check() {
    const delay = (gap, scale, fraction = 1) => this.model({ gap, scale }, fraction);
    if (delay(0, 1) !== 0 || delay(4, 1, 0) !== 0 || delay(4, 1) !== 4 ||
        delay(8, 2) !== delay(4, 1) || delay(8, 1, 1 / 2) !== delay(4, 1) ||
        delay(4, 8) !== 1 / 2) throw Error('Linear delay must grow with energy separation and shrink with scale');
  },
};
