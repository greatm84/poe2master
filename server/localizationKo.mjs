// Official Korean localization helpers & stat/support cleaners for PoE 2 (v1.0)

export const CLASS_META_KO = {
  Warrior: { nameKo: '워리어', nameEn: 'Warrior', attr: 'STR', attrLabel: '근력', isNew10: false, classIndex: 6, startNodeId: '47175' },
  Ranger: { nameKo: '레인저', nameEn: 'Ranger', attr: 'DEX', attrLabel: '민첩', isNew10: false, classIndex: 2, startNodeId: '50459' },
  Witch: { nameKo: '위치', nameEn: 'Witch', attr: 'INT', attrLabel: '지능', isNew10: false, classIndex: 1, startNodeId: '54447' },
  Sorceress: { nameKo: '소서리스', nameEn: 'Sorceress', attr: 'INT', attrLabel: '지능', isNew10: false, classIndex: 7, startNodeId: '54447' },
  Mercenary: { nameKo: '머서너리', nameEn: 'Mercenary', attr: 'STR/DEX', attrLabel: '근력 · 민첩', isNew10: false, classIndex: 9, startNodeId: '50986' },
  Monk: { nameKo: '몽크', nameEn: 'Monk', attr: 'DEX/INT', attrLabel: '민첩 · 지능', isNew10: false, classIndex: 10, startNodeId: '44683' },
  Huntress: { nameKo: '헌트리스', nameEn: 'Huntress', attr: 'DEX', attrLabel: '민첩', isNew10: false, classIndex: 8, startNodeId: '50459' },
  Druid: { nameKo: '드루이드', nameEn: 'Druid', attr: 'STR/INT', attrLabel: '근력 · 지능', isNew10: false, classIndex: 11, startNodeId: '61525' },
  Shadow: { nameKo: '쉐도우', nameEn: 'Shadow', attr: 'DEX/INT', attrLabel: '민첩 · 지능', isNew10: true, classIndex: 4, startNodeId: '44683' },
  Duelist: { nameKo: '듀얼리스트', nameEn: 'Duelist', attr: 'STR/DEX', attrLabel: '근력 · 민첩', isNew10: true, classIndex: 3, startNodeId: '50986' },
};

export const ATTR_LABEL_KO = {
  STR: '근력',
  DEX: '민첩',
  INT: '지능',
  'STR/DEX': '근력 · 민첩',
  'DEX/INT': '민첩 · 지능',
  'STR/INT': '근력 · 지능',
};

export const CRAFTING_TYPE_KO = {
  Axe: '도끼',
  Bow: '활',
  Crossbow: '석궁',
  Dagger: '단검 및 덫',
  Elemental: '원소',
  Flail: '도리깨',
  Mace: '철퇴',
  Occult: '비술',
  Primal: '원시',
  Quarterstaff: '육척봉',
  Spear: '창',
  Sword: '검',
};

export const TAG_KO = {
  attack: '공격',
  spell: '주문',
  projectile: '투사체',
  area: '효과 범위',
  melee: '근접',
  slam: '강타',
  strike: '타격',
  channelling: '집중 유지',
  chaining: '연쇄',
  lightning: '번개',
  fire: '화염',
  cold: '냉기',
  chaos: '카오스',
  physical: '물리',
  minion: '소환수',
  totem: '토템',
  trap: '덫',
  curse: '저주',
  warcry: '함성',
  aura: '오라',
  herald: '전령',
  meta: '메타',
  duration: '지속시간',
  hazard: '위해 요소',
  shapeshift: '변신',
  bear: '곰',
  wolf: '늑대',
  spear: '창',
  bow: '활',
  crossbow: '석궁',
  quarterstaff: '육척봉',
  sword: '검',
  dagger: '단검',
  mace: '철퇴',
  strength: '근력',
  dexterity: '민첩',
  intelligence: '지능',
  buff: '버프',
  trigger: '발동',
  support: '보조',
  persistent: '유지형',
  payoff: '청산',
  detonator: '기폭 장치',
  repeatable: '반복 가능',
  grants_active_skill: '액티브 스킬',
  mark: '징표',
  banner: '깃발',
  travel: '이동',
  movement: '이동',
};

// Official Korean client fallback map (PoE2DB KR matched gems override this automatically)
export const GEM_NAME_KO = {
  'Rolling Slam': '몰려오는 강타',
  'Boneshatter': '뼈 박살',
  'Earthquake': '지진',
  'Earthshatter': '지면 분쇄',
  'Seismic Cry': '지진 함성',
  'Infernal Cry': '지옥불 함성',
  'Shockwave Totem': '충격파 토템',
  'Shield Charge': '방패 돌진',
  'Sunder': '산산조각',
  'Hammer of the Gods': '신들의 망치',
  'Herald of Ash': '재의 전령',
  'Scavenged Plating': '주운 판금',
  'Time of Need': '긴요한 시기',
  'Overwhelming Presence': '압도적인 존재감',
  'Lightning Arrow': '번개 화살',
  'Lightning Rod': '피뢰침',
  'Voltaic Mark': '전도성 징표',
  'Magnetic Salvo': '자성 포화',
  'Barrage': '연발 사격',
  'Wind Dancer': '바람의 무희',
  'Herald of Thunder': '천둥의 전령',
  'Ghost Dance': '혼의 춤',
  'Combat Frenzy': '전투 격분',
  'Essence Drain': '정수 흡수',
  'Contagion': '전염',
  'Unearth': '발굴',
  'Despair': '절망',
  'Dark Effigy': '어둠의 제웅',
  'Withering Presence': '고사시키는 존재',
  'Convalescence': '요양',
  'Blasphemy': '신성 모독',
  'Spark': '전기불꽃',
  'Flame Wall': '화염 벽',
  'Orb of Storms': '폭풍 보주',
  'Elemental Weakness': '원소 약화',
  'Mana Tempest': '마나 폭풍',
  'Frost Bomb': '서리 폭탄',
  'Ice Nova': '얼음 폭발',
  'Arctic Armour': '한기의 방어구',
  'Clarity I': '명상 I',
  'Archmage': '대마법사',
  'Cast on Elemental Ailment': '원소 상태 이상 시 시전',
  'Cast on Death': '사망 시 시전',
  'Cast on Freeze': '동결 시 시전',
  'Cast on Ignite': '점화 시 시전',
  'Cast on Shock': '감전 시 시전',
  'Shock Conduction': '감전 전도',
  'Permafrost Bolts': '영구 결빙 볼트',
  'Fragmentation Rounds': '파편 탄환',
  'High Velocity Rounds': '고속 탄환',
  'Siege Ballista': '공성 쇠뇌',
  'Herald of Ice': '얼음의 전령',
  'Ice Strike': '얼음 타격',
  'Tempest Bell': '폭풍의 종',
  'Tempest Flurry': '폭풍의 질풍',
  'Charged Staff': '충전 지팡이',
  'Falling Thunder': '떨어지는 천둥',
  'Flicker Strike': '점멸 타격',
  'Explosive Spear': '폭발 창',
  'Spear Stab': '창 찌르기',
  'Lightning Spear': '번개 창',
  'Disengage': '철수',
  'Primal Strikes': '원시 타격',
  'Furious Slam': '분개한 강타',
  'Volcano': '화산',
  'Maul': '사나운 발톱',
  'Entangle': '얽어매기',
  'Rampage': '광란',
  'Walking Calamity': '걸어다니는 대재난',
  'Barkskin': '껍질피부',
  'Poison Trap': '독 덫',
  'Cluster Trap': '집속 덫',
  'Freezing Trap': '동결의 덫',
  'Shrapnel Trap': '파편 덫',
  'Dart Traps': '화살침 덫',
  'Trail of Caltrops': '마름쇠의 발자취',
  'Herald of Plague': '역병의 전령',
  'Plague Bearer': '독성 운반자',
  'Bloodied Blade': '피 묻은 칼날',
  'Sand Scour': '모래 휩쓸기',
  'Rending Dash': '찢는 질주',
  'Perforate': '천공',
  'Arcane Parry': '비전 흘려보내기',
  'War Banner': '전쟁 깃발',
  'Herald of Blood': '피의 전령',
  'Eviscerate': '내장 적출',
};

export function translateGemName(nameEn) {
  if (!nameEn) return '';
  if (GEM_NAME_KO[nameEn]) return GEM_NAME_KO[nameEn];
  return nameEn;
}

export function normLookupKey(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]/g, '');
}

export function cleanStatLine(raw) {
  if (!raw) return '';
  return String(raw)
    // Replace [Token|표시명] or [Token] -> 표시명 / Token
    .replace(/\[([^|\]]+\|)?([^\]]+)\]/g, '$2')
    // Strip <underline>{...} or any <tag> markup while keeping inner text
    .replace(/<\/?[^>]+>/g, '')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const STAT_TRANSLATION_RULES = [
  [/(\d+)% increased Maximum Life|(\d+)% increased maximum Life/i, (m) => `최대 생명력 +${m[1] || m[2]}%`],
  [/\+(\d+) to maximum Life/i, (m) => `최대 생명력 +${m[1]}`],
  [/(\d+)% increased maximum Energy Shield/i, (m) => `최대 에너지 보호막 +${m[1]}%`],
  [/(\d+)% increased Armour/i, (m) => `방어도 +${m[1]}%`],
  [/(\d+)% increased Evasion Rating/i, (m) => `회피 +${m[1]}%`],
  [/(\d+)% increased Movement Speed/i, (m) => `이동 속도 +${m[1]}%`],
  [/(\d+)% increased Attack Speed/i, (m) => `공격 속도 +${m[1]}%`],
  [/(\d+)% increased Cast Speed/i, (m) => `시전 속도 +${m[1]}%`],
  [/(\d+)% increased Skill Speed/i, (m) => `스킬 속도 +${m[1]}%`],
  [/(\d+)% increased Lightning Damage/i, (m) => `번개 피해 +${m[1]}%`],
  [/(\d+)% increased Fire Damage/i, (m) => `화염 피해 +${m[1]}%`],
  [/(\d+)% increased Cold Damage/i, (m) => `냉기 피해 +${m[1]}%`],
  [/(\d+)% increased Chaos Damage/i, (m) => `카오스 피해 +${m[1]}%`],
  [/(\d+)% increased Physical Damage/i, (m) => `물리 피해 +${m[1]}%`],
  [/(\d+)% increased Projectile Damage/i, (m) => `투사체 피해 +${m[1]}%`],
  [/(\d+)% increased Spell Damage/i, (m) => `주문 피해 +${m[1]}%`],
  [/(\d+)% increased Area of Effect/i, (m) => `효과 범위 +${m[1]}%`],
  // Korean stat summary highlights (for official data_kr.json stats)
  [/생명력 최대치\s*(\d+)%\s*증가/, (m) => `생명력 최대치 +${m[1]}%`],
  [/생명력 최대치\s*\+(\d+)/, (m) => `생명력 최대치 +${m[1]}`],
  [/에너지 보호막 최대치\s*(\d+)%\s*증가/, (m) => `에너지 보호막 +${m[1]}%`],
  [/방어도\s*(\d+)%\s*증가/, (m) => `방어도 +${m[1]}%`],
  [/회피\s*(\d+)%\s*증가/, (m) => `회피 +${m[1]}%`],
  [/이동 속도\s*(\d+)%\s*증가/, (m) => `이동 속도 +${m[1]}%`],
  [/공격 속도\s*(\d+)%\s*증가/, (m) => `공격 속도 +${m[1]}%`],
  [/시전 속도\s*(\d+)%\s*증가/, (m) => `시전 속도 +${m[1]}%`],
  [/스킬 속도\s*(\d+)%\s*증가/, (m) => `스킬 속도 +${m[1]}%`],
  [/번개 피해\s*(\d+)%\s*증가/, (m) => `번개 피해 +${m[1]}%`],
  [/화염 피해\s*(\d+)%\s*증가/, (m) => `화염 피해 +${m[1]}%`],
  [/냉기 피해\s*(\d+)%\s*증가/, (m) => `냉기 피해 +${m[1]}%`],
  [/카오스 피해\s*(\d+)%\s*증가/, (m) => `카오스 피해 +${m[1]}%`],
  [/물리 피해\s*(\d+)%\s*증가/, (m) => `물리 피해 +${m[1]}%`],
  [/투사체 피해\s*(\d+)%\s*증가/, (m) => `투사체 피해 +${m[1]}%`],
  [/주문 피해\s*(\d+)%\s*증가/, (m) => `주문 피해 +${m[1]}%`],
  [/근접 피해\s*(\d+)%\s*증가/, (m) => `근접 피해 +${m[1]}%`],
  [/정신력\s*\+(\d+)/, (m) => `정신력 +${m[1]}`],
];

export function summarizeStatKo(raw) {
  const cleaned = cleanStatLine(raw);
  for (const [regex, fn] of STAT_TRANSLATION_RULES) {
    const m = cleaned.match(regex);
    if (m) return fn(m);
  }
  return null;
}

export function translateTagsKo(tags = []) {
  const seen = new Set();
  const out = [];
  for (const t of tags) {
    const ko = TAG_KO[String(t).toLowerCase()] || t;
    if (!seen.has(ko)) {
      seen.add(ko);
      out.push(ko);
    }
  }
  return out;
}

export function translateSupportTextKo(rawText, tagsKo = []) {
  if (!rawText) {
    return tagsKo.length > 0 ? `태그: ${tagsKo.join(' · ')}` : '';
  }
  let s = cleanStatLine(rawText);
  // Common PoE 2 support gem phrase translations for clean Korean UI
  const replacements = [
    [/Supports any skill that hits enemies,?/gi, '적에게 명중하는 모든 스킬을 보조하며,'],
    [/Supports Attacks you use yourself,?/gi, '직접 사용하는 공격 스킬을 보조하며,'],
    [/Supports Spells you cast yourself,?/gi, '직접 시전하는 주문 스킬을 보조하며,'],
    [/Supports Melee Attack Skills,?/gi, '근접 공격 스킬을 보조하며,'],
    [/Supports Projectile Skills,?/gi, '투사체 스킬을 보조하며,'],
    [/Supports Slam Skills,?/gi, '강타 스킬을 보조하며,'],
    [/Supports Curse Skills you cast yourself,?/gi, '직접 시전하는 저주 스킬을 보조하며,'],
    [/Supports Minion Skills,?/gi, '소환수 스킬을 보조하며,'],
    [/Supports Totem Skills,?/gi, '토템 스킬을 보조하며,'],
    [/Supports Skills that create Hazards,?/gi, '위해 요소를 생성하는 스킬을 보조하며,'],
    [/Supports Skills you use yourself,?/gi, '직접 사용하는 스킬을 보조하며,'],
    [/Supports any Skill,?/gi, '모든 스킬을 보조하며,'],
    [/Supported Skills deal (\d+)% more/gi, '보조 대상 스킬의 $1% 추가'],
    [/Supported Skills deal (\d+)% less/gi, '보조 대상 스킬의 $1% 감소된'],
    [/Supported Skills have (\d+)% more/gi, '보조 대상 스킬의 $1% 증폭된'],
    [/Supported Skills have (\d+)% increased/gi, '보조 대상 스킬의 $1% 증가된'],
    [/Supported Skills cost (\d+)% less Mana/gi, '보조 대상 스킬의 마나 소모 $1% 감폭'],
    [/Attack Speed/gi, '공격 속도'],
    [/Cast Speed/gi, '시전 속도'],
    [/Area of Effect/gi, '효과 범위'],
    [/Skill Effect Duration/gi, '스킬 효과 지속시간'],
    [/Physical Damage/gi, '물리 피해'],
    [/Lightning Damage/gi, '번개 피해'],
    [/Cold Damage/gi, '냉기 피해'],
    [/Fire Damage/gi, '화염 피해'],
    [/Chaos Damage/gi, '카오스 피해'],
    [/Elemental Damage/gi, '원소 피해'],
    [/Poison Damage/gi, '중독 피해'],
    [/Critical Hit Chance/gi, '치명타 확률'],
    [/Critical Damage Bonus/gi, '치명타 피해 보너스'],
    [/Cannot Support Triggered Skills\.?/gi, '발동되는 스킬은 보조할 수 없습니다.'],
    [/Cannot Support Channelling Skills\.?/gi, '집중 유지 스킬은 보조할 수 없습니다.'],
  ];
  for (const [rx, rep] of replacements) {
    s = s.replace(rx, rep);
  }
  return s;
}
