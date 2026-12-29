export default {
  title: { en: 'A reply that arrives before the message', vi: 'Câu trả lời đến trước lời hỏi' },
  intro: {
    en: 'An sends a signal to Bình, whose ship is flying away, and Bình answers at once. Raise the two speeds and watch when the answer gets home.',
    vi: 'An gửi tín hiệu cho Bình trên con tàu đang bay ra xa, Bình trả lời ngay. Hãy tăng hai tốc độ rồi xem câu trả lời về đến nhà lúc nào.',
  },
  real: {
    en: ['The arrival time follows the Lorentz transformation of special relativity.'],
    vi: ['Thời điểm đến nơi được tính bằng phép biến đổi Lorentz của thuyết tương đối hẹp.'],
  },
  toy: {
    en: ['Nobody has ever sent a signal faster than light. The figure assumes one exists and can be used the same way from the ship.'],
    vi: ['Chưa ai gửi được tín hiệu nhanh hơn ánh sáng. Hình này giả sử có loại tín hiệu đó và con tàu cũng dùng được nó y như vậy.'],
  },
  controls: [
    { id: 'u', type: 'range', min: 1.1, max: 10, step: 0.1, value: 4, label: { en: 'Signal speed (× light)', vi: 'Tốc độ tín hiệu (× ánh sáng)' } },
    { id: 'v', type: 'range', min: 0, max: 0.95, step: 0.05, value: 0.6, label: { en: 'Ship speed (× light)', vi: 'Tốc độ tàu (× ánh sáng)' } },
  ],
  seconds: 6,
  // Distances in light-seconds, times in seconds, both measured at home. The signal leaves at t = 0 towards a Bình, who is 20 light-seconds away by then.
  model({ u, v }) {
    const hit = 20 / u;                  // signal reaches the ship
    const x = 20;                        // where it meets Bình
    const w = (u - v) / (1 - u * v);     // return signal (speed -u in the ship's frame) seen from home
    const reply = (-u + v) / (1 - u * v);
    const back = hit - x / reply;        // time at which the reply reaches home
    return { hit, x, back, w, reply };
  },
  init(params) { return this.model(params); },
  draw(ctx, m, t, lang) {
    const lo = Math.min(-2, m.back - 1), hi = Math.max(21, m.hit + 1);
    const X = x => 40 + x * 14, Y = s => 260 - (s - lo) / (hi - lo) * 240;
    const now = lo + (hi - lo) * t / this.seconds;
    const line = (x1, t1, x2, t2, color, dash = []) => {
      ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(X(x1), Y(t1)); ctx.lineTo(X(x2), Y(t2)); ctx.stroke(); ctx.setLineDash([]);
    };
    const part = (x1, t1, x2, t2, a, b, color) => {
      const k = Math.max(0, Math.min(1, (now - a) / (b - a || 1)));
      if (k) line(x1, t1, x1 + (x2 - x1) * k, t1 + (t2 - t1) * k, color);
    };
    line(0, lo, 0, hi, '#9199b8');
    line(0, 0, 20, 20, '#f6bf94', [5, 4]);
    part(0, 0, m.x, m.hit, 0, m.hit, '#85e4d4');
    // The reply is drawn from the ship towards home; on the diagram it may run downwards, into the past.
    part(m.x, m.hit, 0, m.back, m.hit, m.hit + Math.abs(m.back - m.hit), '#bdacff');
    const vi = lang === 'vi';
    ctx.fillStyle = '#cbd1e4'; ctx.font = '12px system-ui';
    ctx.fillText(vi ? 'nhà' : 'home', X(0) - 14, 275);
    ctx.fillText(vi ? 'thời gian ↑' : 'time ↑', X(0) + 6, 14);
    ctx.fillText(vi ? 'khoảng cách →' : 'distance →', 260, 275);
    ctx.fillStyle = '#85e4d4'; ctx.fillText('t = 0', X(0) - 34, Y(0) + 4);
    ctx.fillStyle = '#bdacff'; ctx.fillText(vi ? 'trả lời về' : 'reply home', X(0) + 6, Y(m.back) + 14);
    const s = Math.abs(m.back).toFixed(1);
    if (m.back < 0) return vi ? `Câu trả lời về đến nhà ${s} giây TRƯỚC khi An gửi tin.` : `The reply gets home ${s} seconds BEFORE An sent the message.`;
    return vi ? `Câu trả lời về đến nhà ${s} giây sau khi An gửi.` : `The reply gets home ${s} seconds after An sent.`;
  },
  check() {
    const slow = this.model({ u: 4, v: 0 }), fast = this.model({ u: 4, v: 0.6 });
    if (Math.abs(slow.back - 10) > 1e-9) throw Error('ship at rest: round trip should take 10 s');
    if (Math.abs(fast.back + 55 / 17) > 1e-9) throw Error('the article example should give -55/17 s');
  },
};
