export default {
  title: { en: 'Three newborn universes', vi: 'Ba vũ trụ vừa ra đời' },
  intro: {
    en: 'Change the seed to give each world a new start. How far can a flash travel in the same number of reference ticks? Watch how often a second clock ticks meanwhile.',
    vi: 'Đổi hạt giống để mỗi vũ trụ có một khởi đầu mới. Trong cùng số nhịp của đồng hồ chuẩn, ánh sáng đi được bao xa? Thử xem ở đâu thanh màu tím dài hơn thì đồng hồ thứ hai chạy thế nào.',
  },
  real: {
    en: ['The strength of electromagnetism, α, can affect the ratio of two atomic clock rates. Comparing speeds also requires specified rulers and clocks.'],
    vi: ['Độ mạnh của tương tác điện từ, α, có thể ảnh hưởng đến tỉ số nhịp của hai đồng hồ nguyên tử. Muốn so tốc độ, ta cũng phải nói rõ dùng thước và đồng hồ nào.'],
  },
  toy: {
    en: ['We assign limits at birth and make the second clock tick faster for larger α (purple bar). These invented rules use a common toy ruler and reference clock, not a theory of collapse.'],
    vi: ['Ta tự đặt giới hạn lúc vũ trụ ra đời, cho đồng hồ thứ hai chạy nhanh hơn khi α lớn hơn. Các vũ trụ dùng chung thước và đồng hồ chuẩn giả định. Ta chưa tính gì từ sự co sập.'],
  },
  controls: [
    { id: 'seed', type: 'range', min: 1, max: 99, step: 1, value: 7, label: { en: 'Seed', vi: 'Hạt giống' } },
  ],
  seconds: 8,
  model({ seed }) {
    const random = () => (seed = (1664525*seed + 1013904223) >>> 0) / 4294967296;
    return ['A','B','C'].map(name => {
      const speed = .3 + .7*random(), strength = random();
      return { name, speed, strength, rate: .5 + strength };
    });
  },
  init(params) { return this.model(params); },
  draw(ctx, worlds, t, lang) {
    const vi = lang === 'vi';
    ctx.font = '13px system-ui'; ctx.textAlign = 'center'; ctx.fillStyle = '#cbd1e4';
    ctx.fillText(vi ? 'Đường đi của ánh sáng' : 'Distance light can travel', 126, 22);
    ctx.fillText(vi ? 'Đồng hồ 2' : 'Clock 2', 301, 22);
    const distances = worlds.map(({ name, speed, strength, rate },i) => {
      const y = 58+76*i, d = speed*t;
      ctx.fillStyle = '#cbd1e4'; ctx.fillText(name,17,y+4);
      ctx.fillRect(35,y,200,1);
      for (let k=0;k<=8;k++) ctx.fillRect(35+25*k,y-5,1,11);
      ctx.fillStyle = '#85e4d4'; ctx.fillRect(35,y-2,25*d,4);
      ctx.beginPath(); ctx.arc(35+25*d,y,5,0,Math.PI*2); ctx.fill();
      ctx.fillText(vi ? 'Giới hạn' : 'Speed limit',65,y+28);
      ctx.fillRect(106,y+20,55*speed,7);
      ctx.fillStyle = '#bdacff'; ctx.fillText('α',186,y+28); ctx.fillRect(198,y+20,55*strength,7);
      ctx.strokeStyle = '#f6bf94'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(301,y,20,0,Math.PI*2); ctx.stroke();
      const a = 2*Math.PI*rate*t;
      ctx.beginPath(); ctx.moveTo(301,y); ctx.lineTo(301+16*Math.sin(a),y-16*Math.cos(a)); ctx.stroke();
      ctx.fillStyle = '#f6bf94'; ctx.fillText((rate*t).toFixed(1),301,y+39);
      return name + ': ' + d.toFixed(2);
    });
    const fastest = worlds.reduce((a,b) => a.speed > b.speed ? a : b).name;
    ctx.fillStyle = '#cbd1e4'; ctx.fillText((vi ? 'Nhịp chuẩn: ' : 'Reference ticks: ') + t.toFixed(1),150,268);
    return vi ? `Sau ${t.toFixed(1)} nhịp chuẩn, số vạch ánh sáng đi được là ${distances.join('; ')}. Ở ${fastest}, giới hạn tốc độ cao nhất.`
      : `After ${t.toFixed(1)} reference ticks, light has travelled this many ruler divisions: ${distances.join('; ')}. ${fastest} has the highest speed limit.`;
  },
  check() {
    const [a,b] = this.model({ seed: 7 });
    if (a.speed === b.speed || a.speed === this.model({ seed: 8 })[0].speed || (a.rate-b.rate)*(a.strength-b.strength) <= 0) throw Error('Birth rules lost their effect');
  },
};
