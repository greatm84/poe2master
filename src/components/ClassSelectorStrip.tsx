import React, { useMemo } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { ClassBuild } from '../types';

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
                  <span className="build-count-badge">{grp.builds.length}빌드</span>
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
                [{activeGroup.classNameKo}] 추천 빌드 선택 ({activeGroup.builds.length}종)
              </span>
              {showEnglishSub && (
                <span style={{ fontSize: 12, color: '#94a3b8' }}>({activeGroup.classNameEn})</span>
              )}
            </div>
            <span style={{ fontSize: 12, color: '#94a3b8' }}>
              빌드를 선택하면 스킬·보조젬·패시브 트리·장비·시너지 가이드가 해당 빌드로 전환됩니다.
            </span>
          </div>

          <div className="build-variant-grid">
            {activeGroup.builds.map((b) => {
              const isSelected = b.id === selectedBuild?.id;
              return (
                <button
                  key={b.id}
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
                      <span className="badge-tier">{b.tier} TIER</span>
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

                  <div className="variant-ratings-mini">
                    <span>
                      맵핑 <strong>{b.ratings.clear}</strong>
                    </span>
                    <span>
                      보스 <strong>{b.ratings.boss}</strong>
                    </span>
                    <span>
                      생존 <strong>{b.ratings.survival}</strong>
                    </span>
                    <span>
                      스타터 <strong>{b.ratings.starterFriendly}</strong>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
