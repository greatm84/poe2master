import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FlaskConical, CheckCircle2, AlertTriangle, Plus, Trash2, Sparkles } from 'lucide-react';
import { ClassBuild, GemRecord, SynergyAnalysisResponse, UniqueRecord } from '../types';
import { loadLocalViewState, saveLocalViewState } from '../utils/viewStateStorage';

interface SynergyLabPanelProps {
  build: ClassBuild;
  characterLevel: number;
  gems: GemRecord[];
  uniques: UniqueRecord[];
  showEnglishSub: boolean;
}

export const SynergyLabPanel: React.FC<SynergyLabPanelProps> = ({
  build,
  characterLevel,
  gems,
  uniques,
  showEnglishSub,
}) => {
  const activeGems = useMemo(() => gems.filter((g) => g.gemType === 'active'), [gems]);
  const supportGems = useMemo(() => gems.filter((g) => g.gemType === 'support'), [gems]);
  const spiritGems = useMemo(() => gems.filter((g) => g.gemType === 'spirit'), [gems]);

  const [selectedActiveId, setSelectedActiveId] = useState<string>('');
  const [selectedSupportIds, setSelectedSupportIds] = useState<string[]>([]);
  const [selectedSpiritIds, setSelectedSpiritIds] = useState<string[]>([]);
  const [selectedUniques, setSelectedUniques] = useState<string[]>([]);
  const [supportSearch, setSupportSearch] = useState('');
  const [analysis, setAnalysis] = useState<SynergyAnalysisResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const hydratedBuildRef = useRef<string>('');

  // Sync preset (or saved custom combination) when user switches build/class
  useEffect(() => {
    const saved = loadLocalViewState().synergyByBuild?.[build.id];
    if (saved && saved.activeGemId) {
      setSelectedActiveId(saved.activeGemId);
      setSelectedSupportIds(saved.supportGemIds || []);
      setSelectedSpiritIds(saved.spiritGemIds || []);
      setSelectedUniques(saved.uniqueNames || []);
      hydratedBuildRef.current = build.id;
      return;
    }

    const endgameStage = build.stages[build.stages.length - 1];
    const matchedLink = endgameStage?.skillLinks.find((sl) => sl.active.id);
    if (matchedLink?.active.id) {
      setSelectedActiveId(matchedLink.active.id);
      setSelectedSupportIds(matchedLink.supports.map((s) => s.id).filter(Boolean) as string[]);
    } else if (activeGems.length > 0) {
      setSelectedActiveId(activeGems[0].id);
      setSelectedSupportIds([]);
    }
    setSelectedSpiritIds(
      (endgameStage?.spiritSetup || []).map((sp) => sp.id).filter(Boolean) as string[]
    );
    const presetUniques = build.equipmentSlots
      .flatMap((eq) => eq.uniqueDetails || [])
      .filter((u) => u.matched)
      .slice(0, 3)
      .map((u) => u.name);
    setSelectedUniques(presetUniques);
    hydratedBuildRef.current = build.id;
  }, [build.id, activeGems.length]);

  useEffect(() => {
    if (hydratedBuildRef.current !== build.id || !selectedActiveId) return;
    saveLocalViewState({
      synergyByBuild: {
        [build.id]: {
          activeGemId: selectedActiveId,
          supportGemIds: selectedSupportIds,
          spiritGemIds: selectedSpiritIds,
          uniqueNames: selectedUniques,
        },
      },
    });
  }, [build.id, selectedActiveId, selectedSupportIds, selectedSpiritIds, selectedUniques]);

  useEffect(() => {
    if (!selectedActiveId) return;
    let cancelled = false;
    setLoading(true);
    fetch('/api/synergy/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        activeGemId: selectedActiveId,
        supportGemIds: selectedSupportIds,
        spiritGemIds: selectedSpiritIds,
        uniqueNames: selectedUniques,
        characterLevel,
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled && data.ok) setAnalysis(data);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedActiveId, selectedSupportIds, selectedSpiritIds, selectedUniques, characterLevel]);

  const filteredSupports = useMemo(() => {
    const q = supportSearch.trim().toLowerCase();
    return supportGems
      .filter(
        (g) =>
          !q ||
          g.nameKo.toLowerCase().includes(q) ||
          g.nameEn.toLowerCase().includes(q) ||
          g.supportText.toLowerCase().includes(q)
      )
      .slice(0, 32);
  }, [supportGems, supportSearch]);

  const toggleSupport = (id: string) => {
    setSelectedSupportIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 5 ? [...prev, id] : prev
    );
  };

  const toggleSpirit = (id: string) => {
    setSelectedSpiritIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleUnique = (name: string) => {
    setSelectedUniques((prev) => (prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]));
  };

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      {/* 4-Pillar Build Synergy Architecture */}
      <div className="poe-panel" style={{ padding: 16 }}>
        <h3 style={{ margin: '0 0 10px', fontSize: 16, color: '#ebd08b', display: 'flex', alignItems: 'center', gap: 7 }}>
          <Sparkles size={16} color="#ebd08b" />
          {build.classNameKo} ({build.ascendancyNameKo}) 4대 핵심 시너지 설계 구조
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
          {build.synergyPillars.map((p, idx) => (
            <div key={idx} className="poe-card" style={{ padding: 12 }}>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: '#38bdf8', marginBottom: 5 }}>{p.title}</div>
              <p style={{ margin: 0, fontSize: 12.5, color: '#cbd5e1', lineHeight: 1.55 }}>{p.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Custom Combination & Verification Lab */}
      <div className="poe-panel" style={{ padding: 16 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 16, color: '#ebd08b', display: 'flex', alignItems: 'center', gap: 7 }}>
              <FlaskConical size={16} color="#34d399" />
              실시간 스킬·보조젬·고유아이템 시너지 조합 검증기
            </h3>
            <p style={{ margin: '3px 0 0', fontSize: 12, color: '#94a3b8' }}>
              전체 {gems.length}개 한글 젬과 {uniques.length}개 고유 아이템을 조합해 추천 보조젬·태그 호환·정신력 예산을 실시간 검증합니다.
            </p>
          </div>

          {analysis && (
            <div
              className="poe-card"
              style={{
                padding: '8px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                borderColor: analysis.score >= 80 ? '#34d399' : '#f59e0b',
              }}
            >
              <div>
                <div style={{ fontSize: 11, color: '#94a3b8' }}>시너지 적합도</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: analysis.score >= 80 ? '#34d399' : '#fbbf24' }}>
                  {analysis.score}점 ({analysis.grade})
                </div>
              </div>
              <div style={{ fontSize: 11.5, color: '#cbd5e1' }}>
                <div>소켓: {selectedSupportIds.length} / {analysis.maxSupportSlots}</div>
                <div>정신력: {analysis.estimatedSpiritCost} / {analysis.baseSpiritBudget}</div>
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 14 }}>
          {/* Left: Picker Controls */}
          <div style={{ display: 'grid', gap: 12 }}>
            {/* Active Skill Select */}
            <div className="poe-card" style={{ padding: 12 }}>
              <label style={{ display: 'block', fontSize: 12.5, fontWeight: 700, color: '#ebd08b', marginBottom: 6 }}>
                1. 검증할 액티브 스킬 젬 선택 ({activeGems.length}종)
              </label>
              <select
                value={selectedActiveId}
                onChange={(e) => setSelectedActiveId(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 6,
                  background: '#0b0e16',
                  border: '1px solid #4d3c23',
                  color: '#f1f5f9',
                  fontSize: 13,
                }}
              >
                {activeGems.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.nameKo}
                    {showEnglishSub && g.nameKo !== g.nameEn ? ` (${g.nameEn})` : ''} · Lv.{Math.max(1, g.craftingLevel)}
                  </option>
                ))}
              </select>
            </div>

            {/* Support Gem Picker */}
            <div className="poe-card" style={{ padding: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: '#ebd08b' }}>
                  2. 보조 젬 조합 ({selectedSupportIds.length} / 5개 선택)
                </span>
                <input
                  type="text"
                  value={supportSearch}
                  onChange={(e) => setSupportSearch(e.target.value)}
                  placeholder="한글/영문 검색 (예: 중독, 연쇄, 빠른 공격)"
                  style={{
                    padding: '4px 8px',
                    borderRadius: 5,
                    background: '#0b0e16',
                    border: '1px solid #3f4759',
                    color: '#f1f5f9',
                    fontSize: 12,
                    width: 245,
                  }}
                />
              </div>

              {analysis && analysis.recommendedMissingSupports.length > 0 && (
                <div style={{ marginBottom: 8 }}>
                  <div style={{ fontSize: 11, color: '#38bdf8', marginBottom: 4 }}>공식 시너지 추천 보조 젬 (클릭하여 추가):</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                    {analysis.recommendedMissingSupports.map((rec) => (
                      <button
                        key={rec.id}
                        type="button"
                        className="poe-btn-ghost"
                        style={{ padding: '3px 8px', fontSize: 11.5 }}
                        onClick={() => toggleSupport(rec.id)}
                      >
                        <Plus size={11} color="#34d399" />
                        <span className={`gem-dot gem-${rec.color}`} />
                        {rec.nameKo}
                        {showEnglishSub && rec.nameKo !== rec.nameEn ? ` (${rec.nameEn})` : ''}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, maxHeight: 160, overflowY: 'auto' }}>
                {filteredSupports.map((sg) => {
                  const chosen = selectedSupportIds.includes(sg.id);
                  return (
                    <button
                      key={sg.id}
                      type="button"
                      className={`poe-btn-ghost ${chosen ? 'active' : ''}`}
                      style={{ padding: '4px 8px', fontSize: 11.5 }}
                      onClick={() => toggleSupport(sg.id)}
                      title={sg.supportText}
                    >
                      <span className={`gem-dot gem-${sg.color}`} />
                      {sg.nameKo}
                      {showEnglishSub && sg.nameKo !== sg.nameEn ? ` (${sg.nameEn})` : ''}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Spirit & Unique Pickers */}
            <div className="poe-card" style={{ padding: 12 }}>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#ebd08b', marginBottom: 6 }}>
                3. 정신력 젬 & 코어 고유 아이템 연동
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, maxHeight: 110, overflowY: 'auto', marginBottom: 10 }}>
                {spiritGems.slice(0, 28).map((sp) => {
                  const chosen = selectedSpiritIds.includes(sp.id);
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      className={`poe-btn-ghost ${chosen ? 'active' : ''}`}
                      style={{ padding: '3px 8px', fontSize: 11.5 }}
                      onClick={() => toggleSpirit(sp.id)}
                    >
                      <span className={`gem-dot gem-${sp.color}`} />
                      {sp.nameKo}
                    </button>
                  );
                })}
              </div>

              <div style={{ fontSize: 11.5, color: '#fdba74', marginBottom: 5 }}>추천 고유 아이템 토글:</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {build.equipmentSlots
                  .flatMap((s) => s.uniqueDetails || [])
                  .filter((u) => u.matched)
                  .slice(0, 10)
                  .map((u) => {
                    const chosen = selectedUniques.includes(u.name);
                    return (
                      <button
                        key={u.name}
                        type="button"
                        className={`poe-btn-ghost ${chosen ? 'active' : ''}`}
                        style={{ padding: '3px 8px', fontSize: 11.5, borderColor: chosen ? '#f97316' : undefined }}
                        onClick={() => toggleUnique(u.name)}
                      >
                        {u.nameKo || u.name}
                      </button>
                    );
                  })}
              </div>
            </div>
          </div>

          {/* Right: Live Verification Output */}
          <div className="poe-card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#ebd08b' }}>
              조합 검증 결과 리포트 {loading && <span style={{ fontSize: 11, color: '#94a3b8' }}>(분석 중...)</span>}
            </div>

            {analysis && (
              <>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {analysis.activeGem.tagsKo.map((t, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: 11,
                        padding: '2px 7px',
                        borderRadius: 4,
                        background: 'rgba(200, 164, 93, 0.14)',
                        color: '#ebd08b',
                      }}
                    >
                      #{t}
                    </span>
                  ))}
                </div>

                {analysis.warnings.length > 0 && (
                  <div style={{ display: 'grid', gap: 6 }}>
                    {analysis.warnings.map((w, i) => (
                      <div
                        key={i}
                        style={{
                          padding: '7px 10px',
                          borderRadius: 5,
                          background: 'rgba(245, 158, 11, 0.12)',
                          border: '1px solid rgba(245, 158, 11, 0.45)',
                          fontSize: 12,
                          color: '#fde68a',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                        }}
                      >
                        <AlertTriangle size={14} style={{ flexShrink: 0 }} />
                        <span>{w}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div style={{ display: 'grid', gap: 6, maxHeight: 300, overflowY: 'auto' }}>
                  {analysis.supportEvaluations.map((ev) => (
                    <div
                      key={ev.id}
                      style={{
                        padding: '8px 10px',
                        borderRadius: 6,
                        background: 'rgba(10, 13, 20, 0.85)',
                        border: `1px solid ${
                          ev.status === 'warning'
                            ? 'rgba(239, 68, 68, 0.5)'
                            : ev.status === 'official_synergy'
                            ? 'rgba(52, 211, 153, 0.55)'
                            : 'rgba(71, 85, 105, 0.4)'
                        }`,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 700 }}>
                          <span className={`gem-dot gem-${ev.color}`} />
                          {ev.nameKo}
                          {showEnglishSub && ev.nameKo !== ev.nameEn ? ` (${ev.nameEn})` : ''}
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span
                            style={{
                              fontSize: 11,
                              color:
                                ev.status === 'warning'
                                  ? '#fca5a5'
                                  : ev.status === 'official_synergy'
                                  ? '#34d399'
                                  : '#93c5fd',
                            }}
                          >
                            {ev.status === 'warning'
                              ? '호환 주의'
                              : ev.status === 'official_synergy'
                              ? '공식 최적 시너지'
                              : ev.status === 'tag_synergy'
                              ? '태그 일치'
                              : '사용 가능'}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleSupport(ev.id)}
                            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: 2 }}
                            title="제거"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                      {ev.supportText && (
                        <div style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 4 }}>{ev.supportText}</div>
                      )}
                      {ev.conflicts.map((c, ci) => (
                        <div key={ci} style={{ fontSize: 11.5, color: '#fca5a5', marginTop: 3 }}>
                          ⚠ {c}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                {analysis.uniqueEvaluations.length > 0 && (
                  <div style={{ borderTop: '1px solid rgba(71,85,105,0.4)', paddingTop: 8 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#fb923c', marginBottom: 4 }}>
                      연동 고유 아이템 시너지 판정
                    </div>
                    {analysis.uniqueEvaluations.map((ue) => (
                      <div key={ue.name} style={{ fontSize: 12, color: '#fed7aa', display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          <CheckCircle2 size={12} color="#34d399" />
                          {ue.nameKo || ue.name}
                        </span>
                        <span style={{ color: '#94a3b8' }}>
                          {ue.matchedTags.length > 0 ? `매칭: ${ue.matchedTags.join(', ')}` : '범용 스탯/유틸'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
