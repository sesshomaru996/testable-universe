export default {
  title: { en: 'From seeing a light to stopping', vi: 'Từ lúc thấy đèn đến lúc dừng lại' },
  intro: {
    en: 'Change the lamp. Follow the light to your eye, then follow the signal to the brain that helps you decide what to do. Even if you could follow every step, what would explain the feeling of seeing the colour?',
    vi: 'Đổi màu đèn. Lần theo ánh sáng tới mắt, rồi theo tín hiệu lên não để xem màu đèn dẫn đến quyết định nào. Dù lần được từng bước, điều gì sẽ giải thích cảm giác nhìn thấy màu ấy?',
  },
  real: {
    en: ['Light reaches your eye. The brain uses signals from your eyes to tell colours apart and guide what you do.'],
    vi: ['Ánh sáng tới mắt. Não dùng tín hiệu từ mắt để phân biệt màu sắc và giúp bạn chọn cách hành động.'],
  },
  toy: {
    en: ['The moving dots mark steps in a story, not the paths or speeds of real signals in the brain. The drawing doesn’t show anyone’s experience. Green means you can go if it’s safe; the drawing leaves other traffic out.'],
    vi: ['Các chấm chạy chỉ đánh dấu từng bước, không mô tả đường đi hay tốc độ của tín hiệu thật trong não. Hình không cho thấy trải nghiệm của ai. Đèn xanh cho phép đi nếu an toàn; hình lược bỏ xe cộ xung quanh.'],
  },
  controls: [
    { id: 'lamp', type: 'select', value: 'red', label: { en: 'Lamp colour', vi: 'Màu đèn' }, options: [
      { value: 'red', en: 'Red', vi: 'Đỏ' },
      { value: 'green', en: 'Green', vi: 'Xanh' },
    ] },
  ],
  seconds: 6,
  loop: true,
  init({ lamp }) { return { red: lamp === 'red', action: lamp === 'red' ? 'stop' : 'go' }; },
  stage(t) { return t < 2 ? 'light' : t < 4 ? 'signal' : 'action'; },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', stage = this.stage(t);
    const mint = '#85e4d4', coral = '#ff9b9b', gold = '#f7c596', ink = '#e6edf6', violet = '#d2baff';
    const colourName = m.red ? (vi ? 'đỏ' : 'red') : (vi ? 'xanh' : 'green');
    const action = m.action === 'stop' ? (vi ? 'Dừng lại' : 'Stop') : (vi ? 'Đi nếu an toàn' : 'Go if safe');
    const lampLabel = vi ? `Đèn ${colourName}` : (m.red ? 'Red light' : 'Green light');
    const eyeLabel = vi ? 'Tín hiệu lên não' : 'Eye signals reach brain';
    const question = vi ? `Nhìn thấy màu ${colourName} có cảm giác gì?` : `What is it like to see ${colourName}?`;
    const label = (value, x, y, color = ink, size = 14) => {
      ctx.textAlign = 'center';
      ctx.font = `${size}px system-ui`;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const line = (x, y, endX, endY, color, width = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(endX, endY);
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
    label(vi ? 'Từ ánh sáng đến hành động' : 'From light to action', 180, 29, ink, 16);
    line(17, 42, 343, 42, '#344059');
    const lampColor = m.red ? coral : mint;
    const lampY = m.red ? 88 : 130;
    line(79, lampY, 140, 114, '#526480', 2);
    line(192, 114, 223, 114, '#526480', 2);
    if (stage === 'light') dot(79 + 61 * t / 2, lampY + (114 - lampY) * t / 2, 4, lampColor);
    if (stage === 'signal') dot(192 + 31 * (t - 2) / 2, 114, 4, gold);

    // Traffic light and pole.
    line(57, 146, 57, 168, '#526480', 5);
    line(43, 168, 71, 168, '#526480', 2);
    ctx.fillStyle = '#30415a';
    ctx.fillRect(37, 70, 40, 78);
    ctx.fillStyle = '#172334';
    ctx.fillRect(41, 74, 32, 70);
    dot(57, 88, 9, m.red ? coral : '#55363e');
    dot(57, 109, 9, '#5a4e32');
    dot(57, 130, 9, m.red ? '#294640' : mint);
    dot(54, lampY - 3, 2, '#fff4e6');

    // Open eye, iris and reflected light.
    ctx.fillStyle = '#e6edf6';
    ctx.beginPath();
    ctx.moveTo(140, 114);
    ctx.bezierCurveTo(153, 96, 179, 96, 192, 114);
    ctx.bezierCurveTo(179, 132, 153, 132, 140, 114);
    ctx.closePath();
    ctx.fill();
    dot(166, 114, 11, '#73b6b6');
    dot(166, 114, 6, '#152535');
    dot(169, 111, 2.5, lampColor);

    ctx.fillStyle = stage === 'signal' ? gold : '#b3a4d4';
    ctx.beginPath();
    ctx.moveTo(218, 123);
    ctx.bezierCurveTo(204, 124, 204, 108, 211, 106);
    ctx.bezierCurveTo(211, 100, 222, 99, 225, 102);
    ctx.bezierCurveTo(234, 97, 243, 104, 242, 110);
    ctx.bezierCurveTo(250, 116, 243, 126, 234, 126);
    ctx.lineTo(231, 132);
    ctx.lineTo(225, 132);
    ctx.lineTo(224, 124);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#554d6a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(225, 102);
    ctx.quadraticCurveTo(220, 108, 226, 111);
    ctx.quadraticCurveTo(231, 116, 224, 122);
    ctx.stroke();
    line(242, 119, 268, 119, stage === 'action' ? gold : '#526480', 2);

    // Draw a bicycle by its frame, wheels and handlebar.
    const wheelX = [263, 320], wheelY = 141, hub = [290, 141];
    const spokes = stage === 'action' && m.action === 'go' ? (t - 4) * Math.PI : 0;
    for (const x of wheelX) {
      dot(x, wheelY, 15, '#7085a6');
      dot(x, wheelY, 12.5, '#172334');
      for (let i = 0; i < 3; i++) {
        const angle = spokes + i * Math.PI / 3;
        const dx = 11 * Math.cos(angle), dy = 11 * Math.sin(angle);
        line(x - dx, wheelY - dy, x + dx, wheelY + dy, '#7085a6');
      }
    }
    line(242, 158, 343, 158, '#526480', 2);
    const frame = stage === 'action' ? gold : '#c4a186';
    line(263, wheelY, 279, 117, frame, 2);
    line(279, 117, ...hub, frame, 2);
    line(...hub, 263, wheelY, frame, 2);
    line(279, 117, 308, 117, frame, 2);
    line(...hub, 308, 117, frame, 2);
    line(303, 103, 320, wheelY, frame, 2);
    line(303, 103, 312, 103, frame, 2);
    line(274, 115, 284, 115, ink, 2);

    label(lampLabel, 57, 193, stage === 'light' ? lampColor : ink);
    label(eyeLabel, 176, 193, stage === 'signal' ? gold : ink, 13);
    label(action, 291, 193, stage === 'action' ? gold : ink, 13);
    line(17, 218, 343, 218, '#344059');
    label(vi ? 'Còn trải nghiệm thì sao?' : 'What about the experience?', 180, 241, violet, 15);
    label(question, 180, 263, ink);

    return `${lampLabel} → ${eyeLabel.toLowerCase()} → ${action.toLowerCase()}. ${question}`;
  },
  check() {
    if (this.init({ lamp: 'red' }).action !== 'stop' || this.init({ lamp: 'green' }).action !== 'go') {
      throw Error('Switching the lamp must change the illustrated decision');
    }
    if (this.stage(0) !== 'light' || this.stage(2) !== 'signal' || this.stage(4) !== 'action') {
      throw Error('Light, signal and decision must appear in that order');
    }
  },
};
