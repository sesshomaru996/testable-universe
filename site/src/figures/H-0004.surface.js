export default {
  title: { en: 'Two ways to move on a ball', vi: 'Hai cách di chuyển trên mặt bóng' },
  intro: {
    en: 'Follow the dot as it moves back and forth around the ball, then switch to moving north and south. In both cases imagine you can slide a finger but cannot lift it.',
    vi: 'Theo dõi chấm sáng đi qua đi lại theo một vòng quanh quả bóng, rồi đổi sang hướng bắc–nam. Trong cả hai trường hợp, hãy tưởng tượng bạn rê ngón tay mà không được nhấc lên.',
  },
  real: {
    en: ['You can change how far around the ball you are and how far north or south you are without changing your distance from the centre.'],
    vi: ['Bạn có thể đổi vị trí theo hướng vòng quanh bóng hoặc theo hướng bắc–nam mà vẫn giữ nguyên khoảng cách đến tâm bóng.'],
  },
  toy: {
    en: ['The drawing uses a familiar ball and chosen paths. It doesn’t show a fourth spatial direction or the birth of a universe.'],
    vi: ['Hình dùng một quả bóng quen thuộc và các đường có sẵn. Hình không mô tả chiều không gian thứ tư hay sự ra đời của vũ trụ.'],
  },
  controls: [
    { id: 'direction', type: 'select', value: 'around', label: { en: 'Move', vi: 'Di chuyển' }, options: [
      { value: 'around', en: 'around the ball', vi: 'vòng quanh bóng' },
      { value: 'pole', en: 'north and south', vi: 'theo hướng bắc–nam' },
    ] },
  ],
  seconds: 6,
  loop: true,
  init({ direction }) { return { around: direction === 'around' }; },
  position({ around }, phase) {
    const slide = Math.sin(phase * 2 * Math.PI);
    return around ? { latitude: 0.3, longitude: slide } : { latitude: slide, longitude: 0.55 };
  },
  point(latitude, longitude) {
    return [
      Math.cos(latitude) * Math.sin(longitude),
      Math.sin(latitude),
      Math.cos(latitude) * Math.cos(longitude),
    ];
  },
  draw(ctx, state, t, lang) {
    const vi = lang === 'vi';
    const mint = '#85e4d4', gold = '#ffd29b', ink = '#e2e8f5';
    const cx = 180, cy = 125, radius = 82, tilt = 0.28;
    const project = (latitude, longitude) => {
      const [x, up, front] = this.point(latitude, longitude);
      return {
        x: cx + radius * x,
        y: cy - radius * (up * Math.cos(tilt) - front * Math.sin(tilt)),
        visible: up * Math.sin(tilt) + front * Math.cos(tilt) >= 0,
      };
    };
    const label = (value, y, color, size) => {
      ctx.font = size + 'px system-ui';
      ctx.textAlign = 'center';
      ctx.fillStyle = color;
      ctx.fillText(value, cx, y);
    };
    const dot = (x, y, r, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };
    const trace = (coords, color, width) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      let wasVisible = false;
      for (let step = 0; step <= 72; step++) {
        const p = project(...coords(step / 72));
        if (p.visible) {
          if (wasVisible) ctx.lineTo(p.x, p.y);
          else ctx.moveTo(p.x, p.y);
        }
        wasVisible = p.visible;
      }
      ctx.stroke();
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    const shade = ctx.createRadialGradient(151, 91, 7, cx, cy, radius);
    shade.addColorStop(0, '#375575');
    shade.addColorStop(1, '#17263b');
    dot(cx, cy, radius + 1, '#627b97');
    dot(cx, cy, radius, shade);

    for (const latitude of [-1, -0.5, 0, 0.5, 1]) {
      trace(f => [latitude, (f * 2 - 1) * Math.PI], '#526e8b', 1);
    }
    for (let k = 0; k < 8; k++) {
      trace(f => [(f - 0.5) * Math.PI, k * Math.PI / 4], '#526e8b', 1);
    }
    const here = this.position(state, t / this.seconds);
    const around = vi ? 'Vòng quanh bóng' : 'Around the ball';
    const pole = vi ? 'Theo hướng bắc–nam' : 'North and south';
    trace(f => [here.latitude, 2 * f - 1], mint, state.around ? 3 : 1.5);
    trace(f => [2 * f - 1, here.longitude], gold, state.around ? 1.5 : 3);
    const p = project(here.latitude, here.longitude);
    dot(p.x, p.y, 9, '#e9f4ff45');
    dot(p.x, p.y, 4.5, '#f5f8ff');
    label(vi ? 'Mặt bóng' : 'Surface of the ball', 26, ink, 16);
    label(state.around ? around : pole, 234, state.around ? mint : gold, 16);
    label(vi ? 'Khoảng cách đến tâm không đổi' : 'Distance to the centre stays fixed', 258, ink, 14);
    return vi
      ? (state.around ? 'Chấm sáng đi qua đi lại theo một vòng quanh bóng, không nhích về phía cực nào.' : 'Chấm sáng đi về phía bắc rồi về phía nam trên cùng một đường.') + ' Chấm vẫn nằm trên mặt bóng.'
      : (state.around ? 'The dot moves back and forth around the ball without moving towards a pole.' : 'The dot moves north and south along the same path.') + ' It stays on the surface.';
  },
  check() {
    for (const direction of ['around', 'pole']) {
      const state = this.init({ direction });
      const start = this.position(state, 0);
      const move = this.position(state, 0.25);
      if (state.around ? move.latitude !== start.latitude || move.longitude === start.longitude
        : move.longitude !== start.longitude || move.latitude === start.latitude) {
        throw Error('The path must change only the selected direction');
      }
      for (const phase of [0, 0.125, 0.25, 0.5, 0.75]) {
        const { latitude, longitude } = this.position(state, phase);
        if (Math.abs(Math.hypot(...this.point(latitude, longitude)) - 1) > 1e-10) {
          throw Error('The marker must stay on the sphere');
        }
      }
    }
  },
};
