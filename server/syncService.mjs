// Live PoE 2 1.0 Data Sync & Normalization Service (with Official Korean Client Localization)
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  cleanStatLine,
  normLookupKey,
  summarizeStatKo,
  translateGemName,
  translateSupportTextKo,
  translateTagsKo,
} from './localizationKo.mjs';
import {
  applyClassOverridesToRawNodes,
  assignDemandAwareAttributes,
  collectAscendancyVariantEffectIds,
  extractNodeChoiceOptions,
  isAscendancyPathConnected,
  isWarbandPlaceholderNode,
  prioritizeCachedNotables,
  rerouteAscendancyFromCache,
  routeBuildTree,
} from './treePathRouter.mjs';
import { BUILD_DEFINITIONS, LEVEL_BRACKETS } from './buildDefinitions.mjs';
import { skillProfiles } from './recommendations.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const CACHE_DIR = path.resolve(__dirname, '../data/cache');

const USER_AGENT = 'poe2master-local-dashboard/1.0';

const UPSTREAM = {
  treeRaw: 'https://raw.githubusercontent.com/grindinggear/poe2-skilltree-export/main/data.json',
  treeKrRaw: 'https://poe2db.tw/data/passive-skill-tree/',
  treeCommitApi: 'https://api.github.com/repos/grindinggear/poe2-skilltree-export/commits/main',
  repoeVersionRaw: 'https://raw.githubusercontent.com/repoe-fork/poe2/master/version.txt',
  repoeGemsRaw: 'https://raw.githubusercontent.com/repoe-fork/poe2/master/data/skill_gems.json',
  repoeSkillsRaw: 'https://raw.githubusercontent.com/repoe-fork/poe2/master/data/skills.json',
  repoeUniquesRaw: 'https://raw.githubusercontent.com/repoe-fork/poe2/master/data/uniques.json',
  repoeCommitApi: 'https://api.github.com/repos/repoe-fork/poe2/commits/master',
  pobCommitApi: 'https://api.github.com/repos/PathOfBuildingCommunity/PathOfBuilding-PoE2/commits/dev',
  pobUniqueBase: 'https://raw.githubusercontent.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/dev/src/Data/Uniques/',
  poe2dbSkillGemsKr: 'https://poe2db.tw/kr/Skill_Gems',
  poe2dbSupportGemsKr: 'https://poe2db.tw/kr/Support_Gems',
  poe2dbSpiritGemsKr: 'https://poe2db.tw/kr/Spirit_Gems',
  poe2dbUniquesKr: 'https://poe2db.tw/kr/Unique_item',
};

const POB_UNIQUE_FILES = [
  'amulet.lua',
  'belt.lua',
  'body.lua',
  'boots.lua',
  'bow.lua',
  'crossbow.lua',
  'dagger.lua',
  'flask.lua',
  'focus.lua',
  'gloves.lua',
  'helmet.lua',
  'jewel.lua',
  'mace.lua',
  'quiver.lua',
  'ring.lua',
  'sceptre.lua',
  'shield.lua',
  'spear.lua',
  'staff.lua',
  'sword.lua',
  'talisman.lua',
  'wand.lua',
];

export const REFERENCE_SITES = [
  { name: 'PoE2DB 한국어 (인게임 한글 DB)', url: 'https://poe2db.tw/kr/', category: '한국어 공식 클라이언트 데이터' },
  { name: 'PoE2DB 한국어 패시브 스킬 트리', url: 'https://poe2db.tw/kr/passive-skill-tree/', category: '한글 패시브 트리' },
  { name: 'Maxroll.gg PoE 2 빌드 가이드', url: 'https://maxroll.gg/poe2', category: '메타·레벨링' },
  { name: 'Mobalytics PoE 2 빌드 허브', url: 'https://mobalytics.gg/poe-2', category: '티어·플래너' },
  { name: 'GGG 공식 패시브 트리 Export', url: 'https://github.com/grindinggear/poe2-skilltree-export', category: '공식 트리 JSON' },
  { name: 'RePoE2 클라이언트 데이터', url: 'https://github.com/repoe-fork/poe2', category: '젬·고유아이템 JSON' },
  { name: 'Path of Building PoE 2', url: 'https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2', category: '수치·모드 계산' },
];

const KO_TO_EN_TAG = {
  공격: 'attack',
  주문: 'spell',
  투사체: 'projectile',
  '효과 범위': 'area',
  근접: 'melee',
  강타: 'slam',
  타격: 'strike',
  '집중 유지': 'channelling',
  연쇄: 'chaining',
  번개: 'lightning',
  화염: 'fire',
  냉기: 'cold',
  카오스: 'chaos',
  물리: 'physical',
  소환수: 'minion',
  토템: 'totem',
  덫: 'trap',
  저주: 'curse',
  함성: 'warcry',
  오라: 'aura',
  전령: 'herald',
  메타: 'meta',
  지속시간: 'duration',
  '위해 요소': 'hazard',
  변신: 'shapeshift',
  유지형: 'persistent',
  버프: 'buff',
  발동: 'trigger',
  보조: 'support',
  깃발: 'banner',
  징표: 'mark',
  청산: 'payoff',
  '기폭 장치': 'detonator',
  '단검 및 덫': 'dagger',
  검: 'sword',
  창: 'spear',
  활: 'bow',
  석궁: 'crossbow',
  육척봉: 'quarterstaff',
  철퇴: 'mace',
};

function formatKstDate(date = new Date()) {
  const kst = new Date(date.getTime() + 9 * 60 * 60 * 1000);
  const yyyy = kst.getUTCFullYear();
  const mm = String(kst.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(kst.getUTCDate()).padStart(2, '0');
  const hh = String(kst.getUTCHours()).padStart(2, '0');
  const mi = String(kst.getUTCMinutes()).padStart(2, '0');
  const ss = String(kst.getUTCSeconds()).padStart(2, '0');
  return {
    dateStr: `${yyyy}-${mm}-${dd}`,
    dateTimeStr: `${yyyy}-${mm}-${dd} ${hh}:${mi}:${ss} KST`,
  };
}

async function fetchJson(url, timeoutMs = 25000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchText(url, timeoutMs = 25000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': USER_AGENT },
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchCommitMeta(apiUrl, label) {
  try {
    const data = await fetchJson(apiUrl, 10000);
    return {
      label,
      sha: (data.sha || '').slice(0, 7),
      dateIso: data.commit?.committer?.date || data.commit?.author?.date || null,
      dateKst: data.commit?.committer?.date ? formatKstDate(new Date(data.commit.committer.date)).dateStr : null,
      message: (data.commit?.message || '').split('\n')[0].slice(0, 120),
    };
  } catch (err) {
    return { label, sha: 'unknown', dateIso: null, dateKst: null, message: `메타 조회 제한 (${err.message})` };
  }
}

const ACTIVE_TIER_TO_CHAR_LV = {
  0: 1,
  1: 1,
  2: 4,
  3: 6,
  4: 10,
  5: 14,
  6: 18,
  7: 22,
  8: 26,
  9: 31,
  10: 36,
  11: 41,
  12: 46,
  13: 52,
  14: 58,
  15: 62,
  16: 66,
  17: 70,
  18: 75,
  19: 80,
  20: 84,
};

const SUPPORT_TIER_TO_CHAR_LV = {
  0: 1,
  1: 1,
  2: 16,
  3: 33,
  4: 51,
  5: 68,
};

const WEAPON_TABS_KO = [
  '단검 및 덫',
  '철퇴',
  '활',
  '비술',
  '원소',
  '석궁',
  '육척봉',
  '창',
  '원시',
  '검',
];

const GRANT_SOURCE_MAP_KO = {
  '파편 덫': '덫 도구 장착 시 기본 부여 (스킬 젬 각인 불필요, 보조 젬만 연결)',
  '창 찌르기': '창(Spear) 장착 시 기본 부여 (스킬 젬 각인 불필요, 보조 젬만 연결)',
  '사나운 발톱': '곰 변신 부적(Talisman) 장착 시 기본 부여 (스킬 젬 각인 불필요, 보조 젬만 연결)',
  '단검 찌르기': '단검(Dagger) 장착 시 기본 부여 (스킬 젬 각인 불필요, 보조 젬만 연결)',
  '검 베기': '검(Sword) 장착 시 기본 부여 (스킬 젬 각인 불필요, 보조 젬만 연결)',
};

function computeReqCharLevel(gemType, tier) {
  const t = Number(tier) || 0;
  if (gemType === 'support') {
    return SUPPORT_TIER_TO_CHAR_LV[t] ?? Math.max(1, t * 16 - 15);
  }
  return ACTIVE_TIER_TO_CHAR_LV[t] ?? Math.max(1, t * 4);
}

export function parsePoe2dbGemsHtml(html, gemType) {
  const results = [];
  // Support gems are also listed as cards, without table rows.
  if (gemType==='support') {
    for (const [,color,slug,label] of html.matchAll(/<figcaption[^>]*>\s*<a[^>]*class="gem_(red|green|blue)"[^>]*href="\/kr\/([^"]+)"[^>]*>([^<]+)<\/a>/gi)) {
      let enName=slug.replaceAll('_',' ');
      try { enName=decodeURIComponent(enName); } catch { continue; }
      results.push({slug,enName,koName:label.trim(),gemType,color:color[0],tagsKo:[],tagsEn:[]});
    }
    if (results.length) return results;
  }
  const rows = html.split('<tr ');
  for (let i = 1; i < rows.length; i++) {
    const tr = rows[i];
    const anchors = [...tr.matchAll(/<a[^>]+class="([^"]*)"[^>]+href="\/kr\/([^"]+)"[^>]*>([^<]+)<\/a>/g)];
    if (anchors.length === 0) continue;
    const last = anchors[anchors.length - 1];
    const cls = last[1] || '';
    const slug = last[2] || '';
    const koName = (last[3] || '').trim();
    if (!koName || !slug) continue;
    if (koName.includes('[DNT') || slug.includes('[DNT') || koName === 'Coming Soon') continue;

    let enName = slug;
    try {
      enName = decodeURIComponent(slug).replace(/_/g, ' ');
    } catch {
      enName = slug.replace(/_/g, ' ');
    }

    const fltMatch = tr.match(/data-filters="([^"]+)"/);
    const flt = fltMatch ? fltMatch[1] : '';
    const fltTokens = flt.split(/\s+/);
    const isInherent = flt.includes('CharacterMeleeSkills') || flt.includes('PassiveSkills');
    const isUncraftableTab = fltTokens.includes('이름');
    const weaponTabKo = WEAPON_TABS_KO.find((tab) => ` ${flt} `.includes(` ${tab} `)) || null;

    const color = cls.includes('gem_red') ? 'r' : cls.includes('gem_blue') ? 'b' : 'g';
    const lvlMatch = tr.match(/<\/a>\s*\((\d+)\)/);
    const craftingLevel = lvlMatch ? Number(lvlMatch[1]) : 1;
    const tagsKo = [...tr.matchAll(/<span class="KeywordPopups"[^>]*>([^<]+)<\/span>/g)].map((m) => m[1].trim());
    const tagsEn = tagsKo.map((t) => KO_TO_EN_TAG[t] || t);

    results.push({
      slug,
      enName,
      koName,
      gemType,
      color,
      craftingLevel,
      reqCharLevel: computeReqCharLevel(gemType, craftingLevel),
      isInherent,
      isUncraftableTab,
      grantSourceKo: GRANT_SOURCE_MAP_KO[koName] || null,
      weaponTabKo,
      tagsKo,
      tagsEn,
    });
  }
  return results;
}

export function parsePoe2dbUniquesHtml(html) {
  const results = [];
  const blocks = html.split('<div class="d-flex border-top rounded">');
  for (let i = 1; i < blocks.length; i++) {
    const blk = blocks[i];
    const hdr = blk.match(
      /<a class="UniqueItem"[^>]+href="\/kr\/([^"]+)"[^>]*>\s*<span class="uniqueName">([^<]+)<\/span>\s*<span class="uniqueTypeLine">([^<]+)<\/span>/
    );
    if (!hdr) continue;
    const slug = hdr[1];
    const nameKo = hdr[2].trim();
    const baseTypeKo = hdr[3].trim();
    const requirement = blk.match(/<div class="requirements">([\s\S]*?)<\/div>/)?.[1];
    const level = requirement?.replace(/<[^>]+>/g, '').match(/레벨\s*(\d+)/);
    let enName = slug;
    try {
      enName = decodeURIComponent(slug).replace(/_/g, ' ');
    } catch {
      enName = slug.replace(/_/g, ' ');
    }

    const classMatch = blk.match(/<\/a><\/div>\s*<div>([^<]+)<\/div>/);
    const itemClassKo = classMatch ? classMatch[1].trim() : '';

    const modsKo = [];
    for (const m of blk.matchAll(/<div class="(?:implicitMod|explicitMod)">([\s\S]*?)<\/div>/g)) {
      const txt = m[1]
        .replace(/<[^>]+>/g, '')
        .replace(/&mdash;|&#8212;/g, '—')
        .replace(/&nbsp;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (!txt || txt.includes('hidden') || txt.includes('(Hidden)') || txt.includes('[DNT]')) continue;
      modsKo.push(txt.replace('[3 Random Socket Modifiers]', '무작위 홈 속성 3개 부여'));
    }

    results.push({
      slug,
      requiredLevel: level ? Number(level[1]) : undefined,
      enName,
      nameKo,
      baseTypeKo,
      itemClassKo,
      modsKo,
    });
  }
  return results;
}

function mergeKoreanIntoRawTree(rawTree, treeKr) {
  const krNodes = treeKr?.nodes || {};
  const nodes = {};

  for (const [id, n] of Object.entries(rawTree.nodes || {})) {
    const kr = krNodes[id];
    const veList = Array.isArray(n.variantEffects) ? n.variantEffects : [];
    const krVariants = Array.isArray(kr?.variantEffects) ? kr.variantEffects : [];
    const krByEffect = new Map();
    for (const kv of krVariants) {
      if (kv && kv.effect !== undefined && kv.effect !== null) {
        krByEffect.set(kv.effect, kv);
      }
    }

    const merged = {
      ...n,
      nameEn: n.name || '',
      statsEn: n.stats || [],
      name: kr?.name || n.name || '',
      stats: kr?.stats?.length ? kr.stats : n.stats || [],
      grantedSkillEn: n.grantedSkill || null,
      grantedSkill: kr?.grantedSkill || n.grantedSkill || null,
    };

    if (veList.length > 0) {
      merged.variantEffects = veList.map((ve, idx) => {
        const vk = (ve.effect != null ? krByEffect.get(ve.effect) : null) || krVariants[idx];
        return {
          ...ve,
          statsEn: ve.stats || [],
          stats: vk?.stats?.length ? vk.stats : (ve.stats || []),
          grantedSkillEn: ve.grantedSkill || null,
          grantedSkill: vk?.grantedSkill || ve.grantedSkill || null,
        };
      });
    } else if (krVariants.length > 0) {
      merged.variantEffects = krVariants.map((vk) => ({
        ...vk,
        statsEn: vk.stats || [],
        stats: vk.stats || [],
        grantedSkillEn: vk.grantedSkill || null,
        grantedSkill: vk.grantedSkill || null,
      }));
    }

    nodes[id] = merged;
  }

  const rawOverrides = rawTree.skillOverrides || {};
  const krOverrides = treeKr?.skillOverrides || {};
  const skillOverrides = {};
  for (const [ovId, ov] of Object.entries(rawOverrides)) {
    const krOv = krOverrides[ovId];
    skillOverrides[ovId] = {
      ...ov,
      nameEn: ov.name || '',
      statsEn: ov.stats || [],
      name: krOv?.name || ov.name || '',
      stats: krOv?.stats?.length ? krOv.stats : ov.stats || [],
    };
  }

  return {
    ...rawTree,
    classesKr: treeKr?.classes || [],
    nodes,
    skillOverrides,
  };
}

function normalizePassiveTree(mergedRawTree) {
  const rawNodes = mergedRawTree.nodes || {};
  const nodes = {};
  const validVisualIds = new Set();

  const variantEffectIdsByAsc = new Map();
  for (const n of Object.values(rawNodes)) {
    if (!n.ascendancyId || variantEffectIdsByAsc.has(n.ascendancyId)) continue;
    variantEffectIdsByAsc.set(
      n.ascendancyId,
      collectAscendancyVariantEffectIds(rawNodes, n.ascendancyId)
    );
  }

  for (const [id, n] of Object.entries(rawNodes)) {
    if (id === 'root') continue;
    if (n.isMultipleChoiceOption) continue;
    if (n.x === undefined || n.y === undefined) continue;

    const cleanedStats = (n.stats || []).map(cleanStatLine).filter(Boolean);
    const koSummaries = cleanedStats.map(summarizeStatKo).filter(Boolean);

    validVisualIds.add(id);
    const nodeObj = {
      id,
      gggId: typeof n.id === 'string' && n.id ? n.id : null,
      skill: n.skill,
      name: n.name || n.nameEn || '',
      nameEn: n.nameEn || n.name || '',
      ascendancyId: n.ascendancyId || null,
      isAscendancyStart: Boolean(n.isAscendancyStart),
      isNotable: Boolean(n.isNotable),
      isKeystone: Boolean(n.isKeystone),
      isJewelSocket: Boolean(n.isJewelSocket),
      isMastery: Boolean(n.isMastery),
      isGenericAttribute: Boolean(n.isGenericAttribute),
      classStartIndex: n.classStartIndex || null,
      hideConnection: Boolean(n.hideConnection),
      x: Math.round(n.x * 100) / 100,
      y: Math.round(n.y * 100) / 100,
      stats: cleanedStats,
      koSummaries,
    };

    const choiceOptions = extractNodeChoiceOptions(rawNodes, id);
    if (choiceOptions.length > 0) {
      nodeObj.isChoiceNode = true;
      nodeObj.choiceOptions = choiceOptions;
    }

    if (isWarbandPlaceholderNode(n)) {
      nodeObj.isPlaceholder = true;
    }

    if (n.ascendancyId && Array.isArray(n.unlockConstraint?.nodes) && n.unlockConstraint.nodes.length > 0) {
      const ascEffectIds = variantEffectIdsByAsc.get(n.ascendancyId) || new Set();
      if (n.unlockConstraint.nodes.every((uid) => ascEffectIds.has(String(uid)))) {
        nodeObj.unlockEffectIds = n.unlockConstraint.nodes.map(String);
      }
    }

    nodes[id] = nodeObj;
  }

  const seenEdges = new Set();
  const edges = [];

  for (const [u, nodeU] of Object.entries(rawNodes)) {
    if (!validVisualIds.has(u)) continue;
    if (nodeU.hideConnection) continue;

    const connList = [];
    for (const c of nodeU.connections || []) {
      connList.push({
        to: String(c.to),
        orbit: c.orbit || 0,
        orbitX: c.orbitX ?? null,
        orbitY: c.orbitY ?? null,
      });
    }
    for (const outId of nodeU.out || []) {
      connList.push({ to: String(outId), orbit: 0, orbitX: null, orbitY: null });
    }

    for (const c of connList) {
      const v = c.to;
      if (!validVisualIds.has(v) || u === v) continue;
      const nodeV = rawNodes[v];
      if (!nodeV || nodeV.hideConnection) continue;
      if ((nodeU.classStartIndex && nodeV.ascendancyId) || (nodeV.classStartIndex && nodeU.ascendancyId)) continue;
      if ((nodeU.ascendancyId || null) !== (nodeV.ascendancyId || null)) continue;

      const key = u < v ? `${u}-${v}` : `${v}-${u}`;
      if (seenEdges.has(key)) continue;
      seenEdges.add(key);

      edges.push([
        u,
        v,
        c.orbit,
        c.orbitX !== null ? Math.round(c.orbitX * 100) / 100 : null,
        c.orbitY !== null ? Math.round(c.orbitY * 100) / 100 : null,
        nodeU.ascendancyId || null,
      ]);
    }
  }

  const skillOverrides = {};
  for (const [ovId, ov] of Object.entries(mergedRawTree.skillOverrides || {})) {
    const cleanedStats = (ov.stats || []).map(cleanStatLine).filter(Boolean);
    const koSummaries = cleanedStats.map(summarizeStatKo).filter(Boolean);
    skillOverrides[ovId] = {
      skill: ov.skill ?? Number(ovId),
      gggId: typeof ov.id === 'string' && ov.id ? ov.id : null,
      name: ov.name || ov.nameEn || '',
      nameEn: ov.nameEn || ov.name || '',
      stats: cleanedStats,
      koSummaries,
    };
  }

  return {
    bounds: {
      minX: mergedRawTree.min_x ?? -23000,
      minY: mergedRawTree.min_y ?? -19000,
      maxX: mergedRawTree.max_x ?? 22000,
      maxY: mergedRawTree.max_y ?? 20500,
    },
    classes: mergedRawTree.classes || [],
    nodes,
    edges,
    skillOverrides,
  };
}

export function gemCosts(gem, skills) {
  const costs = {};
  const active = gem.activeSkillTypes || [];
  if (active.length === 1) {
    const levels = skills[active[0].key]?.per_level;
    const perSecond = Object.values(levels || {}).some(l=>l.costs?.ManaPerMinute!=null);
    const mana = Array.from({length:20}, (_,i) => {
      const c=levels?.[i+1]?.costs;
      return perSecond ? (c?.ManaPerMinute==null ? null : c.ManaPerMinute/60) : c?.Mana ?? null;
    });
    if (perSecond) costs.manaPerSecond = true;
    if (mana.some(Number.isFinite)) costs.manaByTier = mana;
  }
  const key = gem.supportRules?.[0]?.key;
  const multiplier = skills[key]?.static?.cost_multiplier;
  if (Number.isFinite(multiplier)) costs.costMultiplier = multiplier;
  return costs;
}

export function normalizeGems(rawGems, poe2dbKrList, rawSkills = {}) {
  const byId = {};
  const byNormKey = {};
  const list = [];
  const removedNormKeys = new Set();

  // Prefer actual engravable skill gem rows over CharacterMeleeSkills/PassiveSkills rows
  const sortedKr = [...poe2dbKrList].sort((a, b) => Number(a.isInherent) - Number(b.isInherent));

  const krByNorm = {};
  for (const item of sortedKr) {
    const k = normLookupKey(item.enName);
    if (!krByNorm[k] || (krByNorm[k].isInherent && !item.isInherent)) {
      krByNorm[k] = item;
    }
  }

  for (const [id, g] of Object.entries(rawGems || {})) {
    if (id.includes('UniqueSkillGem')) continue;
    const base = g.base_item || {};
    if (base.release_state !== 'released' || !base.display_name) continue;
    const nameEn = base.display_name;
    if (nameEn === 'Coming Soon' || nameEn.includes('[DNT')) continue;

    const kr = krByNorm[normLookupKey(nameEn)];
    const gemType = g.gem_type || kr?.gemType || 'active';
    const rawCraftingLevel = Number(g.crafting_level) || 0;
    const craftingTypes = Array.isArray(g.crafting_types) ? g.crafting_types.filter(Boolean) : [];
    const isCraftable = rawCraftingLevel >= 1 && craftingTypes.length > 0;
    const isLineage = Boolean(g.is_lineage);
    const nameKo = kr?.koName || translateGemName(nameEn);
    const isInherent = Boolean(kr?.isInherent || GRANT_SOURCE_MAP_KO[nameKo]);

    // Non-engraveable exports can be resolved by exact ID only. Do not
    // suggest obsolete clones when matching names for a leveling guide.
    const exportOnly=!isCraftable && (gemType==='support' ? !isLineage : !isInherent);
    if (exportOnly) {
      removedNormKeys.add(normLookupKey(nameEn));
      removedNormKeys.add(normLookupKey(nameKo));
    }

    const tags = g.tags || [];
    const tagsKo = kr?.tagsKo?.length ? kr.tagsKo : translateTagsKo(tags);
    const supportTextEn = cleanStatLine(g.support_text || '');
    const supportText = translateSupportTextKo(supportTextEn, tagsKo);
    const craftingLevel = isCraftable ? rawCraftingLevel : isInherent ? 0 : (kr?.craftingLevel || 0);

    const activeSkillTypes = [];
    const supportRules = [];
    for (const grantKey of g.grants_skills || []) {
      const sk = rawSkills?.[grantKey];
      if (!sk) continue;
      if (sk.active_skill) {
        activeSkillTypes.push({
          key: grantKey,
          types: sk.active_skill.types || [],
          minionTypes: sk.active_skill.minion_types || [],
        });
      }
      if (sk.support_gem) {
        supportRules.push({
          key: grantKey,
          allowedTypes: sk.support_gem.allowed_types || [],
          excludedTypes: sk.support_gem.excluded_types || [],
          addedTypes: sk.support_gem.added_types || [],
          supportsGemsOnly: Boolean(sk.support_gem.supports_gems_only),
        });
      }
    }
    const isMeta = activeSkillTypes.some((a) => (a.types || []).includes('Meta'));

    const item = {
      id,
      nameEn,
      nameKo,
      gemType,
      color: gemType==='support' ? supportColor(g,kr) : g.color || kr?.color || 'g',
      craftingLevel,
      reqCharLevel: computeReqCharLevel(gemType, craftingLevel),
      isCraftable,
      isInherent,
      grantSourceKo: GRANT_SOURCE_MAP_KO[nameKo] || kr?.grantSourceKo || null,
      weaponTabKo: kr?.weaponTabKo || null,
      craftingTypes,
      tags,
      tagsKo,
      supportText,
      supportTextEn,
      isLineage,
      isMeta,
      activeSkillTypes,
      supportRules,
      ...gemCosts({activeSkillTypes,supportRules},rawSkills),
      requirementWeights: g.requirement_weights || { strength: 0, dexterity: 0, intelligence: 0 },
      recommendedSupports: g.recommended_supports || [],
    };
    byId[id] = item;
    // An equipped item can grant a skill unavailable in the engraving menu.
    if (exportOnly) continue;
    byNormKey[normLookupKey(nameEn)] = item;
    byNormKey[normLookupKey(item.nameKo)] = item;
    list.push(item);
  }

  // Add PoE2DB KR 1.0 launch gems not yet released in RePoE2 (skip uncraftable/removed support tabs)
  for (const kr of sortedKr) {
    const nk = normLookupKey(kr.enName);
    if (byNormKey[nk]) continue;
    if (kr.isUncraftableTab) continue;
    if (removedNormKeys.has(nk) && !kr.isInherent) continue;
    if (kr.gemType === 'support' && !kr.weaponTabKo) continue;
    const id = `poe2db:${kr.slug}`;
    const item = {
      id,
      nameEn: kr.enName,
      nameKo: kr.koName,
      gemType: kr.gemType,
      color: kr.color,
      craftingLevel: kr.craftingLevel,
      reqCharLevel: kr.reqCharLevel,
      isCraftable: !kr.isInherent,
      isInherent: kr.isInherent,
      grantSourceKo: kr.grantSourceKo,
      weaponTabKo: kr.weaponTabKo,
      craftingTypes: kr.weaponTabKo ? [kr.weaponTabKo] : [],
      tags: kr.tagsEn,
      tagsKo: kr.tagsKo,
      supportText: kr.tagsKo.length ? `태그: ${kr.tagsKo.join(' · ')}` : '',
      supportTextEn: '',
      isLineage: false,
      requirementWeights: {
        strength: kr.color === 'r' ? 100 : 0,
        dexterity: kr.color === 'g' ? 100 : 0,
        intelligence: kr.color === 'b' ? 100 : 0,
      },
      recommendedSupports: [],
    };
    byId[id] = item;
    byNormKey[nk] = item;
    byNormKey[normLookupKey(kr.koName)] = item;
    list.push(item);
  }

  list.sort((a, b) => a.nameKo.localeCompare(b.nameKo, 'ko') || a.craftingLevel - b.craftingLevel);
  return { list, byId, byNormKey };
}

function parsePobUniqueLua(luaText, fallbackClass) {
  const parsed = [];
  const blockRegex = /\[\[([\s\S]*?)\]\]/g;
  let match;
  while ((match = blockRegex.exec(luaText)) !== null) {
    const rawLines = match[1]
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (rawLines.length < 2) continue;

    const name = rawLines[0];
    const baseType = rawLines[1];
    let currentVariantIdx = null;
    const variants = [];
    const mods = [];

    for (let i = 2; i < rawLines.length; i++) {
      const line = rawLines[i];
      if (line.startsWith('Variant:')) {
        variants.push(line.replace('Variant:', '').trim());
        if (line.toLowerCase().includes('current')) {
          currentVariantIdx = variants.length;
        }
        continue;
      }
      if (
        line.startsWith('Implicits:') ||
        line.startsWith('Source:') ||
        line.startsWith('Requires Level') ||
        line.startsWith('League:') ||
        line.startsWith('Has Alt Variant') ||
        line.startsWith('Selected Variant') ||
        line.startsWith('Selected Alt Variant') ||
        line.startsWith('Sockets:') ||
        line.startsWith('Quality:') ||
        line.startsWith('Unique ID:') ||
        line.startsWith('Item Level:') ||
        line.startsWith('Armour:') ||
        line.startsWith('Evasion:') ||
        line.startsWith('Energy Shield:') ||
        line.startsWith('ArmourBase') ||
        line.startsWith('EvasionBase') ||
        line.startsWith('EnergyShieldBase') ||
        line.startsWith('LevelReq:') ||
        line.startsWith('Radius:') ||
        line.startsWith('Limited to:')
      ) {
        continue;
      }

      const varMatch = line.match(/\{variant:([^}]+)\}/);
      if (varMatch && currentVariantIdx !== null) {
        const allowed = varMatch[1].split(',').map((s) => Number(s.trim()));
        if (!allowed.includes(currentVariantIdx)) continue;
      }

      const cleaned = line
        .replace(/\{[^}]+\}/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (cleaned) mods.push(cleaned);
    }

    parsed.push({
      name,
      baseType,
      itemClass: fallbackClass,
      mods,
    });
  }
  return parsed;
}

function findGemMatch(gemsData, targetName) {
  if (!targetName) return null;
  const nk = normLookupKey(targetName);
  if (gemsData.byNormKey[nk]) return gemsData.byNormKey[nk];

  const lower = targetName.toLowerCase().trim();
  const cands = gemsData.list.filter(
    (g) =>
      g.nameKo === targetName ||
      g.nameEn.toLowerCase() === `${lower} i` ||
      g.nameKo === `${targetName} I` ||
      g.nameEn.toLowerCase().startsWith(`${lower} `)
  );
  if (cands.length > 0) return cands[0];

  return (
    gemsData.list.find(
      (g) => g.nameKo.includes(targetName) || g.nameEn.toLowerCase().includes(lower)
    ) || null
  );
}

function isSpiritCostSupport(gem) {
  return Boolean(gem && (gem.supportTextEn || gem.supportText || '').includes('Persistent Buff'));
}

export function supportColor(g,kr) {
  const weights=g.requirement_weights || g.requirementWeights;
  const primary=Object.entries(weights || {}).filter(([,v])=>v>0);
  const attribute=primary.length===1 && {strength:'r',dexterity:'g',intelligence:'b'}[primary[0][0]];
  return attribute || kr?.color || g.color || 'w';
}

function findSupportMatch(gemsData, targetName, maxTier = 5) {
  if (!targetName) return null;
  const lower = targetName.toLowerCase().trim();
  const supports = gemsData.list.filter((g) => g.gemType === 'support' && g.isCraftable);

  const exactEn = supports.find((g) => (g.nameEn || '').toLowerCase() === lower);
  if (exactEn) return exactEn;

  const exactKoList = supports.filter((g) => g.nameKo === targetName);
  if (exactKoList.length > 0) {
    const withinTier = exactKoList
      .filter((g) => (g.craftingLevel ?? 1) <= maxTier)
      .sort((a, b) => (b.craftingLevel ?? 1) - (a.craftingLevel ?? 1));
    if (withinTier.length > 0) return withinTier[0];
    return exactKoList.sort((a, b) => (a.craftingLevel ?? 1) - (b.craftingLevel ?? 1))[0];
  }

  const key=normLookupKey(targetName);
  return supports.find(g=>normLookupKey(g.nameKo)===key || normLookupKey(g.nameEn)===key)
    || supports.find(g=>normLookupKey(g.nameKo)===key+'i' || normLookupKey(g.nameEn)===key+'i')
    || null;
}

function resolveSupportEntry(gemsData, supName, maxTier = 5) {
  const supMatch = findSupportMatch(gemsData, supName, maxTier);
  return {
    query: supName,
    id: supMatch?.id || null,
    nameEn: supMatch?.nameEn || supName,
    nameKo: supMatch?.nameKo || translateGemName(supName),
    color: supMatch?.color || 'w',
    craftingLevel: supMatch?.craftingLevel ?? 1,
    reqCharLevel: supMatch?.reqCharLevel ?? 1,
    isCraftable: supMatch?.isCraftable ?? false,
    supportText: supMatch?.supportText || '',
    addsSpiritCost: isSpiritCostSupport(supMatch),
    matched: Boolean(supMatch),
  };
}

function resolveSpiritSupportGuide(spMatch, spDef, bracket, spareSpirit, gemsData) {
  const maxSupTier = bracket?.maxSupportTier ?? 1;

  if (spDef.supportPolicy) {
    return {
      supportPolicy: spDef.supportPolicy,
      supportBadgeKo: spDef.supportBadgeKo || '보조 젬 옵션',
      supportNote: spDef.supportNote || '',
      supports: (spDef.supports || []).map((name) => resolveSupportEntry(gemsData, name, maxSupTier)),
    };
  }

  const tags = spMatch?.tags || [];
  const tagsKo = spMatch?.tagsKo || [];
  const isMetaSkill = tags.includes('meta') || tagsKo.includes('메타');

  const rawRecs = (spMatch?.recommendedSupports || [])
    .map((rid) => gemsData.byId?.[rid])
    .filter((s) => s && s.gemType === 'support' && s.isCraftable && (s.craftingLevel ?? 1) <= maxSupTier);

  const dedupedByBase = new Map();
  for (const s of rawRecs) {
    const baseName = (s.nameEn || s.nameKo || '').replace(/\s+(I|II|III|IV|V)$/i, '').trim().toLowerCase();
    const prev = dedupedByBase.get(baseName);
    if (!prev || (s.craftingLevel ?? 1) > (prev.craftingLevel ?? 1)) {
      dedupedByBase.set(baseName, s);
    }
  }
  const uniqueRecs = Array.from(dedupedByBase.values());
  const freeSupports = uniqueRecs.filter((s) => !isSpiritCostSupport(s));
  const costSupports = uniqueRecs.filter((s) => isSpiritCostSupport(s));

  if (isMetaSkill) {
    const picked = freeSupports.slice(0, 2).map((s) => resolveSupportEntry(gemsData, s.nameEn, maxSupTier));
    return {
      supportPolicy: 'meta_skill',
      supportBadgeKo: '메타 스킬 (내부 스킬 젬 장착)',
      supportNote:
        '메타 발동 스킬이므로 내부 소켓에 자동 발동할 저주·주문 스킬 젬을 먼저 장착하세요. [명상]·[활력] 같은 유지형 버프 보조 젬은 추가 정신력을 점유하므로 여분 정신력이 없으면 넣지 마세요.',
      supports: picked,
    };
  }

  if (freeSupports.length > 0) {
    const limit = bracket?.id === 'act1' || bracket?.id === 'act2' ? 2 : 3;
    const picked = freeSupports.slice(0, limit).map((s) => resolveSupportEntry(gemsData, s.nameEn, maxSupTier));
    const hasCostWarning = costSupports.length > 0 && spareSpirit < 10;

    if (bracket?.id === 'act1') {
      return {
        supportPolicy: 'optional',
        supportBadgeKo: '여유 시 옵션 (추가 정신력 0)',
        supportNote:
          '초반에는 주력 스킬 링크를 먼저 맞추고, 1등급 보조 젬이 남을 때 추가 정신력 0인 아래 보조 젬을 연결하세요.' +
          (hasCostWarning
            ? ' ([활력 I]·[명상 I]·[정밀함 I] 등 유지형 버프 보조 젬은 추가 정신력이 필요해 아직 넣지 마세요.)'
            : ''),
        supports: picked,
      };
    }

    const isRecommended =
      tags.some((t) => ['herald', 'hazard'].includes(t)) ||
      (spMatch?.nameKo === '바람의 무희' && ['act5_6', 'endgame'].includes(bracket?.id));

    if (isRecommended) {
      return {
        supportPolicy: 'recommended',
        supportBadgeKo: '보조 젬 추천 (추가 정신력 0)',
        supportNote:
          '추가 정신력 점유 없이 화력·유틸을 끌어올려 주는 보조 젬입니다.' +
          (hasCostWarning ? ' (유지형 버프 보조 젬은 여분 정신력을 확보한 뒤 추가하세요.)' : ''),
        supports: picked,
      };
    }

    return {
      supportPolicy: 'optional',
      supportBadgeKo: '여유 시 옵션 (추가 정신력 0)',
      supportNote:
        '추가 정신력 없이 효율을 보강하는 옵션 보조 젬입니다. 주력 스킬 링크를 먼저 맞춘 뒤 여유 시 연결하세요.' +
        (hasCostWarning ? ' (유지형 버프 보조 젬은 추가 정신력이 필요해 여분이 없으면 비워두세요.)' : ''),
      supports: picked,
    };
  }

  if (spareSpirit < 10) {
    const exampleNames =
      costSupports.length > 0
        ? costSupports
            .slice(0, 3)
            .map((s) => `[${s.nameKo}]`)
            .join('·')
        : '활력·명상·식인';
    return {
      supportPolicy: 'do_not_slot_yet',
      supportBadgeKo: '아직 넣지 마세요 (정신력 부족)',
      supportNote: `이 스킬은 추가 정신력이 드는 유지형 버프 보조 젬(${exampleNames} 등)만 연결할 수 있습니다. 현재 구간 기본 정신력이 꽉 차 있으므로, 장비에서 여분 정신력(+10~20 이상)을 확보하기 전에는 보조 젬을 비워두세요.`,
      supports: [],
    };
  }

  return {
    supportPolicy: 'optional',
    supportBadgeKo: '여유 시 옵션 (여분 정신력 활용)',
    supportNote:
      '현재 구간에 여분 정신력이 남는다면 아래 유지형 버프 보조 젬(추가 정신력 +10~20 점유)을 옵션으로 연결할 수 있습니다.',
    supports: costSupports.slice(0, 2).map((s) => resolveSupportEntry(gemsData, s.nameEn, maxSupTier)),
  };
}

const KEEP_LOW_ACTIVE_SKILLS = new Set([
  '지옥불 함성',
  '지진 함성',
  '보강하는 함성',
  '선대의 함성',
  '연발 사격',
  '전도성 징표',
  '동결의 징표',
  '저격수의 징표',
  '원소 약화',
  '취약성',
  '쇠약화',
  '절망',
  '시간의 사슬',
  '서리 폭탄',
  '마나 폭풍',
  '얼음 폭발',
  '철수',
  '탈출 사격',
  '얽어매기',
  '기폭',
  '찢는 질주',
  '살상 장법',
  '연막',
  '저주받은 자의 속삭임',
  '위협',
  '고통의 공물',
  '기름 유탄',
  '섬광 유탄',
  '한기의 울부짖음',
  '달의 축복',
]);

const OPTIONAL_UPGRADE_ACTIVE_SKILLS = new Set([
  '전염',
  '발굴',
  '화염 벽',
  '폭풍 보주',
  '동결의 덫',
  '천상의 단도',
  '무의 덫',
  '떨어지는 천둥',
  '충전 지팡이',
  '점멸 타격',
  '폭발 창',
  '고속 탄환',
  '공성 쇠뇌',
  '충격파 토템',
  '자성 포화',
  '화산',
  '영구 결빙 볼트',
  '방어구 파괴자',
  '덩굴 화살',
  '맹독성 종양',
  '서리 구체',
  '서리 방벽',
  '살아있는 폭탄',
  '소각',
  '가스 유탄',
  '박격포 대포',
  '전도성 유탄',
  '태풍 파열 볼트',
  '차율라의 손',
  '약자 솎아내기',
  '창의 지대',
  '짐승 길들이기',
  '뇌우',
  '몸부림치는 덩굴',
  '포식',
  '그림자 공격',
  '칼날 선회',
  '그림자 추출',
  '칼날 도관',
  '교전',
  '실혈',
  '저미는 바람',
  '해골 저격수',
  '해골 강탈자',
  '해골 성직자',
]);

function resolveActiveLevelUpGuide(sl, activeMatch, stage, nextStage) {
  if (sl.levelUpPolicy) {
    return {
      levelUpPolicy: sl.levelUpPolicy,
      levelUpBadgeKo: sl.levelUpBadgeKo || '레벨업 가이드',
      levelUpNote: sl.levelUpNote || '',
    };
  }

  if (sl.sourceType === 'item_inherent' || activeMatch?.isInherent) {
    return {
      levelUpPolicy: 'item_level',
      levelUpBadgeKo: '미가공 젬 불가 · 상위 장비 교체 시 자동 레벨업',
      levelUpNote:
        '장비 기본 부여 스킬은 미가공 스킬 젬으로 레벨업할 수 없습니다. 더 높은 아이템 레벨(ilvl)의 무기·덫 도구로 교체하면 스킬 레벨이 자동으로 올라갑니다.',
    };
  }

  const nameKo = activeMatch?.nameKo || sl.activeGem;
  const staysInNextStage = Boolean(
    nextStage && nextStage.skillLinks.some((n) => n.activeGem === sl.activeGem)
  );

  let policy = 'priority_upgrade';
  if (KEEP_LOW_ACTIVE_SKILLS.has(nameKo)) {
    policy = 'keep_low';
  } else if (nameKo === '몰려오는 강타') {
    policy = stage.bracketId === 'act2' ? 'optional_upgrade' : 'priority_upgrade';
  } else if (nameKo === '피 묻은 칼날') {
    policy = stage.bracketId === 'act1' ? 'priority_upgrade' : 'optional_upgrade';
  } else if (OPTIONAL_UPGRADE_ACTIVE_SKILLS.has(nameKo)) {
    policy = 'optional_upgrade';
  }

  if (policy === 'keep_low') {
    return {
      levelUpPolicy: 'keep_low',
      levelUpBadgeKo: '저레벨 유지 (레벨업 비추천)',
      levelUpNote:
        '유틸·버프·기동·기폭 용도 스킬입니다. 상위 미가공 스킬 젬으로 레벨을 올려도 실효 이득 대비 마나 소모와 능력치 요구치만 커지므로 최초 해금 등급 그대로 유지하세요.',
    };
  }

  if (policy === 'optional_upgrade') {
    return {
      levelUpPolicy: 'optional_upgrade',
      levelUpBadgeKo: '여유 시 레벨업',
      levelUpNote:
        nextStage && !staysInNextStage
          ? '보조 딜·초반 과도기 스킬입니다. 주력 스킬을 먼저 최신 등급으로 올린 뒤, 남는 상위 미가공 스킬 젬이 있을 때만 올려주세요. (다음 구간에서 교체됨)'
          : '보조 딜·시너지 스킬입니다. 메인 주력 스킬 레벨업을 먼저 마친 뒤, 남는 상위 미가공 스킬 젬으로 여유 있을 때 올려주세요.',
    };
  }

  return {
    levelUpPolicy: 'priority_upgrade',
    levelUpBadgeKo: '최우선 레벨업',
    levelUpNote:
      !nextStage || staysInNextStage
        ? '핵심 주력 딜 스킬입니다. 더 높은 등급의 미가공 스킬 젬을 얻을 때마다 최우선으로 레벨업하세요! (레벨업 전 마나 소모·능력치 요구치만 확인)'
        : '현재 구간의 핵심 주력 딜 스킬입니다. 상위 미가공 스킬 젬을 얻으면 우선 레벨업해 화력을 확보하세요. (다음 구간 주력 교체 전까지 활용)',
  };
}

const KEEP_LOW_SPIRIT_SKILLS = new Set([
  '전투 격분',
  '고사시키는 존재',
  '압도적인 존재감',
  '긴요한 시기',
  '마나 잔류물',
  '전쟁 깃발',
  '공포의 깃발',
  '신성 모독',
  '원소 상태 이상 시 시전',
  '치명타 시 시전',
  '소환수 사망 시 시전',
  '원소 기원',
  '충전 제어',
  '으스스한 연회',
  '요양',
  '야만적인 광분',
  '광폭',
  '어둠의 망토',
]);

const PRIORITY_SPIRIT_SKILLS = new Set([
  '대마법사',
  '천둥의 전령',
  '얼음의 전령',
  '재의 전령',
  '피의 전령',
  '역병의 전령',
  '마름쇠의 발자취',
  '격노의 유령',
  '늑대 무리',
  '삐죽삐죽한 칼날',
  '솔레라이의 혼백',
]);

function resolveSpiritLevelUpGuide(spMatch, spDef, bracket) {
  if (spDef.levelUpPolicy) {
    return {
      levelUpPolicy: spDef.levelUpPolicy,
      levelUpBadgeKo: spDef.levelUpBadgeKo || '정신력 젬 레벨업',
      levelUpNote: spDef.levelUpNote || '',
    };
  }

  const nameKo = spMatch?.nameKo || spDef.gem;
  if (KEEP_LOW_SPIRIT_SKILLS.has(nameKo)) {
    return {
      levelUpPolicy: 'keep_low',
      levelUpBadgeKo: '저레벨 유지 가능 (레벨업 비추천)',
      levelUpNote:
        '유틸·메타·오라 트리거 성격이라 최초 해금 등급으로도 제 역할을 합니다. 상위 미가공 정신력 젬을 쓰면 능력치 요구치만 커지므로 그대로 유지해도 무방합니다.',
    };
  }

  if (PRIORITY_SPIRIT_SKILLS.has(nameKo) && ['act3_4', 'act5_6', 'endgame'].includes(bracket?.id)) {
    return {
      levelUpPolicy: 'priority_upgrade',
      levelUpBadgeKo: '상위 정신력 젬 레벨업 추천',
      levelUpNote:
        '젬 레벨에 따라 피해·효과 배율이 크게 오릅니다. 다음 구간 새 오라 해금용 미가공 정신력 젬을 먼저 확보한 뒤, 남는 상위 정신력 젬으로 꾸준히 레벨업하세요.',
    };
  }

  return {
    levelUpPolicy: 'optional_upgrade',
    levelUpBadgeKo: '여유 시 레벨업 (상위 정신력 젬)',
    levelUpNote:
      '상위 미가공 정신력 젬을 쓰면 회피·방어·피해 수치가 오릅니다. 다만 정신력 젬은 희귀하므로 새 오라 해금용 1개를 먼저 확보한 뒤 여유분으로만 올리고, 능력치 요구치 증가에 주의하세요.',
  };
}

function buildWeaponThrowGuide(elementKo, followUpNodeKo) {
  return [
    {
      titleKo: '무기 세트 2개 활용 (세트 I 주무기 + 세트 II 전용 투척 무기)',
      badgeKo: '가장 추천',
      tone: 'recommended',
      detailKo: `무기 세트 I에 주력 무기(양손 검 또는 쌍수)를 두고, 무기 세트 II에 ${elementKo} 피해가 높은 근접 무기를 장착한 뒤 스킬 창(G)에서 이 스킬을 무기 세트 II 전용으로 지정하세요. 시전 시 세트 II 무기가 투척되므로 주무기 공격이 전혀 막히지 않고 설치물과 [${followUpNodeKo}] 추가 ${elementKo} 피해 보너스를 상시 유지할 수 있습니다.`,
    },
    {
      titleKo: '쌍수(한손 검 2자루) · 단일 무기 세트만 사용 시',
      badgeKo: '사용 가능 · 회수 필요',
      tone: 'caution',
      detailKo:
        '한 자루를 던지면 남은 무기로 사용할 수 있는 스킬만 쓰세요. 쌍수 검이나 양손 검이 필요한 회오리바람을 쓰려면 먼저 무기를 회수하거나 다른 세트로 전환하세요.',
    },
    {
      titleKo: '양손 검 1자루 · 단일 무기 세트만 사용 시',
      badgeKo: '주의 · 주무기 공격 불가',
      tone: 'warning',
      detailKo:
        '무기를 던진 동안 "소환(회수)할 때까지 투척 무기로 공격 불가" 상태가 되어 주력 검 스킬을 쓸 수 없습니다. 양손 검 세팅이라면 반드시 무기 세트 II에 여분 근접 무기 1자루를 장착해 세트 II 전용으로 지정하세요. 여분 무기가 아직 없다면 위 체크박스에서 이 스킬을 잠시 해제해 두고 주력 스킬 위주로 사냥하다가 세트 II 무기를 확보한 뒤 활성화하세요.',
    },
  ];
}

const ASCENDANCY_SKILL_GUIDES_KO = {
  '야생 보호자': {
    candidateSupports: ['원소의 군단', '빠른 공격 I', '마지막 헐떡임', '소환수 숙련', '기습 공격'],
    supportNoteKo: '원소 저항을 먼저 보완하고 빠른 공격으로 강타 흡수를 돕습니다. 마지막 헐떡임은 치명상 후 잠시 더 싸우는 보조입니다. 정신력 소모가 커지는 육중한 소환수는 점유 여유가 있을 때만 고려하세요.',
    keybindGuideKo: '스킬 창에서 곰 혼백을 활성화하세요. 반려수 제한에 포함되지 않아 길들인 야수와 함께 쓸 수 있습니다.',
  },
  '폭풍이 치는 바다의 도관': {
    candidateSupports: [
      '번개 조율',
      '원소 병기 II',
      '원소 병기 I',
      '연쇄 II',
      '연쇄 I',
      '감전',
      '전기 처형',
      '재사용 대기시간 회복 II',
      '재사용 대기시간 회복 I',
      '범위 확대 II',
      '범위 확대 I',
    ],
    comboPhase: 'setup',
    useInMapping: false,
    bossActionKo: '정예·보스 앞에 먼저 설치하고 도관을 타격하세요. 무기를 회수하려면 다시 사용하세요.',
    keybindGuideKo:
      '단축키 필수 설정 · 보스/정예전 시작 시 설치하고, 단일 무기 세트 사용 시 전투 후 재사용해 무기를 회수하세요.',
    weaponSetGuide: buildWeaponThrowGuide('번개', '소아사의 축복'),
  },
  '녹아내린 신의 용광로': {
    candidateSupports: [
      '화염 조율',
      '원소 병기 II',
      '원소 병기 I',
      '점화 II',
      '점화 I',
      '범위 확대 II',
      '범위 확대 I',
      '재사용 대기시간 회복 II',
      '재사용 대기시간 회복 I',
      '지속시간 연장 II',
      '지속시간 연장 I',
    ],
    comboPhase: 'setup',
    useInMapping: false,
    bossActionKo: '보스 앞에 무기 투척 설치 (근처 타격 시 섬광 · 강타 시 용암 분출 · 종료 후 회수)',
    keybindGuideKo:
      '단축키 필수 설정 · 보스/정예전 시작 시 설치 후 근처에서 타격·강타로 섬광/용암 분출을 유발하세요.',
    weaponSetGuide: buildWeaponThrowGuide('화염', '녹아내린 공물'),
  },
  '눈 덮인 봉우리의 폭풍': {
    candidateSupports: [
      '냉기 조율',
      '원소 병기 II',
      '원소 병기 I',
      '동결',
      '범위 확대 II',
      '범위 확대 I',
      '재사용 대기시간 회복 II',
      '재사용 대기시간 회복 I',
    ],
    comboPhase: 'setup',
    useInMapping: false,
    bossActionKo: '보스 앞에 무기 투척 설치 (투사체 복제 및 얼음 격발 · 종료 후 회수)',
    keybindGuideKo: '단축키 필수 설정 · 투사체·강타 연계 전 먼저 설치하세요.',
    weaponSetGuide: buildWeaponThrowGuide('냉기', '산의 총애'),
  },
  '투기장의 피': {
    candidateSupports: [],
    comboPhase: 'persistent',
    useInMapping: false,
    supportNoteKo:
      '유지형 전직 버프입니다. 추가 정신력 부담이 없는 보조 젬만 여유 시 고려하고, 기본은 비워둬도 충분합니다.',
    keybindGuideKo:
      '단축키 불필요 · 스킬 창(G)에서 상시 활성화 토글만 켜두면 물리 명중 시 혈액상실과 생명력 흡수가 자동 적용됩니다.',
  },
  '산성 혼합물': {
    candidateSupports: [
      '치명적인 중독 II',
      '치명적인 중독 I',
      '부식',
      '범위 확대 II',
      '범위 확대 I',
      '다중 사격 II',
      '다중 사격 I',
    ],
    comboPhase: 'payoff',
    useInMapping: true,
    mappingActionKo: '중독된 팩에 투척 → 독성 가스 구름 생성',
    bossActionKo: '중독 중첩 후 투척 → 가연성 독성 가스 구름 생성·기폭',
    keybindGuideKo:
      '단축키 설정 · 마나 플라스크 충전을 소모해 중독된 적에게 던지는 청산/기폭 보조 공격입니다.',
  },
  '이자로의 프로토타입': {
    candidateSupports: [
      '지속시간 연장 II',
      '지속시간 연장 I',
      '범위 확대 II',
      '범위 확대 I',
      '효율 II',
      '효율 I',
    ],
    comboPhase: 'setup',
    useInMapping: false,
    bossActionKo: '보스 옆에 토템 설치 → 덫·마름쇠 자동 발동 및 재무장',
    keybindGuideKo:
      '단축키 설정 · 보스·정예전에 덫과 함께 세워두면 위해 요소를 주기적으로 자동 발동·재무장합니다.',
  },
  '칼구르의 잔류물': {
    candidateSupports: [],
    comboPhase: 'persistent',
    useInMapping: false,
    supportNoteKo:
      '전직 효과로 정신력 점유가 0인 유지형 버프입니다. 보조 젬 없이 그대로 활성화해도 충분합니다.',
    keybindGuideKo:
      '단축키 불필요 · 표적: 캐디건의 대장간 효과로 정신력 점유가 0이므로 스킬 창(G)에서 무료로 상시 켜두세요.',
  },
  '악마 신관': {
    candidateSupports: [
      '마지막 헐떡임',
      '충성심',
      '육탄 방어 II',
      '육탄 방어 I',
      '격분 주입 I',
      '미쳐버린 소환수',
    ],
    comboPhase: 'persistent',
    useInMapping: false,
    supportNoteKo:
      '메타(Meta) 소환수 스킬입니다. 핵심 운용은 보조 홈에 서로 다른 액티브 주문(예: [원소 약화], [화염 벽], [화염구], [전염]+[정수 흡수] 등)을 넣어 자동 시전시키고 "장착된 서로 다른 스킬 1개당 피해 15% 증폭"을 챙기는 것입니다. 위 보조 젬은 생존/피해 보강 옵션이며, 보조 젬 능력치(힘/지능 +5)를 소모하므로 초반에는 [해골 방화범]·[화염 벽] 링크를 먼저 맞추고 여유 시 연결하세요.',
    keybindGuideKo:
      '단축키 불필요 · 스킬 창(G)에서 상시 활성화 토글만 켜두면 소환되며, 장착된 주문의 비용은 50% 감폭된 수치로 플레이어가 지불합니다.',
  },
  '지옥불 사냥개 소환': {
    candidateSupports: [
      '마지막 헐떡임',
      '육탄 방어 II',
      '육탄 방어 I',
      '원소 병기 II',
      '원소 병기 I',
      '격분 주입 II',
      '격분 주입 I',
      '화염 노출',
      '소환수 숙련',
    ],
    comboPhase: 'persistent',
    useInMapping: false,
    supportNoteKo:
      '본체 피해의 20%를 대신 맞는 탱커 소환수입니다. 생존용 [마지막 헐떡임]·[육탄 방어]를 우선 추천하며, 보조 젬 능력치(힘/지능 +5) 여유가 있을 때 [화염 노출]·[격분 주입]·[소환수 숙련]을 추가하세요.',
    keybindGuideKo:
      '단축키 불필요 · 스킬 창(G)에서 상시 활성화 토글만 켜두면 자동 유지됩니다. (명령 스킬로 적에게 돌진·폭발 지시 가능)',
  },
  '생명 잔류물': {
    candidateSupports: [],
    comboPhase: 'persistent',
    useInMapping: false,
    supportNoteKo:
      '전직 효과로 생명력 구슬을 생성하는 유지형 버프입니다. 별도 보조 젬 없이 그대로 켜두면 충분합니다.',
    keybindGuideKo:
      '단축키 불필요 · 스킬 창(G)에서 상시 활성화 토글만 켜두면 구슬이 자동 생성됩니다.',
  },
  '고결한 방어막': {
    candidateSupports: [],
    comboPhase: 'persistent',
    useInMapping: false,
    supportNoteKo:
      '전직 고유 유지형 방어막 버프입니다. 별도 보조 젬 없이 그대로 활성화하면 충분합니다.',
    keybindGuideKo:
      '단축키 불필요 · 스킬 창(G)에서 상시 활성화 토글만 켜두면 효과가 자동 유지됩니다.',
  },
  '바알 전기': {
    candidateSupports: ['지속시간 연장 II', '지속시간 연장 I', '범위 확대 II', '범위 확대 I'],
    comboPhase: 'persistent',
    useInMapping: false,
    keybindGuideKo:
      '단축키 불필요 · 스킬 창(G)에서 활성화해 두면 전쟁 깃발 설치 시 피의 지대가 자동 생성됩니다.',
  },
  '암살자의 징표': {
    candidateSupports: ['지속시간 연장 II', '지속시간 연장 I', '효율 II', '효율 I'],
    comboPhase: 'buff',
    useInMapping: false,
    bossActionKo: '보스·정예에 징표 부착 (치명타 확률·피해 증폭)',
    keybindGuideKo: '단축키 설정 · 보스·정예 조우 시 최우선으로 걸어주세요.',
  },
};

function getFallbackAscendancySupports(sk, maxSupTier, gemsData) {
  const gm = (gemsData?.list || []).find(
    (g) => g.nameKo === sk.nameKo || g.nameEn === sk.nameEn
  );
  if (gm && Array.isArray(gm.recommendedSupports) && gm.recommendedSupports.length > 0) {
    // Pick highest tier <= maxSupTier per support family, preserving recommendation order
    const bestByFamily = new Map();
    const order = [];
    for (const rid of gm.recommendedSupports) {
      const sg = gemsData.byId?.[rid];
      if (!sg || !sg.isCraftable || sg.isLineage || (sg.craftingLevel ?? 0) < 1) continue;
      if (sg.craftingLevel > maxSupTier) continue;
      if (sg.gemType !== 'support') continue;
      const fam = (sg.nameEn || sg.nameKo || '')
        .replace(/\s+(I|II|III|IV|V)$/i, '')
        .trim()
        .toLowerCase();
      const prev = bestByFamily.get(fam);
      if (!prev) {
        bestByFamily.set(fam, sg);
        order.push(fam);
      } else if (sg.craftingLevel > prev.craftingLevel) {
        bestByFamily.set(fam, sg);
      }
    }
    if (order.length > 0) {
      return order.map((fam) => bestByFamily.get(fam).nameKo);
    }
  }

  const tags = sk.tagsKo || [];
  if (sk.usageMode === 'persistent') return [];
  const pool = [];
  if (tags.includes('화염')) pool.push('화염 조율', '점화 II', '점화 I');
  if (tags.includes('냉기')) pool.push('냉기 조율', '동결');
  if (tags.includes('번개')) pool.push('번개 조율', '감전');
  if (tags.includes('효과 범위')) pool.push('범위 확대 II', '범위 확대 I');
  if (tags.includes('지속시간')) pool.push('지속시간 연장 II', '지속시간 연장 I');
  if (sk.cooldown) pool.push('재사용 대기시간 회복 II', '재사용 대기시간 회복 I');
  if (tags.includes('공격')) pool.push('원소 병기 II', '원소 병기 I', '포악함 II', '포악함 I');
  if (tags.includes('주문') || sk.cost) pool.push('효율 II', '효율 I');
  return pool;
}

function resolveAscendancySkillForStage(sk, bracket, gemsData) {
  const maxSupTier = bracket?.maxSupportTier ?? 5;
  const maxLv = bracket?.maxLevel ?? 95;
  const maxSlots = maxLv >= 90 ? 5 : maxLv >= 64 ? 4 : maxLv >= 36 ? 3 : 2;
  const curated = ASCENDANCY_SKILL_GUIDES_KO[sk.nameKo] || null;
  const candidates = curated
    ? curated.candidateSupports || []
    : getFallbackAscendancySupports(sk, maxSupTier, gemsData);

  const supports = [];
  const seenFamilies = new Set();
  for (const supName of candidates) {
    if (supports.length >= maxSlots) break;
    const entry = resolveSupportEntry(gemsData, supName, maxSupTier);
    if (!entry.matched || !entry.isCraftable || entry.craftingLevel < 1) continue;
    if (entry.craftingLevel > maxSupTier) continue;
    const rawGem = entry.id ? gemsData.byId?.[entry.id] : null;
    if (rawGem?.isLineage) continue;
    const family = (entry.nameEn || entry.nameKo || '')
      .replace(/\s+(I|II|III|IV|V)$/i, '')
      .trim()
      .toLowerCase();
    if (seenFamilies.has(family)) continue;
    seenFamilies.add(family);
    supports.push(entry);
  }

  let comboPhase = curated?.comboPhase;
  if (!comboPhase) {
    if (sk.usageMode === 'persistent') comboPhase = 'persistent';
    else if (sk.usageMode === 'triggered') comboPhase = 'triggered';
    else if ((sk.tagsKo || []).some((t) => t === '징표' || t === '버프' || t === '저주')) {
      comboPhase = 'buff';
    } else if ((sk.tagsKo || []).some((t) => t === '토템' || t === '위해 요소' || t === '명령')) {
      comboPhase = 'setup';
    } else if ((sk.tagsKo || []).includes('청산')) {
      comboPhase = 'payoff';
    } else {
      comboPhase = 'buff';
    }
  }

  let keybindGuideKo = curated?.keybindGuideKo;
  if (!keybindGuideKo) {
    if (sk.usageMode === 'persistent') {
      keybindGuideKo =
        '단축키 불필요 · 스킬 창(G)에서 상시 활성화 토글만 켜두면 효과가 자동 유지됩니다.';
    } else if (sk.usageMode === 'triggered') {
      keybindGuideKo =
        '단축키 불필요 · 전직 조건 달성 시 자동으로 발동되는 스킬입니다. (스킬 창에서 보조 젬만 연결 가능)';
    } else {
      keybindGuideKo =
        '단축키 설정 · 스킬 창(G)에 자동 추가되므로 단축키를 지정해 전투 상황에 맞춰 직접 시전하세요.';
    }
  }

  const out = {
    ...sk,
    keybindGuideKo,
    comboPhase,
    useInMapping: Boolean(curated?.useInMapping),
    mappingActionKo: curated?.mappingActionKo,
    bossActionKo: curated?.bossActionKo || (sk.usageMode === 'active' ? '보스·정예전 시전' : undefined),
    levelUpBadgeKo: '미가공 젬 불가 · 전직 노드 자동 부여',
    levelUpNote:
      '전직 노드에서 자동 부여되는 스킬입니다. 미가공 스킬 젬이나 쥬얼러 오브는 사용할 수 없으며, 캐릭터 레벨(Lv.36 3홈 · Lv.64 4홈 · Lv.90 5홈)에 따라 스킬 레벨과 보조 홈이 자동 확장됩니다.',
    supports,
  };
  if (curated?.supportNoteKo) {
    out.supportNoteKo = curated.supportNoteKo;
  } else if (sk.usageMode === 'persistent' && supports.length > 0) {
    const hasSpiritSupport = supports.some((s) => s.addsSpiritCost);
    if ((sk.tagsKo || []).includes('메타')) {
      out.supportNoteKo =
        '메타(Meta) 유지형 스킬입니다. 핵심 용도는 조건에 맞는 액티브 스킬을 넣어 자동 시전하는 것이며, 위 보조 젬은 추가 옵션입니다.' +
        (hasSpiritSupport ? ' (일부 보조 젬은 정신력을 추가 점유하므로 여유 시 연결하세요.)' : '');
    } else if (hasSpiritSupport) {
      out.supportNoteKo =
        '유지형 전직 스킬의 공식 추천 보조 젬입니다. 일부 보조 젬은 추가 정신력을 점유하므로 정신력·능력치 여유가 있을 때 연결하세요.';
    } else {
      out.supportNoteKo =
        '유지형 전직 스킬의 공식 추천 보조 젬입니다. 주력 스킬 링크를 먼저 맞춘 뒤 보조 젬 능력치(+5) 여유가 있을 때 연결하세요.';
    }
  }
  if (curated?.weaponSetGuide) out.weaponSetGuide = curated.weaponSetGuide;
  return out;
}

function resolveBuilds(mergedRawTree, gemsData, uniquesData, options = {}) {
  const resolved = [];
  const existingTreePathsByBuildId = options.existingTreePathsByBuildId || null;
  const attrTree = mergedRawTree?.nodes ? mergedRawTree : options.attrTree || null;
  const baseByClass = {};
  for (const c of attrTree?.classes || []) {
    if (c?.name) {
      baseByClass[String(c.name).toLowerCase()] = {
        STR: c.base_str ?? 7,
        DEX: c.base_dex ?? 7,
        INT: c.base_int ?? 7,
      };
    }
  }

  for (const def of BUILD_DEFINITIONS) {
    const treePath = mergedRawTree?.nodes
      ? routeBuildTree(
          applyClassOverridesToRawNodes(mergedRawTree, def.classId, def.ascendancyId),
          def
        )
      : existingTreePathsByBuildId?.[def.id];
    if (!treePath) {
      throw new Error(`Missing treePath for build ${def.id}; full sync required.`);
    }

    const resolvedStages = def.stages.map((st, stageIdx) => {
      const nextStage = def.stages[stageIdx + 1] || null;
      const bracket = LEVEL_BRACKETS.find((b) => b.id === st.bracketId);
      const maxSupTier = bracket?.maxSupportTier ?? 5;
      const skillLinks = st.skillLinks.map((sl) => {
        const activeMatch = findGemMatch(gemsData, sl.activeGem);
        const sourceType =
          sl.sourceType === 'item_inherent' || activeMatch?.isInherent
            ? 'item_inherent'
            : 'skill_gem';
        const grantSourceKo =
          sl.grantSourceKo ||
          activeMatch?.grantSourceKo ||
          (sourceType === 'item_inherent'
            ? '무기/장비 장착 시 기본 부여 (스킬 젬 각인 불필요, 보조 젬만 연결)'
            : null);

        const levelUpGuide = resolveActiveLevelUpGuide(
          { ...sl, sourceType },
          activeMatch,
          st,
          nextStage
        );

        const supports = sl.supports.map((supName) => resolveSupportEntry(gemsData, supName, maxSupTier));
        return {
          role: sl.role,
          sourceType,
          grantSourceKo,
          levelUpPolicy: levelUpGuide.levelUpPolicy,
          levelUpBadgeKo: levelUpGuide.levelUpBadgeKo,
          levelUpNote: levelUpGuide.levelUpNote,
          ...(sl.replacedBySkill ? { replacedBySkill: sl.replacedBySkill } : {}),
          ...(sl.socketedIn ? { socketedIn: sl.socketedIn } : {}),
          active: {
            query: sl.activeGem,
            id: activeMatch?.id || null,
            nameEn: activeMatch?.nameEn || sl.activeGem,
            nameKo: activeMatch?.nameKo || translateGemName(sl.activeGem),
            color: activeMatch?.color || 'g',
            craftingLevel: activeMatch?.craftingLevel ?? 1,
            reqCharLevel: activeMatch?.reqCharLevel ?? 1,
            isCraftable: activeMatch?.isCraftable ?? false,
            isInherent: sourceType === 'item_inherent',
            tags: activeMatch?.tags || [],
            tagsKo: activeMatch?.tagsKo || [],
            matched: Boolean(activeMatch),
          },
          supports,
        };
      });

      const totalStageSpirit = st.spiritSetup.reduce((acc, s) => acc + (s.cost || 0), 0);
      const spareSpirit = (bracket?.baseSpirit ?? 30) - totalStageSpirit;

      const spiritSetup = st.spiritSetup.map((sp) => {
        const spMatch = findGemMatch(gemsData, sp.gem);
        const guide = resolveSpiritSupportGuide(spMatch, sp, bracket, spareSpirit, gemsData);
        const levelUpGuide = resolveSpiritLevelUpGuide(spMatch, sp, bracket);
        return {
          query: sp.gem,
          id: spMatch?.id || null,
          nameEn: spMatch?.nameEn || sp.gem,
          nameKo: spMatch?.nameKo || translateGemName(sp.gem),
          color: spMatch?.color || 'b',
          craftingLevel: spMatch?.craftingLevel ?? 4,
          reqCharLevel: spMatch?.reqCharLevel ?? 10,
          isCraftable: spMatch?.isCraftable ?? false,
          cost: sp.cost,
          note: sp.note,
          supportPolicy: guide.supportPolicy,
          supportBadgeKo: guide.supportBadgeKo,
          supportNote: guide.supportNote,
          supports: guide.supports,
          levelUpPolicy: levelUpGuide.levelUpPolicy,
          levelUpBadgeKo: levelUpGuide.levelUpBadgeKo,
          levelUpNote: levelUpGuide.levelUpNote,
          matched: Boolean(spMatch),
        };
      });

      const unusedBasicSkills = (def.basicSkillGuides || [])
        .filter(
          (g) => !skillLinks.some((sl) => sl.sourceType === 'item_inherent' && sl.active.nameKo === g.skillNameKo)
        )
        .map((g) => {
          const exactSkillMatch = gemsData.list.find((gem) => gem.nameKo === g.skillNameKo) || null;
          const optionalSupports = (g.optionalSupports || [])
            .map((supName) => resolveSupportEntry(gemsData, supName, maxSupTier))
            .filter((sup) => sup.craftingLevel <= maxSupTier);
          return {
            skillNameKo: g.skillNameKo,
            nameEn: exactSkillMatch?.nameEn || '',
            color: exactSkillMatch?.color || 'g',
            grantSourceKo: g.grantSourceKo,
            policy: g.policy,
            badgeKo: g.badgeKo,
            reasonKo: g.reasonKo,
            optionalSupports,
          };
        });

      const ascendancySkills = (treePath.ascendancyGrantedSkills || []).map((sk) =>
        resolveAscendancySkillForStage(sk, bracket, gemsData)
      );

      return {
        ...st,
        bracket,
        skillLinks,
        spiritSetup,
        unusedBasicSkills,
        ascendancySkills,
      };
    });

    if (attrTree?.nodes) {
      const baseAttrs = baseByClass[String(def.classId || '').toLowerCase()] || { STR: 7, DEX: 7, INT: 7 };
      const summaryByBracket = assignDemandAwareAttributes(
        attrTree.nodes,
        treePath,
        def,
        resolvedStages,
        baseAttrs
      );
      for (const st of resolvedStages) {
        if (summaryByBracket[st.bracketId]) {
          st.supportAttributeSummary = summaryByBracket[st.bracketId];
        }
      }
    }

    const resolvedSlots = def.equipmentSlots.map((slot) => {
      const uniqueDetails = (slot.uniqueOptions || []).map((uName) => {
        const found =
          uniquesData.byName[uName] ||
          uniquesData.byNormKey[normLookupKey(uName)];
        return found
          ? {
              name: found.name,
              requiredLevel: found.requiredLevel,
              nameKo: found.nameKo || found.name,
              baseType: found.baseType,
              baseTypeKo: found.baseTypeKo || found.baseType,
              itemClass: found.itemClass,
              itemClassKo: found.itemClassKo || found.itemClass,
              mods: found.mods.slice(0, 7),
              matched: true,
            }
          : {
              name: uName,
              nameKo: uName,
              baseType: slot.baseType,
              baseTypeKo: slot.baseType,
              itemClass: '',
              itemClassKo: '',
              mods: ['1.0 신규 고유 아이템 (PoE2DB에서 세부 옵션 확인)'],
              matched: false,
            };
      });
      return { ...slot, uniqueDetails };
    });

    resolved.push({
      ...def,
      stages: resolvedStages,
      equipmentSlots: resolvedSlots,
      treePath,
    });
  }

  return resolved;
}

export async function readCachedData() {
  const files = {
    meta: path.join(CACHE_DIR, 'meta-version.json'),
    tree: path.join(CACHE_DIR, 'passive-tree.json'),
    gems: path.join(CACHE_DIR, 'gems.json'),
    uniques: path.join(CACHE_DIR, 'uniques.json'),
    builds: path.join(CACHE_DIR, 'builds-resolved.json'),
  };

  try {
    const [meta, tree, gems, uniques, builds] = await Promise.all([
      fs.readFile(files.meta, 'utf8').then(JSON.parse),
      fs.readFile(files.tree, 'utf8').then(JSON.parse),
      fs.readFile(files.gems, 'utf8').then(JSON.parse),
      fs.readFile(files.uniques, 'utf8').then(JSON.parse),
      fs.readFile(files.builds, 'utf8').then(JSON.parse),
    ]);
    return { meta, tree, gems, uniques, builds };
  } catch {
    return null;
  }
}

export async function syncAllData({ force = true } = {}) {
  await fs.mkdir(CACHE_DIR, { recursive: true });
  const existing = await readCachedData();
  if (!force && existing) return { ...existing, fromCache: true };

  const prevMeta = existing?.meta || null;
  const gameVersion = (await fetchText(UPSTREAM.repoeVersionRaw)).trim();
  const season = gameVersion.match(/^\d+\.\d+/)?.[0];
  if (!season) throw Error('잘못된 RePoE2 패치 버전');
  const now = new Date();
  const kst = formatKstDate(now);

  const [
    treeCommit,
    repoeCommit,
    pobCommit,
    rawTree,
    treeKr,
    rawGems,
    rawSkills,
    rawRepoeUniques,
    skillGemsHtml,
    supportGemsHtml,
    spiritGemsHtml,
    uniquesKrHtml,
  ] = await Promise.all([
    fetchCommitMeta(UPSTREAM.treeCommitApi, 'GGG 공식 패시브 트리'),
    fetchCommitMeta(UPSTREAM.repoeCommitApi, 'RePoE2 클라이언트 DB'),
    fetchCommitMeta(UPSTREAM.pobCommitApi, 'Path of Building PoE2'),
    fetchJson(UPSTREAM.treeRaw, 45000),
    fetchJson(UPSTREAM.treeKrRaw + season + '/data_kr.json', 45000),
    fetchJson(UPSTREAM.repoeGemsRaw, 35000),
    fetchJson(UPSTREAM.repoeSkillsRaw, 45000),
    fetchJson(UPSTREAM.repoeUniquesRaw, 25000),
    fetchText(UPSTREAM.poe2dbSkillGemsKr, 30000),
    fetchText(UPSTREAM.poe2dbSupportGemsKr, 30000),
    fetchText(UPSTREAM.poe2dbSpiritGemsKr, 30000),
    fetchText(UPSTREAM.poe2dbUniquesKr, 30000),
  ]);

  const poe2dbKrGems = [
    ...parsePoe2dbGemsHtml(skillGemsHtml, 'active'),
    ...parsePoe2dbGemsHtml(supportGemsHtml, 'support'),
    ...parsePoe2dbGemsHtml(spiritGemsHtml, 'spirit'),
  ];
  const poe2dbKrUniques = parsePoe2dbUniquesHtml(uniquesKrHtml);

  const pobResults = await Promise.allSettled(
    POB_UNIQUE_FILES.map(async (file) => {
      const txt = await fetchText(`${UPSTREAM.pobUniqueBase}${file}`, 15000);
      const cls = file.replace('.lua', '').replace(/^\w/, (c) => c.toUpperCase());
      return parsePobUniqueLua(txt, cls);
    })
  );

  // Merge Uniques: RePoE2 + PoB-PoE2 + PoE2DB KR (Korean names, bases, mods!)
  const uniquesByName = {};
  const uniquesByNormKey = {};

  for (const u of Object.values(rawRepoeUniques || {})) {
    if (!u || !u.name) continue;
    const item = {
      name: u.name,
      nameKo: u.name,
      baseType: u.item_class || '',
      baseTypeKo: u.item_class || '',
      itemClass: u.item_class || '',
      itemClassKo: u.item_class || '',
      mods: [],
      modsEn: [],
    };
    uniquesByName[u.name] = item;
    uniquesByNormKey[normLookupKey(u.name)] = item;
  }

  for (const res of pobResults) {
    if (res.status !== 'fulfilled') continue;
    for (const pu of res.value) {
      const nk = normLookupKey(pu.name);
      const existingU = uniquesByNormKey[nk];
      const merged = {
        name: pu.name,
        nameKo: existingU?.nameKo || pu.name,
        baseType: pu.baseType || existingU?.baseType || '',
        baseTypeKo: existingU?.baseTypeKo || pu.baseType || '',
        itemClass: existingU?.itemClass || pu.itemClass,
        itemClassKo: existingU?.itemClassKo || pu.itemClass,
        mods: pu.mods.length > 0 ? pu.mods : existingU?.mods || [],
        modsEn: pu.mods.length > 0 ? pu.mods : existingU?.modsEn || [],
      };
      uniquesByName[pu.name] = merged;
      uniquesByNormKey[nk] = merged;
    }
  }

  for (const ku of poe2dbKrUniques) {
    const nk = normLookupKey(ku.enName);
    const existingU = uniquesByNormKey[nk];
    const merged = {
      name: existingU?.name || ku.enName,
      nameKo: ku.nameKo,
      requiredLevel: ku.requiredLevel,
      baseType: existingU?.baseType || ku.baseTypeKo,
      baseTypeKo: ku.baseTypeKo,
      itemClass: existingU?.itemClass || ku.itemClassKo,
      itemClassKo: ku.itemClassKo || existingU?.itemClass || '',
      mods: ku.modsKo.length > 0 ? ku.modsKo : existingU?.mods || [],
      modsEn: existingU?.modsEn || [],
    };
    uniquesByName[merged.name] = merged;
    uniquesByNormKey[nk] = merged;
    uniquesByNormKey[normLookupKey(ku.nameKo)] = merged;
  }

  const uniquesList = Object.values(uniquesByName).sort((a, b) =>
    (a.nameKo || a.name).localeCompare(b.nameKo || b.name, 'ko')
  );
  const uniquesData = { list: uniquesList, byName: uniquesByName, byNormKey: uniquesByNormKey };

  const mergedRawTree = mergeKoreanIntoRawTree(rawTree, treeKr);
  const treeData = normalizePassiveTree(mergedRawTree);
  const gemsData = normalizeGems(rawGems, poe2dbKrGems, rawSkills);
  const profiles = skillProfiles(rawSkills,gemsData);
  const builds = resolveBuilds(mergedRawTree, gemsData, uniquesData);

  if ((await fetchText(UPSTREAM.repoeVersionRaw)).trim() !== gameVersion)
    throw Error('동기화 중 패치가 변경되었습니다. 다음 동기화에서 다시 시도합니다.');
  const counts = {
    treeNodes: Object.keys(treeData.nodes).length,
    treeEdges: treeData.edges.length,
    releasedGems: gemsData.list.length,
    activeGems: gemsData.list.filter((g) => g.gemType === 'active').length,
    supportGems: gemsData.list.filter((g) => g.gemType === 'support').length,
    spiritGems: gemsData.list.filter((g) => g.gemType === 'spirit').length,
    uniques: uniquesList.length,
    builds: builds.length,
  };

  const diffNotes = [];
  if (prevMeta) {
    if (prevMeta.gameVersion !== gameVersion) {
      diffNotes.push(`게임 버전 변경: ${prevMeta.gameVersion} → ${gameVersion}`);
    }
    if (prevMeta.counts?.releasedGems !== counts.releasedGems) {
      diffNotes.push(`스킬/보조 젬 수: ${prevMeta.counts?.releasedGems} → ${counts.releasedGems}`);
    }
    if (prevMeta.counts?.uniques !== counts.uniques) {
      diffNotes.push(`고유 아이템 수: ${prevMeta.counts?.uniques} → ${counts.uniques}`);
    }
    if (diffNotes.length === 0) {
      diffNotes.push('인게임 공식 한국어 클라이언트 DB 기준 최신 동기화 완료');
    }
  } else {
    diffNotes.push(`초기 한글 인게임 데이터 동기화 완료 (PoE 2 v${gameVersion}, ${kst.dateStr} 기준)`);
  }

  const commitDates = [treeCommit.dateKst, repoeCommit.dateKst, pobCommit.dateKst].filter(Boolean).sort();
  const upstreamLatestDate = commitDates.length > 0 ? commitDates[commitDates.length - 1] : kst.dateStr;

  const syncEntry = {
    syncedAtKst: kst.dateTimeStr,
    gameVersion,
    upstreamLatestDate,
    summary: diffNotes.join(' · '),
  };

  const prevHistory = Array.isArray(prevMeta?.syncHistory) ? prevMeta.syncHistory : [];

  const poe2dbSourceMeta = {
    label: 'PoE2DB 한국어 (인게임 공식 번역 DB)',
    sha: `v${gameVersion}`,
    dateIso: now.toISOString(),
    dateKst: kst.dateStr,
    message: `한글 트리 ${Object.keys(treeKr?.nodes || {}).length}노드 · 한글 젬 ${poe2dbKrGems.length}종 · 한글 고유 ${poe2dbKrUniques.length}종 동기화`,
  };

  const meta = {
    gameVersion,
    expansionName: season==='1.0' ? 'Conquerors of Wraeclast (1.0 정식 출시 · 한글 클라이언트 기준)' : 'PoE 2 '+season,
    baselineDate: kst.dateStr,
    upstreamLatestDate,
    lastSyncAtKst: kst.dateTimeStr,
    sources: [poe2dbSourceMeta, treeCommit, repoeCommit, pobCommit],
    counts,
    referenceSites: REFERENCE_SITES,
    lastSyncDiff: diffNotes,
    syncHistory: [syncEntry, ...prevHistory].slice(0, 10),
  };

  await Promise.all([
    fs.writeFile(path.join(CACHE_DIR, 'meta-version.json'), JSON.stringify(meta, null, 2), 'utf8'),
    fs.writeFile(path.join(CACHE_DIR, 'passive-tree.json'), JSON.stringify(treeData), 'utf8'),
    fs.writeFile(path.join(CACHE_DIR, 'gems.json'), JSON.stringify(gemsData), 'utf8'),
    fs.writeFile(path.join(CACHE_DIR, 'uniques.json'), JSON.stringify(uniquesData), 'utf8'),
    fs.writeFile(path.join(CACHE_DIR, 'builds-resolved.json'), JSON.stringify(builds, null, 2), 'utf8'),
  ]);

  return { meta, tree: treeData, gems: gemsData, uniques: uniquesData, builds, fromCache: false,
    profiles };
}

export async function rebuildBuildsFromCache() {
  const [treeData, gemsData, uniquesData, prevBuilds] = await Promise.all([
    fs.readFile(path.join(CACHE_DIR, 'passive-tree.json'), 'utf8').then(JSON.parse),
    fs.readFile(path.join(CACHE_DIR, 'gems.json'), 'utf8').then(JSON.parse),
    fs.readFile(path.join(CACHE_DIR, 'uniques.json'), 'utf8').then(JSON.parse),
    fs.readFile(path.join(CACHE_DIR, 'builds-resolved.json'), 'utf8').then(JSON.parse),
  ]);

  const existingTreePathsByBuildId = Object.fromEntries(
    prevBuilds.map((b) => [b.id, b.treePath])
  );

  for (const def of BUILD_DEFINITIONS) {
    let tp = existingTreePathsByBuildId[def.id];
    if (!tp && def.mainPathTemplateId) {
      const template=existingTreePathsByBuildId[def.mainPathTemplateId];
      if (!template || template.startNodeId!==def.startNodeId) throw Error('Missing main path for '+def.id);
      tp={...template,ascStartId:def.ascStartId,ascendancyId:def.ascendancyId,ascNodeChoices:{},orderedAscNodes:[]};
    }
    if (!tp) continue;
    if (def.priorityNotables) {
      tp = prioritizeCachedNotables(treeData,tp,def);
      existingTreePathsByBuildId[def.id] = tp;
    }
    if (!existingTreePathsByBuildId[def.id] || !isAscendancyPathConnected(treeData, tp)) {
      const rerouted = rerouteAscendancyFromCache(treeData, def, gemsData);
      existingTreePathsByBuildId[def.id] = {
        ...tp,
        orderedAscNodes: rerouted.orderedAscNodes,
        ascNotables: rerouted.ascNotables,
        ascendancyGrantedSkills: rerouted.ascendancyGrantedSkills,
        validation: {
          ...tp.validation,
          ascPointCount: rerouted.ascPointCount,
          ascConnected: rerouted.ascConnected,
        },
      };
    }
  }

  const builds = resolveBuilds(null, gemsData, uniquesData, {
    existingTreePathsByBuildId,
    attrTree: treeData,
  });
  await fs.writeFile(
    path.join(CACHE_DIR, 'builds-resolved.json'),
    JSON.stringify(builds, null, 2),
    'utf8'
  );
  return { builds };
}
