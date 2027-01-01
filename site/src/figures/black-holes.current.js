export default {
  title: { en: 'Which way does the boat go?', vi: 'Thuyền đi về phía nào?' },
  intro: {
    en: 'All three boats paddle to the right at the same pace through the water. The water runs left as seen from the bank. Compare each boat with its striped post, then drift with the water in each scene.',
    vi: 'Cả ba thuyền cùng chèo sang phải, nhanh như nhau so với nước. Đứng trên bờ, bạn thấy nước chảy sang trái. Hãy so vị trí mỗi thuyền với chiếc cọc có vạch trên bờ, rồi thử trôi theo dòng nước ở từng cảnh.',
  },
  real: {
    en: ['A boat can make headway through the water yet move downstream relative to the bank. For light inside the simple black hole, even the outward beam crosses smaller spheres.'],
    vi: ['Thuyền có thể tiến lên so với nước mà vẫn bị đẩy lùi so với bờ. Bên trong lỗ đen đơn giản đang xét, ngay cả tia sáng hướng ra ngoài cũng đi qua các mặt cầu nhỏ dần.'],
  },
  toy: {
    en: ['These are three rivers with made-up currents. They illustrate direction, not how to calculate the speed of light. There is no river carrying light through space.'],
    vi: ['Ta tự chọn tốc độ dòng chảy để minh họa hướng đi ở ba khúc sông, không dùng để tính tốc độ ánh sáng. Không có dòng nước nào mang ánh sáng đi trong không gian.'],
  },
  controls: [
    { id: 'view', type: 'select', value: 'bank', label: { en: 'Watch from', vi: 'Góc nhìn' }, options: [
      { value: 'bank', en: 'the bank', vi: 'đứng trên bờ' },
      { value: 'water', en: 'a drifting leaf', vi: 'trôi theo lá trên sông' },
    ] },
  ],
  seconds: 7,
  loop: true,
  model({ view }) {
    return [0.4, 1, 1.6].map(current => {
      const bank = view === 'water' ? current : 0;
      const water = bank - current;
      return { bank, water, boat: 1 + water };
    });
  },
  init(params) { return this.model(params); },
  draw(ctx, rows, t, lang) {
    const vi = lang === 'vi', drift = rows[0].bank !== 0;
    const phase = Math.min(1, t / (this.seconds * 0.8));
    const distance = 88 * phase, mint = '#85e4d4', gold = '#ffcb7d';
    const text = (s, x, y, color, align = 'left') => {
      ctx.textAlign = align;
      ctx.font = '14px system-ui';
      ctx.fillStyle = color;
      ctx.fillText(s, x, y);
    };
    const rect = (x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };
    const oval = (x, y, w, h, a, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(x, y, w, h, a, 0, Math.PI * 2);
      ctx.fill();
    };
    const names = vi ? ['Nước chảy chậm', 'Nước nhanh bằng thuyền', 'Nước nhanh hơn thuyền']
      : ['Gentle current', 'Current matches paddling', 'Faster current'];
    rect(0, 0, 360, 280, '#0b131e');
    text(drift ? (vi ? 'Nước đứng yên' : 'Water at rest') : (vi ? '← Nước chảy' : '← Current'), 14, 21, mint);
    text(vi ? 'Hướng chèo →' : 'Paddling →', 346, 21, gold, 'right');

    rows.forEach(({ bank, water, boat }, i) => {
      const y = 73 + i * 81, post = 180 + distance * bank, x = 180 + distance * boat;
      text(names[i], 14, y - 28, '#e2e8f6');
      rect(12, y - 19, 336, 46, '#113248');
      rect(12, y - 20, 336, 5, '#647767');
      rect(12, y + 26, 336, 3, '#415755');
      for (let n = 0; n < 9; n++) {
        const u = 20 + (36 * n + distance * bank) % 318;
        rect(u, y - 20, 7, 3, '#acc391');
      }
      for (let n = 0; n < 22; n++) {
        const u = 19 + (312 + 47 * n + distance * water) % 312;
        const v = y - 10 + (n * 19) % 34;
        rect(u, v, 5 + n % 9, 1, '#37758a');
      }
      for (const start of [48, 144, 253]) {
        const u = 22 + (318 + start + distance * water) % 318;
        oval(u, y + 21, 6, 2.5, -0.3, mint);
        oval(u - 4, y + 19, 4, 2, 0.6, '#57af9c');
      }
      // A fixed post and its sight line stay on the bank in either view.
      rect(post - 5, y - 22, 10, 12, '#f6ede2');
      rect(post - 5, y - 18, 10, 4, '#df7051');
      for (let k = -7; k < 27; k += 6) rect(post - 1, y + k, 2, 3, '#d4dcea');

      const cy = y + 6;
      oval(x, cy + 2, 27, 9, 0, '#081e31');
      oval(x, cy, 26, 8, 0, '#e48252');
      oval(x, cy, 23, 6, 0, gold);
      oval(x - 3, cy, 10, 5, 0, '#352e43');
      oval(x - 4, cy, 5, 5, 0, '#faebe0');
      oval(x - 3, cy, 3, 3, 0, '#56638f');
      const stroke = 0.65 * Math.sin(phase * 10 * Math.PI);
      const dx = 12 * Math.sin(stroke), dy = 12 * Math.cos(stroke);
      ctx.strokeStyle = '#f6ede2';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 4 - dx, cy - dy);
      ctx.lineTo(x + 4 + dx, cy + dy);
      ctx.stroke();
      for (const side of [-1, 1]) oval(x + 4 + side * dx, cy + side * dy, 2, 4, -stroke, '#ffc6a1');
    });
    return drift
      ? (vi ? 'Trôi cùng chiếc lá, bạn thấy cả ba thuyền tiến nhanh như nhau. Các cọc trên bờ dịch sang phải với tốc độ khác nhau.'
        : 'Drift with the leaves and the boats advance at the same speed. The posts on the banks move right at different speeds.')
      : (vi ? 'So với cọc, thuyền trên tiến lên, thuyền giữa đứng yên, thuyền dưới trôi lùi dù vẫn chèo tới.'
        : 'Relative to their posts, the top boat advances, the middle boat stays put and the bottom boat slips back while still paddling forward.');
  },
  check() {
    const bank = this.model({ view: 'bank' }), water = this.model({ view: 'water' });
    if (!(bank[0].boat > 0 && bank[1].boat === 0 && bank[2].boat < 0)) throw Error('Boat directions');
    for (const [i, row] of water.entries()) {
      if (row.water !== 0 || row.boat !== 1 || row.boat - row.bank !== bank[i].boat) throw Error('Relative speeds');
    }
  },
};
