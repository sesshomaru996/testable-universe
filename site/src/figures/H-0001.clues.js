export default {
  title: { en: 'One box, two clues', vi: 'Một chiếc hộp, hai manh mối' },
  intro: {
    en: 'Keep the box full while swapping mint and gold tiles. The target box weighs the same as yours. Turn over the note for a clue to how many mint tiles the target box contains.',
    vi: 'Bạn đổi gạch xanh và gạch vàng nhưng vẫn xếp đầy hộp. Hộp cần tìm nặng bằng hộp của bạn. Lật mẩu giấy để biết hộp cần tìm có bao nhiêu viên xanh.',
  },
  real: {
    en: ['The scales show the weight of the tiles alone in units of one tile’s weight. With equally heavy tiles, the weight gives the total count but not the counts by colour. The note gives one count so you can work out the other.'],
    vi: ['Cân chỉ tính phần gạch và lấy cân nặng của một viên làm đơn vị. Vì các viên nặng bằng nhau, số chỉ trên cân cho biết tổng số viên chứ không cho biết số viên mỗi màu. Mẩu giấy cho biết số viên một màu để bạn tính ra số viên màu kia.'],
  },
  toy: {
    en: ['The box and counts are made up. They illustrate why another clue can help; neither colour stands for a measured quantity and the sky does not give exact tile counts.'],
    vi: ['Chiếc hộp và số viên do ta đặt ra để thấy ích lợi của manh mối thứ hai. Hai màu không đại diện cho đại lượng đo được nào, và bầu trời không cho ta số đếm chính xác như đếm gạch.'],
  },
  controls: [
    { id: 'mintCount', type: 'range', min: 0, max: 6, step: 1, value: 4, label: { en: 'Mint tiles in your box', vi: 'Số viên xanh bạn xếp' } },
    { id: 'showNote', type: 'checkbox', value: false, label: { en: 'Read the extra clue', vi: 'Đọc manh mối thứ hai' } },
  ],
  seconds: 5,
  loop: true,
  init({ mintCount, showNote }) {
    const goldCount = 6 - mintCount;
    return { mintCount, goldCount, total: mintCount + goldCount, note: showNote ? 2 : null };
  },
  draw(ctx, { mintCount, goldCount, total, note }, t, lang) {
    const vi = lang === 'vi';
    const mint = '#85e4d4', gold = '#f6bf94', ink = '#dce5f3';
    const label = (value, x, y, color = ink, size = 14, align = 'left') => {
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const box = (x, y, width, height, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(x, y, width, height, radius);
      ctx.fill();
    };
    const tile = (x, y, isMint) => {
      box(x, y, 35, 33, 5, isMint ? '#326c6d' : '#825444');
      box(x + 1, y + 1, 33, 27, 4, isMint ? mint : gold);
      ctx.fillStyle = isMint ? '#22545b' : '#613a3d';
      ctx.beginPath();
      if (isMint) ctx.arc(x + 17.5, y + 14, 4, 0, Math.PI * 2);
      else ctx.rect(x + 13.5, y + 10, 8, 8);
      ctx.fill();
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    label(vi ? 'Hộp bạn xếp' : 'Your box', 180, 25, ink, 16, 'center');
    box(39, 39, 282, 59, 9, '#59667e');
    box(43, 43, 274, 49, 6, '#151f31');
    for (let i = 0; i < total; i++) tile(55 + 41 * i, 51, i < mintCount);

    box(25, 101, 310, 9, 4, '#72819d');
    box(38, 109, 284, 53, 9, '#334460');
    box(52, 119, 256, 33, 5, '#102b30');
    label(vi ? `Nặng bằng ${total} viên` : `Weight of ${total} tiles`, 180, 141, mint, 16, 'center');
    ctx.globalAlpha = 0.6 + 0.4 * Math.cos(t * 2 * Math.PI / this.seconds);
    box(65, 132, 7, 7, 3, mint);
    ctx.globalAlpha = 1;
    label(vi ? `${mintCount} viên xanh` : `${mintCount} mint`, 104, 185, mint, 15, 'center');
    label(vi ? `${goldCount} viên vàng` : `${goldCount} gold`, 256, 185, gold, 15, 'center');

    const noteText = note === null
      ? (vi ? 'Mẩu giấy đang úp' : 'The note is face down')
      : (vi ? `Hộp cần tìm: ${note} viên xanh` : `Target box: ${note} mint tiles`);
    box(25, 205, 310, 55, 8, note === null ? '#1e2a3e' : '#344558');
    box(41, 216, 28, 31, 4, note === null ? '#8295b1' : '#e0e8f2');
    if (note !== null) {
      for (const y of [224, 230, 236]) box(46, y, 17, 2, 1, '#60718b');
    }
    label(noteText, 82, 238);

    return vi
      ? `Bạn xếp ${mintCount} viên xanh và ${goldCount} viên vàng. Cân chỉ mức nặng bằng ${total} viên gạch. ${noteText}.`
      : `You packed ${mintCount} mint tiles and ${goldCount} gold tiles. The scales show the weight of ${total} tiles. ${noteText}.`;
  },
  check() {
    const packs = Array.from({ length: 7 }, (_, mintCount) => this.init({ mintCount, showNote: true }));
    if (packs.some(({ total, goldCount }) => total !== 6 || goldCount < 0)) {
      throw Error('Every exchange must keep the box full and the total unchanged');
    }
    const matches = packs.filter(({ mintCount, note }) => mintCount === note);
    if (matches.length !== 1 || matches[0].mintCount !== 2 || matches[0].goldCount !== 4) {
      throw Error('Of the packs with the same total, only two mint and four gold fit both clues');
    }
  },
};
