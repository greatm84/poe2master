import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import electronPath from 'electron';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const API_PORT = Number(process.env.PORT || 3200);
const VITE_PORT = 5173;
const API_HEALTH_URL = `http://127.0.0.1:${API_PORT}/api/health`;
const VITE_URL = `http://127.0.0.1:${VITE_PORT}`;

const children = [];
let shuttingDown = false;

function killProcessTree(child) {
  if (!child || !child.pid || child.killed) return;
  if (process.platform === 'win32') {
    spawn('taskkill', ['/PID', String(child.pid), '/T', '/F'], {
      stdio: 'ignore',
      windowsHide: true,
    });
  } else {
    try {
      process.kill(-child.pid, 'SIGTERM');
    } catch {
      try {
        child.kill('SIGTERM');
      } catch {
        // ignore
      }
    }
  }
}

function cleanup(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    killProcessTree(child);
  }
  setTimeout(() => process.exit(exitCode), 250).unref();
}

async function waitForHttp(url, timeoutMs = 30000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return true;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  return false;
}

console.log('=== PoE 2 Master Desktop App [DEV MODE] ===');
console.log('  - Backend: node --watch server/index.mjs (auto-restart on server edits)');
console.log('  - Frontend: Vite HMR (instant UI updates on src edits)');
console.log('  - Data: data/cache file watcher + SSE (auto-refresh after crawling)');

// 1. Start Express API with Node native --watch
const apiChild = spawn(process.execPath, ['--watch', 'server/index.mjs'], {
  cwd: ROOT,
  stdio: 'inherit',
  env: { ...process.env, PORT: String(API_PORT) },
});
children.push(apiChild);

// 2. Start Vite dev server
const viteBin = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
const viteChild = spawn(process.execPath, [viteBin, '--port', String(VITE_PORT), '--strictPort'], {
  cwd: ROOT,
  stdio: 'inherit',
  env: { ...process.env },
});
children.push(viteChild);

process.on('SIGINT', () => cleanup(0));
process.on('SIGTERM', () => cleanup(0));

const [apiReady, viteReady] = await Promise.all([
  waitForHttp(API_HEALTH_URL, 30000),
  waitForHttp(VITE_URL, 30000),
]);

if (!apiReady || !viteReady) {
  console.error(`[dev-app] Startup timeout (apiReady=${apiReady}, viteReady=${viteReady})`);
  cleanup(1);
} else {
  console.log(`[dev-app] Launching Electron window at ${VITE_URL}`);
  const electronChild = spawn(electronPath, ['.'], {
    cwd: ROOT,
    stdio: 'inherit',
    env: {
      ...process.env,
      POE2_DEV_URL: VITE_URL,
      PORT: String(API_PORT),
    },
  });
  children.push(electronChild);
  electronChild.on('exit', (code) => {
    cleanup(code ?? 0);
  });
}
