export default {
  title: { en: 'What follows the bucket?', vi: 'Nước quay theo xô thế nào?' },
  intro: {
    en: 'Watch the twisted rope spin the bucket. In the view from above, follow the gold mark on the wall and the mint marks in the water. The cutaway shows the shape of the water.',
    vi: 'Quan sát sợi dây xoắn làm xô quay. Ở hình nhìn từ trên, hãy theo dấu vàng trên thành xô và các dấu xanh trong nước. Hình cắt bên cạnh cho thấy mặt nước.',
  },
  real: {
    en: ['The wall gradually drags the water around. The water surface dips when the water turns, even after the bucket and the water turn together. If the wall stops, the water keeps turning briefly.'],
    vi: ['Thành xô dần kéo nước quay theo. Mặt nước lõm khi nước quay, kể cả lúc nước và xô đã quay cùng nhau. Nếu thành xô ngừng quay, nước vẫn quay thêm một lúc.'],
  },
  toy: {
    en: ['The timing and depth of the dip are illustrative. We draw the bulk of the water as if it all turns together, leave out sloshing, and stop the wall instantly.'],
    vi: ['Thời gian và độ sâu của chỗ lõm chỉ để minh họa. Hình vẽ coi phần lớn nước quay cùng nhau, bỏ qua chuyện nước sóng sánh và cho thành xô dừng ngay lập tức.'],
  },
  controls: [
    { id: 'stage', type: 'select', value: 'sequence', label: { en: 'Show', vi: 'Xem' }, options: [
      { value: 'sequence', en: 'the whole sequence', vi: 'cả quá trình' },
      { value: 'release', en: 'just after release', vi: 'ngay lúc buông tay' },
      { value: 'together', en: 'water and bucket turning together', vi: 'xô và nước cùng quay' },
      { value: 'stopped', en: 'just after stopping the bucket', vi: 'ngay lúc hãm xô' },
    ] },
  ],
  seconds: 12,
  loop: true,
  init({ stage }) { return stage; },
  sample(stage, t) {
    const spinUp = 4;
    const brake = 7;
    const coast = 4;
    if (stage !== 'sequence') {
      const wall = stage === 'stopped' ? 0 : 1;
      const water = stage === 'release' ? 0 : 1;
      return { stage, wallAngle: wall * t, waterAngle: water * t, wall, water };
    }
    const rising = Math.min(t, spinUp);
    const steady = Math.max(0, Math.min(t, brake) - spinUp);
    const easing = Math.max(0, Math.min(t - brake, coast));
    const water = t < brake ? rising / spinUp : 1 - easing / coast;
    return {
      stage: t < spinUp ? 'release' : t < brake ? 'together' : 'stopped',
      wallAngle: Math.min(t, brake),
      waterAngle: rising ** 2 / (2 * spinUp) + steady + easing - easing ** 2 / (2 * coast),
      wall: t < brake ? 1 : 0,
      water,
    };
  },
  draw(ctx, stage, t, lang) {
    const vi = lang === 'vi';
    const m = this.sample(stage, t);
    const mint = '#85e4d4', gold = '#f6cd91', ink = '#d7e1ef', rim = '#768aa6';
    const stageText = {
      release: vi ? 'Thành xô kéo nước quay dần' : 'The wall starts to drag the water',
      together: vi ? 'Thành xô và nước quay cùng nhau' : 'Wall and water turn together',
      stopped: vi ? 'Thành xô đã dừng' : 'The wall has stopped',
    }[m.stage];
    const status = {
      release: vi ? 'Ban đầu mặt nước gần phẳng.' : 'At first the surface is nearly flat.',
      together: vi ? 'Mặt nước lõm ở giữa.' : 'The surface dips in the middle.',
      stopped: m.water > 0
        ? (vi ? 'Nước vẫn đang quay.' : 'The water is still turning.')
        : (vi ? 'Nước đã ngừng quay.' : 'The water has stopped turning.'),
    }[m.stage];
    const label = (value, x, y, color = ink, size = 14) => {
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = 'center';
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const disc = (x, y, radius, fill, stroke) => {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) {
        ctx.lineWidth = 2;
        ctx.strokeStyle = stroke;
        ctx.stroke();
      }
    };

    const background = ctx.createLinearGradient(0, 0, 0, 280);
    background.addColorStop(0, '#17253b');
    background.addColorStop(1, '#0b131e');
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, 360, 280);
    label(stageText, 180, 29, ink, 17);
    label(vi ? 'Nhìn từ trên' : 'From above', 92, 57);
    label(vi ? 'Nhìn mặt cắt' : 'Cutaway', 267, 57);

    const topX = 92, topY = 132;
    disc(topX, topY, 57, '#35475e', rim);
    disc(topX, topY, 48, '#123a4c', '#337986');
    for (const [angle, radius] of [[0, 31], [2, 24], [4, 36]]) {
      const a = angle + m.waterAngle * Math.PI / 2;
      disc(topX + radius * Math.cos(a), topY + radius * Math.sin(a), 4, mint);
    }
    const wallMark = m.wallAngle * Math.PI / 2 - Math.PI / 2;
    disc(topX + 53 * Math.cos(wallMark), topY + 53 * Math.sin(wallMark), 5, gold);

    const left = 208, right = 326, bottom = 187;
    const dip = 14 * m.water ** 2;
    const edge = 134 - dip;
    const middle = (left + right) / 2;
    ctx.fillStyle = '#172b40';
    ctx.beginPath();
    ctx.moveTo(left - 6, 79);
    ctx.lineTo(right + 6, 79);
    ctx.lineTo(right - 10, bottom + 4);
    ctx.lineTo(left + 10, bottom + 4);
    ctx.closePath();
    ctx.fill();
    const water = ctx.createLinearGradient(0, 115, 0, bottom);
    water.addColorStop(0, '#247b82');
    water.addColorStop(1, '#153d54');
    ctx.fillStyle = water;
    ctx.beginPath();
    ctx.moveTo(left, edge);
    ctx.quadraticCurveTo(middle, 134 + 3 * dip, right, edge);
    ctx.lineTo(right - 9, bottom);
    ctx.lineTo(left + 9, bottom);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = mint;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(left, edge);
    ctx.quadraticCurveTo(middle, 134 + 3 * dip, right, edge);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(left - 7, 79);
    ctx.lineTo(left + 9, bottom + 4);
    ctx.lineTo(right - 9, bottom + 4);
    ctx.lineTo(right + 7, 79);
    ctx.strokeStyle = rim;
    ctx.lineWidth = 3;
    ctx.stroke();
    disc(left - 7, 79, 3, gold);
    disc(right + 7, 79, 3, gold);

    ctx.fillStyle = '#34465c';
    ctx.fillRect(19, 211, 322, 1);
    disc(52, 233, 4, gold);
    label(vi ? 'Thành xô' : 'Bucket wall', 103, 238, gold);
    disc(225, 233, 4, mint);
    label(vi ? 'Nước' : 'Water', 266, 238, mint);
    label(status, 180, 264, ink, 15);
    return `${stageText}. ${status}`;
  },
  check() {
    const initial = this.sample('sequence', 0);
    const together = this.sample('sequence', 5);
    const stopped = this.sample('sequence', 7);
    const later = this.sample('sequence', 8);
    if (initial.wall <= initial.water || initial.water !== 0) throw Error('The wall starts moving while the water is almost still');
    if (together.wall !== together.water || together.water === 0) throw Error('Moving together still means the water is turning');
    if (stopped.wall !== 0 || stopped.water !== together.water || later.waterAngle <= stopped.waterAngle || later.wallAngle !== stopped.wallAngle) {
      throw Error('Stopping the bucket must not immediately stop the water');
    }
    if (this.sample('sequence', this.seconds).water !== 0) throw Error('The water must settle');
  },
};
