export default {
  title: { en: 'Which way can a flash go?', vi: 'Ánh đèn có thể truyền theo hướng nào?' },
  intro: {
    en: 'Slide the first coefficient from +1 to −1. Follow the highlighted slice up the diagram. Can a step along the fourth axis cancel a step across the room, as light requires?',
    vi: 'Kéo hệ số đầu từ +1 sang −1. Nhìn theo vạch ngang đi lên. Liệu số hạng ứng với trục thứ tư có thể bù vừa đủ cho quãng đường ngang phòng để tổng bằng 0 như với ánh sáng không?',
  },
  real: {
    en: ['With the other two distances zero, light needs dx² + a du² = 0. Only a negative coefficient gives a cone. At zero the formula loses a direction.'],
    vi: ['Khi hai khoảng cách kia bằng 0, đường ánh sáng phải thỏa dx² + a du² = 0. Chỉ khi a âm mới có nón ánh sáng. Khi a bằng 0, công thức mất một chiều.'],
  },
  toy: {
    en: ['The sweep scans a drawing. It is not time passing before time exists, or a mechanism for changing the sign.'],
    vi: ['Vạch ngang chỉ quét qua hình vẽ. Ta không giả sử thời gian đã trôi khi chưa có thời gian, cũng chưa giải thích vì sao dấu đổi.'],
  },
  controls: [
    { id: 'a', type: 'range', min: -1, max: 1, step: 0.1, value: 1, label: { en: 'First coefficient a', vi: 'Hệ số đầu a' } },
  ],
  seconds: 6,
  model({ a }) { return { a, slope: a < 0 ? Math.sqrt(-a) : null }; },
  init(params) { return this.model(params); },
  draw(ctx, { a, slope }, t, lang) {
    const vi = lang === 'vi', h = 145 * t / this.seconds;
    ctx.textAlign = 'center'; ctx.font = '15px system-ui'; ctx.fillStyle = '#cbd1e4';
    const term = a === 1 ? 'dw²' : a === -1 ? '−dt²' : a + ' du²';
    ctx.fillText(term + ' + dx² + dy² + dz²', 180, 24);
    ctx.font = '13px system-ui';
    ctx.fillText(a < 0 ? (vi ? 'thời gian ↑' : 'time ↑') : (vi ? 'trục thứ tư ↑' : 'fourth axis ↑'), 180, 51);
    ctx.fillRect(180, 62, 1, 161); ctx.fillRect(12, 220, 336, 1);
    ctx.fillText(a < 0 ? (vi ? 'đèn' : 'lamp') : (vi ? 'gốc' : 'origin'), 180, 243);
    ctx.fillText(vi ? 'ngang phòng →' : 'across room →', 287, 264);
    ctx.fillStyle = '#bdacff'; ctx.fillRect(14, 220 - h, 332, 2);
    ctx.fillStyle = '#f6bf94'; ctx.beginPath(); ctx.arc(180, 220, 5, 0, 2*Math.PI); ctx.fill();
    const u = (h / 145).toFixed(2);
    if (slope === null) {
      ctx.fillStyle = '#f6bf94';
      ctx.fillText(a === 0 ? (vi ? 'Mất một chiều' : 'One term vanishes') : (vi ? 'Bốn chiều không gian' : 'Four spatial directions'), 88, 264);
      return a === 0 ? (vi ? `Ở mức ${u}, trục thứ tư không góp gì vào tổng. Chưa có nón ánh sáng.` : `At slice ${u}, the fourth axis contributes nothing. There is no light cone.`)
        : (vi ? `Ở mức ${u}, số hạng đầu là ${(a*u*u).toFixed(3)}. Đi ngang chỉ làm tổng tăng thêm nên không có đường cho ánh sáng.` : `At slice ${u}, the first term is ${(a*u*u).toFixed(3)}. Moving sideways only adds to it, so there is no light path.`);
    }
    for (const side of [-1, 1]) {
      ctx.strokeStyle = '#85e4d4'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(180, 220); ctx.lineTo(180 + side*145*slope, 75); ctx.stroke();
      ctx.fillStyle = '#85e4d4'; ctx.beginPath(); ctx.arc(180 + side*h*slope, 220-h, 5, 0, 2*Math.PI); ctx.fill();
    }
    const x = (slope * h / 145).toFixed(2);
    return vi ? `Ở mức ${u}, ánh sáng đi được ${x} đơn vị về mỗi phía. Hai số hạng trái dấu bù nhau.`
      : `At slice ${u}, the flash reaches ${x} units either way. The two terms cancel.`;
  },
  check() {
    const s = this.model({ a: -.4 }).slope;
    if (Math.abs(s*s - .4) > 1e-9 || [0,1].some(a => this.model({ a }).slope !== null)) throw Error('Wrong null directions');
  },
};
