export default {
  title: { en: 'How a flash draws a cone', vi: 'Chớp sáng vẽ nên hình nón như thế nào?' },
  intro: {
    en: 'The left panel shows the flash spreading across a flat slice of the room. The right panel stacks a copy of the rim at every clock tick. Change the number of ticks to see the stack grow.',
    vi: 'Bên trái là chớp sáng lan trong một mặt phẳng cắt qua căn phòng. Bên phải, sau mỗi nhịp đồng hồ, ta vẽ vành sáng lên một tờ giấy mới rồi xếp vào chồng. Hãy đổi số nhịp để xem hình lớn dần.',
  },
  real: {
    en: ['In a small region of empty space, light covers equal distances in equal times. The rim shows where a flash from the tip can first reach.'],
    vi: ['Trong một vùng chân không nhỏ, ánh sáng đi những quãng bằng nhau trong những khoảng thời gian bằng nhau. Mỗi vành cho thấy chớp sáng từ đỉnh nón vừa kịp tới đâu.'],
  },
  toy: {
    en: ['We draw only a flat slice of space and put time up the page. The clock ticks and drawing scales are chosen for the picture. The cone is a way to organise events, not an object in the room.'],
    vi: ['Hình chỉ lấy một mặt phẳng của không gian rồi đặt chiều thời gian hướng lên trên. Nhịp đồng hồ và tỉ lệ vẽ do ta chọn để minh họa. Hình nón là cách xếp các sự kiện lên hình, không phải một vật trong phòng.'],
  },
  controls: [
    { id: 'ticks', type: 'range', min: 1, max: 4, step: 1, value: 4, label: { en: 'Clock ticks to draw', vi: 'Số nhịp đồng hồ' } },
  ],
  seconds: 6,
  loop: true,
  slice(tick) {
    return { radius: 12 * tick, height: 30 * tick };
  },
  init({ ticks }) {
    return { ticks, rings: Array.from({ length: ticks }, (_, index) => this.slice(index + 1)) };
  },
  draw(ctx, { ticks, rings }, t, lang) {
    const vi = lang === 'vi', mint = '#85e4d4', gold = '#ffcf8b', ink = '#d7e1ee', muted = '#a6b9cc';
    const progress = ticks * Math.min(1, t / (this.seconds * 0.78));
    const current = this.slice(progress);
    const completed = Math.floor(progress);
    const left = 87, right = 257, roomY = 147, tipY = 211;
    const label = (value, x, y, color = ink, size = 14) => {
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = 'center';
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const line = (x1, y1, x2, y2, color, width = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };
    const ring = (x, y, radius, depth, color, width = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.ellipse(x, y, radius, depth, 0, 0, 2 * Math.PI);
      ctx.stroke();
    };
    const dot = (x, y, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fill();
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    ctx.fillStyle = '#162437';
    ctx.fillRect(10, 12, 154, 226);
    ctx.fillRect(173, 12, 177, 226);
    label(vi ? 'Lát cắt qua đèn' : 'Slice of the room', left, 36, ink, 14);
    label(vi ? 'Nhìn từ trên' : 'Seen from above', left, 57, muted, 13);
    label(vi ? 'Chồng các tờ giấy' : 'Stack of sheets', 261, 36, ink, 14);
    label(vi ? 'Thời gian hướng lên' : 'Time goes up', 261, 57, muted, 13);

    line(left - 56, roomY, left + 56, roomY, '#2e445b');
    line(left, roomY - 56, left, roomY + 56, '#2e445b');
    line(331, tipY, 331, 80, '#7895ac');
    line(331, 80, 327, 86, '#7895ac');
    line(331, 80, 335, 86, '#7895ac');

    const last = rings[completed - 1];
    if (last) {
      const top = tipY - last.height;
      line(right - last.radius, top, right, tipY, '#526680');
      line(right + last.radius, top, right, tipY, '#526680');
      for (const { radius, height } of rings.slice(0, completed)) {
        ring(right, tipY - height, radius, radius / 4, height === last.height ? mint : '#60a3a1');
      }
    }
    if (current.radius > 0) ring(left, roomY, current.radius, current.radius, mint, 2);
    dot(left, roomY, 8, '#684e3c');
    dot(left, roomY, 4, gold);
    dot(right, tipY, 4, gold);
    label(vi ? 'Đèn ở giữa' : 'Lamp at the centre', left, 227, gold, 13);
    label(vi ? 'Chớp sáng ở đỉnh' : 'Flash at the tip', right, 227, gold, 13);
    label(vi ? `Mỗi nhịp thêm một vòng · ${completed}/${ticks}` : `One rim per tick · ${completed}/${ticks}`, 180, 263, mint);

    return vi
      ? `Đã xếp ${completed} trong ${ticks} vòng. Vành sáng bên trái cứ rộng dần; sau mỗi nhịp, bên phải có thêm một vòng cao hơn.`
      : `${completed} of ${ticks} rims stacked. The rim on the left keeps widening; each tick adds a higher rim on the right.`;
  },
  check() {
    const { rings } = this.init({ ticks: 4 });
    let previous = this.slice(0);
    for (const ring of rings) {
      if (ring.radius - previous.radius !== 12 || ring.height - previous.height !== 30) {
        throw Error('Equal clock ticks must give equal increases in radius and equal sheet spacing');
      }
      previous = ring;
    }
  },
};
