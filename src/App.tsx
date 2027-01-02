import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { VideoLink } from './components/RecommendationDetails';
import { GitFork, Flame, Shield, FlaskConical, Award, ScrollText, Columns2, Maximize2 } from 'lucide-react';
import {
  ActQuestGuideData,
  ClassBuild,
  GemRecord,
  LevelBracket,
  MetaVersion,
  PassiveTreeData,
  UniqueRecord,
} from './types';
import {
  DashboardTabKey,
  fetchServerViewState,
  loadLocalViewState,
  saveLocalViewState,
} from './utils/viewStateStorage';
import { getDesktopBridge } from './utils/desktopBridge';
import { HeaderBar } from './components/HeaderBar';
import { OverlaySettings } from './components/OverlaySettings';
import { ClassSelectorStrip } from './components/ClassSelectorStrip';
import { LevelProgressionBar } from './components/LevelProgressionBar';
import { PassiveTreeCanvas } from './components/PassiveTreeCanvas';
import { SkillGemLinksPanel } from './components/SkillGemLinksPanel';
import { LootPanel, useLoot } from './components/LootPanel';
import { EquipmentGuidePanel } from './components/EquipmentGuidePanel';
import { SynergyLabPanel } from './components/SynergyLabPanel';
import { ActQuestsPanel, getActIdForLevel } from './components/ActQuestsPanel';
import { VersionSyncModal } from './components/VersionSyncModal';
import { createLevelGuide, pointsAt, stageAt } from './utils/playerLeveling.mjs';

const VALID_TABS: DashboardTabKey[] = ['split', 'skills', 'tree', 'gear', 'loot', 'synergy', 'quests'];

export function App() {
  const [initialView] = useState(() => loadLocalViewState());

  const [meta, setMeta] = useState<MetaVersion | null>(null);
  const [brackets, setBrackets] = useState<LevelBracket[]>([]);
  const [builds, setBuilds] = useState<ClassBuild[]>([]);
  const [tree, setTree] = useState<PassiveTreeData | null>(null);
  const [gems, setGems] = useState<GemRecord[]>([]);
  const [gemIndex,setGemIndex]=useState<Record<string,GemRecord>>({});
  const [uniques, setUniques] = useState<UniqueRecord[]>([]);
  const [actQuests, setActQuests] = useState<ActQuestGuideData | null>(null);
  const [completedQuestsByBuild, setCompletedQuestsByBuild] = useState<Record<string, string[]>>(
    () => initialView.completedQuestsByBuild || {}
  );
  const [ownedSkillsByBuild, setOwnedSkillsByBuild] = useState<Record<string, string[]>>(
    () => initialView.ownedSkillsByBuild || {}
  );
  const [completedAscTierByBuild, setCompletedAscTierByBuild] = useState<Record<string, number>>(
    () => initialView.completedAscTierByBuild || {}
  );
  const [disabledAscSkillsByBuild, setDisabledAscSkillsByBuild] = useState<Record<string, string[]>>(
    () => initialView.disabledAscSkillsByBuild || {}
  );
  const [questFilterAct, setQuestFilterAct] = useState<string>(() => initialView.questFilterAct || 'all');
  const [questHideCompleted, setQuestHideCompleted] = useState<boolean>(() =>
    Boolean(initialView.questHideCompleted)
  );

  const [selectedBuildId, setSelectedBuildId] = useState<string>(initialView.selectedBuildId || '');
  const [lastBuildByClass, setLastBuildByClass] = useState<Record<string, string>>(
    () => initialView.lastBuildByClass || {}
  );
  const [guideLevel, setCharacterLevel] = useState<number>(() => {
    const lv = initialView.characterLevel;
    return typeof lv === 'number' && lv >= 1 && lv <= 95 ? lv : 2;
  });
  const loot = useLoot(builds, selectedBuildId, initialView.loot, uniques);
  const [activeTab, setActiveTab] = useState<DashboardTabKey>(() => {
    return initialView.activeTab && VALID_TABS.includes(initialView.activeTab)
      ? initialView.activeTab
      : 'split';
  });
  const [showEnglishSub, setShowEnglishSub] = useState<boolean>(Boolean(initialView.showEnglishSub));
  const [syncing, setSyncing] = useState<boolean>(false);
  const [reloading, setReloading] = useState<boolean>(false);
  const [liveConnected, setLiveConnected] = useState<boolean>(false);
  const [showVersionModal, setShowVersionModal] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const restoredScrollRef = useRef<boolean>(false);
  const pendingScrollYRef = useRef<number>(typeof initialView.scrollY === 'number' ? initialView.scrollY : 0);
  const syncingRef = useRef<boolean>(false);
  syncingRef.current = syncing;

  useEffect(() => {
    let alive = true;
    async function loadInitial() {
      try {
        const bootRes = await fetch('/api/bootstrap');
        const boot = await bootRes.json();
        if (!alive) return;
        setMeta(boot.meta);
        setBrackets(boot.levelBrackets || []);
        setActQuests(boot.actQuests || null);
        const bootBuilds: ClassBuild[] = boot.builds || [];
        setBuilds(bootBuilds);

        const local = loadLocalViewState();
        const hasValidLocal = Boolean(
          local.selectedBuildId && bootBuilds.some((b) => b.id === local.selectedBuildId)
        );
        if (hasValidLocal) {
          setSelectedBuildId(local.selectedBuildId!);
          if (local.lastBuildByClass && typeof local.lastBuildByClass === 'object') {
            setLastBuildByClass(local.lastBuildByClass);
          }
        } else {
          const srv = await fetchServerViewState();
          if (!alive) return;
          if (srv?.selectedBuildId && bootBuilds.some((b) => b.id === srv.selectedBuildId)) {
            if (srv.loot) loot.restore(srv.loot);
            setSelectedBuildId(srv.selectedBuildId);
            if (srv.lastBuildByClass && typeof srv.lastBuildByClass === 'object') {
              setLastBuildByClass(srv.lastBuildByClass);
            }
            if (typeof srv.characterLevel === 'number' && srv.characterLevel >= 1 && srv.characterLevel <= 95) {
              setCharacterLevel(srv.characterLevel);
            }
            if (srv.activeTab && VALID_TABS.includes(srv.activeTab)) {
              setActiveTab(srv.activeTab);
            }
            if (typeof srv.showEnglishSub === 'boolean') {
              setShowEnglishSub(srv.showEnglishSub);
            }
            if (srv.completedQuestsByBuild && typeof srv.completedQuestsByBuild === 'object') {
              setCompletedQuestsByBuild(srv.completedQuestsByBuild);
            }
            if (srv.ownedSkillsByBuild && typeof srv.ownedSkillsByBuild === 'object') {
              setOwnedSkillsByBuild(srv.ownedSkillsByBuild);
            }
            if (srv.completedAscTierByBuild && typeof srv.completedAscTierByBuild === 'object') {
              setCompletedAscTierByBuild(srv.completedAscTierByBuild);
            }
            if (srv.disabledAscSkillsByBuild && typeof srv.disabledAscSkillsByBuild === 'object') {
              setDisabledAscSkillsByBuild(srv.disabledAscSkillsByBuild);
            }
            if (typeof srv.questFilterAct === 'string') {
              setQuestFilterAct(srv.questFilterAct);
            }
            if (typeof srv.questHideCompleted === 'boolean') {
              setQuestHideCompleted(srv.questHideCompleted);
            }
            if (typeof srv.scrollY === 'number') {
              pendingScrollYRef.current = srv.scrollY;
            }
          } else if (bootBuilds.length > 0) {
            setSelectedBuildId(bootBuilds[0].id);
          }
        }

        // Load tree, gems, uniques in background
        const [treeRes, gemsRes, uniqRes] = await Promise.all([
          fetch('/api/tree').then((r) => r.json()),
          fetch('/api/gems').then((r) => r.json()),
          fetch('/api/uniques').then((r) => r.json()),
        ]);
        if (!alive) return;
        setTree(treeRes);
        setGems(gemsRes.list || []);
        setGemIndex(gemsRes.byId || {});
        setUniques(uniqRes.list || []);
      } catch (err: any) {
        if (alive) setErrorMsg(`초기 데이터를 불러오지 못했습니다: ${err?.message || err}`);
      }
    }
    loadInitial();
    return () => {
      alive = false;
    };
  }, []);

  // Persist primary dashboard selection whenever it changes
  useEffect(() => {
    if (!selectedBuildId) return;
    saveLocalViewState({
      selectedBuildId,
      lastBuildByClass,
      characterLevel:guideLevel,
      loot:loot.settings,
      activeTab,
      showEnglishSub,
      completedQuestsByBuild,
      ownedSkillsByBuild,
      completedAscTierByBuild,
      disabledAscSkillsByBuild,
      questFilterAct,
      questHideCompleted,
    });
  }, [
    selectedBuildId,
    lastBuildByClass,
    guideLevel,
    loot.settings,
    activeTab,
    showEnglishSub,
    completedQuestsByBuild,
    ownedSkillsByBuild,
    completedAscTierByBuild,
    disabledAscSkillsByBuild,
    questFilterAct,
    questHideCompleted,
  ]);

  // Save scroll position (debounced) & restore saved scroll position once content renders
  useEffect(() => {
    let scrollTimer: number | null = null;
    const onScroll = () => {
      if (scrollTimer !== null) window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        saveLocalViewState({ scrollY: Math.round(window.scrollY) });
      }, 300);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (scrollTimer !== null) window.clearTimeout(scrollTimer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (restoredScrollRef.current || builds.length === 0 || !selectedBuildId) return;
    restoredScrollRef.current = true;
    const targetY = pendingScrollYRef.current;
    if (targetY > 0) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, behavior: 'auto' });
      });
    }
  }, [builds.length, selectedBuildId]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((cur) => (cur === msg ? null : cur));
    }, 5500);
  }, []);

  const fetchAllDatasets = useCallback(async () => {
    const [boot, treeRes, gemsRes, uniqRes] = await Promise.all([
      fetch('/api/bootstrap', { cache: 'no-store' }).then((r) => r.json()),
      fetch('/api/tree', { cache: 'no-store' }).then((r) => r.json()),
      fetch('/api/gems', { cache: 'no-store' }).then((r) => r.json()),
      fetch('/api/uniques', { cache: 'no-store' }).then((r) => r.json()),
    ]);
    if (boot?.meta) setMeta(boot.meta);
    if (boot?.levelBrackets) setBrackets(boot.levelBrackets);
    if (boot?.actQuests) setActQuests(boot.actQuests);
    if (Array.isArray(boot?.builds)) {
      setBuilds(boot.builds);
      setSelectedBuildId((cur) =>
        cur && boot.builds.some((b: ClassBuild) => b.id === cur) ? cur : boot.builds[0]?.id || ''
      );
    }
    if (treeRes) setTree(treeRes);
    if (gemsRes?.list) setGems(gemsRes.list);
    if (gemsRes?.byId) setGemIndex(gemsRes.byId);
    if (uniqRes?.list) setUniques(uniqRes.list);
    return boot?.meta as MetaVersion | undefined;
  }, []);

  const handleReloadData = useCallback(async () => {
    setReloading(true);
    try {
      const res = await fetch('/api/reload', { method: 'POST' });
      const data = await res.json();
      if (!data.ok) {
        showToast(data.error || '데이터 다시 불러오기에 실패했습니다.');
        return;
      }
      if (data.meta) setMeta(data.meta);
      if (data.levelBrackets) setBrackets(data.levelBrackets);
      if (data.actQuests) setActQuests(data.actQuests);
      if (Array.isArray(data.builds)) {
        setBuilds(data.builds);
        setSelectedBuildId((cur) =>
          cur && data.builds.some((b: ClassBuild) => b.id === cur) ? cur : data.builds[0]?.id || ''
        );
      }
      if (data.tree) setTree(data.tree);
      if (data.gems?.list) setGems(data.gems.list);
      if (data.gems?.byId) setGemIndex(data.gems.byId);
      if (data.uniques?.list) setUniques(data.uniques.list);
      showToast(`로컬 데이터 새로고침 완료 · v${data.meta?.gameVersion || ''} (${data.meta?.baselineDate || ''} 기준)`);
    } catch (err: any) {
      showToast(`데이터 새로고침 실패: ${err?.message || err}`);
    } finally {
      setReloading(false);
    }
  }, [showToast]);

  const handleSync = useCallback(async () => {
    if (syncingRef.current) return;
    setSyncing(true);
    try {
      const res = await fetch('/api/sync', { method: 'POST' });
      const data = await res.json();
      if (!data.ok) {
        showToast(data.error || '동기화 중 오류가 발생했습니다.');
        return;
      }
      setMeta(data.meta);
      setBuilds(data.builds || []);
      setTree(data.tree);
      setGems(data.gems?.list || []);
      setGemIndex(data.gems?.byId || {});
      setUniques(data.uniques?.list || []);
      showToast(
        `동기화 완료 · v${data.meta.gameVersion} (${data.meta.baselineDate} 기준) — ${data.meta.lastSyncDiff?.[0] || ''}`
      );
    } catch (err: any) {
      showToast(`동기화 실패: ${err?.message || err}`);
    } finally {
      setSyncing(false);
    }
  }, [showToast]);

  // Live SSE listener: auto-refresh dashboard whenever data/cache JSON changes after crawling/editing
  useEffect(() => {
    let closed = false;
    let source: EventSource | null = null;
    let reconnectTimer: number | null = null;

    const connect = () => {
      if (closed) return;
      try {
        source = new EventSource('/api/events');
      } catch {
        setLiveConnected(false);
        return;
      }

      source.addEventListener('connected', () => {
        if (!closed) setLiveConnected(true);
      });

      source.addEventListener('recommendations', async () => {
        try {
          const boot = await fetch('/api/bootstrap',{cache:'no-store'}).then(r=>r.json());
          if (!closed && boot.ok) {
            setBuilds(boot.builds);
            setSelectedBuildId(current=>boot.builds.some((b:ClassBuild)=>b.id===current)?current:boot.builds[0]?.id || '');
          }
        } catch { /* Keep the current selection during a connection loss. */ }
      });

      source.addEventListener('sync-status', (ev) => {
        if (closed) return;
        try {
          const payload = JSON.parse((ev as MessageEvent).data);
          if (typeof payload.isSyncing === 'boolean') {
            setSyncing(payload.isSyncing);
          }
        } catch {
          // ignore
        }
      });

      source.addEventListener('data-updated', async (ev) => {
        if (closed) return;
        try {
          const payload = JSON.parse((ev as MessageEvent).data);
          // Skip redundant full refetch when this same tab just initiated /api/sync or /api/reload
          if (payload.reason === 'sync' && syncingRef.current) return;
          if (payload.reason === 'manual-reload') return;
          const nextMeta = await fetchAllDatasets();
          const changed = Array.isArray(payload.changedFiles) && payload.changedFiles.length > 0
            ? ` (${payload.changedFiles.join(', ')})`
            : '';
          showToast(
            `데이터 변경 감지 · 자동 새로고침 완료 · v${nextMeta?.gameVersion || payload.meta?.gameVersion || ''}${changed}`
          );
        } catch {
          // Keep current state intact if a transient reload error occurs
        }
      });

      source.onerror = () => {
        if (closed) return;
        setLiveConnected(false);
        if (source) {
          source.close();
          source = null;
        }
        if (reconnectTimer === null) {
          reconnectTimer = window.setTimeout(() => {
            reconnectTimer = null;
            connect();
          }, 3000);
        }
      };
    };

    connect();
    return () => {
      closed = true;
      if (reconnectTimer !== null) window.clearTimeout(reconnectTimer);
      if (source) source.close();
    };
  }, [fetchAllDatasets, showToast]);

  const [settingsOpen,setSettingsOpen] = useState(false);
  useEffect(() => {
    const desktop = getDesktopBridge();
    if (!desktop) return;
    return desktop.onMenuAction((action) => {
      if (action === 'settings') setSettingsOpen(true);
      else if (action === 'reload-data') {
        handleReloadData();
      } else if (action === 'sync-data') {
        handleSync();
      }
    });
  }, [handleReloadData, handleSync]);

  const handleSelectBuild = (buildId: string) => {
    setSelectedBuildId(buildId);
    const found = builds.find((b) => b.id === buildId);
    if (found) {
      setLastBuildByClass((prev) => ({ ...prev, [found.classId]: buildId }));
    }
  };

  const rawBuild=builds.find(b=>b.id===selectedBuildId) || builds[0] || null;
  const customAscTier=rawBuild ? completedAscTierByBuild[rawBuild.id] : undefined;
  const manualLevel=(rawBuild?.player || rawBuild?.prediction) && typeof customAscTier==='number'?guideLevel:undefined;
  const selectedBuild = useMemo(
    () => createLevelGuide(rawBuild,tree,gemIndex,brackets,uniques,
      manualLevel!=null && customAscTier!=null?{level:manualLevel,tier:customAscTier}:undefined),
    [rawBuild,tree,gemIndex,brackets,uniques,manualLevel,customAscTier]
  );

  const characterLevel=guideLevel;
  const activeBracket = useMemo(() => {
    return (
      brackets.find((b) => characterLevel >= b.minLevel && characterLevel <= b.maxLevel) ||
      brackets[brackets.length - 1]
    );
  }, [brackets, characterLevel]);

  const activeStage = useMemo(()=>stageAt(selectedBuild,characterLevel,activeBracket),
    [selectedBuild,characterLevel,activeBracket]);

  const mainPointsAllocated = useMemo(() => {
    if (!selectedBuild) return 0;
    if (selectedBuild.player || selectedBuild.prediction) return pointsAt(selectedBuild.treePath.orderedMainNodes.length,characterLevel);
    return Math.min(
      selectedBuild.treePath.orderedMainNodes.length,
      Math.max(1, Math.round((characterLevel - 1) * 1.22))
    );
  }, [selectedBuild, characterLevel]);

  const currentBuildCompletedQuests = useMemo(() => {
    if (!selectedBuild) return [];
    return completedQuestsByBuild[selectedBuild.id] || [];
  }, [completedQuestsByBuild, selectedBuild]);

  useEffect(() => getDesktopBridge()?.onComplete((id,quest) => {
    setCompletedQuestsByBuild(prev => {
      const done = prev[id] || [];
      return done.includes(quest) ? prev : {...prev,[id]:[...done,quest]};
    });
  }), []);

  useEffect(() => {
    if (!selectedBuild || !activeStage || ((selectedBuild.player || selectedBuild.prediction) && !selectedBuild.progression)) return;
    getDesktopBridge()?.guideState({
      id:selectedBuild.id, build:selectedBuild.ascendancyNameKo, level:characterLevel,
      loot:loot.items, prices:loot.prices, threshold:loot.threshold, market:loot.market,
      gear:activeStage.equipment?.map(eq=>({...eq,uniqueDetails:eq.available?eq.uniqueDetails:[]})) ?? selectedBuild.equipmentSlots, gearAdvice:activeStage.gearAdvice,
      act:Number(getActIdForLevel(characterLevel).replace('act','')) || 7,
      completed:currentBuildCompletedQuests,
      gems:activeStage.skillLinks.filter(l=>l.sourceType==='skill_gem').map(l=>[
        l.active.nameKo+' · '+l.active.craftingLevel+'등급부터 (Lv.'+l.active.reqCharLevel+')',
        [l.levelUpBadgeKo, l.supports.map(s=>s.nameKo).join(' · ')].filter(Boolean).join(' / ')
      ])
    });
  },[selectedBuild,activeStage,characterLevel,currentBuildCompletedQuests,loot.items,loot.prices,loot.threshold,loot.market]);

  const handleToggleQuest = (questId: string) => {
    if (!selectedBuild) return;
    setCompletedQuestsByBuild((prev) => {
      const cur = prev[selectedBuild.id] || [];
      const exists = cur.includes(questId);
      const nextList = exists ? cur.filter((id) => id !== questId) : [...cur, questId];
      return { ...prev, [selectedBuild.id]: nextList };
    });
  };

  const handleResetBuildQuests = () => {
    if (!selectedBuild) return;
    setCompletedQuestsByBuild((prev) => ({ ...prev, [selectedBuild.id]: [] }));
  };

  const currentBuildOwnedSkills = useMemo(() => {
    if (!selectedBuild) return undefined;
    return ownedSkillsByBuild[selectedBuild.id];
  }, [ownedSkillsByBuild, selectedBuild]);

  const handleSetOwnedSkills = (nextList: string[] | null) => {
    if (!selectedBuild) return;
    setOwnedSkillsByBuild((prev) => {
      if (nextList === null) {
        const copy = { ...prev };
        delete copy[selectedBuild.id];
        return copy;
      }
      return { ...prev, [selectedBuild.id]: nextList };
    });
  };

  const autoAscTier = useMemo(() => {
    if (characterLevel < 22) return 0;
    if (characterLevel < 38) return 1;
    if (characterLevel < 55) return 2;
    if (characterLevel < 75) return 3;
    return 4;
  }, [characterLevel]);

  const effectiveAscTier = typeof customAscTier === 'number' ? customAscTier : autoAscTier;
  const ascPointsAllocated = (selectedBuild?.player || selectedBuild?.prediction) ? Math.min(selectedBuild.treePath.orderedAscNodes.length,effectiveAscTier*2) : effectiveAscTier * 2;
  const currentBuildDisabledAscSkills = useMemo(() => {
    if (!selectedBuild) return [];
    return disabledAscSkillsByBuild[selectedBuild.id] || [];
  }, [disabledAscSkillsByBuild, selectedBuild]);

  const handleSetAscTier = (nextTier: number | null) => {
    if (!selectedBuild) return;
    setCompletedAscTierByBuild((prev) => {
      if (nextTier === null) {
        const copy = { ...prev };
        delete copy[selectedBuild.id];
        return copy;
      }
      return { ...prev, [selectedBuild.id]: nextTier };
    });
  };

  const handleToggleAscSkill = (skillNameKo: string) => {
    if (!selectedBuild) return;
    setDisabledAscSkillsByBuild((prev) => {
      const cur = prev[selectedBuild.id] || [];
      const exists = cur.includes(skillNameKo);
      const next = exists ? cur.filter((n) => n !== skillNameKo) : [...cur, skillNameKo];
      return { ...prev, [selectedBuild.id]: next };
    });
  };

  const handleResetDisabledAscSkills = () => {
    if (!selectedBuild) return;
    setDisabledAscSkillsByBuild((prev) => {
      if (!prev[selectedBuild.id]?.length) return prev;
      const copy = { ...prev };
      delete copy[selectedBuild.id];
      return copy;
    });
  };

  if (errorMsg) {
    return (
      <div className="app-shell">
        <div className="poe-panel" style={{ padding: 28, color: '#fca5a5' }}>
          <h2>데이터 로드 오류</h2>
          <p>{errorMsg}</p>
        </div>
      </div>
    );
  }

  if (!selectedBuild || !activeStage || ((selectedBuild.player || selectedBuild.prediction) && !selectedBuild.progression)) {
    return (
      <div className="app-shell">
        <div className="poe-panel" style={{ padding: 40, textAlign: 'center', color: '#ebd08b' }}>
          PoE 2 1.0 마스터 빌드 대시보드를 불러오는 중입니다...
        </div>
      </div>
    );
  }

  return (
    <div className={activeTab === 'split' ? 'app-shell app-shell-wide' : 'app-shell'}>
      {settingsOpen && <OverlaySettings close={()=>setSettingsOpen(false)}/>}
      <HeaderBar
        onSettings={()=>setSettingsOpen(true)}
        meta={meta}
        syncing={syncing}
        reloading={reloading}
        liveConnected={liveConnected}
        showEnglishSub={showEnglishSub}
        onToggleEnglishSub={() => setShowEnglishSub((v) => !v)}
        onReloadData={handleReloadData}
        onSync={handleSync}
        onOpenVersionModal={() => setShowVersionModal(true)}
      />

      <ClassSelectorStrip
        builds={builds}
        selectedId={selectedBuild.id}
        lastBuildByClass={lastBuildByClass}
        showEnglishSub={showEnglishSub}
        onSelect={handleSelectBuild}
      />

      {/* Build Overview Hero */}
      <section className="poe-panel hero-grid">
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <span className="badge-tier" style={{ fontSize: 12 }}>
              {selectedBuild.recommendation ? (selectedBuild.recommendation.variant?'같은 조합의 다른 세팅':`직업 내 ${selectedBuild.recommendation.rank}위`)+' · '+selectedBuild.recommendation.score+'점' : '기본 가이드'}
            </span>
            {selectedBuild.archetypeBadgeKo && (
              <span className="archetype-pill" style={{ fontSize: 11.5, padding: '2px 8px' }}>
                {selectedBuild.archetypeBadgeKo}
              </span>
            )}
            {selectedBuild.isNew10 && <span className="badge-new">1.0 정식 신규 직업</span>}
            <span style={{ fontSize: 12.5, color: '#38bdf8', fontWeight: 600 }}>
              {selectedBuild.classNameKo} · {selectedBuild.ascendancyNameKo}
              {showEnglishSub ? ` (${selectedBuild.ascendancyNameEn})` : ''}
            </span>
          </div>

          <h2 className="font-display" style={{ margin: 0, fontSize: 21, color: '#ebd08b' }}>
            {selectedBuild.buildTitleKo}
          </h2>
          {showEnglishSub && (
            <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{selectedBuild.buildTitleEn}</div>
          )}

          <p style={{ margin: '10px 0 0', fontSize: 13.5, lineHeight: 1.6, color: '#e2e8f0' }}>
            {selectedBuild.summaryKo}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
            {selectedBuild.playstyleTags.map((tag, i) => (
              <span
                key={i}
                style={{
                  fontSize: 11.5,
                  padding: '3px 9px',
                  borderRadius: 999,
                  background: 'rgba(200, 164, 93, 0.13)',
                  border: '1px solid rgba(200, 164, 93, 0.35)',
                  color: '#ebd08b',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}>
          {selectedBuild.player ? <div className="rank-detail">
            <strong>Lv.{characterLevel} 자동 육성 가이드 · 원본 Lv.{selectedBuild.player.level}</strong>
            <p>{activeStage.questFocus}</p>
            <p>공개 PoB의 최종 세팅에서 추정한 순서입니다. 퀘스트와 전직 진행에 따라 실제 포인트가 달라질 수 있습니다.</p>
            <a href={selectedBuild.player.url} target="_blank" rel="noopener noreferrer">PoB 원본 ↗</a>
            {selectedBuild.player.inferred && <p>목록 제목과 달라 PoB에서 선택된 주력 스킬과 보조 연결을 기준으로 분류했습니다.</p>}
            {selectedBuild.player.video && <VideoLink href={selectedBuild.player.video}>관련 영상</VideoLink>}
            <a href={selectedBuild.player.index} target="_blank" rel="noopener noreferrer">수집 목록 ↗</a>
          </div> : selectedBuild.prediction ? <div className="rank-detail">
            <strong style={{color:'#6ee7b7'}}>자체 예측 · {selectedBuild.prediction.weapon} · 패치 {selectedBuild.recommendation?.version}</strong>
            <p>{selectedBuild.summaryKo}</p>
            <p>{selectedBuild.prediction.template}의 패시브 경로를 사용합니다. 주력기 {selectedBuild.prediction.skills}종에서 패시브 경로별 보조 조합 {selectedBuild.prediction.tested.toLocaleString()}건을 비교했습니다.</p>
            <details open><summary>종결 보조젬을 선택한 이유</summary>
              {selectedBuild.prediction.reasons.map(s=><div key={s}>{s}</div>)}
            </details>
            <p>보조젬 비용 배율 {selectedBuild.prediction.cost}% · 젬 20레벨 예상 마나 {selectedBuild.prediction.mana ?? '미확인'}</p>
            <p>같은 전직·주력기의 공개 PoB {selectedBuild.recommendation?.matching ?? 0}건 · 장비와 보조젬은 자체 예측입니다. 요구 능력치와 발동 조건은 게임에서 확인하세요.</p>
          </div> : selectedBuild.ratings ? <>
          <small style={{color:'#94a3b8'}}>기존 가이드 평가 · 자동 순위 계산에서 제외</small>
          <div className="rating-row">
            {[
              { label: '맵핑 속도', val: selectedBuild.ratings.clear },
              { label: '보스 화력', val: selectedBuild.ratings.boss },
              { label: '생존 내구', val: selectedBuild.ratings.survival },
              { label: '스타터 친화', val: selectedBuild.ratings.starterFriendly },
            ].map((r) => (
              <div key={r.label} className="rating-box">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
                  <span style={{ color: '#94a3b8' }}>{r.label}</span>
                  <strong style={{ color: '#ebd08b' }}>{r.val}/10</strong>
                </div>
                <div className="rating-track">
                  <div className="rating-fill" style={{ width: `${r.val * 10}%` }} />
                </div>
              </div>
            ))}
          </div>

          </> : selectedBuild.id==='huntress-spiritwalker-rake' && <div className="rank-detail">
            <strong>커스텀 육성 가이드 · 출혈과 반려수</strong>
            <p>갈퀴질 사용 사례를 참고한 조합입니다. 순위 계산에는 앱이 수집한 표본만 사용합니다.</p>
            <a href="https://poe.ninja/ko/poe2/builds/conquerorsofwraeclast?skills=Rake" target="_blank" rel="noopener noreferrer">갈퀴질 사용 사례 ↗</a>
            <a href="https://poe2db.tw/kr/Blood_Hunt" target="_blank" rel="noopener noreferrer">피의 사냥 효과 ↗</a>
          </div>}
          <div className="poe-card" style={{ padding: '10px 12px', fontSize: 12.5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
              <span style={{ fontWeight: 700, color: '#34d399', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Award size={14} /> {selectedBuild.player ? '공개 PoB 패시브 · 무기 세트 포함' : '핵심 패시브 경로 자동 검증 완료'}
              </span>
              <span style={{ color: '#94a3b8', fontSize: 11.5 }}>
                본트리 {selectedBuild.treePath.validation.mainPointCount}P · 전직 {selectedBuild.treePath.validation.ascPointCount}P
              </span>
            </div>
            <div style={{ color: '#cbd5e1', fontSize: 12 }}>
              {selectedBuild.progression && <p style={{color:'#fbbf24'}}>경로 연결용 추가 {selectedBuild.treePath.added?.length}개 · 연결·선택 조건 등으로 제외 {selectedBuild.treePath.skipped?.length}개</p>}
              시너지 핵심:{' '}
              {selectedBuild.synergyPillars.map((p) => p.title.replace(/^\d+\.\s*/, '')).join(' · ')}
            </div>
          </div>
        </div>
      </section>

      <LevelProgressionBar
        brackets={brackets}
        selectedBracketId={activeBracket?.id || 'act1'}
        characterLevel={characterLevel}
        mainPointsAllocated={mainPointsAllocated}
        ascPointsAllocated={ascPointsAllocated}
        onSelectBracket={(br) => setCharacterLevel(br.defaultLevel)}
        onChangeLevel={(lvl) => setCharacterLevel(lvl)}
        onOpenQuests={() => {
          setQuestFilterAct(getActIdForLevel(characterLevel));
          setActiveTab('quests');
        }}
      />

      {/* Main Content Tabs */}
      <nav className="tab-bar" aria-label="가이드 섹션 선택">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'split' ? 'active' : ''}`}
          onClick={() => setActiveTab('split')}
        >
          <Columns2 size={15} />
          스킬 · 패시브 트리 분할 보기 ({activeBracket?.label} · {mainPointsAllocated}P+{ascPointsAllocated}P)
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'skills' ? 'active' : ''}`}
          onClick={() => setActiveTab('skills')}
        >
          <Flame size={15} />
          스킬 · 보조젬 · 정신력 ({activeBracket?.label})
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'tree' ? 'active' : ''}`}
          onClick={() => setActiveTab('tree')}
        >
          <GitFork size={15} />
          인게임 패시브 스킬 트리 ({mainPointsAllocated}P + 전직 {ascPointsAllocated}P)
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'gear' ? 'active' : ''}`}
          onClick={() => setActiveTab('gear')}
        >
          <Shield size={15} />
          부위별 장비 가이드
        </button>
        <button type="button" className={'tab-btn '+(activeTab==='loot'?'active':'')} onClick={()=>setActiveTab('loot')}>
          <Award size={15}/> 아이템 감정 · 필터
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'synergy' ? 'active' : ''}`}
          onClick={() => setActiveTab('synergy')}
        >
          <FlaskConical size={15} />
          시너지 구조 & 커스텀 조합 검증실
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'quests' ? 'active' : ''}`}
          onClick={() => setActiveTab('quests')}
        >
          <ScrollText size={15} />
          액트별 필수 퀘스트 · 영구 보상 ({currentBuildCompletedQuests.length}/{actQuests?.totals.totalItems || 33})
        </button>
      </nav>

      {/* Tab Content */}
      <main>
        {activeTab === 'split' && (
          <div className="split-workspace">
            <section className="split-pane-skills">
              <div className="poe-panel split-pane-header">
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13.5, fontWeight: 700, color: '#ebd08b' }}>
                  <Flame size={15} color="#ebd08b" />
                  스킬 · 보조젬 · 정신력 ({activeBracket?.label})
                </div>
                <button
                  type="button"
                  className="poe-btn-ghost"
                  style={{ padding: '4px 9px', fontSize: 11.5 }}
                  onClick={() => setActiveTab('skills')}
                >
                  <Maximize2 size={12} />
                  크게 보기
                </button>
              </div>
              <SkillGemLinksPanel
                build={selectedBuild}
                stage={activeStage}
                characterLevel={characterLevel}
                gems={gems}
                showEnglishSub={showEnglishSub}
                ownedSkills={currentBuildOwnedSkills}
                onSetOwnedSkills={handleSetOwnedSkills}
                ascTier={effectiveAscTier}
                autoAscTier={autoAscTier}
                isCustomAscTier={customAscTier !== undefined}
                onSetAscTier={handleSetAscTier}
                disabledAscSkills={currentBuildDisabledAscSkills}
                onToggleAscSkill={handleToggleAscSkill}
                onResetDisabledAscSkills={handleResetDisabledAscSkills}
              />
            </section>

            <section className="split-pane-tree">
              <div className="poe-panel split-pane-header">
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13.5, fontWeight: 700, color: '#ebd08b' }}>
                  <GitFork size={15} color="#38bdf8" />
                  인게임 패시브 스킬 트리 ({mainPointsAllocated}P + 전직 {ascPointsAllocated}P)
                </div>
                <button
                  type="button"
                  className="poe-btn-ghost"
                  style={{ padding: '4px 9px', fontSize: 11.5 }}
                  onClick={() => setActiveTab('tree')}
                >
                  <Maximize2 size={12} />
                  크게 보기
                </button>
              </div>
              <PassiveTreeCanvas
                tree={tree}
                build={selectedBuild}
                brackets={brackets}
                characterLevel={characterLevel}
                activeBracket={activeBracket}
                mainPointsAllocated={mainPointsAllocated}
                ascPointsAllocated={ascPointsAllocated}
                showEnglishSub={showEnglishSub}
                compactLayout
              />
            </section>
          </div>
        )}
        {activeTab === 'skills' && (
          <SkillGemLinksPanel
            build={selectedBuild}
            stage={activeStage}
            characterLevel={characterLevel}
            gems={gems}
            showEnglishSub={showEnglishSub}
            ownedSkills={currentBuildOwnedSkills}
            onSetOwnedSkills={handleSetOwnedSkills}
            ascTier={effectiveAscTier}
            autoAscTier={autoAscTier}
            isCustomAscTier={customAscTier !== undefined}
            onSetAscTier={handleSetAscTier}
            disabledAscSkills={currentBuildDisabledAscSkills}
            onToggleAscSkill={handleToggleAscSkill}
            onResetDisabledAscSkills={handleResetDisabledAscSkills}
          />
        )}
        {activeTab === 'tree' && (
          <PassiveTreeCanvas
            tree={tree}
            build={selectedBuild}
            brackets={brackets}
            characterLevel={characterLevel}
            activeBracket={activeBracket}
            mainPointsAllocated={mainPointsAllocated}
            ascPointsAllocated={ascPointsAllocated}
            showEnglishSub={showEnglishSub}
          />
        )}
        {activeTab === 'gear' && (
          <EquipmentGuidePanel build={selectedBuild} stage={activeStage} level={characterLevel} showEnglishSub={showEnglishSub} />
        )}
        {activeTab === 'loot' && <LootPanel {...loot}/>}
        {activeTab === 'synergy' && (
          <SynergyLabPanel
            key={selectedBuild.id}
            build={selectedBuild}
            characterLevel={characterLevel}
            gems={gems}
            uniques={uniques}
            showEnglishSub={showEnglishSub}
          />
        )}
        {activeTab === 'quests' && (
          <ActQuestsPanel
            guide={actQuests}
            build={selectedBuild}
            characterLevel={characterLevel}
            showEnglishSub={showEnglishSub}
            completedIds={currentBuildCompletedQuests}
            selectedAct={questFilterAct}
            hideCompleted={questHideCompleted}
            onToggleQuest={handleToggleQuest}
            onSelectAct={(actId) => setQuestFilterAct(actId)}
            onToggleHideCompleted={() => setQuestHideCompleted((v) => !v)}
            onResetBuildQuests={handleResetBuildQuests}
          />
        )}
      </main>

      {showVersionModal && (
        <VersionSyncModal
          meta={meta}
          syncing={syncing}
          onSync={handleSync}
          onClose={() => setShowVersionModal(false)}
        />
      )}

      {toastMsg && <div className="toast-banner">{toastMsg}</div>}
    </div>
  );
}

export default App;
