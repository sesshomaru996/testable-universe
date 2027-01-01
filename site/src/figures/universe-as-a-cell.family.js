export default {
  title: { en: 'Three family trees of universes', vi: 'Ba kiểu gia phả của các vũ trụ' },
  intro: {
    en: 'Each circle is a universe. Follow the gold line from ours back through its mothers. Where does it end in each version?',
    vi: 'Mỗi vòng tròn là một vũ trụ. Lần theo đường màu vàng từ vũ trụ của ta ngược lên các đời mẹ. Ở mỗi kiểu, đường ấy dừng ở đâu?',
  },
  real: {
    en: ['The three versions answer the question “does every universe have a mother?” in three different ways. Papers linked in the text discuss each one.'],
    vi: ['Ba kiểu trả lời câu hỏi “vũ trụ nào cũng có mẹ phải không?” theo ba cách khác nhau. Bài viết có liên kết tới các công trình bàn về từng kiểu.'],
  },
  toy: {
    en: ['Nobody has seen another universe. Two daughters per mother, the four generations drawn and the place of our universe are all made up.'],
    vi: ['Chưa ai thấy một vũ trụ nào khác. Số con của mỗi mẹ, bốn đời được vẽ và vị trí vũ trụ của ta đều do hình tự đặt ra.'],
  },
  controls: [
    { id: 'mode', type: 'select', value: 'first', label: { en: 'Family', vi: 'Dòng họ' }, options: [
      { value: 'first', en: 'There was a first cell', vi: 'Có tế bào đầu tiên' },
      { value: 'endless', en: 'No beginning', vi: 'Không có đầu' },
      { value: 'loop', en: 'Closed in a loop', vi: 'Khép vòng' },
    ] },
  ],
  loop: true,
  seconds: 9,
  // Cells are numbered 1, 2–3, 4–7, 8–15; the mother of k is floor(k / 2).
  mother(mode, k) { return k > 1 ? Math.floor(k / 2) : mode === 'first' ? 0 : mode === 'loop' ? 12 : -1; },
  init({ mode }) { return { mode }; },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', gold = '#ffce87', mint = '#85e4d4', dim = '#4d6280', ink = '#e1e6f1';
    const at = k => { const g = Math.floor(Math.log2(k)), n = 2 ** g; return { g, x: 24 + 312 * (k - n + 0.5) / n, y: 66 + 54 * g }; };
    const radius = [17, 15, 13, 11], shown = Math.min(4, 1 + t / 1.1);
    const text = (str, x, y, color = ink, size = 14, align = 'center') => {
      ctx.fillStyle = color; ctx.font = size + 'px system-ui'; ctx.textAlign = align; ctx.fillText(str, x, y);
    };
    const line = (points, color, width, dash = []) => {
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(...points[0]); for (const p of points.slice(1)) ctx.lineTo(...p); ctx.stroke(); ctx.setLineDash([]);
    };
    const traced = t > 4.4 ? [10, 5, 2, 1].slice(0, 1 + Math.floor((t - 4.4) / 0.6)) : [];
    ctx.fillStyle = '#0b131e'; ctx.fillRect(0, 0, 360, 280);
    if (m.mode === 'endless') {
      line([[180, 50], [180, 14]], traced.includes(1) ? gold : dim, 3, [4, 5]);
      text(vi ? 'còn nữa, mãi mãi' : 'and so on, for ever', 192, 26, ink, 14, 'left');
    } else if (m.mode === 'first') text(vi ? 'Không có mẹ' : 'No mother', 180, 32, mint, 15);
    const cells = Array.from({ length: 15 }, (_, i) => i + 1).filter(k => at(k).g < Math.floor(shown));
    for (const k of cells) if (k > 1) {
      const a = at(k), b = at(k >> 1), lit = traced.includes(k >> 1) && [10, 5, 2].includes(k);
      line([[b.x, b.y], [a.x, a.y]], lit ? gold : dim, lit ? 3 : 1.5);
    }
    if (m.mode === 'loop' && shown >= 4) {
      const a = at(12);
      line([[a.x, a.y], [a.x, 250], [350, 250], [350, 36], [180, 36], [180, 50]], mint, 2, [6, 4]);
      line([[174, 42], [180, 50], [186, 42]], mint, 2);
      text(vi ? 'Cháu lại là mẹ' : 'Descendant is mother', 346, 26, mint, 14, 'right');
    }
    for (const k of cells) {
      const { g, x, y } = at(k), on = traced.includes(k) || k === 10;
      ctx.fillStyle = on ? '#4a3a22' : '#16263a'; ctx.strokeStyle = on ? gold : mint; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y, radius[g], 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      ctx.fillStyle = on ? gold : mint; ctx.beginPath(); ctx.arc(x, y, 3.5, 0, 2 * Math.PI); ctx.fill();
    }
    if (shown >= 4) text(vi ? 'Ta' : 'Us', at(10).x, 254, gold, 15);
    return {
      first: vi ? 'Lần ngược từ ta tới một tế bào không có mẹ.' : 'Going back from ours, we reach a cell with no mother.',
      endless: vi ? 'Lần ngược bao nhiêu đời cũng còn một đời mẹ nữa.' : 'However many mothers we trace, there is always one more.',
      loop: vi ? 'Tế bào nào cũng có mẹ, mà dòng họ không dài vô tận.' : 'Every cell has a mother, yet the line is not endless.',
    }[m.mode];
  },
  check() {
    const back = (mode, k, n) => { while (n-- && k > 0) k = this.mother(mode, k); return k; };
    if (back('first', 10, 4) !== 0) throw Error('The first cell must have no mother');
    if (back('endless', 10, 4) !== -1) throw Error('The endless line must leave the drawing');
    if (back('loop', 12, 4) !== 12) throw Error('The loop must return to the same cell');
  },
};
