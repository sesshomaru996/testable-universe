export default {
  title: { en: 'What doubles when space stretches?', vi: 'Cái gì tăng gấp đôi khi không gian giãn ra?' },
  intro: {
    en: 'Watch the gap between the galaxies. Choose a different starting point to see what another doubling means.',
    vi: 'Hãy nhìn khoảng cách giữa hai thiên hà. Đổi mốc bắt đầu để xem khoảng cách tăng gấp đôi thêm một lần nghĩa là gì.',
  },
  real: {
    en: ['If a distance grows with the expansion, it doubles each time the scale of the universe doubles. The galaxies themselves do not have to double in size.'],
    vi: ['Một khoảng cách giãn ra cùng không gian sẽ tăng gấp đôi mỗi khi kích thước vũ trụ tăng gấp đôi. Bản thân các thiên hà không vì thế mà phải lớn gấp đôi.'],
  },
  toy: {
    en: ['The grid lines spread apart with the galaxies to show the stretching. The rulers below use a fixed scale for comparison. The drawn galaxies, background stars and animation speed are illustrative. The replay does not predict whether or when a doubling will happen.'],
    vi: ['Các đường lưới giãn ra cùng hai thiên hà để minh họa sự giãn nở. Hai thước bên dưới dùng cùng một tỷ lệ cố định để ta dễ so sánh. Hình thiên hà, các sao nền và tốc độ hoạt ảnh chỉ để minh họa. Hình không dự đoán khoảng cách có tăng gấp đôi hay không, cũng không dự đoán khi nào.'],
  },
  controls: [
    { id: 'startAt', type: 'select', value: 'today', label: { en: 'Start at', vi: 'Bắt đầu từ' }, options: [
      { value: 'today', en: 'today’s gap', vi: 'khoảng cách hôm nay' },
      { value: 'double', en: 'twice today’s gap', vi: 'gấp đôi khoảng cách hôm nay' },
    ] },
  ],
  seconds: 8,
  loop: true,
  init({ startAt }) {
    const start = startAt === 'double' ? 2 : 1;
    return { start, end: 2 * start };
  },
  separation({ start, end }, progress) {
    return start + (end - start) * progress;
  },
  draw(ctx, state, t, lang) {
    const vi = lang === 'vi';
    const mint = '#85e4d4', gold = '#f6bf94', ink = '#dce5f3';
    const progress = Math.min(1, Math.max(0, (t / this.seconds - 0.1) / 0.7));
    const gap = this.separation(state, progress);
    const number = n => new Intl.NumberFormat(vi ? 'vi-VN' : 'en', { maximumFractionDigits: 1 }).format(n);
    const label = (value, x, y, color, size = 14) => {
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = 'center';
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const line = (x, y, endX, endY, color, width = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(endX, endY);
      ctx.stroke();
    };
    const circle = (x, y, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    };
    const galaxy = (x, y, tilt, color, haloColor) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(tilt);
      ctx.fillStyle = haloColor;
      ctx.beginPath();
      ctx.ellipse(0, 0, 23, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      for (const arm of [0, Math.PI]) {
        ctx.beginPath();
        for (let step = 0; step <= 32; step++) {
          const angle = arm + step * Math.PI / 16, radius = 2 + step * 0.6;
          const point = [radius * Math.cos(angle), radius * Math.sin(angle) * 0.6];
          if (step === 0) ctx.moveTo(...point);
          else ctx.lineTo(...point);
        }
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = color;
        ctx.stroke();
      }
      circle(0, 0, 4, color);
      circle(0, 0, 2, '#fff4df');
      ctx.restore();
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    label(vi ? 'Khoảng cách so với hôm nay' : 'Gap compared with today', 180, 26, ink);
    label(`${number(gap)}×`, 180, 60, mint, 28);

    const centre = 180, galaxyY = 127, halfGap = 36 * gap;
    for (let column = -5; column <= 5; column++) {
      const x = centre + column * halfGap / 2;
      if (x >= 16 && x <= 344) line(x, 77, x, 177, '#23334c');
    }
    for (let row = -2; row <= 2; row++) {
      const y = galaxyY + row * halfGap / 2;
      if (y >= 77 && y <= 177) line(16, y, 344, y, '#252f43');
    }
    for (const [x, y, radius] of [[33, 95, 1], [83, 149, 1.4], [113, 89, 1], [149, 154, 1], [207, 93, 1.2],
      [246, 160, 1.4], [286, 102, 1.5], [317, 158, 1], [331, 109, 1]]) circle(x, y, radius, '#8c96b3');
    galaxy(centre - halfGap, galaxyY, -0.45, mint, '#193a43');
    galaxy(centre + halfGap, galaxyY, 0.42, gold, '#433242');

    const ruler = (halfWidth, y, color) => {
      const left = centre - halfWidth, right = centre + halfWidth;
      line(left, y, right, y, color, 2);
      line(left, y - 5, left, y + 5, color, 2);
      line(right, y - 5, right, y + 5, color, 2);
    };
    ruler(halfGap, 191, mint);
    label(vi ? 'Khoảng cách trên hình' : 'Gap in the picture', 180, 215, mint);
    ruler(36, 235, '#899bb4');
    label(vi ? 'Khoảng cách hôm nay' : 'Today’s gap', 180, 260, ink);

    return vi
      ? `Hình cho hai thiên hà xa nhau dần: khoảng cách tăng từ ${state.start} lên ${state.end} lần khoảng cách hôm nay. Hai thiên hà vẫn giữ nguyên kích thước.`
      : `The picture stretches the gap from ${state.start} to ${state.end} times today’s distance. The galaxies stay the same size.`;
  },
  check() {
    const today = this.init({ startAt: 'today' });
    const double = this.init({ startAt: 'double' });
    const initial = this.separation(today, 0);
    const first = this.separation(today, 1);
    const second = this.separation(double, 1);
    if (initial !== 1 || first !== 2 * initial || this.separation(double, 0) !== first || second !== 2 * first) {
      throw Error('The two illustrated doublings must take the same gap from one to two to four times today’s distance');
    }
  },
};
