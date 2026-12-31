export type DesktopMenuAction = 'reload-data' | 'sync-data' | 'settings';
export interface GuideSettings {
  enabled: boolean;
  auto: boolean;
  position: string;
  keys: Record<string,string>;
  log: string;
  detected: string;
  failed: string[];
  status: string;
  zone: string;
}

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
  guideState: (state: {id:string; build:string; level:number; act:number; completed:string[]; gems:string[][];
    loot:import('../../server/loot.mjs').LootEntry[]; prices:Record<string,number>; threshold:number;
    market?:import('../../server/loot.mjs').Market;
    gear:import('../types').EquipmentSlotGuide[]; gearAdvice:string}) => Promise<void>;
  guideSettings: () => Promise<GuideSettings>;
  browseLog: () => Promise<string | undefined>;
  saveGuide: (settings: GuideSettings) => Promise<string>;
  onComplete: (callback: (build:string, quest:string) => void) => () => void;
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
