export default {
  title: { en: 'Who spent longer on the road?', vi: 'Tín hiệu nào đi đường lâu hơn?' },
  intro: {
    en: 'Choose when the gamma rays leave. The arrival gap stays fixed. Follow the two clocks, using the merger as zero at the source and the arrival of its wave signal as zero at Earth.',
    vi: 'Chọn lúc tia gamma xuất phát. Khoảng chênh giờ đến vẫn giữ nguyên. Đồng hồ ở nguồn tính từ lúc hai sao hợp nhất. Đồng hồ ở Trái Đất tính từ lúc tín hiệu báo hai sao hợp nhất đến đây.',
  },
  real: {
    en: ['The arrival gap uses the central measurement for GW170817 and GRB 170817A. With both intervals on the same time scale, arrival gap minus emission lag gives the travel time difference.'],
    vi: ['Khoảng chênh giờ đến lấy theo giá trị trung tâm đo được cho GW170817 và GRB 170817A. Khi hai khoảng thời gian cùng tính theo một thang thời gian, lấy độ lệch giờ đến trừ độ lệch giờ phát, ta được hiệu hai thời gian đi đường.'],
  },
  toy: {
    en: ['We replay the two clock readings side by side, skipping the journey. We imagine a source clock, assume a wait of 0 to 10 seconds and ignore cosmic time dilation.'],
    vi: ['Ta cho hai đồng hồ chạy cạnh nhau, bỏ qua cả hành trình. Ta hình dung có đồng hồ ở nguồn, giả sử thời gian chờ từ 0 đến 10 giây và bỏ qua sự giãn thời gian do vũ trụ giãn nở.'],
  },
  controls: [
    { id: 'wait', type: 'range', min: 0, max: 1000, step: 1, value: 174, label: { en: 'Wait at source (hundredths of a second)', vi: 'Thời gian chờ ở nguồn (phần trăm giây)' } },
  ],
  seconds: 5,
  model({ wait }) {
    // Centiseconds throughout: gamma_delay, central value only.
    const arrival = 174;
    return { wait, arrival, difference: arrival - wait };
  },
  init(params) { return this.model(params); },
  draw(ctx, { wait, arrival, difference }, t, lang) {
    const vi = lang === 'vi', now = 1000 * t / this.seconds;
    const seconds = n => (n / 100).toFixed(2).replace('.', vi ? ',' : '.') + ' s';
    const x = n => 26 + 308 * n / 1000;
    ctx.font = '14px system-ui';
    ctx.fillStyle = '#85e4d4';
    ctx.fillText(vi ? '◆ Mốc hợp nhất' : '◆ Merger signal', 14, 22);
    ctx.fillStyle = '#f6bf94';
    ctx.fillText(vi ? '● Tia gamma' : '● Gamma rays', 214, 22);
    const clock = (y, label, lag) => {
      ctx.fillStyle = '#cbd1e4';
      ctx.textAlign = 'left'; ctx.fillText(label, 15, y - 29);
      ctx.textAlign = 'right'; ctx.fillText(seconds(lag), 345, y - 29);
      ctx.textAlign = 'center';
      ctx.fillRect(x(0), y, 308, 1);
      for (let i = 0; i <= 10; i++) {
        ctx.fillRect(x(i * 100), y - 4, 1, 9);
        ctx.fillText(String(i), x(i * 100), y + 25);
      }
      ctx.fillStyle = '#85e4d4';
      ctx.fillText('◆', x(0), y + 5);
      ctx.fillStyle = '#f6bf94';
      ctx.fillRect(x(0), y - 13, x(Math.min(now, lag)) - x(0), 3);
      ctx.beginPath(); ctx.arc(x(lag), y - 12, 6, 0, Math.PI * 2);
      ctx.strokeStyle = '#f6bf94'; ctx.stroke();
      if (now >= lag) ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(x(now), y - 20, 1, 30);
      ctx.textAlign = 'left';
    };
    clock(90, vi ? 'Tại nguồn · giờ phát' : 'At source · emission', wait);
    clock(192, vi ? 'Trái Đất · giờ đến' : 'At Earth · arrival', arrival);
    ctx.fillStyle = '#cbd1e4';
    ctx.fillText(vi ? 'Số giây tính từ mốc hợp nhất ở mỗi nơi' : 'Seconds from each merger marker', 16, 256);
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
