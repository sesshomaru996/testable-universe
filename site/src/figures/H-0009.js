export default {
  title: { en: 'Who spent longer on the road?', vi: 'Tín hiệu nào đi đường lâu hơn?' },
  intro: {
    en: 'Move the slider to choose when the gamma rays leave. The gap between arrivals stays fixed. Zero on the source clock marks the merger. Zero on the Earth clock marks the arrival of the merger signal in the gravitational waves.',
    vi: 'Kéo thanh trượt để chọn lúc tia gamma xuất phát. Độ trễ khi đến vẫn giữ nguyên. Mốc 0 ở nguồn là lúc hai sao hợp nhất. Mốc 0 ở Trái Đất là lúc tín hiệu sóng hấp dẫn báo hai sao hợp nhất tới nơi.',
  },
  real: {
    en: ['The arrival gap uses the central measurement for GW170817 and GRB 170817A. With the two gaps on the same time scale, subtract the wait at the source from the arrival gap to get light’s travel time minus the wave’s.'],
    vi: ['Hình dùng giá trị trung tâm của độ trễ đo được giữa GW170817 và GRB 170817A. Khi độ trễ lúc đến và thời gian chờ ở nguồn được tính theo cùng một thang thời gian, lấy độ trễ trừ thời gian chờ sẽ ra thời gian đi của ánh sáng trừ thời gian đi của sóng.'],
  },
  toy: {
    en: ['The two clocks replay side by side, skipping the journey. The source clock is imagined. We let the source wait 0 to 10 seconds and leave out the small stretching of time intervals due to cosmic expansion.'],
    vi: ['Hình cho hai đồng hồ chạy cạnh nhau và lược bỏ cả hành trình. Đồng hồ ở nguồn chỉ là giả định. Ta cho nguồn chờ từ 0 đến 10 giây và bỏ qua ảnh hưởng nhỏ của sự giãn nở vũ trụ lên các khoảng thời gian này.'],
  },
  controls: [
    { id: 'wait', type: 'range', min: 0, max: 1000, step: 1, value: 174, label: { en: 'Wait at source (hundredths of a second)', vi: 'Thời gian chờ ở nguồn (đơn vị: 1/100 giây)' } },
  ],
  seconds: 7,
  loop: true,
  model({ wait }) {
    // Centiseconds throughout: gamma_delay, central value only.
    const arrival = 174;
    return { wait, arrival, difference: arrival - wait };
  },
  init(params) { return this.model(params); },
  draw(ctx, { wait, arrival, difference }, t, lang) {
    const vi = lang === 'vi';
    const mint = '#85e4d4', gold = '#ffcf8b', ink = '#d7e1ee', muted = '#a6b9cc';
    const now = 1000 * Math.min(1, t / (this.seconds * 0.82));
    const seconds = n => (n / 100).toFixed(2).replace('.', vi ? ',' : '.') + ' s';
    const x = n => 109 + 220 * n / 1000;
    const label = (value, px, py, color = ink, size = 14, align = 'left') => {
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(value, px, py);
    };
    const circle = (px, py, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, 2 * Math.PI);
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
    const orbit = (px, py, width, height, tilt, color) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(px, py, width, height, tilt, 0, 2 * Math.PI);
      ctx.stroke();
    };
    const stars = (px, py) => {
      orbit(px, py, 25, 12, -0.52, '#526d93');
      orbit(px, py, 31, 20, -0.52, '#354a67');
      circle(px - 9, py + 4, 10, '#4f5296');
      circle(px + 10, py - 5, 9, '#6b68ae');
      circle(px - 9, py + 4, 6, '#bfacff');
      circle(px + 10, py - 5, 5, '#ecddff');
      circle(px - 11, py + 2, 2, '#f9ebff');
    };
    const earth = (px, py) => {
      circle(px, py, 25, '#334f77');
      circle(px, py, 22, '#214567');
      shape([[px - 20, py - 4], [px - 15, py - 12], [px - 4, py - 14], [px + 2, py - 9],
        [px - 2, py - 3], [px - 10, py], [px - 12, py + 6], [px - 18, py + 3]], '#77bcae');
      shape([[px - 6, py + 3], [px + 3, py + 2], [px + 7, py + 8], [px + 1, py + 17],
        [px - 4, py + 13]], '#77bcae');
      shape([[px + 8, py - 15], [px + 15, py - 12], [px + 20, py - 6], [px + 16, py + 4],
        [px + 12, py], [px + 9, py - 7]], '#77bcae');
    };
    const diamond = (px, py) => shape([[px, py - 5], [px + 5, py], [px, py + 5], [px - 5, py]], mint);
    const clock = (top, name, lag, icon) => {
      const track = top + 65;
      ctx.fillStyle = '#162437';
      ctx.fillRect(9, top, 342, 112);
      ctx.fillStyle = '#25384c';
      ctx.fillRect(83, top + 12, 1, 88);
      icon(46, top + 55);
      label(name, 98, top + 26);
      label(seconds(lag), 333, top + 26, gold, 17, 'right');

      ctx.fillStyle = '#4c6075';
      ctx.fillRect(x(0), track, x(1000) - x(0), 2);
      ctx.fillStyle = '#75a2b8';
      ctx.fillRect(x(0), track, x(now) - x(0), 2);
      for (let n = 0; n <= 1000; n += 200) {
        ctx.fillStyle = '#8099ac';
        ctx.fillRect(x(n), track + 1, 1, 4);
        label(n === 1000 ? '10 s' : String(n / 100), x(n), track + 34, muted, 13, 'center');
      }

      // The two marks stay distinct even when the gamma rays leave at the merger.
      diamond(x(0), track + 12);
      ctx.fillStyle = '#a98968';
      ctx.fillRect(x(lag), track - 10, 1, 10);
      circle(x(lag), track - 13, 7, now >= lag ? '#70513d' : '#473b39');
      circle(x(lag), track - 13, 4, gold);
      circle(x(now), track + 1, 3, '#e1f5ff');
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    clock(9, vi ? 'Ở nguồn · lúc phát' : 'Source · departure', wait, stars);
    clock(127, vi ? 'Trái Đất · lúc đến' : 'Earth · arrival', arrival, earth);

    diamond(23, 259);
    label(vi ? 'Mốc hợp nhất' : 'Merger marker', 37, 264, mint);
    circle(207, 259, 4, gold);
    label(vi ? 'Tia gamma' : 'Gamma rays', 220, 264, gold);

    const gap = seconds(Math.abs(difference));
    if (!difference) return vi ? 'Hai tín hiệu mất cùng thời gian đi đường.' : 'Both signals spend the same time in flight.';
    if (difference > 0) return vi ? 'Ánh sáng đi đường lâu hơn ' + gap + '.' : 'Light spends ' + gap + ' longer in flight.';
    return vi ? 'Sóng hấp dẫn đi đường lâu hơn ' + gap + '.' : 'Gravitational waves spend ' + gap + ' longer in flight.';
  },
  check() {
    const travelGap = wait => this.model({ wait }).difference;
    if (travelGap(0) !== 174 || travelGap(174) !== 0 || travelGap(1000) !== -826)
      throw Error('Emission lag must reverse the inferred lead once it exceeds the arrival gap');
  },
};
