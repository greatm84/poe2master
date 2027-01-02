import React, { useMemo } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { ClassBuild } from '../types';
import { RecommendationDetails } from './RecommendationDetails';

interface ClassSelectorStripProps {
  builds: ClassBuild[];
  selectedId: string;
  lastBuildByClass?: Record<string, string>;
  showEnglishSub: boolean;
  onSelect: (buildId: string) => void;
}

const ATTR_COLORS: Record<ClassBuild['attr'], string> = {
  STR: 'linear-gradient(90deg, #ef4444, #b91c1c)',
  DEX: 'linear-gradient(90deg, #22c55e, #15803d)',
  INT: 'linear-gradient(90deg, #3b82f6, #1d4ed8)',
  'STR/DEX': 'linear-gradient(90deg, #ef4444, #22c55e)',
  'DEX/INT': 'linear-gradient(90deg, #22c55e, #3b82f6)',
  'STR/INT': 'linear-gradient(90deg, #ef4444, #3b82f6)',
};

const ATTR_KO: Record<ClassBuild['attr'], string> = {
  STR: '근력',
  DEX: '민첩',
  INT: '지능',
  'STR/DEX': '근력 · 민첩',
  'DEX/INT': '민첩 · 지능',
  'STR/INT': '근력 · 지능',
};

interface ClassGroup {
  classId: string;
  classNameKo: string;
  classNameEn: string;
  attr: ClassBuild['attr'];
  isNew10: boolean;
  builds: ClassBuild[];
}

export const ClassSelectorStrip: React.FC<ClassSelectorStripProps> = ({
  builds,
  selectedId,
  lastBuildByClass,
  showEnglishSub,
  onSelect,
}) => {
  const classGroups = useMemo<ClassGroup[]>(() => {
    const map = new Map<string, ClassGroup>();
    for (const b of builds) {
      let grp = map.get(b.classId);
      if (!grp) {
        grp = {
          classId: b.classId,
          classNameKo: b.classNameKo,
          classNameEn: b.classNameEn,
          attr: b.attr,
          isNew10: b.isNew10,
          builds: [],
        };
        map.set(b.classId, grp);
      }
      grp.builds.push(b);
    }
    return Array.from(map.values());
  }, [builds]);

  const selectedBuild = useMemo(
    () => builds.find((b) => b.id === selectedId) || builds[0] || null,
    [builds, selectedId]
  );

  const activeGroup = useMemo(
    () => classGroups.find((g) => g.classId === selectedBuild?.classId) || classGroups[0] || null,
    [classGroups, selectedBuild?.classId]
  );

  const custom = activeGroup?.builds.filter(b=>!b.player && !b.prediction) ?? [];
  const prediction = activeGroup?.builds.find(b=>b.prediction);
  const morePlayers = activeGroup?.builds.slice(3).filter(b=>b.player) ?? [];
  const handleSelectClass = (grp: ClassGroup) => {
    const rememberedId = lastBuildByClass?.[grp.classId];
    const target =
      (rememberedId && grp.builds.find((b) => b.id === rememberedId)) || grp.builds[0];
    if (target) {
      onSelect(target.id);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* Level 1: 10-Class Selector Strip */}
      <section className="poe-panel class-strip" aria-label="직업 선택">
        {classGroups.map((grp) => {
          const isClassSelected = activeGroup?.classId === grp.classId;
          const activeSubBuild = isClassSelected
            ? selectedBuild
            : (lastBuildByClass?.[grp.classId] &&
                grp.builds.find((b) => b.id === lastBuildByClass[grp.classId])) ||
              grp.builds[0];

          return (
            <button
              key={grp.classId}
              type="button"
              className={`class-tile ${isClassSelected ? 'selected' : ''}`}
              onClick={() => handleSelectClass(grp)}
            >
              <div className="attr-bar" style={{ background: ATTR_COLORS[grp.attr] }} />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: 13,
                    color: isClassSelected ? '#ebd08b' : '#f1f5f9',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {grp.classNameKo}
                </span>
                <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                  {grp.isNew10 && <span className="badge-new">1.0</span>}
                  <span className="build-count-badge">추천 {Math.min(3,grp.builds.length)}</span>
                </div>
              </div>
              <div
                style={{
                  fontSize: 11.5,
                  color: isClassSelected ? '#bae6fd' : '#cbd5e1',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {activeSubBuild?.ascendancyNameKo}
              </div>
              <div
                style={{
                  fontSize: 10.5,
                  color: '#64748b',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {showEnglishSub ? `${grp.classNameEn} · ${ATTR_KO[grp.attr]}` : ATTR_KO[grp.attr]}
              </div>
            </button>
          );
        })}
      </section>

      {/* Level 2: Recommended Builds for Selected Class */}
      {activeGroup && (
        <section
          className="poe-panel build-variant-panel"
          aria-label={`${activeGroup.classNameKo} 추천 빌드 선택`}
        >
          <div className="build-variant-header">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <Sparkles size={15} color="#ebd08b" />
              <span className="font-display" style={{ fontSize: 14.5, fontWeight: 700, color: '#ebd08b' }}>
                [{activeGroup.classNameKo}] 추천 TOP 3 · 후보 {activeGroup.builds.length}개
              </span>
              <span style={{fontSize:12,color:'#94a3b8'}}>
                공개 PoB {activeGroup.builds.filter(b=>b.player).length}개 · 커스텀 {custom.length}개{prediction && ' · 자체 예측 1개'}
              </span>
              {showEnglishSub && (
                <span style={{ fontSize: 12, color: '#94a3b8' }}>({activeGroup.classNameEn})</span>
              )}
            </div>
            <span style={{ fontSize: 12, color: '#94a3b8' }}>
              종결 빌드 기준 · 메타 30% · 영상 및 가이드 20% · 능력치 시뮬레이션 50%
            </span>
          </div>

          <div className="build-variant-grid">
            {activeGroup.builds.slice(0,3).map((b) => {
              const isSelected = b.id === selectedBuild?.id;
              return (
                <button
                  key={b.id}
                  data-build-id={b.player ? b.id : undefined}
                  type="button"
                  className={`build-variant-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => onSelect(b.id)}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 6,
                    }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 5 }}>
                      <span className="badge-tier">{b.recommendation ? `${b.recommendation.rank}위 · ${b.recommendation.score}점` : '기본 가이드'}</span>
                      {!b.player && <small style={{color:'#6ee7b7'}}>{b.prediction?'자체 예측':'커스텀'}</small>}
                      {b.recommendation?.partial && <small style={{color:'#fbbf24'}}>일부 추정</small>}
                      <span style={{ fontSize: 12, fontWeight: 700, color: '#38bdf8' }}>
                        {b.ascendancyNameKo}
                        {showEnglishSub ? ` (${b.ascendancyNameEn})` : ''}
                      </span>
                      {b.archetypeBadgeKo && (
                        <span className="archetype-pill">{b.archetypeBadgeKo}</span>
                      )}
                    </div>
                    {isSelected && (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 3,
                          fontSize: 11,
                          fontWeight: 700,
                          color: '#34d399',
                        }}
                      >
                        <CheckCircle2 size={13} />
                        선택됨
                      </span>
                    )}
                  </div>

                  <div
                    style={{
                      fontSize: 13.5,
                      fontWeight: 700,
                      color: isSelected ? '#ebd08b' : '#f1f5f9',
                      lineHeight: 1.35,
                    }}
                  >
                    {b.buildTitleKo}
                  </div>
                  {showEnglishSub && (
                    <div style={{ fontSize: 11, color: '#64748b', marginTop: -2 }}>{b.buildTitleEn}</div>
                  )}

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {b.playstyleTags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: 10.5,
                          padding: '2px 7px',
                          borderRadius: 999,
                          background: 'rgba(148, 163, 184, 0.1)',
                          border: '1px solid rgba(148, 163, 184, 0.25)',
                          color: '#cbd5e1',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {b.recommendation && <div className="variant-ratings-mini">
                    <span>메타 <strong>{b.recommendation.usage}</strong>/30</span>
                    <span>가이드 <strong>{b.recommendation.media}</strong>/20</span>
                    <span>시뮬레이션 <strong>{b.recommendation.simulation}</strong>/50</span>
                  </div>}
                </button>
              );
            })}
          </div>
          {prediction?.prediction && <section className="rank-detail" aria-label="자체 예측 빌드">
            <strong style={{color:'#6ee7b7'}}>자체 예측 추천</strong>　주력기 {prediction.prediction.skills}종 · 패시브 경로별 보조 조합 {prediction.prediction.tested.toLocaleString()}건 비교
            <div className="other-builds">
              <button type="button" className="poe-btn-ghost" data-build-id={prediction.id}
                aria-pressed={selectedId===prediction.id} onClick={()=>onSelect(prediction.id)}>
                {selectedId===prediction.id && '✓ '}{prediction.buildTitleKo} · 시뮬레이션 {prediction.recommendation?.simulation} / 50
              </button>
              <span>{prediction.recommendation?.sim.items.join(' · ')}</span>
            </div>
          </section>}
          {custom.length>0 && <section className="rank-detail" aria-label="시너지 커스텀 빌드">
            <strong>시너지 커스텀 빌드 · {custom.length}개</strong>　상위 3개에 포함된 빌드도 모두 표시합니다.
            <div className="other-builds">
              {custom.map(b=><button type="button" key={b.id} data-build-id={b.id}
                aria-pressed={selectedId===b.id} className="poe-btn-ghost" onClick={()=>onSelect(b.id)}>
                {selectedId===b.id && '✓ '}{b.buildTitleKo}
              </button>)}
            </div>
          </section>}
          {morePlayers.length>0 && <details className="rank-detail">
            <summary>다른 공개 PoB 후보 {morePlayers.length}개
              {selectedBuild && morePlayers.includes(selectedBuild) && ' · 선택 중 '+selectedBuild.buildTitleKo}
            </summary>
            <div className="other-builds">
              {morePlayers.map(b=><button type="button" key={b.id} data-build-id={b.id} aria-pressed={selectedBuild?.id===b.id}
                className="poe-btn-ghost" onClick={()=>onSelect(b.id)}>
                {b.recommendation?.variant?'같은 조합':b.recommendation?.rank+'위'} · {b.buildTitleKo} · {b.recommendation?.score}점
                {b.player?' · Lv.'+b.player.level:' · 육성 가이드'}
              </button>)}
            </div>
          </details>}
          {selectedBuild?.recommendation && <RecommendationDetails build={selectedBuild} />}
        </section>
      )}
    </div>
  );
};
