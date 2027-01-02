import { grantedSockets } from '../utils/playerLeveling.mjs';
import { manaTarget } from './GemInvestment';
import './gemInvestment.css';
import React, { useMemo } from 'react';
import {
  Zap,
  Sparkles,
  ExternalLink,
  RotateCw,
  ShieldAlert,
  Sword,
  Gem,
  CheckCircle2,
  Lock,
  Info,
  ArrowUpCircle,
  PauseCircle,
  CheckSquare,
  Square,
  ArrowRight,
  Lightbulb,
} from 'lucide-react';
import {
  BuildStage,
  ClassBuild,
  GemLevelUpPolicy,
  GemRecord,
  ResolvedAscendancySkill,
  ResolvedSkillLink,
  SpiritSupportPolicy,
} from '../types';
import { buildDynamicCombatCombo, getCombatEngravings } from '../utils/combatComboGuide';

const ACTIVE_TIER_MIN_LEVEL: [number, number][] = [
  [20, 84],
  [19, 80],
  [18, 75],
  [17, 70],
  [16, 66],
  [15, 62],
  [14, 58],
  [13, 52],
  [12, 46],
  [11, 41],
  [10, 36],
  [9, 31],
  [8, 26],
  [7, 22],
  [6, 18],
  [5, 14],
  [4, 10],
  [3, 6],
  [2, 4],
  [1, 1],
];

function getMaxGemTierForLevel(level: number): number {
  for (const [tier, minLv] of ACTIVE_TIER_MIN_LEVEL) {
    if (level >= minLv) return tier;
  }
  return 1;
}

const LEVEL_UP_POLICY_STYLES: Record<
  GemLevelUpPolicy,
  { bg: string; border: string; color: string }
> = {
  priority_upgrade: {
    bg: 'rgba(16, 185, 129, 0.16)',
    border: 'rgba(52, 211, 153, 0.5)',
    color: '#6ee7b7',
  },
  optional_upgrade: {
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.4)',
    color: '#7dd3fc',
  },
  keep_low: {
    bg: 'rgba(100, 116, 139, 0.22)',
    border: 'rgba(148, 163, 184, 0.42)',
    color: '#cbd5e1',
  },
  item_level: {
    bg: 'rgba(245, 158, 11, 0.14)',
    border: 'rgba(245, 158, 11, 0.42)',
    color: '#fcd34d',
  },
};

const SPIRIT_POLICY_STYLES: Record<
  SpiritSupportPolicy,
  { bg: string; border: string; color: string }
> = {
  do_not_slot_yet: {
    bg: 'rgba(239, 68, 68, 0.16)',
    border: 'rgba(248, 113, 113, 0.45)',
    color: '#fca5a5',
  },
  optional: {
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.4)',
    color: '#7dd3fc',
  },
  recommended: {
    bg: 'rgba(16, 185, 129, 0.16)',
    border: 'rgba(52, 211, 153, 0.45)',
    color: '#6ee7b7',
  },
  meta_skill: {
    bg: 'rgba(168, 85, 247, 0.16)',
    border: 'rgba(192, 132, 252, 0.45)',
    color: '#d8b4fe',
  },
};

interface SkillGemLinksPanelProps {
  build: ClassBuild;
  stage: BuildStage;
  characterLevel: number;
  gems: GemRecord[];
  showEnglishSub: boolean;
  ownedSkills?: string[];
  onSetOwnedSkills?: (next: string[] | null) => void;
  ascTier?: number;
  autoAscTier?: number;
  isCustomAscTier?: boolean;
  onSetAscTier?: (nextTier: number | null) => void;
  disabledAscSkills?: string[];
  onToggleAscSkill?: (nameKo: string) => void;
  onResetDisabledAscSkills?: () => void;
}

const PlayerProgression: React.FC<SkillGemLinksPanelProps> = (props) => {
  const {build,showEnglishSub,characterLevel}=props;
  if (!(build.player || build.prediction)) return null;
  const guide=build.progression;
  const lineage=new Set(props.gems.filter(g=>g.isLineage).map(g=>g.id));
  const renderGem=(gem:{nameKo:string;nameEn:string;color:string;level?:number})=>
    <span><i className={'gem-dot gem-'+gem.color}/>{gem.nameKo}
      {showEnglishSub && gem.nameEn!==gem.nameKo && ' ('+gem.nameEn+')'}
      {gem.level && gem.level>1 ? ' 젬 Lv.'+gem.level : ''}</span>;
  return <section className="poe-panel rank-detail" style={{padding:15}}>
    {guide && <>
      <details open>
        <summary>육성 중 주력기와 보조 젬 교체 순서</summary>
        {guide.steps.filter((step,i,steps)=>{
          const key=(s:typeof step)=>[s.skillLinks[0].active.id,...s.skillLinks[0].supports.map(x=>x.id)].join('/');
          return !i || key(step)!==key(steps[i-1]);
        }).map(step=><div key={step.minLevel} className="player-links">
          <strong style={{color:(step.minLevel||1)<=characterLevel?'#6ee7b7':'#ebd08b'}}>Lv.{step.minLevel}</strong>
          <span>{step.skillLinks[0].active.nameKo}</span>
          {step.skillLinks[0].supports.map(g=><span key={g.id}><i className={'gem-dot gem-'+g.color}/>{g.nameKo}</span>)}
        </div>)}
      </details>
      <h4>주력기 보조 젬 해금 · {guide.schedule[0].name}</h4>
      <div className="player-links">{guide.supportSchedule.map((s,i)=><span key={i} style={{opacity:s.level && s.level<=characterLevel?1:0.7}}>
        <i className={'gem-dot gem-'+s.color}/>{s.name} {s.level?'Lv.'+s.level+'↑ ':''}{s.condition}
      </span>)}</div>
      <p>등급별 최소 레벨입니다. 실제 연결에는 주력기 해금, 소켓과 능력치가 필요합니다. 조건이 맞지 않는 동안은 호환되는 낮은 등급이나 대체 보조 젬을 추천합니다.</p>
      {build.treePath.ascNotables.filter(n=>n.choiceOptions?.length).map(n=>
        <details key={n.id} open>
          <summary>{n.trialTier}차 전직 · {n.name} · {n.choiceGuide?.recommendedLabelKo || '선택 확인 필요'}</summary>
          {n.choiceGuide && <p>{n.choiceGuide.reasonKo}</p>}
          {n.choiceOptions?.map(o=><p key={o.key}>
            <strong>{o.key===n.choiceGuide?.recommendedKey?'추천 · ':''}{o.labelKo}</strong> {o.descriptionKo || o.stats.join(' ')}
          </p>)}
        </details>)}
      <details open><summary>스킬 해금 순서 · 전직 레벨은 예상치</summary>
        {[...guide.schedule].sort((a,b)=>(a.level??999)-(b.level??999)).map((g,i)=><div key={i} className="player-links">
          <strong style={{color:g.level && g.level<=characterLevel?'#6ee7b7':'#fbbf24'}}>{g.level?'Lv.'+g.level:'조건부'}</strong>
          {g.name} {g.condition}
        </div>)}
      </details>
      <details><summary>{build.prediction?'예측한 종결 젬 조합':'원본 PoB의 장착 젬 보기 · Lv.'+build.player?.level}</summary>
        {[...guide.snapshot.skillLinks.map(l=>({gem:l.active,supports:l.supports,inner:l.socketed})),
          ...guide.snapshot.spiritSetup.map(g=>({gem:g,supports:g.supports,inner:undefined}))].map((l,i)=>
          <div className="player-links" key={i}><strong>{renderGem(l.gem)}</strong>
            {l.inner?.map((g,k)=><span key={k}>↳ {renderGem(g)}</span>)}
            {l.supports?.map((g,k)=><span key={k}>— {renderGem(g)} <small>
              {g.id && lineage.has(g.id)?'혈통 · 별도 획득':g.craftingLevel && g.reqCharLevel
                ?'해금 Lv.'+g.reqCharLevel+' · '+g.craftingLevel+'등급':'획득 조건 확인'}
            </small></span>)}</div>)}
      </details>
    </>}
    <p>힘은 빨강, 민첩은 초록, 지능은 파랑입니다. 흰색은 색상 미확인 또는 공용 젬입니다.</p>
  </section>;
};

export const SkillGemLinksPanel: React.FC<SkillGemLinksPanelProps> = (props) => {
  const {
  build,
  stage: currentStage,
  characterLevel,
  gems,
  showEnglishSub,
  ownedSkills,
  onSetOwnedSkills,
  ascTier,
  autoAscTier = 0,
  isCustomAscTier = false,
  onSetAscTier,
  disabledAscSkills,
  onToggleAscSkill,
  onResetDisabledAscSkills,
  } = props;
  const stage = useMemo(() => currentStage.optionalBasic && ownedSkills?.includes(currentStage.optionalBasic.active.nameKo)
    ? {...currentStage, skillLinks:[...currentStage.skillLinks,currentStage.optionalBasic]}
    : currentStage, [currentStage,ownedSkills]);
  const effectiveAscTier = ascTier ?? autoAscTier;
  const companionBuild = ['huntress-spiritwalker-frost','huntress-spiritwalker-rake'].includes(build.id);
  const totalSpiritCost = stage.spiritSetup.reduce((acc, s) => acc + s.cost, 0);
  const baseSpirit = stage.bracket?.baseSpirit ?? 30;
  const extraNeeded = Math.max(0, totalSpiritCost - baseSpirit);
  const maxGemTierNow = getMaxGemTierForLevel(characterLevel);

  const inherentLinks = useMemo(
    () => stage.skillLinks.filter((sl) => sl.sourceType === 'item_inherent' || sl.active.isInherent),
    [stage.skillLinks]
  );

  const stageEngravings = useMemo(
    () =>
      stage.skillLinks
        .filter((sl) => sl.sourceType !== 'item_inherent' && !sl.active.isInherent)
        .sort((a, b) => (a.active.reqCharLevel ?? 1) - (b.active.reqCharLevel ?? 1)),
    [stage.skillLinks]
  );

  const unusedBasicSkills = stage.unusedBasicSkills || [];
  const allStageAscSkills = stage.ascendancySkills || [];
  const unlockedAscSkills = useMemo(
    () => allStageAscSkills.filter((sk) => sk.trialTier <= effectiveAscTier),
    [allStageAscSkills, effectiveAscTier]
  );
  const unlockedActiveAscSkills = useMemo(
    () => unlockedAscSkills.filter((sk) => sk.usageMode === 'active'),
    [unlockedAscSkills]
  );
  const firstLockedAscSkills = useMemo(
    () => allStageAscSkills.filter((sk) => sk.trialTier === 1),
    [allStageAscSkills]
  );

  const stageOrderedLinks = useMemo(
    () => [...inherentLinks, ...stageEngravings],
    [inherentLinks, stageEngravings]
  );

  const stageSkillNames = useMemo(() => {
    const seen = new Set<string>();
    const names: string[] = [];
    for (const sl of stageOrderedLinks) {
      if (!seen.has(sl.active.nameKo)) {
        seen.add(sl.active.nameKo);
        names.push(sl.active.nameKo);
      }
    }
    return names;
  }, [stageOrderedLinks]);

  const stageActiveSkillNames = useMemo(() => {
    const presentNames = new Set(stageSkillNames);
    const seen = new Set<string>();
    const names: string[] = [];
    for (const sl of stageOrderedLinks) {
      if (sl.replacedBySkill && presentNames.has(sl.replacedBySkill)) continue;
      if (!seen.has(sl.active.nameKo)) {
        seen.add(sl.active.nameKo);
        names.push(sl.active.nameKo);
      }
    }
    return names;
  }, [stageOrderedLinks, stageSkillNames]);

  const autoOwnedSkillNames = useMemo(() => {
    const unlockedSet = new Set<string>();
    for (const sl of stageOrderedLinks) {
      const unlocked =
        sl.sourceType === 'item_inherent' ||
        Boolean(sl.active.isInherent) ||
        (sl.active.reqCharLevel ?? 1) <= characterLevel;
      if (unlocked) unlockedSet.add(sl.active.nameKo);
    }
    const seen = new Set<string>();
    const names: string[] = [];
    for (const sl of stageOrderedLinks) {
      const nameKo = sl.active.nameKo;
      if (!unlockedSet.has(nameKo)) continue;
      if (sl.replacedBySkill && unlockedSet.has(sl.replacedBySkill)) continue;
      if (!seen.has(nameKo)) {
        seen.add(nameKo);
        names.push(nameKo);
      }
    }
    return names;
  }, [stageOrderedLinks, characterLevel]);

  const isCustomOwned = ownedSkills !== undefined;
  const effectiveOwnedList = useMemo(() => ownedSkills === undefined ? autoOwnedSkillNames :
    (build.player || build.prediction) ? ownedSkills.filter(n => stageSkillNames.includes(n)) : ownedSkills,
    [ownedSkills,autoOwnedSkillNames,(build.player || build.prediction),stageSkillNames]);
  const effectiveOwnedSet = useMemo(() => new Set(effectiveOwnedList), [effectiveOwnedList]);

  const disabledAscSet = useMemo(() => new Set(disabledAscSkills || []), [disabledAscSkills]);
  const enabledAscSkills = useMemo(
    () => unlockedAscSkills.filter(sk => sk.usageMode !== 'active' || !disabledAscSet.has(sk.nameKo)),
    [unlockedAscSkills,disabledAscSet]
  );
  const enabledActiveAscNames = useMemo(
    () => unlockedActiveAscSkills.filter((sk) => !disabledAscSet.has(sk.nameKo)).map((sk) => sk.nameKo),
    [unlockedActiveAscSkills, disabledAscSet]
  );
  const comboOwnedList = useMemo(
    () => Array.from(new Set([...effectiveOwnedList, ...enabledActiveAscNames])),
    [effectiveOwnedList, enabledActiveAscNames]
  );

  const prevStageExtraSkills = useMemo(() => {
    const stageSet = new Set(stageSkillNames);
    const seen = new Set<string>();
    const extras: { nameKo: string; color: string; reqCharLevel: number }[] = [];
    const curIdx = (build.stages || []).findIndex((s) => s.bracketId === stage.bracketId);
    const limit = curIdx === -1 ? 0 : curIdx;
    for (let i = 0; i < limit; i++) {
      for (const sl of build.stages[i].skillLinks || []) {
        const nameKo = sl.active.nameKo;
        if (!stageSet.has(nameKo) && !seen.has(nameKo)) {
          seen.add(nameKo);
          extras.push({
            nameKo,
            color: sl.active.color || 'g',
            reqCharLevel: sl.active.reqCharLevel ?? 1,
          });
        }
      }
    }
    return extras;
  }, [build.stages, stage.bracketId, stageSkillNames]);

  const toggleOwnedSkill = (nameKo: string) => {
    if (!onSetOwnedSkills) return;
    const next = effectiveOwnedSet.has(nameKo)
      ? effectiveOwnedList.filter((n) => n !== nameKo)
      : [...effectiveOwnedList, nameKo];
    onSetOwnedSkills(next);
  };

  const dynamicCombo = useMemo(
    () =>
      buildDynamicCombatCombo({
        build,
        stage,
        ownedSkillNames: comboOwnedList,
        gems,
        characterLevel,
        unlockedAscSkills:enabledAscSkills,
      }),
    [build, stage, comboOwnedList, gems, characterLevel, enabledAscSkills]
  );

  const rotation = useMemo(() => {
    const full = dynamicCombo.isFullStageKit ? dynamicCombo : buildDynamicCombatCombo({
      build,stage,ownedSkillNames:[...stageActiveSkillNames,...enabledActiveAscNames],gems,characterLevel,
      unlockedAscSkills:enabledAscSkills,
    });
    return full.bossSteps.map(s=>s.skillNameKo).join(' → ');
  }, [build,stage,dynamicCombo,stageActiveSkillNames,gems,characterLevel,enabledActiveAscNames,enabledAscSkills]);

  const engravableLinks = useMemo(
    () => getCombatEngravings(build, stage, dynamicCombo),
    [build, stage, dynamicCombo]
  );

  const gemDb = useMemo(() => new Map(gems.map((g) => [g.id, g])), [gems]);
  const companionSupports = useMemo(() => {
    if (!companionBuild || characterLevel < 22) return [];
    return [
      ['원소의 군단', '1홈 우선', '원소 저항을 보완합니다.'],
      ['마지막 헐떡임', '2홈 선택', '치명상을 입어도 잠시 더 싸웁니다. 생명력을 회복시키지는 않습니다.'],
      ['육중한 소환수', '2홈 교체', '정신력이 충분하면 마지막 헐떡임 대신 연결해 최대 생명력과 피해를 높입니다.'],
    ].flatMap(([name,slot,reason]) => {
      const gem = gems.find(g => g.gemType === 'support' && g.nameKo === name);
      return gem && (gem.reqCharLevel ?? 1) <= characterLevel && gem.craftingLevel <= (stage.bracket?.maxSupportTier ?? 5)
        ? [{gem,slot,reason}] : [];
    });
  }, [companionBuild, characterLevel, gems, stage.bracket?.maxSupportTier]);

  const investmentQueue = useMemo(() => {
    const maxSupportTier = stage.bracket?.maxSupportTier ?? 5;
    const isAvailSupport = (s: { reqCharLevel?: number; craftingLevel?: number }) =>
      (s.reqCharLevel || 1) <= characterLevel && (s.craftingLevel || 1) <= maxSupportTier;
    const items: { nameKo: string; firstSupport: string; priority: number }[] = [];
    // PoB main skills can come from gear or ascendancy instead of a cut gem.
    const investmentLinks = build.progression ? stage.skillLinks : engravableLinks;
    investmentLinks.forEach((sl, idx) => {
      if (sl.replacedBySkill && effectiveOwnedSet.has(sl.replacedBySkill)) return;
      const owned = effectiveOwnedSet.has(sl.active.nameKo) && (sl.active.reqCharLevel || 1) <= characterLevel;
      if (!owned) return;
      const firstSup = sl.supports.find(isAvailSupport);
      if (!firstSup) return;
      const g = gemDb.get(sl.active.id || '');
      const types = new Set(g?.activeSkillTypes?.flatMap((a) => a.types));
      const main = build.progression ? idx === 0 : sl.levelUpPolicy === 'priority_upgrade' || /주력|메인/.test(sl.role);
      const utility = !main && !types.has('CreatesMinion') && (['Mark', 'Travel', 'AppliesCurse', 'Warcry', 'Buff', 'EmpowersOtherSkill'].some((t) => types.has(t)) || sl.levelUpPolicy === 'keep_low');
      const basic = sl === stage.optionalBasic;
      items.push({ nameKo: sl.active.nameKo, firstSupport: firstSup.nameKo, priority: main ? 0 : basic ? 2 : utility ? 3 : 1 });
    });
    for (const sk of unlockedActiveAscSkills) {
      if (disabledAscSkills?.includes(sk.nameKo) || items.some((x) => x.nameKo === sk.nameKo)) continue;
      const firstSup = sk.supports.find((s) => (s.reqCharLevel || 1) <= characterLevel);
      if (firstSup) items.push({ nameKo: sk.nameKo, firstSupport: firstSup.nameKo, priority: 1 });
    }
    return items.sort((a, b) => a.priority - b.priority);
  }, [engravableLinks, unlockedActiveAscSkills, disabledAscSkills, effectiveOwnedSet, characterLevel, stage, gemDb, build.progression]);

  // Live in-game engraving window preview for the build's weapon tab at current characterLevel
  const availableInGameTabByTier = useMemo(() => {
    if (!build.weaponTabKo || gems.length === 0) return [];
    const buildActiveNames = new Set(engravableLinks.map((sl) => sl.active.nameKo));
    const filtered = gems.filter(
      (g) =>
        g.gemType === 'active' &&
        !g.isInherent &&
        g.weaponTabKo === build.weaponTabKo &&
        (g.reqCharLevel ?? 1) <= characterLevel
    );
    const byTier = new Map<number, { tier: number; reqLv: number; items: { nameKo: string; nameEn: string; color: string; isBuildPick: boolean }[] }>();
    for (const g of filtered) {
      const t = Math.max(1, g.craftingLevel || 1);
      if (!byTier.has(t)) {
        byTier.set(t, { tier: t, reqLv: g.reqCharLevel ?? 1, items: [] });
      }
      const bucket = byTier.get(t)!;
      if (!bucket.items.some((x) => x.nameKo === g.nameKo)) {
        bucket.items.push({
          nameKo: g.nameKo,
          nameEn: g.nameEn,
          color: g.color,
          isBuildPick: buildActiveNames.has(g.nameKo),
        });
      }
    }
    return Array.from(byTier.values()).sort((a, b) => a.tier - b.tier);
  }, [gems, build.weaponTabKo, characterLevel, engravableLinks]);

  const renderSupportChain = (sl: ResolvedSkillLink, isInherentCard: boolean) =>
    isCustomOwned && !effectiveOwnedSet.has(sl.active.nameKo) && (sl.active.reqCharLevel??1)<=characterLevel
      ? <small>미보유 · 체크하면 연결할 보조 젬이 표시됩니다.</small> : (
    <div className="gem-socket-chain">
      <div
        className="gem-chip active-gem"
        style={
          isInherentCard
            ? {
                borderColor: '#f59e0b',
                background: 'linear-gradient(180deg, rgba(245, 158, 11, 0.2), rgba(20, 16, 10, 0.95))',
              }
            : undefined
        }
      >
        <span className={`gem-dot gem-${sl.active.color}`} />
        <span>{sl.active.nameKo}</span>
        {showEnglishSub && (
          <span style={{ fontSize: 11, color: '#94a3b8', fontWeight: 400 }}>({sl.active.nameEn})</span>
        )}
      </div>

      {sl.supports.slice(0,isInherentCard?grantedSockets(characterLevel):undefined).map((sup, sIdx) => {
        const supTier = Math.max(1, sup.craftingLevel ?? 1);
        const supReqLv = sup.reqCharLevel ?? 1;
        const supLocked = supReqLv > characterLevel;
        return (
          <React.Fragment key={sIdx}>
            <div className="gem-link-connector" />
            <div
              className="gem-chip"
              title={`${sup.supportText || sup.nameKo} (보조 ${supTier}등급 · Lv.${supReqLv} 해금)`}
              style={{
                opacity: supLocked ? 0.65 : 1,
                borderStyle: supLocked ? 'dashed' : 'solid',
              }}
            >
              <span className={`gem-dot gem-${sup.color}`} />
              <span style={{ color: '#e2e8f0' }}>{sup.nameKo}</span>
              <span
                style={{
                  fontSize: 10,
                  padding: '1px 5px',
                  borderRadius: 4,
                  background: supLocked ? 'rgba(245,158,11,0.16)' : 'rgba(56,189,248,0.14)',
                  color: supLocked ? '#fcd34d' : '#7dd3fc',
                  fontWeight: 700,
                }}
              >
                {supTier}T
              </span>
              {showEnglishSub && (
                <span style={{ fontSize: 11, color: '#64748b' }}>({sup.nameEn})</span>
              )}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      {/* Top Quest Focus & Dynamic Rotation Banner */}
      <div className="poe-panel" style={{ padding: 14, display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
        <div className="poe-card" style={{ padding: 12 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#ebd08b', marginBottom: 5, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={14} color="#ebd08b" />
            구간별 스킬 해금 & 육성 순서 ({stage.bracket?.label})
          </div>
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: '#e2e8f0' }}>{stage.questFocus}</p>
          {companionBuild && <div style={{marginTop:10,fontSize:13,lineHeight:1.7,color:'#cbd5e1'}}>
            <strong style={{color:'#6ee7b7'}}>반려수 생존 · 패시브 순서</strong>{' '}
            {build.treePath.milestoneNotables.filter(n=>['Nourishing Ally','Unspoken Bond'].includes(n.nameEn || ''))
              .map(n=>n.order+'P '+n.name).join(' → ')}
            {characterLevel>=22 && <>
              <div>은빛날개 등 길들인 반려수 → {companionSupports.slice(0,2).map(({gem})=>gem.nameKo).join(' → ')} · 아래 스킬 젬 목록 첫 카드에서 홈별 안내를 확인하세요.</div>
              <div>{effectiveAscTier>=2
                ? '야생 보호자 활성화 가능 · 길들인 야수와 곰 혼백을 함께 켜세요. 곰은 반려수 제한에서 제외됩니다.'
                : '곰 혼백은 2차 전직에서 야생 보호자를 찍은 뒤 합류합니다. 은빛날개와 함께 쓰는 데 신뢰의 연대감은 필요 없습니다.'}</div>
            </>}
          </div>}
        </div>

        <div className="poe-card" style={{ padding: 12 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: '#38bdf8', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <RotateCw size={14} color="#38bdf8" />
                실전 전투 스킬 콤보 순서
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: 4,
                  background: dynamicCombo.isFullStageKit ? 'rgba(16, 185, 129, 0.16)' : 'rgba(56, 189, 248, 0.16)',
                  border: `1px solid ${dynamicCombo.isFullStageKit ? 'rgba(52, 211, 153, 0.45)' : 'rgba(56, 189, 248, 0.45)'}`,
                  color: dynamicCombo.isFullStageKit ? '#6ee7b7' : '#7dd3fc',
                }}
              >
                {dynamicCombo.isFullStageKit
                  ? `${build.player?'현재 해금분':'구간 전체'} 완성 (${dynamicCombo.ownedCount}/${dynamicCombo.stageTotalCount})`
                  : `보유 ${dynamicCombo.ownedCount}/${dynamicCombo.stageTotalCount} 맞춤 가이드`}
              </span>
              <span style={{ fontSize: 11, color: '#94a3b8' }}>
                {isCustomOwned ? '직접 체크 기준' : `Lv.${characterLevel} 자동 체크`}
              </span>
            </div>

            {onSetOwnedSkills && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                <button
                  type="button"
                  className="poe-btn-ghost"
                  style={{
                    padding: '3px 8px',
                    fontSize: 11,
                    borderColor: !isCustomOwned ? 'rgba(56, 189, 248, 0.55)' : undefined,
                    color: !isCustomOwned ? '#7dd3fc' : undefined,
                  }}
                  onClick={() => {
                    onSetOwnedSkills(null);
                    onResetDisabledAscSkills?.();
                  }}
                >
                  Lv.{characterLevel} 자동
                </button>
                <button
                  type="button"
                  className="poe-btn-ghost"
                  style={{ padding: '3px 8px', fontSize: 11 }}
                  onClick={() => {
                    onSetOwnedSkills(stageActiveSkillNames);
                    onResetDisabledAscSkills?.();
                  }}
                >
                  {build.player?'현재 해금 전체':'구간 전체'}
                </button>
              </div>
            )}
          </div>

          {/* Ascendancy Trial Completion Check */}
          {onSetAscTier && (
            <div
              style={{
                padding: '7px 10px',
                borderRadius: 6,
                background: 'rgba(28, 20, 12, 0.72)',
                border: '1px solid rgba(245, 158, 11, 0.35)',
                marginBottom: 8,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 11.5, fontWeight: 700, color: '#fcd34d' }}>
                  전직 완료 체크 ({build.ascendancyNameKo}):
                </span>
                {[
                  { tier: 0, label: '미전직' },
                  { tier: 1, label: '1차 (2P)' },
                  { tier: 2, label: '2차 (4P)' },
                  { tier: 3, label: '3차 (6P)' },
                  { tier: 4, label: '4차 (8P)' },
                ].map((opt) => {
                  const active = effectiveAscTier === opt.tier;
                  return (
                    <button
                      key={opt.tier}
                      aria-pressed={active}
                      type="button"
                      onClick={() => onSetAscTier(opt.tier)}
                      style={{
                        padding: '3px 8px',
                        borderRadius: 4,
                        fontSize: 11,
                        fontWeight: active ? 700 : 500,
                        cursor: 'pointer',
                        background: active ? 'rgba(245, 158, 11, 0.24)' : 'rgba(15, 23, 42, 0.85)',
                        border: `1px solid ${active ? 'rgba(251, 191, 36, 0.7)' : 'rgba(71, 85, 105, 0.5)'}`,
                        color: active ? '#fde68a' : '#94a3b8',
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
                {isCustomAscTier && (
                  <button
                    type="button"
                    className="poe-btn-ghost"
                    style={{ padding: '2px 7px', fontSize: 10.5 }}
                    onClick={() => onSetAscTier(null)}
                  >
                    Lv.{characterLevel} 자동 ({autoAscTier === 0 ? '미전직' : `${autoAscTier}차`})
                  </button>
                )}
              </div>
              {effectiveAscTier === 0 && firstLockedAscSkills.length > 0 && (
                <span style={{ fontSize: 11, color: '#fde68a' }}>
                  1차 전직 완료 시 [{firstLockedAscSkills.map((s) => s.nameKo).join(', ')}] 스킬이 링크와 실전 콤보에 자동 반영됩니다.
                </span>
              )}
            </div>
          )}

          {/* Owned Skill Gem Checklist */}
          <div
            style={{
              padding: '8px 10px',
              borderRadius: 6,
              background: 'rgba(9, 13, 22, 0.72)',
              border: '1px solid rgba(71, 85, 105, 0.4)',
              marginBottom: 10,
            }}
          >
            <div style={{ fontSize: 11.5, fontWeight: 700, color: '#cbd5e1', marginBottom: 6 }}>
              현재 보유 중인 스킬 젬 체크 (미확보 시 체크 해제 → 보유 스킬만으로 콤보 재구성)
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {stageOrderedLinks.map((sl) => {
                const nameKo = sl.active.nameKo;
                const checked = effectiveOwnedSet.has(nameKo);
                const reqLv = sl.active.reqCharLevel ?? 1;
                const isInh = sl.sourceType === 'item_inherent' || Boolean(sl.active.isInherent);
                const isSuperseded = Boolean(sl.replacedBySkill && effectiveOwnedSet.has(sl.replacedBySkill));
                return (
                  <button
                    key={nameKo}
                    aria-pressed={checked}
                    data-skill={nameKo}
                    type="button"
                    onClick={() => toggleOwnedSkill(nameKo)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '4px 9px',
                      borderRadius: 5,
                      cursor: 'pointer',
                      fontSize: 12,
                      fontWeight: checked && !isSuperseded ? 700 : 500,
                      background: isSuperseded
                        ? 'rgba(30, 41, 59, 0.72)'
                        : checked
                        ? 'rgba(16, 185, 129, 0.16)'
                        : 'rgba(15, 23, 42, 0.85)',
                      border: `1px solid ${
                        isSuperseded
                          ? 'rgba(245, 158, 11, 0.42)'
                          : checked
                          ? 'rgba(52, 211, 153, 0.55)'
                          : 'rgba(71, 85, 105, 0.5)'
                      }`,
                      color: isSuperseded ? '#cbd5e1' : checked ? '#d1fae5' : '#94a3b8',
                    }}
                  >
                    {checked ? (
                      <CheckSquare size={13} color={isSuperseded ? '#f59e0b' : '#34d399'} />
                    ) : (
                      <Square size={13} color="#64748b" />
                    )}
                    <span className={`gem-dot gem-${sl.active.color}`} style={{ width: 7, height: 7 }} />
                    <span style={isSuperseded ? { textDecoration: 'line-through', opacity: 0.75 } : undefined}>
                      {nameKo}
                    </span>
                    <span
                      style={{
                        fontSize: 10.5,
                        color: isSuperseded ? '#fbbf24' : checked ? '#6ee7b7' : '#64748b',
                      }}
                    >
                      {isSuperseded ? '교체됨' : isInh ? (sl.grantSourceKo?.includes('전직')?'전직':'기본') : `Lv.${reqLv}`}
                    </span>
                  </button>
                );
              })}
              {stage.optionalBasic && !effectiveOwnedSet.has(stage.optionalBasic.active.nameKo) &&
                <button type="button" className="poe-btn-ghost" onClick={()=>toggleOwnedSkill(stage.optionalBasic!.active.nameKo)}>
                  + 기본기 사용 · {stage.optionalBasic.active.nameKo}
                </button>}
              {unlockedActiveAscSkills.map((sk) => {
                const checked = !disabledAscSet.has(sk.nameKo);
                return (
                  <button
                    key={`asc-${sk.nameKo}`}
                    aria-pressed={checked}
                    data-skill={sk.nameKo}
                    type="button"
                    onClick={() => onToggleAscSkill?.(sk.nameKo)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '4px 9px',
                      borderRadius: 5,
                      cursor: 'pointer',
                      fontSize: 12,
                      fontWeight: checked ? 700 : 500,
                      background: checked ? 'rgba(245, 158, 11, 0.18)' : 'rgba(15, 23, 42, 0.85)',
                      border: `1px solid ${checked ? 'rgba(251, 191, 36, 0.6)' : 'rgba(71, 85, 105, 0.5)'}`,
                      color: checked ? '#fef3c7' : '#94a3b8',
                    }}
                  >
                    {checked ? <CheckSquare size={13} color="#fbbf24" /> : <Square size={13} color="#64748b" />}
                    <span className={`gem-dot gem-${sk.color}`} style={{ width: 7, height: 7 }} />
                    <span>{sk.nameKo}</span>
                    <span style={{ fontSize: 10.5, color: checked ? '#fcd34d' : '#64748b' }}>
                      전직 {sk.trialTier}차
                    </span>
                  </button>
                );
              })}
            </div>

            {!(build.player || build.prediction) && prevStageExtraSkills.length > 0 && (
              <div
                style={{
                  marginTop: 7,
                  paddingTop: 7,
                  borderTop: '1px solid rgba(71, 85, 105, 0.3)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600 }}>
                  이전 구간 스킬 (상위 젬 미확보 시 체크):
                </span>
                {prevStageExtraSkills.map((ex) => {
                  const checked = effectiveOwnedSet.has(ex.nameKo);
                  return (
                    <button
                      key={ex.nameKo}
                      data-skill={ex.nameKo}
                      aria-pressed={checked}
                      type="button"
                      onClick={() => toggleOwnedSkill(ex.nameKo)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        padding: '2px 7px',
                        borderRadius: 4,
                        cursor: 'pointer',
                        fontSize: 11,
                        fontWeight: checked ? 700 : 500,
                        background: checked ? 'rgba(56, 189, 248, 0.16)' : 'rgba(15, 23, 42, 0.7)',
                        border: `1px solid ${checked ? 'rgba(56, 189, 248, 0.5)' : 'rgba(71, 85, 105, 0.4)'}`,
                        color: checked ? '#bae6fd' : '#94a3b8',
                      }}
                    >
                      {checked ? <CheckSquare size={11} color="#38bdf8" /> : <Square size={11} color="#64748b" />}
                      <span className={`gem-dot gem-${ex.color}`} style={{ width: 6, height: 6 }} />
                      <span>{ex.nameKo}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Dynamic Combat Combo Output */}
          {dynamicCombo.emptyFallbackHint ? (
            <div
              style={{
                padding: '9px 11px',
                borderRadius: 6,
                background: 'rgba(245, 158, 11, 0.1)',
                border: '1px solid rgba(245, 158, 11, 0.35)',
                color: '#fde68a',
                fontSize: 12.5,
                lineHeight: 1.5,
              }}
            >
              {dynamicCombo.emptyFallbackHint}
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 8 }}>
              <div
                style={{
                  padding: '8px 10px',
                  borderRadius: 6,
                  background: 'rgba(12, 20, 34, 0.85)',
                  border: '1px solid rgba(56, 189, 248, 0.28)',
                }}
              >
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#7dd3fc', marginBottom: 6 }}>
                  일반 사냥 (매핑)
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
                  {dynamicCombo.mappingSteps.map((step, idx) => (
                    <React.Fragment key={`${step.skillNameKo}-${idx}`}>
                      {idx > 0 && <ArrowRight size={13} color="#64748b" />}
                      <div
                        style={{
                          display: 'inline-flex',
                          flexDirection: 'column',
                          gap: 2,
                          padding: '5px 9px',
                          borderRadius: 5,
                          background: step.isAscendancy ? 'rgba(6, 48, 38, 0.92)' : 'rgba(15, 23, 42, 0.95)',
                          border: `1px solid ${step.isAscendancy ? 'rgba(52, 211, 153, 0.58)' : 'rgba(56, 189, 248, 0.35)'}`,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 9.8,
                            fontWeight: 700,
                            color: step.isAscendancy ? '#6ee7b7' : '#7dd3fc',
                          }}
                        >
                          {step.phaseLabel}
                        </span>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 700, color: '#e0f2fe' }}>
                          <span className={`gem-dot gem-${step.color}`} style={{ width: 7, height: 7 }} />
                          <span>{step.skillNameKo}</span>
                        </div>
                        <span style={{ fontSize: 10.5, color: step.isAscendancy ? '#a7f3d0' : '#94a3b8' }}>{step.actionNote}</span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div
                style={{
                  padding: '8px 10px',
                  borderRadius: 6,
                  background: 'rgba(22, 16, 14, 0.82)',
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                }}
              >
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#fcd34d', marginBottom: 6 }}>
                  정예 · 보스전
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
                  {dynamicCombo.bossSteps.map((step, idx) => (
                    <React.Fragment key={`${step.skillNameKo}-boss-${idx}`}>
                      {idx > 0 && <ArrowRight size={13} color="#92400e" />}
                      <div
                        style={{
                          display: 'inline-flex',
                          flexDirection: 'column',
                          gap: 2,
                          padding: '5px 9px',
                          borderRadius: 5,
                          background: step.isAscendancy ? 'rgba(6, 48, 38, 0.95)' : 'rgba(24, 18, 12, 0.95)',
                          border: `1px solid ${step.isAscendancy ? 'rgba(52, 211, 153, 0.65)' : 'rgba(245, 158, 11, 0.38)'}`,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 9.8,
                            fontWeight: 700,
                            color: step.isAscendancy ? '#6ee7b7' : '#fcd34d',
                          }}
                        >
                          {step.phaseLabel}
                        </span>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 700, color: step.isAscendancy ? '#d1fae5' : '#fef3c7' }}>
                          <span className={`gem-dot gem-${step.color}`} style={{ width: 7, height: 7 }} />
                          <span>{step.skillNameKo}</span>
                        </div>
                        <span style={{ fontSize: 10.5, color: step.isAscendancy ? '#a7f3d0' : '#cbd5e1' }}>{step.actionNote}</span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {dynamicCombo.synergyTips.length > 0 && (
                <div
                  style={{
                    padding: '7px 10px',
                    borderRadius: 6,
                    background: 'rgba(16, 185, 129, 0.08)',
                    border: '1px solid rgba(52, 211, 153, 0.3)',
                    display: 'grid',
                    gap: 4,
                  }}
                >
                  {dynamicCombo.synergyTips.map((tip, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 6, fontSize: 11.5, color: '#a7f3d0', lineHeight: 1.45 }}>
                      <Lightbulb size={13} color="#34d399" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              )}

              {!dynamicCombo.isFullStageKit && dynamicCombo.missingStageSkills.length > 0 && (
                <div
                  style={{
                    padding: '7px 10px',
                    borderRadius: 6,
                    background: 'rgba(15, 23, 42, 0.72)',
                    border: '1px solid rgba(71, 85, 105, 0.38)',
                    fontSize: 11.5,
                    color: '#94a3b8',
                    lineHeight: 1.5,
                  }}
                >
                  <div>
                    <strong style={{ color: '#fcd34d' }}>미확보 구간 스킬:</strong>{' '}
                    {dynamicCombo.missingStageSkills
                      .map((m) => {
                        const source=inherentLinks.find(l=>l.active.nameKo===m.nameKo)?.grantSourceKo;
                        return m.nameKo+' (Lv.'+m.reqCharLevel+' · '+(source||m.craftingLevel+'등급')+')';
                      })
                      .join(', ')}
                  </div>
                  <div style={{ marginTop: 3 }}>
                    <strong style={{ color: '#cbd5e1' }}>{build.player?'전부 확보한 뒤 보스전 순서':'구간 완성 시 목표 콤보'}</strong> {rotation}
                  </div>
                </div>
              )}

              {dynamicCombo.isFullStageKit && (
                <p style={{ margin: 0, fontSize: 12, lineHeight: 1.5, color: '#bae6fd' }}>
                  <strong style={{ color: '#7dd3fc' }}>{build.player?'보스전 요약':'구간 요약'}</strong> {rotation}
                </p>
              )}
            </div>
          )}

          <p style={{ margin: '8px 0 0', fontSize: 12, color: '#94a3b8' }}>
            <strong style={{ color: '#cbd5e1' }}>구간 장비 팁:</strong> {stage.gearAdvice}
          </p>
        </div>
      </div>

      {(build.player || build.prediction) ? <PlayerProgression {...props}/> : <>
      {/* Support Gem Investment Priority Bar */}
      <div
        className="poe-card"
        style={{
          padding: '10px 14px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 10,
          background: 'rgba(15, 23, 42, 0.78)',
          borderColor: 'rgba(148, 163, 184, 0.25)',
          fontSize: 12,
          color: '#cbd5e1',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 700, color: '#ebd08b' }}>
          <Info size={14} color="#ebd08b" />
          보조 젬 투자 우선순위:
        </span>
        <span
          style={{
            padding: '2px 8px',
            borderRadius: 4,
            background: 'rgba(16, 185, 129, 0.14)',
            border: '1px solid rgba(52, 211, 153, 0.4)',
            color: '#6ee7b7',
            fontWeight: 600,
          }}
        >
          ① 필수 연결: 핵심 사용 기본 스킬 &amp; 해금된 주력 각인 스킬
        </span>
        <span
          style={{
            padding: '2px 8px',
            borderRadius: 4,
            background: 'rgba(56, 189, 248, 0.12)',
            border: '1px solid rgba(56, 189, 248, 0.35)',
            color: '#7dd3fc',
            fontWeight: 600,
          }}
        >
          ② 여유 시 옵션: 추가 정신력 0인 정신력 스킬 보조 젬
        </span>
        <span
          style={{
            padding: '2px 8px',
            borderRadius: 4,
            background: 'rgba(239, 68, 68, 0.14)',
            border: '1px solid rgba(248, 113, 113, 0.38)',
            color: '#fca5a5',
            fontWeight: 600,
          }}
        >
          ③ 불필요 / 아직 비추천: 미사용 기본 평타 &amp; 정신력이 부족한 구간의 유지형 버프 보조 젬
        </span>

        <div
          style={{
            flexBasis: '100%',
            paddingTop: 6,
            borderTop: '1px solid rgba(71, 85, 105, 0.35)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span
            style={{
              padding: '2px 8px',
              borderRadius: 4,
              background: 'rgba(245, 158, 11, 0.14)',
              border: '1px solid rgba(245, 158, 11, 0.4)',
              color: '#fcd34d',
              fontWeight: 700,
            }}
          >
            현재 Lv.{characterLevel} 최대 미가공 젬: {maxGemTierNow}등급
          </span>
          <span style={{ color: '#94a3b8' }}>
            PoE 2 스킬 젬은 자동 경험치가 없으며, 상위 등급 미가공 스킬/정신력 젬으로 기존 젬을 업그레이드합니다. (단, 버프·기동·유틸 스킬은 저레벨 유지가 유리할 수 있음)
          </span>
        </div>
      </div>

      {/* Section A: Item / Weapon Granted Inherent Skills (No Engraving Required!) */}
      {(inherentLinks.length > 0 || unusedBasicSkills.length > 0) && (
        <div
          className="poe-panel"
          style={{
            padding: 16,
            borderColor: 'rgba(245, 158, 11, 0.55)',
            background: 'linear-gradient(180deg, rgba(38, 27, 14, 0.72) 0%, rgba(13, 16, 24, 0.98) 100%)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 15.5, color: '#fbbf24', display: 'flex', alignItems: 'center', gap: 7 }}>
                <Sword size={16} color="#fbbf24" />
                무기·장비 기본 부여 스킬 (미세공 스킬 젬 각인 불필요)
              </h3>
              <p style={{ margin: '3px 0 0', fontSize: 12, color: '#fde68a' }}>
                아래 스킬은 해당 무기/보조장비를 착용하면 자동으로 주어지는 기본 스킬입니다. 각인 창에서 찾지 마시고, 핵심 스킬에만 보조 젬을 연결하세요.
              </p>
            </div>
          </div>

          {inherentLinks.length > 0 && (
            <div style={{ display: 'grid', gap: 10 }}>
              {inherentLinks.map((sl, idx) => (
                <div
                  key={idx}
                  className="poe-card"
                  style={{
                    padding: '12px 14px',
                    borderColor: 'rgba(245, 158, 11, 0.45)',
                    background: 'rgba(18, 15, 11, 0.9)',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span
                        style={{
                          fontSize: 11.5,
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: 4,
                          background: 'rgba(245, 158, 11, 0.18)',
                          border: '1px solid rgba(245, 158, 11, 0.5)',
                          color: '#fcd34d',
                        }}
                      >
                        필수 연결 · 각인 불필요
                      </span>
                      <span style={{ fontSize: 12, color: '#fed7aa' }}>
                        {sl.grantSourceKo || '해당 무기/장비 장착 시 자동 보유'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
                      {onSetOwnedSkills && (
                        <button
                          type="button"
                          onClick={() => toggleOwnedSkill(sl.active.nameKo)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            fontSize: 11,
                            fontWeight: 700,
                            padding: '2px 8px',
                            borderRadius: 4,
                            cursor: 'pointer',
                            background: effectiveOwnedSet.has(sl.active.nameKo)
                              ? 'rgba(16, 185, 129, 0.18)'
                              : 'rgba(15, 23, 42, 0.85)',
                            border: `1px solid ${
                              effectiveOwnedSet.has(sl.active.nameKo)
                                ? 'rgba(52, 211, 153, 0.55)'
                                : 'rgba(71, 85, 105, 0.5)'
                            }`,
                            color: effectiveOwnedSet.has(sl.active.nameKo) ? '#6ee7b7' : '#94a3b8',
                          }}
                        >
                          {effectiveOwnedSet.has(sl.active.nameKo) ? '보유 중 ✓' : '미보유'}
                        </button>
                      )}
                      {sl.levelUpBadgeKo && (
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            padding: '2px 8px',
                            borderRadius: 4,
                            background: LEVEL_UP_POLICY_STYLES[sl.levelUpPolicy || 'item_level'].bg,
                            border: `1px solid ${LEVEL_UP_POLICY_STYLES[sl.levelUpPolicy || 'item_level'].border}`,
                            color: LEVEL_UP_POLICY_STYLES[sl.levelUpPolicy || 'item_level'].color,
                          }}
                        >
                          {sl.levelUpBadgeKo}
                        </span>
                      )}
                    </div>
                  </div>
                  {renderSupportChain(sl, true)}
                  {sl.levelUpNote && (
                    <p style={{ margin: '7px 0 0', fontSize: 11.5, color: '#cbd5e1', lineHeight: 1.45 }}>
                      {sl.levelUpNote}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {unusedBasicSkills.length > 0 && (
            <div style={{ marginTop: inherentLinks.length > 0 ? 12 : 0 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', marginBottom: 6 }}>
                보유 중인 기타 무기 기본 스킬 — 보조 젬 여부 안내
              </div>
              <div style={{ display: 'grid', gap: 8 }}>
                {unusedBasicSkills.map((bs, idx) => {
                  const isDoNotSlot = bs.policy === 'do_not_slot';
                  return (
                    <div
                      key={idx}
                      className="poe-card"
                      style={{
                        padding: '10px 12px',
                        borderColor: 'rgba(100, 116, 139, 0.35)',
                        background: 'rgba(15, 23, 42, 0.72)',
                      }}
                    >
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6,
                              padding: '2px 8px',
                              borderRadius: 4,
                              background: 'rgba(30, 41, 59, 0.9)',
                              border: '1px solid rgba(100, 116, 139, 0.45)',
                              color: '#e2e8f0',
                              fontWeight: 700,
                              fontSize: 12.5,
                            }}
                          >
                            <span className={`gem-dot gem-${bs.color}`} style={{ width: 7, height: 7 }} />
                            <span>{bs.skillNameKo}</span>
                            {showEnglishSub && bs.nameEn && (
                              <span style={{ fontSize: 11, color: '#94a3b8', fontWeight: 400 }}>({bs.nameEn})</span>
                            )}
                          </span>
                          <span style={{ fontSize: 11.5, color: '#94a3b8' }}>{bs.grantSourceKo}</span>
                        </div>

                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            padding: '2px 8px',
                            borderRadius: 4,
                            background: isDoNotSlot ? 'rgba(100, 116, 139, 0.22)' : 'rgba(56, 189, 248, 0.14)',
                            border: `1px solid ${isDoNotSlot ? 'rgba(148, 163, 184, 0.4)' : 'rgba(56, 189, 248, 0.35)'}`,
                            color: isDoNotSlot ? '#cbd5e1' : '#7dd3fc',
                          }}
                        >
                          {bs.badgeKo}
                        </span>
                      </div>

                      <p style={{ margin: 0, fontSize: 12, color: '#cbd5e1', lineHeight: 1.5 }}>{bs.reasonKo}</p>

                      {bs.optionalSupports && bs.optionalSupports.length > 0 && (
                        <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
                          <span style={{ fontSize: 11.5, fontWeight: 600, color: '#94a3b8' }}>남는 보조 젬 후보 중 실제 빈 홈 수만큼 선택</span>
                          {bs.optionalSupports.map((sup, sIdx) => {
                            const supTier = Math.max(1, sup.craftingLevel ?? 1);
                            const supReqLv = sup.reqCharLevel ?? 1;
                            const supLocked = supReqLv > characterLevel;
                            return (
                              <span
                                key={sIdx}
                                title={`${sup.supportText || sup.nameKo} (보조 ${supTier}등급 · Lv.${supReqLv} 해금)`}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: 5,
                                  padding: '2px 7px',
                                  borderRadius: 4,
                                  background: 'rgba(15, 23, 42, 0.9)',
                                  border: `1px ${supLocked ? 'dashed' : 'solid'} rgba(71, 85, 105, 0.55)`,
                                  fontSize: 11.5,
                                  color: '#e2e8f0',
                                  opacity: supLocked ? 0.65 : 1,
                                }}
                              >
                                <span className={`gem-dot gem-${sup.color}`} style={{ width: 7, height: 7 }} />
                                <span>{sup.nameKo}</span>
                                <span
                                  style={{
                                    fontSize: 10,
                                    padding: '0 4px',
                                    borderRadius: 3,
                                    background: supLocked ? 'rgba(245,158,11,0.16)' : 'rgba(56,189,248,0.14)',
                                    color: supLocked ? '#fcd34d' : '#7dd3fc',
                                    fontWeight: 700,
                                  }}
                                >
                                  {supTier}T
                                </span>
                                {showEnglishSub && (
                                  <span style={{ fontSize: 10.5, color: '#64748b' }}>({sup.nameEn})</span>
                                )}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      </>}
      {/* Section A2: Ascendancy-Granted Skills & Recommended Support Gems */}
      {enabledAscSkills.length > 0 && (() => {
        const ascSocketsNow=grantedSockets(characterLevel);
        return (
        <div
          className="poe-panel"
          style={{
            padding: 16,
            borderColor: 'rgba(52, 211, 153, 0.48)',
            background: 'linear-gradient(180deg, rgba(6, 48, 38, 0.56) 0%, rgba(13, 16, 24, 0.98) 100%)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 15.5, color: '#6ee7b7', display: 'flex', alignItems: 'center', gap: 7 }}>
                <Sparkles size={16} color="#34d399" />
                전직 부여 스킬 &amp; 추천 보조 젬 (미가공 스킬 젬 각인 불필요 · {build.ascendancyNameKo} {effectiveAscTier}차)
              </h3>
              <p style={{ margin: '3px 0 0', fontSize: 12, color: '#a7f3d0' }}>
                전직 시련 완료 후 스킬 창(G)에 자동 추가되는 스킬입니다. 별도 각인·레벨업 없이 보조 젬만 연결하고, 액티브 스킬은 단축키를 지정해 사용하세요.
              </p>
            </div>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                padding: '3px 9px',
                borderRadius: 5,
                background: 'rgba(56, 189, 248, 0.14)',
                border: '1px solid rgba(56, 189, 248, 0.42)',
                color: '#7dd3fc',
              }}
            >
              현재 Lv.{characterLevel} 기준 보조 홈 {ascSocketsNow}개 · 쥬얼러 오브 불가 · Lv.36→3홈 / Lv.64→4홈 / Lv.90→5홈 자동 확장
            </span>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {enabledAscSkills.map((sk: ResolvedAscendancySkill) => {
              const modeBadge =
                sk.usageMode === 'active'
                  ? { label: '단축키 필수 · 액티브', bg: 'rgba(16, 185, 129, 0.2)', border: 'rgba(52, 211, 153, 0.55)', color: '#6ee7b7' }
                  : sk.usageMode === 'persistent'
                  ? { label: '단축키 불필요 · 상시 유지(G)', bg: 'rgba(56, 189, 248, 0.16)', border: 'rgba(56, 189, 248, 0.45)', color: '#7dd3fc' }
                  : { label: '자동 발동', bg: 'rgba(168, 85, 247, 0.18)', border: 'rgba(192, 132, 252, 0.45)', color: '#d8b4fe' };

              return (
                <div
                  key={`${sk.nodeId}-${sk.nameKo}`}
                  data-granted-skill={sk.nameKo}
                  className="poe-card"
                  style={{
                    padding: '12px 14px',
                    borderColor: 'rgba(52, 211, 153, 0.35)',
                    background: 'rgba(10, 18, 22, 0.92)',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 7 }}>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '2px 7px',
                          borderRadius: 4,
                          background: 'rgba(245, 158, 11, 0.18)',
                          border: '1px solid rgba(251, 191, 36, 0.45)',
                          color: '#fcd34d',
                        }}
                      >
                        {sk.trialTier}차 전직 · {sk.nodeNameKo}
                      </span>
                      <span style={{ fontSize: 13.5, fontWeight: 700, color: '#f8fafc', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <span className={`gem-dot gem-${sk.color}`} style={{ width: 8, height: 8 }} />
                        {sk.nameKo}
                        {showEnglishSub && sk.nameEn && sk.nameEn !== sk.nameKo ? ` (${sk.nameEn})` : ''}
                      </span>
                      {sk.cooldown && (
                        <span style={{ fontSize: 10.5, padding: '1px 6px', borderRadius: 4, background: 'rgba(51,65,85,0.55)', color: '#cbd5e1' }}>
                          재사용 {sk.cooldown}
                        </span>
                      )}
                      {sk.cost && (
                        <span style={{ fontSize: 10.5, padding: '1px 6px', borderRadius: 4, background: 'rgba(51,65,85,0.55)', color: '#cbd5e1' }}>
                          {sk.cost}
                        </span>
                      )}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 5 }}>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: 4,
                          background: modeBadge.bg,
                          border: `1px solid ${modeBadge.border}`,
                          color: modeBadge.color,
                        }}
                      >
                        {modeBadge.label}
                      </span>
                      <span
                        style={{
                          fontSize: 10.5,
                          padding: '2px 7px',
                          borderRadius: 4,
                          background: 'rgba(245, 158, 11, 0.14)',
                          border: '1px solid rgba(245, 158, 11, 0.35)',
                          color: '#fcd34d',
                        }}
                      >
                        {sk.levelUpBadgeKo}
                      </span>
                    </div>
                  </div>

                  <p style={{ margin: '0 0 4px', fontSize: 12, color: '#6ee7b7', fontWeight: 600, lineHeight: 1.45 }}>
                    {sk.keybindGuideKo}
                  </p>
                  {sk.descriptionKo && (
                    <p style={{ margin: '0 0 8px', fontSize: 12, color: '#cbd5e1', lineHeight: 1.5 }}>
                      {sk.descriptionKo}
                    </p>
                  )}

                  {sk.nameKo==='악마 신관' && <p>주문을 먼저 장착한 뒤 남는 홈에만 아래 후보를 넣으세요. 현재 {ascSocketsNow}홈을 주문으로 채웠다면 보조 젬은 보류합니다.</p>}
                  {sk.supports.length > 0 && (
                    <div className="gem-socket-chain">
                      <div
                        className="gem-chip active-gem"
                        style={{
                          borderColor: '#34d399',
                          background: 'linear-gradient(180deg, rgba(16, 185, 129, 0.22), rgba(10, 20, 18, 0.95))',
                        }}
                      >
                        <span className={`gem-dot gem-${sk.color}`} />
                        <span>{sk.nameKo}</span>
                        {showEnglishSub && sk.nameEn && sk.nameEn !== sk.nameKo && (
                          <span style={{ fontSize: 11, color: '#94a3b8', fontWeight: 400 }}>({sk.nameEn})</span>
                        )}
                      </div>
                      {sk.supports.slice(0,ascSocketsNow).map((sup, sIdx) => {
                        const supTier = Math.max(1, sup.craftingLevel ?? 1);
                        const supReqLv = sup.reqCharLevel ?? 1;
                        const supLocked = supReqLv > characterLevel;
                        return (
                          <React.Fragment key={sIdx}>
                            <div className="gem-link-connector" />
                            <div
                              className="gem-chip"
                              title={sup.supportText || sup.nameKo}
                              style={{
                                opacity: supLocked ? 0.65 : 1,
                                borderStyle: supLocked ? 'dashed' : 'solid',
                              }}
                            >
                              <span className={`gem-dot gem-${sup.color}`} />
                              <span>{sup.nameKo}</span>
                              <span
                                style={{
                                  fontSize: 10,
                                  padding: '0 4px',
                                  borderRadius: 3,
                                  background: supLocked ? 'rgba(245,158,11,0.16)' : 'rgba(56,189,248,0.14)',
                                  color: supLocked ? '#fcd34d' : '#7dd3fc',
                                  fontWeight: 700,
                                }}
                              >
                                {supTier}T
                              </span>
                              {showEnglishSub && (
                                <span style={{ fontSize: 10.5, color: '#64748b' }}>({sup.nameEn})</span>
                              )}
                            </div>
                          </React.Fragment>
                        );
                      })}
                    </div>
                  )}

                  {sk.supportNoteKo && (
                    <div
                      style={{
                        marginTop: sk.supports.length > 0 ? 7 : 0,
                        fontSize: 11.5,
                        color: '#cbd5e1',
                        lineHeight: 1.48,
                        padding: sk.supports.length > 0 ? '6px 9px' : 0,
                        borderRadius: sk.supports.length > 0 ? 5 : 0,
                        background: sk.supports.length > 0 ? 'rgba(15, 23, 42, 0.62)' : 'transparent',
                        border: sk.supports.length > 0 ? '1px solid rgba(71, 85, 105, 0.35)' : 'none',
                      }}
                    >
                      {sk.supportNoteKo}
                    </div>
                  )}

                  {sk.weaponSetGuide && sk.weaponSetGuide.length > 0 && (
                    <div
                      style={{
                        marginTop: 10,
                        padding: '9px 11px',
                        borderRadius: 6,
                        background: 'rgba(15, 23, 42, 0.78)',
                        border: '1px solid rgba(148, 163, 184, 0.3)',
                        display: 'grid',
                        gap: 6,
                      }}
                    >
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#ebd08b', display: 'flex', alignItems: 'center', gap: 6 }}>
                        <ShieldAlert size={14} color="#ebd08b" />
                        무기 세트별 운용 가이드 (무기 세트 2개 · 쌍수 · 양손 검)
                      </div>
                      {sk.weaponSetGuide.map((wc, wIdx) => {
                        const style =
                          wc.tone === 'recommended'
                            ? { bg: 'rgba(16, 185, 129, 0.12)', border: 'rgba(52, 211, 153, 0.48)', badgeBg: 'rgba(16, 185, 129, 0.25)', color: '#6ee7b7' }
                            : wc.tone === 'caution'
                            ? { bg: 'rgba(245, 158, 11, 0.1)', border: 'rgba(251, 191, 36, 0.42)', badgeBg: 'rgba(245, 158, 11, 0.22)', color: '#fcd34d' }
                            : { bg: 'rgba(239, 68, 68, 0.1)', border: 'rgba(248, 113, 113, 0.48)', badgeBg: 'rgba(239, 68, 68, 0.22)', color: '#fca5a5' };
                        return (
                          <div
                            key={wIdx}
                            style={{
                              padding: '7px 9px',
                              borderRadius: 5,
                              background: style.bg,
                              border: `1px solid ${style.border}`,
                            }}
                          >
                            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                              <strong style={{ fontSize: 12, color: style.color }}>{wc.titleKo}</strong>
                              <span
                                style={{
                                  fontSize: 10.5,
                                  fontWeight: 700,
                                  padding: '1px 6px',
                                  borderRadius: 3,
                                  background: style.badgeBg,
                                  color: style.color,
                                }}
                              >
                                {wc.badgeKo}
                              </span>
                            </div>
                            <div style={{ fontSize: 11.5, color: '#e2e8f0', lineHeight: 1.48 }}>{wc.detailKo}</div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        );
      })()}

      {/* Section B: Engravable Uncut Skill Gems */}
      <div className="poe-panel engravable-gems-panel" style={{ padding: 16 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 16, color: '#ebd08b', display: 'flex', alignItems: 'center', gap: 7 }}>
              <Gem size={16} color="#38bdf8" />
              {companionBuild ? '스킬 젬 및 길들인 반려수' : '직접 각인할 미세공 스킬 젬'} ({stage.bracket?.supportSockets ?? 2}보조 소켓 기준 · 현재 Lv.{characterLevel})
            </h3>
            <p style={{ margin: '3px 0 0', fontSize: 12, color: '#94a3b8' }}>
              상단 레벨 슬라이더(현재 <strong>Lv.{characterLevel}</strong>)에 맞춰 각인 가능한 스킬, 연결 우선순위, 예상 마나를 함께 안내합니다. 같은 보조 젬이 부족하면 앞 순위 주력기부터 연결하세요.
            </p>
          </div>
          <a
            href="https://poe2db.tw/kr/Skill_Gems"
            target="_blank"
            rel="noreferrer"
            className="poe-btn-ghost"
            style={{ textDecoration: 'none' }}
          >
            PoE2DB 한글 젬 DB
            <ExternalLink size={12} />
          </a>
        </div>

        <div className="investment-order" style={{ marginBottom: 10 }}>
          {investmentQueue.length
            ? investmentQueue.map((item, i) => (
                <span key={i}>{i + 1}. {item.nameKo} → {item.firstSupport}</span>
              ))
            : '현재 보유 체크된 스킬에 연결할 보조 젬이 없습니다.'}
        </div>

        {stage.supportAttributeSummary && (() => {
          const s = stage.supportAttributeSummary;
          const attrColor = (req: number, avail: number) => (req > avail ? '#fca5a5' : '#e2e8f0');
          return (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 8,
                padding: '7px 11px',
                marginBottom: 10,
                borderRadius: 6,
                fontSize: 12,
                background: s.ok ? 'rgba(16, 185, 129, 0.08)' : 'rgba(245, 158, 11, 0.12)',
                border: `1px solid ${s.ok ? 'rgba(52, 211, 153, 0.35)' : 'rgba(251, 191, 36, 0.45)'}`,
                color: s.ok ? '#a7f3d0' : '#fde68a',
              }}
            >
              <span style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                {s.ok ? <CheckCircle2 size={13} color="#34d399" /> : <ShieldAlert size={13} color="#fbbf24" />}
                보조 젬 능력치 용량
              </span>
              <span style={{ color: '#94a3b8', fontSize: 11.5 }}>
                (패시브 {s.passivePoints}P 기준 · 보조 1개당 +5)
              </span>
              <span style={{ display: 'inline-flex', gap: 10, fontWeight: 600 }}>
                <span style={{ color: attrColor(s.required.STR, s.available.STR) }}>
                  <span style={{ color: '#f87171' }}>힘</span> {s.required.STR}/{s.available.STR}
                </span>
                <span style={{ color: attrColor(s.required.DEX, s.available.DEX) }}>
                  <span style={{ color: '#4ade80' }}>민첩</span> {s.required.DEX}/{s.available.DEX}
                </span>
                <span style={{ color: attrColor(s.required.INT, s.available.INT) }}>
                  <span style={{ color: '#60a5fa' }}>지능</span> {s.required.INT}/{s.available.INT}
                </span>
              </span>
            </div>
          );
        })()}

        <div style={{ display: 'grid', gap: 10 }}>
          {companionSupports.length > 0 && (
            <section className="poe-card" aria-label="길들인 반려수 보조젬" style={{padding:12,display:'grid',gap:8,fontSize:13}}>
              <strong style={{color:'#6ee7b7'}}>길들인 반려수 · 은빛날개 등 (포획 후)</strong>
              <div>스킬 창(G)에서 포획한 야수 이름이 표시된 젬의 보조 홈에 연결하세요. 포획 전 짐승 길들이기는 비워 두세요.</div>
              {companionSupports.map(({gem,slot,reason})=>(
                <div key={gem.id} style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}}>
                  <strong style={{color:'#ebd08b'}}>{slot}</strong>
                  <span className="gem-chip">
                    <span className={'gem-dot gem-'+gem.color}/>
                    {gem.nameKo}{showEnglishSub && ' ('+gem.nameEn+')'}
                    <small style={{color:'#7dd3fc'}}>{gem.craftingLevel}T</small>
                  </span>
                  <span style={{color:'#cbd5e1'}}>{reason}</span>
                </div>
              ))}
              <small style={{color:'#fcd34d'}}>충성심은 반려수 최대 생명력을 낮추고 본체 피해를 나눠 받게 하므로 생존이 불안하면 빼세요.</small>
            </section>
          )}
          {engravableLinks.map((sl, idx) => {
            const gemTier = Math.max(1, sl.active.craftingLevel || 1);
            const reqLv = sl.active.reqCharLevel ?? 1;
            const unlocked = reqLv <= characterLevel;
            const policy = sl.levelUpPolicy || 'priority_upgrade';
            const policyStyle = LEVEL_UP_POLICY_STYLES[policy] || LEVEL_UP_POLICY_STYLES.priority_upgrade;

            let dynamicLevelUpBadge = sl.levelUpBadgeKo || '최우선 레벨업';
            if (sl.active.nameKo==='회오리바람') {
              dynamicLevelUpBadge='초당 마나 유지 확인 후 강화';
            } else if (policy === 'priority_upgrade') {
              if (!unlocked) {
                dynamicLevelUpBadge = `Lv.${reqLv} 해금 후 최우선 레벨업`;
              } else if (maxGemTierNow > gemTier) {
                dynamicLevelUpBadge = `최우선 레벨업 · 지금 ${maxGemTierNow}등급 젬으로 업그레이드 추천`;
              } else {
                dynamicLevelUpBadge = `최우선 레벨업 · 현재 최신(${gemTier}등급)`;
              }
            } else if (policy === 'optional_upgrade') {
              if (unlocked && maxGemTierNow > gemTier) {
                dynamicLevelUpBadge = `여유 시 레벨업 (최대 ${maxGemTierNow}등급)`;
              } else {
                dynamicLevelUpBadge = '여유 시 레벨업';
              }
            } else if (policy === 'keep_low') {
              dynamicLevelUpBadge = `저레벨 유지 (${gemTier}등급 고정 권장)`;
            }

            const activeGemRec = gemDb.get(sl.active.id || '');
            const maxSupportTier = stage.bracket?.maxSupportTier ?? 5;
            const linkedSupports = sl.supports.filter((s) => (s.reqCharLevel || 1) <= characterLevel && (s.craftingLevel || 1) <= maxSupportTier);
            const costMultiplier = linkedSupports.reduce((v, s) => v * (gemDb.get(s.id || '')?.costMultiplier ?? 100) / 100, 1);
            const targetMaxTier = policy === 'keep_low' ? gemTier : Math.max(gemTier, maxGemTierNow);
            const manaInfo = unlocked ? manaTarget(activeGemRec, gemTier, targetMaxTier, costMultiplier, 0) : null;
            const isContinuous = Boolean(activeGemRec?.manaPerSecond);

            return (
              <div
                key={idx}
                className="poe-card"
                style={{
                  padding: '12px 14px',
                  borderColor: unlocked ? 'rgba(52, 211, 153, 0.45)' : 'rgba(245, 158, 11, 0.3)',
                  opacity: unlocked ? 1 : 0.84,
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: '#38bdf8' }}>{sl.role}</span>
                    <span style={{ fontSize: 11.5, color: '#94a3b8' }}>
                      {unlocked && maxGemTierNow > gemTier && policy !== 'keep_low'
                        ? `최초 해금 ${gemTier}등급 (요구 Lv.${reqLv}) · 현재 Lv.${characterLevel} 최대 ${maxGemTierNow}등급`
                        : `최초 해금 ${gemTier}등급 (요구 Lv.${reqLv})`}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
                    {onSetOwnedSkills && (
                      <button
                        type="button"
                        onClick={() => toggleOwnedSkill(sl.active.nameKo)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: 4,
                          cursor: 'pointer',
                          background: effectiveOwnedSet.has(sl.active.nameKo)
                            ? 'rgba(16, 185, 129, 0.18)'
                            : 'rgba(15, 23, 42, 0.85)',
                          border: `1px solid ${
                            effectiveOwnedSet.has(sl.active.nameKo)
                              ? 'rgba(52, 211, 153, 0.55)'
                              : 'rgba(71, 85, 105, 0.5)'
                          }`,
                          color: effectiveOwnedSet.has(sl.active.nameKo) ? '#6ee7b7' : '#94a3b8',
                        }}
                      >
                        {effectiveOwnedSet.has(sl.active.nameKo) ? '보유 중 ✓' : '미보유'}
                      </button>
                    )}

                    {unlocked ? (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontSize: 11.5,
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: 4,
                          background: 'rgba(16, 185, 129, 0.16)',
                          border: '1px solid rgba(52, 211, 153, 0.5)',
                          color: '#6ee7b7',
                        }}
                      >
                        <CheckCircle2 size={12} />
                        현재 Lv.{characterLevel} 각인 가능
                      </span>
                    ) : (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontSize: 11.5,
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: 4,
                          background: 'rgba(245, 158, 11, 0.14)',
                          border: '1px solid rgba(245, 158, 11, 0.45)',
                          color: '#fcd34d',
                        }}
                      >
                        <Lock size={12} />
                        Lv.{reqLv} 해금 ({gemTier}등급 젬 필요)
                      </span>
                    )}
                  </div>
                </div>

                {renderSupportChain(sl, false)}

                {(sl.levelUpNote || manaInfo?.cost != null) && (
                  <div
                    style={{
                      marginTop: 8,
                      padding: '6px 10px',
                      borderRadius: 6,
                      background: 'rgba(9, 13, 22, 0.72)',
                      border: '1px solid rgba(71, 85, 105, 0.35)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontSize: 11,
                        fontWeight: 700,
                        padding: '1px 7px',
                        borderRadius: 4,
                        background: policyStyle.bg,
                        border: `1px solid ${policyStyle.border}`,
                        color: policyStyle.color,
                      }}
                    >
                      {policy === 'keep_low' ? <PauseCircle size={12} /> : <ArrowUpCircle size={12} />}
                      {dynamicLevelUpBadge}
                    </span>
                    {manaInfo?.cost != null && (
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#7dd3fc' }}>
                        예상 마나 {manaInfo.cost} {isContinuous ? '/ 초' : '/ 회'}
                      </span>
                    )}
                    {sl.levelUpNote && (
                      <span style={{ fontSize: 11.5, color: '#cbd5e1', lineHeight: 1.45 }}>
                        {sl.active.nameKo==='회오리바람'?'포션에 의존한다면 등급을 유지하고, 적 무리 안에서만 짧게 회전하세요.':sl.levelUpNote}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Section C: In-Game Engraving Window Preview for Current Level */}
        {build.weaponTabKo && availableInGameTabByTier.length > 0 && (
          <div
            className="poe-card"
            style={{
              marginTop: 12,
              padding: '10px 12px',
              background: 'rgba(9, 12, 19, 0.85)',
              borderColor: 'rgba(56, 189, 248, 0.25)',
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, color: '#7dd3fc', marginBottom: 6 }}>
              현재 Lv.{characterLevel} 인게임 각인 창 ([{build.weaponTabKo}] 탭)에서 보이는 해금 스킬
            </div>
            <div style={{ display: 'grid', gap: 5 }}>
              {availableInGameTabByTier.map((grp) => (
                <div key={grp.tier} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, fontSize: 11.5 }}>
                  <span style={{ color: '#ebd08b', fontWeight: 700, minWidth: 82 }}>
                    {grp.tier}등급 (Lv.{grp.reqLv}+):
                  </span>
                  {grp.items.map((it) => (
                    <span
                      key={it.nameKo}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        padding: '2px 7px',
                        borderRadius: 4,
                        background: it.isBuildPick ? 'rgba(16, 185, 129, 0.18)' : 'rgba(30, 41, 59, 0.65)',
                        border: `1px solid ${it.isBuildPick ? 'rgba(52, 211, 153, 0.6)' : 'rgba(71, 85, 105, 0.4)'}`,
                        color: it.isBuildPick ? '#a7f3d0' : '#cbd5e1',
                        fontWeight: it.isBuildPick ? 700 : 400,
                      }}
                    >
                      <span className={`gem-dot gem-${it.color}`} style={{ width: 7, height: 7 }} />
                      {it.nameKo}
                      {it.isBuildPick ? ' ★추천' : ''}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Section D: Spirit Gems & Reservation Budget */}
      <div className="poe-panel" style={{ padding: 16 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 15.5, color: '#ebd08b', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Zap size={16} color="#f59e0b" />
              정신력 오라·전령 점유 세팅
            </h3>
            <p style={{ margin: '3px 0 0', fontSize: 12, color: '#94a3b8' }}>
              구간 최대 기본 정신력 {baseSpirit} 기준 · 총 사용량 <strong>{totalSpiritCost}</strong>
              {extraNeeded > 0 && (
                <span style={{ color: '#fbbf24', marginLeft: 8 }}>
                  (목걸이/갑옷/전직에서 추가 정신력 +{extraNeeded} 필요)
                </span>
              )}
            </p>
          </div>

          <div style={{ minWidth: 200 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 4 }}>
              <span>정신력 점유율</span>
              <strong style={{ color: extraNeeded > 0 ? '#fbbf24' : '#34d399' }}>
                {totalSpiritCost} / {Math.max(baseSpirit, totalSpiritCost)}
              </strong>
            </div>
            <div className="rating-track">
              <div
                className="rating-fill"
                style={{
                  width: `${Math.min(100, (totalSpiritCost / Math.max(baseSpirit, totalSpiritCost, 1)) * 100)}%`,
                  background: extraNeeded > 0 ? 'linear-gradient(90deg, #f59e0b, #ef4444)' : 'linear-gradient(90deg, #10b981, #38bdf8)',
                }}
              />
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
          {stage.spiritSetup.map((sp, i) => {
            const spTier = Math.max(4, sp.craftingLevel ?? 4);
            const spReqLv = sp.reqCharLevel ?? 10;
            const unlocked = spReqLv <= characterLevel;

            return (
              <div
                key={i}
                className="poe-card"
                style={{
                  padding: '10px 12px',
                  borderColor: unlocked ? 'rgba(52, 211, 153, 0.4)' : 'rgba(245, 158, 11, 0.35)',
                  opacity: unlocked ? 1 : 0.85,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13 }}>
                    <span className={`gem-dot gem-${sp.color}`} />
                    <span>{sp.nameKo}</span>
                    {showEnglishSub && (
                      <span style={{ fontSize: 11, color: '#94a3b8', fontWeight: 400 }}>({sp.nameEn})</span>
                    )}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span
                      style={{
                        fontSize: 11,
                        padding: '1px 6px',
                        borderRadius: 4,
                        background: unlocked ? 'rgba(16, 185, 129, 0.16)' : 'rgba(245, 158, 11, 0.15)',
                        color: unlocked ? '#6ee7b7' : '#fcd34d',
                        fontWeight: 600,
                      }}
                    >
                      {unlocked ? `${spTier}등급 · 활성 가능` : `Lv.${spReqLv} 해금 (${spTier}등급)`}
                    </span>
                    <span
                      style={{
                        fontSize: 11.5,
                        fontWeight: 700,
                        padding: '2px 7px',
                        borderRadius: 4,
                        background: 'rgba(245, 158, 11, 0.15)',
                        color: '#fcd34d',
                      }}
                    >
                      점유 {sp.cost}
                    </span>
                  </div>
                </div>
                <p style={{ margin: '6px 0 0', fontSize: 12, color: '#cbd5e1', lineHeight: 1.45 }}>{sp.note}</p>

                {(sp.levelUpPolicy || sp.levelUpNote) && (
                  <div
                    style={{
                      marginTop: 8,
                      padding: '7px 10px',
                      borderRadius: 6,
                      background: 'rgba(9, 13, 22, 0.72)',
                      border: '1px solid rgba(71, 85, 105, 0.35)',
                    }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8' }}>젬 레벨업</span>
                      {sp.levelUpBadgeKo && (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            fontSize: 10.5,
                            fontWeight: 700,
                            padding: '1px 7px',
                            borderRadius: 4,
                            background: (LEVEL_UP_POLICY_STYLES[sp.levelUpPolicy || 'optional_upgrade'] || LEVEL_UP_POLICY_STYLES.optional_upgrade).bg,
                            border: `1px solid ${(LEVEL_UP_POLICY_STYLES[sp.levelUpPolicy || 'optional_upgrade'] || LEVEL_UP_POLICY_STYLES.optional_upgrade).border}`,
                            color: (LEVEL_UP_POLICY_STYLES[sp.levelUpPolicy || 'optional_upgrade'] || LEVEL_UP_POLICY_STYLES.optional_upgrade).color,
                          }}
                        >
                          {sp.levelUpPolicy === 'keep_low' ? <PauseCircle size={11} /> : <ArrowUpCircle size={11} />}
                          {unlocked && maxGemTierNow > spTier && sp.levelUpPolicy && sp.levelUpPolicy !== 'keep_low'
                            ? `${sp.levelUpBadgeKo} · 최대 ${maxGemTierNow}등급`
                            : sp.levelUpBadgeKo}
                        </span>
                      )}
                    </div>
                    {sp.levelUpNote && (
                      <p style={{ margin: 0, fontSize: 11.5, color: '#cbd5e1', lineHeight: 1.45 }}>{sp.levelUpNote}</p>
                    )}
                  </div>
                )}

                {(sp.supportPolicy || sp.supportNote) && (
                  <div
                    style={{
                      marginTop: 8,
                      padding: '8px 10px',
                      borderRadius: 6,
                      background: 'rgba(9, 13, 22, 0.78)',
                      border: '1px solid rgba(71, 85, 105, 0.35)',
                    }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8' }}>보조 젬 가이드</span>
                      {sp.supportBadgeKo && (
                        <span
                          style={{
                            fontSize: 10.5,
                            fontWeight: 700,
                            padding: '1px 7px',
                            borderRadius: 4,
                            background: (SPIRIT_POLICY_STYLES[sp.supportPolicy || 'optional'] || SPIRIT_POLICY_STYLES.optional).bg,
                            border: `1px solid ${(SPIRIT_POLICY_STYLES[sp.supportPolicy || 'optional'] || SPIRIT_POLICY_STYLES.optional).border}`,
                            color: (SPIRIT_POLICY_STYLES[sp.supportPolicy || 'optional'] || SPIRIT_POLICY_STYLES.optional).color,
                          }}
                        >
                          {sp.supportBadgeKo}
                        </span>
                      )}
                    </div>

                    {sp.supportNote && (
                      <p style={{ margin: 0, fontSize: 11.5, color: '#cbd5e1', lineHeight: 1.45 }}>{sp.supportNote}</p>
                    )}

                    {sp.supports && sp.supports.length > 0 && (
                      <div style={{ marginTop: 7, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {sp.supports.map((sup, sIdx) => {
                          const supTier = Math.max(1, sup.craftingLevel ?? 1);
                          const supReqLv = sup.reqCharLevel ?? 1;
                          const supLocked = supReqLv > characterLevel;
                          return (
                            <span
                              key={sIdx}
                              title={`${sup.supportText || sup.nameKo} (보조 ${supTier}등급 · Lv.${supReqLv} 해금)`}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 5,
                                padding: '2px 7px',
                                borderRadius: 4,
                                background: 'rgba(15, 23, 42, 0.92)',
                                border: `1px ${supLocked ? 'dashed' : 'solid'} rgba(71, 85, 105, 0.6)`,
                                fontSize: 11.5,
                                color: '#e2e8f0',
                                opacity: supLocked ? 0.65 : 1,
                              }}
                            >
                              <span className={`gem-dot gem-${sup.color}`} style={{ width: 7, height: 7 }} />
                              <span>{sup.nameKo}</span>
                              <span
                                style={{
                                  fontSize: 10,
                                  padding: '0 4px',
                                  borderRadius: 3,
                                  background: supLocked ? 'rgba(245,158,11,0.16)' : 'rgba(56,189,248,0.14)',
                                  color: supLocked ? '#fcd34d' : '#7dd3fc',
                                  fontWeight: 700,
                                }}
                              >
                                {supTier}T
                              </span>
                              {sup.addsSpiritCost && (
                                <span
                                  style={{
                                    fontSize: 10,
                                    padding: '0 4px',
                                    borderRadius: 3,
                                    background: 'rgba(245, 158, 11, 0.18)',
                                    color: '#fcd34d',
                                    fontWeight: 700,
                                  }}
                                >
                                  +정신력
                                </span>
                              )}
                              {showEnglishSub && (
                                <span style={{ fontSize: 10.5, color: '#64748b' }}>({sup.nameEn})</span>
                              )}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {build.treePath.ascNotables.some((an) => an.choiceGuide) && (
          <div
            style={{
              marginTop: 12,
              padding: '10px 12px',
              borderRadius: 6,
              background: 'rgba(6, 78, 59, 0.18)',
              border: '1px solid rgba(52, 211, 153, 0.42)',
              display: 'grid',
              gap: 8,
            }}
          >
            <div style={{ fontSize: 12.5, fontWeight: 700, color: '#34d399', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={14} color="#34d399" />
              <span>전직 노드 내부 선택 가이드 ({build.ascendancyNameKo})</span>
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {build.treePath.ascNotables
                .filter((an) => an.choiceGuide)
                .map((an) => {
                  const cg = an.choiceGuide!;
                  return (
                    <div
                      key={an.id}
                      style={{
                        padding: '8px 10px',
                        borderRadius: 5,
                        background: 'rgba(10, 15, 26, 0.78)',
                        border: '1px solid rgba(52, 211, 153, 0.28)',
                        display: 'grid',
                        gap: 5,
                      }}
                    >
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6, fontSize: 12 }}>
                        <strong style={{ color: '#fcd34d' }}>
                          {an.trialTier}차 시련 · {an.name}
                          {showEnglishSub && an.nameEn && an.nameEn !== an.name ? ` (${an.nameEn})` : ''}
                        </strong>
                        <span
                          style={{
                            padding: '2px 7px',
                            borderRadius: 4,
                            background: 'rgba(16, 185, 129, 0.2)',
                            border: '1px solid rgba(52, 211, 153, 0.55)',
                            color: '#6ee7b7',
                            fontWeight: 700,
                            fontSize: 11.5,
                          }}
                        >
                          추천: {cg.recommendedIndex + 1}. {cg.recommendedLabelKo}
                          {showEnglishSub && cg.recommendedLabelEn && cg.recommendedLabelEn !== cg.recommendedLabelKo
                            ? ` (${cg.recommendedLabelEn})`
                            : ''}
                        </span>
                      </div>
                      <div style={{ fontSize: 11.5, color: '#d1fae5', lineHeight: 1.45 }}>{cg.reasonKo}</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                        {cg.options.map((opt) => {
                          const isRec = String(opt.key) === String(cg.recommendedKey);
                          return (
                            <span
                              key={opt.key}
                              title={opt.descriptionKo || opt.stats.join(' / ')}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 4,
                                padding: '2px 7px',
                                borderRadius: 4,
                                fontSize: 11,
                                fontWeight: isRec ? 700 : 500,
                                background: isRec ? 'rgba(16, 185, 129, 0.2)' : 'rgba(15, 23, 42, 0.85)',
                                border: `1px solid ${isRec ? 'rgba(52, 211, 153, 0.6)' : 'rgba(71, 85, 105, 0.5)'}`,
                                color: isRec ? '#a7f3d0' : '#94a3b8',
                              }}
                            >
                              {opt.index + 1}. {opt.labelKo}
                              {isRec ? ' (추천)' : ''}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {build.altAscendancyNote && (
          <div
            style={{
              marginTop: 12,
              padding: '8px 11px',
              borderRadius: 6,
              background: 'rgba(17, 24, 39, 0.8)',
              border: '1px solid rgba(154, 120, 65, 0.3)',
              fontSize: 12,
              color: '#cbd5e1',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <ShieldAlert size={14} color="#ebd08b" />
            <span>
              <strong style={{ color: '#ebd08b' }}>보조 전직 대안 팁:</strong> {build.altAscendancyNote}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
