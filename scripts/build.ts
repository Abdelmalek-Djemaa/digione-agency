/**
 * Cross-platform build runner that caps Rust/libuv thread pools by default.
 * Shared hosts (cPanel / CloudLinux) enforce strict per-user process/thread limits
 * (RLIMIT_NPROC); capping Rayon/Tokio prevents ThreadPoolBuildError (EAGAIN / exit 134).
 */
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

const env: NodeJS.ProcessEnv = {
  ...process.env,
  RAYON_NUM_THREADS: process.env.RAYON_NUM_THREADS || '1',
  TOKIO_WORKER_THREADS: process.env.TOKIO_WORKER_THREADS || '1',
  UV_THREADPOOL_SIZE: process.env.UV_THREADPOOL_SIZE || '1',
};

const steps: Array<[string, string[]]> = [
  ['tsc (app)', [resolve(root, 'node_modules/typescript/bin/tsc'), '-p', 'tsconfig.json', '--noEmit']],
  ['tsc (node)', [resolve(root, 'node_modules/typescript/bin/tsc'), '-p', 'tsconfig.node.json', '--noEmit']],
  ['vite build (client)', [resolve(root, 'node_modules/vite/bin/vite.js'), 'build']],
  ['vite build (ssr)', [resolve(root, 'node_modules/vite/bin/vite.js'), 'build', '--ssr', 'src/entry-server.tsx', '--outDir', 'dist-ssr']],
  ['prerender', [resolve(root, 'scripts/prerender.ts')]],
];

for (const [label, args] of steps) {
  console.log(`\n→ ${label}`);
  const result = spawnSync(process.execPath, args, {
    cwd: root,
    env,
    stdio: 'inherit',
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}
