const { app, BrowserWindow, Menu, ipcMain, shell, clipboard } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(PROJECT_ROOT, 'data', 'cache');
const WINDOW_STATE_PATH = path.join(DATA_DIR, 'window-state.json');
const ICON_PATH = path.join(__dirname, process.platform === 'win32' ? 'icon.ico' : 'icon.png');
const PRELOAD_PATH = path.join(__dirname, 'preload.cjs');
const DEV_URL = process.env.POE2_DEV_URL || '';

app.setAppUserModelId('com.poe2master.dashboard');

let mainWindow = null;
let webWindow = null;
let serverInstance = null;
let saveTimer = null;
let currentAppUrl = '';
let disposeOverlay;
let shuttingDown = false;
function showMain() {
  if (!mainWindow) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
}

function loadWindowState() {
  const defaults = { width: 1520, height: 940, isMaximized: false };
  try {
    if (!fs.existsSync(WINDOW_STATE_PATH)) return defaults;
    const raw = JSON.parse(fs.readFileSync(WINDOW_STATE_PATH, 'utf8'));
    if (!raw || typeof raw !== 'object') return defaults;
    return {
      width: typeof raw.width === 'number' && raw.width >= 900 ? raw.width : defaults.width,
      height: typeof raw.height === 'number' && raw.height >= 600 ? raw.height : defaults.height,
      x: typeof raw.x === 'number' ? raw.x : undefined,
      y: typeof raw.y === 'number' ? raw.y : undefined,
      isMaximized: Boolean(raw.isMaximized),
    };
  } catch {
    return defaults;
  }
}

function saveWindowState(win) {
  if (!win || win.isDestroyed()) return;
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const isMaximized = win.isMaximized();
    const bounds = isMaximized ? win.getNormalBounds() : win.getBounds();
    const payload = {
      width: bounds.width,
      height: bounds.height,
      x: bounds.x,
      y: bounds.y,
      isMaximized,
    };
    const tmp = `${WINDOW_STATE_PATH}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(payload, null, 2), 'utf8');
    fs.renameSync(tmp, WINDOW_STATE_PATH);
  } catch {
    // ignore
  }
}

function scheduleSaveWindowState(win) {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    saveWindowState(win);
  }, 350);
}

function sendMenuAction(action) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send('desktop:menu-action', action);
  }
}

function isLocalAppUrl(targetUrl) {
  if (!targetUrl) return false;
  try {
    const parsed = new URL(targetUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
    return parsed.origin === new URL(currentAppUrl).origin;
  } catch {
    return false;
  }
}

function buildAppMenu() {
  const template = [
    {
      label: '앱',
      submenu: [
        { label: '단축키 및 오버레이 설정', click: () => sendMenuAction('settings') },
        {
          label: '데이터 다시 불러오기',
          accelerator: 'CmdOrCtrl+R',
          click: () => sendMenuAction('reload-data'),
        },
        {
          label: '데이터 다시 불러오기 (F5)',
          accelerator: 'F5',
          visible: false,
          click: () => sendMenuAction('reload-data'),
        },
        {
          label: '화면 전체 새로고침',
          accelerator: 'CmdOrCtrl+Shift+R',
          click: () => {
            if (mainWindow && !mainWindow.isDestroyed()) {
              mainWindow.webContents.reloadIgnoringCache();
            }
          },
        },
        {
          label: '최신 패치 동기화',
          accelerator: 'CmdOrCtrl+Shift+S',
          click: () => sendMenuAction('sync-data'),
        },
        { type: 'separator' },
        {
          label: '데이터 폴더 열기 (data/cache)',
          accelerator: 'CmdOrCtrl+Shift+D',
          click: () => shell.openPath(DATA_DIR),
        },
        {
          label: '프로젝트 폴더 열기',
          accelerator: 'CmdOrCtrl+Shift+P',
          click: () => shell.openPath(PROJECT_ROOT),
        },
        { type: 'separator' },
        {
          label: '개발자 도구 토글',
          accelerator: 'F12',
          click: () => {
            if (mainWindow && !mainWindow.isDestroyed()) {
              mainWindow.webContents.toggleDevTools();
            }
          },
        },
        {
          label: '개발자 도구 (단축키)',
          accelerator: 'CmdOrCtrl+Shift+I',
          visible: false,
          click: () => {
            if (mainWindow && !mainWindow.isDestroyed()) {
              mainWindow.webContents.toggleDevTools();
            }
          },
        },
        { type: 'separator' },
        {
          label: '종료',
          accelerator: 'CmdOrCtrl+Q',
          click: () => app.quit(),
        },
      ],
    },
    {
      label: '보기',
      submenu: [
        { role: 'zoomIn', label: '화면 확대' },
        { role: 'zoomOut', label: '화면 축소' },
        { role: 'resetZoom', label: '배율 초기화' },
        { type: 'separator' },
        { role: 'togglefullscreen', label: '전체 화면' },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

async function ensureServerRunning() {
  if (DEV_URL) {
    currentAppUrl = DEV_URL;
    return currentAppUrl;
  }

  const serverEntry = path.join(PROJECT_ROOT, 'server', 'index.mjs');
  const mod = await import(pathToFileURL(serverEntry).href);
  serverInstance = await mod.createDashboardServer({
    port: Number(process.env.PORT || 3200),
    host: '127.0.0.1',
    allowPortFallback: true,
  });
  currentAppUrl = serverInstance.url;
  console.log(`[desktop] Embedded dashboard server listening at ${currentAppUrl}`);
  return currentAppUrl;
}

function registerIpcHandlers() {
  ipcMain.handle('desktop:open-data-folder', async () => {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    return shell.openPath(DATA_DIR);
  });

  ipcMain.handle('desktop:open-project-folder', async () => {
    return shell.openPath(PROJECT_ROOT);
  });

  ipcMain.handle('desktop:toggle-devtools', async () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.toggleDevTools();
      return true;
    }
    return false;
  });

  ipcMain.handle('desktop:reload-window', async () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.reloadIgnoringCache();
      return true;
    }
    return false;
  });

  ipcMain.handle('desktop:get-app-info', async () => ({
    isDesktop: true,
    isDev: Boolean(DEV_URL),
    appUrl: currentAppUrl,
    dataDir: DATA_DIR,
    projectRoot: PROJECT_ROOT,
    electronVersion: process.versions.electron,
    chromeVersion: process.versions.chrome,
  }));
}

async function createMainWindow(targetUrl) {
  const saved = loadWindowState();
  const hasIcon = fs.existsSync(ICON_PATH);

  mainWindow = new BrowserWindow({
    title: DEV_URL
      ? 'PoE 2 마스터 빌드 대시보드 [개발 모드]'
      : 'PoE 2 마스터 빌드 대시보드',
    width: saved.width,
    height: saved.height,
    x: saved.x,
    y: saved.y,
    minWidth: 960,
    minHeight: 640,
    backgroundColor: '#07080c',
    show: false,
    icon: hasIcon ? ICON_PATH : undefined,
    autoHideMenuBar: false,
    webPreferences: {
      preload: PRELOAD_PATH,
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false,
    },
  });

  // Open external web and YouTube links inside an in-app browser window.
  const openWebLink = async url => {
    if (!/^https?:\/\//i.test(url)) return;
    try {
      if (!webWindow || webWindow.isDestroyed()) {
        const hasWebIcon = fs.existsSync(ICON_PATH);
        webWindow = new BrowserWindow({
          title: 'PoE 2 마스터 · 웹 보기',
          width: 1200,
          height: 820,
          minWidth: 720,
          minHeight: 500,
          backgroundColor: '#07080c',
          icon: hasWebIcon ? ICON_PATH : undefined,
          autoHideMenuBar: false,
          webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true,
            spellcheck: false,
          },
        });
        const webMenu = Menu.buildFromTemplate([
          {
            label: '탐색',
            submenu: [
              {
                label: '뒤로',
                accelerator: 'Alt+Left',
                click: () => {
                  if (webWindow && !webWindow.isDestroyed() && webWindow.webContents.canGoBack()) {
                    webWindow.webContents.goBack();
                  }
                },
              },
              {
                label: '앞으로',
                accelerator: 'Alt+Right',
                click: () => {
                  if (webWindow && !webWindow.isDestroyed() && webWindow.webContents.canGoForward()) {
                    webWindow.webContents.goForward();
                  }
                },
              },
              {
                label: '새로고침',
                accelerator: 'CmdOrCtrl+R',
                click: () => {
                  if (webWindow && !webWindow.isDestroyed()) {
                    webWindow.webContents.reload();
                  }
                },
              },
              { type: 'separator' },
              {
                label: '주소 복사',
                click: () => {
                  if (webWindow && !webWindow.isDestroyed()) {
                    clipboard.writeText(webWindow.webContents.getURL());
                  }
                },
              },
              {
                label: '기본 브라우저로 열기',
                click: () => {
                  if (webWindow && !webWindow.isDestroyed()) {
                    const current = webWindow.webContents.getURL();
                    if (/^https?:\/\//i.test(current)) void shell.openExternal(current);
                  }
                },
              },
              { type: 'separator' },
              { label: '창 닫기', accelerator: 'CmdOrCtrl+W', role: 'close' },
            ],
          },
          {
            label: '보기',
            submenu: [
              { role: 'zoomIn', label: '화면 확대' },
              { role: 'zoomOut', label: '화면 축소' },
              { role: 'resetZoom', label: '배율 초기화' },
              { type: 'separator' },
              { role: 'togglefullscreen', label: '전체 화면' },
            ],
          },
        ]);
        webWindow.setMenu(webMenu);
        webWindow.webContents.setWindowOpenHandler(({ url: nextUrl }) => {
          if (/^https?:\/\//i.test(nextUrl) && webWindow && !webWindow.isDestroyed()) {
            void webWindow.loadURL(nextUrl);
          }
          return { action: 'deny' };
        });
        webWindow.webContents.on('will-navigate', (event, nextUrl) => {
          if (!/^https?:\/\//i.test(nextUrl)) {
            event.preventDefault();
          }
        });
        webWindow.on('closed', () => {
          webWindow = null;
        });
      }
      if (webWindow.isMinimized()) webWindow.restore();
      webWindow.show();
      webWindow.focus();
      await webWindow.loadURL(url);
    } catch (err) {
      if (!webWindow || webWindow.isDestroyed() || err?.code === 'ERR_ABORTED') return;
      console.warn('[desktop] In-app link failed:', err.message);
      if (!mainWindow || mainWindow.isDestroyed()) return;
      await require('electron').dialog.showMessageBox(mainWindow, {
        type: 'warning',
        message: '앱 내 창에서 링크를 열지 못했습니다.',
        detail: '아래 주소를 복사해 브라우저에서 직접 열어 주세요.\n' + url,
      });
    }
  };
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (!isLocalAppUrl(url)) {
      void openWebLink(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });

  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!isLocalAppUrl(url)) {
      event.preventDefault();
      void openWebLink(url);
    }
  });

  mainWindow.on('resize', () => scheduleSaveWindowState(mainWindow));
  mainWindow.on('move', () => scheduleSaveWindowState(mainWindow));
  mainWindow.on('close', event => {
    saveWindowState(mainWindow);
    if (!shuttingDown && disposeOverlay) {
      event.preventDefault();
      mainWindow.hide();
    }
  });
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  mainWindow.once('ready-to-show', () => {
    if (saved.isMaximized) {
      mainWindow.maximize();
    }
    mainWindow.show();
    mainWindow.focus();
  });

  const { ACT_QUEST_GUIDE } = await import('../server/actQuestsData.mjs');
  disposeOverlay = require('./overlay.cjs')(mainWindow, ICON_PATH, DATA_DIR, ACT_QUEST_GUIDE, showMain);
  await mainWindow.loadURL(targetUrl);
}

// Single instance lock: focus existing app window if launched again
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', showMain);

  app.whenReady().then(async () => {
    try {
      registerIpcHandlers();
      buildAppMenu();
      const targetUrl = await ensureServerRunning();
      await createMainWindow(targetUrl);
    } catch (err) {
      console.error('[desktop] Failed to start dashboard app:', err);
      app.quit();
    }
  });

  app.on('before-quit', async (event) => {
    if (shuttingDown) return;
    shuttingDown = true;
    disposeOverlay?.();
    if (webWindow && !webWindow.isDestroyed()) webWindow.destroy();
    if (!serverInstance) return;
    event.preventDefault();
    try {
      await serverInstance.close();
    } catch {
      // ignore
    }
    serverInstance = null;
    app.quit();
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
      app.quit();
    }
  });
}
