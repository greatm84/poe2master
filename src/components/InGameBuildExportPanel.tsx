import React, { useEffect, useMemo, useState } from 'react';
import {
  Download,
  Copy,
  Check,
  Code2,
  FolderOpen,
  BookOpen,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { AttributeChoice, ClassBuild, LevelBracket, PassiveTreeData } from '../types';
import {
  BuildExportMode,
  downloadPoe2BuildFile,
  generatePoe2BuildFile,
} from '../utils/poe2BuildExporter';

const BUILD_PLANNER_ENV_PATH = '%USERPROFILE%\\Documents\\My Games\\Path of Exile 2\\BuildPlanner';
const STEAM_DECK_PATH =
  '/home/deck/.local/share/Steam/steamapps/compatdata/2315204395/pfx/drive_c/users/steamuser/Documents/My Games/Path of Exile 2/BuildPlanner/';

interface InGameBuildExportPanelProps {
  tree: PassiveTreeData;
  build: ClassBuild;
  brackets: LevelBracket[];
  activeBracket: LevelBracket | undefined;
  characterLevel: number;
  activeMainOrder: string[];
  activeAscOrder: string[];
  customAttrChoices: Record<string, AttributeChoice>;
  isSandboxCustomized: boolean;
  compact?: boolean;
}

export const InGameBuildExportPanel: React.FC<InGameBuildExportPanelProps> = ({
  tree,
  build,
  brackets,
  activeBracket,
  characterLevel,
  activeMainOrder,
  activeAscOrder,
  customAttrChoices,
  isSandboxCustomized,
  compact = false,
}) => {
  const [exportMode, setExportMode] = useState<BuildExportMode>('staged');
  const [showPreview, setShowPreview] = useState(false);
  const [showGuide, setShowGuide] = useState(!compact);
  const [copiedPath, setCopiedPath] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const [downloadedFile, setDownloadedFile] = useState<string | null>(null);

  useEffect(() => {
    setShowGuide(!compact);
  }, [compact]);

  const exportResult = useMemo(
    () =>
      generatePoe2BuildFile({
        tree,
        build,
        brackets,
        activeBracket,
        characterLevel,
        activeMainOrder,
        activeAscOrder,
        customAttrChoices,
        mode: exportMode,
        isSandboxCustomized,
      }),
    [
      tree,
      build,
      brackets,
      activeBracket,
      characterLevel,
      activeMainOrder,
      activeAscOrder,
      customAttrChoices,
      exportMode,
      isSandboxCustomized,
    ]
  );

  const previewText = useMemo(() => {
    if (!showPreview) return '';
    const lines = exportResult.json.split('\n');
    if (lines.length <= 400) return exportResult.json;
    return `${lines.slice(0, 400).join('\n')}\n\n... (이하 ${lines.length - 400}줄 생략 — 전체 내용은 다운로드 파일에서 확인하세요)`;
  }, [showPreview, exportResult.json]);

  const copyText = async (text: string, onSuccess: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
      onSuccess();
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        onSuccess();
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  const handleDownload = () => {
    downloadPoe2BuildFile(exportResult);
    setDownloadedFile(exportResult.filename);
    window.setTimeout(() => {
      setDownloadedFile((cur) => (cur === exportResult.filename ? null : cur));
    }, 4500);
  };

  const handleCopyPath = () => {
    void copyText(BUILD_PLANNER_ENV_PATH, () => {
      setCopiedPath(true);
      window.setTimeout(() => setCopiedPath(false), 2500);
    });
  };

  const handleCopyJson = () => {
    void copyText(exportResult.json, () => {
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 2500);
    });
  };

  const modes: Array<{ key: BuildExportMode; title: string; badge?: string; desc: string }> = [
    {
      key: 'staged',
      title: '레벨 구간별 자동 전환',
      badge: '추천',
      desc: '전체 패시브 경로를 끊김 없이 항상 표시(호버 시 권장 순서·레벨 안내) + 스킬·보조젬은 Lv.1~100 구간별 자동 전환',
    },
    {
      key: 'full_static',
      title: '최종 엔드게임 전체',
      desc: '전체 본트리·전직 노드와 최종 스킬을 레벨 제한 없이 한 번에 표시',
    },
    {
      key: 'current',
      title: `현재 화면 기준 (Lv.${characterLevel})`,
      desc: isSandboxCustomized
        ? '직접 클릭 실험으로 수정한 노드·능력치 상태 그대로 저장'
        : '현재 슬라이더 레벨 기준의 본트리·전직·스킬 그대로 저장',
    },
  ];

  return (
    <section className="poe-panel build-export-panel" aria-label="인게임 빌드 플래너 파일 다운로드">
      <div className="build-export-header">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
            <h3 className="font-display" style={{ margin: 0, fontSize: 16, color: '#ebd08b' }}>
              인게임 빌드 플래너 (.build) 파일 다운로드
            </h3>
            <span className="badge-new">PoE 2 1.0 공식 포맷</span>
            {isSandboxCustomized && exportMode === 'current' && (
              <span className="badge-tier">커스텀 변경 반영됨</span>
            )}
          </div>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>
            {build.classNameKo} · {build.ascendancyNameKo} — 패시브 투자 순서, 힘·민·지(+5) 선택, 전직 선택지, 스킬·보조젬, 부위별 장비 가이드 포함
          </div>
        </div>

        <div className="build-export-stats">
          <span className="build-stat-pill">본트리 {exportResult.stats.mainNodes}P</span>
          <span className="build-stat-pill">전직 {exportResult.stats.ascNodes}P</span>
          <span className="build-stat-pill">스킬 {exportResult.stats.skillEntries}개</span>
          <span className="build-stat-pill">장비 슬롯 {exportResult.stats.inventorySlots}곳</span>
        </div>
      </div>

      {exportResult.stats.skippedNodes > 0 && (
        <div className="build-export-warning">
          <AlertTriangle size={16} color="#fbbf24" style={{ flexShrink: 0 }} />
          <div>
            <strong>공식 노드 ID가 누락된 패시브 {exportResult.stats.skippedNodes}개가 제외되었습니다.</strong>{' '}
            화면 상단의 <strong>최신 데이터 동기화</strong> 버튼을 한 번 실행한 뒤 다시 다운로드하면 모든 노드가 정상 포함됩니다.
          </div>
        </div>
      )}

      <div className="build-export-modes" role="radiogroup" aria-label="내보내기 모드 선택">
        {modes.map((m) => {
          const active = exportMode === m.key;
          return (
            <button
              key={m.key}
              type="button"
              role="radio"
              aria-checked={active}
              className={`build-mode-btn ${active ? 'active' : ''}`}
              onClick={() => setExportMode(m.key)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13 }}>
                <span style={{ color: active ? '#ebd08b' : '#e2e8f0' }}>{m.title}</span>
                {m.badge && <span className="build-mode-rec">{m.badge}</span>}
              </div>
              <div style={{ fontSize: 11.5, color: active ? '#cbd5e1' : '#94a3b8', lineHeight: 1.4 }}>
                {m.desc}
              </div>
            </button>
          );
        })}
      </div>

      <div className="build-export-actions">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
          <button type="button" className="poe-btn" onClick={handleDownload}>
            <Download size={15} />
            인게임 .build 파일 다운로드
          </button>
          <span className="build-filename-hint">{exportResult.filename}</span>
          {downloadedFile && (
            <span className="build-download-ok">
              <Check size={13} />
              저장 완료: {downloadedFile}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
          <button type="button" className="poe-btn-ghost" onClick={handleCopyPath}>
            {copiedPath ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
            {copiedPath ? '폴더 경로 복사됨' : 'BuildPlanner 폴더 경로 복사'}
          </button>
          <button
            type="button"
            className={`poe-btn-ghost ${showPreview ? 'active' : ''}`}
            onClick={() => setShowPreview((v) => !v)}
          >
            <Code2 size={14} />
            JSON 미리보기
          </button>
          {compact && (
            <button
              type="button"
              className={`poe-btn-ghost ${showGuide ? 'active' : ''}`}
              onClick={() => setShowGuide((v) => !v)}
            >
              <BookOpen size={14} />
              적용 방법 가이드
              {showGuide ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>
          )}
        </div>
      </div>

      {showPreview && (
        <div className="build-json-wrap">
          <div className="build-json-toolbar">
            <span>
              UTF-8 JSON 미리보기 · 총 {exportResult.json.split('\n').length}줄 (
              {exportMode === 'staged'
                ? `${exportResult.stats.stageCount}개 레벨 구간 누적 포함`
                : '단일 구간'}
              )
            </span>
            <button type="button" className="poe-btn-ghost" style={{ padding: '3px 8px', fontSize: 11.5 }} onClick={handleCopyJson}>
              {copiedJson ? <Check size={12} color="#34d399" /> : <Copy size={12} />}
              {copiedJson ? 'JSON 복사됨' : '전체 JSON 복사'}
            </button>
          </div>
          <pre className="build-json-preview">{previewText}</pre>
        </div>
      )}

      {showGuide && (
        <div className="build-guide-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13.5, fontWeight: 700, color: '#ebd08b' }}>
            <BookOpen size={15} color="#ebd08b" />
            인게임 빌드 플래너 적용 방법 가이드
          </div>

          <div className="build-guide-steps">
            <div className="build-guide-step">
              <div className="build-step-num">1</div>
              <div>
                <strong>.build 파일 다운로드</strong>
                <p>
                  위에서 원하는 모드를 고른 뒤 <code>인게임 .build 파일 다운로드</code> 버튼으로 PC에 저장합니다.
                  보통 <strong>레벨 구간별 자동 전환(추천)</strong> 모드를 쓰면 액트 진행에 따라 트리와 스킬 추천이 자동으로 바뀝니다.
                </p>
              </div>
            </div>

            <div className="build-guide-step">
              <div className="build-step-num">2</div>
              <div>
                <strong>BuildPlanner 폴더에 파일 넣기</strong>
                <p>
                  다운로드한 <code>.build</code> 파일을 아래 경로의 폴더 안에 직접 넣어주세요.
                  <code>BuildPlanner</code> 폴더가 없다면 새로 만들면 됩니다. <strong>하위 폴더에 넣으면 인게임에서 인식되지 않습니다.</strong>
                </p>
              </div>
            </div>

            <div className="build-guide-step">
              <div className="build-step-num">3</div>
              <div>
                <strong>인게임에서 빌드 불러오기</strong>
                <p>
                  패스 오브 엑자일 2에 접속해 <strong>패시브 스킬 트리(<code>P</code>)</strong>를 열고,
                  좌측 상단의 <strong>빌드 플래너(Build Planner)</strong> 버튼을 클릭해 목록에서{' '}
                  <code>[PoE2Master] {build.classNameKo}…</code> 빌드를 선택합니다.
                </p>
              </div>
            </div>

            <div className="build-guide-step">
              <div className="build-step-num">4</div>
              <div>
                <strong>오버레이 가이드로 육성하기</strong>
                <p>
                  추천 경로가 트리 위에 강조되며, 노드에 마우스를 올리면 <code>#투자순서</code> · <code>권장 레벨</code> ·{' '}
                  <code>힘/민/지(+5)</code> · <code>전직 선택</code> 메모가 표시됩니다. 미가공 젬 각인 추천과 장비 슬롯 우선 옵션도 함께 보입니다.
                </p>
              </div>
            </div>
          </div>

          <div className="build-path-box">
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 700, color: '#38bdf8' }}>
              <FolderOpen size={14} />
              설치 폴더 경로 안내
            </div>

            <div className="build-path-row">
              <span className="build-path-label">Windows 기본</span>
              <code className="build-path-code">내 문서\My Games\Path of Exile 2\BuildPlanner\</code>
            </div>

            <div className="build-path-row">
              <span className="build-path-label">탐색기 붙여넣기용</span>
              <code className="build-path-code">{BUILD_PLANNER_ENV_PATH}</code>
              <button
                type="button"
                className="poe-btn-ghost"
                style={{ padding: '3px 8px', fontSize: 11.5, flexShrink: 0 }}
                onClick={handleCopyPath}
              >
                {copiedPath ? <Check size={12} color="#34d399" /> : <Copy size={12} />}
                {copiedPath ? '복사됨' : '복사'}
              </button>
            </div>

            <div className="build-path-notes">
              <div>
                • <strong>OneDrive 백업 사용 시</strong> 실제 경로가{' '}
                <code>OneDrive\문서\My Games\Path of Exile 2\BuildPlanner\</code>일 수 있습니다.
              </div>
              <div>
                • 파일 추가/교체 후 목록에 안 보이면 빌드 플래너 창을 닫았다 다시 열거나 게임을 재시작하세요.
              </div>
              <div>
                • <strong>SteamOS / Steam Deck:</strong> <code>{STEAM_DECK_PATH}</code>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
