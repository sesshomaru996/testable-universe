// Space takes the change per doubling as a percentage, not a fraction.
function expansion(Space, x) {
  return new Space({ level: 1, surplus: 1, change: 100 * x });
}

function initExpansion(loadSpace) {
  const get = id => document.getElementById(id);
  const slider = get('x'), reveal = get('reveal'), stop = get('stop');
  const format = n => n.toLocaleString(document.documentElement.lang, { maximumFractionDigits: 1 });
  let frame;

  function halt() {
    cancelAnimationFrame(frame);
    stop.disabled = true;
  }
  stop.onclick = halt;
  slider.oninput = () => {
    halt();
    const exploring = slider.valueAsNumber !== Number(slider.defaultValue);
    get('claim').hidden = exploring;
    get('explore').hidden = get('notice').hidden = !exploring;
    get('comparison').hidden = true;
    get('value').value = slider.value;
    get('turn').textContent = get('end').textContent = '—';
    get('prompt').style.display = '';
    reveal.setAttribute('width', 0);
    get('axes').replaceChildren();
  };
  get('reset').onclick = () => {
    slider.value = slider.defaultValue;
    slider.oninput();
  };

  get('start').onclick = () => {
    halt();
    const Space = loadSpace();
    const selected = expansion(Space, slider.valueAsNumber), constant = expansion(Space, 0);
    get('prompt').style.display = 'none';
    get('comparison').hidden = false;
    const end = selected.end;
    get('turn').textContent = format(selected.turn);
    get('end').textContent = format(end);

    // Compress large sizes so both the peak and continued expansion stay visible.
    const size = (space, t) => Math.exp(space.lna(t));
    const max = size(constant, end);
    const y = a => 182 - 166 * Math.log1p(a) / Math.log1p(max);
    const axes = get('axes');
    axes.replaceChildren();
    function tick(x, y, n, anchor) {
      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('x', x);
      label.setAttribute('y', y);
      label.setAttribute('text-anchor', anchor);
      label.textContent = format(n);
      axes.append(label);
    }
    let grid = '';
    for (let a = 0; a <= max; a = a ? a * 10 : 1) {
      tick(51, y(a) + 4, a, 'end');
      grid += `M56 ${y(a)}H320`;
    }
    for (let i = 0; i <= 4; i++) {
      tick(56 + 66 * i, 203, end * i / 4, 'middle');
      grid += `M${56 + 66 * i} 16V182`;
    }
    const lines = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    lines.setAttribute('stroke', '#2b3047');
    lines.setAttribute('d', grid);
    axes.append(lines);
    for (const [id, space] of [['constant', constant], ['selected', selected]]) {
      let path = 'M56 182';
      for (let i = 1; i <= 264; i++) path += `L${56+i} ${y(size(space, end*i/264))}`;
      get(id).setAttribute('d', path);
    }

    const start = performance.now();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    function draw(now) {
      const progress = reduced.matches ? 1 : Math.min(1, (now - start) / 6000);
      reveal.setAttribute('width', 56 + progress * 264);
      stop.disabled = progress === 1;
      if (progress < 1) frame = requestAnimationFrame(draw);
    }
    draw(start);
  };
}
