import React from 'react';
import { Shield, Sparkles } from 'lucide-react';
import { BuildStage, ClassBuild } from '../types';

interface EquipmentGuidePanelProps {
  build: ClassBuild;
  stage: BuildStage;
  level: number;
  showEnglishSub: boolean;
}

export const EquipmentGuidePanel: React.FC<EquipmentGuidePanelProps> = ({
  build,
  stage,
  level,
  showEnglishSub,
}) => {
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      {/* Current Level Gear Focus Banner */}
      <div className="poe-panel" style={{ padding: 14, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <div>
          <h3 style={{ margin: 0, fontSize: 16, color: '#ebd08b', display: 'flex', alignItems: 'center', gap: 7 }}>
            <Shield size={16} color="#ebd08b" />
            부위별 최적 장비 타입 · 우선 옵션(1~4순위) · 룬/고유 아이템 가이드
          </h3>
          <p style={{ margin: '4px 0 0', fontSize: 12.5, color: '#cbd5e1' }}>
            <strong style={{ color: '#38bdf8' }}>{stage.bracket?.label} 핵심 세팅:</strong> {stage.gearAdvice}
          </p>
        </div>
        <div style={{ fontSize: 12, color: '#94a3b8' }}>
          인게임 한글 클라이언트 고유 아이템명 & 실측 옵션 연동
        </div>
      </div>

      {/* 10-Slot Equipment Grid */}
      <div className="equip-grid">
        {build.equipmentSlots.map((eq, idx) => (
          <div key={idx} className="poe-panel" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#ebd08b' }}>{eq.slot}</div>
                <div style={{ fontSize: 12, color: '#38bdf8', marginTop: 2 }}>{eq.baseType}</div>
              </div>
              {eq.runeOrCore && eq.runeOrCore !== '—' && (
                <span
                  style={{
                    fontSize: 11,
                    padding: '2px 7px',
                    borderRadius: 4,
                    background: 'rgba(56, 189, 248, 0.12)',
                    border: '1px solid rgba(56, 189, 248, 0.35)',
                    color: '#bae6fd',
                    maxWidth: 165,
                    textAlign: 'right',
                  }}
                >
                  {eq.runeOrCore}
                </span>
              )}
            </div>

            <div className="poe-card" style={{ padding: '8px 10px' }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: '#94a3b8', marginBottom: 4 }}>
                희귀(레어) 장비 최우선 옵션
              </div>
              <ol style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, color: '#e2e8f0', lineHeight: 1.55 }}>
                {eq.priorityMods.map((m, mIdx) => (
                  <li key={mIdx}>{m}</li>
                ))}
              </ol>
            </div>

            {eq.uniqueDetails && eq.uniqueDetails.length > 0 && (
              <div style={{ display: 'grid', gap: 6 }}>
                {eq.uniqueDetails.map((u, uIdx) => (
                  <div key={uIdx} className="unique-box" style={{opacity:u.requiredLevel && u.requiredLevel>level ? 0.65:1}}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                      <strong style={{ color: '#f97316', fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <Sparkles size={12} />
                        {u.nameKo || u.name}
                        {u.requiredLevel && <span style={{fontSize:12,color:u.requiredLevel>level?'#fcd34d':'#6ee7b7'}}>
                          Lv.{u.requiredLevel}{u.requiredLevel>level?' 필요':''}
                        </span>}
                        {showEnglishSub && u.nameKo && u.nameKo !== u.name ? ` (${u.name})` : ''}
                      </strong>
                      <span style={{ fontSize: 11, color: '#fdba74' }}>{u.baseTypeKo || u.baseType}</span>
                    </div>
                    <div style={{ marginTop: 4, fontSize: 11.5, color: '#fed7aa', lineHeight: 1.45 }}>
                      {u.mods.slice(0, 5).map((line, lIdx) => (
                        <div key={lIdx}>• {line}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
