// Deterministic, connectivity-guaranteed passive skill tree router on GGG data.json

import { cleanStatLine, summarizeStatKo } from './localizationKo.mjs';

function isMainAllocatable(node, startNodeId) {
  if (!node || !node.id) return false;
  if (node.skill === undefined && node.id === 'root') return false;
  if (node.ascendancyId || node.isAscendancyStart) return false;
  if (node.isMastery) return false;
  if (node.isMultipleChoiceOption) return false;
  if (node.classStartIndex && String(node.skill) !== String(startNodeId)) return false;
  if (node.x === undefined || node.y === undefined) return false;
  return true;
}

export function buildMainAdjacency(rawNodes, startNodeId) {
  const adj = new Map();
  const valid = new Set();

  for (const [id, node] of Object.entries(rawNodes)) {
    if (id === 'root') continue;
    if (isMainAllocatable(node, startNodeId) || id === String(startNodeId)) {
      valid.add(id);
      adj.set(id, new Set());
    }
  }

  for (const id of valid) {
    const node = rawNodes[id];
    if (node.hideConnection) continue;
    for (const target of node.out || []) {
      const tId = String(target);
      if (!valid.has(tId)) continue;
      if (rawNodes[tId]?.hideConnection) continue;
      adj.get(id).add(tId);
      adj.get(tId).add(id);
    }
    for (const c of node.connections || []) {
      const tId = String(c.to);
      if (!valid.has(tId)) continue;
      if (rawNodes[tId]?.hideConnection) continue;
      adj.get(id).add(tId);
      adj.get(tId).add(id);
    }
  }

  return adj;
}

export function isWarbandPlaceholderNode(node) {
  if (!node) return false;
  const lines = [...(node.statsEn || []), ...(node.stats || [])];
  return lines.some(
    (s) =>
      typeof s === 'string' &&
      (s.includes('Choose a Warband to reveal') ||
        s.includes('군벌을 선택하여 새로운 패시브 스킬 드러내기'))
  );
}

export function collectAscendancyVariantEffectIds(rawNodes, ascendancyId) {
  const ids = new Set();
  if (!ascendancyId) return ids;
  for (const node of Object.values(rawNodes)) {
    if (node.ascendancyId !== ascendancyId) continue;
    for (const v of node.variantEffects || []) {
      if (v && v.effect !== undefined && v.effect !== null) {
        ids.add(String(v.effect));
      }
    }
  }
  return ids;
}

export function extractNodeChoiceOptions(rawNodes, nodeId) {
  const node = rawNodes[String(nodeId)];
  if (!node) return [];

  if (Array.isArray(node.variantEffects) && node.variantEffects.length > 0) {
    return node.variantEffects.map((v, idx) => {
      const stats = (v.stats || []).map(cleanStatLine).filter(Boolean);
      const statsEn = (v.statsEn || v.stats || []).map(cleanStatLine).filter(Boolean);
      const grantedSkillKo = v.grantedSkill?.baseType
        ? cleanStatLine(v.grantedSkill.baseType)
        : undefined;
      const grantedSkillEn = (v.grantedSkillEn?.baseType || v.grantedSkill?.baseType)
        ? cleanStatLine(v.grantedSkillEn?.baseType || v.grantedSkill?.baseType)
        : undefined;

      const grantMatchKo = stats[0]?.match(/^(?:스킬|아이템에)\s*부여:\s*(.+)$/);
      const labelKo = grantedSkillKo || (grantMatchKo ? grantMatchKo[1].trim() : stats[0] || '');
      const grantMatchEn = statsEn[0]?.match(/^(?:Grants Skill|Grants to Item):\s*(.+)$/i);
      const labelEn =
        grantedSkillEn || (grantMatchEn ? grantMatchEn[1].trim() : statsEn[0] || labelKo);

      const rawDesc = v.grantedSkill?.secDescrText || '';
      const descriptionKo = rawDesc
        ? cleanStatLine(rawDesc).replace(/\s+/g, ' ').trim()
        : undefined;

      const effectId = v.effect !== undefined && v.effect !== null ? String(v.effect) : null;
      const unlockedEntries = [];
      if (effectId && node.ascendancyId) {
        for (const [candId, candNode] of Object.entries(rawNodes)) {
          if (candNode.ascendancyId !== node.ascendancyId) continue;
          const uNodes = candNode.unlockConstraint?.nodes;
          if (!Array.isArray(uNodes) || uNodes.length === 0) continue;
          if (uNodes.some((uid) => String(uid) === effectId)) {
            unlockedEntries.push({
              id: candId,
              name: candNode.name || candNode.nameEn || candId,
              x: candNode.x ?? 0,
            });
          }
        }
        unlockedEntries.sort((a, b) => a.x - b.x);
      }

      const opt = {
        key: effectId ?? String(idx),
        index: idx,
        labelKo,
        labelEn,
        stats,
      };
      if (grantedSkillKo) opt.grantedSkillKo = grantedSkillKo;
      if (grantedSkillEn) opt.grantedSkillEn = grantedSkillEn;
      if (descriptionKo) opt.descriptionKo = descriptionKo;
      if (unlockedEntries.length > 0) {
        opt.unlockedNodeIds = unlockedEntries.map((e) => e.id);
        opt.unlockedNodeNamesKo = unlockedEntries.map((e) => e.name);
      }
      return opt;
    });
  }

  if (node.isMultipleChoice) {
    const opts = Object.entries(rawNodes)
      .filter(([, o]) => String(o.multipleChoiceParent) === String(nodeId))
      .sort(([idA], [idB]) => Number(idA) - Number(idB));

    return opts.map(([optId, optNode], idx) => ({
      key: String(optId),
      index: idx,
      labelKo: optNode.name || optNode.nameEn || optId,
      labelEn: optNode.nameEn || optNode.name || optId,
      stats: (optNode.stats || []).map(cleanStatLine).filter(Boolean),
    }));
  }

  return [];
}

// Sacred Unity is free and hidden until all three spirit skills are allocated.
// The tree export still gives it a direct edge from the starting node.
export function isSacredUnity(node) {
  return (node?.gggId ?? node?.id) === 'AscendancyHuntress2Notable9';
}

export function buildAscendancyAdjacency(rawNodes, ascendancyId, selectedEffectIds = new Set()) {
  const adj = new Map();
  const valid = new Set();
  const allVariantEffectIds = collectAscendancyVariantEffectIds(rawNodes, ascendancyId);

  for (const [id, node] of Object.entries(rawNodes)) {
    if (node.ascendancyId !== ascendancyId) continue;
    if (node.isMastery || node.isMultipleChoiceOption) continue;
    if (isWarbandPlaceholderNode(node) || isSacredUnity(node)) continue;
    if (node.hideConnection) continue;

    const uNodes = node.unlockConstraint?.nodes;
    if (Array.isArray(uNodes) && uNodes.length > 0 && selectedEffectIds.size > 0) {
      const allAreVariantEffects = uNodes.every((uid) => allVariantEffectIds.has(String(uid)));
      if (allAreVariantEffects && !uNodes.some((uid) => selectedEffectIds.has(String(uid)))) {
        continue;
      }
    }

    valid.add(id);
    adj.set(id, new Set());
  }

  for (const id of valid) {
    const node = rawNodes[id];
    for (const target of node.out || []) {
      const tId = String(target);
      if (valid.has(tId)) {
        adj.get(id).add(tId);
        adj.get(tId).add(id);
      }
    }
    for (const c of node.connections || []) {
      const tId = String(c.to);
      if (valid.has(tId)) {
        adj.get(id).add(tId);
        adj.get(tId).add(id);
      }
    }
  }

  return adj;
}

function angleDiff(a, b) {
  let d = a - b;
  while (d <= -Math.PI) d += 2 * Math.PI;
  while (d > Math.PI) d -= 2 * Math.PI;
  return Math.abs(d);
}

function scoreNode(node, scoring, startAngle) {
  if (!node) return 0;
  const enText = `${node.nameEn || node.name || ''} ${(node.statsEn || node.stats || []).map(cleanStatLine).join(' ')}`.toLowerCase();
  const koText = `${node.name || ''} ${(node.stats || []).map(cleanStatLine).join(' ')}`.toLowerCase();
  const text = `${enText} ${koText}`;

  // Check avoid list first
  for (const avoid of scoring.avoidKeywords || []) {
    if (enText.includes(avoid.toLowerCase())) {
      return -100;
    }
  }

  if (node.isKeystone) {
    const enName = (node.nameEn || node.name || '').toLowerCase();
    const koName = (node.name || '').toLowerCase();
    if ((scoring.keystoneTargets || []).some((k) => enName === k.toLowerCase() || koName === k.toLowerCase())) {
      return 38;
    }
    return -100; // Never randomly path into unrequested Keystones!
  }

  let score = 0;
  for (const kw of scoring.keywords || []) {
    if (text.includes(kw.term.toLowerCase())) {
      score += kw.weight;
    }
  }

  if (node.isJewelSocket && score >= 0) {
    score = Math.max(score, 10);
  }

  if (node.isNotable && score > 0) {
    // Prefer nodes in the class's natural sector/adjacent sectors for realistic PoB-like trees
    const nAngle = Math.atan2(node.y, node.x);
    const aDiff = angleDiff(nAngle, startAngle);
    const sectorFactor = aDiff <= 1.25 ? 1.25 : aDiff <= 2.0 ? 0.9 : 0.45;
    return score * sectorFactor + 2;
  }

  return score;
}

export function applyClassOverridesToRawNodes(mergedRawTree, classId, ascendancyId) {
  const rawNodes = mergedRawTree?.nodes || {};
  const rawOverrides = mergedRawTree?.skillOverrides || {};
  const classes = Array.isArray(mergedRawTree?.classes) ? mergedRawTree.classes : [];
  const cls = classes.find(
    (c) => String(c.name || '').toLowerCase() === String(classId || '').toLowerCase()
  );

  const pairEntries = [];
  if (cls?.overridePairs && !Array.isArray(cls.overridePairs) && typeof cls.overridePairs === 'object') {
    pairEntries.push(...Object.entries(cls.overridePairs));
  }
  if (ascendancyId && Array.isArray(cls?.ascendancies)) {
    const asc = cls.ascendancies.find((a) => a.id === ascendancyId);
    if (asc?.overridePairs && !Array.isArray(asc.overridePairs) && typeof asc.overridePairs === 'object') {
      pairEntries.push(...Object.entries(asc.overridePairs));
    }
  }

  if (pairEntries.length === 0) return rawNodes;

  const out = { ...rawNodes };
  for (const [baseId, ovId] of pairEntries) {
    const baseNode = rawNodes[String(baseId)];
    const ov = rawOverrides[String(ovId)];
    if (!baseNode || !ov) continue;
    out[String(baseId)] = {
      ...baseNode,
      name: ov.name || baseNode.name,
      nameEn: ov.nameEn || baseNode.nameEn,
      stats: ov.stats?.length ? ov.stats : baseNode.stats,
      statsEn: ov.statsEn?.length ? ov.statsEn : baseNode.statsEn,
      isClassOverridden: true,
    };
  }
  return out;
}

function multiSourceBfs(adj, allocatedSet, maxDist = 14, nodeScores = null) {
  const dist = new Map();
  const parent = new Map();
  const bestPathScore = new Map();
  const queue = [];

  for (const id of allocatedSet) {
    dist.set(id, 0);
    parent.set(id, null);
    bestPathScore.set(id, 0);
    queue.push(id);
  }

  let head = 0;
  while (head < queue.length) {
    const u = queue[head++];
    const du = dist.get(u);
    if (du >= maxDist) continue;
    for (const v of adj.get(u) || []) {
      const nextDist = du + 1;
      const candScore = (bestPathScore.get(u) || 0) + (nodeScores ? nodeScores.get(v) || 0 : 0);
      if (!dist.has(v)) {
        dist.set(v, nextDist);
        parent.set(v, u);
        bestPathScore.set(v, candScore);
        queue.push(v);
      } else if (
        dist.get(v) === nextDist &&
        nodeScores &&
        candScore > (bestPathScore.get(v) ?? -Infinity)
      ) {
        bestPathScore.set(v, candScore);
        parent.set(v, u);
      }
    }
  }

  return { dist, parent };
}

function reconstructPath(parent, allocatedSet, targetId) {
  const path = [];
  let cur = targetId;
  while (cur && !allocatedSet.has(cur)) {
    path.push(cur);
    cur = parent.get(cur);
  }
  path.reverse();
  return path;
}

export function extractAscendancyGrantedSkills(rawNodes, ascNotables) {
  const skills = [];
  const seen = new Set();

  for (const an of ascNotables || []) {
    const rawNode = rawNodes[String(an.id)];
    if (!rawNode) continue;

    let gs = null;
    let gsEn = null;
    if (an.choiceGuide) {
      const variants = Array.isArray(rawNode.variantEffects) ? rawNode.variantEffects : [];
      const matched = variants.find(
        (v) => v && String(v.effect) === String(an.choiceGuide.recommendedKey)
      );
      if (matched?.grantedSkill) {
        gs = matched.grantedSkill;
        gsEn = matched.grantedSkillEn || matched.grantedSkill;
      }
    } else if (rawNode.grantedSkill) {
      gs = rawNode.grantedSkill;
      gsEn = rawNode.grantedSkillEn || rawNode.grantedSkill;
    }

    if (!gs || !gs.baseType) continue;
    const nameKo = cleanStatLine(gs.baseType);
    if (!nameKo || seen.has(nameKo)) continue;
    seen.add(nameKo);

    const nameEn = gsEn?.baseType ? cleanStatLine(gsEn.baseType) : nameKo;
    const props = Array.isArray(gs.properties) ? gs.properties : [];

    const firstPropName = props[0]?.name ? cleanStatLine(props[0].name) : '';
    const tagsKo = firstPropName
      ? firstPropName
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

    const cdProp = props.find((p) => p?.name === '재사용 대기시간');
    const cooldown = cdProp?.values?.[0]?.[0] || null;
    const costProp = props.find((p) => p?.name === '소모' || p?.name === '점유');
    const cost = costProp?.values?.[0]?.[0] || null;

    let usageMode = 'active';
    if (tagsKo.includes('유지형')) {
      usageMode = 'persistent';
    } else if (
      nameKo === '명예결속 칼날' ||
      nameKo === '선대의 혼백' ||
      (tagsKo.includes('발동') &&
        !cooldown &&
        !cost &&
        !tagsKo.includes('명령') &&
        !tagsKo.includes('토템') &&
        !tagsKo.includes('징표'))
    ) {
      usageMode = 'triggered';
    }

    let color = 'g';
    if (tagsKo.includes('화염') || (tagsKo.includes('근접') && tagsKo.includes('물리'))) {
      color = 'r';
    } else if (
      tagsKo.includes('주문') ||
      tagsKo.includes('번개') ||
      tagsKo.includes('냉기') ||
      tagsKo.includes('소환수') ||
      tagsKo.includes('저주')
    ) {
      color = 'b';
    }

    const descriptionKo = gs.secDescrText
      ? cleanStatLine(gs.secDescrText).replace(/\s+/g, ' ').trim()
      : undefined;

    const rawSubStats = gs.gemTabs?.[0]?.pages?.[0]?.stats;
    const subStatsKo = Array.isArray(rawSubStats)
      ? rawSubStats
          .map((s) => cleanStatLine(s).replace(/투척 무기록/g, '투척 무기로').trim())
          .filter(Boolean)
      : undefined;

    const entry = {
      nodeId: String(an.id),
      nodeNameKo: an.name,
      nodeNameEn: an.nameEn,
      trialTier: an.trialTier,
      order: an.order,
      nameKo,
      nameEn,
      color,
      usageMode,
      tagsKo,
      cooldown,
      cost,
    };
    if (descriptionKo) entry.descriptionKo = descriptionKo;
    if (subStatsKo && subStatsKo.length > 0) entry.subStatsKo = subStatsKo;
    skills.push(entry);
  }

  return skills;
}

function mainMilestones(rawNodes, orderedMainNodes) {
  const milestoneNotables = [];
  orderedMainNodes.forEach((id, idx) => {
    const n = rawNodes[id];
    if (n && (n.isNotable || n.isKeystone || n.isJewelSocket)) {
      const cleanedStats = (n.stats || []).map(cleanStatLine);
      const koSummaries = cleanedStats.map(summarizeStatKo).filter(Boolean);
      milestoneNotables.push({
        id,
        order: idx + 1,
        recommendedLevel: Math.min(95, Math.max(2, Math.round(1 + (idx + 1) / 1.22))),
        name: n.name || n.nameEn || id,
        nameEn: n.nameEn || n.name || id,
        type: n.isKeystone ? 'keystone' : n.isJewelSocket ? 'jewel' : 'notable',
        stats: cleanedStats,
        koSummaries,
      });
    }
  });

  return milestoneNotables;
}

// Keep the starter path, then connect each priority notable before resuming the
// original connected order. Resolve by name so a patch can renumber the nodes.
function prioritizeNotables(nodes, adj, start, order, priorities) {
  if (!priorities?.length || order.length < 10) return order;
  const allocated = new Set([start, ...order.slice(0,10)]);
  const safe = new Map([...adj].filter(([id]) => !nodes[id].isKeystone));
  for (const name of priorities) {
    const target = [...safe.keys()].find(id => nodes[id].nameEn === name && nodes[id].isNotable);
    if (!target || allocated.has(target)) continue;
    const {parent} = multiSourceBfs(safe, allocated, 16);
    if (!parent.has(target)) continue;
    for (const id of reconstructPath(parent, allocated, target)) allocated.add(id);
  }
  for (const id of order) {
    if (nodes[id].nameEn !== 'Trusted Kinship') allocated.add(id);
  }
  const result = [...allocated].slice(1, order.length + 1);
  return result.length === order.length && verifyConnected(adj,start,result) ? result : order;
}

export function prioritizeCachedNotables(tree, path, def) {
  const effective = applyClassOverridesToRawNodes(tree,def.classId,def.ascendancyId);
  const nodes = Object.fromEntries(Object.entries(effective).map(([id,n])=>[id,{...n,out:[]}]));
  for (const [a,b] of tree.edges) if (nodes[a] && nodes[b]) nodes[a].out.push(b);
  const adj = buildMainAdjacency(nodes,path.startNodeId);
  const orderedMainNodes = prioritizeNotables(nodes,adj,path.startNodeId,path.orderedMainNodes,def.priorityNotables);
  return {...path,orderedMainNodes,milestoneNotables:mainMilestones(nodes,orderedMainNodes)};
}

export function routeBuildTree(rawNodes, buildDef) {
  const startNodeId = String(buildDef.startNodeId);
  const startNode = rawNodes[startNodeId];
  if (!startNode) {
    throw new Error(`Missing startNodeId ${startNodeId} for ${buildDef.classId}`);
  }

  const startAngle = Math.atan2(startNode.y || 0, startNode.x || 1);
  const mainAdj = buildMainAdjacency(rawNodes, startNodeId);

  const mainBudget = 115;
  const allocated = new Set([startNodeId]);
  let orderedMainNodes = [];

  // Precompute global scores for all main nodes
  const nodeScores = new Map();
  for (const id of mainAdj.keys()) {
    nodeScores.set(id, scoreNode(rawNodes[id], buildDef.passiveScoring, startAngle));
  }

  let safety = 0;
  while (orderedMainNodes.length < mainBudget && safety < 200) {
    safety++;
    const remaining = mainBudget - orderedMainNodes.length;
    const { dist, parent } = multiSourceBfs(mainAdj, allocated, Math.min(13, remaining), nodeScores);

    let bestId = null;
    let bestEfficiency = 0;

    for (const [id, d] of dist.entries()) {
      if (d === 0 || d > remaining) continue;
      if (allocated.has(id)) continue;
      const n = rawNodes[id];
      if (!n) continue;
      if (!(n.isNotable || n.isKeystone || n.isJewelSocket)) continue;

      const s = nodeScores.get(id) || 0;
      if (s <= 0) continue;

      const eff = s / Math.pow(d, 1.18);
      if (eff > bestEfficiency) {
        bestEfficiency = eff;
        bestId = id;
      }
    }

    if (!bestId) {
      // Fallback: pick highest-scoring adjacent unallocated node
      let fallbackBest = null;
      let fallbackScore = -999;
      for (const [id, d] of dist.entries()) {
        if (d !== 1 || allocated.has(id)) continue;
        const n = rawNodes[id];
        if (n?.isKeystone && (nodeScores.get(id) || 0) < 0) continue;
        const s = (nodeScores.get(id) || 0) + 1;
        if (s > fallbackScore) {
          fallbackScore = s;
          fallbackBest = id;
        }
      }
      if (!fallbackBest) break;
      allocated.add(fallbackBest);
      orderedMainNodes.push(fallbackBest);
      continue;
    }

    const segment = reconstructPath(parent, allocated, bestId);
    if (segment.length === 0) break;
    for (const stepId of segment) {
      if (!allocated.has(stepId) && orderedMainNodes.length < mainBudget) {
        allocated.add(stepId);
        orderedMainNodes.push(stepId);
      }
    }
  }

  orderedMainNodes = prioritizeNotables(rawNodes,mainAdj,startNodeId,orderedMainNodes,buildDef.priorityNotables);
  // Route Ascendancy (up to 8 points)
  const ascId = buildDef.ascendancyId;
  const ascStartId = String(buildDef.ascStartId);
  const selectedEffectIds = new Set(
    Object.values(buildDef.ascendancyChoices || {})
      .map((c) => (c?.choiceKey !== undefined && c?.choiceKey !== null ? String(c.choiceKey) : null))
      .filter(Boolean)
  );
  const ascAdj = buildAscendancyAdjacency(rawNodes, ascId, selectedEffectIds);
  const preferredNodes = (buildDef.ascendancyPreferredNodes || []).map(String);
  const ascAllocated = new Set();
  if (ascAdj.has(ascStartId)) ascAllocated.add(ascStartId);
  const orderedAscNodes = [];
  const ascBudget = 8;

  let ascSafety = 0;
  while (orderedAscNodes.length < ascBudget && ascAllocated.size > 0 && ascSafety < 30) {
    ascSafety++;
    const remaining = ascBudget - orderedAscNodes.length;
    const { dist, parent } = multiSourceBfs(ascAdj, ascAllocated, Math.min(6, remaining));

    let bestId = null;
    let bestScore = -999;

    for (const [id, d] of dist.entries()) {
      if (d === 0 || d > remaining || ascAllocated.has(id)) continue;
      const n = rawNodes[id];
      if (!n) continue;
      let s = n.isNotable ? 20 : 2;
      const preferredIndex = preferredNodes.indexOf(String(id));
      if (preferredIndex !== -1) {
        s += 60 - preferredIndex * 4;
      }
      const text = `${n.name || ''} ${(n.stats || []).join(' ')}`.toLowerCase();
      for (const kw of buildDef.ascendancyKeywords || []) {
        if (text.includes(kw.toLowerCase())) s += 8;
      }
      const eff = s / d;
      if (eff > bestScore) {
        bestScore = eff;
        bestId = id;
      }
    }

    if (!bestId) break;
    const seg = reconstructPath(parent, ascAllocated, bestId);
    for (const stepId of seg) {
      if (!ascAllocated.has(stepId) && orderedAscNodes.length < ascBudget) {
        ascAllocated.add(stepId);
        orderedAscNodes.push(stepId);
      }
    }
  }

  // Extract notable milestones for UI breakdown (using official Korean names & stats)
  const milestoneNotables = mainMilestones(rawNodes,orderedMainNodes);
  const ascNotables = [];
  const ascNodeChoices = {};
  orderedAscNodes.forEach((id, idx) => {
    const n = rawNodes[id];
    if (n && n.isNotable) {
      const entry = {
        id,
        order: idx + 1,
        trialTier: Math.ceil((idx + 1) / 2),
        name: n.name || n.nameEn || id,
        nameEn: n.nameEn || n.name || id,
        stats: (n.stats || []).map(cleanStatLine),
      };

      const options = extractNodeChoiceOptions(rawNodes, id);
      if (options.length > 0) {
        const cfg = buildDef.ascendancyChoices?.[id];
        let picked = cfg?.choiceKey != null
          ? options.find((o) => String(o.key) === String(cfg.choiceKey))
          : null;

        if (!picked) {
          let bestOptScore = -1;
          for (const opt of options) {
            const hay = `${opt.labelKo} ${opt.labelEn || ''} ${opt.descriptionKo || ''} ${(opt.stats || []).join(' ')} ${(opt.unlockedNodeNamesKo || []).join(' ')}`.toLowerCase();
            let score = 0;
            for (const kw of buildDef.ascendancyKeywords || []) {
              if (hay.includes(kw.toLowerCase())) score += 1;
            }
            if (score > bestOptScore) {
              bestOptScore = score;
              picked = opt;
            }
          }
        }
        picked = picked || options[0];

        const choiceGuide = {
          nodeId: id,
          recommendedKey: picked.key,
          recommendedIndex: picked.index,
          recommendedLabelKo: picked.labelKo,
          recommendedLabelEn: picked.labelEn,
          reasonKo:
            cfg?.reasonKo || `${buildDef.buildTitleKo} 시너지에 가장 적합한 내부 선택입니다.`,
          options,
        };
        entry.choiceGuide = choiceGuide;
        ascNodeChoices[id] = choiceGuide;
      }

      ascNotables.push(entry);
    }
  });

  // Assign explicit STR / DEX / INT choices to all "+5 Attribute" travel nodes along the path
  const weights = buildDef.attributePlan?.weights || { STR: 34, DEX: 33, INT: 33 };
  const totalWeight = Math.max(1, (weights.STR || 0) + (weights.DEX || 0) + (weights.INT || 0));
  const counts = { STR: 0, DEX: 0, INT: 0 };
  const attributeChoices = {};
  const attributeNodes = [];
  let attrStep = 0;

  orderedMainNodes.forEach((id, idx) => {
    const n = rawNodes[id];
    if (n && n.isGenericAttribute) {
      attrStep++;
      let chosen = 'DEX';
      let bestDeficit = -Infinity;
      for (const attr of ['STR', 'DEX', 'INT']) {
        const w = weights[attr] || 0;
        if (w <= 0) continue;
        const target = attrStep * (w / totalWeight);
        const deficit = target - counts[attr];
        if (deficit > bestDeficit || (deficit === bestDeficit && w > (weights[chosen] || 0))) {
          bestDeficit = deficit;
          chosen = attr;
        }
      }
      counts[chosen]++;
      attributeChoices[id] = chosen;
      attributeNodes.push({
        id,
        order: idx + 1,
        recommendedLevel: Math.min(95, Math.max(2, Math.round(1 + (idx + 1) / 1.22))),
        attr: chosen,
      });
    }
  });

  // Connectivity verification
  const mainConnected = verifyConnected(mainAdj, startNodeId, orderedMainNodes);
  const ascConnected = verifyConnected(ascAdj, ascStartId, orderedAscNodes);
  const ascendancyGrantedSkills = extractAscendancyGrantedSkills(rawNodes, ascNotables);

  return {
    startNodeId,
    ascStartId,
    ascendancyId: ascId,
    orderedMainNodes,
    orderedAscNodes,
    milestoneNotables,
    ascNotables,
    ascNodeChoices,
    ascendancyGrantedSkills,
    attributeChoices,
    attributeNodes,
    validation: {
      mainPointCount: orderedMainNodes.length,
      ascPointCount: orderedAscNodes.length,
      mainConnected,
      ascConnected,
    },
  };
}

function verifyConnected(adj, rootId, orderedNodes) {
  if (!adj.has(rootId)) return false;
  const visited = new Set([rootId]);
  for (const id of orderedNodes) {
    const neighbors = adj.get(id);
    if (!neighbors) return false;
    let attached = false;
    for (const nb of neighbors) {
      if (visited.has(nb)) {
        attached = true;
        break;
      }
    }
    if (!attached) return false;
    visited.add(id);
  }
  return true;
}

export const BRACKET_PASSIVE_POINTS = {
  act1: 15,
  act2: 35,
  act3_4: 58,
  act5_6: 80,
  endgame: 115,
};

const BRACKET_ORDER = ['act1', 'act2', 'act3_4', 'act5_6', 'endgame'];

export function parseFixedNodeAttributes(node) {
  const res = { STR: 0, DEX: 0, INT: 0 };
  if (!node || node.isGenericAttribute) return res;
  const lines = node.statsEn?.length ? node.statsEn : node.stats || [];
  for (const raw of lines) {
    const s = String(raw || '').trim();
    let m;
    // English formats
    if ((m = s.match(/^\+(\d+)\s+to\s+Strength$/i))) res.STR += Number(m[1]);
    else if ((m = s.match(/^\+(\d+)\s+to\s+Dexterity$/i))) res.DEX += Number(m[1]);
    else if ((m = s.match(/^\+(\d+)\s+to\s+Intelligence$/i))) res.INT += Number(m[1]);
    else if ((m = s.match(/^\+(\d+)\s+to\s+all\s+Attributes$/i))) {
      const v = Number(m[1]);
      res.STR += v;
      res.DEX += v;
      res.INT += v;
    } else if ((m = s.match(/^\+(\d+)\s+to\s+Strength\s+and\s+Dexterity$/i))) {
      const v = Number(m[1]);
      res.STR += v;
      res.DEX += v;
    } else if ((m = s.match(/^\+(\d+)\s+to\s+Strength\s+and\s+Intelligence$/i))) {
      const v = Number(m[1]);
      res.STR += v;
      res.INT += v;
    } else if ((m = s.match(/^\+(\d+)\s+to\s+Dexterity\s+and\s+Intelligence$/i))) {
      const v = Number(m[1]);
      res.DEX += v;
      res.INT += v;
    }
    // Korean formats (cached passive-tree.json)
    else if ((m = s.match(/^힘\s*\+(\d+)$/))) res.STR += Number(m[1]);
    else if ((m = s.match(/^민첩\s*\+(\d+)$/))) res.DEX += Number(m[1]);
    else if ((m = s.match(/^지능\s*\+(\d+)$/))) res.INT += Number(m[1]);
    else if ((m = s.match(/^모든\s*능력치\s*\+(\d+)$/))) {
      const v = Number(m[1]);
      res.STR += v;
      res.DEX += v;
      res.INT += v;
    } else if ((m = s.match(/^힘\s*(?:및|과|\/)\s*민첩\s*\+(\d+)$/))) {
      const v = Number(m[1]);
      res.STR += v;
      res.DEX += v;
    } else if ((m = s.match(/^힘\s*(?:및|과|\/)\s*지능\s*\+(\d+)$/))) {
      const v = Number(m[1]);
      res.STR += v;
      res.INT += v;
    } else if ((m = s.match(/^민첩\s*(?:및|과|\/)\s*지능\s*\+(\d+)$/))) {
      const v = Number(m[1]);
      res.DEX += v;
      res.INT += v;
    }
  }
  return res;
}

export function computeStageSupportAttrReq(stage) {
  const stageNames = new Set((stage?.skillLinks || []).map((sl) => sl.active?.nameKo).filter(Boolean));
  const counts = { r: 0, g: 0, b: 0 };
  for (const sl of stage?.skillLinks || []) {
    if (sl.replacedBySkill && stageNames.has(sl.replacedBySkill)) continue;
    for (const sp of sl.supports || []) {
      const col = sp?.color || 'g';
      if (counts[col] !== undefined) counts[col]++;
    }
  }
  return {
    STR: counts.r * 5,
    DEX: counts.g * 5,
    INT: counts.b * 5,
  };
}

export function assignDemandAwareAttributes(rawNodes, treePath, buildDef, stages, baseAttrs) {
  const base = baseAttrs || { STR: 7, DEX: 7, INT: 7 };
  const ordered = treePath?.orderedMainNodes || [];
  const weights = buildDef?.attributePlan?.weights || { STR: 34, DEX: 33, INT: 33 };
  const totalW = Math.max(1, (weights.STR || 0) + (weights.DEX || 0) + (weights.INT || 0));

  const stageReqs = BRACKET_ORDER.map((id) => {
    const st = (stages || []).find((s) => s.bracketId === id);
    return {
      id,
      pts: BRACKET_PASSIVE_POINTS[id],
      req: st ? computeStageSupportAttrReq(st) : { STR: 0, DEX: 0, INT: 0 },
    };
  });

  const cur = { ...base };
  const assignedCounts = { STR: 0, DEX: 0, INT: 0 };
  const attributeChoices = {};
  const attributeNodes = [];
  const snapshots = {};
  let attrStep = 0;

  for (let i = 0; i < ordered.length; i++) {
    const id = String(ordered[i]);
    const node = rawNodes?.[id];
    const ptNum = i + 1;

    if (node) {
      if (node.isGenericAttribute) {
        attrStep++;
        let chosen = null;
        for (const sr of stageReqs) {
          if (sr.pts < ptNum) continue;
          const deficits = ['STR', 'DEX', 'INT']
            .map((a) => ({ a, gap: sr.req[a] - cur[a] }))
            .filter((x) => x.gap > 0)
            .sort((x, y) => y.gap - x.gap || (weights[y.a] || 0) - (weights[x.a] || 0));
          if (deficits.length > 0) {
            chosen = deficits[0].a;
            break;
          }
        }
        if (!chosen) {
          let bestDeficit = -Infinity;
          chosen = 'STR';
          for (const a of ['STR', 'DEX', 'INT']) {
            const w = weights[a] || 0;
            if (w <= 0) continue;
            const d = attrStep * (w / totalW) - assignedCounts[a];
            if (d > bestDeficit || (d === bestDeficit && w > (weights[chosen] || 0))) {
              bestDeficit = d;
              chosen = a;
            }
          }
        }
        assignedCounts[chosen]++;
        cur[chosen] += 5;
        attributeChoices[id] = chosen;
        attributeNodes.push({
          id,
          order: ptNum,
          recommendedLevel: Math.min(95, Math.max(2, Math.round(1 + ptNum / 1.22))),
          attr: chosen,
        });
      } else {
        const fx = parseFixedNodeAttributes(node);
        cur.STR += fx.STR;
        cur.DEX += fx.DEX;
        cur.INT += fx.INT;
      }
    }

    for (const sr of stageReqs) {
      if (ptNum === sr.pts) snapshots[sr.id] = { ...cur };
    }
  }

  for (const sr of stageReqs) {
    if (!snapshots[sr.id]) snapshots[sr.id] = { ...cur };
  }

  treePath.attributeChoices = attributeChoices;
  treePath.attributeNodes = attributeNodes;

  const summaryByBracket = {};
  for (const sr of stageReqs) {
    const avail = snapshots[sr.id];
    const ok =
      sr.req.STR <= avail.STR &&
      sr.req.DEX <= avail.DEX &&
      sr.req.INT <= avail.INT;
    summaryByBracket[sr.id] = {
      available: avail,
      required: sr.req,
      ok,
      passivePoints: sr.pts,
    };
  }
  return summaryByBracket;
}

export function isAscendancyPathConnected(treeData, treePath) {
  const ascStartId = String(treePath?.ascStartId || '');
  const ordered = (treePath?.orderedAscNodes || []).map(String);
  if (!ascStartId || !treeData?.nodes?.[ascStartId]) return false;

  const adj = new Map();
  for (const [u, v] of treeData?.edges || []) {
    const su = String(u);
    const sv = String(v);
    if (!adj.has(su)) adj.set(su, new Set());
    if (!adj.has(sv)) adj.set(sv, new Set());
    adj.get(su).add(sv);
    adj.get(sv).add(su);
  }

  const visited = new Set([ascStartId]);
  for (const id of ordered) {
    const node = treeData.nodes[id];
    if (!node || node.hideConnection || isSacredUnity(node)) return false;
    const nbs = adj.get(id);
    if (!nbs) return false;
    let attached = false;
    for (const nb of nbs) {
      if (visited.has(nb)) {
        attached = true;
        break;
      }
    }
    if (!attached) return false;
    visited.add(id);
  }
  return true;
}

export function rerouteAscendancyFromCache(treeData, buildDef, gemsData) {
  const rawNodes = treeData?.nodes || {};
  const ascId = buildDef.ascendancyId;
  const ascStartId = String(buildDef.ascStartId);
  const valid = new Set();
  const adj = new Map();

  for (const [id, node] of Object.entries(rawNodes)) {
    if (node.ascendancyId !== ascId) continue;
    if (node.isMastery || node.isMultipleChoiceOption) continue;
    if (isWarbandPlaceholderNode(node) || isSacredUnity(node)) continue;
    if (node.hideConnection) continue;
    valid.add(id);
    adj.set(id, new Set());
  }

  for (const [u, v] of treeData?.edges || []) {
    const su = String(u);
    const sv = String(v);
    if (valid.has(su) && valid.has(sv)) {
      adj.get(su).add(sv);
      adj.get(sv).add(su);
    }
  }

  const preferredNodes = (buildDef.ascendancyPreferredNodes || []).map(String);
  const ascAllocated = new Set();
  if (adj.has(ascStartId)) ascAllocated.add(ascStartId);
  const orderedAscNodes = [];
  const ascBudget = 8;

  if (preferredNodes.length > 0) {
    for (const pid of preferredNodes) {
      if (orderedAscNodes.length >= ascBudget) break;
      if (!valid.has(pid) || ascAllocated.has(pid)) continue;
      const nbs = adj.get(pid) || new Set();
      if ([...nbs].some((nb) => ascAllocated.has(nb))) {
        ascAllocated.add(pid);
        orderedAscNodes.push(pid);
      }
    }
  }

  let safety = 0;
  while (orderedAscNodes.length < ascBudget && ascAllocated.size > 0 && safety < 30) {
    safety++;
    const remaining = ascBudget - orderedAscNodes.length;
    const { dist, parent } = multiSourceBfs(adj, ascAllocated, Math.min(6, remaining));
    let bestId = null;
    let bestScore = -999;

    for (const [id, d] of dist.entries()) {
      if (d === 0 || d > remaining || ascAllocated.has(id)) continue;
      const n = rawNodes[id];
      if (!n) continue;
      let s = n.isNotable ? 20 : 2;
      const pIdx = preferredNodes.indexOf(String(id));
      if (pIdx !== -1) s += 60 - pIdx * 4;
      const text = `${n.name || ''} ${(n.stats || []).join(' ')}`.toLowerCase();
      for (const kw of buildDef.ascendancyKeywords || []) {
        if (text.includes(kw.toLowerCase())) s += 8;
      }
      const eff = s / d;
      if (eff > bestScore) {
        bestScore = eff;
        bestId = id;
      }
    }
    if (!bestId) break;
    const seg = reconstructPath(parent, ascAllocated, bestId);
    for (const stepId of seg) {
      if (!ascAllocated.has(stepId) && orderedAscNodes.length < ascBudget) {
        ascAllocated.add(stepId);
        orderedAscNodes.push(stepId);
      }
    }
  }

  const ascNotables = [];
  const ascendancyGrantedSkills = [];
  const seenSkills = new Set();
  const gemByNameKo = new Map((gemsData?.list || []).map((g) => [g.nameKo, g]));

  orderedAscNodes.forEach((id, idx) => {
    const n = rawNodes[id];
    if (!n || !n.isNotable) return;
    const stats = (n.stats || []).map(cleanStatLine);
    const trialTier = Math.ceil((idx + 1) / 2);
    const order = idx + 1;
    ascNotables.push({
      id,
      order,
      trialTier,
      name: n.name || n.nameEn || id,
      nameEn: n.nameEn || n.name || id,
      stats,
    });

    for (const line of stats) {
      const m = line.match(/^스킬\s*부여:\s*(.+)$/);
      if (!m) continue;
      const skNameKo = m[1].trim();
      if (!skNameKo || seenSkills.has(skNameKo)) continue;
      seenSkills.add(skNameKo);
      const gm = gemByNameKo.get(skNameKo);
      const tagsKo = gm?.tagsKo || [];
      const usageMode = tagsKo.includes('유지형') ? 'persistent' : 'active';
      let color = 'g';
      if (tagsKo.includes('화염') || (tagsKo.includes('근접') && tagsKo.includes('물리'))) {
        color = 'r';
      } else if (
        tagsKo.includes('주문') ||
        tagsKo.includes('번개') ||
        tagsKo.includes('냉기') ||
        tagsKo.includes('소환수') ||
        tagsKo.includes('저주')
      ) {
        color = 'b';
      }
      ascendancyGrantedSkills.push({
        nodeId: id,
        nodeNameKo: n.name || id,
        nodeNameEn: n.nameEn || n.name || id,
        trialTier,
        order,
        nameKo: skNameKo,
        nameEn: gm?.nameEn || skNameKo,
        color,
        usageMode,
        tagsKo,
        cooldown: null,
        cost: null,
      });
    }
  });

  return {
    orderedAscNodes,
    ascNotables,
    ascendancyGrantedSkills,
    ascPointCount: orderedAscNodes.length,
    ascConnected: verifyConnected(adj, ascStartId, orderedAscNodes),
  };
}
