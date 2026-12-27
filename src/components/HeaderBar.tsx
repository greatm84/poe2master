import React from 'react';
import { RefreshCw, Info, Calendar, Sparkles, Languages, FolderOpen, RotateCw } from 'lucide-react';
import { MetaVersion } from '../types';
import { getDesktopBridge } from '../utils/desktopBridge';

interface HeaderBarProps {
  onSettings: () => void;
  meta: MetaVersion | null;
  syncing: boolean;
  reloading: boolean;
  liveConnected: boolean;
  showEnglishSub: boolean;
  onToggleEnglishSub: () => void;
  onReloadData: () => void;
  onSync: () => void;
  onOpenVersionModal: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  onSettings,
  meta,
  syncing,
  reloading,
  liveConnected,
  showEnglishSub,
  onToggleEnglishSub,
  onReloadData,
  onSync,
  onOpenVersionModal,
}) => {
  const desktop = getDesktopBridge();

  return (
    <header className="poe-panel header-bar">
      <div className="brand-group">
        <div className="brand-emblem">
          <Sparkles size={20} />
        </div>
        <div>
          <h1 className="brand-title font-display">패스 오브 엑자일 2 마스터 빌드 대시보드</h1>
          <p className="brand-sub">
            {desktop ? '전용 데스크톱 앱 · ' : ''}인게임 한글 클라이언트 기준 · 직업별 추천 빌드 3종 · 레벨별 스킬·젬·고유장비·패시브 스킬 트리
          </p>
        </div>
      </div>

      <div className="version-controls">
        {desktop && <button className="poe-btn-ghost" onClick={onSettings}>오버레이 설정</button>}
        {meta && (
          <div className="version-pill" title="현재 로컬 데이터베이스가 동기화된 게임 패치 버전 및 기준 날짜">
            <span className="version-dot" />
            <span style={{ color: '#ebd08b', fontWeight: 700 }}>
              v{meta.gameVersion}
            </span>
            <span style={{ color: '#6b7280' }}>|</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#cbd5e1' }}>
              <Calendar size={13} color="#38bdf8" />
              <strong>{meta.baselineDate}</strong> 기준
            </span>
            <span style={{ color: '#6b7280' }}>·</span>
            <span style={{ color: '#94a3b8', fontSize: 11.5 }}>
              추천 빌드 {meta.counts.builds}종 · 한글 젬 {meta.counts.releasedGems} · 고유 {meta.counts.uniques}
            </span>
            <span style={{ color: '#6b7280' }}>·</span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 11,
                fontWeight: 600,
                color: liveConnected ? '#34d399' : '#f59e0b',
              }}
              title={
                liveConnected
                  ? 'data/cache 폴더의 JSON 파일 변경(크롤링/수정)을 실시간으로 감지하여 자동 새로고침합니다.'
                  : '실시간 감지 서버에 재연결 중입니다.'
              }
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: liveConnected ? '#34d399' : '#f59e0b',
                  boxShadow: liveConnected ? '0 0 8px rgba(52, 211, 153, 0.8)' : 'none',
                }}
              />
              {liveConnected ? '자동 감지' : '재연결 중'}
            </span>
          </div>
        )}

        <button
          type="button"
          className={`poe-btn-ghost ${showEnglishSub ? 'active' : ''}`}
          onClick={onToggleEnglishSub}
          title="기본값은 게임 내 한글 명칭 전용입니다. 영문 원문이 필요할 때 켜세요."
        >
          <Languages size={14} />
          {showEnglishSub ? '표기: 한글 + 영문 병기' : '표기: 인게임 한글'}
        </button>

        <button
          type="button"
          className="poe-btn-ghost"
          onClick={onReloadData}
          disabled={reloading || syncing}
          title="크롤링/수정된 로컬 데이터(data/cache)를 현재 탭·스크롤을 유지한 채 즉시 다시 불러옵니다. (F5 / Ctrl+R)"
        >
          <RotateCw size={14} className={reloading ? 'animate-spin' : ''} />
          {reloading ? '불러오는 중...' : '데이터 새로고침'}
        </button>

        {desktop && (
          <button
            type="button"
            className="poe-btn-ghost"
            onClick={() => desktop.openDataFolder()}
            title="로컬 데이터 캐시 폴더(data/cache)를 탐색기로 엽니다. (Ctrl+Shift+D)"
          >
            <FolderOpen size={14} />
            데이터 폴더
          </button>
        )}

        <button
          className="poe-btn"
          onClick={onSync}
          disabled={syncing || reloading}
          title="PoE2DB 한국어 DB, GGG 공식 패시브 트리, RePoE2 최신 업데이트를 즉시 동기화합니다. (Ctrl+Shift+S)"
        >
          <RefreshCw size={14} className={syncing ? 'animate-spin' : ''} />
          {syncing ? '동기화 중...' : '최신 패치 재동기화'}
        </button>

        <button className="poe-btn-ghost" onClick={onOpenVersionModal}>
          <Info size={14} />
          버전·참조 사이트
        </button>
      </div>
    </header>
  );
};
