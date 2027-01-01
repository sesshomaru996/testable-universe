export default {
  title: { en: 'A hill and a hole from flat ground', vi: 'Bãi đất phẳng thành đồi và hố' },
  intro: {
    en: 'Choose how much to dig. The pile stands for matter and light, the hole for gravity’s debt. Then start with some soil already brought in, and see what the total does.',
    vi: 'Chọn số xẻng đất muốn đào. Đống đất ứng với vật chất và ánh sáng, cái hố ứng với món nợ của lực hút. Sau đó thử cho chở sẵn một ít đất tới trước khi đào, rồi xem tổng thay đổi ra sao.',
  },
  real: {
    en: ['Whatever leaves the hole goes onto the pile, so digging never changes the total. Energy is balanced in the same way when a stone is lifted or falls near the Earth.'],
    vi: ['Đất rời khỏi hố thì nằm trên đống, nên đào bao nhiêu cũng không làm đổi tổng. Năng lượng cũng cân như thế khi một viên đá được nhấc lên hay rơi xuống gần mặt đất.'],
  },
  toy: {
    en: ['The numbers count shovelfuls, not energy. For the whole universe, physicists have no agreed way to define this total. The picture does not explain who digs or why digging is possible.'],
    vi: ['Các con số đếm xẻng đất, không phải năng lượng. Với cả vũ trụ, các nhà vật lý chưa thống nhất cách định nghĩa tổng này. Hình không giải thích ai đào và vì sao đào được.'],
  },
  controls: [
    { id: 'dug', type: 'range', min: 0, max: 100, step: 5, value: 100, label: { en: 'Shovelfuls to dig', vi: 'Số xẻng đất đào lên' } },
    { id: 'stock', type: 'checkbox', value: false, label: { en: 'Bring in 20 shovelfuls first', vi: 'Chở sẵn 20 xẻng đất tới' } },
  ],
  loop: true,
  seconds: 8,
  model({ dug, stock }, u = 1) {
    const out = Math.round(dug * u), brought = stock ? 20 : 0;
    return { dug, stock, pile: brought + out, hole: -out, total: brought };
  },
  init(params) { return this.model(params); },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', gold = '#ffce87', violet = '#bdacff', ink = '#e1e6f1', mint = '#85e4d4';
    const u = Math.min(1, t / 5), s = this.model(m, u), ground = 132;
    const sign = n => n > 0 ? '+' + n : n < 0 ? '−' + -n : '0';
    const text = (str, x, y, color = ink, size = 15, align = 'center') => {
      ctx.fillStyle = color; ctx.font = size + 'px system-ui'; ctx.textAlign = align; ctx.fillText(str, x, y);
    };
    // Half an ellipse; its area grows with the number of shovelfuls.
    const mound = (x, n, side, color) => {
      if (!n) return;
      const k = Math.sqrt(n / 120);
      ctx.fillStyle = color; ctx.beginPath();
      ctx.ellipse(x, ground, 74 * k, 72 * k, 0, side < 0 ? Math.PI : 0, side < 0 ? 2 * Math.PI : Math.PI);
      ctx.fill();
    };
    ctx.fillStyle = '#0b131e'; ctx.fillRect(0, 0, 360, 280);
    ctx.fillStyle = '#33283a'; ctx.fillRect(0, ground, 360, 84);
    mound(100, -s.hole, 1, '#0b131e');
    ctx.strokeStyle = violet; ctx.lineWidth = 2;
    if (s.hole) {
      const k = Math.sqrt(-s.hole / 120);
      ctx.beginPath(); ctx.ellipse(100, ground, 74 * k, 72 * k, 0, 0, Math.PI); ctx.stroke();
    }
    mound(260, s.pile, -1, gold);
    ctx.fillStyle = '#8a7a6a'; ctx.fillRect(0, ground - 1, 360, 2);
    if (s.hole && u < 1) {
      const f = t * 1.6 % 1;
      ctx.fillStyle = gold; ctx.beginPath();
      ctx.arc(100 + 160 * f, ground - 6 - 300 * f * (1 - f), 5, 0, 2 * Math.PI); ctx.fill();
    }
    text(vi ? 'Lực hút' : 'Gravity', 62, 24, violet); text(sign(s.hole), 62, 46, violet, 18);
    text(vi ? 'Vật chất' : 'Matter', 298, 24, gold); text(sign(s.pile), 298, 46, gold, 18);
    text((vi ? 'Tổng: ' : 'Total: ') + sign(s.pile) + (s.hole ? ' ' + sign(s.hole).replace('−', '− ') : '') + ' = ' + s.total, 180, 250, mint, 19);
    return vi
      ? `Đống đất: ${s.pile} xẻng. Hố thiếu: ${-s.hole} xẻng. Tổng: ${s.total}.`
      : `Pile: ${s.pile} shovelfuls. Missing from the hole: ${-s.hole}. Total: ${s.total}.`;
  },
  check() {
    for (const stock of [false, true]) for (let dug = 0; dug <= 100; dug += 5) for (const u of [0, 1 / 3, 1]) {
      const s = this.model({ dug, stock }, u);
      if (s.pile + s.hole !== (stock ? 20 : 0) || s.total !== s.pile + s.hole) throw Error('Digging must not change the total');
    }
  },
};
