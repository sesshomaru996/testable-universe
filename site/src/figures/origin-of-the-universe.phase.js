export default {
  title: { en: 'Two ways to measure the same qubit', vi: 'Hai cách đo cùng một qubit' },
  intro: {
    en: 'Turn the violet arrow. Try pointing it right, then left. The enlarged view on the right joins the two shortened arrows tip to tail. How far from the start does the gold dot finish? The rings show the chances of lighting each lamp.',
    vi: 'Thử xoay mũi tên tím sang phải rồi sang trái. Hình phóng to bên phải đặt gốc mũi tên sau vào đầu mũi tên trước sau khi thu ngắn cả hai. Chấm vàng dừng cách gốc bao xa? Các vòng tròn cho biết xác suất sáng của từng đèn.',
  },
  real: {
    en: ['We use the Born rule for an equal superposition. The second setting uses the sum and difference of the two original reference states, each scaled to unit length.'],
    vi: ['Ta dùng quy tắc Born cho trạng thái chồng chập có hai phần bằng nhau về độ lớn. Hai mốc của cách đo sau lấy từ tổng và hiệu của hai mốc ban đầu, rồi đưa về độ dài một đơn vị.'],
  },
  toy: {
    en: ['The dot traces a calculation, not a particle’s path. The rounded chances describe separate trials with the same preparation, not two measurements in succession.'],
    vi: ['Chấm vàng minh họa phép tính, không phải đường đi của hạt. Xác suất đã làm tròn ứng với các lần thử riêng biệt được chuẩn bị như nhau, không phải hai phép đo nối tiếp.'],
  },
  controls: [
    { id: 'angle', type: 'range', min: 0, max: 180, step: 1, value: 120,
      label: { en: 'Angle between arrows (degrees)', vi: 'Góc giữa hai mũi tên (độ)' } },
  ],
  loop: true,
  seconds: 5,
  init({ angle }) {
    const radians = angle * Math.PI / 180;
    const x = Math.cos(radians), y = -Math.sin(radians);
    // In the sum/difference basis each of the two contributions has length 1/2.
    const sum = ((1 + x) ** 2 + y ** 2) / 4;
    const difference = ((1 - x) ** 2 + y ** 2) / 4;
    return { x, y, sum, difference };
  },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', ink = '#e3e9f4', mint = '#85e4d4', violet = '#c1a8ff', gold = '#ffd183';
    const text = (str, x, y, c = ink, size = 14) => {
      ctx.fillStyle = c;
      ctx.textAlign = 'center';
      ctx.font = size + 'px system-ui';
      ctx.fillText(str, x, y);
    };
    const dot = (x, y, r, c) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fill();
    };
    const line = (a, b, c, width = 1) => {
      ctx.strokeStyle = c;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(...a);
      ctx.lineTo(...b);
      ctx.stroke();
    };
    const dial = (cx, dx, dy, c) => {
      dot(cx, 78, 42, '#3d526c');
      dot(cx, 78, 41, '#132237');
      for (let k = 0; k < 12; k++) {
        const a = k * Math.PI / 6;
        const at = d => [cx + d * Math.cos(a), 78 + d * Math.sin(a)];
        line(at(36), at(41), '#69809e', 1.5);
      }
      const tip = [cx + 33 * dx, 78 + 33 * dy];
      line([cx, 78], tip, c, 3);
      for (const s of [-5, 5]) line(tip, [cx + 24 * dx + s * dy, 78 + 24 * dy - s * dx], c, 3);
      dot(cx, 78, 4, c);
    };
    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    text(vi ? 'Giữ yên' : 'Fixed', 58, 23, mint);
    text(vi ? 'Xoay' : 'Turn', 163, 23, violet);
    text(vi ? 'Nối tiếp' : 'Tip to tail', 285, 23, gold);
    dial(58, 1, 0, mint);
    dial(163, m.x, m.y, violet);

    const start = [245, 101], bend = [287, 101], end = [287 + 42 * m.x, 101 + 42 * m.y];
    line(start, bend, mint, 6);
    line(bend, end, violet, 3);
    if (t >= 3.4) {
      ctx.setLineDash([4, 4]);
      line(start, end, gold, 2);
      ctx.setLineDash([]);
    }
    dot(...start, 7, ink);
    dot(...start, 5, '#0b131e');
    dot(...bend, 3, ink);
    const step = Math.min(2, t / 1.7);
    const u = Math.min(step, 1), v = Math.max(0, step - 1);
    dot(245 + 42 * (u + v * m.x), 101 + 42 * v * m.y, 5, gold);
    text(vi ? 'Gốc' : 'Start', 245, 124, ink, 13);
    line([16, 136], [344, 136], '#33445b');
    line([180, 151], [180, 264], '#33445b');
    const percent = p => String(Number((100 * p).toFixed(1))).replace('.', vi ? ',' : '.') + '%';
    const lamps = (cx, title, p, q) => {
      text(title, cx, 161, ink, 15);
      for (const [i, chance] of [p, q].entries()) {
        const x = cx - 39 + 78 * i;
        const color = i ? violet : mint;
        dot(x, 207, 26, '#2c3e55');
        dot(x, 207, 20, '#0b131e');
        ctx.beginPath();
        ctx.arc(x, 207, 23, -Math.PI / 2, (2 * chance - 0.5) * Math.PI);
        ctx.lineWidth = 5;
        ctx.strokeStyle = color;
        ctx.stroke();
        dot(x, 207, 15, '#1c2c40');
        text(String(i), x, 213, color, 17);
        text(percent(chance), x, 256, color, 15);
      }
    };
    lamps(92, vi ? 'Cách đo đầu' : 'First setting', 1 / 2, 1 / 2);
    lamps(268, vi ? 'Cách đo sau' : 'Second setting', m.sum, m.difference);
    return vi
      ? `Cách đầu: hai đèn có cơ may như nhau. Cách sau: đèn 0 có xác suất ${percent(m.sum)}, đèn 1 có xác suất ${percent(m.difference)}.`
      : `First setting: even chances. Second setting: lamp 0 has a ${percent(m.sum)} chance, lamp 1 has a ${percent(m.difference)} chance.`;
  },
  check() {
    for (let angle = 0; angle <= 180; angle++) {
      const { sum, difference } = this.init({ angle });
      if (Math.abs(sum + difference - 1) > 1e-12) throw Error('Probabilities must add to one');
    }
    for (const [angle, expected] of [[0, 1], [90, 1 / 2], [180, 0]]) {
      if (Math.abs(this.init({ angle }).sum - expected) > 1e-12) throw Error('Wrong interference at ' + angle);
    }
  },
};
