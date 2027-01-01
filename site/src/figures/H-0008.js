export default {
  title: { en: 'One flash, two energy bands', vi: 'Một chớp sáng, hai dải năng lượng' },
  intro: {
    en: 'The flashes start together. The white dot marks how far along the journey we look. The curves show when each flash is brightest at that point. Double the energy gap, then double the scale too.',
    vi: 'Hai chớp sáng xuất phát cùng lúc. Chấm trắng đánh dấu nơi ta đang xét trên đường đi. Mỗi đường cong cho biết chớp sáng mạnh nhất vào lúc nào khi đi qua đó. Thử tăng gấp đôi độ chênh năng lượng, rồi tăng gấp đôi cả thang năng lượng.',
  },
  real: {
    en: ['The picture uses the proposed rule: for a fixed stretch of the journey, the delay is proportional to the energy gap divided by the energy scale.'],
    vi: ['Hình dùng quy luật được đề xuất: trên một đoạn đường cố định, độ trễ tỉ lệ với độ chênh năng lượng chia cho thang năng lượng.'],
  },
  toy: {
    en: ['The pulses start together and have invented shapes. One tick is the assumed delay for a gap of one unit over the full trip when the energy scale equals the Planck energy. We exaggerate the separation and ignore expansion. These are not recordings of GRB 221009A.'],
    vi: ['Hai chớp sáng xuất phát cùng lúc và có hình dạng do ta tự đặt. Một nhịp là độ trễ giả định sau cả hành trình khi năng lượng chênh một đơn vị và thang năng lượng bằng năng lượng Planck. Ta phóng đại độ lệch và bỏ qua sự giãn nở của vũ trụ. Đây không phải dữ liệu của GRB 221009A.'],
  },
  controls: [
    { id: 'gap', type: 'range', min: 0, max: 8, step: 1, value: 4, label: { en: 'Energy gap (relative units)', vi: 'Độ chênh năng lượng (đơn vị quy ước)' } },
    { id: 'scale', type: 'range', min: 1, max: 10, step: 1, value: 1, label: { en: 'Scale (× Planck energy)', vi: 'Thang (× năng lượng Planck)' } },
  ],
  seconds: 7,
  loop: true,
  model({ gap, scale }, fraction) { return fraction * gap / scale; },
  init(params) { return params; },
  draw(ctx, params, t, lang) {
    const vi = lang === 'vi';
    const fraction = Math.min(1, t / (this.seconds * 0.78));
    const shift = this.model(params, fraction);
    const mint = '#85e4d4', gold = '#f6bf94', ink = '#e2e8f5';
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
    const shape = (points, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      for (const point of points.slice(1)) ctx.lineTo(...point);
      ctx.closePath();
      ctx.fill();
    };
    const line = (x1, y1, x2, y2, color, width = 1, dash = []) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    ctx.fillStyle = '#14233a';
    ctx.fillRect(12, 10, 336, 83);
    for (const [x, y] of [[22, 24], [77, 66], [91, 23], [129, 32], [152, 73],
      [185, 23], [218, 64], [243, 26], [274, 65], [329, 65], [339, 24]]) {
      dot(x, y, 1, '#526583');
    }
    line(48, 43, 312, 43, '#62779d', 1, [3, 4]);
    line(48, 43, 48 + 264 * fraction, 43, '#9fbbda', 2);

    // A burst at one end of the route, and a small Earth at the other.
    dot(48, 43, 21, '#382e50');
    dot(48, 43, 14, '#72517c');
    shape([[48, 20], [51, 39], [66, 33], [54, 43], [67, 53], [51, 48],
      [48, 64], [45, 48], [29, 53], [42, 43], [31, 32], [45, 39]], gold);
    dot(48, 43, 5, '#fff3d6');
    dot(312, 43, 21, '#405e85');
    dot(312, 43, 18, '#214364');
    shape([[297, 39], [302, 31], [310, 29], [313, 35], [307, 38], [309, 43], [302, 44]], '#71b6af');
    shape([[310, 45], [317, 43], [321, 47], [316, 52], [314, 58], [310, 53]], '#71b6af');
    shape([[321, 32], [327, 39], [327, 46], [322, 43], [318, 37]], '#71b6af');
    const marker = 48 + 264 * fraction;
    dot(marker, 43, 4, '#ffffff');
    label(vi ? 'Nguồn' : 'Source', 48, 84, ink, 'center');
    label(vi ? 'Trái Đất' : 'Earth', 312, 84, ink, 'center');

    const first = 60, second = first + 32 * shift;
    line(first, 123, first, 239, '#62779d', 1, [3, 4]);
    line(second, 190, second, 239, gold, 1, [3, 4]);
    const pulse = (peak, baseline, color, shade) => {
      const left = 16, right = 344;
      const height = x => {
        const width = x < peak ? 7 : 13;
        const offset = (x - peak) / width;
        return 28 * Math.exp(-offset * offset);
      };
      ctx.fillStyle = shade;
      ctx.beginPath();
      ctx.moveTo(left, baseline);
      for (let x = left; x <= right; x++) ctx.lineTo(x, baseline - height(x));
      ctx.lineTo(right, baseline);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(left, baseline - height(left));
      for (let x = left + 1; x <= right; x++) ctx.lineTo(x, baseline - height(x));
      ctx.stroke();
      dot(peak, baseline - 28, 4, color);
    };
    label(params.gap === 0 ? (vi ? 'Chớp thứ nhất' : 'First flash') : (vi ? 'Năng lượng thấp' : 'Lower energy'), 16, 114, mint);
    pulse(first, 155, mint, '#193f45');
    label(params.gap === 0 ? (vi ? 'Cùng năng lượng' : 'Same energy') : (vi ? 'Năng lượng cao' : 'Higher energy'), 16, 178, gold);
    pulse(second, 218, gold, '#473736');

    if (shift === 0) {
      dot(first, 239, 3, ink);
    } else {
      line(first, 239, second, 239, ink, 2);
      for (const x of [first, second]) line(x, 235, x, 243, ink);
    }
    const ticks = n => n.toFixed(2).replace('.', vi ? ',' : '.');
    label(vi ? 'Thời gian từ đỉnh đầu →' : 'Time from first peak →', 16, 267);
    label(vi ? 'Cách nhau ' + ticks(shift) + ' nhịp' : ticks(shift) + ' ticks apart', 344, 267, gold, 'right');

    // Keep the accessible summary steady during playback; sliders update it.
    const finalGap = ticks(this.model(params, 1));
    return vi
      ? 'Tới Trái Đất, hai đỉnh sáng cách nhau ' + finalGap + ' nhịp.'
      : 'At Earth, the peaks are ' + finalGap + ' ticks apart.';
  },
  check() {
    const delay = (gap, scale, fraction = 1) => this.model({ gap, scale }, fraction);
    if (delay(0, 1) !== 0 || delay(4, 1, 0) !== 0 || delay(4, 1) !== 4 ||
        delay(8, 2) !== delay(4, 1) || delay(8, 1, 1 / 2) !== delay(4, 1) ||
        delay(4, 8) !== 1 / 2) throw Error('Linear delay must grow with energy separation and shrink with scale');
  },
};
