// Synergy Analyzer & Verifier for PoE 2 1.0 Gems, Spirit & Unique Items

import { translateTagsKo } from './localizationKo.mjs';
import { checkSkillLinkSemantics, checkSupportCompatibility } from './gemCompatibility.mjs';

const ELEMENT_TAGS = new Set(['fire', 'cold', 'lightning', 'chaos', 'physical']);
const MECHANIC_TAGS = new Set([
  'attack',
  'spell',
  'projectile',
  'area',
  'melee',
  'slam',
  'totem',
  'minion',
  'trap',
  'curse',
  'warcry',
  'chaining',
  'duration',
  'hazard',
  'shapeshift',
  'channelling',
]);

export function analyzeSynergy({
  gemsById,
  uniquesByName,
  activeGemId,
  supportGemIds = [],
  spiritGemIds = [],
  uniqueNames = [],
  characterLevel = 75,
}) {
  const activeGem = gemsById[activeGemId];
  if (!activeGem) {
    return {
      ok: false,
      error: '선택한 액티브 스킬 젬을 데이터베이스에서 찾을 수 없습니다.',
    };
  }

  const maxSupportSlots = characterLevel >= 65 ? 5 : characterLevel >= 45 ? 4 : characterLevel >= 26 ? 3 : 2;
  const baseSpiritBudget = characterLevel >= 55 ? 100 : characterLevel >= 35 ? 60 : characterLevel >= 12 ? 30 : 0;

  const activeTags = new Set((activeGem.tags || []).map((t) => t.toLowerCase()));
  const recSet = new Set(activeGem.recommendedSupports || []);

  const supportEvaluations = [];
  let officialMatchCount = 0;
  let tagSynergyCount = 0;
  let warningCount = 0;

  const attrTotals = {
    str: activeGem.requirementWeights?.strength || 0,
    dex: activeGem.requirementWeights?.dexterity || 0,
    int: activeGem.requirementWeights?.intelligence || 0,
  };

  for (const sid of supportGemIds) {
    const sg = gemsById[sid];
    if (!sg) continue;

    attrTotals.str += sg.requirementWeights?.strength || 0;
    attrTotals.dex += sg.requirementWeights?.dexterity || 0;
    attrTotals.int += sg.requirementWeights?.intelligence || 0;

    const isOfficialRec = recSet.has(sid);
    const sTags = (sg.tags || []).map((t) => t.toLowerCase()).filter((t) => t !== 'support');
    const sharedTags = sTags.filter((t) => activeTags.has(t));
    const textLower = `${sg.supportTextEn || ''} ${sg.supportText || ''}`.toLowerCase();

    // Exact RePoE2 engine compatibility + anti-synergy checks
    const conflicts = [];
    const compat = checkSupportCompatibility(activeGem, sg, { isInherent: Boolean(activeGem.isInherent) });
    if (!compat.ok) {
      conflicts.push('이 보조 젬은 현재 스킬의 인게임 태그/타입 조건과 맞지 않아 장착할 수 없습니다.');
    }
    if (activeTags.has('attack') && !activeTags.has('spell') && textLower.includes('supports spells') && !textLower.includes('attack')) {
      conflicts.push('이 보조 젬은 주문(Spell) 전용일 가능성이 높습니다.');
    }
    if (activeTags.has('spell') && !activeTags.has('attack') && textLower.includes('supports attacks') && !textLower.includes('spell')) {
      conflicts.push('이 보조 젬은 공격(Attack) 전용일 가능성이 높습니다.');
    }
    if (activeTags.has('projectile') === false && (sg.nameEn.includes('Chain') || sg.nameEn.includes('Fork') || sg.nameEn.includes('Pierce')) && !activeTags.has('chaining')) {
      conflicts.push('투사체/연쇄 태그가 없는 스킬에는 투사체 보조 효율이 낮습니다.');
    }

    let status = 'compatible';
    if (conflicts.length > 0) {
      status = 'warning';
      warningCount++;
    } else if (isOfficialRec) {
      status = 'official_synergy';
      officialMatchCount++;
    } else if (sharedTags.length > 0) {
      status = 'tag_synergy';
      tagSynergyCount++;
    }

    supportEvaluations.push({
      id: sg.id,
      nameEn: sg.nameEn,
      nameKo: sg.nameKo,
      color: sg.color,
      status,
      isOfficialRec,
      sharedTags: translateTagsKo(sharedTags),
      supportText: sg.supportText,
      conflicts,
    });
  }

  // Spirit check (typical PoE 2 spirit gems cost 30 each; Blasphemy/Archmage 60-100)
  let estimatedSpiritCost = 0;
  const spiritEvaluations = [];
  for (const spId of spiritGemIds) {
    const sp = gemsById[spId];
    if (!sp) continue;
    const cost = /archmage|blasphemy|cast on/i.test(sp.nameEn) ? 60 : 30;
    estimatedSpiritCost += cost;
    const spTags = (sp.tags || []).map((t) => t.toLowerCase());
    const overlap = spTags.filter((t) => activeTags.has(t) && (ELEMENT_TAGS.has(t) || MECHANIC_TAGS.has(t)));
    spiritEvaluations.push({
      id: sp.id,
      nameEn: sp.nameEn,
      nameKo: sp.nameKo,
      estimatedCost: cost,
      synergyTags: translateTagsKo(overlap),
    });
  }

  // Unique Item synergy check
  const uniqueEvaluations = [];
  let uniqueBonus = 0;
  for (const uName of uniqueNames) {
    const u = uniquesByName[uName];
    if (!u) continue;
    const modsText = (u.mods || []).join(' ').toLowerCase();
    const matchedKeywords = [];
    for (const t of activeTags) {
      if ((ELEMENT_TAGS.has(t) || MECHANIC_TAGS.has(t)) && modsText.includes(t)) {
        matchedKeywords.push(t);
      }
    }
    if (modsText.includes('spirit')) matchedKeywords.push('spirit');
    if (modsText.includes('all attributes')) matchedKeywords.push('attributes');
    if (matchedKeywords.length > 0) uniqueBonus += 6;

    uniqueEvaluations.push({
      name: u.name,
      nameKo: u.nameKo || u.name,
      baseType: u.baseTypeKo || u.baseType,
      itemClass: u.itemClassKo || u.itemClass,
      matchedTags: translateTagsKo([...new Set(matchedKeywords)]),
      mods: u.mods.slice(0, 6),
    });
  }

  const selectedSupportGems = supportGemIds.map((sid) => gemsById[sid]).filter(Boolean);
  const semanticConflicts = checkSkillLinkSemantics(activeGem, selectedSupportGems);

  // Score calculation (0 - 100)
  let score = 45;
  score += Math.min(30, officialMatchCount * 10);
  score += Math.min(15, tagSynergyCount * 6);
  score += Math.min(12, spiritEvaluations.filter((s) => s.synergyTags.length > 0).length * 6);
  score += Math.min(12, uniqueBonus);
  if (supportGemIds.length > maxSupportSlots) score -= 10;
  if (estimatedSpiritCost > baseSpiritBudget + 40) score -= 8;
  score -= warningCount * 12;
  score -= semanticConflicts.length * 8;
  score = Math.max(10, Math.min(100, score));

  const warnings = [];
  if (supportGemIds.length > maxSupportSlots) {
    warnings.push(`현재 설정 레벨(Lv.${characterLevel}) 기준 젬 소켓 최대치(${maxSupportSlots}링크)를 초과했습니다. 쥬얼러 오브가 필요합니다.`);
  }
  if (estimatedSpiritCost > baseSpiritBudget) {
    warnings.push(
      `예상 정신력 점유(${estimatedSpiritCost})가 캠페인 기본 정신력(${baseSpiritBudget})을 초과합니다. 목걸이/갑옷/셉터에서 추가 정신력(+${estimatedSpiritCost - baseSpiritBudget} 이상)을 확보하세요.`
    );
  }
  if (attrTotals.str > 0 && attrTotals.dex > 0 && attrTotals.int > 0) {
    warnings.push('근력·민첩·지능 3중 능력치 젬이 섞여 있어 목걸이/반지나 패시브 능력치 노드 보정이 필요할 수 있습니다.');
  }
  if (warningCount > 0) {
    warnings.push(`${warningCount}개의 보조 젬이 액티브 스킬 태그와 충돌할 수 있습니다. 아래 세부 검증 결과를 확인하세요.`);
  }
  for (const sc of semanticConflicts) {
    warnings.push(sc);
  }

  const recommendations = [];
  const existingSet = new Set(supportGemIds);
  for (const recId of activeGem.recommendedSupports || []) {
    if (!existingSet.has(recId) && gemsById[recId]) {
      recommendations.push({
        id: recId,
        nameEn: gemsById[recId].nameEn,
        nameKo: gemsById[recId].nameKo,
        color: gemsById[recId].color,
      });
      if (recommendations.length >= 5) break;
    }
  }

  return {
    ok: true,
    score,
    grade: score >= 90 ? 'S+' : score >= 80 ? 'S' : score >= 68 ? 'A' : score >= 55 ? 'B' : 'C',
    activeGem: {
      id: activeGem.id,
      nameEn: activeGem.nameEn,
      nameKo: activeGem.nameKo,
      color: activeGem.color,
      tagsKo: activeGem.tagsKo?.length ? activeGem.tagsKo : translateTagsKo(activeGem.tags || []),
      craftingTypes: activeGem.craftingTypes || [],
    },
    maxSupportSlots,
    baseSpiritBudget,
    estimatedSpiritCost,
    attributeBalance: attrTotals,
    supportEvaluations,
    spiritEvaluations,
    uniqueEvaluations,
    recommendedMissingSupports: recommendations,
    warnings,
  };
}
