import { spawnSync } from 'node:child_process';

for (const python of process.env.PYTHON ? [process.env.PYTHON] : ['python', 'py']) {
  const run = spawnSync(python, ['-B', 'export.py', ...process.argv.slice(2)], { stdio: 'inherit' });
  if (run.error?.code === 'ENOENT' || run.status === 9009) continue;
  if (run.error) throw run.error;
  process.exit(run.status ?? 1);
}
throw new Error('Set PYTHON to a Python interpreter with PyYAML');
