const ink = '#e5edf7';
const mint = '#85e4d4';
const gold = '#ffcd88';
const violet = '#c4acff';
const edge = '#566c8e';

function frame(ctx, x, y, width, height, radius, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1;
  ctx.stroke();
}

function picture(ctx, x, y) {
  frame(ctx, x, y, 54, 39, 4, '#334968', mint);
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.arc(x + 38, y + 12, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 5, y + 33);
  ctx.lineTo(x + 19, y + 14);
  ctx.lineTo(x + 31, y + 29);
  ctx.lineTo(x + 39, y + 22);
  ctx.lineTo(x + 49, y + 33);
  ctx.closePath();
  ctx.fillStyle = mint;
  ctx.fill();
}

export default {
  title: { en: 'From picture to reply', vi: 'Từ lúc hình hiện đến lúc trả lời' },
  intro: {
    en: 'Follow the moving dot from left to right. The middle panel marks when the picture is on display. Try taking away part of the recording or leaving a clue after the picture is gone.',
    vi: 'Hãy nhìn chấm sáng chạy từ trái sang phải. Ô giữa đánh dấu lúc hình đang hiện. Thử bỏ một đoạn bản ghi hoặc để lộ gợi ý sau khi hình đã tắt.',
  },
  real: {
    en: ['A blank in a recording cannot tell us what happened during the missing stretch. A clue after the picture is gone gives someone another way to learn the answer.'],
    vi: ['Bản ghi bị mất một đoạn không cho ta biết chuyện gì xảy ra trong đoạn đó. Nếu một gợi ý bị lộ sau khi hình biến mất, người tham gia có thêm một cách để biết đáp án.'],
  },
  toy: {
    en: ['The picture and times are made up. The strip marks where the recording would cover the trial, not what a brain did. The speech bubble marks when someone could reply; it does not show an answer or anyone’s experience.'],
    vi: ['Bức hình và các mốc thời gian đều do ta đặt ra. Dải bên dưới chỉ đánh dấu đoạn nào có bản ghi, không cho biết não hoạt động ra sao. Bong bóng lời nói đánh dấu lúc người tham gia có thể trả lời; hình không cho biết họ trả lời gì hay có trải nghiệm gì.'],
  },
  controls: [
    { id: 'gap', type: 'checkbox', value: false, label: { en: 'Leave a gap in the recording', vi: 'Bỏ trống một đoạn bản ghi' } },
    { id: 'clue', type: 'checkbox', value: false, label: { en: 'Let a clue slip out later', vi: 'Để lộ gợi ý về sau' } },
  ],
  seconds: 9,
  loop: true,
  init({ gap, clue }) {
    return { showing: [3, 6], gap: gap ? [4, 5] : null, clue: clue ? 7 : null, reply: 8 };
  },
  scene(m, t) {
    const [start, end] = m.showing;
    return {
      stage: t < start ? 0 : t < end ? 1 : 2,
      recorded: !m.gap || t < m.gap[0] || t >= m.gap[1],
      clueVisible: m.clue !== null && t >= m.clue,
      canReply: t >= m.reply,
    };
  },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi';
    const { stage, recorded, clueVisible, canReply } = this.scene(m, t);
    const label = (value, x, y, color = ink, size = 14) => {
      ctx.fillStyle = color;
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = 'center';
      ctx.fillText(value, x, y);
    };
    const backdrop = ctx.createLinearGradient(0, 0, 0, 280);
    backdrop.addColorStop(0, '#162940');
    backdrop.addColorStop(1, '#101928');
    ctx.fillStyle = backdrop;
    ctx.fillRect(0, 0, 360, 280);

    const steps = vi ? ['Trước đó', 'Hình hiện', 'Sau đó'] : ['Before', 'Picture on', 'After'];
    const colors = [ink, mint, violet];
    steps.forEach((word, i) => {
      const x = 14 + 112 * i;
      frame(ctx, x, 26, 108, 130, 9, stage === i ? '#293e5c' : '#18263c', stage === i ? colors[i] : edge);
      label(word, x + 54, 51, colors[i]);
    });

    // The picture appears only on the middle monitor; the cue is a separate prop.
    for (const center of [68, 180]) {
      frame(ctx, center - 33, 69, 66, 49, 5, '#0d1727', '#8ba3c5');
      ctx.fillStyle = '#8ba3c5';
      ctx.fillRect(center - 3, 118, 6, 9);
      ctx.fillRect(center - 16, 127, 32, 2);
    }
    label('—', 68, 98, '#a6b7cd', 19);
    if (stage === 1) picture(ctx, 153, 74);
    else label('—', 180, 98, '#a6b7cd', 19);

    const bubbleX = clueVisible ? 304 : 292;
    const bubbleColor = canReply ? violet : edge;
    frame(ctx, bubbleX - 23, 75, 46, 34, 9, '#293450', bubbleColor);
    ctx.beginPath();
    ctx.moveTo(bubbleX - 9, 109);
    ctx.lineTo(bubbleX - 14, 117);
    ctx.lineTo(bubbleX, 109);
    ctx.strokeStyle = bubbleColor;
    ctx.stroke();
    label(canReply ? '…' : '—', bubbleX, 96, canReply ? violet : '#a6b7cd', 16);
    if (clueVisible) {
      frame(ctx, 253, 82, 19, 23, 3, '#51443b', gold);
      label('!', 262, 99, gold, 16);
      label(vi ? 'Có gợi ý' : 'Clue slips out', 292, 139, gold, 13);
    }

    const xAt = time => 12 + 336 * time / this.seconds;
    const [start, end] = m.showing.map(xAt);
    label(vi ? 'Đoạn có bản ghi' : 'Recording coverage', 180, 180, ink, 15);
    ctx.fillStyle = '#294054';
    ctx.fillRect(start, 188, end - start, 43);
    ctx.fillStyle = edge;
    ctx.fillRect(start, 188, 1, 43);
    ctx.fillRect(end, 188, 1, 43);
    for (const [from, to] of m.gap ? [[0, m.gap[0]], [m.gap[1], this.seconds]] : [[0, this.seconds]]) {
      frame(ctx, xAt(from), 198, xAt(to) - xAt(from), 8, 4, mint, mint);
    }
    if (m.gap) {
      const gapStart = xAt(m.gap[0]);
      const gapEnd = xAt(m.gap[1]);
      ctx.fillStyle = gold;
      for (let x = gapStart + 5; x < gapEnd - 3; x += 7) ctx.fillRect(x, 201, 3, 2);
    }
    frame(ctx, 12, 219, 336, 2, 1, edge, edge);
    ctx.beginPath();
    ctx.arc(xAt(t), 220, 5, 0, Math.PI * 2);
    ctx.fillStyle = recorded ? ink : gold;
    ctx.fill();
    label(m.gap ? (vi ? 'Mất một đoạn bản ghi' : 'A gap in the recording')
      : (vi ? 'Bản ghi liền mạch' : 'No gap in the strip'), 180, 254, m.gap ? gold : mint);

    const moment = [vi ? 'Hình chưa hiện.' : 'The picture is not on display yet.',
      vi ? 'Hình đang hiện.' : 'The picture is on display.',
      vi ? 'Hình đã tắt.' : 'The picture is gone.'][stage];
    const coverage = recorded ? '' : (vi ? ' Đoạn này không có bản ghi.' : ' The recording has a gap right now.');
    const cue = clueVisible ? (vi ? ' Có gợi ý bị lộ.' : ' A clue has slipped out.') : '';
    const reply = canReply ? (vi ? ' Đã đến lúc trả lời.' : ' It is time to reply.') : '';
    return moment + coverage + cue + reply;
  },
  check() {
    const clean = this.init({});
    const altered = this.init({ gap: true, clue: true });
    const [start, end] = clean.showing;
    if (this.scene(clean, 0).stage !== 0 || this.scene(clean, start).stage !== 1 || this.scene(clean, end).stage !== 2) {
      throw Error('The target belongs only in the display window');
    }
    const [gapStart, gapEnd] = altered.gap;
    if (gapStart <= start || gapEnd >= end || this.scene(altered, gapStart).recorded ||
        !this.scene(clean, gapStart).recorded || !this.scene(altered, gapEnd).recorded) {
      throw Error('The gap must interrupt the recording during the target window');
    }
    if (altered.clue <= end || altered.clue >= altered.reply || this.scene(altered, end).clueVisible ||
        !this.scene(altered, altered.clue).clueVisible || this.scene(clean, altered.clue).clueVisible ||
        this.scene(altered, altered.clue).canReply || !this.scene(altered, altered.reply).canReply) {
      throw Error('A later clue must occur after the target and before the reply');
    }
  },
};
