import React from 'react';
import { Compass, Layers, Sparkles } from 'lucide-react';
import { LevelBracket } from '../types';

interface LevelProgressionBarProps {
  brackets: LevelBracket[];
  selectedBracketId: string;
  characterLevel: number;
  mainPointsAllocated: number;
  ascPointsAllocated: number;
  onSelectBracket: (bracket: LevelBracket) => void;
  onChangeLevel: (level: number) => void;
  onOpenQuests?: () => void;
}

export const LevelProgressionBar: React.FC<LevelProgressionBarProps> = ({
  brackets,
  selectedBracketId,
  characterLevel,
  mainPointsAllocated,
  ascPointsAllocated,
  onSelectBracket,
  onChangeLevel,
  onOpenQuests,
}) => {
  const activeBracket = brackets.find((b) => b.id === selectedBracketId) || brackets[0];

  return (
    <section className="poe-panel level-bar-panel">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Compass size={16} color="#38bdf8" />
          <span style={{ fontWeight: 700, fontSize: 14, color: '#ebd08b' }}>
            레벨별 성장 구간 & 실시간 포인트 시뮬레이터
          </span>
          <span style={{ fontSize: 12, color: '#94a3b8' }}>
            구간을 클릭하거나 슬라이더로 정확한 레벨(Lv.1~95)을 지정하세요
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 12.5, color: '#cbd5e1' }}>캐릭터 레벨:</span>
            <strong style={{ fontSize: 16, color: '#38bdf8', minWidth: 52 }}>Lv. {characterLevel}</strong>
            <input
              type="range"
              min={1}
              max={95}
              value={characterLevel}
              onChange={(e) => onChangeLevel(Number(e.target.value))}
              style={{ width: 170, accentColor: '#38bdf8', cursor: 'pointer' }}
            />
          </div>

          <div style={{ display: 'flex', gap: 8, fontSize: 12 }}>
            <span className="poe-card" style={{ padding: '4px 9px', color: '#ebd08b' }}>
              패시브: <strong>{mainPointsAllocated} P</strong>
            </span>
            <span className="poe-card" style={{ padding: '4px 9px', color: '#a7f3d0' }}>
              전직: <strong>{ascPointsAllocated} / 8 P</strong>
            </span>
            <span className="poe-card" style={{ padding: '4px 9px', color: '#93c5fd' }}>
              최대 링크: <strong>{activeBracket?.supportSockets ?? 2}보조</strong>
            </span>
            <span className="poe-card" style={{ padding: '4px 9px', color: '#f9a8d4' }}>
              기본 정신력: <strong>{activeBracket?.baseSpirit ?? 30}</strong>
            </span>
          </div>
        </div>
      </div>

      <div className="bracket-grid">
        {brackets.map((br) => {
          const isActive = br.id === selectedBracketId;
          return (
            <button
              key={br.id}
              type="button"
              className={`bracket-btn ${isActive ? 'active' : ''}`}
              onClick={() => onSelectBracket(br)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, fontSize: 13.5, color: isActive ? '#38bdf8' : '#ebd08b' }}>
                  {br.label}
                </span>
                <span style={{ fontSize: 11, color: '#94a3b8' }}>전직 {br.ascPoints}P</span>
              </div>
              <div style={{ fontSize: 12, color: '#e2e8f0', marginTop: 2 }}>{br.subLabel}</div>
              <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>
                {br.mainPointsHint} · 보조 {br.supportSockets}링크
              </div>
            </button>
          );
        })}
      </div>

      {activeBracket && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            padding: '7px 11px',
            borderRadius: 6,
            background: 'rgba(10, 14, 22, 0.75)',
            border: '1px solid rgba(56, 189, 248, 0.25)',
            fontSize: 12.5,
            color: '#cbd5e1',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Layers size={14} color="#38bdf8" style={{ flexShrink: 0 }} />
            <span>
              <strong style={{ color: '#ebd08b' }}>구간 핵심 보상 체크:</strong> {activeBracket.campaignMilestone}
            </span>
          </div>
          {onOpenQuests && (
            <button
              type="button"
              className="poe-btn-ghost"
              onClick={onOpenQuests}
              style={{ padding: '3px 9px', fontSize: 11.5, borderColor: 'rgba(235, 208, 139, 0.45)', color: '#ebd08b' }}
            >
              필수 퀘스트 체크 →
            </button>
          )}
        </div>
      )}
    </section>
  );
};
