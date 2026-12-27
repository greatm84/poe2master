import React from 'react';
import { X, ExternalLink, RefreshCw, Database, CheckCircle2, Clock } from 'lucide-react';
import { MetaVersion } from '../types';

interface VersionSyncModalProps {
  meta: MetaVersion | null;
  syncing: boolean;
  onSync: () => void;
  onClose: () => void;
}

export const VersionSyncModal: React.FC<VersionSyncModalProps> = ({
  meta,
  syncing,
  onSync,
  onClose,
}) => {
  if (!meta) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="poe-panel modal-card" role="dialog" aria-modal="true" aria-label="패치 기준일 및 데이터 동기화" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div>
            <h2 className="font-display" style={{ margin: 0, fontSize: 18, color: '#ebd08b' }}>
              패치 기준일 · 데이터 출처 · 동기화 관리
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: 12.5, color: '#94a3b8' }}>
              게임 업데이트 대응을 위해 실제 공식/커뮤니티 저장소와 로컬 캐시 버전 날짜를 투명하게 표시합니다.
            </p>
          </div>
          <button className="poe-btn-ghost" onClick={onClose} aria-label="닫기">
            <X size={16} />
          </button>
        </div>

        {/* Version Summary Banner */}
        <div
          className="poe-card"
          style={{
            padding: 14,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: 10,
            marginBottom: 14,
          }}
        >
          <div>
            <div style={{ fontSize: 11.5, color: '#94a3b8' }}>현재 적용 게임 버전</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#ebd08b', marginTop: 2 }}>
              v{meta.gameVersion}
            </div>
            <div style={{ fontSize: 11.5, color: '#cbd5e1' }}>{meta.expansionName}</div>
          </div>
          <div>
            <div style={{ fontSize: 11.5, color: '#94a3b8' }}>빌드·데이터 기준 날짜</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#38bdf8', marginTop: 2 }}>
              {meta.baselineDate}
            </div>
            <div style={{ fontSize: 11.5, color: '#cbd5e1' }}>업스트림 최신: {meta.upstreamLatestDate}</div>
          </div>
          <div>
            <div style={{ fontSize: 11.5, color: '#94a3b8' }}>마지막 동기화 시각</div>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: '#34d399', marginTop: 4 }}>
              {meta.lastSyncAtKst}
            </div>
            <div style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 2 }}>
              오프라인 로컬 스냅샷 저장됨
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
            <button className="poe-btn" onClick={onSync} disabled={syncing} style={{ width: '100%' }}>
              <RefreshCw size={14} className={syncing ? 'animate-spin' : ''} />
              {syncing ? '실시간 동기화 중...' : '지금 재동기화'}
            </button>
          </div>
        </div>

        {/* Upstream Sources */}
        <h3 style={{ margin: '0 0 8px', fontSize: 14, color: '#ebd08b', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Database size={14} /> 업스트림 실시간 데이터 소스
        </h3>
        <div style={{ display: 'grid', gap: 8, marginBottom: 16 }}>
          {meta.sources.map((src, i) => (
            <div key={i} className="poe-card" style={{ padding: '10px 12px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: '#f1f5f9' }}>{src.label}</div>
                <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{src.message}</div>
              </div>
              <div style={{ textAlign: 'right', fontSize: 12 }}>
                <div style={{ color: '#38bdf8', fontWeight: 600 }}>커밋: {src.sha}</div>
                <div style={{ color: '#94a3b8' }}>업데이트: {src.dateKst || meta.baselineDate}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Reference Sites */}
        <h3 style={{ margin: '0 0 8px', fontSize: 14, color: '#ebd08b', display: 'flex', alignItems: 'center', gap: 6 }}>
          <ExternalLink size={14} /> 참고한 PoE 2 관련 사이트 & 데이터베이스
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 8, marginBottom: 16 }}>
          {meta.referenceSites.map((site, i) => (
            <a
              key={i}
              href={site.url}
              target="_blank"
              rel="noreferrer"
              className="poe-card"
              style={{
                padding: '9px 11px',
                textDecoration: 'none',
                color: '#e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: '#ebd08b' }}>{site.name}</div>
                <div style={{ fontSize: 11, color: '#94a3b8' }}>{site.category}</div>
              </div>
              <ExternalLink size={13} color="#38bdf8" />
            </a>
          ))}
        </div>

        {/* Sync Changelog */}
        <h3 style={{ margin: '0 0 8px', fontSize: 14, color: '#ebd08b', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Clock size={14} /> 동기화 변경 이력 (최근 10건)
        </h3>
        <div style={{ display: 'grid', gap: 6 }}>
          {meta.syncHistory.map((h, idx) => (
            <div
              key={idx}
              className="poe-card"
              style={{ padding: '8px 11px', fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#cbd5e1' }}>
                <CheckCircle2 size={13} color="#34d399" />
                <strong>v{h.gameVersion}</strong> · {h.summary}
              </span>
              <span style={{ color: '#64748b', whiteSpace: 'nowrap' }}>{h.syncedAtKst}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
