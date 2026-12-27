function laws(seed, light, rad) {
  return { seed, W:160, T:10000, R:2, light:light ? 1 : 0, rad:rad ? .001 : 0, nudge:-1 };
}

function initSprouting(create) {
  const el = id => document.getElementById(id);
  const seed = el('seed'), light = el('light'), rad = el('rad');
  const start = el('start'), stop = el('stop');
  const ctx = document.querySelector('canvas').getContext('2d');
  const image = ctx.createImageData(160,160);
  const percent = new Intl.NumberFormat(document.documentElement.lang,{style:'percent',maximumFractionDigits:2});
  let world, timer;

  function draw() {
    let covered = 0;
    for (let i=0; i<world.n; i++) {
      const live = world.G[i], glow = Math.sqrt(world.LT[i])*3, j = i*4;
      if (live) covered++;
      image.data[j] = live ? 90 : 8+glow;
      image.data[j+1] = live ? 246 : 13+glow*.8;
      image.data[j+2] = live ? 203 : 25+glow*.45;
      image.data[j+3] = 255;
    }
    ctx.putImageData(image,0,0);
    el('tick').textContent = world.now;
    el('copies').textContent = world.copies;
    el('share').textContent = percent.format(covered/world.n);
  }

  function pause() {
    clearTimeout(timer);
    start.disabled = false;
    stop.disabled = true;
  }
  function reset() {
    pause();
    world = null;
    ctx.clearRect(0,0,160,160);
    el('tick').textContent = el('copies').textContent = '0';
    el('share').textContent = '0%';
    el('root').textContent = '—';
    el('notice').hidden = light.checked && rad.checked;
  }
  function advance() {
    const until = performance.now()+12;
    do {
      world.tick();
      if (world.nroot && el('root').textContent==='—') el('root').textContent = world.now;
    } while (world.now<world.T && performance.now()<until);
    draw();
    if (world.now===world.T) pause();
    else timer = setTimeout(advance,4);
  }
  start.onclick = () => {
    if (!seed.reportValidity()) return;
    if (world && world.now===world.T) reset();
    world ??= create(laws(seed.valueAsNumber,light.checked,rad.checked));
    start.disabled = true;
    stop.disabled = false;
    stop.focus();
    timer = setTimeout(advance,4);
  };
  stop.onclick = () => { pause(); start.focus(); };
  seed.oninput = light.onchange = rad.onchange = reset;
  el('another').onclick = () => {
    seed.value = (seed.valueAsNumber || 0)%4294967295+1;
    reset();
  };
}
