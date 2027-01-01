export default {
  title: { en: 'Does the light bundle widen?', vi: 'Chùm sáng có loe rộng không?' },
  intro: {
    en: 'Look at one patch of each closed surface. One bundle of light starts outwards and one starts inwards. Follow the bright strokes: their length shows how wide each bundle is.',
    vi: 'Hãy nhìn một mảnh nhỏ trên mỗi mặt kín. Từ đó một chùm sáng đi ra ngoài và một chùm đi vào trong. Độ dài của vạch sáng cho biết mỗi chùm rộng đến đâu.',
  },
  real: {
    en: ['In the ordinary example the outward bundle’s cross-sectional area grows. On a trapped surface the areas of both bundles begin to shrink at every patch, even for the bundle that starts outwards.'],
    vi: ['Trong ví dụ với mặt thông thường, tiết diện của chùm đi ra ngoài tăng. Trên mặt bị bẫy, ở mọi mảnh, tiết diện của cả hai chùm đều bắt đầu giảm, kể cả chùm ban đầu đi ra ngoài.'],
  },
  toy: {
    en: ['We draw one patch per surface and treat the bundle’s cross section as round, so a shorter stroke means a smaller area. The sizes, outline and timing are illustrative. The diagram does not show exact light paths or prove where light ends up.'],
    vi: ['Hình chỉ vẽ một mảnh trên mỗi mặt và coi mặt cắt mỗi chùm là hình tròn, nên vạch ngắn hơn nghĩa là tiết diện nhỏ hơn. Kích thước, đường viền và nhịp chuyển động chỉ để minh họa. Hình không vẽ chính xác đường đi của tia sáng hay chứng minh cuối cùng ánh sáng đi về đâu.'],
  },
  controls: [
    { id: 'beams', type: 'select', value: 'both', label: { en: 'Follow', vi: 'Theo dõi' }, options: [
      { value: 'both', en: 'both bundles', vi: 'cả hai chùm sáng' },
      { value: 'out', en: 'the outward bundle', vi: 'chùm đi ra ngoài' },
      { value: 'in', en: 'the inward bundle', vi: 'chùm đi vào trong' },
    ] },
  ],
  seconds: 5,
  loop: true,
  init({ beams }) { return beams; },
  halfWidth(surface, direction, progress) {
    const change = surface === 'ordinary' && direction === 'out' ? 16 : -12;
    return 18 + change * progress;
  },
  draw(ctx, beams, t, lang) {
    const vi = lang === 'vi';
    const gold = '#f6cd91', mint = '#85e4d4', ink = '#d7e1ef';
    const progress = Math.min(1, t / (this.seconds * 0.76));
    const edge = 132;

    const label = (value, x, y, size, color = ink) => {
      ctx.font = `${size}px system-ui`;
      ctx.textAlign = 'center';
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const line = (x1, y1, x2, y2, color, width = 1) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    };
    const background = ctx.createLinearGradient(0, 0, 0, 280);
    background.addColorStop(0, '#19263d');
    background.addColorStop(1, '#0b131e');
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, 360, 280);

    for (const [index, surface] of ['ordinary', 'trapped'].entries()) {
      const x = 94 + index * 172;
      const title = surface === 'ordinary'
        ? (vi ? 'Mặt thông thường' : 'Ordinary surface')
        : (vi ? 'Mặt bị bẫy' : 'Trapped surface');
      ctx.fillStyle = '#101c2d';
      ctx.fillRect(x - 79, 16, 158, 202);
      label(title, x, 40, 16);
      const body = ctx.createLinearGradient(x - 34, 138, x + 35, 202);
      body.addColorStop(0, '#435974');
      body.addColorStop(1, '#1b293f');
      ctx.beginPath();
      ctx.arc(x, 167, 35, 0, 2 * Math.PI);
      ctx.fillStyle = body;
      ctx.fill();
      ctx.strokeStyle = '#637995';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(x, 167, 35, 12, 0, 0, 2 * Math.PI);
      ctx.strokeStyle = '#637995';
      ctx.lineWidth = 1;
      ctx.stroke();

      for (const [direction, tip, color, shade] of [
        ['out', 65, gold, '#4a392f'],
        ['in', 194, mint, '#284c52'],
      ]) {
        if (beams !== 'both' && beams !== direction) continue;
        const startWidth = this.halfWidth(surface, direction, 0);
        const endWidth = this.halfWidth(surface, direction, 1);
        ctx.fillStyle = shade;
        ctx.beginPath();
        ctx.moveTo(x - startWidth, edge);
        ctx.lineTo(x - endWidth, tip);
        ctx.lineTo(x + endWidth, tip);
        ctx.lineTo(x + startWidth, edge);
        ctx.closePath();
        ctx.fill();
        const arrow = Math.sign(tip - edge) * 5;
        line(x, edge, x, tip, '#8796ac');
        line(x - 4, tip - arrow, x, tip, '#8796ac');
        line(x + 4, tip - arrow, x, tip, '#8796ac');
        const now = edge + progress * (tip - edge);
        const half = this.halfWidth(surface, direction, progress);
        if (Math.abs(now - edge) >= 3) line(x - half, now, x + half, now, color, 4);
      }
      line(x - 20, edge, x + 20, edge, ink);
    }

    line(35, 238, 59, 238, gold, 3);
    label(vi ? 'Ra ngoài' : 'Outward', 104, 243, 14, gold);
    line(201, 238, 225, 238, mint, 3);
    label(vi ? 'Vào trong' : 'Inward', 271, 243, 14, mint);
    label(vi ? 'Vạch trắng: nơi hai chùm bắt đầu' : 'White line: where the bundles start', 180, 266, 14);
    return vi
      ? 'Ở mặt thông thường trong hình, chùm ra ngoài loe rộng và chùm vào trong hẹp lại. Ở mặt bị bẫy, cả hai chùm đều hẹp lại.'
      : 'In this ordinary example, the outward bundle widens and the inward one narrows. At the trapped surface both bundles narrow.';
  },
  check() {
    const widens = (surface, direction) => this.halfWidth(surface, direction, 1) > this.halfWidth(surface, direction, 0);
    const narrows = (surface, direction) => {
      const end = this.halfWidth(surface, direction, 1);
      return end > 0 && end < this.halfWidth(surface, direction, 0);
    };
    if (!widens('ordinary', 'out') || !narrows('ordinary', 'in')) throw Error('Ordinary outward and inward bundles must change in opposite ways');
    if (!narrows('trapped', 'out') || !narrows('trapped', 'in')) throw Error('Both trapped bundles must begin to narrow');
  },
};
