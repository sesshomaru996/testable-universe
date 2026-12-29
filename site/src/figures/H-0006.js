export default {
  title: { en: 'A brief change in the clock rule', vi: 'Khi quy tắc chạy đồng hồ đổi trong chốc lát' },
  intro: {
    en: 'Run the program and watch the ratio of the two ticking rates. Keep the seed and add noise. Can you still pick out the step and the return to the old rhythm?',
    vi: 'Cho chương trình chạy rồi nhìn tỉ số nhịp của hai đồng hồ. Giữ nguyên hạt giống và tăng nhiễu. Bạn còn nhận ra lúc tỉ số nhảy lên rồi trở về mức cũ không?',
  },
  real: {
    en: ['Different atomic transitions can respond differently to a change in the strength of electromagnetism, α. Comparing rates cancels the units.'],
    vi: ['Khi độ mạnh của tương tác điện từ α thay đổi, các chuyển mức nguyên tử có thể chịu ảnh hưởng khác nhau. Chia hai tần số cho nhau thì đơn vị triệt tiêu.'],
  },
  toy: {
    en: ['We program random jumps in α and invent the clock responses. The page calls for a repeatable trigger, not just a strange reading.'],
    vi: ['Ta tự đặt cách đồng hồ phản ứng và cho α nhảy ngẫu nhiên. Giả thuyết cần một tác nhân lặp lại được, chứ thấy một số đo lạ thì chưa đủ.'],
  },
  controls: [
    { id: 'rate', type: 'range', min: 0, max: 5, step: .5, value: 1, label: { en: 'Fault chance per eligible step (%)', vi: 'Xác suất lỗi mỗi bước có thể phát lỗi (%)' } },
    { id: 'seed', type: 'range', min: 1, max: 99, step: 1, value: 7, label: { en: 'Seed', vi: 'Hạt giống' } },
    { id: 'noise', type: 'range', min: 0, max: 1, step: .05, value: .15, label: { en: 'Detector noise', vi: 'Nhiễu máy dò' } },
  ],
  seconds: 12,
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
  init(params) { return this.model(params); },
  draw(ctx, frames, t, lang) {
    const vi = lang === 'vi', n = Math.floor(t*20), f = frames[n];
    ctx.textAlign = 'center'; ctx.font = '14px system-ui';
    ctx.fillStyle = f.shift ? '#f6bf94' : '#cbd1e4';
    ctx.fillText(f.shift ? (vi ? 'Lỗi: α tăng' : 'Fault: α rises') : (vi ? 'α ở mức ban đầu' : 'α at baseline'),180,26);
    const clock = (x,turns,label,color) => {
      const a = turns*2*Math.PI;
      ctx.strokeStyle = color; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x,75,28,0,2*Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x,75); ctx.lineTo(x+23*Math.sin(a),75-23*Math.cos(a)); ctx.stroke();
      ctx.fillStyle = color; ctx.fillText(label,x,124);
    };
    clock(89,f.a,'A','#85e4d4'); clock(271,f.b,'B','#bdacff');
    ctx.fillStyle = '#cbd1e4'; ctx.fillText(vi ? 'Máy dò: tỉ số nhịp A/B' : 'Detector: rate ratio A/B',180,151);
    ctx.fillRect(22,222,316,1); ctx.fillText('1',11,227);
    ctx.strokeStyle = '#85e4d4'; ctx.lineWidth = 1.5; ctx.beginPath();
    for (let i=0;i<=n;i++) {
      const x = 22+i*316/240;
      ctx.lineTo(x,222-39*(frames[i].sample-1));
      if (frames[i].shift) {
        ctx.fillStyle = '#f6bf94'; ctx.fillRect(x,258,2,4);
      }
    }
    ctx.stroke(); ctx.fillStyle = '#f6bf94'; ctx.fillText(vi ? 'lỗi' : 'fault',314,151);
    const value = f.sample.toFixed(2);
    return vi ? `Bước ${n}: máy dò ghi tỉ số ${value}. Số lần phát lỗi: ${f.faults}. ` + (f.shift ? 'A đang chạy nhanh hơn, B chậm hơn.' : 'Cả hai đang chạy theo nhịp thường.')
      : `Step ${n}: the detector reads ${value}. Faults so far: ${f.faults}. ` + (f.shift ? 'A runs faster and B slower.' : 'Both clocks tick at their usual rates.');
  },
  check() {
    const p = { seed: 7, rate: 5, noise: 0 }, run = this.model(p), i = run.findIndex(f => f.shift);
    if (i < 1 || run[i-1].sample !== 1 || run[i+19].sample <= 1 || run[i+20].sample !== 1) throw Error('Expected temporary step');
    if (this.model({ ...p, noise: 1 }).some((f,j) => f.a !== run[j].a) || this.model({ ...p, rate: 0 }).some(f => f.shift)) throw Error('Noise or disabled fault changed rule');
  },
};
