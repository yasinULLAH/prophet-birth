/**
 * Prophet Muhammad (PBUH) Islamic Hub — Windows desktop shell.
 *
 * The complete web app is bundled inside the executable and served from a
 * privileged custom protocol (prophet://local/...) instead of file://, so local
 * storage, fetch, audio and geolocation behave exactly like on a real origin.
 * Nothing is requested from the network at runtime.
 */

const { app, BrowserWindow, Menu, protocol, net, session, shell } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const SCHEME = 'prophet';
const WWW_DIR = path.join(__dirname, 'www');
const START_URL = `${SCHEME}://local/index.html`;

// Must run before app is ready.
protocol.registerSchemesAsPrivileged([
  {
    scheme: SCHEME,
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      stream: true,
      corsEnabled: true,
    },
  },
]);

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.setAppUserModelId('com.yasinullah.prophethub');

let mainWindow = null;

function registerProtocol() {
  protocol.handle(SCHEME, async (request) => {
    try {
      const url = new URL(request.url);
      let pathname = decodeURIComponent(url.pathname);
      if (!pathname || pathname === '/') pathname = '/index.html';

      const filePath = path.normalize(path.join(WWW_DIR, pathname));
      if (!filePath.startsWith(WWW_DIR)) {
        return new Response('Forbidden', { status: 403, headers: { 'content-type': 'text/plain' } });
      }
      return await net.fetch(pathToFileURL(filePath).toString());
    } catch (error) {
      return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain' } });
    }
  });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 880,
    minWidth: 380,
    minHeight: 520,
    show: false,
    fullscreen: true,
    autoHideMenuBar: true,
    backgroundColor: '#F8FAFC',
    title: 'Prophet Hub',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
      backgroundThrottling: false,
    },
  });

  Menu.setApplicationMenu(null);

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    mainWindow.focus();
  });

  // Never leave the user with no window if the page fails to load.
  mainWindow.webContents.on('did-fail-load', () => {
    mainWindow.show();
  });

  mainWindow.loadURL(START_URL);

  // Keep the app inside its own origin; send real links to the default browser.
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url === 'about:blank' || url.startsWith(`${SCHEME}://`)) {
      return { action: 'allow' };
    }
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith(`${SCHEME}://`)) {
      event.preventDefault();
      if (/^https?:/i.test(url)) shell.openExternal(url);
    }
  });

  // F11 / Esc toggles full screen, so the window is always escapable.
  mainWindow.webContents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11') {
      mainWindow.setFullScreen(!mainWindow.isFullScreen());
      event.preventDefault();
    } else if (input.key === 'Escape' && mainWindow.isFullScreen()) {
      mainWindow.setFullScreen(false);
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
    }
  });

  app.whenReady().then(() => {
    registerProtocol();

    session.defaultSession.setPermissionRequestHandler((_wc, permission, callback) => {
      callback(['geolocation', 'clipboard-read', 'clipboard-sanitized-write'].includes(permission));
    });

    session.defaultSession.on('will-download', (_event, item) => {
      const target = path.join(app.getPath('downloads'), item.getFilename());
      item.setSavePath(target);
    });

    createWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on('window-all-closed', () => {
    app.quit();
  });
}
