const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('poe2Desktop', {
  isDesktop: true,
  platform: process.platform,
  guideState: value => ipcRenderer.invoke('guide:state', value),
  guideSettings: () => ipcRenderer.invoke('guide:settings'),
  browseLog: () => ipcRenderer.invoke('guide:browse'),
  saveGuide: value => ipcRenderer.invoke('guide:save', value),
  onComplete: callback => {
    const listener = (_, build, quest) => callback(build, quest);
    ipcRenderer.on('guide:complete', listener);
    return () => ipcRenderer.removeListener('guide:complete', listener);
  },
  openDataFolder: () => ipcRenderer.invoke('desktop:open-data-folder'),
  openProjectFolder: () => ipcRenderer.invoke('desktop:open-project-folder'),
  toggleDevTools: () => ipcRenderer.invoke('desktop:toggle-devtools'),
  reloadWindow: () => ipcRenderer.invoke('desktop:reload-window'),
  getAppInfo: () => ipcRenderer.invoke('desktop:get-app-info'),
  onMenuAction: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const handler = (_event, action) => callback(action);
    ipcRenderer.on('desktop:menu-action', handler);
    return () => ipcRenderer.removeListener('desktop:menu-action', handler);
  },
});
