import React, { useEffect, useMemo, useRef, useState } from 'react';
import { pointLevel } from '../utils/playerLeveling.mjs';
import {
  ZoomIn,
  ZoomOut,
  Crosshair,
  Crown,
  Search,
  Sparkles,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { AscNodeChoiceGuide, AttributeChoice, ClassBuild, LevelBracket, PassiveTreeData, TreeNode } from '../types';
import { loadLocalViewState, saveLocalViewState } from '../utils/viewStateStorage';
import { resolveEffectiveTreeNodes } from '../utils/passiveTreeOverrides';
import { InGameBuildExportPanel } from './InGameBuildExportPanel';

const ATTR_DISPLAY: Record<
  AttributeChoice,
  { short: string; full: string; fill: string; stroke: string; badgeBg: string; badgeBorder: string; textColor: string }
> = {
  STR: {
    short: '힘',
    full: '힘 +5',
    fill: '#b91c1c',
    stroke: '#fca5a5',
    badgeBg: 'rgba(239, 68, 68, 0.16)',
    badgeBorder: 'rgba(239, 68, 68, 0.55)',
    textColor: '#fca5a5',
  },
  DEX: {
    short: '민',
    full: '민첩 +5',
    fill: '#15803d',
    stroke: '#86efac',
    badgeBg: 'rgba(34, 197, 94, 0.16)',
    badgeBorder: 'rgba(34, 197, 94, 0.55)',
    textColor: '#86efac',
  },
  INT: {
    short: '지',
    full: '지능 +5',
    fill: '#1d4ed8',
    stroke: '#93c5fd',
    badgeBg: 'rgba(59, 130, 246, 0.16)',
    badgeBorder: 'rgba(59, 130, 246, 0.55)',
    textColor: '#93c5fd',
  },
};

const ATTR_STAT_LABEL: Record<AttributeChoice, string> = {
  STR: '힘 +5',
  DEX: '민첩 +5',
  INT: '지능 +5',
};

interface PassiveTreeCanvasProps {
  tree: PassiveTreeData | null;
  build: ClassBuild;
  brackets: LevelBracket[];
  characterLevel: number;
  activeBracket: LevelBracket | undefined;
  mainPointsAllocated: number;
  ascPointsAllocated: number;
  showEnglishSub: boolean;
  compactLayout?: boolean;
}

interface Camera {
  x: number;
  y: number;
  scale: number;
}

function getBuildClassAscPrefix(classId: string): string {
  return classId;
}

function aggregatePassiveStats(
  nodes: Record<string, TreeNode>,
  allocatedIds: Set<string>,
  getAttrChoice: (id: string) => AttributeChoice | null,
  ascNodeChoices?: Record<string, AscNodeChoiceGuide>
) {
  const koVerbTotals = new Map<string, number>();
  const koFlatTotals = new Map<string, number>();
  const enNumericTotals = new Map<string, number>();
  const specialLines: string[] = [];

  for (const id of allocatedIds) {
    const n = nodes[id];
    if (!n) continue;

    // Replace generic "아무 능력치나 +5" with the node's explicit recommended STR/DEX/INT choice
    const attrChoice = n.isGenericAttribute ? getAttrChoice(id) : null;
    const baseStats =
      attrChoice && (n.stats || []).some((s) => s.includes('아무 능력치나'))
        ? (n.stats || []).map((s) => (s.includes('아무 능력치나') ? ATTR_STAT_LABEL[attrChoice] : s))
        : n.stats || [];

    const choiceGuide = ascNodeChoices?.[id];
    const pickedOpt = choiceGuide
      ? choiceGuide.options.find((o) => String(o.key) === String(choiceGuide.recommendedKey))
      : undefined;
    const statsList = pickedOpt?.stats?.length ? [...baseStats, ...pickedOpt.stats] : baseStats;

    for (const stat of statsList) {
      // Korean Pattern 1: "번개 피해 12% 증가" / "지속시간 15% 감폭"
      const mKoVerb = stat.match(/^(.+?)\s+([+-]?\d+(?:\.\d+)?)(%?)\s+(증가|감소|증폭|감폭)$/);
      if (mKoVerb) {
        const val = parseFloat(mKoVerb[2]);
        const key = `${mKoVerb[1]}::${mKoVerb[3]}::${mKoVerb[4]}`;
        koVerbTotals.set(key, (koVerbTotals.get(key) || 0) + val);
        continue;
      }
      // Korean Pattern 2: "생명력 최대치 +20" / "화염 저항 +8%" / "민첩 +5"
      const mKoFlat = stat.match(/^(.+?)\s+([+-]\d+(?:\.\d+)?)(%?)$/);
      if (mKoFlat) {
        const val = parseFloat(mKoFlat[2]);
        const key = `${mKoFlat[1]}::${mKoFlat[3]}`;
        koFlatTotals.set(key, (koFlatTotals.get(key) || 0) + val);
        continue;
      }
      // English fallback pattern
      const mEn = stat.match(/^([+-]?\d+(?:\.\d+)?)(%?)\s+(.+)$/);
      if (mEn) {
        const val = parseFloat(mEn[1]);
        const key = `${mEn[2]}::${mEn[3]}`;
        enNumericTotals.set(key, (enNumericTotals.get(key) || 0) + val);
      } else if (n.isKeystone || n.isNotable) {
        specialLines.push(`${n.name}: ${stat}`);
      }
    }
  }

  const aggregated: { text: string; val: number }[] = [];
  for (const [k, val] of koVerbTotals.entries()) {
    const [subject, pct, verb] = k.split('::');
    const rounded = Math.round(val * 10) / 10;
    aggregated.push({ text: `${subject} ${rounded}${pct} ${verb}`, val: Math.abs(rounded) });
  }
  for (const [k, val] of koFlatTotals.entries()) {
    const [subject, pct] = k.split('::');
    const rounded = Math.round(val * 10) / 10;
    const sign = rounded > 0 ? '+' : '';
    aggregated.push({ text: `${subject} ${sign}${rounded}${pct}`, val: Math.abs(rounded) });
  }
  for (const [k, val] of enNumericTotals.entries()) {
    const [pct, label] = k.split('::');
    const rounded = Math.round(val * 10) / 10;
    const prefix = rounded > 0 && !pct ? '+' : '';
    aggregated.push({ text: `${prefix}${rounded}${pct} ${label}`, val: Math.abs(rounded) });
  }

  aggregated.sort((a, b) => b.val - a.val);
  return { aggregated, specialLines };
}

export const PassiveTreeCanvas: React.FC<PassiveTreeCanvasProps> = ({
  tree,
  build,
  brackets,
  characterLevel,
  activeBracket,
  mainPointsAllocated,
  ascPointsAllocated,
  showEnglishSub,
  compactLayout = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [initialTreeView] = useState(() => loadLocalViewState().tree || {});
  const [camera, setCamera] = useState<Camera>(
    () => initialTreeView.cameraByBuild?.[build.id] || { x: 0, y: 0, scale: 0.045 }
  );
  const [viewportSize, setViewportSize] = useState<{ width: number; height: number }>({ width: 0, height: 0 });
  const [hoverNode, setHoverNode] = useState<{ node: TreeNode; screenX: number; screenY: number } | null>(null);
  const [searchTerm, setSearchTerm] = useState(() => initialTreeView.searchTerm || '');
  const [sandboxMode, setSandboxMode] = useState(() => Boolean(initialTreeView.sandboxMode));
  const [customMainIds, setCustomMainIds] = useState<string[] | null>(() => {
    const saved = initialTreeView.customMainIdsByBuild?.[build.id];
    return saved && saved.length > 0 ? saved : null;
  });
  const [customAscIds, setCustomAscIds] = useState<string[] | null>(null);
  const [customAttrChoices, setCustomAttrChoices] = useState<Record<string, AttributeChoice>>(
    () => initialTreeView.customAttrChoicesByBuild?.[build.id] || {}
  );
  const cameraReadyRef = useRef<boolean>(false);
  const hydratedCustomBuildRef = useRef<string>(build.id);
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; camX: number; camY: number; moved: boolean }>({
    active: false,
    startX: 0,
    startY: 0,
    camX: 0,
    camY: 0,
    moved: false,
  });

  // Restore saved tree customizations & camera when switching class (or auto-focus if none saved)
  useEffect(() => {
    const savedTree = loadLocalViewState().tree || {};
    const savedMain = savedTree.customMainIdsByBuild?.[build.id];
    setCustomMainIds(savedMain && savedMain.length > 0 ? savedMain : null);
    setCustomAscIds(null);
    setCustomAttrChoices(savedTree.customAttrChoicesByBuild?.[build.id] || {});
    hydratedCustomBuildRef.current = build.id;
  }, [build.id]);

  const getAttrChoice = (nodeId: string): AttributeChoice | null => {
    return customAttrChoices[nodeId] || build.treePath.attributeChoices?.[nodeId] || null;
  };

  // Determine previous bracket point counts so we can highlight NEW nodes in current bracket
  const prevMainCount = useMemo(() => {
    if (!activeBracket || activeBracket.minLevel <= 1) return 0;
    return Math.min(
      build.treePath.orderedMainNodes.length,
      Math.max(1, Math.round((activeBracket.minLevel - 2) * 1.22))
    );
  }, [activeBracket, build.treePath.orderedMainNodes.length]);

  const activeMainOrder = useMemo(() => {
    if (sandboxMode && customMainIds) return customMainIds;
    return build.treePath.orderedMainNodes.slice(0, mainPointsAllocated);
  }, [sandboxMode, customMainIds, build.treePath.orderedMainNodes, mainPointsAllocated]);

  const activeAscOrder = useMemo(() => {
    if (sandboxMode && customAscIds) return customAscIds;
    return build.treePath.orderedAscNodes.slice(0, ascPointsAllocated);
  }, [sandboxMode, customAscIds, build.treePath.orderedAscNodes, ascPointsAllocated]);

  const allocatedMainSet = useMemo(() => {
    const s = new Set<string>([build.treePath.startNodeId]);
    activeMainOrder.forEach((id) => s.add(id));
    return s;
  }, [build.treePath.startNodeId, activeMainOrder]);

  const allocatedAscSet = useMemo(() => {
    const s = new Set<string>();
    if (ascPointsAllocated > 0 || (sandboxMode && customAscIds && customAscIds.length > 0)) {
      s.add(build.treePath.ascStartId);
    }
    activeAscOrder.forEach((id) => s.add(id));
    return s;
  }, [build.treePath.ascStartId, activeAscOrder, ascPointsAllocated, sandboxMode, customAscIds]);

  const newInBracketSet = useMemo(() => {
    if (sandboxMode && customMainIds) return new Set<string>();
    const s = new Set<string>();
    for (let i = prevMainCount; i < activeMainOrder.length; i++) {
      s.add(activeMainOrder[i]);
    }
    return s;
  }, [sandboxMode, customMainIds, prevMainCount, activeMainOrder]);

  const orderIndexMap = useMemo(() => {
    const m = new Map<string, number>();
    build.treePath.orderedMainNodes.forEach((id, i) => m.set(id, i + 1));
    build.treePath.orderedAscNodes.forEach((id, i) => m.set(id, i + 1));
    return m;
  }, [build.treePath]);

  // Visible ascendancy IDs for selected class only (keeps outer ring clean like in-game)
  const visibleAscIds = useMemo(() => {
    if (!tree) return new Set<string>([build.ascendancyId]);
    const prefix = getBuildClassAscPrefix(build.classId);
    const set = new Set<string>([build.ascendancyId]);
    for (const c of tree.classes) {
      if (c.name.toLowerCase() === prefix.toLowerCase()) {
        for (const a of c.ascendancies || []) {
          if (a.id) set.add(a.id);
        }
      }
    }
    return set;
  }, [tree, build.classId, build.ascendancyId]);

  // Active unlock effects from recommended ascendancy choices (hides placeholders & unselected variants)
  const activeUnlockEffects = useMemo(() => {
    const set = new Set<string>();
    for (const guide of Object.values(build.treePath.ascNodeChoices || {})) {
      if (guide?.recommendedKey) set.add(String(guide.recommendedKey));
    }
    return set;
  }, [build.treePath.ascNodeChoices]);

  const isNodeHiddenByChoice = (n: TreeNode) => {
    if (n.ascendancyId !== build.ascendancyId) return false;
    if (activeUnlockEffects.size === 0) return false;
    if (n.isPlaceholder) return true;
    if (n.unlockEffectIds && n.unlockEffectIds.length > 0) {
      return !n.unlockEffectIds.some((eid) => activeUnlockEffects.has(String(eid)));
    }
    return false;
  };

  const effectiveNodes = useMemo(
    () => (tree ? resolveEffectiveTreeNodes(tree, build.classId, build.ascendancyId) : null),
    [tree, build.classId, build.ascendancyId]
  );

  // Search matching nodes
  const searchMatches = useMemo(() => {
    if (!effectiveNodes || !searchTerm.trim()) return new Set<string>();
    const q = searchTerm.trim().toLowerCase();
    const res = new Set<string>();
    for (const [id, n] of Object.entries(effectiveNodes)) {
      if (n.ascendancyId && !visibleAscIds.has(n.ascendancyId)) continue;
      if (isNodeHiddenByChoice(n)) continue;
      const choiceText = (n.choiceOptions || [])
        .map((o) => `${o.labelKo} ${o.labelEn || ''} ${o.descriptionKo || ''} ${(o.stats || []).join(' ')}`)
        .join(' ');
      const hay = `${n.name} ${n.nameEn || ''} ${(n.stats || []).join(' ')} ${(n.koSummaries || []).join(' ')} ${choiceText}`.toLowerCase();
      if (hay.includes(q)) res.add(id);
    }
    return res;
  }, [effectiveNodes, searchTerm, visibleAscIds, activeUnlockEffects, build.ascendancyId]);

  // Adjacency for sandbox click toggling
  const sandboxAdj = useMemo(() => {
    if (!tree) return new Map<string, Set<string>>();
    const adj = new Map<string, Set<string>>();
    for (const [u, v] of tree.edges) {
      if (!adj.has(u)) adj.set(u, new Set());
      if (!adj.has(v)) adj.set(v, new Set());
      adj.get(u)!.add(v);
      adj.get(v)!.add(u);
    }
    return adj;
  }, [tree]);

  // Camera focus helpers
  const focusNodes = (ids: string[], padScale = 0.72) => {
    if (!effectiveNodes || !containerRef.current || ids.length === 0) return;
    let minX = Infinity,
      minY = Infinity,
      maxX = -Infinity,
      maxY = -Infinity;
    for (const id of ids) {
      const n = effectiveNodes[id];
      if (!n) continue;
      if (n.x < minX) minX = n.x;
      if (n.y < minY) minY = n.y;
      if (n.x > maxX) maxX = n.x;
      if (n.y > maxY) maxY = n.y;
    }
    if (!isFinite(minX)) return;
    const w = containerRef.current.clientWidth || 900;
    const h = containerRef.current.clientHeight || 700;
    const spanX = Math.max(1800, maxX - minX);
    const spanY = Math.max(1800, maxY - minY);
    const scale = Math.min(0.22, Math.max(0.025, Math.min(w / spanX, h / spanY) * padScale));
    setCamera({
      x: (minX + maxX) / 2,
      y: (minY + maxY) / 2,
      scale,
    });
  };

  // Restore saved camera for active build, or auto-focus onto the active build path
  useEffect(() => {
    if (!tree) return;
    const savedCam = loadLocalViewState().tree?.cameraByBuild?.[build.id];
    if (savedCam && typeof savedCam.x === 'number' && typeof savedCam.y === 'number' && typeof savedCam.scale === 'number') {
      setCamera(savedCam);
    } else {
      const pathNodes = [build.treePath.startNodeId, ...build.treePath.orderedMainNodes.slice(0, Math.max(25, mainPointsAllocated))];
      focusNodes(pathNodes, 0.7);
    }
    cameraReadyRef.current = true;
  }, [tree, build.id]);

  // Persist camera (debounced), searchTerm, sandboxMode, and custom sandbox overrides
  useEffect(() => {
    if (!cameraReadyRef.current || !tree) return;
    const timer = window.setTimeout(() => {
      saveLocalViewState({
        tree: {
          cameraByBuild: { [build.id]: camera },
        },
      });
    }, 250);
    return () => window.clearTimeout(timer);
  }, [camera, build.id, tree]);

  useEffect(() => {
    saveLocalViewState({
      tree: {
        searchTerm,
        sandboxMode,
      },
    });
  }, [searchTerm, sandboxMode]);

  useEffect(() => {
    if (!tree || hydratedCustomBuildRef.current !== build.id) return;
    saveLocalViewState({
      tree: {
        customMainIdsByBuild: { [build.id]: customMainIds || [] },
        customAttrChoicesByBuild: { [build.id]: customAttrChoices },
      },
    });
  }, [customMainIds, customAttrChoices, build.id, tree]);

  // Draw In-Game Style Passive Tree
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || !tree || !effectiveNodes) return;

    const dpr = window.devicePixelRatio || 1;
    const width = container.clientWidth;
    const height = container.clientHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const toScreenX = (wx: number) => (wx - camera.x) * camera.scale + width / 2;
    const toScreenY = (wy: number) => (wy - camera.y) * camera.scale + height / 2;

    // 1. Background Constellation Rings & Attribute Sector Lines
    const cx0 = toScreenX(0);
    const cy0 = toScreenY(0);
    ctx.save();
    ctx.strokeStyle = 'rgba(154, 120, 65, 0.11)';
    ctx.lineWidth = 1;
    for (const rWorld of [1500, 3200, 5200, 7400, 9800]) {
      ctx.beginPath();
      ctx.arc(cx0, cy0, rWorld * camera.scale, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3 + Math.PI / 6;
      ctx.beginPath();
      ctx.moveTo(cx0 + Math.cos(ang) * 900 * camera.scale, cy0 + Math.sin(ang) * 900 * camera.scale);
      ctx.lineTo(cx0 + Math.cos(ang) * 10500 * camera.scale, cy0 + Math.sin(ang) * 10500 * camera.scale);
      ctx.stroke();
    }
    // Central PoE 2 Hub Emblem
    const hubGrad = ctx.createRadialGradient(cx0, cy0, 4, cx0, cy0, 1250 * camera.scale);
    hubGrad.addColorStop(0, 'rgba(200, 164, 93, 0.25)');
    hubGrad.addColorStop(1, 'rgba(10, 13, 20, 0)');
    ctx.fillStyle = hubGrad;
    ctx.beginPath();
    ctx.arc(cx0, cy0, 1250 * camera.scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const isAllAllocated = (id: string) => allocatedMainSet.has(id) || allocatedAscSet.has(id);

    // 2. Draw Edges (unallocated first, then allocated gold, then new cyan)
    const drawEdgeBatch = (mode: 'base' | 'gold' | 'cyan') => {
      ctx.beginPath();
      for (const [u, v, orbit, ox, oy, ascId] of tree.edges) {
        if (ascId && !visibleAscIds.has(ascId)) continue;
        const nU = effectiveNodes[u];
        const nV = effectiveNodes[v];
        if (!nU || !nV) continue;
        if (isNodeHiddenByChoice(nU) || isNodeHiddenByChoice(nV)) continue;

        const allocBoth = isAllAllocated(u) && isAllAllocated(v);
        const isNewEdge = allocBoth && (newInBracketSet.has(u) || newInBracketSet.has(v));

        if (mode === 'base' && allocBoth) continue;
        if (mode === 'gold' && (!allocBoth || isNewEdge)) continue;
        if (mode === 'cyan' && !isNewEdge) continue;

        const x1 = toScreenX(nU.x);
        const y1 = toScreenY(nU.y);
        const x2 = toScreenX(nV.x);
        const y2 = toScreenY(nV.y);

        // Quick viewport cull
        const minEx = Math.min(x1, x2);
        const maxEx = Math.max(x1, x2);
        const minEy = Math.min(y1, y2);
        const maxEy = Math.max(y1, y2);
        if (maxEx < -250 || minEx > width + 250 || maxEy < -250 || minEy > height + 250) continue;

        if (orbit !== 0 && ox !== null && oy !== null) {
          const cx = toScreenX(ox);
          const cy = toScreenY(oy);
          const r = 0.5 * (Math.hypot(x1 - cx, y1 - cy) + Math.hypot(x2 - cx, y2 - cy));
          const a1 = Math.atan2(y1 - cy, x1 - cx);
          const a2 = Math.atan2(y2 - cy, x2 - cx);
          let diff = a2 - a1;
          while (diff <= -Math.PI) diff += 2 * Math.PI;
          while (diff > Math.PI) diff -= 2 * Math.PI;
          if (Math.abs(diff) <= Math.PI * 0.96 && r > 2 && r < 4000) {
            ctx.moveTo(x1, y1);
            ctx.arc(cx, cy, r, a1, a1 + diff, diff < 0);
            continue;
          }
        }
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
      }

      if (mode === 'base') {
        ctx.strokeStyle = 'rgba(71, 85, 105, 0.42)';
        ctx.lineWidth = Math.max(1, 24 * camera.scale);
      } else if (mode === 'gold') {
        ctx.strokeStyle = '#d4a84f';
        ctx.lineWidth = Math.max(2, 54 * camera.scale);
      } else {
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = Math.max(2.6, 62 * camera.scale);
      }
      ctx.stroke();
    };

    drawEdgeBatch('base');
    drawEdgeBatch('gold');
    drawEdgeBatch('cyan');

    // 3. Draw Nodes
    for (const [id, n] of Object.entries(effectiveNodes)) {
      if (n.ascendancyId && !visibleAscIds.has(n.ascendancyId)) continue;
      if (n.isMastery) continue;
      if (isNodeHiddenByChoice(n)) continue;

      const sx = toScreenX(n.x);
      const sy = toScreenY(n.y);
      if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) continue;

      const isAlloc = isAllAllocated(id);
      const isNew = newInBracketSet.has(id);
      const isStart = id === build.treePath.startNodeId || id === build.treePath.ascStartId;
      const isSearchHit = searchMatches.has(id);
      const isHover = hoverNode?.node.id === id;

      const attrChoice = isAlloc && n.isGenericAttribute ? getAttrChoice(id) : null;

      let baseRadius = 38;
      if (n.isKeystone || isStart) baseRadius = 96;
      else if (n.isNotable || n.isJewelSocket) baseRadius = 64;
      else if (n.isAscendancyStart) baseRadius = 86;
      else if (attrChoice) baseRadius = 46;

      const r = Math.max(isAlloc ? 3.5 : 2.1, baseRadius * camera.scale);

      // Glow aura for allocated / searched / hovered
      if (isNew || isSearchHit || isHover || isStart) {
        ctx.beginPath();
        ctx.arc(sx, sy, r * 1.9, 0, Math.PI * 2);
        ctx.fillStyle = isSearchHit
          ? 'rgba(244, 63, 94, 0.35)'
          : isNew
          ? 'rgba(56, 189, 248, 0.32)'
          : 'rgba(235, 208, 139, 0.28)';
        ctx.fill();
      }

      ctx.beginPath();
      if (n.isKeystone) {
        // Octagon shape for Keystones
        for (let k = 0; k < 8; k++) {
          const ang = (k * Math.PI) / 4 + Math.PI / 8;
          const px = sx + Math.cos(ang) * r;
          const py = sy + Math.sin(ang) * r;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
      } else if (n.isJewelSocket) {
        // Diamond shape for Jewel Sockets
        ctx.moveTo(sx, sy - r);
        ctx.lineTo(sx + r, sy);
        ctx.lineTo(sx, sy + r);
        ctx.lineTo(sx - r, sy);
        ctx.closePath();
      } else {
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
      }

      if (attrChoice) {
        ctx.fillStyle = ATTR_DISPLAY[attrChoice].fill;
        ctx.strokeStyle = isNew ? '#7dd3fc' : ATTR_DISPLAY[attrChoice].stroke;
        ctx.lineWidth = Math.max(1.4, r * (isNew ? 0.34 : 0.25));
      } else if (isNew) {
        ctx.fillStyle = '#0ea5e9';
        ctx.strokeStyle = '#bae6fd';
        ctx.lineWidth = Math.max(1.5, r * 0.28);
      } else if (isAlloc) {
        ctx.fillStyle = n.isKeystone ? '#b45309' : n.isNotable ? '#9a6f24' : '#654b20';
        ctx.strokeStyle = '#ebd08b';
        ctx.lineWidth = Math.max(1.3, r * 0.24);
      } else if (n.isAscendancyStart || n.ascendancyId === build.ascendancyId) {
        ctx.fillStyle = '#1b2030';
        ctx.strokeStyle = '#7c6134';
        ctx.lineWidth = Math.max(1, r * 0.22);
      } else {
        ctx.fillStyle = n.isKeystone ? '#291f17' : n.isNotable ? '#1a1e2b' : '#11151f';
        ctx.strokeStyle = n.isKeystone ? '#926f37' : n.isNotable ? '#584b34' : '#2e3648';
        ctx.lineWidth = Math.max(0.8, r * 0.2);
      }

      ctx.fill();
      ctx.stroke();

      // Visual accent ring for choice-type ascendancy nodes
      if (n.isChoiceNode) {
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(2, r * 0.62), 0, Math.PI * 2);
        ctx.strokeStyle = isAlloc ? '#34d399' : 'rgba(52, 211, 153, 0.72)';
        ctx.lineWidth = Math.max(1.2, r * 0.16);
        ctx.stroke();
      }

      // Draw crisp single-character attribute marker ("힘" / "민" / "지") inside allocated +5 attribute nodes
      if (attrChoice && r >= 5.2) {
        ctx.font = `700 ${Math.min(13, Math.max(8, Math.round(r * 1.15)))}px "Noto Sans KR", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(ATTR_DISPLAY[attrChoice].short, sx, sy + 0.5);
        ctx.textBaseline = 'alphabetic';
      }

      // Label keystones & allocated notables when zoomed in enough
      if (camera.scale >= 0.085 && (n.isKeystone || (n.isNotable && isAlloc) || isStart)) {
        ctx.font = `600 ${Math.min(13, Math.max(10, Math.round(11 * (camera.scale / 0.06))))}px "Noto Sans KR", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillStyle = isNew ? '#bae6fd' : isAlloc ? '#fef3c7' : '#94a3b8';
        const labelText = isStart ? `${build.classNameKo} 시작` : n.name;
        if (labelText) {
          ctx.fillText(labelText, sx, sy + r + 12);
        }
      }
    }
  }, [
    tree,
    effectiveNodes,
    camera,
    allocatedMainSet,
    allocatedAscSet,
    newInBracketSet,
    visibleAscIds,
    activeUnlockEffects,
    searchMatches,
    hoverNode,
    customAttrChoices,
    viewportSize,
    build.id,
    build.ascendancyId,
    build.classNameKo,
  ]);

  // Observe tree viewport size so split/full toggle or window resize redraws cleanly
  const hasTree = Boolean(tree);
  useEffect(() => {
    const container = containerRef.current;
    if (!hasTree || !container) return;

    const updateSize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      setViewportSize((prev) => (prev.width === w && prev.height === h ? prev : { width: w, height: h }));
    };
    updateSize();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateSize);
      ro.observe(container);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [hasTree]);

  // Native non-passive wheel listener: blocks page scrolling whenever pointer is inside tree shell
  useEffect(() => {
    const container = containerRef.current;
    if (!hasTree || !container) return;

    const onNativeWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const factor = e.deltaY < 0 ? 1.16 : 0.86;

      setCamera((prev) => {
        const nextScale = Math.min(0.28, Math.max(0.016, prev.scale * factor));
        const wx = (mx - rect.width / 2) / prev.scale + prev.x;
        const wy = (my - rect.height / 2) / prev.scale + prev.y;
        return {
          scale: nextScale,
          x: wx - (mx - rect.width / 2) / nextScale,
          y: wy - (my - rect.height / 2) / nextScale,
        };
      });
    };

    container.addEventListener('wheel', onNativeWheel, { passive: false });
    return () => {
      container.removeEventListener('wheel', onNativeWheel);
    };
  }, [hasTree]);

  // Mouse handlers (Pan + Hover + Sandbox Click)
  const findNodeAt = (clientX: number, clientY: number): TreeNode | null => {
    if (!effectiveNodes || !canvasRef.current) return null;
    const rect = canvasRef.current.getBoundingClientRect();
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;
    const wx = (sx - rect.width / 2) / camera.scale + camera.x;
    const wy = (sy - rect.height / 2) / camera.scale + camera.y;

    let best: TreeNode | null = null;
    let bestDist = Infinity;
    const hitRadius = Math.max(140, 14 / camera.scale);

    for (const n of Object.values(effectiveNodes)) {
      if (n.ascendancyId && !visibleAscIds.has(n.ascendancyId)) continue;
      if (n.isMastery) continue;
      if (isNodeHiddenByChoice(n)) continue;
      const d = Math.hypot(n.x - wx, n.y - wy);
      if (d < hitRadius && d < bestDist) {
        bestDist = d;
        best = n;
      }
    }
    return best;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      camX: camera.x,
      camY: camera.y,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragRef.current.moved = true;
      setCamera((prev) => ({
        ...prev,
        x: dragRef.current.camX - dx / prev.scale,
        y: dragRef.current.camY - dy / prev.scale,
      }));
      return;
    }

    const hit = findNodeAt(e.clientX, e.clientY);
    if (hit && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const hasChoices = Boolean(hit.choiceOptions && hit.choiceOptions.length > 0);
      setHoverNode({
        node: hit,
        screenX: Math.min(rect.width - (hasChoices ? 360 : 240), Math.max(12, e.clientX - rect.left + 16)),
        screenY: Math.min(rect.height - (hasChoices ? 340 : 180), Math.max(12, e.clientY - rect.top + 16)),
      });
    } else {
      setHoverNode(null);
    }
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const wasDrag = dragRef.current.moved;
    dragRef.current.active = false;
    if (wasDrag || !sandboxMode || !tree) return;

    const hit = findNodeAt(e.clientX, e.clientY);
    if (!hit) return;

    // Toggle main tree node in sandbox mode
    if (!hit.ascendancyId && hit.id !== build.treePath.startNodeId) {
      const curList = customMainIds ? [...customMainIds] : [...activeMainOrder];
      const curSet = new Set([build.treePath.startNodeId, ...curList]);
      if (curSet.has(hit.id)) {
        // If it's an allocated +5 Attribute node, cycle STR -> DEX -> INT -> STR in sandbox mode
        if (hit.isGenericAttribute) {
          const curAttr = getAttrChoice(hit.id) || 'STR';
          const nextAttr: AttributeChoice = curAttr === 'STR' ? 'DEX' : curAttr === 'DEX' ? 'INT' : 'STR';
          setCustomAttrChoices((prev) => ({ ...prev, [hit.id]: nextAttr }));
          return;
        }
        // Only remove if remaining nodes stay connected to startNodeId
        const nextList = curList.filter((x) => x !== hit.id);
        const testSet = new Set([build.treePath.startNodeId, ...nextList]);
        const bfs = new Set([build.treePath.startNodeId]);
        const q = [build.treePath.startNodeId];
        while (q.length > 0) {
          const u = q.shift()!;
          for (const nb of sandboxAdj.get(u) || []) {
            if (testSet.has(nb) && !bfs.has(nb)) {
              bfs.add(nb);
              q.push(nb);
            }
          }
        }
        if (bfs.size === testSet.size) {
          setCustomMainIds(nextList);
        }
      } else {
        // Allocate only if adjacent to curSet
        const neighbors = sandboxAdj.get(hit.id) || new Set();
        const isAdj = Array.from(neighbors).some((nb) => curSet.has(nb));
        if (isAdj) {
          setCustomMainIds([...curList, hit.id]);
          if (hit.isGenericAttribute && !getAttrChoice(hit.id)) {
            const fallbackAttr: AttributeChoice = build.attr.includes('INT')
              ? 'INT'
              : build.attr.includes('STR')
              ? 'STR'
              : 'DEX';
            setCustomAttrChoices((prev) => ({ ...prev, [hit.id]: fallbackAttr }));
          }
        }
      }
    }
  };

  const statSummary = useMemo(() => {
    if (!effectiveNodes) return { aggregated: [], specialLines: [] };
    const combined = new Set([...allocatedMainSet, ...allocatedAscSet]);
    return aggregatePassiveStats(effectiveNodes, combined, getAttrChoice, build.treePath.ascNodeChoices);
  }, [effectiveNodes, allocatedMainSet, allocatedAscSet, customAttrChoices, build.id, build.treePath.ascNodeChoices]);

  const currentAttributeDistribution = useMemo(() => {
    const totals: Record<AttributeChoice, number> = { STR: 0, DEX: 0, INT: 0 };
    const items: { id: string; order: number; recommendedLevel: number; attr: AttributeChoice }[] = [];
    if (!effectiveNodes) return { totals, items };

    activeMainOrder.forEach((id, idx) => {
      const n = effectiveNodes[id];
      if (!n?.isGenericAttribute) return;
      const attr = getAttrChoice(id) || 'DEX';
      totals[attr] += 5;
      items.push({
        id,
        order: idx + 1,
        recommendedLevel: build.player?pointLevel(idx+1):Math.min(95, Math.max(2, Math.round(1 + (idx + 1) / 1.22))),
        attr,
      });
    });

    return { totals, items };
  }, [effectiveNodes, activeMainOrder, customAttrChoices, build.id]);

  const currentBracketNotables = useMemo(() => {
    return build.treePath.milestoneNotables.filter((m) => m.order <= mainPointsAllocated);
  }, [build.treePath.milestoneNotables, mainPointsAllocated]);

  if (!tree) {
    return (
      <div className="poe-panel" style={{ padding: 40, textAlign: 'center', color: '#94a3b8' }}>
        패시브 스킬 트리 데이터를 불러오는 중입니다...
      </div>
    );
  }

  return (
    <div className="tree-tab-stack">
    <div className={compactLayout ? 'tree-workspace compact' : 'tree-workspace'}>
      {/* Left: In-Game Style Interactive Passive Tree Canvas */}
      <div className="tree-canvas-shell" ref={containerRef}>
        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={() => {
            dragRef.current.active = false;
            setHoverNode(null);
          }}
          style={{ cursor: dragRef.current.active ? 'grabbing' : sandboxMode ? 'crosshair' : 'grab' }}
        />

        {/* Top Floating Controls */}
        <div className="tree-floating-toolbar">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
            <button
              className="poe-btn-ghost"
              onClick={() => focusNodes([build.treePath.startNodeId, ...activeMainOrder], 0.72)}
            >
              <Crosshair size={13} color="#ebd08b" />
              빌드 경로 맞춤
            </button>
            <button
              className="poe-btn-ghost"
              onClick={() => {
                const newIds = Array.from(newInBracketSet);
                focusNodes(newIds.length > 0 ? newIds : [build.treePath.startNodeId], 0.65);
              }}
            >
              <Sparkles size={13} color="#38bdf8" />
              현재 구간 신규 노드
            </button>
            <button
              className="poe-btn-ghost"
              onClick={() => {
                const ascIds = Object.values(effectiveNodes || tree.nodes)
                  .filter((n) => n.ascendancyId === build.ascendancyId && !isNodeHiddenByChoice(n))
                  .map((n) => n.id);
                focusNodes(ascIds, 0.65);
              }}
            >
              <Crown size={13} color="#f59e0b" />
              전직({build.ascendancyNameKo}) 트리
            </button>
            <button
              className="poe-btn-ghost"
              onClick={() => setCamera({ x: 0, y: 0, scale: 0.032 })}
            >
              전체 트리
            </button>
          </div>

          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                padding: '4px 9px',
                borderRadius: 6,
                background: 'rgba(10, 13, 20, 0.92)',
                border: '1px solid rgba(154, 120, 65, 0.4)',
              }}
            >
              <Search size={13} color="#94a3b8" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="한글/영문 검색 (예: 번개, 생명력, 덫)"
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#f1f5f9',
                  fontSize: 12,
                  width: 185,
                }}
              />
            </div>

            <button
              className={`poe-btn-ghost ${sandboxMode ? 'active' : ''}`}
              onClick={() => setSandboxMode((v) => !v)}
              title="켜면 연결된 패시브 노드를 직접 클릭하여 추가/해제 테스트할 수 있습니다."
            >
              <SlidersHorizontal size={13} />
              직접 클릭 실험
            </button>

            {sandboxMode && (customMainIds || Object.keys(customAttrChoices).length > 0) && (
              <button
                className="poe-btn-ghost"
                onClick={() => {
                  setCustomMainIds(null);
                  setCustomAscIds(null);
                  setCustomAttrChoices({});
                }}
                title="추천 빌드 경로로 초기화"
              >
                <RotateCcw size={13} />
              </button>
            )}

            <button
              className="poe-btn-ghost"
              onClick={() => setCamera((c) => ({ ...c, scale: Math.min(0.28, c.scale * 1.25) }))}
              aria-label="확대"
            >
              <ZoomIn size={14} />
            </button>
            <button
              className="poe-btn-ghost"
              onClick={() => setCamera((c) => ({ ...c, scale: Math.max(0.016, c.scale * 0.8) }))}
              aria-label="축소"
            >
              <ZoomOut size={14} />
            </button>
          </div>
        </div>

        {/* Bottom Legend */}
        <div className="tree-legend">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#d4a84f', border: '1px solid #fef3c7' }} />
            이전 누적 노드
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#0ea5e9', boxShadow: '0 0 6px #38bdf8' }} />
            현재 구간 신규 ({newInBracketSet.size}P)
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#b91c1c', border: '1px solid #fca5a5' }} />
            힘 +5
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#15803d', border: '1px solid #86efac' }} />
            민첩 +5
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#1d4ed8', border: '1px solid #93c5fd' }} />
            지능 +5
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 10, height: 10, background: '#9a6f24', border: '1px solid #ebd08b', transform: 'rotate(45deg)' }} />
            핵심/주얼
          </span>
          <span style={{ color: '#94a3b8' }}>휠: 확대/축소 · 드래그: 이동</span>
        </div>

        {/* Floating Tooltip */}
        {hoverNode && (
          <div className="tree-tooltip" style={{ left: hoverNode.screenX, top: hoverNode.screenY }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <strong style={{ color: '#ebd08b', fontSize: 13.5 }}>
                {hoverNode.node.name || '패시브 노드'}
                {showEnglishSub && hoverNode.node.nameEn && hoverNode.node.nameEn !== hoverNode.node.name
                  ? ` (${hoverNode.node.nameEn})`
                  : ''}
              </strong>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#38bdf8', flexShrink: 0 }}>
                {hoverNode.node.isClassOverridden && (
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      padding: '1px 5px',
                      borderRadius: 4,
                      background: 'rgba(235, 208, 139, 0.14)',
                      border: '1px solid rgba(235, 208, 139, 0.45)',
                      color: '#ebd08b',
                    }}
                  >
                    {build.classNameKo} 전용 치환
                  </span>
                )}
                <span>
                  {hoverNode.node.isChoiceNode
                    ? '선택형 전직 노드'
                    : hoverNode.node.isKeystone
                    ? '키스톤'
                    : hoverNode.node.isNotable
                    ? '주요 노드'
                    : hoverNode.node.isJewelSocket
                    ? '주얼 소켓'
                    : hoverNode.node.isGenericAttribute
                    ? '능력치 선택(+5)'
                    : hoverNode.node.ascendancyId
                    ? '전직 노드'
                    : '소형 노드'}
                </span>
              </span>
            </div>

            {hoverNode.node.isGenericAttribute && getAttrChoice(hoverNode.node.id) && (() => {
              const choice = getAttrChoice(hoverNode.node.id)!;
              const style = ATTR_DISPLAY[choice];
              return (
                <div
                  style={{
                    marginTop: 6,
                    padding: '5px 8px',
                    borderRadius: 5,
                    background: style.badgeBg,
                    border: `1px solid ${style.badgeBorder}`,
                    color: style.textColor,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  추천 선택 능력치: {style.full}
                  {sandboxMode && (
                    <span style={{ display: 'block', fontSize: 10.5, fontWeight: 400, color: '#e2e8f0', marginTop: 2 }}>
                      클릭하면 힘 → 민첩 → 지능 순환 변경
                    </span>
                  )}
                </div>
              );
            })()}

            {orderIndexMap.has(hoverNode.node.id) && (
              <div style={{ fontSize: 11.5, color: '#34d399', marginTop: 3 }}>
                추천 투자 순서: #{orderIndexMap.get(hoverNode.node.id)}번째 포인트
                {!hoverNode.node.ascendancyId &&
                  ` (권장 Lv.${Math.min(95, Math.max(2, Math.round(1 + (orderIndexMap.get(hoverNode.node.id)! / 1.22))))})`}
              </div>
            )}

            {hoverNode.node.koSummaries.length > 0 && (
              <div style={{ marginTop: 6, display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {hoverNode.node.koSummaries.map((k, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: 11,
                      padding: '2px 6px',
                      borderRadius: 4,
                      background: 'rgba(56, 189, 248, 0.14)',
                      color: '#bae6fd',
                    }}
                  >
                    {k}
                  </span>
                ))}
              </div>
            )}

            <div style={{ marginTop: 6, fontSize: 11.5, color: '#cbd5e1', lineHeight: 1.45 }}>
              {hoverNode.node.stats.length > 0 ? (
                hoverNode.node.stats.map((st, i) => <div key={i}>• {st}</div>)
              ) : (
                <div style={{ color: '#64748b' }}>시작 노드 / 연결 노드</div>
              )}
            </div>

            {hoverNode.node.choiceOptions && hoverNode.node.choiceOptions.length > 0 && (() => {
              const guide = build.treePath.ascNodeChoices?.[hoverNode.node.id];
              return (
                <div
                  style={{
                    marginTop: 8,
                    paddingTop: 7,
                    borderTop: '1px solid rgba(52, 211, 153, 0.35)',
                    display: 'grid',
                    gap: 5,
                  }}
                >
                  {guide && (
                    <div
                      style={{
                        padding: '5px 8px',
                        borderRadius: 5,
                        background: 'rgba(16, 185, 129, 0.14)',
                        border: '1px solid rgba(52, 211, 153, 0.5)',
                        fontSize: 11.5,
                        color: '#a7f3d0',
                      }}
                    >
                      <div style={{ fontWeight: 700, color: '#34d399' }}>
                        추천 내부 선택: {guide.recommendedIndex + 1}. {guide.recommendedLabelKo}
                        {showEnglishSub && guide.recommendedLabelEn && guide.recommendedLabelEn !== guide.recommendedLabelKo
                          ? ` (${guide.recommendedLabelEn})`
                          : ''}
                      </div>
                      <div style={{ fontSize: 11, color: '#d1fae5', marginTop: 2, lineHeight: 1.4 }}>
                        {guide.reasonKo}
                      </div>
                    </div>
                  )}

                  <div style={{ fontSize: 11, fontWeight: 700, color: '#ebd08b' }}>
                    내부 선택지 ({hoverNode.node.choiceOptions.length}종)
                  </div>
                  {hoverNode.node.choiceOptions.map((opt) => {
                    const isRec = guide && String(guide.recommendedKey) === String(opt.key);
                    const summaryText = opt.descriptionKo || opt.stats[0] || '';
                    return (
                      <div
                        key={opt.key}
                        style={{
                          padding: '4px 7px',
                          borderRadius: 4,
                          background: isRec ? 'rgba(16, 185, 129, 0.12)' : 'rgba(15, 23, 42, 0.78)',
                          border: `1px solid ${isRec ? 'rgba(52, 211, 153, 0.55)' : 'rgba(71, 85, 105, 0.4)'}`,
                          fontSize: 11,
                          lineHeight: 1.38,
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                          <strong style={{ color: isRec ? '#6ee7b7' : '#e2e8f0' }}>
                            {opt.index + 1}. {opt.labelKo}
                          </strong>
                          {isRec && (
                            <span
                              style={{
                                fontSize: 9.5,
                                padding: '0 4px',
                                borderRadius: 3,
                                background: 'rgba(16, 185, 129, 0.25)',
                                color: '#6ee7b7',
                                fontWeight: 700,
                              }}
                            >
                              추천
                            </span>
                          )}
                        </div>
                        {summaryText && (
                          <div style={{ color: '#94a3b8', fontSize: 10.5, marginTop: 1 }}>
                            {summaryText.length > 96 ? `${summaryText.slice(0, 96)}…` : summaryText}
                          </div>
                        )}
                        {opt.unlockedNodeNamesKo && opt.unlockedNodeNamesKo.length > 0 && (
                          <div style={{ color: '#93c5fd', fontSize: 10.2, marginTop: 2 }}>
                            연계 노드: {opt.unlockedNodeNamesKo.join(' · ')}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        )}
      </div>

      {/* Right: Milestone Notables, Ascendancy Order & Live Cumulative Stats */}
      <aside
        className={compactLayout ? 'poe-panel tree-aside-compact' : 'poe-panel'}
        style={
          compactLayout
            ? { padding: 12 }
            : { padding: 14, display: 'flex', flexDirection: 'column', gap: 12, maxHeight: 710, overflowY: 'auto' }
        }
      >
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: '#ebd08b', display: 'flex', justifyContent: 'space-between' }}>
            <span>Lv.{characterLevel} 기준 패시브 현황</span>
            <span style={{ color: '#38bdf8' }}>
              본트리 {activeMainOrder.length}P · 전직 {activeAscOrder.length}P
            </span>
          </div>
          <div style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 3 }}>
            목록의 노드를 클릭하면 트리 캔버스가 해당 위치로 즉시 이동합니다.
          </div>
        </div>

        {build.progression && <div className="poe-card rank-detail" style={{padding:10}}>
          {['본트리','전직'].map((label,section)=>{
            const ids=section?build.treePath.orderedAscNodes:build.treePath.orderedMainNodes;
            const count=section?ascPointsAllocated:mainPointsAllocated;
            const next=ids[count];
            return <div key={label}>
              <strong>{label} · {next?'다음 '+(count+1)+'P':'추천 경로 완료'}</strong>
              {next && <button className="poe-btn-ghost" onClick={()=>focusNodes([next],0.55)}>
                {effectiveNodes?.[next]?.name} {getAttrChoice(next)}
              </button>}
              <details><summary>전체 순서 보기 · {ids.length}P</summary>
                <div style={{maxHeight:230,overflowY:'auto',display:'grid',gap:3}}>
                  {ids.map((id,i)=><button className="poe-btn-ghost" key={id}
                    style={{justifyContent:'flex-start',color:i===count?'#ebd08b':i<count?'#6ee7b7':'#94a3b8'}}
                    title={effectiveNodes?.[id]?.stats.join(' · ')} onClick={()=>focusNodes([id],0.55)}>
                    {i+1}P · {section?Math.ceil((i+1)/2)+'차':'Lv.'+pointLevel(i+1)+(i>=115?'+':'')} · {effectiveNodes?.[id]?.name}
                    {getAttrChoice(id)} {build.treePath.added?.includes(id)?' · 연결':''}
                  </button>)}
                </div>
              </details>
            </div>;
          })}
          <small>Lv.95+는 남은 포인트를 포함한 최종 경로입니다. 실제 획득한 포인트만큼 순서대로 투자하세요.</small>
        </div>}
        {/* Ascendancy Notables */}
        <div className="poe-card" style={{ padding: 10 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#f59e0b', marginBottom: 6 }}>
            전직({build.ascendancyNameKo}) 추천 투자 순서
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            {build.treePath.ascNotables.map((an) => {
              const unlocked = an.order <= ascPointsAllocated;
              const cg = an.choiceGuide;
              return (
                <div
                  key={an.id}
                  style={{
                    padding: '6px 8px',
                    borderRadius: 5,
                    border: `1px solid ${unlocked ? 'rgba(245, 158, 11, 0.55)' : 'rgba(71, 85, 105, 0.35)'}`,
                    background: unlocked ? 'rgba(245, 158, 11, 0.1)' : 'rgba(15, 18, 28, 0.7)',
                    color: '#e2e8f0',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => focusNodes([an.id], 0.6)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: 0,
                      border: 'none',
                      background: 'transparent',
                      color: 'inherit',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600 }}>
                      <span style={{ color: unlocked ? '#fcd34d' : '#94a3b8' }}>
                        {an.trialTier}차 시련 · {an.name}
                        {showEnglishSub && an.nameEn && an.nameEn !== an.name ? ` (${an.nameEn})` : ''}
                      </span>
                      <span style={{ fontSize: 11, color: unlocked ? '#34d399' : '#64748b' }}>
                        {unlocked ? '활성' : `${an.order}P`}
                      </span>
                    </div>
                    {an.stats[0] && (
                      <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>{an.stats[0]}</div>
                    )}
                  </button>

                  {cg && (
                    <div
                      style={{
                        marginTop: 6,
                        paddingTop: 6,
                        borderTop: '1px solid rgba(52, 211, 153, 0.28)',
                        display: 'grid',
                        gap: 4,
                      }}
                    >
                      <div
                        style={{
                          padding: '5px 7px',
                          borderRadius: 4,
                          background: 'rgba(16, 185, 129, 0.13)',
                          border: '1px solid rgba(52, 211, 153, 0.48)',
                          fontSize: 11.2,
                          lineHeight: 1.4,
                        }}
                      >
                        <div style={{ fontWeight: 700, color: '#34d399' }}>
                          추천 선택: {cg.recommendedIndex + 1}. {cg.recommendedLabelKo}
                          {showEnglishSub && cg.recommendedLabelEn && cg.recommendedLabelEn !== cg.recommendedLabelKo
                            ? ` (${cg.recommendedLabelEn})`
                            : ''}
                        </div>
                        <div style={{ fontSize: 10.8, color: '#d1fae5', marginTop: 2 }}>{cg.reasonKo}</div>
                      </div>

                      <div style={{ display: 'grid', gap: 3 }}>
                        {cg.options.map((opt) => {
                          const isRec = String(opt.key) === String(cg.recommendedKey);
                          const oneLine = opt.descriptionKo || opt.stats[0] || '';
                          return (
                            <div
                              key={opt.key}
                              style={{
                                padding: '4px 6px',
                                borderRadius: 4,
                                background: isRec ? 'rgba(16, 185, 129, 0.1)' : 'rgba(10, 14, 24, 0.65)',
                                border: `1px solid ${isRec ? 'rgba(52, 211, 153, 0.48)' : 'rgba(71, 85, 105, 0.35)'}`,
                                fontSize: 10.8,
                                lineHeight: 1.38,
                              }}
                            >
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 4 }}>
                                <span style={{ fontWeight: isRec ? 700 : 600, color: isRec ? '#6ee7b7' : '#cbd5e1' }}>
                                  {opt.index + 1}. {opt.labelKo}
                                  {showEnglishSub && opt.labelEn && opt.labelEn !== opt.labelKo
                                    ? ` (${opt.labelEn})`
                                    : ''}
                                </span>
                                {isRec && (
                                  <span
                                    style={{
                                      fontSize: 9.5,
                                      padding: '0 4px',
                                      borderRadius: 3,
                                      background: 'rgba(16, 185, 129, 0.25)',
                                      color: '#6ee7b7',
                                      fontWeight: 700,
                                      flexShrink: 0,
                                    }}
                                  >
                                    추천
                                  </span>
                                )}
                              </div>
                              {oneLine && (
                                <div style={{ color: '#94a3b8', fontSize: 10.3, marginTop: 1 }}>
                                  {oneLine.length > 74 ? `${oneLine.slice(0, 74)}…` : oneLine}
                                </div>
                              )}
                              {opt.unlockedNodeNamesKo && opt.unlockedNodeNamesKo.length > 0 && (
                                <div style={{ color: '#93c5fd', fontSize: 10.1, marginTop: 2 }}>
                                  연계 노드: {opt.unlockedNodeNamesKo.join(' · ')}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Attribute (+5) Selection Guide */}
        <div className="poe-card" style={{ padding: 10 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#ebd08b', marginBottom: 6 }}>
            능력치 (+5) 노드 선택 배분 가이드
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 5, marginBottom: 6 }}>
            {(['STR', 'DEX', 'INT'] as AttributeChoice[]).map((attr) => {
              const st = ATTR_DISPLAY[attr];
              const totalVal = currentAttributeDistribution.totals[attr];
              return (
                <div
                  key={attr}
                  style={{
                    padding: '5px 6px',
                    borderRadius: 5,
                    background: st.badgeBg,
                    border: `1px solid ${st.badgeBorder}`,
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: 10.5, color: st.textColor }}>
                    {attr === 'STR' ? '힘' : attr === 'DEX' ? '민첩' : '지능'}
                  </div>
                  <strong style={{ fontSize: 13, color: '#f8fafc' }}>+{totalVal}</strong>
                  <div style={{ fontSize: 10, color: '#94a3b8' }}>({totalVal / 5}개)</div>
                </div>
              );
            })}
          </div>
          {build.attributePlan?.guideKo && (
            <p style={{ margin: '0 0 6px', fontSize: 11.5, color: '#cbd5e1', lineHeight: 1.45 }}>
              {build.attributePlan.guideKo}
            </p>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, maxHeight: 82, overflowY: 'auto' }}>
            {currentAttributeDistribution.items.map((it) => {
              const st = ATTR_DISPLAY[it.attr];
              return (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => focusNodes([it.id], 0.45)}
                  title={`#${it.order}번째 포인트 (권장 Lv.${it.recommendedLevel}) · 클릭하여 트리 위치로 이동`}
                  style={{
                    padding: '2px 6px',
                    borderRadius: 4,
                    border: `1px solid ${st.badgeBorder}`,
                    background: st.badgeBg,
                    color: st.textColor,
                    fontSize: 11,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  #{it.order} {st.short}
                </button>
              );
            })}
          </div>
        </div>

        {/* Key Milestone Notables up to current level */}
        <div className="poe-card" style={{ padding: 10 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#ebd08b', marginBottom: 6 }}>
            핵심 경유 주요 노드 ({currentBracketNotables.length}개 활성화)
          </div>
          <div style={{ display: 'grid', gap: 5, maxHeight: 220, overflowY: 'auto' }}>
            {currentBracketNotables.map((mn) => {
              const isNew = newInBracketSet.has(mn.id);
              return (
                <button
                  key={mn.id}
                  type="button"
                  onClick={() => focusNodes([mn.id], 0.5)}
                  style={{
                    textAlign: 'left',
                    padding: '6px 8px',
                    borderRadius: 5,
                    border: `1px solid ${isNew ? 'rgba(56, 189, 248, 0.55)' : 'rgba(154, 120, 65, 0.3)'}`,
                    background: isNew ? 'rgba(56, 189, 248, 0.1)' : 'rgba(15, 18, 28, 0.7)',
                    color: '#e2e8f0',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                    <strong style={{ color: mn.type === 'keystone' ? '#fbbf24' : isNew ? '#7dd3fc' : '#f1f5f9' }}>
                      {mn.type === 'keystone' ? '[핵심노드] ' : mn.type === 'jewel' ? '[주얼] ' : ''}
                      {mn.name}
                      {showEnglishSub && mn.nameEn && mn.nameEn !== mn.name ? ` (${mn.nameEn})` : ''}
                    </strong>
                    <span style={{ fontSize: 11, color: '#94a3b8' }}>#{mn.order}P (Lv.{mn.recommendedLevel})</span>
                  </div>
                  {mn.koSummaries.length > 0 && (
                    <div style={{ fontSize: 11, color: '#93c5fd', marginTop: 2 }}>
                      {mn.koSummaries.join(' · ')}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Aggregated Passive Stats */}
        <div className="poe-card" style={{ padding: 10 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#34d399', marginBottom: 6 }}>
            누적 패시브 합산 스탯 (실시간 계산)
          </div>
          <div style={{ display: 'grid', gap: 4, fontSize: 11.5, color: '#cbd5e1', maxHeight: 200, overflowY: 'auto' }}>
            {statSummary.aggregated.slice(0, 24).map((item, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(51,65,85,0.35)', paddingBottom: 2 }}>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
    <InGameBuildExportPanel
      tree={tree}
      build={build}
      brackets={brackets}
      activeBracket={activeBracket}
      characterLevel={characterLevel}
      activeMainOrder={activeMainOrder}
      activeAscOrder={activeAscOrder}
      customAttrChoices={customAttrChoices}
      isSandboxCustomized={Boolean(
        sandboxMode && (customMainIds || customAscIds || Object.keys(customAttrChoices).length > 0)
      )}
      compact={compactLayout}
    />
    </div>
  );
};
