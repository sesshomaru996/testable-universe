export default {
  title: { en: 'What can be left over from zero?', vi: 'Từ tổng bằng không, sao lại có phần dư?' },
  intro: {
    en: 'Start with equal pairs, then try 51:49 or toss a coin for each sign. Watch opposite signs turn to light. What rule leaves something for gravity to gather?',
    vi: 'Thử cho từng cặp sinh ra đều có một cộng, một trừ. Sau đó đổi sang 51:49 hoặc tung đồng xu cho từng hạt. Khi các hạt trái dấu đã biến thành ánh sáng, nhờ đâu còn hạt để lực hút gom lại?',
  },
  real: {
    en: ['Matter and antimatter can annihilate into light. Removing one of each leaves their difference unchanged.'],
    vi: ['Vật chất và phản vật chất có thể triệt tiêu thành ánh sáng. Bớt mỗi bên một hạt thì chênh lệch vẫn như cũ.'],
  },
  toy: {
    en: ['Even 51:49 exaggerates the cosmic imbalance by over a million times. We supply the rules, flip signs in biased pairs and steer opposites together. Zero here is a sum, not an absence of laws.'],
    vi: ['Ngay cả 51:49 cũng phóng đại độ lệch thực hơn một triệu lần. Ta tự đặt luật, lật dấu trong một số cặp khi chọn tỉ lệ lệch và cho các hạt trái dấu tìm đến nhau. Số không ở đây là tổng, vẫn có sẵn luật chơi.'],
  },
  controls: [
    { id: 'split', type: 'range', min: 45, max: 55, step: 1, value: 51, label: { en: 'Plus share (%)', vi: 'Tỉ lệ hạt cộng (%)' } },
    { id: 'mode', type: 'select', value: 'pair', label: { en: 'Birth rule', vi: 'Cách sinh hạt' }, options: [
      { value: 'pair', en: 'Pairs', vi: 'Theo cặp' }, { value: 'coin', en: 'Coin toss', vi: 'Tung đồng xu' },
    ] },
    { id: 'seed', type: 'range', min: 1, max: 99, step: 1, value: 7, label: { en: 'Seed', vi: 'Hạt giống' } },
    { id: 'gravity', type: 'checkbox', value: true, label: { en: 'Gravity', vi: 'Lực hút' } },
  ],
  seconds: 12,
  near(d) { return d - Math.round(d); },
  wrap(x) { return x - Math.floor(x); },
  model({ seed, split, mode, gravity }) {
    const random = () => (seed = (1664525*seed + 1013904223) >>> 0) / 4294967296;
    const particles = [], bias = (split-50)/50;
    for (let i=0;i<600;i++) {
      const x = random(), y = random(), angle = 2*Math.PI*random(), flip = random();
      const born = 2.5*Math.sqrt((i+1)/600);
      for (const side of [1,-1]) {
        const toss = random(), q = mode === 'coin' ? (100*toss < split ? 1 : -1)
          : flip < Math.abs(bias) ? Math.sign(bias) : side;
        const dx = side*.09*Math.cos(angle), dy = side*.09*Math.sin(angle);
        particles.push({ x: this.wrap(x+dx), y: this.wrap(y+dy), dx, dy, q, born, meet: 7, ex: 0, ey: 0 });
      }
    }
    const plus = particles.filter(p => p.q > 0), minus = particles.filter(p => p.q < 0);
    const [few,many] = plus.length <= minus.length ? [plus,minus] : [minus,plus];
    // Match nearest available opposites on a wrapping field after the initial drift.
    for (const p of few) {
      let best = 0, distance = 2;
      many.forEach((b,i) => {
        const d = this.near(b.x-p.x)**2 + this.near(b.y-p.y)**2;
        if (d < distance) { best = i; distance = d; }
      });
      const [b] = many.splice(best,1);
      p.ex = this.near(b.x-p.x)/2; p.ey = this.near(b.y-p.y)/2;
      b.ex = -p.ex; b.ey = -p.ey;
      p.meet = b.meet = 3.3 + 1.6*random() + Math.min(.8, 3*Math.sqrt(distance));
    }
    let bodies = many.map(({ x,y,q }) => ({ x,y,q,m:1,vx:0,vy:0 }));
    const frames = [bodies];
    if (gravity) for (let i=0;i<180;i++) {
      bodies = this.grow(bodies);
      frames.push(bodies);
    }
    return { particles, frames, split, gravity };
  },
  grow(previous) {
    const bodies = previous.map(b => ({ ...b }));
    for (let i=0;i<bodies.length;i++) {
      const p = bodies[i];
      if (!p.m) continue;
      for (let j=i+1;j<bodies.length;j++) {
        const b = bodies[j];
        if (!b.m) continue;
        const dx = this.near(b.x-p.x), dy = this.near(b.y-p.y), d = dx*dx+dy*dy;
        if (d > .25) continue;
        if (d < .00018*(p.m+b.m)) {
          const w = b.m/(p.m+b.m);
          p.x = this.wrap(p.x+dx*w); p.y = this.wrap(p.y+dy*w);
          p.vx += (b.vx-p.vx)*w; p.vy += (b.vy-p.vy)*w;
          p.m += b.m; b.m = 0;
        } else {
          const f = .000003*(1-4*d)**2/(d+.000025);
          p.vx += dx*f*b.m; p.vy += dy*f*b.m;
          b.vx -= dx*f*p.m; b.vy -= dy*f*p.m;
        }
      }
      p.x = this.wrap(p.x+(p.vx *= .985)); p.y = this.wrap(p.y+(p.vy *= .985));
    }
    return bodies.filter(b => b.m);
  },
  init(params) { return this.model(params); },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi';
    let plus = 0, minus = 0, light = 0;
    const dot = (x,y,q,r) => {
      ctx.fillStyle = q > 0 ? '#85e4d4' : q < 0 ? '#bdacff' : '#f6bf94';
      ctx.beginPath(); ctx.arc(36+288*this.wrap(x),53+170*this.wrap(y),Math.min(20,r),0,2*Math.PI); ctx.fill();
    };
    const group = m.frames[Math.floor(Math.max(0,t-6)/6*(m.frames.length-1))];
    for (const p of m.particles) {
      if (t < p.born) continue;
      if (p.meet < 6 && t >= p.meet) {
        light++;
        if (t-p.meet < .17 && p.q > 0) dot(p.x+p.ex,p.y+p.ey,0,4);
      } else {
        p.q > 0 ? plus++ : minus++;
        const drift = Math.max(0,1-(t-p.born)/.5), fall = Math.max(0,t-3)/(p.meet-3);
        if (t < 6) dot(p.x-p.dx*drift+p.ex*fall,p.y-p.dy*drift+p.ey*fall,p.q,1.6);
      }
    }
    if (t >= 6) for (const b of group) dot(b.x,b.y,b.q,2*Math.sqrt(b.m));
    ctx.font = '14px system-ui'; ctx.textAlign = 'center';
    ctx.fillStyle = '#85e4d4'; ctx.fillText('+  ' + plus,55,25);
    ctx.fillStyle = '#bdacff'; ctx.fillText('−  ' + minus,145,25);
    ctx.fillStyle = '#f6bf94'; ctx.fillText((vi ? 'Thành ánh sáng: ' : 'To light: ') + light,271,25);
    if (!plus && !minus) ctx.fillText(light ? (vi ? 'Chỉ còn ánh sáng' : 'Only light remains') : '0 → +1 − 1',180,140);
    ctx.fillStyle = '#cbd1e4'; ctx.fillText(m.split + ':' + (100-m.split) + '      Σ = ' + (plus-minus),180,261);
    if (t < 3) return vi ? `Đã sinh ${plus+minus} hạt. Số hạt cộng trừ đi số hạt trừ bằng ${plus-minus}.` : `${plus+minus} particles born. Pluses minus minuses: ${plus-minus}.`;
    if (t < 6) return vi ? `${light/2} cặp đã triệt tiêu. Chênh lệch vẫn là ${plus-minus}.` : `${light/2} pairs have annihilated. The difference stays at ${plus-minus}.`;
    if (!group.length) return vi ? 'Không còn hạt nào để gom lại.' : 'No particles remain for gravity to gather.';
    return vi ? `Còn ${plus+minus} hạt. ` + (m.gravity ? `Kể cả hạt đứng riêng, có ${group.length} cụm.` : 'Không có lực hút nên chúng đứng riêng.')
      : `${plus+minus} particles remain. ` + (m.gravity ? `Counting singles, there are ${group.length} groups.` : 'Without gravity they stay separate.');
  },
  check() {
    const p = { seed: 7, mode: 'pair', split: 50, gravity: true };
    if (this.model(p).frames[0].length) throw Error('Balanced pairs must cancel');
    const m = this.model({ ...p, split: 55 }), net = m.particles.reduce((n,b) => n+b.q,0);
    if (net <= 0 || m.frames.some(frame => frame.reduce((n,b) => n+b.m,0) !== net) || m.frames[180].length >= net) throw Error('Clumping must conserve surplus');
  },
};
