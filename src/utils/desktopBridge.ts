export type DesktopMenuAction = 'reload-data' | 'sync-data';

export interface DesktopAppInfo {
  isDesktop: boolean;
  isDev: boolean;
  appUrl: string;
  dataDir: string;
  projectRoot: string;
  electronVersion: string;
  chromeVersion: string;
}

export interface Poe2DesktopBridge {
  isDesktop: true;
  platform: string;
  openDataFolder: () => Promise<string>;
  openProjectFolder: () => Promise<string>;
  toggleDevTools: () => Promise<boolean>;
  reloadWindow: () => Promise<boolean>;
  getAppInfo: () => Promise<DesktopAppInfo>;
  onMenuAction: (callback: (action: DesktopMenuAction) => void) => () => void;
}

declare global {
  interface Window {
    poe2Desktop?: Poe2DesktopBridge;
  }
}

export function getDesktopBridge(): Poe2DesktopBridge | null {
  if (typeof window === 'undefined') return null;
  return window.poe2Desktop?.isDesktop ? window.poe2Desktop : null;
}

export function isDesktopApp(): boolean {
  return Boolean(getDesktopBridge());
}
