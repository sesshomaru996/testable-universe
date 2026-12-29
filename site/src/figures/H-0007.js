export default {
  title: { en: 'Two machines say “warm”', vi: 'Hai máy cùng báo “ấm”' },
  intro: {
    en: 'Watch the replies as the cup warms and cools. Then look inside. Could you tell which machine was working out each reply just by reading it?',
    vi: 'Theo dõi hai máy khi cốc nóng dần rồi nguội đi. Sau đó mở nắp máy. Nếu chỉ đọc câu trả lời, bạn có biết máy nào vừa tính ra câu ấy không?',
  },
  real: {
    en: ['Identical reports give no way to distinguish their sources from those reports alone.'],
    vi: ['Nếu hai bên luôn trả lời y hệt nhau, chỉ đọc câu trả lời thì ta không thể phân biệt hai bên.'],
  },
  toy: {
    en: ['Replay skips one particular calculation. It still takes machinery. Neither display tells us whether a machine feels anything.'],
    vi: ['Máy phát lại bỏ qua một phép tính cụ thể nhưng vẫn phải hoạt động. Màn hình không cho biết máy có cảm giác hay không.'],
  },
  controls: [
    { id: 'open', type: 'checkbox', value: false, label: { en: 'Look inside', vi: 'Mở nắp máy' } },
    { id: 'swap', type: 'checkbox', value: false, label: { en: 'Swap the machines', vi: 'Đổi chỗ hai máy' } },
  ],
  seconds: 8,
  model({ open, swap }) {
    const input = [0,1,3,4,4,2,1,0,0], tape = [0,0,1,1,1,1,0,0,0];
    // The live circuit compares a two-sample sum with a threshold.
    const live = input.map((x,i) => Number(x + (input[i-1] || 0) >= 4));
    const machines = [{ live: true, output: live }, { live: false, output: tape }];
    return { open, input, machines: swap ? machines.reverse() : machines };
  },
  init(params) { return this.model(params); },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi', n = Math.floor(t), phase = t-n;
    ctx.textAlign = 'center'; ctx.font = '13px system-ui'; ctx.fillStyle = '#cbd1e4';
    ctx.fillText(vi ? 'Nhiệt độ cốc' : 'Cup temperature', 80, 31);
    m.input.forEach((level,i) => {
      ctx.fillStyle = i === n ? '#f6bf94' : '#cbd1e4'; ctx.fillRect(163+19*i,43,12,-4-level*8);
    });
    const reply = m.machines[0].output[n] ? (vi ? 'Ấm' : 'Warm') : (vi ? 'Chưa đủ ấm' : 'Below threshold');
    m.machines.forEach(({ live, output },j) => {
      const y = 64 + j*107;
      ctx.strokeStyle = '#bdacff'; ctx.strokeRect(14,y,332,91);
      ctx.fillStyle = '#cbd1e4'; ctx.fillText(j ? 'B' : 'A', 31,y+22);
      ctx.fillStyle = '#85e4d4'; ctx.fillText(output[n] ? (vi ? 'Ấm' : 'Warm') : (vi ? 'Chưa đủ ấm' : 'Below threshold'),275,y+37);
      output.slice(0,n+1).forEach((v,i) => ctx.fillRect(222+i*12,y+69-12*v,8,5));
      if (!m.open) {
        ctx.fillStyle = '#bdacff'; ctx.fillText('?',117,y+48); return;
      }
      ctx.fillStyle = '#cbd1e4';
      ctx.fillText(live ? (vi ? 'Tính tại chỗ' : 'Live calculation') : (vi ? 'Phát lại' : 'Replay'),118,y+23);
      if (live) {
        ctx.fillRect(55,y+54,123,1);
        ['+', '≥ 4', '→'].forEach((s,i) => {
          const x = 61+i*56;
          ctx.fillStyle = '#0a0d19'; ctx.fillRect(x-17,y+40,34,29);
          ctx.strokeStyle = '#85e4d4'; ctx.strokeRect(x-17,y+40,34,29);
          ctx.fillStyle = '#85e4d4'; ctx.fillText(s,x,y+59);
        });
        ctx.fillStyle = '#f6bf94'; ctx.fillRect(42+147*phase,y+76,10,3);
      } else {
        output.forEach((v,i) => ctx.fillText(String(v),51+17*i,y+59));
        ctx.strokeStyle = '#f6bf94'; ctx.strokeRect(44+17*n,y+41,14,26);
      }
    });
    const who = m.machines[0].live ? 'A' : 'B';
    const inside = m.open ? (vi ? `${who} cộng hai số đo gần nhất rồi so với ngưỡng. Máy kia đọc bản ghi.` : `${who} adds the last two readings and checks a threshold. The other reads a recording.`)
      : (vi ? 'Câu trả lời không cho biết máy nào đang tính.' : 'The replies don’t tell you which machine is calculating.');
    return (vi ? `Lượt ${n+1}, cả hai báo “${reply}”. ` : `Reply ${n+1}: both say “${reply}”. `) + inside;
  },
  check() {
    const [a,b] = this.model({}).machines;
    if (a.live === b.live || !a.output.includes(1) || a.output.some((v,i) => v !== b.output[i])) throw Error('Playback differs from live answers');
  },
};
