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

      {stage.equipment && <section className="poe-panel rank-detail" style={{padding:14}}>
        <strong>고유 장비 교체 순서 · 현재 Lv.{level}</strong>
        {stage.equipment.some(eq=>eq.uniqueDetails.length) ? stage.equipment
          .filter(eq=>eq.uniqueDetails.length)
          .sort((a,b)=>(a.uniqueDetails[0].requiredLevel??999)-(b.uniqueDetails[0].requiredLevel??999))
          .map(eq=><div className="player-links" key={eq.slot}>
            <strong style={{color:eq.available?'#6ee7b7':'#ebd08b'}}>{eq.uniqueDetails[0].requiredLevel?'Lv.'+eq.uniqueDetails[0].requiredLevel:'레벨 미확인'}</strong>
            <span>{eq.slot} · {eq.alternative}</span> → <span>{eq.uniqueDetails[0].nameKo || eq.uniqueDetails[0].name}</span>
            {eq.available && <small>레벨 충족</small>}
          </div>) : <p>고유 장비가 지정되지 않은 세팅입니다. 아래 부위별 우선 옵션을 기준으로 교체하세요.</p>}
        <p>표시 레벨은 최소 요구치입니다. 실제 장비의 능력치 요구사항, 무기 종류와 정신력을 확인하고 미보유 시 대체 장비를 유지하세요.</p>
      </section>}
      {/* 10-Slot Equipment Grid */}
      <div className="equip-grid">
        {(stage.equipment ?? build.equipmentSlots).map((eq, idx) => (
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
                {(build.player || build.prediction) ? eq.available ? '미보유 시 대체 · '+eq.alternative : '현재 장비 우선 옵션' : '희귀(레어) 장비 최우선 옵션'}
              </div>
              <ol style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, color: '#e2e8f0', lineHeight: 1.55 }}>
                {eq.priorityMods.map((m, mIdx) => (
                  <li key={mIdx}>{m}</li>
                ))}
              </ol>
            </div>

            {build.player && eq.originalBase && eq.originalBase!=='미장착' && <details className="rank-detail">
              <summary>원본 장비 · {eq.originalBase}</summary>
              {eq.originalMods?.map((m,i)=><div key={i}>{m}</div>)}
            </details>}
            {eq.uniqueDetails && eq.uniqueDetails.length > 0 && (
              <div style={{ display: 'grid', gap: 6 }}>
                {eq.uniqueDetails.map((u, uIdx) => (
                  <div key={uIdx} className="unique-box" style={{opacity:u.requiredLevel && u.requiredLevel>level ? 0.65:1}}>
                    {(build.player || build.prediction) && <small>{eq.available?'레벨 충족 · 능력치와 장착 조건 확인':!u.requiredLevel?'요구 레벨 미확인 · 대체 장비 유지':level>=u.requiredLevel?'현재 무기 조합과 맞지 않아 대체 장비 유지':'교체까지 '+(u.requiredLevel-level)+'레벨 · '+eq.alternative+' 사용'}</small>}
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
