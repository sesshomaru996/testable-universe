export default {
  title: { en: 'Where does the warmth of the cup fit?', vi: 'Cảm giác ấm khi cầm cốc đến từ đâu?' },
  intro: {
    en: 'Pick an answer, then break the links between the parts. Watch what the answer takes as basic. Does that alone tell you whether you still feel warmth?',
    vi: 'Chọn một cách nhìn rồi ngắt các kết nối giữa những phần trong hình. Cách nhìn ấy lấy gì làm nền tảng? Chỉ biết thế, ta có đoán được bạn còn thấy ấm không?',
  },
  real: {
    en: ['We can trace signals in the brain while someone describes a feeling.'],
    vi: ['Khi một người kể lại cảm giác của mình, ta có thể theo dõi tín hiệu trong não họ.'],
  },
  toy: {
    en: ['The drawn brain and its four points aren’t a map of the brain. The violet centres in the panpsychism view stand for experience assumed to be present in the parts. Neither the colours nor the switch can tell us when anyone really feels warmth.'],
    vi: ['Bộ não và bốn điểm trên hình không phải bản đồ thật của não. Trong cách nhìn của thuyết toàn tâm, lõi màu tím tượng trưng cho trải nghiệm mà ta giả sử từng phần có. Màu sắc và nút bật tắt không cho biết khi nào ta thật sự cảm thấy ấm.'],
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
  loop: true,
  model({ view, off }) {
    const links = off ? [] : [[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]];
    return { view, links, partsFeel: view === 'pan', warmth: view === 'physical' && off ? 'conditional' : 'open' };
  },
  init(params) { return this.model(params); },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', on = m.links.length > 0;
    const mint = '#85e4d4', gold = '#f7c596', violet = '#d2baff', ink = '#e6edf6';
    const [basis, question] = {
      physical: vi ? ['Tâm trí dựa vào vật chất', 'Vì sao hoạt động ấy đi kèm cảm giác ấm?']
        : ['Mind depends on the physical', 'Why does this activity go with feeling warm?'],
      ideal: vi ? ['Thế giới vật chất dựa vào tâm trí', 'Điều gì quyết định khi nào bạn thấy ấm?']
        : ['The physical world depends on mind', 'What tells us when you feel warmth?'],
      dual: vi ? ['Tinh thần và vật chất khác nhau', 'Cảm giác ấm liên hệ thế nào với não?']
        : ['Mind and matter are distinct', 'What links brain activity and warmth?'],
      pan: vi ? ['Từng phần có trải nghiệm sơ khai', 'Nhiều góc nhìn, một cảm giác chung?']
        : ['Each part has rudimentary experience', 'How do many viewpoints become one feeling?'],
    }[m.view];
    const label = (value, x, y, color, size = 14) => {
      ctx.textAlign = 'center';
      ctx.font = `${size}px system-ui`;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const line = (x, y, toX, toY, color, width = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(toX, toY);
      ctx.stroke();
    };
    const dot = (x, y, r, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fill();
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    ctx.fillStyle = '#142737';
    ctx.fillRect(14, 46, 160, 157);
    ctx.fillStyle = '#30242e';
    ctx.fillRect(186, 46, 160, 157);
    label(basis, 180, 29, violet, 16);
    label(vi ? 'Hoạt động của não' : 'Brain activity', 94, 67, mint);
    label(vi ? 'Chiếc cốc ấm' : 'The warm cup', 266, 67, gold);

    // The outline keeps the toy network distinct from the experience it prompts us to ask about.
    ctx.fillStyle = '#214254';
    ctx.strokeStyle = '#60988f';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(62, 147);
    ctx.bezierCurveTo(48, 149, 39, 139, 43, 127);
    ctx.bezierCurveTo(37, 116, 45, 106, 54, 103);
    ctx.bezierCurveTo(54, 91, 67, 86, 76, 89);
    ctx.bezierCurveTo(87, 77, 103, 80, 111, 88);
    ctx.bezierCurveTo(124, 83, 135, 89, 139, 99);
    ctx.bezierCurveTo(154, 100, 155, 114, 149, 121);
    ctx.bezierCurveTo(156, 137, 144, 151, 130, 150);
    ctx.bezierCurveTo(126, 158, 117, 161, 111, 158);
    ctx.lineTo(114, 171);
    ctx.lineTo(105, 171);
    ctx.lineTo(94, 151);
    ctx.bezierCurveTo(82, 157, 67, 155, 62, 147);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    const nodes = [[61, 129], [87, 100], [132, 115], [106, 142]];
    m.links.forEach(([i, j]) => line(...nodes[i], ...nodes[j], '#60988f', 1.5));
    m.links.forEach(([i, j], k) => {
      const [x, y] = nodes[i], [endX, endY] = nodes[j];
      const u = (t / 2 + k / m.links.length) % 1;
      dot(x + (endX - x) * u, y + (endY - y) * u, 2.8, '#dcfff7');
    });
    for (const [x, y] of nodes) {
      dot(x, y, 8, '#142737');
      dot(x, y, 6, on ? mint : '#60988f');
      if (m.partsFeel) dot(x, y, 4, violet);
    }

    ctx.fillStyle = '#191a26';
    ctx.beginPath();
    ctx.ellipse(254, 169, 48, 6, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#d58c69';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(280, 124);
    ctx.bezierCurveTo(308, 118, 307, 151, 280, 153);
    ctx.stroke();
    ctx.fillStyle = '#c67a5a';
    ctx.beginPath();
    ctx.moveTo(221, 116);
    ctx.lineTo(284, 116);
    ctx.lineTo(280, 151);
    ctx.quadraticCurveTo(278, 167, 264, 167);
    ctx.lineTo(241, 167);
    ctx.quadraticCurveTo(227, 167, 225, 151);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = gold;
    ctx.beginPath();
    ctx.ellipse(252.5, 116, 31.5, 7, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = '#58373a';
    ctx.beginPath();
    ctx.ellipse(252.5, 116, 26, 4, 0, 0, 2 * Math.PI);
    ctx.fill();
    line(235, 132, 237, 151, gold, 2);

    // The hand holds the handle; it stays in the scene even when the toy links are off.
    ctx.fillStyle = '#e6ad87';
    ctx.beginPath();
    ctx.moveTo(339, 158);
    ctx.lineTo(313, 153);
    ctx.quadraticCurveTo(304, 151, 301, 145);
    ctx.lineTo(293, 132);
    ctx.quadraticCurveTo(289, 124, 297, 126);
    ctx.lineTo(305, 134);
    ctx.lineTo(303, 123);
    ctx.quadraticCurveTo(302, 116, 309, 118);
    ctx.quadraticCurveTo(319, 122, 324, 136);
    ctx.lineTo(339, 140);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#6577a6';
    ctx.fillRect(332, 137, 14, 23);

    ctx.lineWidth = 1.5;
    for (let i = 0; i < 3; i++) {
      const phase = (t / 2 + i / 3) % 1;
      const x = 237 + i * 15, y = 107 - phase * 13;
      ctx.strokeStyle = `rgba(247, 197, 150, ${Math.sin(Math.PI * phase)})`;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x + 6, y - 3, x - 6, y - 7, x, y - 12);
      ctx.stroke();
    }

    label(on ? (vi ? 'Có phối hợp' : 'Linked activity') : (vi ? 'Từng phần riêng lẻ' : 'Separate parts'), 94, 191, ink);
    label(vi ? 'Bạn thấy ấm?' : 'Do you feel warmth?', 266, 191, ink);
    line(14, 218, 346, 218, '#344059');
    label(vi ? 'Câu hỏi còn lại' : 'What’s left to explain', 180, 241, violet);
    label(question, 180, 264, ink);

    const status = on ? (vi ? 'Các phần đang phối hợp.' : 'The parts work together.') : (vi ? 'Các phần đã ngừng phối hợp.' : 'The parts no longer work together.');
    const without = {
      ideal: vi ? 'Tâm trí vẫn là nền tảng, nhưng chỉ biết thế thì chưa rõ bạn còn thấy ấm không.' : 'Mind remains basic. That needn’t mean you still feel warmth.',
      dual: vi ? 'Tinh thần khác vật chất, nhưng cảm giác ấm vẫn có thể phụ thuộc vào hoạt động này.' : 'Mind is distinct from matter, but the feeling might still depend on this activity.',
      pan: vi ? 'Từng phần vẫn có trải nghiệm sơ khai. Còn cảm giác ấm của bạn thì sao?' : 'The parts still have rudimentary experiences. What about your feeling of warmth?',
    };
    const answer = m.warmth === 'conditional'
      ? (vi ? 'Nếu chính hoạt động này là cơ sở vật lý cần có thì bạn không còn thấy ấm.' : 'If this activity is the necessary physical basis, you no longer feel warmth.')
      : on ? question : without[m.view];
    const scene = vi ? 'Bạn đang cầm một chiếc cốc ấm.' : 'You’re holding a warm cup.';
    return `${basis}. ${scene} ${status} ${answer}`;
  },
  check() {
    const a = this.model({ view: 'pan', off: true }), b = this.model({ view: 'physical', off: true });
    if (a.links.length || !a.partsFeel || a.warmth !== 'open' || b.partsFeel || b.warmth !== 'conditional') throw Error('Confused parts with the whole');
  },
};
