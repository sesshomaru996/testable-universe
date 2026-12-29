export default {
  title: { en: 'Where does the warmth of the cup fit?', vi: 'Cảm giác ấm khi cầm cốc đến từ đâu?' },
  intro: {
    en: 'Pick an answer, then break the links between the parts. Watch what the answer takes as basic. Does that alone tell you whether you still feel warmth?',
    vi: 'Chọn một cách trả lời rồi ngắt liên lạc giữa các phần. Xem cách giải thích ấy lấy gì làm nền tảng. Chỉ biết thế, ta có đoán được bạn còn thấy ấm không?',
  },
  real: {
    en: ['We can trace signals in the brain while someone describes a feeling.'],
    vi: ['Khi một người kể lại cảm giác của mình, ta có thể theo dõi tín hiệu trong não họ.'],
  },
  toy: {
    en: ['The dots illustrate philosophical views. They cannot tell us what anyone feels.'],
    vi: ['Các chấm minh họa những quan điểm triết học. Nhìn chúng, ta không biết ai đang có cảm giác gì.'],
  },
  controls: [
    { id: 'view', type: 'select', value: 'physical', label: { en: 'Starting point', vi: 'Cách nhìn' }, options: [
      { value: 'physical', en: 'Physicalism', vi: 'Thuyết duy vật' },
      { value: 'ideal', en: 'Idealism', vi: 'Thuyết duy tâm' },
      { value: 'dual', en: 'Dualism', vi: 'Thuyết nhị nguyên' },
      { value: 'pan', en: 'Panpsychism', vi: 'Thuyết toàn tâm' },
    ] },
    { id: 'off', type: 'checkbox', value: false, label: { en: 'Take away coordinated activity', vi: 'Ngắt hoạt động phối hợp' } },
  ],
  seconds: 6,
  model({ view, off }) {
    const links = off ? [] : [[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]];
    return { view, links, partsFeel: view === 'pan', warmth: view === 'physical' && off ? 'conditional' : 'open' };
  },
  init(params) { return this.model(params); },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', on = m.links.length > 0;
    const [basis, claim] = {
      physical: vi ? ['Tâm trí dựa vào vật chất', 'Vì sao hoạt động này lại đi kèm cảm giác ấm?']
        : ['Mind depends on the physical', 'Why should this activity feel warm at all?'],
      ideal: vi ? ['Thế giới vật chất dựa vào tâm trí', 'Tâm trí là nền tảng, nhưng chưa rõ khi nào riêng bạn thấy ấm.']
        : ['The physical world depends on mind', 'Mind is basic, but that alone doesn’t say when you feel warmth.'],
      dual: vi ? ['Tinh thần và vật chất khác nhau', 'Cần biết điều gì nối cảm giác ấm với hoạt động của não.']
        : ['Mind and matter are distinct', 'We still need a rule linking warmth to brain activity.'],
      pan: vi ? ['Từng phần có trải nghiệm sơ khai', 'Dù từng phần có trải nghiệm, vì sao bạn lại có một cảm giác chung?']
        : ['Each part has rudimentary experience', 'Even if the parts have experiences, what makes them one feeling of warmth?'],
    }[m.view];
    ctx.textAlign = 'center'; ctx.font = '14px system-ui'; ctx.fillStyle = '#bdacff'; ctx.fillText(basis, 180, 26);
    const dot = (x,y,r,color) => {
      ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
    };
    ctx.lineWidth = 1;
    const nodes = [[53,104],[138,84],[149,168],[62,181]];
    for (const [i,j] of m.links) {
      const [x,y] = nodes[i], [a,b] = nodes[j], u = (t + i*.23) % 1;
      ctx.strokeStyle = '#85e4d4'; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(a,b); ctx.stroke();
      dot(x+(a-x)*u,y+(b-y)*u,4,'#f6bf94');
    }
    nodes.forEach(([x,y],i) => {
      dot(x,y,11 + Math.sin(t*4+i),'#85e4d4');
      if (m.partsFeel) dot(x,y,5,'#bdacff');
    });
    ctx.strokeStyle = '#f6bf94'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(299,149,14,-Math.PI/2,Math.PI/2); ctx.stroke();
    ctx.strokeRect(232,125,67,53);
    for (let i=0;i<3;i++) {
      const x = 245+i*20, y = 114 - (t*12+i*9)%29;
      ctx.beginPath(); ctx.moveTo(x,y); ctx.bezierCurveTo(x+9,y-9,x-9,y-12,x,y-22); ctx.stroke();
    }
    ctx.fillStyle = '#cbd1e4'; ctx.font = '13px system-ui';
    ctx.fillText(on ? (vi ? 'Có phối hợp' : 'Linked activity') : (vi ? 'Từng phần riêng lẻ' : 'Separate parts'),100,218);
    ctx.fillText(vi ? 'Bạn thấy ấm?' : 'Feel warm?',269,218);
    const relation = {
      physical: vi ? 'Vật chất → tâm trí' : 'Physical world → mind',
      ideal: vi ? 'Tâm trí → thế giới vật chất' : 'Mind → physical world',
      dual: vi ? 'Tinh thần ≠ vật chất' : 'Mind ≠ matter',
      pan: vi ? 'Nhiều góc nhìn → một góc nhìn?' : 'Many points of view → one?',
    };
    ctx.fillStyle = '#bdacff'; ctx.fillText(relation[m.view],180,255);
    const phase = t < 2 ? (vi ? 'Bạn cầm cốc.' : 'You pick up the cup.') : t < 4 ? (vi ? 'Hơi nước bốc lên.' : 'Steam rises.') : (vi ? 'Cốc vẫn còn ấm.' : 'The cup is still warm.');
    const status = on ? (vi ? 'Các phần đang phối hợp.' : 'The parts work together.') : (vi ? 'Các phần đã ngừng phối hợp.' : 'The parts no longer work together.');
    const without = {
      ideal: vi ? 'Tâm trí vẫn là nền tảng. Điều đó không đảm bảo riêng bạn còn thấy ấm.' : 'Mind remains basic. That needn’t mean you still feel warmth.',
      dual: vi ? 'Tinh thần khác vật chất, nhưng chưa chắc cảm giác ấm có thể tồn tại riêng.' : 'Mind is distinct from matter, but the feeling might still depend on this activity.',
      pan: vi ? 'Từng phần vẫn có trải nghiệm sơ khai. Còn cảm giác ấm của bạn thì sao?' : 'The parts still have rudimentary experiences. What about your feeling of warmth?',
    };
    const answer = m.warmth === 'conditional' ? (vi ? 'Nếu chính hoạt động này là cơ sở vật lý cần có thì bạn không còn thấy ấm.' : 'If this activity is the necessary physical basis, you no longer feel warmth.') : on ? claim : without[m.view];
    return phase + ' ' + status + ' ' + answer;
  },
  check() {
    const a = this.model({ view: 'pan', off: true }), b = this.model({ view: 'physical', off: true });
    if (a.links.length || !a.partsFeel || a.warmth !== 'open' || b.partsFeel || b.warmth !== 'conditional') throw Error('Confused parts with the whole');
  },
};
