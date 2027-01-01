export default {
  title: { en: 'What happens when two strings meet?', vi: 'Hai chuỗi gặp nhau thì sao?' },
  intro: {
    en: 'Follow two strings from their cells to the tape and back. The gold mark shows the copy instruction. Turn copying off to see what changes.',
    vi: 'Xem hai chuỗi được nối thành một dải hạt rồi được trả về ô cũ. Dấu vàng chỉ lệnh chép. Thử tắt lệnh ấy xem có gì khác.',
  },
  real: {
    en: ['In the computer model, nearby strings are joined, instructions can change particles on the tape, and each half goes back to its own cell. Copying replaces the particle at the chosen spot without moving the original.'],
    vi: ['Trong mô hình, máy nối hai chuỗi ở gần nhau. Lệnh có thể đổi hạt trên dải trước khi mỗi nửa trở về ô cũ. Lệnh chép thay hạt ở chỗ đã chọn mà không dời hạt gốc đi.'],
  },
  toy: {
    en: ['We chose the two strings and marked where to copy from and to in advance. The drawing shows one copy instruction, with enough energy to run it. It leaves out the other actions and does not simulate a whole universe.'],
    vi: ['Ta chọn sẵn hai chuỗi và đánh dấu chỗ lấy hạt gốc, chỗ đặt bản sao. Hình chỉ minh họa một lệnh chép và giả sử có đủ năng lượng để làm theo lệnh. Hình bỏ qua các thao tác khác và không mô phỏng cả vũ trụ.'],
  },
  controls: [
    { id: 'copy', type: 'checkbox', value: true, label: { en: 'Allow the copy instruction', vi: 'Cho phép thực hiện lệnh chép' } },
  ],
  seconds: 9,
  loop: true,
  init({ copy }) {
    const left = ['mint', 'slate', 'violet', 'mint', 'slate', 'gold', 'violet', 'mint',
      'mint', 'slate', 'violet', 'mint', 'slate', 'violet', 'mint', 'violet'];
    const right = ['slate', 'violet', 'slate', 'slate', 'violet', 'mint', 'violet', 'slate',
      'mint', 'mint', 'slate', 'violet', 'violet', 'slate', 'mint', 'slate'];
    const before = [...left, ...right], after = before.slice();
    const source = 2, instruction = 5, target = 24;
    if (copy) after[target] = before[source];
    return { before, after, source, instruction, target, copy };
  },
  draw(ctx, model, t, lang) {
    const vi = lang === 'vi';
    const ink = '#e6ecf7', dim = '#a6b5cb', edge = '#40546c';
    const colors = { mint: '#85e4d4', slate: '#9cacc7', violet: '#bdacff', gold: '#ffd18c' };
    const label = (value, x, y, color = ink, size = 14, align = 'center') => {
      ctx.font = `600 ${size}px system-ui`;
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const panel = (x, y, w, h, r, fill, stroke) => {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    };
    const bead = (type, x, y, r) => {
      ctx.fillStyle = colors[type];
      ctx.beginPath();
      if (type === 'violet') {
        ctx.moveTo(x, y - r);
        ctx.lineTo(x + r, y);
        ctx.lineTo(x, y + r);
        ctx.lineTo(x - r, y);
        ctx.closePath();
      } else if (type === 'slate') {
        ctx.rect(x - r, y - r, 2 * r, 2 * r);
      } else {
        ctx.arc(x, y, r, 0, 2 * Math.PI);
      }
      ctx.fill();
      if (type === 'gold') {
        ctx.fillStyle = '#19263a';
        ctx.fillRect(x - 1, y - 1, 2, 2);
      }
    };

    const joined = Math.min(1, t / 2);
    const returned = Math.max(0, Math.min(1, (t - 6) / 2));
    const transfer = Math.max(0, Math.min(1, (t - 3) / 2));
    const spread = 1 - joined + returned;
    const particles = model.copy && transfer === 1 ? model.after : model.before;
    const slot = i => 29 + 9.75 * i + (i < 16 ? -1 : 1) * 9 * spread;
    const title = t < 2 ? (vi ? 'Nối hai chuỗi' : 'Join the strings')
      : t < 6 ? (vi ? 'Đọc dải hạt' : 'Read the tape')
        : (vi ? 'Trả mỗi nửa về ô cũ' : 'Return each half to its cell');

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    label(title, 180, 26, ink, 17);
    for (const [half, center] of [140, 220].entries()) {
      const left = center - 30, start = half * 16;
      panel(left, 39, 60, 60, 9, half === 0 ? '#173039' : '#27283f', edge);
      const inCell = returned === 1 ? particles : model.before;
      for (let i = 0; i < 16; i++) {
        bead(inCell[start + i], left + 13 + 11 * (i % 4), 52 + 11 * Math.floor(i / 4), 3.3);
      }
      label(half === 0 ? (vi ? 'Ô A' : 'Cell A') : (vi ? 'Ô B' : 'Cell B'), center, 118, dim, 13);
    }

    panel(slot(0) - 5, 144, 156, 32, 7, '#173039', edge);
    panel(slot(16) - 5, 144, 156, 32, 7, '#27283f', edge);
    particles.forEach((type, i) => bead(type, slot(i), 160, 3.7));
    if (t >= 2 && t < 6) {
      const read = t < 3 ? Math.floor(model.instruction * (t - 2))
        : t < 5 ? model.instruction : model.instruction + Math.floor((32 - model.instruction) * (t - 5));
      const cursor = slot(read);
      ctx.fillStyle = colors.gold;
      ctx.beginPath();
      ctx.moveTo(cursor - 4, 134);
      ctx.lineTo(cursor + 4, 134);
      ctx.lineTo(cursor, 142);
      ctx.closePath();
      ctx.fill();
    }

    const from = slot(model.source), to = slot(model.target);
    ctx.strokeStyle = model.copy ? colors.violet : edge;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(from, 179);
    ctx.lineTo(from, 195);
    ctx.lineTo(to, 195);
    ctx.lineTo(to, 179);
    if (model.copy) {
      ctx.moveTo(to - 4, 184);
      ctx.lineTo(to, 179);
      ctx.lineTo(to + 4, 184);
    }
    ctx.stroke();
    if (model.copy && transfer > 0 && transfer < 1) {
      bead(model.before[model.source], from + (to - from) * transfer, 195, 5);
    }
    label(vi ? 'Hạt gốc' : 'Original', from, 218, dim, 13, 'left');
    label(vi ? 'Chỗ chép vào' : 'Copy goes here', to, 218, dim, 13, 'right');
    const action = model.copy ? (vi ? 'Chép một hạt' : 'Copy one particle')
      : (vi ? 'Bỏ qua lệnh chép' : 'Skip the copy instruction');
    label(action, 180, 253, colors.gold, 15);
    const copied = vi ? 'Máy thay hạt ở chỗ chép vào bằng một hạt cùng loại với hạt gốc.'
      : 'The particle at the destination changes to match the original.';
    return model.copy && transfer === 1 ? `${title}. ${copied}` : `${title}. ${action}.`;
  },
  check() {
    const enabled = this.init({ copy: true }), disabled = this.init({ copy: false });
    const { before, after, source, target } = enabled;
    if (before.length !== 32 || after.length !== 32 || source >= 16 || target < 16 || target >= 32) {
      throw Error('The tape must join two 16-particle strings and copy across the boundary');
    }
    if (before[target] === before[source] || after[target] !== before[source] ||
        before.some((type, i) => i !== target && type !== after[i])) {
      throw Error('Copying must replace just the target and leave the original where it is');
    }
    if (disabled.before.some((type, i) => type !== disabled.after[i])) {
      throw Error('Disabling copying must leave the tape unchanged');
    }
  },
};
