export default {
  title: { en: 'A brief change in the clock rule', vi: 'Khi quy tắc của đồng hồ đổi trong chốc lát' },
  intro: {
    en: 'The gold bands mark when the fine-structure constant is higher in the model. The mint line shows what the instrument reads. Keep the run number and jump chance fixed, then add noise. Can you still make out the step and the return to the old level?',
    vi: 'Dải vàng đánh dấu khoảng thời gian hằng số cấu trúc tinh tế cao hơn mức ban đầu. Đường xanh cho biết thiết bị đo được gì. Giữ nguyên mã lượt chạy và xác suất nhảy, rồi tăng nhiễu. Bạn còn nhận ra lúc tỉ số nhảy lên rồi trở về mức cũ không?',
  },
  real: {
    en: ['Different atomic transitions can respond differently to a change in the fine-structure constant. Dividing one ticking rate by the other cancels the units.'],
    vi: ['Khi hằng số cấu trúc tinh tế thay đổi, tần số của các chuyển mức nguyên tử khác nhau có thể đổi theo những cách khác nhau. Chia hai tần số cho nhau thì đơn vị triệt tiêu.'],
  },
  toy: {
    en: ['We choose the clocks’ responses and use the run number to generate random jump times. A jump lasts one simulated second, and the program pauses before allowing another. Noise changes the reading, not the clocks. The noise slider goes from no noise to the maximum in this toy, not a percentage error in the ratio. A real test would need a repeatable trigger, not just a strange reading.'],
    vi: ['Ta tự đặt cách đồng hồ phản ứng và dùng mã lượt chạy để chọn ngẫu nhiên thời điểm nhảy. Hằng số giữ mức cao trong một giây mô phỏng. Khi hằng số về mức cũ, chương trình đợi một lúc mới cho phép nhảy tiếp. Nhiễu chỉ làm đổi số đọc, không làm đổi nhịp đồng hồ. Thanh trượt đi từ không nhiễu đến mức nhiễu tối đa của mô hình, không biểu thị sai số phần trăm của tỉ số. Muốn thử thật thì phải có tác nhân lặp lại được; chỉ thấy số đọc lạ thì chưa đủ.'],
  },
  controls: [
    {
      id: 'rate', type: 'select', value: 1,
      label: { en: 'Chance of a jump per eligible step', vi: 'Xác suất nhảy mỗi bước đủ điều kiện' },
      options: Array.from({ length: 11 }, (_, i) => {
        const value = i / 2, percent = String(value);
        return { value, en: percent + '%', vi: percent.replace('.', ',') + '%' };
      }),
    },
    { id: 'seed', type: 'range', min: 1, max: 99, step: 1, value: 7, label: { en: 'Run number', vi: 'Mã lượt chạy' } },
    { id: 'noise', type: 'range', min: 0, max: 100, step: 5, value: 15, label: { en: 'Reading noise level (%)', vi: 'Mức nhiễu của số đọc (%)' } },
  ],
  seconds: 12,
  loop: true,
  model({ seed, rate, noise }) {
    const random = () => (seed = (1664525*seed + 1013904223) >>> 0) / 4294967296;
    let end = -40, a = 0, b = 0, faults = 0;
    return Array.from({ length: 241 }, (_,i) => {
      const roll = random();
      if (i >= 15 && i < 210 && i >= end+24 && roll*100 < rate) {
        end = i+20; faults++;
      }
      const shift = i < end ? .2 : 0;
      const A = 1+2*shift, B = 1-shift;
      const sample = A/B + noise*(random()-.5)*1.5;
      const frame = { a, b, shift, sample, faults };
      a += A/20; b += B/20;
      return frame;
    });
  },
  init({ seed, rate, noise }) { return this.model({ seed, rate: Number(rate), noise: noise / 100 }); },
  draw(ctx, frames, t, lang) {
    const vi = lang === 'vi', n = Math.min(frames.length - 1, Math.max(0, Math.floor(t * 20)));
    const f = frames[n], mint = '#85e4d4', gold = '#f6bf94', violet = '#bdacff', ink = '#cbd1e4';
    const value = f.sample.toFixed(2).replace('.', vi ? ',' : '.');
    const status = f.shift
      ? (vi ? 'Hằng số cao hơn mức cũ' : 'Constant above baseline')
      : (vi ? 'Hằng số ở mức cũ' : 'Constant at baseline');
    const label = (s, x, y, color = ink, size = 14, align = 'left') => {
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(s, x, y);
    };
    const dot = (x, y, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fill();
    };
    const clock = (x, turns, name, color) => {
      const y = 77;
      dot(x + 2, y + 3, 32, '#060c15');
      dot(x, y, 32, color);
      dot(x, y, 29, '#24354c');
      dot(x, y, 25, '#101c2b');
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let i = 0; i < 12; i++) {
        const angle = i * Math.PI / 6;
        const start = i % 3 === 0 ? 18 : 21;
        ctx.moveTo(x + start * Math.sin(angle), y - start * Math.cos(angle));
        ctx.lineTo(x + 23 * Math.sin(angle), y - 23 * Math.cos(angle));
      }
      ctx.stroke();
      const angle = turns * 2 * Math.PI;
      ctx.strokeStyle = f.shift ? gold : ink;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x - 5 * Math.sin(angle), y + 5 * Math.cos(angle));
      ctx.lineTo(x + 18 * Math.sin(angle), y - 18 * Math.cos(angle));
      ctx.stroke();
      dot(x, y, 3, color);
      label(name, x, 126, color, 15, 'center');
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    ctx.fillStyle = '#19283b';
    ctx.fillRect(14, 9, 332, 26);
    label(status, 24, 27, f.shift ? gold : ink, 15);
    label((vi ? 'Bước ' : 'Step ') + n, 336, 27, ink, 14, 'right');
    clock(96, f.a, vi ? 'Đồng hồ A' : 'Clock A', mint);
    clock(264, f.b, vi ? 'Đồng hồ B' : 'Clock B', violet);

    const left = 40, right = 344, top = 159, bottom = 245;
    const dx = (right - left) / (frames.length - 1);
    const y = sample => 216 - 34 * (sample - 1);
    label(vi ? 'Tỉ số: nhịp A chia nhịp B' : 'Tick-rate ratio: A over B', 17, 149);
    label(value, 342, 149, mint, 18, 'right');
    ctx.fillStyle = '#121e2e';
    ctx.fillRect(left, top, right - left, bottom - top);
    ctx.fillStyle = '#4a382e';
    for (let i = 0; i < n; i++) {
      if (frames[i].shift) ctx.fillRect(left + i * dx, top, dx, bottom - top);
    }
    if (f.shift) ctx.fillRect(left + n * dx, top, 1, bottom - top);
    for (const tick of [1, 2]) {
      ctx.fillStyle = tick === 1 ? '#7c8da9' : '#45556f';
      ctx.fillRect(left, y(tick), right - left, 1);
      label(String(tick), 31, y(tick) + 5, ink, 13, 'right');
    }
    ctx.strokeStyle = mint;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(left, y(frames[0].sample));
    for (let i = 1; i <= n; i++) {
      const x = left + i * dx;
      ctx.lineTo(x, y(frames[i - 1].sample));
      ctx.lineTo(x, y(frames[i].sample));
    }
    ctx.stroke();
    dot(left + n * dx, y(f.sample), 3, mint);
    ctx.fillStyle = gold;
    ctx.fillRect(left, 259, 10, 10);
    label(vi ? 'Hằng số cao hơn mức cũ' : 'Constant above baseline', left + 17, 269, gold, 13);
    label(vi ? 'Thời gian →' : 'Time →', right, 269, ink, 13, 'right');

    return vi
      ? `Bước ${n}: thiết bị đọc được tỉ số ${value}. Số lần đổi quy tắc trong hình: ${f.faults}. ` + (f.shift ? 'A đang chạy nhanh hơn, B chậm hơn.' : 'Cả hai đang chạy theo nhịp thường.')
      : `Step ${n}: the instrument reads a ratio of ${value}. Toy rule changes so far: ${f.faults}. ` + (f.shift ? 'A runs faster and B slower.' : 'Both clocks tick at their usual rates.');
  },
  check() {
    const p = { seed: 7, rate: 5, noise: 0 }, run = this.model(p), i = run.findIndex(f => f.shift);
    if (i < 1 || run[i-1].sample !== 1 || run[i+19].sample <= 1 || run[i+20].sample !== 1) throw Error('Expected temporary step');
    if (this.model({ ...p, noise: 1 }).some((f,j) => f.a !== run[j].a) || this.model({ ...p, rate: 0 }).some(f => f.shift)) throw Error('Noise or disabled fault changed rule');
  },
};
