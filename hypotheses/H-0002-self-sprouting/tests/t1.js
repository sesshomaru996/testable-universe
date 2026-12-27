// H-0002, T1. roots.json holds the first root ticks from runs-200.txt (0 means none).
const { Worker, isMainThread, parentPort } = require('node:worker_threads');
const Engine = require('../model/model.js');
const roots = require('./roots.json');
const law = { W: 160, T: 10000, R: 2, ban: 0, rad: 1e-3, light: 1, flat: 0, sow: 0, nudge: -1 };

if (!isMainThread) {
  parentPort.on('message', seed => {
    const e = Engine({ ...law, seed });
    // Rooting is permanent, so later ticks cannot change the count.
    while (e.now < e.T && !e.nroot) e.tick();
    parentPort.postMessage(e.nroot ? e.now : 0);
  });
} else {
  const first = 201, last = 400, universes = last - first + 1;
  const { once } = require('node:events');
  const workers = Array.from({ length: require('node:os').availableParallelism() }, () => new Worker(__filename));

  async function run(seeds) {
    const queue = seeds.values();
    const ticks = {};
    await Promise.all(workers.map(async worker => {
      for (const seed of queue) {
        worker.postMessage(seed);
        [ticks[seed]] = await once(worker, 'message');
      }
    }));
    return ticks;
  }

  async function main() {
    const checks = await run(Object.keys(roots).map(Number));
    const sanity = Object.keys(roots).filter(seed => checks[seed] === roots[seed]).length;
    const ticks = await run(Array.from({ length: universes }, (_, i) => first + i));
    const k = Object.values(ticks).filter(Boolean).length;
    console.log(JSON.stringify({ sanity, value: (k - 99) ** 2 / 99.99, sprouted: k, universes }));
  }
  main().finally(() => workers.forEach(worker => worker.terminate()));
}
