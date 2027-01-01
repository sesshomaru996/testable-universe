export default {
  title: { en: 'Two curves, one fixed gap after squaring', vi: 'Hai đường cong, một độ chênh sau khi bình phương' },
  intro: {
    en: 'Pick a crest spacing. The gold line marks that wavelength. If the line crosses both curves, read the two rates and compare their squares. Try the longest wavelength to see what happens beyond the end of the mint curve.',
    vi: 'Hãy chọn khoảng cách giữa các đỉnh sóng. Vạch vàng đánh dấu bước sóng đó. Nếu vạch cắt cả hai đường cong, hãy đọc hai tần số rồi so sánh bình phương của chúng. Thử bước sóng dài nhất để xem điều gì xảy ra ở phía bên kia điểm cuối của đường xanh ngọc.',
  },
  real: {
    en: ['In the flat model, holding the rate of oscillation along the second time fixed makes the same subtraction from the ordinary squared frequency at every wavelength. The mint curve reaches zero frequency at its endpoint. At longer wavelengths there is no real frequency for this mode.'],
    vi: ['Trong mô hình phẳng, nếu giữ nguyên nhịp dao động theo chiều thời gian thứ hai thì ở bước sóng nào ta cũng trừ cùng một lượng khỏi bình phương tần số thường. Đường xanh ngọc dừng ở tần số bằng không. Với bước sóng dài hơn, mode này không có tần số thực.'],
  },
  toy: {
    en: ['The gap of 45 and the signal rates are the made-up example in the article. The shaded region marks where the toy equation gives negative squared frequency, not a measurement of where any real signal stops.'],
    vi: ['Độ chênh 45 và các tần số là số ví dụ trong bài. Vùng tô đậm đánh dấu chỗ phương trình minh họa cho bình phương tần số âm, không phải chỗ ta đo được tín hiệu thật dừng lại.'],
  },
  controls: [
    { id: 'spacing', type: 'select', value: 'shorter', label: { en: 'Wavelength', vi: 'Bước sóng' }, options: [
      { value: 'shorter', en: 'Shorter', vi: 'Ngắn hơn' },
      { value: 'longer', en: 'Longer', vi: 'Dài hơn' },
      { value: 'longest', en: 'Longest', vi: 'Dài nhất' },
    ] },
  ],
  seconds: 3,
  loop: true,
  model({ spacing }) {
    const gap = 45;
    const shortRate = 9;
    const ordinaryAt = wavelength => shortRate / wavelength;
    const selectedSquareAt = wavelength => ordinaryAt(wavelength) ** 2 - gap;
    const count = { shorter: shortRate, longer: 7, longest: 5 }[spacing];
    const wavelength = shortRate / count;
    const ordinary = ordinaryAt(wavelength);
    const selectedSquare = selectedSquareAt(wavelength);
    const selected = selectedSquare < 0 ? null : Math.sqrt(selectedSquare);
    return { gap, ordinaryAt, selectedSquareAt, wavelength, ordinary, selectedSquare, selected, limit: shortRate / Math.sqrt(gap) };
  },
  init(params) { return this.model(params); },
  draw(ctx, m, t, lang) {
    const vi = lang === 'vi';
    const ink = '#cbd1e4', violet = '#bdacff', mint = '#85e4d4', gold = '#f6bf94';
    const left = 42, right = 338, top = 40, bottom = 166;
    const min = 0.9, max = 1.9;
    const x = wavelength => left + (right - left) * (wavelength - min) / (max - min);
    const y = rate => bottom - (bottom - top) * rate / 10;
    const label = (value, px, py, color = ink, align = 'left') => {
      ctx.font = '14px system-ui';
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(value, px, py);
    };
    const number = n => String(Number(n.toFixed(2))).replace('-', '−').replace('.', vi ? ',' : '.');
    const curve = (rateAt, end, color) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(left, y(rateAt(min)));
      for (let i = 1; i <= 96; i++) {
        const wavelength = min + (end - min) * i / 96;
        ctx.lineTo(x(wavelength), y(rateAt(wavelength)));
      }
      ctx.stroke();
    };
    const sample = (rate, color) => {
      const cx = x(m.wavelength), cy = y(rate);
      const pulse = (1 - Math.cos(2 * Math.PI * t / this.seconds)) / 2;
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.15 + 0.15 * pulse;
      ctx.beginPath();
      ctx.arc(cx, cy, 7 + 2 * pulse, 0, 2 * Math.PI);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, 2 * Math.PI);
      ctx.fill();
    };

    ctx.fillStyle = '#0b131e';
    ctx.fillRect(0, 0, 360, 280);
    label(vi ? 'Tần số (đơn vị quy ước)' : 'Frequency (scaled units)', 20, 24);
    ctx.fillStyle = '#152335';
    ctx.fillRect(left, top, right - left, bottom - top);
    ctx.fillStyle = '#202b3a';
    ctx.fillRect(x(m.limit), top, right - x(m.limit), bottom - top);
    for (const rate of [0, 5, 10]) {
      ctx.fillStyle = '#465473';
      ctx.fillRect(left, y(rate), right - left, 1);
      label(String(rate), left - 8, y(rate) + 5, ink, 'right');
    }
    ctx.fillStyle = '#b19885';
    ctx.fillRect(x(m.wavelength), top, 1, bottom - top);
    curve(m.ordinaryAt, max, violet);
    curve(wavelength => Math.sqrt(Math.max(0, m.selectedSquareAt(wavelength))), m.limit, mint);
    sample(m.ordinary, violet);
    if (m.selected !== null) sample(m.selected, mint);
    label(vi ? 'Bước sóng →' : 'Wavelength →', right, 188, ink, 'right');

    ctx.fillStyle = '#152335';
    ctx.fillRect(20, 200, 320, 51);
    const ordinaryPair = vi ? `${number(m.ordinary)} · bình phương ${number(m.ordinary ** 2)}`
      : `${number(m.ordinary)} · square ${number(m.ordinary ** 2)}`;
    const selectedPair = m.selected === null ? (vi ? 'Không lặp đều' : 'No repeating wave')
      : vi ? `${number(m.selected)} · bình phương ${number(m.selectedSquare)}`
        : `${number(m.selected)} · square ${number(m.selectedSquare)}`;
    label(vi ? 'Sóng thường' : 'Ordinary wave', 28, 219, violet);
    label(ordinaryPair, 332, 219, violet, 'right');
    label(vi ? 'Sóng giả định' : 'Proposed wave', 28, 241, mint);
    label(selectedPair, 332, 241, mint, 'right');
    const note = m.selected === null
      ? (vi ? `Trừ ${m.gap} thì còn ${number(m.selectedSquare)}` : `Subtract ${m.gap} to get ${number(m.selectedSquare)}`)
      : (vi ? `Hai bình phương chênh ${m.gap}` : `The squares differ by ${m.gap}`);
    label(note, 180, 271, gold, 'center');

    return vi ? `Sóng thường: ${ordinaryPair}. Sóng giả định: ${selectedPair}. ${note}.`
      : `Ordinary wave: ${ordinaryPair}. Proposed wave: ${selectedPair}. ${note}.`;
  },
  check() {
    const close = (a, b) => Math.abs(a - b) < 1e-9;
    const shorter = this.model({ spacing: 'shorter' });
    const longer = this.model({ spacing: 'longer' });
    const longest = this.model({ spacing: 'longest' });
    if (!close(shorter.ordinary, 9) || !close(shorter.selected, 6) || !close(longer.ordinary, 7) || !close(longer.selected, 2)) {
      throw Error('Both spacings must match the article’s example');
    }
    const offset = m => m.ordinary ** 2 - m.selected ** 2;
    if (!close(offset(shorter), 45) || !close(offset(longer), 45) || close(shorter.ordinary - shorter.selected, longer.ordinary - longer.selected)) {
      throw Error('The same gap applies only after squaring the rates');
    }
    if (longest.selected !== null || !close(longest.selectedSquare, -20) || !close(longest.selectedSquareAt(longest.limit), 0)) {
      throw Error('The proposed branch must end at zero squared frequency');
    }
  },
};
