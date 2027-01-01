// Each row gives the two endpoints and a short explanation for either selection.
const registered = [
  [4, 3, 'cites', 'Could time have a beginning?', 'Thời gian có điểm đầu không?'],
  [5, 3, 'cites', 'One time direction or two?', 'Một hay hai chiều thời gian?'],
  [5, 4, 'cites', 'Would familiar limits still hold?', 'Giới hạn cũ còn đúng không?'],
  [6, 4, 'cites', 'Could a rule change briefly?', 'Quy luật có thể đổi trong chốc lát?'],
  [9, 4, 'cites', 'Was the speed limit set at birth?', 'Giới hạn tốc độ có từ thuở đầu?'],
  [9, 8, 'competes_with', 'Can higher energy delay light?', 'Photon có đến trễ vì năng lượng cao?'],
  [10, 4, 'cites', 'Could two constants drift together?', 'Hai hằng số có thể đổi theo nhau?'],
];
const reading = [
  [1, 2, 'compare', 'Fixed rules still allow change.', 'Luật giữ nguyên, kết quả đổi.'],
  [1, 6, 'compare', 'Did a value change or a rule?', 'Đại lượng đổi hay luật đổi?'],
  [2, 7, 'compare', 'Can copying tell us about feeling?', 'Tự chép cho ta biết gì về cảm giác?'],
  [3, 9, 'compare', 'Can a limit predate time?', 'Có giới hạn trước cả thời gian?'],
  [4, 8, 'compare', 'What sets the speed of light?', 'Điều gì định tốc độ ánh sáng?'],
  [5, 8, 'compare', 'How would waves travel?', 'Sóng sẽ lan đi thế nào?'],
  [6, 9, 'compare', 'Would a fault affect the limit?', 'Lỗi có làm đổi giới hạn tốc độ?'],
];
const id = n => 'H-' + String(n).padStart(4, '0');

export default {
  title: { en: 'How the ten ideas connect', vi: 'Mười ý tưởng liên hệ với nhau ra sao?' },
  intro: {
    en: 'Choose a hypothesis to put on the left. Follow its lines to related pages. Start highlights each connection and the question the two pages raise together.',
    vi: 'Chọn một giả thuyết để đặt bên trái, rồi lần theo các nét nối sang những bài liên quan. Bấm Chạy để xem lần lượt từng mối nối và câu hỏi gợi ra khi đặt hai bài cạnh nhau.',
  },
  real: {
    en: ['Solid lines show registered citations and the one pair of rivals. A citation arrow points to the cited idea. A citation needn’t mean agreement. The speed comparison is for light in a vacuum.'],
    vi: ['Nét liền chỉ những liên kết đã đăng ký: các bài dẫn nhau và một cặp cạnh tranh. Mũi tên của liên kết trích dẫn chỉ về phía bài được dẫn. Dẫn bài khác chưa hẳn là đồng ý. Phép so tốc độ xét ánh sáng truyền trong chân không.'],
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
      ['Second time direction', 'Chiều thời gian thứ hai'], ['Program faults', 'Lỗi chương trình'],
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
    const active = Math.min(rows.length - 1, Math.floor(t / this.seconds * rows.length));
    const center = 121, step = 26;
    const ink = '#f4f1e8', mint = '#85e4d4', gold = '#f6bf94', violet = '#bdacff';
    const label = (value, x, y, color = ink, size = 14, bold = false) => {
      ctx.font = `${bold ? 'bold ' : ''}${size}px system-ui`;
      ctx.textAlign = 'left';
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const card = (x, y, w, h, fill, border) => {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 7);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = border;
      ctx.lineWidth = 1;
      ctx.stroke();
    };
    const arrow = (x, y, direction) => {
      ctx.beginPath();
      ctx.moveTo(x - 5 * direction, y - 3);
      ctx.lineTo(x, y);
      ctx.lineTo(x - 5 * direction, y + 3);
      ctx.stroke();
    };
    const links = rows.map(([a, b, kind, enText, viText], i) => {
      const outgoing = a === selected;
      const compare = kind === 'compare', rival = kind === 'competes_with';
      const relation = compare ? (vi ? 'Đối chiếu' : 'Comparison')
        : rival ? (vi ? 'Cạnh tranh' : 'Rival')
        : outgoing ? (vi ? 'Dẫn' : 'Cites') : (vi ? 'Được dẫn bởi' : 'Cited by');
      return {
        neighbour: id(outgoing ? b : a), relation, outgoing, compare, rival,
        question: vi ? viText : enText, color: compare ? gold : rival ? violet : mint,
        y: center + (i - (rows.length - 1) / 2) * step,
      };
    });

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    label(this.controls[0].options[selected - 1][lang], 16, 27, ink, 16, true);
    ctx.fillStyle = '#26374a';
    ctx.fillRect(16, 37, 328, 1);

    // Give each link its own starting height so the branches stay distinct.
    links.forEach(({ y, compare, rival, outgoing, color }, i) => {
      const startY = center + (i - (links.length - 1) / 2) * 7;
      ctx.strokeStyle = color;
      ctx.lineWidth = i === active ? 2.5 : 1.25;
      ctx.setLineDash(compare ? [4, 4] : []);
      ctx.beginPath();
      ctx.moveTo(102, startY);
      ctx.bezierCurveTo(136, startY, 130, y, 162, y);
      ctx.stroke();
      ctx.setLineDash([]);
      if (rival || (!compare && outgoing)) arrow(162, y, 1);
      if (rival || (!compare && !outgoing)) arrow(104, startY, -1);
    });

    card(16, center - 27, 86, 54, '#213246', '#69809c');
    label(id(selected), 25, center - 2, ink, 16, true);
    label(vi ? 'Đang xem' : 'Selected', 25, center + 16, '#cbd1e4', 13);
    links.forEach(({ y, neighbour, color, relation }, i) => {
      card(167, y - 10, 76, 21, i === active ? '#293e52' : '#142335', i === active ? color : '#384c63');
      label(neighbour, 177, y + 5, ink, 14, i === active);
      label(relation, 252, y + 5, color, 13);
    });

    const { color, neighbour, question, relation } = links[active];
    card(16, 211, 328, 54, '#142335', color);
    label(`${relation} · ${neighbour}`, 28, 232, color, 14, true);
    label(question, 28, 253, ink, 14);
    return id(selected) + ' · ' + links.map(link => `${link.relation} ${link.neighbour}: ${link.question}`).join(' · ');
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
