// Exact PoE 2 Game-Engine Skill Type Compatibility & Semantic Validation

const META_INNER_ARCHETYPES = {
  'Ancestral Warrior Totem': ['Attack', 'Hit', 'Melee', 'Area', 'Slam', 'Physical', 'UsedByTotem', 'UsedByProxy'],
  'Hand of Chayula': ['Spell', 'AppliesCurse', 'Mark', 'Area', 'Duration', 'Triggered'],
  'Mortar Cannon': ['Attack', 'Hit', 'RangedAttack', 'Area', 'Projectile', 'Grenade', 'Cooldown', 'UsedByTotem', 'UsedByProxy'],
};

const AILMENT_SUPPORT_RE =
  /Ignite|Frostbite|Conduction|Searing Flame|Immolate|Biting Frost|Innervate|Ice Bite|Electrocute|Living Lightning|Overcharge|Overamplification|Freeze|Fire Exposure|Cold Exposure|Lightning Exposure|Wildfire|Frostfire|Stormfire|Elemental Confluence/i;
const BRUTALITY_RE = /\b(Brutality|Pure Brutality)\b/i;
const BRUTALITY_CONFLICT_SUP_RE =
  /Poison|Envenom|Corrosion|Deadly Poison|Bursting Plague|Ignite|Freeze|Elemental Armament|Attunement|Infusion|Chaos|Withering|Searing|Biting Frost|Blazing Critical/i;
const ELE_ARMAMENT_RE = /Elemental Armament/i;
const ELE_GAIN_SUP_RE = /Attunement|Infusion|Immolate|Innervate|Embitter|Biting|Added/i;

export function evalSkillTypeExpr(expr, typeSet, emptyResult = true) {
  if (!expr || expr.length === 0) return emptyResult;
  const stack = [];
  for (const tok of expr) {
    if (tok === 'NOT') {
      stack.push(!stack.pop());
    } else if (tok === 'AND') {
      const b = stack.pop();
      const a = stack.pop();
      stack.push(Boolean(a && b));
    } else if (tok === 'OR') {
      const b = stack.pop();
      const a = stack.pop();
      stack.push(Boolean(a || b));
    } else {
      stack.push(typeSet.has(tok));
    }
  }
  return stack.some(Boolean);
}

function ruleMatchesSkill(rule, types, minionTypes, isInherent) {
  if (rule.supportsGemsOnly && isInherent) return false;
  const tSet = new Set(types || []);
  const mSet = new Set(minionTypes || []);

  const okMain =
    evalSkillTypeExpr(rule.allowedTypes, tSet, true) &&
    !evalSkillTypeExpr(rule.excludedTypes, tSet, false);
  if (okMain) return true;

  if (mSet.size > 0) {
    const uSet = new Set([...tSet, ...mSet]);
    const excSet = new Set([...tSet, ...mSet, 'UsedByProxy']);
    const okMinion =
      evalSkillTypeExpr(rule.allowedTypes, uSet, true) &&
      !evalSkillTypeExpr(rule.excludedTypes, excSet, false);
    if (okMinion) return true;
  }
  return false;
}

export function checkSupportCompatibility(activeGem, supportGem, { isInherent = false } = {}) {
  const actSkills = activeGem?.activeSkillTypes;
  const supRules = supportGem?.supportRules;

  if (!Array.isArray(actSkills) || actSkills.length === 0 || !Array.isArray(supRules) || supRules.length === 0) {
    return { ok: true, unknown: true, isMetaFallback: false };
  }

  for (const rule of supRules) {
    for (const act of actSkills) {
      if (ruleMatchesSkill(rule, act.types, act.minionTypes, isInherent)) {
        return { ok: true, unknown: false, isMetaFallback: false };
      }
    }
  }

  // Check Meta skill inner socketed skill archetypes if applicable
  const metaArchetypes = [];
  if (Array.isArray(activeGem?.metaInnerAllowedTypes) && activeGem.metaInnerAllowedTypes.length > 0) {
    metaArchetypes.push(activeGem.metaInnerAllowedTypes);
  }
  if (activeGem?.nameEn && META_INNER_ARCHETYPES[activeGem.nameEn]) {
    metaArchetypes.push(META_INNER_ARCHETYPES[activeGem.nameEn]);
  }
  if (metaArchetypes.length > 0) {
    for (const rule of supRules) {
      for (const archTypes of metaArchetypes) {
        if (ruleMatchesSkill(rule, archTypes, [], false)) {
          return { ok: true, unknown: false, isMetaFallback: true };
        }
      }
    }
  }

  return {
    ok: false,
    unknown: false,
    isMetaFallback: false,
    reason: '인게임 스킬 타입(allowed_types/excluded_types) 조건 불일치',
  };
}

export function checkSkillLinkSemantics(activeGem, supportGems = []) {
  const conflicts = [];
  if (!activeGem) return conflicts;

  const seenIds = new Set();
  const seenFamilies = new Set();
  const supNamesEn = [];
  const supNamesKo = [];

  for (const sg of supportGems) {
    if (!sg) continue;
    const en = sg.nameEn || sg.nameKo || '';
    const ko = sg.nameKo || sg.nameEn || '';
    supNamesEn.push(en);
    supNamesKo.push(ko);

    if (sg.id && seenIds.has(sg.id)) {
      conflicts.push(`동일한 보조 젬 [${ko}]이(가) 중복 장착되었습니다.`);
    }
    if (sg.id) seenIds.add(sg.id);

    const family = en.replace(/\s+(I|II|III|IV|V)$/i, '').trim().toLowerCase();
    if (family && seenFamilies.has(family)) {
      conflicts.push(`같은 계열 보조 젬 [${ko}] 등급이 중복 장착되었습니다.`);
    }
    if (family) seenFamilies.add(family);
  }

  const activeTags = new Set((activeGem.tags || []).map((t) => t.toLowerCase()));
  const hasEleTag = activeTags.has('fire') || activeTags.has('cold') || activeTags.has('lightning');

  // 2. Elemental Focus + elemental ailment supports
  if (supNamesEn.some((n) => /Elemental Focus/i.test(n))) {
    const badAilments = supportGems
      .filter((s) => s && AILMENT_SUPPORT_RE.test(s.nameEn || ''))
      .map((s) => s.nameKo || s.nameEn);
    if (badAilments.length > 0) {
      conflicts.push(
        `[원소 집중]은 원소 상태 이상을 유발할 수 없게 하므로 상태 이상 보조 젬(${badAilments.join(', ')})과 충돌합니다.`
      );
    }
  }

  // 3. Brutality / Pure Brutality conflicts
  if (supNamesEn.some((n) => BRUTALITY_RE.test(n))) {
    const hasNonPhysTag =
      (activeTags.has('fire') || activeTags.has('cold') || activeTags.has('lightning') || activeTags.has('chaos')) &&
      !activeTags.has('physical');
    if (hasNonPhysTag) {
      conflicts.push(
        `[${activeGem.nameKo || activeGem.nameEn}]은(는) 순수 물리 스킬이 아니므로 [포악함/순수한 잔인성] 장착 시 원소/카오스 피해가 0이 됩니다.`
      );
    }
    const badPairs = supportGems
      .filter((s) => s && BRUTALITY_CONFLICT_SUP_RE.test(s.nameEn || ''))
      .map((s) => s.nameKo || s.nameEn);
    if (badPairs.length > 0) {
      conflicts.push(
        `[포악함/순수한 잔인성]은 물리 외 피해를 0으로 만들므로 (${badPairs.join(', ')}) 보조 젬과 모순됩니다.`
      );
    }
  }

  // 4. Elemental Armament on pure non-elemental skill (excluding Tempest Bell)
  if (
    supNamesEn.some((n) => ELE_ARMAMENT_RE.test(n)) &&
    !hasEleTag &&
    activeGem.nameEn !== 'Tempest Bell'
  ) {
    const hasEleGain = supNamesEn.some((n) => ELE_GAIN_SUP_RE.test(n));
    if (!hasEleGain) {
      conflicts.push(
        `[${activeGem.nameKo || activeGem.nameEn}]에 원소 태그나 원소 피해 부여 보조 젬이 없어 [원소 병기] 효율이 발생하지 않습니다.`
      );
    }
  }

  // 5. Concentrated Area + Magnified Area
  if (
    supNamesEn.some((n) => /Concentrated/i.test(n)) &&
    supNamesEn.some((n) => /Magnified/i.test(n))
  ) {
    conflicts.push('[범위 집중]과 [범위 확대]를 동시에 장착해 범위 증감이 서로 상쇄됩니다.');
  }

  // 6. Biting Frost + Freeze / Cold Exposure / Ice Bite
  if (supNamesEn.some((n) => /Biting Frost/i.test(n))) {
    const badFreeze = supportGems
      .filter((s) => s && /\b(Freeze|Deep Freeze|Cold Exposure|Ice Bite)\b/i.test(s.nameEn || ''))
      .map((s) => s.nameKo || s.nameEn);
    if (badFreeze.length > 0) {
      conflicts.push(
        `[살을 에는 서리]는 동결 축적을 차단하므로 동결 유발/연동 보조 젬(${badFreeze.join(', ')})과 충돌합니다.`
      );
    }
  }

  // 7. Battershout / Armour Implosion + Armour Explosion
  if (
    supNamesEn.some((n) => /Battershout|Armour Implosion/i.test(n)) &&
    supNamesEn.some((n) => /Armour Explosion/i.test(n))
  ) {
    conflicts.push(
      '[구타하는 고함/방어구 내파]는 스킬 자체의 방어구 파괴를 막으므로 [방어구 폭발]이 발동하지 않습니다.'
    );
  }

  // 8. Splinter Totem + Overabundance
  if (
    supNamesEn.some((n) => /Splinter Totem/i.test(n)) &&
    supNamesEn.some((n) => /Overabundance/i.test(n))
  ) {
    conflicts.push(
      '[파편 토템]은 최대 토템 수를 1기로 제한하므로 [과잉]의 한도 증가 효과가 무효화됩니다.'
    );
  }

  return conflicts;
}
