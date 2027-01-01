export default {
  title: { en: 'Make pairs or toss a coin?', vi: 'Sinh theo cặp hay tung đồng xu?' },
  intro: {
    en: 'Try pairs at 50%, then toss a coin for each particle at the same setting. Change the draw to try again, or try 51:49. Watch opposite signs turn to light. What can gravity gather?',
    vi: 'Chọn sinh theo cặp ở mức 50%, rồi giữ nguyên mức ấy và thử tung đồng xu cho từng hạt. Đổi lượt để thử lại hoặc chọn 51:49. Khi các hạt trái dấu biến thành ánh sáng, lực hút còn gom được gì?',
  },
  real: {
    en: ['A particle and its antiparticle can annihilate into light. Removing one of each leaves their difference unchanged. The light tally counts particles that have annihilated, not photons.'],
    vi: ['Một hạt và phản hạt của nó có thể hủy cặp thành ánh sáng. Bớt mỗi bên một hạt thì chênh lệch vẫn như cũ. Bộ đếm cạnh biểu tượng ánh sáng đếm các hạt đã hủy cặp, không đếm hạt ánh sáng (photon).'],
  },
  toy: {
    en: ['Even 51:49 exaggerates the relative imbalance in the early universe by over a million times. Away from 50% we flip a sign in some pairs, or weight the coin. We steer opposites together and give survivors a simple attraction. Zero is a sum here, not an absence of laws.'],
    vi: ['Ngay cả 51:49 cũng phóng đại tỉ lệ chênh lệch trong vũ trụ thuở đầu hơn một triệu lần. Khi chọn mức khác 50%, ta đổi dấu một hạt trong một số cặp hoặc dùng đồng xu lệch. Ta cho các hạt trái dấu tìm đến nhau rồi cho các hạt còn lại hút nhau theo luật đơn giản. Số không ở đây là tổng, vẫn có sẵn luật chơi.'],
  },
  controls: [
    { id: 'split', type: 'range', min: 45, max: 55, step: 1, value: 51, label: { en: 'Expected plus share (%)', vi: 'Tỉ lệ hạt cộng dự kiến (%)' } },
    { id: 'mode', type: 'select', value: 'pair', label: { en: 'Birth rule', vi: 'Cách sinh hạt' }, options: [
      { value: 'pair', en: 'Pairs', vi: 'Theo cặp' }, { value: 'coin', en: 'Coin toss', vi: 'Tung đồng xu' },
    ] },
    { id: 'seed', type: 'range', min: 1, max: 99, step: 1, value: 7, label: { en: 'Random draw', vi: 'Lượt thử' } },
    { id: 'gravity', type: 'checkbox', value: true, label: { en: 'Gravity', vi: 'Lực hút' } },
  ],
  seconds: 13,
  loop: true,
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
  draw(ctx, m, time, lang) {
    const vi = lang === 'vi', mint = '#85e4d4', violet = '#c0acff', gold = '#ffd181', ink = '#e2e9f3';
    const t = Math.min(12, time);
    const group = m.frames[Math.floor(Math.max(0, t - 6) / 6 * (m.frames.length - 1))];
    let plus = 0, minus = 0, pairs = 0;
    const label = (s, x, y, color, size, align = 'left') => {
      ctx.font = size + 'px system-ui';
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(s, x, y);
    };
    const disk = (x, y, r, color) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    };
    const line = (x, y, a, b, color, width) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(a, b);
      ctx.stroke();
    };
    const orb = (x, y, r, q) => {
      const color = q > 0 ? mint : violet;
      disk(x, y, r * 1.4, color + '22');
      disk(x, y, r, color);
      disk(x - r / 4, y - r / 4, r / 2, '#ffffff42');
      if (r >= 6) {
        line(x - r / 2, y, x + r / 2, y, '#162039', 2);
        if (q > 0) line(x, y - r / 2, x, y + r / 2, '#162039', 2);
      }
    };
    const wave = (x, y, length, height) => {
      ctx.beginPath();
      for (let k = 0; k <= length; k++) {
        const h = y + height * Math.sin(4 * Math.PI * k / length - t * 4);
        if (!k) ctx.moveTo(x, h);
        else ctx.lineTo(x + k, h);
      }
      ctx.strokeStyle = gold;
      ctx.lineWidth = 2;
      ctx.stroke();
    };
    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    const sky = ctx.createRadialGradient(166, 119, 5, 166, 119, 194);
    sky.addColorStop(0, '#1b3045');
    sky.addColorStop(1, '#0d192c');
    ctx.fillStyle = sky;
    ctx.fillRect(8, 50, 344, 154);
    const X = x => 28 + 304 * this.wrap(x), Y = y => 70 + 114 * this.wrap(y);
    for (const p of m.particles) {
      if (t < p.born) continue;
      if (p.meet < 6 && t >= p.meet) {
        if (p.q < 0) continue;
        pairs++;
        const age = t - p.meet;
        if (age < 0.4) {
          const x = X(p.x + p.ex), y = Y(p.y + p.ey);
          const span = 2 + 20 * age;
          ctx.globalAlpha = 1 - age / 0.4;
          line(x - span, y - span / 2, x + span, y + span / 2, gold, 1.5);
          disk(x, y, 2, '#fff5d7');
          ctx.globalAlpha = 1;
        }
      } else {
        if (p.q > 0) plus++;
        else minus++;
        if (t >= 6) continue;
        const drift = Math.max(0, 1 - (t - p.born) / 0.5);
        const fall = Math.max(0, t - 3) / (p.meet - 3);
        const x = X(p.x - p.dx * drift + p.ex * fall), y = Y(p.y - p.dy * drift + p.ey * fall);
        const color = p.q > 0 ? mint : violet;
        if (drift > 0) line(x, y, x - 90 * p.dx * drift, y - 35 * p.dy * drift, color + '70', 1);
        if (p.q > 0) disk(x, y, 1.8, mint);
        else {
          ctx.fillStyle = violet;
          ctx.fillRect(x - 1.6, y - 1.6, 3.2, 3.2);
        }
      }
    }
    if (t >= 6) {
      for (const b of group) {
        const x = X(b.x), y = Y(b.y), r = Math.min(12, 3 * Math.sqrt(b.m));
        if (b.m > 1) {
          const color = b.q > 0 ? mint : violet;
          disk(x, y, r * 1.65, color + '14');
          for (let k = 0; k < 36; k++) {
            const angle = k * Math.PI / 18 + t;
            const radius = r * (1.25 + 0.28 * Math.sin(2 * angle - t));
            disk(x + radius * Math.cos(angle), y + radius * Math.sin(angle), 0.85, color);
          }
        }
        orb(x, y, r, b.q);
      }
    }
    if (!plus && !minus && !pairs) {
      orb(65, 107, 14, 1);
      orb(180, 107, 14, -1);
      wave(268, 107, 54, 8);
      label(vi ? 'Hạt cộng' : 'Plus', 65, 151, mint, 15, 'center');
      label(vi ? 'Hạt trừ' : 'Minus', 180, 151, violet, 15, 'center');
      label(vi ? 'Ánh sáng' : 'Light', 295, 151, gold, 15, 'center');
    } else if (t >= 6 && !group.length) {
      wave(37, 92, 115, 12);
      wave(208, 162, 115, 12);
      label(vi ? 'Chỉ còn ánh sáng' : 'Only light remains', 180, 133, gold, 17, 'center');
    }
    orb(28, 25, 10, 1);
    label(String(plus), 47, 31, mint, 17);
    orb(104, 25, 10, -1);
    label(String(minus), 123, 31, violet, 17);
    wave(173, 25, 20, 5);
    label(vi ? `${2 * pairs} hạt hủy cặp` : `${2 * pairs} annihilated`, 344, 30, gold, 14, 'right');
    const stage = t < 3 ? (vi ? 'Sinh hạt' : 'Making particles')
      : t < 6 ? (vi ? 'Hủy cặp' : 'Pairs turn to light')
        : (vi ? 'Hạt còn lại' : 'Survivors');
    label(stage, 16, 230, ink, 15);
    label(vi ? 'Chênh lệch' : 'Difference', 344, 230, ink, 15, 'right');
    const net = plus - minus;
    label((net < 0 ? '−' : '') + Math.abs(net), 344, 261, net < 0 ? violet : mint, 23, 'right');
    const share = m.split + ':' + (100 - m.split);
    const detail = t < 3 ? (vi ? 'Tỉ lệ dự kiến ' : 'Expected split ') + share
      : t < 6 ? (vi ? pairs + ' cặp thành ánh sáng' : pairs + ' pairs gone')
        : !m.gravity ? (vi ? 'Không có lực hút' : 'Gravity off')
          : (vi ? group.length + ' cụm, kể cả hạt lẻ' : group.length + ' groups, counting singles');
    label(detail, 16, 258, t < 6 ? gold : ink, 14);
    if (t < 3) return vi ? `Đã sinh ${plus + minus} hạt. Số hạt cộng trừ đi số hạt trừ bằng ${net}.` : `${plus + minus} particles born. Pluses minus minuses: ${net}.`;
    if (t < 6) return vi ? `${pairs} cặp đã biến thành ánh sáng. Chênh lệch vẫn là ${net}.` : `${pairs} pairs have turned to light. The difference stays at ${net}.`;
    if (!group.length) return vi ? 'Không còn hạt nào để gom lại.' : 'No particles remain for gravity to gather.';
    return vi ? `Còn ${plus + minus} hạt. ${detail}.` : `${plus + minus} particles remain. ${detail}.`;
  },
  check() {
    const p = { seed: 7, mode: 'pair', split: 50, gravity: true };
    if (this.model(p).frames[0].length) throw Error('Balanced pairs must cancel');
    const m = this.model({ ...p, split: 55 }), net = m.particles.reduce((n,b) => n+b.q,0);
    if (net <= 0 || m.frames.some(frame => frame.reduce((n,b) => n+b.m,0) !== net) || m.frames[180].length >= net) throw Error('Clumping must conserve surplus');
  },
};
