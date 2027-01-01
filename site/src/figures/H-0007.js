const ink = '#e5edf7';
const mint = '#85e4d4';
const gold = '#ffcd88';
const violet = '#c4acff';
const dim = '#7184a2';
const cutoff = 4;

function panel(ctx, x, y, width, height, radius, fill, edge) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = edge;
  ctx.lineWidth = 1;
  ctx.stroke();
}

function dot(ctx, x, y, radius, fill) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export default {
  title: { en: 'Two machines say “warm”', vi: 'Hai máy cùng báo “ấm”' },
  intro: {
    en: 'Watch the displays as the cup warms and cools, then lift the covers. Try swapping the machines: can you tell which one works out the replies just by reading them?',
    vi: 'Hãy nhìn màn hình khi cốc ấm dần rồi nguội đi, sau đó mở nắp máy. Thử đổi chỗ hai máy: chỉ đọc câu trả lời, bạn có biết máy nào tự tính ra câu ấy không?',
  },
  real: {
    en: ['If two sources always give the same replies, the replies alone cannot tell us which source is which.'],
    vi: ['Nếu hai nguồn luôn cho câu trả lời giống hệt nhau, chỉ đọc câu trả lời thì ta không thể phân biệt hai nguồn.'],
  },
  toy: {
    en: [`We make up the cup readings. One machine adds the current and previous readings, using zero if there is no previous reading. It says “Warm” only if the sum is at least ${cutoff}. The other reads a tape prepared for this sequence, so it skips that calculation but still needs machinery. Neither display tells us whether a machine feels anything.`],
    vi: [`Các số đo của cốc do ta đặt ra. Một máy cộng số đo hiện tại với số đo trước đó, lấy số 0 nếu chưa có số đo trước. Máy chỉ báo “Ấm” nếu tổng ít nhất là ${cutoff}. Máy kia đọc cuộn băng ghi sẵn cho đúng dãy số đo này. Máy đó bỏ qua phép tính nhưng vẫn phải hoạt động. Màn hình không cho ta biết máy có cảm giác gì hay không.`],
  },
  controls: [
    { id: 'open', type: 'checkbox', value: false, label: { en: 'Lift the covers', vi: 'Mở nắp máy' } },
    { id: 'swap', type: 'checkbox', value: false, label: { en: 'Swap the machines', vi: 'Đổi chỗ hai máy' } },
  ],
  seconds: 9,
  loop: true,
  model({ open, swap }) {
    const input = [0, 1, 3, 4, 4, 2, 1, 0, 0];
    const tape = [0, 0, 1, 1, 1, 1, 0, 0, 0];
    const live = input.map((reading, i) => Number(reading + (input[i - 1] ?? 0) >= cutoff));
    const machines = [{ live: true, output: live }, { live: false, output: tape }];
    return { open, input, machines: swap ? machines.reverse() : machines };
  },
  init(params) { return this.model(params); },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi';
    const step = Math.min(m.input.length - 1, Math.floor(t));
    const phase = t - Math.floor(t);
    const labels = vi ? ['Chưa đủ ấm', 'Ấm'] : ['Below cutoff', 'Warm'];
    const label = (value, x, y, color = ink, size = 14) => {
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = 'center';
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };

    const bench = ctx.createLinearGradient(0, 0, 0, 280);
    bench.addColorStop(0, '#1b2c45');
    bench.addColorStop(1, '#101928');
    ctx.fillStyle = bench;
    ctx.fillRect(0, 0, 360, 280);

    // The cup on the workbench and a strip of its made-up readings.
    ctx.beginPath();
    ctx.ellipse(48, 81, 32, 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#101928';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(66, 53, 11, -Math.PI / 2, Math.PI / 2);
    ctx.strokeStyle = '#9db3cc';
    ctx.lineWidth = 4;
    ctx.stroke();
    panel(ctx, 23, 34, 45, 43, 11, '#8ba6c7', '#c3d5e9');
    panel(ctx, 30, 49, 4, 15, 2, '#bed1e6', '#bed1e6');
    ctx.beginPath();
    ctx.ellipse(45, 38, 21, 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = m.input[step] >= 2 ? gold : '#adbfd6';
    ctx.fill();
    if (m.input[step] >= 2) {
      ctx.beginPath();
      const lift = 3 * phase;
      ctx.moveTo(45, 30 - lift);
      ctx.bezierCurveTo(36, 24 - lift, 53, 22 - lift, 46, 16 - lift);
      ctx.strokeStyle = gold;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    label(vi ? 'Số đo ở cốc' : 'Cup readings', 224, 30, ink, 15);
    panel(ctx, 100, 41, 248, 42, 9, '#141f32', '#405474');
    m.input.forEach((reading, i) => {
      const x = 116 + 27 * i;
      if (i === step) panel(ctx, x - 9, 46, 18, 32, 5, '#554436', gold);
      panel(ctx, x - 3, 74 - 5 * reading, 6, 3 + 5 * reading, 2, i === step ? gold : dim, i === step ? gold : dim);
    });

    m.machines.forEach(({ live, output }, i) => {
      const y = 98 + 86 * i;
      const color = live ? mint : violet;
      panel(ctx, 12, y, 336, 74, 10, '#334766', '#677f9e');
      panel(ctx, 41, y + 6, 174, 62, 7, '#18263a', '#7890af');
      panel(ctx, 222, y + 6, 118, 62, 7, '#11232e', '#5c938c');
      label(i ? 'B' : 'A', 26, y + 43, ink, 16);
      label(labels[output[step]], 281, y + 32, mint, 15);
      output.forEach((value, j) => {
        const x = 237 + 11 * j;
        if (j === step) dot(ctx, x, y + 51, 5, gold);
        dot(ctx, x, y + 51, 3, j > step ? '#405772' : value ? mint : '#8197af');
      });

      if (!m.open) {
        panel(ctx, 50, y + 13, 156, 48, 6, '#3e5576', '#829abb');
        for (const x of [60, 196]) dot(ctx, x, y + 23, 2, '#afc0d5');
        label(vi ? 'Nắp máy' : 'Cover', 128, y + 42);
        return;
      }

      label(live ? (vi ? 'Tính tại chỗ' : 'Works it out') : (vi ? 'Phát lại' : 'Plays it back'), 128, y + 25, color);
      if (live) {
        ctx.fillStyle = mint;
        ctx.fillRect(61, y + 47, 134, 2);
        for (const [x, symbol] of [[77, '+'], [126, `≥ ${cutoff}`], [177, '→']]) {
          panel(ctx, x - 12, y + 38, 24, 20, 4, '#244850', mint);
          label(symbol, x, y + 53, mint, 13);
        }
        dot(ctx, 62 + 132 * phase, y + 63, 3, gold);
      } else {
        panel(ctx, 70, y + 42, 115, 12, 3, '#3e315a', violet);
        for (const x of [61, 195]) {
          dot(ctx, x, y + 48, 10, violet);
          dot(ctx, x, y + 48, 6, '#3e315a');
          dot(ctx, x + 3 * Math.cos(phase * Math.PI * 2), y + 48 + 3 * Math.sin(phase * Math.PI * 2), 2, violet);
        }
        panel(ctx, 75 + 12 * step, y + 43, 9, 10, 2, gold, gold);
      }
    });

    const answer = labels[m.machines[0].output[step]];
    const who = m.machines[0].live ? 'A' : 'B';
    if (!m.open) {
      return vi ? `Cả hai máy báo “${answer}”. Hãy mở nắp để xem mỗi máy làm gì.`
        : `Both machines say “${answer}”. Lift the covers to see what each does.`;
    }
    return vi ? `Cả hai máy báo “${answer}”. Máy ${who} cộng hai số đo rồi so tổng với mốc ${cutoff}; máy kia phát lại câu trả lời đã ghi.`
      : `Both machines say “${answer}”. Machine ${who} adds two readings and compares the sum with ${cutoff}; the other plays back a recorded reply.`;
  },
  check() {
    for (const swap of [false, true]) {
      const [a, b] = this.model({ swap }).machines;
      if (a.live === b.live || !a.output.includes(1) || a.output.some((v, i) => v !== b.output[i])) {
        throw Error('Playback differs from live answers');
      }
    }
  },
};
