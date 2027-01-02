import express from 'express';
import compression from 'compression';
import path from 'node:path';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { CACHE_DIR, readCachedData, syncAllData } from './syncService.mjs';
import { LEVEL_BRACKETS } from './buildDefinitions.mjs';
import { analyzeSynergy } from './synergyEngine.mjs';
import { ACT_QUEST_GUIDE } from './actQuestsData.mjs';
import { createMarket } from './market.mjs';
import { rankBuilds } from './recommendations.mjs';
import { latestVersion, readEvidence, refreshEvidence } from './recommendationSync.mjs';
import { loadPlayers, refreshPlayers } from './playerExports.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '../dist');
const USER_STATE_PATH = path.join(CACHE_DIR, 'user-state.json');

const WATCHED_DATA_FILES = new Set([
  'meta-version.json',
  'passive-tree.json',
  'gems.json',
  'uniques.json',
  'builds-resolved.json',
]);

async function computeCacheFingerprint() {
  const parts = [];
  for (const name of WATCHED_DATA_FILES) {
    try {
      const stat = await fsp.stat(path.join(CACHE_DIR, name));
      parts.push(`${name}:${stat.mtimeMs}:${stat.size}`);
    } catch {
      parts.push(`${name}:missing`);
    }
  }
  return parts.join('|');
}

function listenWithFallback(server, preferredPort, host, allowPortFallback) {
  return new Promise((resolve, reject) => {
    const onError = (err) => {
      if (allowPortFallback && (err.code === 'EADDRINUSE' || err.code === 'EACCES') && preferredPort !== 0) {
        server.removeListener('error', onError);
        server.listen(0, host, () => {
          const addr = server.address();
          resolve(typeof addr === 'object' && addr ? addr.port : preferredPort);
        });
        return;
      }
      reject(err);
    };
    server.once('error', onError);
    server.listen(preferredPort, host, () => {
      server.removeListener('error', onError);
      const addr = server.address();
      resolve(typeof addr === 'object' && addr ? addr.port : preferredPort);
    });
  });
}

async function readCachedDataWithRetry(retries = 2, delayMs = 300) {
  for (let i = 0; i <= retries; i++) {
    try {
      const data = await readCachedData();
      if (data) return data;
    } catch (err) {
      if (i === retries) throw err;
    }
    if (i < retries) {
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  return null;
}

export async function createDashboardServer(options = {}) {
  const preferredPort = Number(options.port ?? process.env.PORT ?? 3200);
  const host = options.host || '127.0.0.1';
  const allowPortFallback = Boolean(options.allowPortFallback);

  let state = await readCachedData();
  if (!state) {
    console.log('[server] Cache not found, performing initial live sync...');
    state = await syncAllData({ force: true });
  }

  let loadedFingerprint = await computeCacheFingerprint();
  let isSyncing = false;
  let reloadInFlight = null;
  const serverStartedAt = new Date().toISOString();
  let evidence = await readEvidence(CACHE_DIR,state.meta.gameVersion);
  let players=await loadPlayers(CACHE_DIR,state.meta.gameVersion);
  let ranked = rankBuilds(state,evidence,players);
  let collection;
  async function updatePlayers(force) {
    if (options.checkForUpdates===false || collection?.version===state.meta.gameVersion) return;
    collection?.controller.abort();
    const controller=new AbortController();
    const version=state.meta.gameVersion;
    collection={controller,version};
    try {
      let next;
      try { next=await refreshPlayers(state,CACHE_DIR,controller.signal,force); }
      catch (err) {
        if (controller.signal.aborted) return;
        console.warn('[player builds]',err.message);
        next={...await loadPlayers(CACHE_DIR,version),stale:true};
      }
      if (controller.signal.aborted || state.meta.gameVersion!==version) return;
      if (players?.at===next.at && !!players?.stale===!!next.stale) return;
      const result=rankBuilds(state,evidence,next);
      players=next;
      ranked=result;
      broadcastEvent('recommendations',{version});
    } catch (err) { console.warn('[player builds]',err.message); }
    finally { if (collection?.controller===controller) collection=null; }
  }
  let refreshQueue = Promise.resolve();
  function updateRecommendations(force=false) {
    void updatePlayers(force);
    const snapshot=state;
    refreshQueue=refreshQueue.then(async()=>{
      if (state!==snapshot) return;
      const next=await refreshEvidence(snapshot,CACHE_DIR,{force});
      if (state!==snapshot) return;
      const changed=JSON.stringify(next)!==JSON.stringify(evidence);
      evidence=next;
      ranked=rankBuilds(state,evidence,players);
      if (changed) broadcastEvent('recommendations',{version:state.meta.gameVersion});
    }).catch(err=>console.warn('[recommendations]',err.message));
    return refreshQueue;
  }

  // Connected SSE clients for instant UI refresh when crawled data changes
  const sseClients = new Set();

  function broadcastEvent(eventName, payload) {
    const msg = `event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`;
    for (const res of sseClients) {
      try {
        res.write(msg);
      } catch {
        sseClients.delete(res);
      }
    }
  }

  async function reloadCacheFromDisk({ reason = 'watch', changedFiles = [], force = false } = {}) {
    if (isSyncing && !force) return { reloaded: false, state };
    if (reloadInFlight) return reloadInFlight;

    reloadInFlight = (async () => {
      try {
        const nextFingerprint = await computeCacheFingerprint();
        if (!force && nextFingerprint === loadedFingerprint) {
          return { reloaded: false, state };
        }
        const refreshed = await readCachedDataWithRetry(2, 350);
        if (!refreshed) {
          return { reloaded: false, state };
        }
        if (isSyncing) return { reloaded:false,state };
        state = refreshed;
        ranked=rankBuilds(state,evidence,players);
        void updateRecommendations();
        loadedFingerprint = nextFingerprint;
        const updatedAt = new Date().toISOString();
        console.log(
          `[server] Data cache reloaded (reason=${reason}${changedFiles.length ? `, files=${changedFiles.join(',')}` : ''}) -> v${state.meta.gameVersion}`
        );
        broadcastEvent('data-updated', {
          reason,
          changedFiles,
          updatedAt,
          meta: state.meta,
        });
        return { reloaded: true, state, updatedAt };
      } catch (err) {
        console.warn('[server] Failed to reload cache (keeping previous in-memory state):', err?.message || err);
        return { reloaded: false, state, error: err?.message || String(err) };
      } finally {
        reloadInFlight = null;
      }
    })();

    return reloadInFlight;
  }

  async function ensureFreshCache() {
    if (isSyncing) return;
    const nextFingerprint = await computeCacheFingerprint();
    if (nextFingerprint !== loadedFingerprint) {
      await reloadCacheFromDisk({ reason: 'stale-check' });
    }
  }

  // Watch data/cache for changes produced by external crawlers, scripts, or manual edits
  let watcher = null;
  let watchDebounceTimer = null;
  const pendingChangedFiles = new Set();

  try {
    await fsp.mkdir(CACHE_DIR, { recursive: true });
    watcher = fs.watch(CACHE_DIR, (_eventType, filename) => {
      if (!filename) return;
      const base = path.basename(String(filename));
      if (!WATCHED_DATA_FILES.has(base)) return;
      if (isSyncing) return;
      pendingChangedFiles.add(base);
      if (watchDebounceTimer) clearTimeout(watchDebounceTimer);
      watchDebounceTimer = setTimeout(() => {
        const files = Array.from(pendingChangedFiles);
        pendingChangedFiles.clear();
        watchDebounceTimer = null;
        reloadCacheFromDisk({ reason: 'file-watch', changedFiles: files });
      }, 450);
    });
    watcher.on('error', (err) => {
      console.warn('[server] Cache watcher error:', err?.message || err);
    });
  } catch (err) {
    console.warn('[server] Could not start cache watcher:', err?.message || err);
  }

  const heartbeatTimer = setInterval(() => {
    for (const res of sseClients) {
      try {
        res.write(': ping\n\n');
      } catch {
        sseClients.delete(res);
      }
    }
  }, 25000);
  if (typeof heartbeatTimer.unref === 'function') heartbeatTimer.unref();

  const app = express();
  app.use(compression());
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      isSyncing,
      sseClients: sseClients.size,
      watchedFiles: Array.from(WATCHED_DATA_FILES),
      gameVersion: state.meta?.gameVersion,
      baselineDate: state.meta?.baselineDate,
      serverStartedAt,
    });
  });

  app.get('/api/events', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    if (typeof res.flushHeaders === 'function') res.flushHeaders();

    sseClients.add(res);
    res.write(
      `event: connected\ndata: ${JSON.stringify({
        ok: true,
        isSyncing,
        serverStartedAt,
        meta: state.meta,
        watchedFiles: Array.from(WATCHED_DATA_FILES),
      })}\n\n`
    );

    req.on('close', () => {
      sseClients.delete(res);
    });
  });

  app.get('/api/status', async (_req, res) => {
    await ensureFreshCache();
    res.json({
      ok: true,
      isSyncing,
      meta: state.meta,
      sseClients: sseClients.size,
    });
  });

  app.get('/api/bootstrap', async (_req, res) => {
    await ensureFreshCache();
    res.json({
      ok: true,
      meta: state.meta,
      levelBrackets: LEVEL_BRACKETS,
      builds: ranked,
      actQuests: ACT_QUEST_GUIDE,
    });
  });

  app.get('/api/quests', (_req, res) => {
    res.json({
      ok: true,
      actQuests: ACT_QUEST_GUIDE,
    });
  });

  app.get('/api/tree', async (_req, res) => {
    await ensureFreshCache();
    res.json(state.tree);
  });

  app.get('/api/gems', async (_req, res) => {
    await ensureFreshCache();
    res.json({
      list: state.gems.list,
      byId: state.gems.byId,
    });
  });

  const market = createMarket();
  app.get('/api/market', async (req,res)=>{
    res.set('Cache-Control','no-store');
    try {
      res.json(await market(req.query.league));
    } catch {
      res.status(503).json({error:'시세 서버에 연결하지 못했습니다.'});
    }
  });

  app.get('/api/uniques', async (_req, res) => {
    await ensureFreshCache();
    res.json({
      list: state.uniques.list,
      byName: state.uniques.byName,
    });
  });

  app.post('/api/reload', async (_req, res) => {
    if (isSyncing) {
      return res.status(409).json({ ok: false, error: '현재 동기화가 진행 중입니다.' });
    }
    const result = await reloadCacheFromDisk({ reason: 'manual-reload', force: true });
    if (result.error) {
      return res.status(500).json({
        ok: false,
        error: `캐시 다시 불러오기 실패 (기존 데이터 유지): ${result.error}`,
      });
    }
    res.json({
      ok: true,
      updatedAt: result.updatedAt || new Date().toISOString(),
      meta: state.meta,
      levelBrackets: LEVEL_BRACKETS,
      builds: ranked,
      actQuests: ACT_QUEST_GUIDE,
      tree: state.tree,
      gems: { list: state.gems.list, byId: state.gems.byId },
      uniques: { list: state.uniques.list, byName: state.uniques.byName },
    });
  });

  async function synchronize(reason) {
    isSyncing = true;
    broadcastEvent('sync-status', { isSyncing: true });
    try {
      const nextState = await syncAllData({ force: true });
      state = nextState;
      ranked=rankBuilds(state,evidence,players);
      loadedFingerprint = await computeCacheFingerprint();
      await updateRecommendations(true);
      const updatedAt = new Date().toISOString();
      broadcastEvent('data-updated', {
        reason,
        changedFiles: Array.from(WATCHED_DATA_FILES),
        updatedAt,
        meta: state.meta,
      });
    } finally {
      isSyncing = false;
      broadcastEvent('sync-status', { isSyncing: false });
    }
  }

  app.post('/api/sync', async (_req, res) => {
    if (isSyncing) {
      return res.status(409).json({ ok: false, error: '이미 동기화가 진행 중입니다.' });
    }
    try {
      await synchronize('sync');
      res.json({
        ok: true,
        meta: state.meta,
        builds: ranked,
        tree: state.tree,
        gems: { list: state.gems.list, byId: state.gems.byId },
        uniques: { list: state.uniques.list, byName: state.uniques.byName },
      });
    } catch (err) {
      console.error('[api/sync] error:', err);
      res.status(502).json({
        ok: false,
        error: `동기화 실패 (기존 캐시 유지됨): ${err.message}`,
        meta: state.meta,
      });
    }
  });

  app.post('/api/synergy/analyze', async (req, res) => {
    await ensureFreshCache();
    const {
      activeGemId,
      supportGemIds = [],
      spiritGemIds = [],
      uniqueNames = [],
      characterLevel = 75,
    } = req.body || {};

    const result = analyzeSynergy({
      gemsById: state.gems.byId,
      uniquesByName: state.uniques.byName,
      activeGemId,
      supportGemIds,
      spiritGemIds,
      uniqueNames,
      characterLevel: Number(characterLevel) || 75,
    });

    res.status(result.ok ? 200 : 400).json(result);
  });

  app.get('/api/user-state', async (_req, res) => {
    try {
      const raw = await fsp.readFile(USER_STATE_PATH, 'utf8');
      res.json({ ok: true, state: JSON.parse(raw) });
    } catch {
      res.json({ ok: true, state: {} });
    }
  });

  app.post('/api/user-state', async (req, res) => {
    const payload = req.body;
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return res.status(400).json({ ok: false, error: 'Invalid user-state payload' });
    }
    try {
      await fsp.mkdir(CACHE_DIR, { recursive: true });
      const tmpPath = `${USER_STATE_PATH}.tmp`;
      await fsp.writeFile(tmpPath, JSON.stringify(payload, null, 2), 'utf8');
      await fsp.rename(tmpPath, USER_STATE_PATH);
      res.json({ ok: true });
    } catch (err) {
      res.status(500).json({ ok: false, error: err?.message || 'Failed to persist user state' });
    }
  });

  if (fs.existsSync(DIST_DIR)) {
    app.use(
      express.static(DIST_DIR, {
        setHeaders(res, filePath) {
          if (path.basename(filePath) === 'index.html') {
            res.setHeader('Cache-Control', 'no-store');
          }
        },
      })
    );
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api')) {
        return res.status(404).json({ ok: false, error: 'API endpoint not found' });
      }
      res.setHeader('Cache-Control', 'no-store');
      return res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
  }

  const httpServer = http.createServer(app);
  const port = await listenWithFallback(httpServer, preferredPort, host, allowPortFallback);
  const url = `http://${host}:${port}`;

  let closed = false;
  async function checkPatch() {
    if (isSyncing || closed) return;
    try {
      const version=await latestVersion();
      if (closed || isSyncing) return;
      if (version.localeCompare(state.meta.gameVersion,'en',{numeric:true})>0) {
        await synchronize('patch');
        return;
      }
    } catch (err) { console.warn('[patch]',err.message); }
    if (!closed && !isSyncing) await updateRecommendations();
  }
  const patchTimer=setInterval(checkPatch,3600000);
  patchTimer.unref();
  if (options.checkForUpdates!==false) void checkPatch();
  else clearInterval(patchTimer);
  async function close() {
    if (closed) return;
    closed = true;
    collection?.controller.abort();
    clearInterval(patchTimer);
    clearInterval(heartbeatTimer);
    if (watchDebounceTimer) {
      clearTimeout(watchDebounceTimer);
      watchDebounceTimer = null;
    }
    if (watcher) {
      try {
        watcher.close();
      } catch {
        // ignore
      }
      watcher = null;
    }
    for (const res of sseClients) {
      try {
        res.end();
      } catch {
        // ignore
      }
    }
    sseClients.clear();
    await new Promise((resolve) => {
      httpServer.close(() => resolve());
      setTimeout(resolve, 1000).unref();
    });
  }

  return { app, server: httpServer, port, url, close };
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isDirectRun) {
  const port = Number(process.env.PORT || 3200);
  const instance = await createDashboardServer({ port, host: '127.0.0.1', allowPortFallback: false });
  console.log(`PoE 2 Master Dashboard API running at ${instance.url}`);
  const shutdown = async () => {
    await instance.close();
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}
