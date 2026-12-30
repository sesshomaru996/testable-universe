// Each row gives the two endpoints and a short explanation for either selection.
const registered = [
  [4, 3, 'cites', 'Could time begin at a boundary?', 'Thời gian có điểm đầu không?'],
  [5, 3, 'cites', 'One time or two?', 'Một hay hai chiều thời gian?'],
  [5, 4, 'cites', 'Would familiar limits still hold?', 'Giới hạn cũ còn đúng không?'],
  [6, 4, 'cites', 'Could a rule change briefly?', 'Quy luật có thể đổi chốc lát?'],
  [9, 4, 'cites', 'Was the speed limit set at birth?', 'Tốc độ có trần từ thuở đầu?'],
  [9, 8, 'competes_with', 'Do all colours travel equally fast?', 'Mọi màu đi nhanh như nhau?'],
  [10, 4, 'cites', 'Could two constants drift together?', 'Hai hằng số có trôi cùng nhau?'],
];
const reading = [
  [1, 2, 'compare', 'Fixed rules still allow change.', 'Luật giữ nguyên, kết quả đổi.'],
  [1, 6, 'compare', 'Did a value change or a rule?', 'Đại lượng đổi hay luật đổi?'],
  [2, 7, 'compare', 'Can copying tell us about feeling?', 'Tự chép thì có cảm giác không?'],
  [3, 9, 'compare', 'Can a limit predate time?', 'Có giới hạn trước cả thời gian?'],
  [4, 8, 'compare', 'What sets the speed of light?', 'Điều gì định tốc độ ánh sáng?'],
  [5, 8, 'compare', 'How would waves travel?', 'Sóng sẽ lan đi thế nào?'],
  [6, 9, 'compare', 'Would a fault affect the limit?', 'Lỗi có làm đổi trần tốc độ?'],
];
const id = n => 'H-' + String(n).padStart(4, '0');

export default {
  title: { en: 'How the ten ideas connect', vi: 'Mười ý tưởng liên hệ với nhau ra sao?' },
  intro: {
    en: 'Choose a hypothesis. Read each row from the selected idea to its neighbour. Start highlights the rows in turn.',
    vi: 'Chọn một giả thuyết rồi đọc từng dòng từ giả thuyết ấy sang bài bên cạnh. Bấm Chạy để lần lượt tô sáng từng dòng.',
  },
  real: {
    en: ['Solid lines show registered citations and the one pair of rivals. A citation needn’t mean agreement.'],
    vi: ['Nét liền chỉ những liên kết đã đăng ký: các bài dẫn nhau và một cặp cạnh tranh. Dẫn bài khác chưa hẳn là đồng ý.'],
  },
  toy: {
    en: ['Dashed lines are my reading of questions the pages share. An omitted line doesn’t rule out a connection.'],
    vi: ['Nét đứt nối những bài tôi thấy có chung câu hỏi. Hai bài không có nét nối vẫn có thể liên quan.'],
  },
  controls: [{
    id: 'pick', type: 'select', value: '9', label: { en: 'Hypothesis', vi: 'Giả thuyết' },
    options: [
      ['Dark energy', 'Năng lượng tối'], ['Copying strings', 'Chuỗi tự chép'],
      ['Time begins', 'Thời gian bắt đầu'], ['Limits at birth', 'Giới hạn lúc ra đời'],
      ['A second time', 'Chiều thời gian thứ hai'], ['Program faults', 'Lỗi chương trình'],
      ['Experience', 'Trải nghiệm'], ['Grainy space', 'Không gian có hạt'],
      ['Speed limit', 'Giới hạn tốc độ'], ['Drifting constants', 'Hằng số trôi'],
    ].map(([en, vi], i) => ({ value: String(i + 1), en: id(i + 1) + ' · ' + en, vi: id(i + 1) + ' · ' + vi })),
  }],
  seconds: 6,
  model({ pick }) {
    const selected = Number(pick);
    return { selected, rows: [...registered, ...reading].filter(([a, b]) => a === selected || b === selected) };
  },
  init(params) { return this.model(params); },
  draw(ctx, { selected, rows }, t, lang) {
    const vi = lang === 'vi';
    const active = Math.floor(t / this.seconds * rows.length);
    const step = Math.min(68, 234 / rows.length);
    ctx.textAlign = 'left';
    ctx.font = 'bold 16px system-ui';
    ctx.fillStyle = '#f4f1e8';
    ctx.fillText(this.controls[0].options[selected - 1][lang], 12, 24);
    const summary = rows.map(([a, b, kind, enText, viText], i) => {
      const mine = kind === 'compare';
      const relation = mine ? (vi ? 'Tôi đối chiếu với' : 'My comparison with')
        : kind === 'competes_with' ? (vi ? 'Cạnh tranh với' : 'Competes with')
        : a === selected ? (vi ? 'Dẫn' : 'Cites') : (vi ? 'Được dẫn bởi' : 'Cited by');
      const label = relation + ' ' + id(a === selected ? b : a);
      const line = vi ? viText : enText;
      const y = 53 + i * step;
      if (t > 0 && i === active) {
        ctx.fillStyle = '#26374a';
        ctx.fillRect(6, y - 15, 348, Math.min(42, step));
      }
      ctx.fillStyle = mine ? '#f6bf94' : '#85e4d4';
      if (mine) {
        for (let x = 12; x < 36; x += 9) ctx.fillRect(x, y - 6, 5, 2);
      } else ctx.fillRect(12, y - 6, 23, 2);
      ctx.font = 'bold 14px system-ui';
      ctx.fillText(label, 44, y);
      ctx.font = '15px system-ui';
      ctx.fillStyle = '#e1e6f1';
      ctx.fillText(line, 44, y + 18);
      return label + ': ' + line;
    });
    return id(selected) + ' · ' + summary.join(' · ');
  },
  check() {
    // Directed links in hypothesis.yml, including the direction of registration for the rival pair.
    const expected = ['4:cites:3', '5:cites:3', '5:cites:4', '6:cites:4', '9:cites:4', '9:competes_with:8', '10:cites:4'];
    for (const { value } of this.controls[0].options) {
      const { rows } = this.init({ pick: value });
      const drawn = rows.filter(r => r[2] !== 'compare').map(([a, b, k]) => [a, k, b].join(':'));
      const wanted = expected.filter(s => s.startsWith(value + ':') || s.endsWith(':' + value));
      if (drawn.sort().join() !== wanted.sort().join() || !rows.length || rows.length > 6)
        throw Error('Unexpected links for ' + id(value));
    }
  },
};
