import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckSquare,
  Compass,
  Filter,
  HeartPulse,
  RotateCcw,
  ScrollText,
  Shield,
  Sparkles,
  Square,
  Star,
  Wrench,
} from 'lucide-react';
import { ActQuestGuideData, ActQuestItem, ClassBuild, QuestRewardCategory } from '../types';

interface ActQuestsPanelProps {
  guide: ActQuestGuideData | null;
  build: ClassBuild;
  characterLevel: number;
  showEnglishSub: boolean;
  completedIds: string[];
  selectedAct: string;
  hideCompleted: boolean;
  onToggleQuest: (questId: string) => void;
  onSelectAct: (actId: string) => void;
  onToggleHideCompleted: () => void;
  onResetBuildQuests: () => void;
}

type CategoryFilterKey = 'all' | 'passive' | 'spirit' | 'defense' | 'choice' | 'ascendancy' | 'utility';

const CATEGORY_FILTER_OPTIONS: { key: CategoryFilterKey; label: string }[] = [
  { key: 'all', label: '전체 보상' },
  { key: 'passive', label: '패시브 포인트' },
  { key: 'spirit', label: '정신력 (+100)' },
  { key: 'defense', label: '저항 · 생명 · 마나' },
  { key: 'choice', label: '영구 선택 버프' },
  { key: 'ascendancy', label: '전직 시련 (8P)' },
  { key: 'utility', label: '작업대 · 유틸' },
];

const CATEGORY_STYLE: Record<
  QuestRewardCategory,
  { bg: string; border: string; color: string; tagKo: string }
> = {
  passive: {
    bg: 'rgba(235, 208, 139, 0.14)',
    border: 'rgba(235, 208, 139, 0.45)',
    color: '#ebd08b',
    tagKo: '패시브',
  },
  spirit: {
    bg: 'rgba(244, 114, 182, 0.14)',
    border: 'rgba(244, 114, 182, 0.45)',
    color: '#f9a8d4',
    tagKo: '정신력',
  },
  resistance: {
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.45)',
    color: '#7dd3fc',
    tagKo: '저항',
  },
  stat: {
    bg: 'rgba(59, 130, 246, 0.14)',
    border: 'rgba(59, 130, 246, 0.45)',
    color: '#93c5fd',
    tagKo: '생존/스탯',
  },
  choice: {
    bg: 'rgba(245, 158, 11, 0.14)',
    border: 'rgba(245, 158, 11, 0.48)',
    color: '#fcd34d',
    tagKo: '영구 선택',
  },
  ascendancy: {
    bg: 'rgba(52, 211, 153, 0.14)',
    border: 'rgba(52, 211, 153, 0.45)',
    color: '#6ee7b7',
    tagKo: '전직',
  },
  utility: {
    bg: 'rgba(148, 163, 184, 0.14)',
    border: 'rgba(148, 163, 184, 0.42)',
    color: '#cbd5e1',
    tagKo: '작업대',
  },
};

export function getActIdForLevel(level: number): string {
  if (level <= 15) return 'act1';
  if (level <= 32) return 'act2';
  if (level <= 45) return 'act3';
  if (level <= 53) return 'act4';
  if (level <= 60) return 'act5';
  if (level <= 64) return 'act6';
  return 'endgame';
}

function matchesCategoryFilter(item: ActQuestItem, cat: CategoryFilterKey): boolean {
  if (cat === 'all') return true;
  if (cat === 'defense') return item.rewardCategory === 'resistance' || item.rewardCategory === 'stat';
  return item.rewardCategory === cat;
}

export const ActQuestsPanel: React.FC<ActQuestsPanelProps> = ({
  guide,
  build,
  characterLevel,
  showEnglishSub,
  completedIds,
  selectedAct,
  hideCompleted,
  onToggleQuest,
  onSelectAct,
  onToggleHideCompleted,
  onResetBuildQuests,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilterKey>('all');

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);
  const currentLevelActId = useMemo(() => getActIdForLevel(characterLevel), [characterLevel]);

  const progressStats = useMemo(() => {
    if (!guide) {
      return {
        earnedPassive: 0,
        earnedSpirit: 0,
        earnedAsc: 0,
        completedCount: 0,
        resDone: 0,
        resTotal: 0,
        statDone: 0,
        statTotal: 0,
        choiceDone: 0,
        choiceTotal: 0,
        utilDone: 0,
        utilTotal: 0,
      };
    }
    let earnedPassive = 0;
    let earnedSpirit = 0;
    let earnedAsc = 0;
    let completedCount = 0;
    let resDone = 0;
    let resTotal = 0;
    let statDone = 0;
    let statTotal = 0;
    let choiceDone = 0;
    let choiceTotal = 0;
    let utilDone = 0;
    let utilTotal = 0;

    for (const item of guide.items) {
      if (item.rewardCategory === 'resistance') resTotal += 1;
      if (item.rewardCategory === 'stat') statTotal += 1;
      if (item.rewardCategory === 'choice') choiceTotal += 1;
      if (item.rewardCategory === 'utility') utilTotal += 1;
      if (!completedSet.has(item.id)) continue;
      completedCount += 1;
      earnedPassive += item.passivePoints || 0;
      earnedSpirit += item.spiritBonus || 0;
      earnedAsc += item.ascPoints || 0;
      if (item.rewardCategory === 'resistance') resDone += 1;
      if (item.rewardCategory === 'stat') statDone += 1;
      if (item.rewardCategory === 'choice') choiceDone += 1;
      if (item.rewardCategory === 'utility') utilDone += 1;
    }

    return {
      earnedPassive,
      earnedSpirit,
      earnedAsc,
      completedCount,
      resDone,
      resTotal,
      statDone,
      statTotal,
      choiceDone,
      choiceTotal,
      utilDone,
      utilTotal,
    };
  }, [guide, completedSet]);

  const actStatsById = useMemo(() => {
    const map: Record<string, { total: number; done: number }> = {};
    if (!guide) return map;
    for (const act of guide.acts) {
      map[act.id] = { total: 0, done: 0 };
    }
    for (const item of guide.items) {
      if (!map[item.actId]) map[item.actId] = { total: 0, done: 0 };
      map[item.actId].total += 1;
      if (completedSet.has(item.id)) map[item.actId].done += 1;
    }
    return map;
  }, [guide, completedSet]);

  const groupedActs = useMemo(() => {
    if (!guide) return [];
    return guide.acts
      .filter((act) => selectedAct === 'all' || act.id === selectedAct)
      .map((act) => {
        const allForAct = guide.items.filter((it) => it.actId === act.id);
        const visibleItems = allForAct.filter((it) => {
          if (!matchesCategoryFilter(it, categoryFilter)) return false;
          if (hideCompleted && completedSet.has(it.id)) return false;
          return true;
        });
        return {
          act,
          totalForAct: allForAct.length,
          doneForAct: allForAct.filter((it) => completedSet.has(it.id)).length,
          visibleItems,
        };
      })
      .filter((group) => group.visibleItems.length > 0 || selectedAct === group.act.id);
  }, [guide, selectedAct, categoryFilter, hideCompleted, completedSet]);

  if (!guide) {
    return (
      <section className="poe-panel" style={{ padding: 24, textAlign: 'center', color: '#ebd08b' }}>
        액트별 필수 퀘스트 데이터를 불러오는 중입니다...
      </section>
    );
  }

  const totalPassive = guide.totals.totalPassivePoints || 25;
  const totalSpirit = guide.totals.totalSpirit || 100;
  const totalAsc = guide.totals.totalAscPoints || 8;
  const totalItems = guide.totals.totalItems || guide.items.length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Top Permanent Bonuses Summary Bar */}
      <section className="poe-panel" style={{ padding: 16 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
            marginBottom: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ScrollText size={18} color="#ebd08b" />
            <div>
              <h3 className="font-display" style={{ margin: 0, fontSize: 16.5, color: '#ebd08b' }}>
                액트별 필수 퀘스트 · 영구 보상 트래커 ({build.classNameKo} · {build.ascendancyNameKo})
              </h3>
              <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>
                스킬 포인트, 정신력, 저항, 영구 버프·작업대 보상을 체크하면 빌드별로 자동 저장됩니다.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="poe-btn-ghost"
              onClick={() => onSelectAct(currentLevelActId)}
              title="현재 캐릭터 레벨에 해당하는 액트로 이동"
            >
              <Compass size={14} color="#38bdf8" />
              현재 Lv.{characterLevel} 액트 보기
            </button>
            <button
              type="button"
              className="poe-btn-ghost"
              onClick={onResetBuildQuests}
              disabled={progressStats.completedCount === 0}
              style={{ opacity: progressStats.completedCount === 0 ? 0.5 : 1 }}
            >
              <RotateCcw size={13} />
              현재 빌드 체크 초기화
            </button>
          </div>
        </div>

        {/* 4 Summary Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 10,
          }}
        >
          <div className="poe-card" style={{ padding: '10px 12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
              <span style={{ color: '#cbd5e1', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Sparkles size={13} color="#ebd08b" /> 획득 패시브 포인트
              </span>
              <strong style={{ color: '#ebd08b' }}>
                +{progressStats.earnedPassive} / +{totalPassive} P
              </strong>
            </div>
            <div className="rating-track" style={{ marginTop: 7 }}>
              <div
                className="rating-fill"
                style={{
                  width: `${Math.min(100, (progressStats.earnedPassive / totalPassive) * 100)}%`,
                  background: 'linear-gradient(90deg, #a17935, #ebd08b)',
                }}
              />
            </div>
            <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 5 }}>
              특화의 서(2P×12) + 5막 수로(+1P)
            </div>
          </div>

          <div className="poe-card" style={{ padding: '10px 12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
              <span style={{ color: '#cbd5e1', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <HeartPulse size={13} color="#f9a8d4" /> 획득 영구 정신력
              </span>
              <strong style={{ color: '#f9a8d4' }}>
                +{progressStats.earnedSpirit} / +{totalSpirit}
              </strong>
            </div>
            <div className="rating-track" style={{ marginTop: 7 }}>
              <div
                className="rating-fill"
                style={{
                  width: `${Math.min(100, (progressStats.earnedSpirit / totalSpirit) * 100)}%`,
                  background: 'linear-gradient(90deg, #be185d, #f9a8d4)',
                }}
              />
            </div>
            <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 5 }}>
              1막(+30) · 3막(+30) · 5막(+40) 두개골 보상
            </div>
          </div>

          <div className="poe-card" style={{ padding: '10px 12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
              <span style={{ color: '#cbd5e1', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Award size={13} color="#34d399" /> 전직 시련 포인트
              </span>
              <strong style={{ color: '#34d399' }}>
                +{progressStats.earnedAsc} / +{totalAsc} P
              </strong>
            </div>
            <div className="rating-track" style={{ marginTop: 7 }}>
              <div
                className="rating-fill"
                style={{
                  width: `${Math.min(100, (progressStats.earnedAsc / totalAsc) * 100)}%`,
                  background: 'linear-gradient(90deg, #059669, #34d399)',
                }}
              />
            </div>
            <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 5 }}>
              1차(2막) · 2차(3막) · 3·4차(엔드게임 시련)
            </div>
          </div>

          <div className="poe-card" style={{ padding: '10px 12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
              <span style={{ color: '#cbd5e1', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Shield size={13} color="#38bdf8" /> 전체 필수 퀘스트 완료율
              </span>
              <strong style={{ color: '#38bdf8' }}>
                {progressStats.completedCount} / {totalItems} 완료
              </strong>
            </div>
            <div className="rating-track" style={{ marginTop: 7 }}>
              <div
                className="rating-fill"
                style={{
                  width: `${Math.min(100, (progressStats.completedCount / totalItems) * 100)}%`,
                  background: 'linear-gradient(90deg, #0284c7, #38bdf8)',
                }}
              />
            </div>
            <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 5 }}>
              저항 {progressStats.resDone}/{progressStats.resTotal} · 생존/마나 {progressStats.statDone}/{progressStats.statTotal} · 선택 {progressStats.choiceDone}/{progressStats.choiceTotal} · 작업대 {progressStats.utilDone}/{progressStats.utilTotal}
            </div>
          </div>
        </div>
      </section>

      {/* Act Filter Strip + Category Filter Bar */}
      <section className="poe-panel" style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
          <button
            type="button"
            className={`poe-btn-ghost ${selectedAct === 'all' ? 'active' : ''}`}
            onClick={() => onSelectAct('all')}
          >
            전체 ({progressStats.completedCount}/{totalItems})
          </button>

          {guide.acts.map((act) => {
            const st = actStatsById[act.id] || { total: 0, done: 0 };
            const isSelected = selectedAct === act.id;
            const isCurrentLvAct = currentLevelActId === act.id;
            const isAllDone = st.total > 0 && st.done === st.total;
            return (
              <button
                key={act.id}
                type="button"
                className={`poe-btn-ghost ${isSelected ? 'active' : ''}`}
                onClick={() => onSelectAct(act.id)}
                style={{
                  borderColor: isSelected
                    ? '#38bdf8'
                    : isCurrentLvAct
                    ? 'rgba(56, 189, 248, 0.45)'
                    : isAllDone
                    ? 'rgba(52, 211, 153, 0.45)'
                    : undefined,
                }}
              >
                <span style={{ fontWeight: 700 }}>{act.shortLabelKo}</span>
                <span style={{ fontSize: 11, color: isAllDone ? '#6ee7b7' : '#94a3b8' }}>
                  {st.done}/{st.total}
                </span>
                {isCurrentLvAct && (
                  <span
                    style={{
                      fontSize: 10,
                      padding: '1px 5px',
                      borderRadius: 4,
                      background: 'rgba(56, 189, 248, 0.2)',
                      color: '#7dd3fc',
                      fontWeight: 700,
                    }}
                  >
                    Lv.{characterLevel}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
            paddingTop: 8,
            borderTop: '1px solid rgba(154, 120, 65, 0.2)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 12, color: '#94a3b8', display: 'inline-flex', alignItems: 'center', gap: 4, marginRight: 4 }}>
              <Filter size={13} /> 보상 필터:
            </span>
            {CATEGORY_FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                className={`poe-btn-ghost ${categoryFilter === opt.key ? 'active' : ''}`}
                style={{ padding: '4px 9px', fontSize: 12 }}
                onClick={() => setCategoryFilter(opt.key)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`poe-btn-ghost ${hideCompleted ? 'active' : ''}`}
            style={{ padding: '4px 10px', fontSize: 12 }}
            onClick={onToggleHideCompleted}
          >
            {hideCompleted ? <CheckSquare size={13} color="#38bdf8" /> : <Square size={13} />}
            미완료만 보기
          </button>
        </div>
      </section>

      {/* Grouped Act Quest Cards */}
      {groupedActs.length === 0 ? (
        <section className="poe-panel" style={{ padding: 28, textAlign: 'center', color: '#94a3b8' }}>
          선택한 필터 조건에 해당하는 미완료 퀘스트가 없습니다. 필터를 조정하거나 [미완료만 보기]를 해제하세요.
        </section>
      ) : (
        groupedActs.map(({ act, totalForAct, doneForAct, visibleItems }) => {
          const isCurrentLvAct = currentLevelActId === act.id;
          return (
            <section
              key={act.id}
              className="poe-panel"
              style={{
                padding: 14,
                borderColor: isCurrentLvAct ? 'rgba(56, 189, 248, 0.5)' : undefined,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 10,
                  paddingBottom: 8,
                  borderBottom: '1px solid rgba(154, 120, 65, 0.25)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <h4 className="font-display" style={{ margin: 0, fontSize: 15.5, color: '#ebd08b' }}>
                    {act.titleKo}
                  </h4>
                  {showEnglishSub && (
                    <span style={{ fontSize: 12, color: '#94a3b8' }}>({act.titleEn})</span>
                  )}
                  <span className="badge-tier">{act.levelRangeLabel}</span>
                  {isCurrentLvAct && (
                    <span className="badge-new">현재 Lv.{characterLevel} 권장 구간</span>
                  )}
                </div>

                <div style={{ fontSize: 12.5, fontWeight: 700, color: doneForAct === totalForAct ? '#34d399' : '#cbd5e1' }}>
                  진행률 {doneForAct} / {totalForAct} 완료
                </div>
              </div>

              {visibleItems.length === 0 ? (
                <div style={{ padding: '14px 10px', textAlign: 'center', color: '#6ee7b7', fontSize: 13 }}>
                  이 액트의 해당 보상 퀘스트를 모두 완료했습니다!
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {visibleItems.map((item) => {
                    const checked = completedSet.has(item.id);
                    const catStyle = CATEGORY_STYLE[item.rewardCategory] || CATEGORY_STYLE.utility;
                    return (
                      <div
                        key={item.id}
                        className="poe-card"
                        role="checkbox"
                        aria-checked={checked}
                        tabIndex={0}
                        onClick={() => onToggleQuest(item.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onToggleQuest(item.id);
                          }
                        }}
                        style={{
                          padding: '11px 13px',
                          cursor: 'pointer',
                          borderColor: checked ? 'rgba(52, 211, 153, 0.45)' : 'rgba(154, 120, 65, 0.35)',
                          background: checked ? 'rgba(16, 40, 34, 0.42)' : 'rgba(14, 17, 25, 0.92)',
                          transition: 'all 0.14s ease',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 11 }}>
                          <div style={{ paddingTop: 2, flexShrink: 0 }}>
                            {checked ? (
                              <CheckSquare size={19} color="#34d399" />
                            ) : (
                              <Square size={19} color="#9a7841" />
                            )}
                          </div>

                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                gap: 7,
                                marginBottom: 4,
                              }}
                            >
                              <span
                                style={{
                                  fontSize: 11.5,
                                  fontWeight: 700,
                                  padding: '2px 8px',
                                  borderRadius: 999,
                                  background: catStyle.bg,
                                  border: `1px solid ${catStyle.border}`,
                                  color: catStyle.color,
                                }}
                              >
                                {item.rewardLabelKo}
                              </span>

                              <span
                                style={{
                                  fontSize: 11,
                                  padding: '1px 6px',
                                  borderRadius: 4,
                                  background: 'rgba(148, 163, 184, 0.12)',
                                  border: '1px solid rgba(148, 163, 184, 0.3)',
                                  color: '#cbd5e1',
                                }}
                              >
                                {item.areaKo}
                                {showEnglishSub ? ` (${item.areaEn})` : ''} · Lv.{item.zoneLevel}
                              </span>

                              <strong
                                style={{
                                  fontSize: 13.5,
                                  color: checked ? '#a7f3d0' : '#f1f5f9',
                                  textDecoration: checked ? 'line-through' : 'none',
                                }}
                              >
                                {item.questOrTargetKo}
                                {showEnglishSub ? (
                                  <span style={{ fontWeight: 400, fontSize: 12, color: '#94a3b8', marginLeft: 6 }}>
                                    ({item.questOrTargetEn})
                                  </span>
                                ) : null}
                              </strong>

                              {item.isChoice && (
                                <span
                                  style={{
                                    fontSize: 10.5,
                                    padding: '1px 6px',
                                    borderRadius: 4,
                                    background: item.isRespecable
                                      ? 'rgba(56, 189, 248, 0.14)'
                                      : 'rgba(248, 113, 113, 0.15)',
                                    border: item.isRespecable
                                      ? '1px solid rgba(56, 189, 248, 0.4)'
                                      : '1px solid rgba(248, 113, 113, 0.45)',
                                    color: item.isRespecable ? '#7dd3fc' : '#fca5a5',
                                    fontWeight: 600,
                                  }}
                                >
                                  {item.isRespecable ? '재선택 가능' : '영구 고정 · 신중 선택'}
                                </span>
                              )}
                            </div>

                            <div style={{ fontSize: 12.5, lineHeight: 1.55, color: checked ? '#94a3b8' : '#cbd5e1' }}>
                              {item.howToKo}
                            </div>

                            {item.isChoice && item.choices && item.choices.length > 0 && (
                              <div
                                style={{
                                  marginTop: 8,
                                  padding: '8px 10px',
                                  borderRadius: 6,
                                  background: 'rgba(9, 12, 18, 0.85)',
                                  border: '1px solid rgba(245, 158, 11, 0.25)',
                                  display: 'grid',
                                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                                  gap: 7,
                                }}
                              >
                                {item.choices.map((ch, idx) => {
                                  const isRecommended = ch.recommendedForAttrs.includes(build.attr);
                                  return (
                                    <div
                                      key={idx}
                                      style={{
                                        padding: '6px 9px',
                                        borderRadius: 5,
                                        background: isRecommended
                                          ? 'rgba(16, 185, 129, 0.12)'
                                          : 'rgba(20, 24, 34, 0.85)',
                                        border: isRecommended
                                          ? '1px solid rgba(52, 211, 153, 0.55)'
                                          : '1px solid rgba(148, 163, 184, 0.2)',
                                      }}
                                    >
                                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 5, marginBottom: 3 }}>
                                        {isRecommended && (
                                          <span
                                            style={{
                                              display: 'inline-flex',
                                              alignItems: 'center',
                                              gap: 3,
                                              fontSize: 10.5,
                                              fontWeight: 700,
                                              padding: '1px 6px',
                                              borderRadius: 4,
                                              background: 'rgba(16, 185, 129, 0.22)',
                                              color: '#6ee7b7',
                                            }}
                                          >
                                            <Star size={10} fill="#6ee7b7" /> {build.classNameKo}({build.attr}) 추천
                                          </span>
                                        )}
                                        <span style={{ fontSize: 12, fontWeight: 700, color: isRecommended ? '#a7f3d0' : '#e2e8f0' }}>
                                          {ch.labelKo}
                                        </span>
                                      </div>
                                      <div style={{ fontSize: 11.5, color: '#94a3b8', lineHeight: 1.45 }}>
                                        {ch.noteKo}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>

                          <div style={{ flexShrink: 0, paddingTop: 2 }}>
                            {item.rewardCategory === 'utility' ? (
                              <Wrench size={15} color="#94a3b8" />
                            ) : null}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })
      )}
    </div>
  );
};
