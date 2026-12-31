import { AttributeChoice } from '../types';

export type DashboardTabKey = 'split' | 'skills' | 'tree' | 'gear' | 'loot' | 'synergy' | 'quests';

export interface SavedTreeCamera {
  x: number;
  y: number;
  scale: number;
}

export interface SavedSynergySelection {
  activeGemId: string;
  supportGemIds: string[];
  spiritGemIds: string[];
  uniqueNames: string[];
}

export interface PersistedTreeState {
  cameraByBuild?: Record<string, SavedTreeCamera>;
  searchTerm?: string;
  sandboxMode?: boolean;
  customMainIdsByBuild?: Record<string, string[]>;
  customAttrChoicesByBuild?: Record<string, Record<string, AttributeChoice>>;
}

export interface PersistedViewState {
  loot?: {prices:Record<string,number>; threshold:number; selected:string[]|null; league?:string};
  selectedBuildId?: string;
  lastBuildByClass?: Record<string, string>;
  characterLevel?: number;
  activeTab?: DashboardTabKey;
  showEnglishSub?: boolean;
  scrollY?: number;
  tree?: PersistedTreeState;
  synergyByBuild?: Record<string, SavedSynergySelection>;
  completedQuestsByBuild?: Record<string, string[]>;
  ownedSkillsByBuild?: Record<string, string[]>;
  manaByBuild?: Record<string, {budget:string; sustain:string}>;
  completedAscTierByBuild?: Record<string, number>;
  disabledAscSkillsByBuild?: Record<string, string[]>;
  questFilterAct?: string;
  questHideCompleted?: boolean;
}

const STORAGE_KEY = 'poe2master_view_state_v1';

let serverSyncTimer: number | null = null;

function mergeStates(base: PersistedViewState, patch: Partial<PersistedViewState>): PersistedViewState {
  const next: PersistedViewState = { ...base, ...patch };
  if (patch.manaByBuild) next.manaByBuild={...base.manaByBuild,...patch.manaByBuild};
  if (patch.tree) {
    next.tree = {
      ...(base.tree || {}),
      ...patch.tree,
      cameraByBuild: {
        ...(base.tree?.cameraByBuild || {}),
        ...(patch.tree.cameraByBuild || {}),
      },
      customMainIdsByBuild: {
        ...(base.tree?.customMainIdsByBuild || {}),
        ...(patch.tree.customMainIdsByBuild || {}),
      },
      customAttrChoicesByBuild: {
        ...(base.tree?.customAttrChoicesByBuild || {}),
        ...(patch.tree.customAttrChoicesByBuild || {}),
      },
    };
  }
  if (patch.synergyByBuild) {
    next.synergyByBuild = {
      ...(base.synergyByBuild || {}),
      ...patch.synergyByBuild,
    };
  }
  if (patch.completedQuestsByBuild) {
    next.completedQuestsByBuild = {
      ...(base.completedQuestsByBuild || {}),
      ...patch.completedQuestsByBuild,
    };
  }
  if (patch.ownedSkillsByBuild !== undefined) {
    next.ownedSkillsByBuild = { ...patch.ownedSkillsByBuild };
  }
  if (patch.completedAscTierByBuild !== undefined) {
    next.completedAscTierByBuild = { ...patch.completedAscTierByBuild };
  }
  if (patch.disabledAscSkillsByBuild !== undefined) {
    next.disabledAscSkillsByBuild = { ...patch.disabledAscSkillsByBuild };
  }
  if (patch.lastBuildByClass) {
    next.lastBuildByClass = {
      ...(base.lastBuildByClass || {}),
      ...patch.lastBuildByClass,
    };
  }
  return next;
}

export function loadLocalViewState(): PersistedViewState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveLocalViewState(patch: Partial<PersistedViewState>): PersistedViewState {
  const current = loadLocalViewState();
  const merged = mergeStates(current, patch);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignore quota errors
  }

  if (typeof window !== 'undefined') {
    if (serverSyncTimer !== null) {
      window.clearTimeout(serverSyncTimer);
    }
    serverSyncTimer = window.setTimeout(() => {
      serverSyncTimer = null;
      fetch('/api/user-state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(merged),
      }).catch(() => {});
    }, 400);
  }

  return merged;
}

export async function fetchServerViewState(): Promise<PersistedViewState | null> {
  try {
    const res = await fetch('/api/user-state');
    const data = await res.json();
    if (data?.ok && data.state && typeof data.state === 'object' && Object.keys(data.state).length > 0) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data.state));
      } catch {
        // Ignore
      }
      return data.state as PersistedViewState;
    }
  } catch {
    // Ignore
  }
  return null;
}
