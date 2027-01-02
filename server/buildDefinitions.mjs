// Flagship PoE 2 (1.0 Conquerors of Wraeclast) S-Tier Builds — Verified Korean Client Tiers & Inherent Skills
import { EXTRA_BUILDS_PART1 } from './buildsExtraPart1.mjs';
import { EXTRA_BUILDS_PART2 } from './buildsExtraPart2.mjs';

export const LEVEL_BRACKETS = [
  {
    id: 'act1',
    label: 'Lv. 1–15',
    subLabel: '1막 · 오감 영지',
    minLevel: 1,
    maxLevel: 15,
    defaultLevel: 2,
    mainPointsHint: '1~17 P',
    ascPoints: 0,
    supportSockets: 2,
    baseSpirit: 30,
    maxActiveTier: 5,
    maxSupportTier: 1,
    maxSpiritTier: 4,
    campaignMilestone: '까마귀종(+2 패시브), 우나의 류트(+2 패시브), 안개 속의 왕(+30 정신력 · 4등급 정신력 젬), 베이라(+10% 냉기 저항)',
  },
  {
    id: 'act2',
    label: 'Lv. 16–32',
    subLabel: '2막 · 1차 전직',
    minLevel: 16,
    maxLevel: 32,
    defaultLevel: 28,
    mainPointsHint: '18~38 P',
    ascPoints: 2,
    supportSockets: 3,
    baseSpirit: 30,
    maxActiveTier: 9,
    maxSupportTier: 2,
    maxSpiritTier: 8,
    campaignMilestone: '세케마의 시련(1차 전직 +2), 카발라(+2 패시브), 데샤르 편지(+2 패시브), 2등급 보조 젬 & 7~9등급 스킬 젬 해금',
  },
  {
    id: 'act3_4',
    label: 'Lv. 33–50',
    subLabel: '3–4막 · 2차 전직',
    minLevel: 33,
    maxLevel: 50,
    defaultLevel: 45,
    mainPointsHint: '39~60 P',
    ascPoints: 4,
    supportSockets: 3,
    baseSpirit: 60,
    maxActiveTier: 11,
    maxSupportTier: 3,
    maxSpiritTier: 8,
    campaignMilestone: '혼돈의 시련(2차 전직 +2), 거대 은빛주먹(+2 패시브), 3막 정신력 +30(총 60), 3등급 보조 젬 & 11등급 스킬 젬 해금',
  },
  {
    id: 'act5_6',
    label: 'Lv. 51–68',
    subLabel: '5–6막 · 3차 전직',
    minLevel: 51,
    maxLevel: 68,
    defaultLevel: 62,
    mainPointsHint: '61~82 P',
    ascPoints: 6,
    supportSockets: 4,
    baseSpirit: 100,
    maxActiveTier: 14,
    maxSupportTier: 4,
    maxSpiritTier: 14,
    campaignMilestone: '오리아스 캠페인 완주(기본 정신력 100), 13~14등급 스킬·정신력 젬 & 4등급 보조 젬 해금, 4보조 소켓(상급 쥬얼러)',
  },
  {
    id: 'endgame',
    label: 'Lv. 69–95+',
    subLabel: '엔드게임 · 4차 전직',
    minLevel: 69,
    maxLevel: 95,
    defaultLevel: 90,
    mainPointsHint: '83~115 P',
    ascPoints: 8,
    supportSockets: 5,
    baseSpirit: 100,
    maxActiveTier: 20,
    maxSupportTier: 5,
    maxSpiritTier: 20,
    campaignMilestone: '아틀라스 진입, 4차 전직(총 8P), 5보조 소켓(완벽한 쥬얼러 오브), 5등급 보조 젬 & 코어 고유 장비 완성',
  },
];

export const FLAGSHIP_BUILD_DEFINITIONS = [
  // =========================================================================
  // 1. WARRIOR — TITAN
  // =========================================================================
  {
    id: 'warrior-titan-slam',
    classId: 'Warrior',
    classNameKo: '워리어',
    classNameEn: 'Warrior',
    weaponTabKo: '철퇴',
    attr: 'STR',
    isNew10: false,
    classIndex: 6,
    startNodeId: '47175',
    ascendancyId: 'Warrior1',
    ascStartId: '32534',
    ascendancyNameKo: '타이탄',
    ascendancyNameEn: 'Titan',
    altAscendancyNote: '초반 저항 맞추기가 편한 방어형 스타터는 [스미스 오브 키타바] 전직도 매우 우수합니다.',
    archetypeBadgeKo: '대표 메타 · 물리 강타',
    tier: 'S',
    playstyleTags: ['물리 강타', '여진 연쇄', '기절·방어구 파괴', '초고내구'],
    ratings: { clear: 8, boss: 10, survival: 10, starterFriendly: 9 },
    buildTitleKo: '지면 분쇄 & 충격파 토템 타이탄',
    buildTitleEn: 'Earthshatter & Shockwave Totem Titan',
    attributePlan: {
      weights: { STR: 85, DEX: 15, INT: 0 },
      guideKo: '거인의 피 양손 철퇴 요구치와 최대 생명력을 위해 힘(85%) 최우선, 녹색 보조 젬(빠른 공격 등)용 소량 민첩(15%) 배분',
    },
    summaryKo:
      '1.0 패치에서도 흔들리지 않는 순수 물리 강타 최강자. [거인의 피] 핵심노드와 여진 증폭으로 보스를 기절시킨 뒤 [산산조각] 및 [신들의 망치]로 일격에 처치하는 압도적 파괴력과 생존력을 자랑합니다.',
    synergyPillars: [
      {
        title: '1. 기절 & 방어구 파괴 증폭 루프',
        detail: '[몰려오는 강타]·[지면 분쇄]로 적 기절 수치를 쌓고 [뼈 박살]/[방어구 폭발] 보조로 적의 물리 피해 감소를 완전히 뚫습니다.',
      },
      {
        title: '2. 지진 함성 + 여진 이중 폭발',
        detail: '[지진 함성]으로 강화된 강타가 지면 가시와 여진을 동시 폭발시켜 단일 보스 화력을 2.5배 이상 끌어올립니다.',
      },
      {
        title: '3. 충격파 토템 자동화 딜링',
        detail: '보스 패턴을 피하는 동안에도 [충격파 토템]이 지면 분쇄 가시를 대신 터뜨려 100% 딜 가동률을 유지합니다.',
      },
      {
        title: '4. 거대 방어도 & 생명력 방어막',
        detail: '타이탄 전직의 소형 패시브 50% 증폭으로 생명력·방어도·기절 역치를 극대화하고 [주운 판금]으로 물리 방어를 완성합니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'slam', weight: 16 },
        { term: 'two handed', weight: 12 },
        { term: 'mace', weight: 12 },
        { term: 'physical damage', weight: 11 },
        { term: 'area of effect', weight: 9 },
        { term: 'stun', weight: 9 },
        { term: 'armour', weight: 10 },
        { term: 'maximum life', weight: 12 },
        { term: 'totem', weight: 7 },
        { term: 'warcry', weight: 8 },
        { term: 'armour break', weight: 8 },
        { term: 'attack damage', weight: 8 },
        { term: 'strength', weight: 5 },
      ],
      avoidKeywords: ['energy shield', 'bow', 'crossbow', 'minion', 'chaos damage', 'spell damage', 'trap', 'wand'],
      keystoneTargets: ["Giant's Blood", 'Resolute Technique'],
    },
    ascendancyKeywords: ['hulking', 'aftershock', 'stun', 'life', 'armour', 'heavy'],
    basicSkillGuides: [
      {
        skillNameKo: '철퇴 타격',
        grantSourceKo: '철퇴 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요 · 여유 시 옵션',
        reasonKo: 'Lv.1부터 [몰려오는 강타]·[뼈 박살]로 사냥하므로 기본 평타에는 보조 젬을 넣지 말고 주력 스킬에 먼저 투자하세요. 극초반 마나가 마를 때만 남는 보조 젬을 임시로 활용하세요.',
        optionalSupports: ['빠른 공격 I', '격노 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [몰려오는 강타]와 [뼈 박살]을 먼저 각인해 기절 후 충격파 폭발로 사냥하세요. → Lv.6(3등급): [충격파 토템]과 [지옥불 함성]을 추가 각인합니다. → Lv.10(안개 속의 왕 +30 정신력): [재의 전령]을 켜고, Lv.14까지 1등급 보조 젬으로 2링크를 유지하세요.',
        skillLinks: [
          { role: 'Lv.1~ 주력 강타 (1등급)', sourceType: 'skill_gem', activeGem: '몰려오는 강타', supports: ['전쟁의 주먹 I'] },
          { role: 'Lv.1~ 기절 폭발 (1등급)', sourceType: 'skill_gem', activeGem: '뼈 박살', supports: ['범위 확대 I', '포악함 I'] },
          { role: 'Lv.6~ 보조 토템 (3등급)', sourceType: 'skill_gem', activeGem: '충격파 토템', supports: ['과잉 I'] },
          { role: 'Lv.6~ 화염 함성 (3등급)', sourceType: 'skill_gem', activeGem: '지옥불 함성', supports: ['지속시간 연장 I'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 4등급 정신력 젬 각인' },
        ],
        rotation: 'Lv.1~5: 몰려오는 강타 → 뼈 박살 | Lv.6+: 충격파 토템 + 지옥불 함성 → 몰려오는 강타 → 뼈 박살',
        gearAdvice: '물리 피해 #% 증가와 물리 피해 추가가 붙은 최신 레벨 양손 철퇴(또는 철퇴+방패)를 최우선 교체하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '2막 세케마의 시련(1차 전직)에서 타이탄을 선택하고, Lv.22(7등급) [지면 분쇄]와 Lv.31(9등급) [산산조각]을 순차 각인합니다.',
        skillLinks: [
          { role: '메인 강타 (7등급)', sourceType: 'skill_gem', activeGem: '지면 분쇄', supports: ['빠른 공격 I', '여진 I', '포악함 II'] },
          { role: '기폭 강타 (1등급)', sourceType: 'skill_gem', activeGem: '몰려오는 강타', supports: ['전쟁의 주먹 I', '기절 I'] },
          { role: '보스 토템 (3등급)', sourceType: 'skill_gem', activeGem: '충격파 토템', supports: ['과잉 I', '범위 확대 I'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '맵핑 시 잔여 몹 정리용 유지' },
        ],
        rotation: '충격파 토템 → 지면 분쇄 2회(가시 생성) → 몰려오는 강타로 가시 일괄 폭발',
        gearAdvice: '장갑·반지에서 공격 시 물리 피해 추가 + 이동 속도 15% 이상 군화를 챙기세요.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보 후 [주운 판금]을 추가하고, Lv.41(11등급) [지진 함성]을 각인해 여진 폭발력을 극대화합니다.',
        skillLinks: [
          { role: '메인 강타', sourceType: 'skill_gem', activeGem: '지면 분쇄', supports: ['빠른 공격 I', '여진 I', '포악함 II'] },
          { role: '보스 토템 연계', sourceType: 'skill_gem', activeGem: '충격파 토템', supports: ['과잉 I', '범위 확대 II', '긴급한 토템 I'] },
          { role: '함성 강화 (11등급)', sourceType: 'skill_gem', activeGem: '지진 함성', supports: ['구타하는 고함', '격노하는 함성'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '화염 폭발 유지' },
          { gem: '주운 판금', cost: 30, note: '적 방어구 파괴 시 중첩당 추가 방어도 획득 (총 60 정신력)' },
        ],
        rotation: '충격파 토템 2기 설치 → 지진 함성 → 지면 분쇄 난사로 가시 연쇄 폭발',
        gearAdvice: '[거인의 피] 핵심노드 대비 힘 수치를 넉넉히 확보하고 원소 저항 60%+ 유지하세요.',
      },
      {
        bracketId: 'act5_6',
        questFocus: '5–6막 오리아스 구간부터 Lv.52(13등급) [신들의 망치]와 4등급 보조 젬([묵직한 휘두르기], [빠른 공격 II])이 해금됩니다.',
        skillLinks: [
          { role: '메인 4보조', sourceType: 'skill_gem', activeGem: '산산조각', supports: ['빠른 공격 II', '묵직한 휘두르기', '전쟁의 주먹 I', '포악함 II'] },
          { role: '토템 시너지', sourceType: 'skill_gem', activeGem: '충격파 토템', supports: ['과잉 II', '범위 확대 II', '긴급한 토템 I', '기절 I'] },
          { role: '궁극기 일격 (13등급)', sourceType: 'skill_gem', activeGem: '신들의 망치', supports: ['전쟁의 주먹 I', '범위 집중', '포악함 II'] },
          { role: '함성 강화 (11등급)', sourceType: 'skill_gem', activeGem: '지진 함성', supports: ['구타하는 고함', '격노하는 함성'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '맵핑 클리어 가속' },
          { gem: '주운 판금', cost: 30, note: '고단 방어도 유지' },
          { gem: '긴요한 시기', cost: 30, note: '주기적 생명력 회복 & 저주/상태이상 해제' },
        ],
        rotation: '지진 함성 → 충격파 토템 → 산산조각 → 보스 기절 시 신들의 망치 투하',
        gearAdvice: '[거인의 피] 사용 시 목걸이/반지/투구에서 힘 +40 이상을 2~3부위 챙겨 양손 철퇴+방패 조합을 완성하세요.',
      },
      {
        bracketId: 'endgame',
        questFocus: '아틀라스 진입 및 4차 전직(8P) 완성. 5보조 소켓과 5등급 보조 젬 [중량]으로 티어 15+ 지도와 피나클 보스를 제압합니다.',
        skillLinks: [
          { role: '주력 5보조 강타', sourceType: 'skill_gem', activeGem: '산산조각', supports: ['빠른 공격 II', '묵직한 휘두르기', '전쟁의 주먹 I', '포악함 II', '중량'] },
          { role: '보조 토템', sourceType: 'skill_gem', activeGem: '충격파 토템', supports: ['과잉 II', '범위 확대 II', '긴급한 토템 I', '순수한 잔인성'] },
          { role: '보스 원콤기', sourceType: 'skill_gem', activeGem: '신들의 망치', supports: ['전쟁의 주먹 I', '중량', '범위 집중', '포악함 II'] },
          { role: '함성 강화 (11등급)', sourceType: 'skill_gem', activeGem: '지진 함성', supports: ['구타하는 고함', '격노하는 함성'] },
        ],
        spiritSetup: [
          { gem: '압도적인 존재감', cost: 30, note: '주변 적 기절/상태이상 한계치 대폭 감소' },
          { gem: '주운 판금', cost: 30, note: '물리 방어 극대화' },
          { gem: '긴요한 시기', cost: 30, note: '생존 유틸' },
        ],
        rotation: '압도적인 존재감 상시 → 지진 함성 → 토템 설치 → 산산조각 + 신들의 망치 마무리',
        gearAdvice: '물리 DPS 650+ 양손 철퇴 + 탑 방패([거인의 피] 조합). 카오스 저항 50%+ 필수.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (주무기)', baseType: '양손 철퇴 (대형 철퇴 / 광신도 대형망치)', priorityMods: ['물리 피해 #% 증가', '물리 피해 추가', '근접 스킬 레벨 +2~4', '공격 속도 #%'], runeOrCore: '철 룬 (물리 피해 %)', uniqueOptions: ["Hrimnor's Hymn", 'Brain Rattler'] },
      { slot: '보조무기 (방패)', baseType: '탑 방패 ([거인의 피] 활용 시 양손 무기+방패 가능)', priorityMods: ['막기 확률 #% 증가', '생명력 최대치', '방어도 #% 증가', '모든 원소 저항'], runeOrCore: '생명력 / 저항 룬', uniqueOptions: ['Svalinn', 'Oaksworn'] },
      { slot: '투구', baseType: '순수 방어도 판금 투구', priorityMods: ['생명력 최대치', '방어도', '힘', '원소/카오스 저항'], runeOrCore: '원소 저항 룬', uniqueOptions: ["Atziri's Disdain", 'Ezomyte Peak'] },
      { slot: '갑옷', baseType: '대형 판금 갑옷', priorityMods: ['높은 방어도 (1500+)', '생명력 최대치', '정신력 (+30~50)', '원소 저항'], runeOrCore: '방어도 % 영혼 핵', uniqueOptions: ["Kaom's Heart", 'Bramblejack'] },
      { slot: '장갑', baseType: '판금 건틀릿', priorityMods: ['공격 시 물리 피해 추가', '공격 속도', '생명력 최대치', '근접 스킬 레벨 +1~2'], runeOrCore: '공격 속도 / 저항 룬', uniqueOptions: ['Deathblow', "Atziri's Acuity"] },
      { slot: '장화', baseType: '판금 군화', priorityMods: ['이동 속도 25~35%', '생명력 최대치', '원소 저항 2줄', '힘'], runeOrCore: '이동/저항 룬', uniqueOptions: ['Birth of Fury'] },
      { slot: '목걸이', baseType: '태양 목걸이 / 별의 목걸이', priorityMods: ['근접 스킬 레벨 +2~3', '정신력', '생명력 최대치', '힘 / 모든 능력치'], runeOrCore: '성유 부여: 육중한 타격 / 분쇄의 선고', uniqueOptions: ['The Anvil', 'Astramentis'] },
      { slot: '반지', baseType: '철 반지 / 분광 반지', priorityMods: ['공격 시 물리 피해 추가', '생명력 최대치', '원소/카오스 저항', '힘'], runeOrCore: '—', uniqueOptions: ["Ming's Heart", "Thief's Torment"] },
      { slot: '허리띠', baseType: '무거운 허리띠 / 판금 허리띠', priorityMods: ['생명력 최대치', '방어도', '힘', '호신부 슬롯 +1~2'], runeOrCore: '기절/동결 면역 호신부', uniqueOptions: ['Headhunter', 'Ingenuity'] },
      { slot: '플라스크 & 호신부', baseType: '궁극의 생명력 플라스크 + 돌/해빙 호신부', priorityMods: ['즉시 회복 / 회복량 증가', '피격 시 기절·동결 방지 호신부'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },

  // =========================================================================
  // 2. RANGER — DEADEYE
  // =========================================================================
  {
    id: 'ranger-deadeye-la',
    classId: 'Ranger',
    classNameKo: '레인저',
    classNameEn: 'Ranger',
    weaponTabKo: '활',
    attr: 'DEX',
    isNew10: false,
    classIndex: 2,
    startNodeId: '50459',
    ascendancyId: 'Ranger1',
    ascStartId: '46990',
    ascendancyNameKo: '데드아이',
    ascendancyNameEn: 'Deadeye',
    altAscendancyNote: '독 화살 지속피해와 플라스크 유지를 원하면 [패스파인더] 전직도 매우 쾌적합니다.',
    archetypeBadgeKo: '0티어 · 번개 맵핑',
    tier: 'S+',
    playstyleTags: ['화면 전체 클리어', '투사체 연쇄', '고속 기동', '번개 폭딜'],
    ratings: { clear: 10, boss: 9, survival: 8, starterFriendly: 10 },
    buildTitleKo: '번개 화살 & 피뢰침 연쇄 데드아이',
    buildTitleEn: 'Lightning Arrow & Lightning Rod Deadeye',
    attributePlan: {
      weights: { DEX: 75, INT: 15, STR: 10 },
      guideKo: '활·투사체 정확도 및 녹색 스킬 젬용 민첩(75%) 최우선, 파란/붉은 보조 젬(자극·원소 병기 등)용 지능(15%)·힘(10%) 배분',
    },
    summaryKo:
      'PoE 2 1.0 최고의 맵핑 속도와 스타터 안정성을 겸비한 0티어 원거리 빌드. 1레벨부터 [번개 화살]과 [피뢰침] 핵심 2종이 모두 열려 있어 초반부터 끝까지 매끄럽게 성장합니다.',
    synergyPillars: [
      {
        title: '1. 피뢰침 × 번개 화살 공명 폭격',
        detail: '바닥에 꽂힌 [피뢰침]에 [번개 화살]이 명중할 때마다 화살이 튕기며 연쇄 번개 폭발을 추가 유발해 단일 보스 DPS를 폭증시킵니다.',
      },
      {
        title: '2. 데드아이 순풍 + 추가 투사체',
        detail: '이동·공격 시 쌓이는 순풍으로 스킬 속도와 회피를 크게 높이고, 전직 추가 투사체를 무료로 얻어 겹딜을 냅니다.',
      },
      {
        title: '3. 천둥의 전령 & 전도성 징표 시너지',
        detail: '감전된 적 처치 시 [천둥의 전령]이 연쇄 낙뢰를 떨어뜨려 잔여 무리를 자동 정리합니다.',
      },
      {
        title: '4. 바람의 무희 + 혼의 춤 생존 레이어',
        detail: '높은 회피와 소량의 에너지 보호막을 결합해 원거리 피격 1~2방을 확실히 흡수합니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'lightning damage', weight: 15 },
        { term: 'projectile', weight: 14 },
        { term: 'bow', weight: 14 },
        { term: 'attack speed', weight: 11 },
        { term: 'elemental damage', weight: 10 },
        { term: 'shock', weight: 9 },
        { term: 'evasion', weight: 9 },
        { term: 'movement speed', weight: 10 },
        { term: 'chain', weight: 8 },
        { term: 'pierce', weight: 6 },
        { term: 'penetration', weight: 8 },
        { term: 'accuracy', weight: 5 },
      ],
      avoidKeywords: ['two handed', 'mace', 'slam', 'totem', 'minion', 'armour', 'spell damage', 'warcry'],
      keystoneTargets: ['Acrobatics'],
    },
    ascendancyKeywords: ['projectile', 'tailwind', 'gathering', 'frenzy', 'mark', 'far shot'],
    basicSkillGuides: [
      {
        skillNameKo: '활 사격',
        grantSourceKo: '활 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요 · 여유 시 옵션',
        reasonKo: 'Lv.1부터 [번개 화살]과 [피뢰침]을 바로 사용하므로 기본 [활 사격]에는 보조 젬을 투자할 필요가 없습니다. 초반 마나 절약용으로 가끔 쓸 때만 남는 보조 젬을 옵션으로 끼우세요.',
        optionalSupports: ['빠른 공격 I', '약점 찾기'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [번개 화살]과 [피뢰침] 핵심 2스킬이 시작부터 바로 열립니다. 보스 발밑에 피뢰침을 2~3발 꽂고 번개 화살로 때리세요. → Lv.10(+30 정신력): [바람의 무희] 활성화 → Lv.14(5등급): [연발 사격] 각인.',
        skillLinks: [
          { role: 'Lv.1~ 맵핑 주력 (1등급)', sourceType: 'skill_gem', activeGem: '번개 화살', supports: ['빠른 공격 I', '번개 조율'] },
          { role: 'Lv.1~ 보스 기폭제 (1등급)', sourceType: 'skill_gem', activeGem: '피뢰침', supports: ['다중 사격 I', '원소 병기 I'] },
          { role: 'Lv.14~ 폭딜 버프 (5등급)', sourceType: 'skill_gem', activeGem: '연발 사격', supports: ['효율 I', '영속적인 충전'] },
        ],
        spiritSetup: [
          {
            gem: '바람의 무희',
            cost: 30,
            note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 4등급 정신력 젬 각인',
            supportPolicy: 'optional',
            supportBadgeKo: '여유 시 옵션 (추가 정신력 0)',
            supports: ['Pin', '궁지 탈출'],
            supportNote: '주력 스킬 링크를 먼저 맞춘 뒤, 남는 1등급 보조 젬으로 추가 정신력 0인 [고정]·[궁지 탈출]을 끼우면 근접 반격 생존력이 올라갑니다. 단, [활력 I]·[명상 I]·[정밀함 I] 같은 유지형 버프 보조 젬은 추가 정신력이 필요하므로 기본 정신력 30 구간에서는 아직 넣지 마세요.',
          },
        ],
        rotation: '일반 몹: 번개 화살 난사 | 보스: 피뢰침 3발 설치 → (Lv.14+ 연발 사격) → 번개 화살 연사',
        gearAdvice: '쌍현궁(Dualstring Bow) 베이스나 번개/냉기 피해가 붙은 활과 화살통을 최우선 착용하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '2막 1차 전직(데드아이)으로 순풍 노드를 찍고, Lv.22(7등급) [전도성 징표]와 2등급 보조 젬([연쇄 II], [죽음의 징표 I])을 연결합니다.',
        skillLinks: [
          { role: '맵핑 주력', sourceType: 'skill_gem', activeGem: '번개 화살', supports: ['빠른 공격 I', '번개 조율', '연쇄 II'] },
          { role: '보스 피뢰침', sourceType: 'skill_gem', activeGem: '피뢰침', supports: ['다중 사격 II', '번개 조율', '원소 병기 II'] },
          { role: '보스 징표 (7등급)', sourceType: 'skill_gem', activeGem: '전도성 징표', supports: ['지속시간 연장 I', '죽음의 징표 I'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '감전 처치 시 자동 낙뢰 (생존 필요 시 바람의 무희 유지)' },
        ],
        rotation: '보스에 전도성 징표 → 피뢰침 깔기 → 번개 화살 집중 사격',
        gearAdvice: '쌍현궁(추가 화살 +1) + 반지·장갑 번개 피해 추가 확보.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [천둥의 전령] + [바람의 무희] 동시 운용! 2차 전직으로 추가 투사체 노드를 찍고 3등급 보조 젬 [원소 집중]을 활용합니다.',
        skillLinks: [
          { role: '맵핑 주력', sourceType: 'skill_gem', activeGem: '번개 화살', supports: ['빠른 공격 I', '번개 조율', '자극'] },
          { role: '보스 피뢰침', sourceType: 'skill_gem', activeGem: '피뢰침', supports: ['다중 사격 II', '원소 병기 II', '범위 집중'] },
          { role: '폭딜 버프', sourceType: 'skill_gem', activeGem: '연발 사격', supports: ['효율 I', '재사용 대기시간 회복 I'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '팩 클리어 연쇄 낙뢰' },
          { gem: '바람의 무희', cost: 30, note: '회피 버프 & 근접 반격' },
        ],
        rotation: '피뢰침 3회 → 연발 사격 → 번개 화살 집중 사격',
        gearAdvice: '이동 속도 20%+ 장화, 화살통에 공격 속도 + 투사체 속도 + 번개 피해 추가 챙기기.',
      },
      {
        bracketId: 'act5_6',
        questFocus: '5–6막 오리아스 진입 후 4보조 소켓 및 4등급 보조 젬([빠른 공격 II])과 Lv.52(13등급) [자성 포화]가 열립니다!',
        skillLinks: [
          { role: '주력 4보조', sourceType: 'skill_gem', activeGem: '번개 화살', supports: ['빠른 공격 II', '번개 조율', '자극', '전압'] },
          { role: '보스 4보조', sourceType: 'skill_gem', activeGem: '피뢰침', supports: ['다중 사격 II', '원소 병기 II', '범위 집중', '전기 처형'] },
          { role: '피뢰침 기폭 (13등급)', sourceType: 'skill_gem', activeGem: '자성 포화', supports: ['범위 확대 II', '전압', '원소 집중'] },
          { role: '보스 징표 (7등급)', sourceType: 'skill_gem', activeGem: '전도성 징표', supports: ['지속시간 연장 I', '죽음의 징표 I'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '연쇄 낙뢰 유지' },
          { gem: '바람의 무희', cost: 30, note: '회피 레이어' },
          { gem: '혼의 춤', cost: 30, note: '회피 기반 에너지 보호막 즉시 회복' },
        ],
        rotation: '전도성 징표 → 피뢰침 설치 → 번개 화살 3~4회 → 자성 포화로 남은 피뢰침 일괄 기폭',
        gearAdvice: '원소 저항 75% 캡 및 갑옷/투구 회피+에너지 보호막 복합 장비 착용.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) + 4차 전직 완성. [곡예] 핵심노드와 5등급 보조 젬 [중량]으로 아틀라스를 고속 정복합니다.',
        skillLinks: [
          { role: '종결 5보조 맵핑', sourceType: 'skill_gem', activeGem: '번개 화살', supports: ['빠른 공격 II', '번개 조율', '자극', '원소 병기 II', '연쇄 II'] },
          { role: '종결 5보조 보스', sourceType: 'skill_gem', activeGem: '피뢰침', supports: ['다중 사격 II', '번개 조율', '범위 집중', '전기 처형', '중량'] },
          { role: '기폭 & 버프', sourceType: 'skill_gem', activeGem: '자성 포화', supports: ['범위 확대 II', '전압', '원소 집중'] },
          { role: '폭딜 버프', sourceType: 'skill_gem', activeGem: '연발 사격', supports: ['효율 I', '재사용 대기시간 회복 I'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '필수 클리어 오라' },
          { gem: '바람의 무희', cost: 30, note: '곡예 시너지 회피' },
          { gem: '혼의 춤', cost: 30, note: '일격사 방지 ES 회복' },
        ],
        rotation: '이동하며 번개 화살 원버튼 맵핑 | 보스 시 연발 사격 → 피뢰침 → 번개 화살/자성 포화',
        gearAdvice: '원소 피해 3줄 + 공격 속도 + 추가 화살(+1~2) 쌍현궁. 고유 반지 [도둑의 고통]으로 마나·생명력 무한 수급 가능.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (활)', baseType: '쌍현궁 (쌍둥이 활 / 제미니 활)', priorityMods: ['번개/냉기/물리 피해 추가', '원소 피해 #% 증가', '공격 속도 #% 증가', '투사체 스킬 레벨 +2~4'], runeOrCore: '번개 피해 / 물리 % 룬', uniqueOptions: ['Widowhail', 'Quill Rain'] },
      { slot: '보조무기 (화살통)', baseType: '넓은촉 / 준비된 화살통', priorityMods: ['공격 시 번개/물리 피해 추가', '활 스킬 피해 #%', '투사체 속도', '공격 속도'], runeOrCore: '—', uniqueOptions: ["Asphyxia's Wrath"] },
      { slot: '투구', baseType: '회피/에너지 보호막 복합 투구', priorityMods: ['생명력 최대치', '회피 & 에너지 보호막', '원소 저항', '정확도 / 민첩'], runeOrCore: '저항 룬', uniqueOptions: ["Starkonja's Head", 'The Vertex'] },
      { slot: '갑옷', baseType: '회피/ES 복합 갑옷', priorityMods: ['회피 900+ & ES 250+', '생명력 최대치', '정신력 (+30~50)', '저항 2줄'], runeOrCore: '방어/저항 룬', uniqueOptions: ['Queen of the Forest', "Hyrri's Ire"] },
      { slot: '장갑', baseType: '회피 건틀릿', priorityMods: ['공격 시 번개 피해 추가', '공격 속도 #%', '생명력 최대치', '원소 저항'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Hand of Wisdom and Action', "Painter's Servant"] },
      { slot: '장화', baseType: '회피 장화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '회피', '저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Wake of Destruction'] },
      { slot: '목걸이', baseType: '태양 / 호박 / 비취 목걸이', priorityMods: ['투사체 스킬 레벨 +2~3', '정신력', '생명력 최대치 / ES', '원소 피해'], runeOrCore: '성유 부여: 번개의 신속함 / 심장 관통', uniqueOptions: ['Choir of the Storm', 'Astramentis'] },
      { slot: '반지', baseType: '토파즈 / 루비 / 분광 반지', priorityMods: ['공격 시 번개/냉기 피해 추가', '번개 피해 #%', '생명력 최대치', '적 처치 시 마나 획득'], runeOrCore: '—', uniqueOptions: ["Thief's Torment", 'Call of the Brotherhood'] },
      { slot: '허리띠', baseType: '세공 / 다용도 허리띠', priorityMods: ['생명력 최대치', '원소 저항', '플라스크 충전', '호신부 슬롯'], runeOrCore: '동결/감전/기절 방지 호신부', uniqueOptions: ['Headhunter', 'Ingenuity'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크 + 해빙 호신부', priorityMods: ['처치 시 충전 회복', '마나 즉시/고속 회복'], runeOrCore: '—', uniqueOptions: ['Melting Maelstrom'] },
    ],
  },

  // =========================================================================
  // 3. WITCH — LICH
  // =========================================================================
  {
    id: 'witch-lich-chaos',
    classId: 'Witch',
    classNameKo: '위치',
    classNameEn: 'Witch',
    weaponTabKo: '비술',
    attr: 'INT',
    isNew10: false,
    classIndex: 1,
    startNodeId: '54447',
    ascendancyId: 'Witch3',
    ascStartId: '23710',
    ascendancyNameKo: '리치',
    ascendancyNameEn: 'Lich',
    altAscendancyNote: '순수 소환수([해골 방화범]/지옥사냥개) 플레이를 원하면 [인퍼널리스트] 전직이 최상급 대안입니다.',
    archetypeBadgeKo: '대표 스타터 · 카오스 DoT',
    tier: 'S',
    playstyleTags: ['카오스 지속피해', '전염 연쇄 확산', '초저예산 스타터', '에너지 보호막'],
    ratings: { clear: 9, boss: 8, survival: 9, starterFriendly: 10 },
    buildTitleKo: '정수 흡수 & 전염 카오스 지속피해 리치',
    buildTitleEn: 'Essence Drain & Contagion Chaos DoT Lich',
    attributePlan: {
      weights: { INT: 85, DEX: 10, STR: 5 },
      guideKo: '카오스 주문 젬·에너지 보호막·마나통 확보를 위해 지능(85%) 집중, 녹색/붉은 보조 젬용 민첩(10%)·힘(5%) 소량 보충',
    },
    summaryKo:
      '장비 의존도가 거의 제로에 가까워 시즌 첫 캐릭터로 가장 안전한 1.0 정석 스타터. 1~5레벨에는 [전염]과 [발굴]·[해골 저격수]로 밀고, Lv.6(3등급 젬)에 [정수 흡수]가 열리면 카오스 역병 연쇄가 완성됩니다.',
    synergyPillars: [
      {
        title: '1. 전염 + 정수 흡수 연쇄 확산',
        detail: '[전염]에 걸린 적이 [정수 흡수] 지속피해로 사망하면 두 디버프가 주변 모든 적에게 동시 전이되어 한 번의 시전으로 무리를 몰살합니다.',
      },
      {
        title: '2. 어둠의 제웅 다중 투사체 폭격',
        detail: '대상에 걸린 카오스 디버프(전염·정수 흡수·절망·위축) 개수만큼 [어둠의 제웅]이 자동 투사체를 발사해 단일 보스 화력을 책임집니다.',
      },
      {
        title: '3. 리치 전직 불경한 권능 & 처치 폭발',
        detail: '리치의 어둠 마력 증폭과 저주받은 적 사망 시 카오스 폭발 노드가 합쳐져 전염 사냥 속도를 극대화합니다.',
      },
      {
        title: '4. 고사시키는 존재 + 신성 모독 오라',
        detail: '주변 적에게 자동 위축(받는 카오스 피해 증가)과 [절망] 저주를 오라로 깔아 별도 조작 없이 딜이 1.6배 상승합니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'chaos damage', weight: 18 },
        { term: 'damage over time', weight: 14 },
        { term: 'spell damage', weight: 12 },
        { term: 'cast speed', weight: 10 },
        { term: 'curse', weight: 9 },
        { term: 'energy shield', weight: 12 },
        { term: 'skill effect duration', weight: 8 },
        { term: 'mana regeneration', weight: 8 },
        { term: 'wither', weight: 11 },
        { term: 'intelligence', weight: 5 },
      ],
      avoidKeywords: ['attack speed', 'bow', 'mace', 'slam', 'bleed', 'armour', 'critical hit', 'two handed'],
      keystoneTargets: ['Chaos Inoculation', 'Eldritch Battery'],
    },
    ascendancyKeywords: ['chaos', 'unholy', 'curse', 'explode', 'phylactery', 'energy shield'],
    basicSkillGuides: [
      {
        skillNameKo: '마법봉·지팡이 기본 주문',
        grantSourceKo: '마법봉/지팡이 장착 시 기본 부여',
        policy: 'do_not_slot',
        badgeKo: '보조 젬 불필요',
        reasonKo: '[전염] + [정수 흡수] 콤보가 1레벨부터 핵심이므로 무기 기본 공격 스킬에는 보조 젬을 넣지 말고 주력 카오스 주문에 먼저 투자하세요.',
        optionalSupports: [],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [전염]과 [발굴](또는 [해골 저격수])을 각인해 초반을 밀어주세요. → Lv.6(3등급): 주력기 [정수 흡수]가 해금되자마자 각인해 전염+정수 흡수 연쇄를 완성합니다. → Lv.10(+30 정신력): [고사시키는 존재] 각인.',
        skillLinks: [
          { role: 'Lv.1~ 확산 디버프 (1등급)', sourceType: 'skill_gem', activeGem: '전염', supports: ['범위 확대 I', '불경'] },
          { role: 'Lv.1~ 초반 소환수 (1등급)', sourceType: 'skill_gem', activeGem: '발굴', supports: ['포악함 I'] },
          { role: 'Lv.6~ 메인 지속피해 (3등급)', sourceType: 'skill_gem', activeGem: '정수 흡수', supports: ['고통 격화 I', '제어된 파괴'] },
        ],
        spiritSetup: [
          { gem: '고사시키는 존재', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 4등급 정신력 젬 각인' },
        ],
        rotation: 'Lv.1~5: 전염 → 발굴/소환수 처치 | Lv.6+: 전염 → 정수 흡수 발사 → 전파 중 무빙',
        gearAdvice: '+1~2 카오스 주문 스킬 레벨이 붙은 마법봉이나 지팡이를 상점에서 수시로 확인하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '2막 세케마의 시련에서 리치 전직을 열고, Lv.31(9등급)에 핵심 보스 토템 [어둠의 제웅]과 카오스 저주 [절망]을 각인합니다.',
        skillLinks: [
          { role: '메인 지속피해', sourceType: 'skill_gem', activeGem: '정수 흡수', supports: ['고통 격화 I', '제어된 파괴', '연쇄 II'] },
          { role: '확산기', sourceType: 'skill_gem', activeGem: '전염', supports: ['범위 확대 I', '지속시간 연장 I', '빠른 시전 I'] },
          { role: '보스 토템 (9등급)', sourceType: 'skill_gem', activeGem: '어둠의 제웅', supports: ['과잉 I', '빠른 시전 I', '제어된 파괴'] },
          { role: '카오스 저주', sourceType: 'skill_gem', activeGem: '절망', supports: [] },
        ],
        spiritSetup: [
          { gem: '고사시키는 존재', cost: 30, note: '위축 중첩 오라' },
        ],
        rotation: '전염 → 정수 흡수 → 어둠의 제웅 소환 (Lv.31 이후 절망 저주 추가)',
        gearAdvice: '에너지 보호막(ES) 방어구와 시전 속도 + 카오스 피해 반지/마법봉 챙기기.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [고사시키는 존재] + [요양]을 동시 운용하고, 3등급 보조 젬 [원소 집중]/[범위 확대 II]를 활용합니다.',
        skillLinks: [
          { role: '메인 지속피해', sourceType: 'skill_gem', activeGem: '정수 흡수', supports: ['고통 격화 I', '제어된 파괴', '연쇄 II'] },
          { role: '보스 주력 토템', sourceType: 'skill_gem', activeGem: '어둠의 제웅', supports: ['과잉 I', '빠른 시전 I', '제어된 파괴'] },
          { role: '확산기', sourceType: 'skill_gem', activeGem: '전염', supports: ['범위 확대 II', '지속시간 연장 I'] },
          { role: '카오스 저주', sourceType: 'skill_gem', activeGem: '절망', supports: [] },
        ],
        spiritSetup: [
          { gem: '고사시키는 존재', cost: 30, note: '보스 딜 핵심 위축 오라' },
          { gem: '요양', cost: 30, note: '위기 시 에너지 보호막 즉시 재생 트리거' },
        ],
        rotation: '전염 + 정수 흡수 → 절망 → 어둠의 제웅 2기 소환 후 무빙 회피',
        gearAdvice: '어둠의 제웅 투사체 수를 늘리기 위해 디버프 지속시간과 시전 속도를 맞추세요.',
      },
      {
        bracketId: 'act5_6',
        questFocus: '5–6막부터 4보조 소켓 & 4등급 보조 젬([빠른 시전 II]) 적용 및 [신성 모독]에 [절망] 저주를 넣어 오라화합니다.',
        skillLinks: [
          { role: '주력 4보조', sourceType: 'skill_gem', activeGem: '정수 흡수', supports: ['고통 격화 I', '제어된 파괴', '연쇄 II', '빠른 시전 II'] },
          { role: '보스 4보조 토템', sourceType: 'skill_gem', activeGem: '어둠의 제웅', supports: ['과잉 I', '빠른 시전 II', '제어된 파괴', '지속시간 연장 I'] },
          { role: '확산기', sourceType: 'skill_gem', activeGem: '전염', supports: ['범위 확대 II', '지속시간 연장 I', '효율 I'] },
          { role: '신성 모독에 장착', socketedIn: '신성 모독', sourceType: 'skill_gem', activeGem: '절망', supports: [] },
        ],
        spiritSetup: [
          { gem: '신성 모독', cost: 60, note: '절망 저주 연결하여 상시 저주 오라화' },
          { gem: '고사시키는 존재', cost: 30, note: '위축 오라 유지 (총 90 정신력)' },
        ],
        rotation: '전염 → 정수 흡수 → (정예/보스) 어둠의 제웅 소환',
        gearAdvice: 'ES 2,500+ 확보를 위해 갑옷·투구·집중구에 높은 에너지 보호막 옵션을 집중하세요.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & [카오스 면역] 핵심노드 전환 검토. 4차 전직 완성으로 무한 지속 생존형 리치를 완성합니다.',
        skillLinks: [
          { role: '종결 5보조', sourceType: 'skill_gem', activeGem: '정수 흡수', supports: ['고통 격화 I', '제어된 파괴', '연쇄 II', '빠른 시전 II', '효율 I'] },
          { role: '종결 5보조 토템', sourceType: 'skill_gem', activeGem: '어둠의 제웅', supports: ['과잉 I', '빠른 시전 II', '제어된 파괴', '지속시간 연장 I', '범위 집중'] },
          { role: '확산기', sourceType: 'skill_gem', activeGem: '전염', supports: ['범위 확대 II', '지속시간 연장 I', '효율 I'] },
          { role: '신성 모독에 장착', socketedIn: '신성 모독', sourceType: 'skill_gem', activeGem: '절망', supports: [] },
        ],
        spiritSetup: [
          { gem: '신성 모독', cost: 60, note: '절망 저주 오라' },
          { gem: '고사시키는 존재', cost: 30, note: '위축 오라' },
          { gem: '요양', cost: 30, note: '목걸이/갑옷 정신력 추가 확보 시 비상 ES 회복' },
        ],
        rotation: '전염 + 정수 흡수 1세트 후 어둠의 제웅 2개 유지하며 안정적 아틀라스 공략',
        gearAdvice: '카오스 주문 스킬 +4~5 마법봉 & 집중구(+2 주문 레벨), ES 5,000+ 세팅 시 피나클 보스 안정 클리어.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (마법봉)', baseType: '말라버린 마법봉 / 뼈 마법봉', priorityMods: ['카오스 주문 스킬 레벨 +3~5', '주문 피해 #%', '카오스 피해 #%', '시전 속도 #%'], runeOrCore: '주문 피해 / 시전 속도 룬', uniqueOptions: ['Sanguine Diviner', 'The Wicked Quill'] },
      { slot: '보조무기 (집중구)', baseType: '에너지 보호막 집중구', priorityMods: ['모든 주문 스킬 레벨 +2', '에너지 보호막 최대치', '주문/카오스 피해', '시전 속도'], runeOrCore: 'ES % 룬', uniqueOptions: ['Rathpith Globe', 'Carrion Call'] },
      { slot: '투구', baseType: '순수 ES 티아라류', priorityMods: ['높은 에너지 보호막 (350+)', '지능', '원소 저항', '생명력 최대치'], runeOrCore: 'ES / 저항 룬', uniqueOptions: ['Crown of Eyes', 'Sandstorm Visage'] },
      { slot: '갑옷', baseType: '순수 ES 로브류', priorityMods: ['초고수치 에너지 보호막 (800+)', '정신력 (+30~50)', '원소 저항 2줄', '지능'], runeOrCore: 'ES % 영혼 핵', uniqueOptions: ['Ghostwrithe'] },
      { slot: '장갑', baseType: 'ES 장갑', priorityMods: ['에너지 보호막 최대치', '시전 속도', '원소 저항', '지능'], runeOrCore: '저항 룬', uniqueOptions: ["Doedre's Tenure", "Kitoko's Current"] },
      { slot: '장화', baseType: 'ES 장화', priorityMods: ['이동 속도 30%+', '에너지 보호막 최대치', '원소 저항 2줄', '지능'], runeOrCore: '저항 룬', uniqueOptions: ['Wanderlust', 'Corpsewade'] },
      { slot: '목걸이', baseType: '태양 목걸이 / 호박 목걸이', priorityMods: ['주문 스킬 레벨 +2~3', '정신력', '에너지 보호막 최대치 #%', '시전 속도'], runeOrCore: '성유 부여: 어둠의 헌신 / 시드는 손길', uniqueOptions: ['Beacon of Azis', 'Eye of Chayula'] },
      { slot: '반지', baseType: '자수정 / 사파이어 반지', priorityMods: ['카오스 피해 #%', '시전 속도', '에너지 보호막 최대치', '원소 저항 / 마나 재생'], runeOrCore: '—', uniqueOptions: ["Ming's Heart", 'Dream Fragments'] },
      { slot: '허리띠', baseType: '수정 / 무거운 허리띠', priorityMods: ['에너지 보호막 최대치', '원소 저항 2줄', '기절 한계치', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Ingenuity', 'Darkness Enthroned'] },
      { slot: '플라스크 & 호신부', baseType: '마나 플라스크 + 해빙/진화 호신부', priorityMods: ['ES 빌드: 마나 지속 회복 + 동결/출혈 호신부'], runeOrCore: '—', uniqueOptions: ['Melting Maelstrom'] },
    ],
  },

  // =========================================================================
  // 4. SORCERESS — STORMWEAVER
  // =========================================================================
  {
    id: 'sorceress-stormweaver-spark',
    classId: 'Sorceress',
    classNameKo: '소서리스',
    classNameEn: 'Sorceress',
    weaponTabKo: '원소',
    attr: 'INT',
    isNew10: false,
    classIndex: 7,
    startNodeId: '54447',
    ascendancyId: 'Sorceress1',
    ascStartId: '40721',
    ascendancyNameKo: '스톰위버',
    ascendancyNameEn: 'Stormweaver',
    altAscendancyNote: '재사용 대기시간 초기화와 시간 정지 유틸을 선호하면 [크로노맨서] 전직도 보스전에서 강력합니다.',
    archetypeBadgeKo: '대표 메타 · 마나스택',
    tier: 'S',
    playstyleTags: ['대마법사 마나스택', '전기불꽃 도배', '이중 감전', '상태이상 자동시전'],
    ratings: { clear: 10, boss: 9, survival: 8, starterFriendly: 8 },
    buildTitleKo: '대마법사 전기불꽃 & 폭풍 보주 스톰위버',
    buildTitleEn: 'Archmage Spark & Orb of Storms Stormweaver',
    attributePlan: {
      weights: { INT: 90, DEX: 10, STR: 0 },
      guideKo: '대마법사 최대 마나 스케일링과 주문 젬 요구치를 위해 지능(90%) 몰빵, 관통 등 녹색 보조 젬용 민첩(10%) 소량 배분',
    },
    summaryKo:
      '방 전체를 번개 투사체로 채우는 클래식 끝판왕 원소 마법사. 1레벨부터 [전기불꽃]과 [화염 벽]·[서리 폭탄]이 열려 초반 진행이 매우 부드럽고, 후반 [대마법사] 오라와 결합해 폭딜을 뿜어냅니다.',
    synergyPillars: [
      {
        title: '1. 대마법사 마나-데미지 전환 엔진',
        detail: '최대 마나가 늘어날수록 모든 비집중 주문에 막대한 추가 번개 피해가 붙어 마나와 마나 재생이 곧 공격력이 됩니다.',
      },
      {
        title: '2. 스톰위버 이중 감전 & 원소 폭풍',
        detail: '적에게 감전을 2중첩까지 걸어 받는 피해를 대폭 증가시키고, 모든 피해가 감전/냉각에 기여하게 만들어 군중제어까지 챙깁니다.',
      },
      {
        title: '3. 화염 벽 + 폭풍 보주 + 마나 폭풍 연계',
        detail: '[화염 벽]을 통과한 전기불꽃 투사체가 추가 화염 피해를 얻고, [마나 폭풍] 안에서 시전 시 추가 번개 분열이 발동합니다.',
      },
      {
        title: '4. 엘드리치 배터리 + 물질보다 정신 방어',
        detail: '높은 마나통과 마나 재생이 체력/보호막 역할까지 겸하며 [서리 폭탄]/[얼음 폭발]로 근접 적을 즉시 동결시킵니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'lightning damage', weight: 15 },
        { term: 'maximum mana', weight: 16 },
        { term: 'mana regeneration', weight: 14 },
        { term: 'spell damage', weight: 12 },
        { term: 'cast speed', weight: 11 },
        { term: 'shock', weight: 11 },
        { term: 'elemental damage', weight: 9 },
        { term: 'energy shield', weight: 10 },
        { term: 'projectile', weight: 8 },
        { term: 'skill effect duration', weight: 7 },
      ],
      avoidKeywords: ['attack', 'bow', 'mace', 'slam', 'minion', 'chaos damage', 'bleed', 'armour'],
      keystoneTargets: ['Mind Over Matter', 'Eldritch Battery'],
    },
    ascendancyKeywords: ['shock', 'mana', 'arcane', 'storm', 'chill', 'elemental'],
    basicSkillGuides: [
      {
        skillNameKo: '지팡이·마법봉 기본 원소 스킬',
        grantSourceKo: '지팡이/마법봉 장착 시 기본 부여',
        policy: 'do_not_slot',
        badgeKo: '보조 젬 불필요',
        reasonKo: '[전기불꽃] + [화염 벽]이 1레벨부터 주력이므로 무기 기본 스킬에는 보조 젬을 넣지 말고 주력 번개·화염 스킬 링크를 먼저 완성하세요.',
        optionalSupports: [],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [전기불꽃]·[화염 벽]·[서리 폭탄]이 시작부터 모두 열립니다. 전기불꽃을 화염 벽 너머로 쏘아 추가 화염 피해를 받으세요. → Lv.10(+30 정신력): [한기의 방어구] → Lv.14(5등급): [폭풍 보주] 각인.',
        skillLinks: [
          { role: 'Lv.1~ 주력 주문 (1등급)', sourceType: 'skill_gem', activeGem: '전기불꽃', supports: ['빠른 시전 I', '관통 I'] },
          { role: 'Lv.1~ 투사체 증폭 (1등급)', sourceType: 'skill_gem', activeGem: '화염 벽', supports: ['요새 I', '지속시간 연장 I'] },
          { role: 'Lv.1~ 원소 노출 (1등급)', sourceType: 'skill_gem', activeGem: '서리 폭탄', supports: ['범위 확대 I', '효율 I'] },
          { role: 'Lv.14~ 보스 보주 (5등급)', sourceType: 'skill_gem', activeGem: '폭풍 보주', supports: ['지속시간 연장 I', '과잉 I'] },
        ],
        spiritSetup: [
          { gem: '한기의 방어구', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 4등급 정신력 젬 각인' },
        ],
        rotation: '서리 폭탄(Lv.14+ 폭풍 보주) → 화염 벽 깔기 → 뒤에서 전기불꽃 난사',
        gearAdvice: '최대 마나, 마나 재생, 시전 속도, 주문 피해가 붙은 마법봉+집중구를 사용하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '스톰위버 1차 전직 후 Lv.22(7등급) [원소 약화] 저주와 [마나 폭풍] 장판으로 적 저항을 깎고 폭딜을 넣습니다.',
        skillLinks: [
          { role: '주력 주문', sourceType: 'skill_gem', activeGem: '전기불꽃', supports: ['빠른 시전 I', '관통 I', '제어된 파괴'] },
          { role: '보스 번개 보주', sourceType: 'skill_gem', activeGem: '폭풍 보주', supports: ['지속시간 연장 I', '범위 확대 I', '과잉 I'] },
          { role: '극딜 장판 (7등급)', sourceType: 'skill_gem', activeGem: '마나 폭풍', supports: ['비전 쇄도', '효율 I'] },
          { role: '원소 저주', sourceType: 'skill_gem', activeGem: '원소 약화', supports: [] },
        ],
        spiritSetup: [
          { gem: '한기의 방어구', cost: 30, note: '방어용 오라 유지' },
        ],
        rotation: '원소 약화 저주 → 폭풍 보주 → 마나 폭풍 → 전기불꽃 연사',
        gearAdvice: '마나 소모가 늘어나므로 마나 재생 옵션을 꾸준히 챙기세요.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [한기의 방어구] + [마나 잔류물]을 동시 운용! 2차 전직으로 이중 감전 노드를 찍습니다.',
        skillLinks: [
          { role: '주력 주문', sourceType: 'skill_gem', activeGem: '전기불꽃', supports: ['빠른 시전 I', '관통 I', '제어된 파괴'] },
          { role: '극딜 장판', sourceType: 'skill_gem', activeGem: '마나 폭풍', supports: ['비전 쇄도', '효율 I', '재사용 대기시간 회복 I'] },
          { role: '동결 제어', sourceType: 'skill_gem', activeGem: '서리 폭탄', supports: ['범위 확대 II', '빠른 시전 I'] },
          { role: '보스 번개 보주', sourceType: 'skill_gem', activeGem: '폭풍 보주', supports: ['지속시간 연장 I', '범위 확대 I', '과잉 I'] },
        ],
        spiritSetup: [
          { gem: '한기의 방어구', cost: 30, note: '근접 방어' },
          { gem: '마나 잔류물', cost: 30, note: '감전/동결 처치 시 마나 잔류물 생성으로 마나 폭풍 마나 수급' },
        ],
        rotation: '폭풍 보주 → 마나 폭풍 전개 → 안에서 전기불꽃 3~4초 폭딜 후 이탈',
        gearAdvice: '마나 재생 60%+ 및 적 처치 시 마나 회복 옵션을 챙기세요.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.58(14등급) [대마법사] 오라가 활성화되면 빌드가 완전히 각성합니다! 4등급 보조 젬 [빠른 시전 II]를 연결하세요.',
        skillLinks: [
          { role: '주력 4보조', sourceType: 'skill_gem', activeGem: '전기불꽃', supports: ['빠른 시전 II', '관통 I', '제어된 파괴', '효율 I'] },
          { role: '보조 폭풍', sourceType: 'skill_gem', activeGem: '폭풍 보주', supports: ['과잉 I', '지속시간 연장 I', '범위 확대 II', '살아 있는 번개 II'] },
          { role: '버프 장판', sourceType: 'skill_gem', activeGem: '마나 폭풍', supports: ['효율 II', '재사용 대기시간 회복 II'] },
          { role: '원소 저주', sourceType: 'skill_gem', activeGem: '원소 약화', supports: [] },
        ],
        spiritSetup: [
          { gem: '대마법사', cost: 100, note: 'Lv.58(14등급) 해금 · 최대 마나 비례 초고화력 번개 피해 부여' },
        ],
        rotation: '원소 약화 → 마나 폭풍 → 폭풍 보주 → 전기불꽃 폭격',
        gearAdvice: '목걸이/갑옷에서 추가 정신력(+30~60)을 얻으면 [원소 상태 이상 시 시전]까지 추가 연동 가능.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓 + [엘드리치 배터리] + [물질보다 정신] 완성. 마나통 4,000~6,000+ 세팅으로 화면을 지웁니다.',
        skillLinks: [
          { role: '종결 5보조', sourceType: 'skill_gem', activeGem: '전기불꽃', supports: ['빠른 시전 II', '관통 I', '제어된 파괴', '효율 I', '번개 조율'] },
          { role: '보스 보조 장판', sourceType: 'skill_gem', activeGem: '폭풍 보주', supports: ['과잉 I', '지속시간 연장 I', '범위 확대 II', '살아 있는 번개 II'] },
          { role: '근접 동결 제어', sourceType: 'skill_gem', activeGem: '얼음 폭발', supports: ['범위 확대 II', '동결'] },
          { role: '버프 장판', sourceType: 'skill_gem', activeGem: '마나 폭풍', supports: ['효율 II', '재사용 대기시간 회복 II'] },
        ],
        spiritSetup: [
          { gem: '대마법사', cost: 100, note: '핵심 딜링 엔진' },
          { gem: '원소 상태 이상 시 시전', cost: 60, note: '갑옷·목걸이 추가 정신력 60 확보 시 감전 기반 자동 주문 발동' },
        ],
        rotation: '전기불꽃 이동 사냥 중 상태이상 자동 발동 → 보스 시 마나 폭풍 + 전기불꽃 순삭',
        gearAdvice: '[영원한 응시] 목걸이 + [기발함] 허리띠 + 쌍 마나 반지 조합이 종결급입니다.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (마법봉)', baseType: '조율된 마법봉 / 착취 마법봉', priorityMods: ['번개/모든 주문 스킬 레벨 +4~5', '시전 속도', '마나 최대치', '번개 피해 #%'], runeOrCore: '마나 / 번개 피해 룬', uniqueOptions: ['Lifesprig', "Enezun's Charge"] },
      { slot: '보조무기 (집중구)', baseType: '에너지 보호막 집중구', priorityMods: ['모든 주문 스킬 레벨 +2', '마나 최대치', '마나 재생 속도', '에너지 보호막 최대치'], runeOrCore: '마나 % 룬', uniqueOptions: ['Rathpith Globe', 'The Eternal Spark'] },
      { slot: '투구', baseType: '순수 ES 투구', priorityMods: ['에너지 보호막 최대치 (EB 시 마나 전환)', '마나 최대치', '원소 저항', '지능'], runeOrCore: '마나 / 저항 룬', uniqueOptions: ['Crown of Eyes'] },
      { slot: '갑옷', baseType: '순수 ES 로브', priorityMods: ['높은 에너지 보호막', '마나 최대치', '정신력 (+40~60)', '원소 저항'], runeOrCore: '마나 % 영혼 핵', uniqueOptions: ['Cloak of Defiance', 'Morior Invictus'] },
      { slot: '장갑', baseType: 'ES 장갑', priorityMods: ['시전 속도', '마나 최대치', '에너지 보호막', '원소 저항'], runeOrCore: '저항 룬', uniqueOptions: ["Kitoko's Current", "Atziri's Acuity"] },
      { slot: '장화', baseType: 'ES 장화', priorityMods: ['이동 속도 30%+', '마나 최대치', '에너지 보호막', '원소 저항'], runeOrCore: '저항 룬', uniqueOptions: ['Luminous Pace'] },
      { slot: '목걸이', baseType: '태양 목걸이', priorityMods: ['주문 스킬 레벨 +2~3', '정신력', '마나 최대치 #%', '마나 재생 속도'], runeOrCore: '성유 부여: 비전 강도 / 순수한 힘', uniqueOptions: ['The Everlasting Gaze', 'Beacon of Azis'] },
      { slot: '반지', baseType: '균열 반지 / 사파이어 반지', priorityMods: ['마나 최대치 (150+)', '시전 속도', '번개 피해 #%', '마나 재생'], runeOrCore: '—', uniqueOptions: ['Dream Fragments', 'Call of the Brotherhood'] },
      { slot: '허리띠', baseType: '세공 / 마나 허리띠', priorityMods: ['마나 최대치', '원소 저항', '마나 플라스크 회복', '호신부 슬롯'], runeOrCore: '동결 방지 호신부', uniqueOptions: ['Ingenuity'] },
      { slot: '플라스크 & 호신부', baseType: '궁극의 마나 플라스크 + 생명력 플라스크', priorityMods: ['회복량 증가 / 즉시 마나 수급'], runeOrCore: '—', uniqueOptions: ['Melting Maelstrom'] },
    ],
  },

  // =========================================================================
  // 5. MERCENARY — TACTICIAN
  // =========================================================================
  {
    id: 'mercenary-tactician-crossbow',
    classId: 'Mercenary',
    classNameKo: '머서너리',
    classNameEn: 'Mercenary',
    weaponTabKo: '석궁',
    attr: 'STR/DEX',
    isNew10: false,
    classIndex: 9,
    startNodeId: '50986',
    ascendancyId: 'Mercenary1',
    ascStartId: '36252',
    ascendancyNameKo: '택티션',
    ascendancyNameEn: 'Tactician',
    altAscendancyNote: '초고투자 스탯 스태킹과 잼 품질 극대화를 노린다면 [젬링 리저네어] 전직도 최상위입니다.',
    archetypeBadgeKo: '0티어 · 동결 석궁',
    tier: 'S+',
    playstyleTags: ['석궁 1.0 최고 승자', '동결 후 파편 폭딜', '공성 쇠뇌 화망', '고정 제어'],
    ratings: { clear: 9, boss: 10, survival: 9, starterFriendly: 9 },
    buildTitleKo: '영구 결빙 볼트 & 파편 탄환 공성 쇠뇌 택티션',
    buildTitleEn: 'Permafrost Bolts & Fragmentation Rounds Ballista Tactician',
    attributePlan: {
      weights: { STR: 45, DEX: 50, INT: 5 },
      guideKo: '석궁과 방어도/회피 복합 장비·탄환 젬 요구치에 맞춰 민첩(50%)과 힘(45%) 균형 배분, 소량 지능(5%) 보충',
    },
    summaryKo:
      'PoE 2 1.0 패치의 최대 수혜자! 1레벨부터 [영구 결빙 볼트]와 [파편 탄환] 핵심 콤보가 바로 열려 적을 얼리고 터뜨리는 손맛이 압도적이며, 2막 후반부터 [공성 쇠뇌]까지 합류해 보스를 가둬두고 녹입니다.',
    synergyPillars: [
      {
        title: '1. 영구 결빙 볼트 → 파편 탄환 동결 기폭 루프',
        detail: '[영구 결빙 볼트]가 적을 빠르게 동결시키면, [파편 탄환]의 산탄 폭발이 동결 상태를 소모하며 250% 이상 증폭된 광역 파편 폭발을 일으킵니다.',
      },
      {
        title: '2. 택티션 공성 쇠뇌 & 고정 완벽 제어',
        detail: '[공성 쇠뇌]가 자동으로 적에게 고정(Pin)을 걸어 행동을 봉쇄하고, 본체와 포탑이 동시 화력을 투사합니다.',
      },
      {
        title: '3. 더블배럴 & 재장전 속도 극대화',
        detail: '석궁 최대 약점인 장전 딜레이를 [더블배럴 I] 보조와 재장전 속도 노드로 해소해 끊김 없는 연사감을 구현합니다.',
      },
      {
        title: '4. 얼음의 전령 연쇄 폭발',
        detail: '동결된 적 처치 시 [얼음의 전령]이 터져 좁은 방이나 군집 몹을 한 번에 정리합니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'crossbow', weight: 18 },
        { term: 'reload speed', weight: 14 },
        { term: 'projectile', weight: 12 },
        { term: 'cold damage', weight: 12 },
        { term: 'freeze', weight: 11 },
        { term: 'totem', weight: 10 },
        { term: 'elemental damage', weight: 9 },
        { term: 'pin', weight: 10 },
        { term: 'armour', weight: 7 },
        { term: 'evasion', weight: 7 },
        { term: 'attack speed', weight: 9 },
      ],
      avoidKeywords: ['spell damage', 'minion', 'chaos damage', 'bow', 'wand', 'slam', 'mace'],
      keystoneTargets: ['Point Blank'],
    },
    ascendancyKeywords: ['pin', 'totem', 'banner', 'spirit', 'projectile', 'armour'],
    basicSkillGuides: [
      {
        skillNameKo: '석궁 사격',
        grantSourceKo: '석궁 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요',
        reasonKo: '1레벨부터 [파편 탄환]·[고속 탄환] 같은 탄약 스킬을 장전해 사격하므로 기본 [석궁 사격]에는 보조 젬을 넣지 말고 탄약 스킬에 집중하세요.',
        optionalSupports: ['빠른 공격 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [영구 결빙 볼트]와 [파편 탄환]이 시작부터 모두 열립니다. 영구 결빙 볼트로 얼린 뒤 파편 탄환을 쏘아 터뜨리세요. → Lv.6(3등급): [고속 탄환] 추가 → Lv.10(+30 정신력): [얼음의 전령] 각인.',
        skillLinks: [
          { role: 'Lv.1~ 동결 누적 (1등급)', sourceType: 'skill_gem', activeGem: '영구 결빙 볼트', supports: ['더블배럴 I', '냉기 조율'] },
          { role: 'Lv.1~ 동결 기폭 (1등급)', sourceType: 'skill_gem', activeGem: '파편 탄환', supports: ['빠른 공격 I', '포악함 I'] },
          { role: 'Lv.6~ 방어 관통 (3등급)', sourceType: 'skill_gem', activeGem: '고속 탄환', supports: ['관통 I'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 4등급 정신력 젬 각인' },
        ],
        rotation: '영구 결빙 볼트 2발(동결) → 파편 탄환 1발(대폭발) | 동결 면역 보스엔 고속 탄환 병행',
        gearAdvice: '고정 물리 피해 + 냉기 피해 추가가 높은 석궁과 이동 속도 장화를 챙기세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(택티션)에서 고정 노드를 확보하고, Lv.31(9등급)에 [공성 쇠뇌]와 2등급 보조 젬([동결], [새 탄창])을 연결합니다.',
        skillLinks: [
          { role: '동결 탄환', sourceType: 'skill_gem', activeGem: '영구 결빙 볼트', supports: ['더블배럴 I', '동결', '관통 I'] },
          { role: '파편 폭발', sourceType: 'skill_gem', activeGem: '파편 탄환', supports: ['빠른 공격 I', '새 탄창', '포악함 II'] },
          { role: '포탑 화망 (9등급)', sourceType: 'skill_gem', activeGem: '공성 쇠뇌', supports: ['과잉 I', '빠른 공격 I'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '동결 맵핑 유지' },
        ],
        rotation: '공성 쇠뇌 설치 → 영구 결빙 볼트 → 파편 탄환 반복',
        gearAdvice: '장갑과 반지에서 냉기/물리 피해 추가 + 재장전 속도 옵션 챙기기.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [얼음의 전령] + [바람의 무희] 동시 운용! 3등급 보조 젬 [근접 전투 I]를 파편 탄환에 연결해 근접 폭딜을 높입니다.',
        skillLinks: [
          { role: '동결 탄환', sourceType: 'skill_gem', activeGem: '영구 결빙 볼트', supports: ['더블배럴 I', '동결', '냉기 조율'] },
          { role: '파편 폭발', sourceType: 'skill_gem', activeGem: '파편 탄환', supports: ['빠른 공격 I', '근접 전투 I', '새 탄창'] },
          { role: '포탑 화망', sourceType: 'skill_gem', activeGem: '공성 쇠뇌', supports: ['과잉 I', '빠른 공격 I', '원소 집중'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '팩 클리어' },
          { gem: '바람의 무희', cost: 30, note: '회피/방어도 복합 생존 강화' },
        ],
        rotation: '공성 쇠뇌 2기 설치 → 영구 결빙 볼트 → 파편 탄환 콤보',
        gearAdvice: '방어도+회피 복합 장비로 물리 감쇄와 회피를 동시에 확보.',
      },
      {
        bracketId: 'act5_6',
        questFocus: '오리아스 진입 후 4보조 소켓 및 4등급 보조 젬([빠른 공격 II]) 적용! 공성 쇠뇌와 본체 석궁의 이중 포격으로 모든 보스를 안정 제압합니다.',
        skillLinks: [
          { role: '4보조 동결', sourceType: 'skill_gem', activeGem: '영구 결빙 볼트', supports: ['더블배럴 I', '동결', '냉기 조율', '얼음 쐐기 I'] },
          { role: '4보조 기폭', sourceType: 'skill_gem', activeGem: '파편 탄환', supports: ['빠른 공격 II', '근접 전투 I', '새 탄창', '신중'] },
          { role: '4보조 쇠뇌', sourceType: 'skill_gem', activeGem: '공성 쇠뇌', supports: ['과잉 I', '빠른 공격 II', '범위 집중', '원소 병기 II'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '폭발 맵핑' },
          { gem: '바람의 무희', cost: 30, note: '방어 오라' },
          { gem: '압도적인 존재감', cost: 30, note: '보스 동결/고정 축적량 극대화' },
        ],
        rotation: '공성 쇠뇌 설치 → 영구 결빙 볼트 → 파편 탄환',
        gearAdvice: '투사체 스킬 레벨 +3 이상 석궁 및 원소 저항 75% 캡 달성.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 택티션 4차 전직 완성. 5등급 보조 젬 [중량]과 정신력 점유 50% 감소 전직으로 오라 4개를 가동합니다.',
        skillLinks: [
          { role: '5보조 기폭 주력', sourceType: 'skill_gem', activeGem: '파편 탄환', supports: ['빠른 공격 II', '근접 전투 I', '새 탄창', '계획적인 탄약 보존', '중량'] },
          { role: '5보조 동결 세팅', sourceType: 'skill_gem', activeGem: '영구 결빙 볼트', supports: ['더블배럴 I', '동결', '냉기 조율', '얼음 쐐기 I', '관통 I'] },
          { role: '쇠뇌 지원', sourceType: 'skill_gem', activeGem: '공성 쇠뇌', supports: ['과잉 I', '빠른 공격 II', '범위 집중', '중량'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '택티션 패시브로 점유 절반' },
          { gem: '천둥의 전령', cost: 30, note: '쌍 전령 원소 시너지' },
          { gem: '바람의 무희', cost: 30, note: '생존 버프' },
          { gem: '압도적인 존재감', cost: 30, note: '상태이상 & 고정 한계치 감소' },
        ],
        rotation: '공성 쇠뇌 전개 → 영구 결빙 볼트(동결) → 파편 탄환 폭딜',
        gearAdvice: '물리+냉기+투사체 레벨 +4~5 고급 석궁 확보 시 엔드게임 종결.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (석궁)', baseType: '포격 석궁 / 쌍약실 석궁', priorityMods: ['물리 피해 #% 증가', '냉기/물리 피해 추가', '투사체 스킬 레벨 +3~5', '공격/재장전 속도'], runeOrCore: '물리 % / 냉기 룬', uniqueOptions: ['Mist Whisper'] },
      { slot: '보조무기', baseType: '양손 석궁 전용 (무기 스왑 활용)', priorityMods: ['무기 세트 2에 쇠뇌 특화 또는 보스 단일 석궁 배치 가능'], runeOrCore: '—', uniqueOptions: [] },
      { slot: '투구', baseType: '방어도/회피 복합 투구', priorityMods: ['생명력 최대치', '방어도 & 회피', '원소 저항', '정확도'], runeOrCore: '저항 룬', uniqueOptions: ['The Vertex', "Alpha's Howl"] },
      { slot: '갑옷', baseType: '방어도/회피 복합 갑옷', priorityMods: ['높은 방어도·회피', '생명력 최대치', '정신력 (+30~50)', '원소 저항'], runeOrCore: '방어/저항 룬', uniqueOptions: ['Belly of the Beast', 'Morior Invictus'] },
      { slot: '장갑', baseType: 'STR/DEX 건틀릿', priorityMods: ['공격 시 물리/냉기 피해 추가', '공격 속도', '생명력 최대치', '원소 저항'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Hand of Wisdom and Action'] },
      { slot: '장화', baseType: 'STR/DEX 장화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Wake of Destruction'] },
      { slot: '목걸이', baseType: '태양 목걸이', priorityMods: ['투사체 스킬 레벨 +2~3', '정신력', '생명력 최대치', '원소 피해'], runeOrCore: '성유 부여: 재장전 속도 / 고정 숙련', uniqueOptions: ['Astramentis', 'Beacon of Azis'] },
      { slot: '반지', baseType: '사파이어 / 철 반지', priorityMods: ['공격 시 냉기/물리 피해 추가', '냉기 피해 #%', '생명력 최대치', '마나 적중 회복'], runeOrCore: '—', uniqueOptions: ['Call of the Brotherhood', 'Polcirkeln'] },
      { slot: '허리띠', baseType: '무거운 / 세공 허리띠', priorityMods: ['생명력 최대치', '방어도', '원소 저항', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Ingenuity', 'Headhunter'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크 + 해빙 호신부', priorityMods: ['처치 시 충전 회복 / 즉시 회복'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },

  // =========================================================================
  // 6. MONK — INVOKER
  // =========================================================================
  {
    id: 'monk-invoker-tempest',
    classId: 'Monk',
    classNameKo: '몽크',
    classNameEn: 'Monk',
    weaponTabKo: '육척봉',
    attr: 'DEX/INT',
    isNew10: false,
    classIndex: 10,
    startNodeId: '44683',
    ascendancyId: 'Monk2',
    ascStartId: '9994',
    ascendancyNameKo: '인보커',
    ascendancyNameEn: 'Invoker',
    altAscendancyNote: '육척봉 콤보 특화를 원하면 [마셜 아티스트], 카오스 암살을 원하면 [애컬라이트 오브 차율라]도 훌륭합니다.',
    archetypeBadgeKo: '대표 메타 · 원소 공명',
    tier: 'S',
    playstyleTags: ['폭풍의 종 타격', '원소 타격 연계', '방어-회피 정신력', '초고속 근접'],
    ratings: { clear: 9, boss: 10, survival: 9, starterFriendly: 8 },
    buildTitleKo: '폭풍의 질풍 & 폭풍의 종 원소 공명 인보커',
    buildTitleEn: 'Tempest Flurry & Tempest Bell Invoker',
    attributePlan: {
      weights: { DEX: 50, INT: 45, STR: 5 },
      guideKo: '육척봉과 회피/ES 갑옷(인보커 추가 정신력) 요구치에 맞춰 민첩(50%)·지능(45%) 균형 배분, 소량 힘(5%) 보충',
    },
    summaryKo:
      '육척봉의 눈부신 연속 타격으로 콤보를 쌓아 거대한 [폭풍의 종]을 내려치고, 종을 두드릴 때마다 충격파와 번개·냉기 원소 파동이 사방으로 퍼져 보스를 순식간에 녹이는 몽크의 대표 아키타입입니다.',
    synergyPillars: [
      {
        title: '1. 폭풍의 질풍 + 폭풍의 종 공명',
        detail: '[폭풍의 질풍] 4회 타격으로 콤보를 채워 보스 앞에 [폭풍의 종]을 떨어뜨리고, 종과 보스를 동시에 때리면 2배의 원소 충격파가 터집니다.',
      },
      {
        title: '2. 인보커 갑옷 회피/ES 비례 추가 정신력',
        detail: '갑옷의 회피·에너지 보호막 수치에 비례해 막대한 추가 정신력을 얻어 다수의 전령과 버프를 동시에 켭니다.',
      },
      {
        title: '3. 전투 격분 + 충전 지팡이',
        detail: '동결/감전 유발 시 얻는 충전을 [충전 지팡이]로 소모해 사거리와 번개 칼날 파동을 추가합니다.',
      },
      {
        title: '4. 원소 쌍전령(얼음+천둥) 연쇄 폭발',
        detail: '번개와 냉기 피해를 동시에 띄워 [얼음의 전령]과 [천둥의 전령]이 연쇄 반응하며 근접전의 답답함을 없앱니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'quarterstaff', weight: 16 },
        { term: 'lightning damage', weight: 13 },
        { term: 'cold damage', weight: 11 },
        { term: 'elemental damage', weight: 11 },
        { term: 'attack speed', weight: 12 },
        { term: 'evasion', weight: 10 },
        { term: 'energy shield', weight: 10 },
        { term: 'shock', weight: 8 },
        { term: 'freeze', weight: 8 },
        { term: 'power charge', weight: 8 },
      ],
      avoidKeywords: ['bow', 'crossbow', 'mace', 'slam', 'totem', 'minion', 'trap', 'spell damage'],
      keystoneTargets: ['Chaos Inoculation'],
    },
    ascendancyKeywords: ['spirit', 'evasion', 'elemental', 'unbound', 'meditate', 'shock'],
    basicSkillGuides: [
      {
        skillNameKo: '육척봉 타격',
        grantSourceKo: '육척봉 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요 · 극초반 옵션',
        reasonKo: '[얼음 타격]·[폭풍의 종] 해금 이후에는 기본 [육척봉 타격]을 거의 쓰지 않습니다. Lv.1~5 극초반에만 남는 보조 젬을 잠깐 쓰다 주력 스킬로 옮기세요.',
        optionalSupports: ['빠른 공격 I', '격노 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [빙하 폭포]와 [떨어지는 천둥]으로 사냥을 시작하세요. → Lv.6(3등급): [폭풍의 종] 해금 → Lv.10(+30 정신력): [얼음의 전령] 각인 → Lv.14(5등급): [얼음 타격]·[폭풍의 질풍] 각인 시 몽크 콤보가 완성됩니다.',
        skillLinks: [
          { role: 'Lv.1~ 초반 주력 (1등급)', sourceType: 'skill_gem', activeGem: '빙하 폭포', supports: ['빠른 공격 I', '냉기 조율'] },
          { role: 'Lv.1~ 권능 마무리 (1등급)', sourceType: 'skill_gem', activeGem: '떨어지는 천둥', supports: ['번개 조율', '범위 집중'] },
          { role: 'Lv.6~ 보스 공명 종 (3등급)', sourceType: 'skill_gem', activeGem: '폭풍의 종', supports: ['범위 집중', '원소 병기 I'] },
          { role: 'Lv.14~ 연타 주력 (5등급)', sourceType: 'skill_gem', activeGem: '얼음 타격', supports: ['빠른 공격 I', '얼음 쐐기 I'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 4등급 정신력 젬 각인' },
        ],
        rotation: 'Lv.1~5: 빙하 폭포 + 떨어지는 천둥 | Lv.14+: 얼음 타격 4연타 → 폭풍의 종 소환 후 동시 타격',
        gearAdvice: '고물리/원소 DPS 육척봉과 공격 속도 장갑을 우선 챙기세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(인보커) 후 Lv.31(9등급)에 [충전 지팡이]를 각인하고 2등급 보조 젬([밀려오는 폭풍], [원소 병기 II])을 연결합니다.',
        skillLinks: [
          { role: '주력 연타기', sourceType: 'skill_gem', activeGem: '폭풍의 질풍', supports: ['빠른 공격 I', '번개 조율', '원소 병기 II'] },
          { role: '종 타격기', sourceType: 'skill_gem', activeGem: '폭풍의 종', supports: ['범위 집중', '과잉 I', '밀려오는 폭풍'] },
          { role: '원소 버프 (9등급)', sourceType: 'skill_gem', activeGem: '충전 지팡이', supports: ['지속시간 연장 I'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '번개 주력 전환 시 천둥의 전령으로 교체' },
        ],
        rotation: '충전 지팡이 유지 → 폭풍의 질풍으로 종 소환 → 종 난타',
        gearAdvice: '원소 피해와 공격 속도가 붙은 육척봉을 맞추세요.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '인보커 2차 전직으로 갑옷 회피/ES 기반 추가 정신력(+60~120)을 얻어 [천둥의 전령]+[얼음의 전령]+[전투 격분]을 동시에 켭니다!',
        skillLinks: [
          { role: '주력 연타기', sourceType: 'skill_gem', activeGem: '폭풍의 질풍', supports: ['빠른 공격 I', '번개 조율', '원소 병기 II'] },
          { role: '종 공명기', sourceType: 'skill_gem', activeGem: '폭풍의 종', supports: ['범위 집중', '과잉 I', '근접 전투 I'] },
          { role: '버프기', sourceType: 'skill_gem', activeGem: '충전 지팡이', supports: ['지속시간 연장 I', '자극'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '번개 폭발' },
          { gem: '얼음의 전령', cost: 30, note: '냉기 쇄도 (장갑/반지 냉기 피해 추가 시)' },
          { gem: '전투 격분', cost: 30, note: '상태이상 유발 시 자동 충전 수급' },
        ],
        rotation: '전투 격분으로 충전 수급 → 충전 지팡이 버프 → 폭풍의 질풍 & 폭풍의 종 폭격',
        gearAdvice: '갑옷의 회피+에너지 보호막 합산 수치가 높을수록 인보커 추가 정신력이 올라갑니다.',
      },
      {
        bracketId: 'act5_6',
        questFocus: '4보조 소켓 & 4등급 보조 젬([빠른 공격 II], [과잉 II], [묵직한 휘두르기]) 적용! 에너지 보호막 오버차지 생존을 얻습니다.',
        skillLinks: [
          { role: '4보조 주력', sourceType: 'skill_gem', activeGem: '폭풍의 질풍', supports: ['빠른 공격 II', '번개 조율', '원소 병기 II', '밀려오는 폭풍'] },
          { role: '4보조 종', sourceType: 'skill_gem', activeGem: '폭풍의 종', supports: ['범위 집중', '과잉 II', '근접 전투 I', '묵직한 휘두르기'] },
          { role: '기동/마무리', sourceType: 'skill_gem', activeGem: '떨어지는 천둥', supports: ['범위 확대 II', '번개 조율'] },
          { role: '버프기', sourceType: 'skill_gem', activeGem: '충전 지팡이', supports: ['지속시간 연장 I', '자극'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '클리어 핵심' },
          { gem: '얼음의 전령', cost: 30, note: '이중 전령 폭발' },
          { gem: '전투 격분', cost: 30, note: '충전 자동화' },
          { gem: '혼의 춤', cost: 30, note: '회피 기반 ES 즉시 회복' },
        ],
        rotation: '충전 지팡이 → 폭풍의 질풍으로 전진 사냥 → 보스전 종 2개 연속 타격',
        gearAdvice: '회피+ES 기반에 원소 저항 75% 캡, 마나 흡수 반지 1줄 필수.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 인보커 4차 전직 완성. Lv.52(13등급) [점멸 타격]과 5등급 [중량]을 결합해 피나클 보스를 압도합니다.',
        skillLinks: [
          { role: '5보조 주력', sourceType: 'skill_gem', activeGem: '폭풍의 질풍', supports: ['빠른 공격 II', '번개 조율', '원소 병기 II', '밀려오는 폭풍', '원소 집중'] },
          { role: '5보조 보스 종', sourceType: 'skill_gem', activeGem: '폭풍의 종', supports: ['범위 집중', '과잉 II', '근접 전투 II', '묵직한 휘두르기', '중량'] },
          { role: '광역 일격 (13등급)', sourceType: 'skill_gem', activeGem: '점멸 타격', supports: ['빠른 공격 II', '번개 조율', '원소 병기 II'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '이중 전령 유지' },
          { gem: '얼음의 전령', cost: 30, note: '이중 전령 유지' },
          { gem: '전투 격분', cost: 30, note: '권능/격분 충전' },
          { gem: '혼의 춤', cost: 30, note: '생존 코어' },
          { gem: '바람의 무희', cost: 30, note: '인보커 추가 정신력으로 5오라 동시 유지' },
        ],
        rotation: '폭풍의 질풍 이동 타격 → 폭풍의 종 소환 → 해방 버프 → 보스 녹이기',
        gearAdvice: '[지혜와 행동의 손] 장갑 + 지능/민첩 스태킹 시 공격 속도와 번개 피해 추가가 천정부지로 솟습니다.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (육척봉)', baseType: '초승달 / 장벽 육척봉', priorityMods: ['물리/번개 피해 추가', '물리 피해 #% 증가', '공격 속도 #%', '근접 스킬 레벨 +3~5'], runeOrCore: '물리 % / 공속 룬', uniqueOptions: ['Pillar of the Caged God', 'The Empty Roar'] },
      { slot: '보조무기', baseType: '양손 무기 (해당 없음)', priorityMods: ['—'], runeOrCore: '—', uniqueOptions: [] },
      { slot: '투구', baseType: '회피/ES 복합 투구', priorityMods: ['에너지 보호막 & 회피', '생명력 최대치', '원소 저항', '지능/민첩'], runeOrCore: 'ES / 저항 룬', uniqueOptions: ["Alpha's Howl"] },
      { slot: '갑옷', baseType: '고수치 회피/ES 복합 갑옷', priorityMods: ['최상급 회피(1000+) & ES(400+)', '생명력 최대치', '원소 저항 2줄', '민첩/지능'], runeOrCore: '방어 % 룬 (정신력 직결)', uniqueOptions: ['Morior Invictus'] },
      { slot: '장갑', baseType: '회피/ES 장갑', priorityMods: ['공격 시 번개/냉기 피해 추가', '공격 속도 #%', '생명력/ES 최대치', '저항'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Hand of Wisdom and Action'] },
      { slot: '장화', baseType: '회피/ES 장화', priorityMods: ['이동 속도 30%+', '회피/ES', '생명력 최대치', '저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Wake of Destruction'] },
      { slot: '목걸이', baseType: '별의 목걸이 / 태양 목걸이', priorityMods: ['근접 스킬 레벨 +2~3', '에너지 보호막 최대치 #%', '원소 피해', '능력치'], runeOrCore: '성유 부여: 공명 / 순수한 힘', uniqueOptions: ['Astramentis', 'Beacon of Azis'] },
      { slot: '반지', baseType: '토파즈 / 사파이어 / 균열 반지', priorityMods: ['공격 시 번개/냉기 피해 추가', '마나/생명력 흡수', '원소 저항', '지능/민첩'], runeOrCore: '—', uniqueOptions: ['Polcirkeln', 'Call of the Brotherhood'] },
      { slot: '허리띠', baseType: '세공 / 무거운 허리띠', priorityMods: ['생명력 최대치', '원소 저항', '능력치', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Ingenuity', 'Headhunter'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크', priorityMods: ['즉시 회복 / 충전 속도'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },

  // =========================================================================
  // 7. HUNTRESS — AMAZON
  // =========================================================================
  {
    id: 'huntress-amazon-spear',
    classId: 'Huntress',
    classNameKo: '헌트리스',
    classNameEn: 'Huntress',
    weaponTabKo: '창',
    attr: 'DEX',
    isNew10: false,
    classIndex: 8,
    startNodeId: '50459',
    ascendancyId: 'Huntress1',
    ascStartId: '41736',
    ascendancyNameKo: '아마존',
    ascendancyNameEn: 'Amazon',
    altAscendancyNote: '길들인 야수 소환수와 함께 운용하려면 [스피릿 워커] 전직을 선택하세요.',
    archetypeBadgeKo: '대표 메타 · 번개 창',
    tier: 'A+',
    playstyleTags: ['창 투척 & 근접 콤보', '격분 충전 소비 폭딜', '정확도 치명타 전환', '민첩 기동전'],
    ratings: { clear: 9, boss: 8, survival: 8, starterFriendly: 8 },
    buildTitleKo: '번개 창 & 폭발 창 격분 아마존',
    buildTitleEn: 'Lightning Spear & Explosive Spear Frenzy Amazon',
    attributePlan: {
      weights: { DEX: 80, STR: 10, INT: 10 },
      guideKo: '창 및 아마존 정확도→치명타 전환 효율을 위해 민첩(80%) 최우선, 붉은/파란 보조 젬용 힘(10%)·지능(10%) 배분',
    },
    summaryKo:
      '창과 버클러를 들고 근접·중거리를 오가며 싸우는 민첩 전사. 창 장착 시 기본 부여되는 [창 찌르기]에 보조 젬을 연결하고, 1등급 [폭발 창]·[철수]로 시작해 Lv.6에 [번개 창]으로 확장합니다.',
    synergyPillars: [
      {
        title: '1. 아마존 정확도 → 치명타 확률 전환',
        detail: '무기·반지의 높은 정확도가 그대로 치명타 확률로 더해져 1.0 메타에서도 안정적인 극딜이 터집니다.',
      },
      {
        title: '2. 격분 충전 → 번개 창 분열 폭격',
        detail: '[전투 격분] 또는 [철수]로 모은 격분 충전을 소모해 던진 [번개 창]이 수십 갈래로 분열해 화면을 정리합니다.',
      },
      {
        title: '3. 약점 간파 보스 버스트',
        detail: '보스의 노출된 약점 방향을 타격하면 추가 피해가 들어가 [폭발 창]·[원시 타격]의 단발 데미지를 극대화합니다.',
      },
      {
        title: '4. 버클러 흘려보내기 + 회피 이중 방어',
        detail: '근접 위험 순간에는 [철수] 후 원거리 창 투척으로 전환해 생존력이 매우 높습니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'spear', weight: 16 },
        { term: 'lightning damage', weight: 13 },
        { term: 'projectile', weight: 12 },
        { term: 'accuracy', weight: 14 },
        { term: 'attack speed', weight: 11 },
        { term: 'elemental damage', weight: 10 },
        { term: 'evasion', weight: 9 },
        { term: 'frenzy', weight: 10 },
        { term: 'critical', weight: 9 },
        { term: 'movement speed', weight: 8 },
      ],
      avoidKeywords: ['bow', 'crossbow', 'mace', 'slam', 'spell damage', 'totem', 'minion', 'chaos damage'],
      keystoneTargets: [],
    },
    ascendancyKeywords: ['accuracy', 'critical', 'infusion', 'weakness', 'spear', 'elemental'],
    basicSkillGuides: [
      {
        skillNameKo: '창 찌르기',
        grantSourceKo: '창 장착 시 기본 부여',
        policy: 'do_not_slot',
        badgeKo: '2막 이후 보조 젬 불필요',
        reasonKo: '1막에서는 주력 근접기로 쓰지만 2막 [번개 창] 해금 이후에는 주력이 교체됩니다. 2막부터는 보조 젬을 빼서 주력 스킬에 옮겨주세요.',
        optionalSupports: [],
      },
      {
        skillNameKo: '창 투척',
        grantSourceKo: '창 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요 · 여유 시 옵션',
        reasonKo: '원거리 주력인 [번개 창]·[폭발 창]에 보조 젬을 먼저 투자하세요. 기본 [창 투척]은 마나 절약 견제용으로만 가끔 쓸 때 남는 보조 젬을 옵션으로 넣을 수 있습니다.',
        optionalSupports: ['빠른 공격 I', '약점 찾기'],
      },
      {
        skillNameKo: '흘려보내기',
        grantSourceKo: '버클러 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요 · 방어 옵션',
        reasonKo: '필수 스킬은 아니므로 초반 보조 젬을 아끼세요. 버클러 패링을 자주 활용한다면 여유 시 [박살 흘려보내기] 정도만 옵션으로 연결할 수 있습니다.',
        optionalSupports: ['박살 흘려보내기'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: '창 장착 시 기본 보유한 [창 찌르기]는 각인 없이 보조 젬만 연결하세요! Lv.1~5(1등급): [폭발 창]·[철수] 각인 → Lv.6(3등급): 핵심 주력기 [번개 창] 각인 → Lv.10(+30 정신력): [천둥의 전령] 활성화.',
        skillLinks: [
          { role: '장비 기본 스킬 (각인 X)', sourceType: 'item_inherent', grantSourceKo: '창(Spear) 장착 시 기본 부여 (스킬 젬 각인 불필요, 보조 젬만 연결)', activeGem: '창 찌르기', supports: ['빠른 공격 I'] },
          { role: 'Lv.1~ 광역 화염 창 (1등급)', sourceType: 'skill_gem', activeGem: '폭발 창', supports: ['범위 확대 I'] },
          { role: 'Lv.1~ 이탈/격분 (1등급)', sourceType: 'skill_gem', activeGem: '철수', supports: ['충돌 충격파'] },
          { role: 'Lv.6~ 주력 번개 창 (3등급)', sourceType: 'skill_gem', activeGem: '번개 창', supports: ['빠른 공격 I', '번개 조율'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 4등급 정신력 젬 각인' },
        ],
        rotation: '철수로 격분 획득 → (Lv.6+ 번개 창) 또는 폭발 창 투척 → 근접 잔몹 창 찌르기 마무리',
        gearAdvice: '공격 속도 + 번개/물리 피해와 정확도가 높은 창과 버클러를 착용하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(아마존)으로 초과 정확도 치명타 전환 노드를 확보하고, Lv.31(9등급)에 [원시 타격]을 각인해 보스 근접 폭딜을 추가합니다.',
        skillLinks: [
          { role: '주력 맵핑', sourceType: 'skill_gem', activeGem: '번개 창', supports: ['전압', '빠른 공격 I', '번개 조율'] },
          { role: '보스 근접 연타 (9등급)', sourceType: 'skill_gem', activeGem: '원시 타격', supports: ['원소 병기 II', '빠른 공격 I'] },
          { role: '이동기/충전', sourceType: 'skill_gem', activeGem: '철수', supports: ['감전 도약'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '번개 창 연쇄와 찰떡 궁합' },
        ],
        rotation: '철수로 격분 획득 → 번개 창 투척 → 보스 근접 시 원시 타격',
        gearAdvice: '무기와 장갑에 정확도 옵션이 붙으면 치명타 확률이 동시 상승합니다.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '[전투 격분] 정신력 젬(Lv.26)과 3등급 보조 젬 [원소 집중]·[근접 전투 I]가 합류해 근·원거리 하이브리드 콤보가 완성됩니다.',
        skillLinks: [
          { role: '주력 투척', sourceType: 'skill_gem', activeGem: '번개 창', supports: ['전압', '빠른 공격 I', '번개 조율'] },
          { role: '보스 근접 연타', sourceType: 'skill_gem', activeGem: '원시 타격', supports: ['근접 전투 I', '원소 집중', '빠른 공격 I'] },
          { role: '격분 기동', sourceType: 'skill_gem', activeGem: '철수', supports: ['감전 도약'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '맵핑 폭발' },
          { gem: '전투 격분', cost: 30, note: '감전/동결 유발 시 격분 충전 자동 생성' },
        ],
        rotation: '전투 격분 상시 생성 → 번개 창(격분 소모 분열) → 보스 근접 시 원시 타격 연타',
        gearAdvice: '원소 저항과 회피를 챙기고 버클러 막기 확률도 25% 이상 유지.',
      },
      {
        bracketId: 'act5_6',
        questFocus: '4보조 소켓 & 4등급 보조 젬([빠른 공격 II]) 확장 및 아마존 3차 전직 원소 주입 노드로 강력한 원소 폭발을 부여합니다.',
        skillLinks: [
          { role: '4보조 주력', sourceType: 'skill_gem', activeGem: '번개 창', supports: ['전압', '빠른 공격 II', '번개 조율', '원소 병기 II'] },
          { role: '4보조 보스기', sourceType: 'skill_gem', activeGem: '원시 타격', supports: ['근접 전투 I', '원소 병기 II', '빠른 공격 II', '자극'] },
          { role: '유틸 기동', sourceType: 'skill_gem', activeGem: '철수', supports: ['감전 도약', '효율 I'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '연쇄 낙뢰' },
          { gem: '전투 격분', cost: 30, note: '격분 충전 자동화' },
          { gem: '바람의 무희', cost: 30, note: '회피 및 근접 밀쳐내기 생존' },
        ],
        rotation: '번개 창 1~2투척으로 광역 정리 → 보스는 감전/약점 노출 후 원시 타격 집중',
        gearAdvice: '치명타 피해 보너스를 목걸이/장갑에서 확보하면 딜이 껑충 뜁니다.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) + 4차 전직(총 8P) 완성. 고명중률 기반 고치명타 세팅으로 아틀라스 보스를 초살합니다.',
        skillLinks: [
          { role: '5보조 맵핑', sourceType: 'skill_gem', activeGem: '번개 창', supports: ['전압', '빠른 공격 II', '번개 조율', '원소 병기 II', '자극'] },
          { role: '5보조 보스', sourceType: 'skill_gem', activeGem: '원시 타격', supports: ['근접 전투 I', '원소 집중', '빠른 공격 II', '범위 집중', '중량'] },
          { role: '보조 폭발', sourceType: 'skill_gem', activeGem: '폭발 창', supports: ['과잉 I', '화염 조율', '범위 집중'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '클리어 코어' },
          { gem: '전투 격분', cost: 30, note: '격분 공급' },
          { gem: '바람의 무희', cost: 30, note: '생존 레이어' },
          { gem: '혼의 춤', cost: 30, note: '목걸이/갑옷 정신력 추가 시 ES 회복' },
        ],
        rotation: '번개 창 원거리 청소 + 보스 약점 방향 원시 타격 & 폭발 창',
        gearAdvice: '바다유리 창(높은 기본 치명타/공속)에 정확도 400+ & 번개/물리 피해 추가 확보.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (창)', baseType: '바다유리 창 / 날개 창', priorityMods: ['정확도 +300~500', '번개/물리 피해 추가', '공격 속도 #%', '투사체/근접 스킬 레벨 +3~4'], runeOrCore: '정확도 / 번개 피해 룬', uniqueOptions: ['Tangletongue', "Saitha's Spear"] },
      { slot: '보조무기 (버클러)', baseType: '버클러 방패', priorityMods: ['막기 확률', '회피', '생명력 최대치', '원소 저항'], runeOrCore: '저항 룬', uniqueOptions: ['Lycosidae', 'Oaksworn'] },
      { slot: '투구', baseType: '회피 투구', priorityMods: ['정확도', '생명력 최대치', '회피', '원소 저항'], runeOrCore: '저항 룬', uniqueOptions: ["Starkonja's Head"] },
      { slot: '갑옷', baseType: '회피/ES 복합 갑옷', priorityMods: ['회피 & ES', '생명력 최대치', '정신력 (+30~50)', '원소 저항 2줄'], runeOrCore: '방어/저항 룬', uniqueOptions: ["Hyrri's Ire", 'Queen of the Forest'] },
      { slot: '장갑', baseType: '회피 장갑', priorityMods: ['공격 시 번개/물리 피해', '공격 속도', '정확도', '생명력 최대치'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Hand of Wisdom and Action'] },
      { slot: '장화', baseType: '회피 장화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Wake of Destruction'] },
      { slot: '목걸이', baseType: '비취 / 태양 목걸이', priorityMods: ['투사체/근접 스킬 레벨 +2~3', '정신력', '정확도 / 치명타 피해', '생명력 최대치'], runeOrCore: '성유 부여: 명사수 / 심장 추적자', uniqueOptions: ['Astramentis', 'Beacon of Azis'] },
      { slot: '반지', baseType: '토파즈 / 분광 반지', priorityMods: ['정확도', '공격 시 번개 피해', '치명타/원소 피해', '생명력 최대치'], runeOrCore: '—', uniqueOptions: ["Thief's Torment", 'Call of the Brotherhood'] },
      { slot: '허리띠', baseType: '세공 허리띠', priorityMods: ['생명력 최대치', '원소 저항', '플라스크 회복', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Ingenuity', 'Headhunter'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크', priorityMods: ['즉시 생명력 회복 / 마나 충전'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },

  // =========================================================================
  // 8. DRUID — SHAMAN
  // =========================================================================
  {
    id: 'druid-shaman-hybrid',
    classId: 'Druid',
    classNameKo: '드루이드',
    classNameEn: 'Druid',
    weaponTabKo: '원시',
    attr: 'STR/INT',
    isNew10: false,
    classIndex: 11,
    startNodeId: '61525',
    ascendancyId: 'Druid2',
    ascStartId: '35535',
    ascendancyNameKo: '샤먼',
    ascendancyNameEn: 'Shaman',
    altAscendancyNote: '순수 식물/원소 주문 자동화 플레이를 원하면 [오라클] 전직이 최상위권 성능을 보여줍니다.',
    archetypeBadgeKo: '국밥 하이브리드 · 곰 변신',
    tier: 'A+',
    playstyleTags: ['인간주문 + 곰 변신', '격노 폭주', '화산·얽어매기 장판', '국밥 탱커'],
    ratings: { clear: 8, boss: 9, survival: 10, starterFriendly: 9 },
    buildTitleKo: '얽어매기·화산 & 곰 변신 분개한 강타 샤먼',
    buildTitleEn: 'Volcano / Entangle & Bear Maul / Rampage Shaman',
    attributePlan: {
      weights: { STR: 55, INT: 45, DEX: 0 },
      guideKo: '곰 변신 강타/방어도용 힘(55%)과 화산·얽어매기 주문/부적 요구치용 지능(45%)을 균형 있게 배분',
    },
    summaryKo:
      '1.0 패치 버프로 완전히 자리 잡은 드루이드 국밥 빌드! 곰 변신 부적 장착 시 기본 부여되는 [사나운 발톱]과 1등급 젬 [분개한 강타]·[화산]·[얽어매기]가 레벨 1부터 전부 사용 가능합니다.',
    synergyPillars: [
      {
        title: '1. 장판 설치(인간) → 곰 변신(야수) 완벽 이원화',
        detail: '지속시간이 긴 [화산]과 [얽어매기] 장판이 자동으로 적을 갉아먹고 감속시키는 동안, 곰 변신 상태에서 [분개한 강타]로 2중 딜을 넣습니다.',
      },
      {
        title: '2. 샤먼 격노 영구 유지 & 주문 피해 전환',
        detail: '샤먼 전직이 격노가 자동으로 줄어들지 않게 유지해주며, 쌓인 격노가 주문 피해와 공격 피해 모두를 증폭합니다.',
      },
      {
        title: '3. 사나운 발톱 → 광란 & 걸어다니는 대재난',
        detail: '[사나운 발톱]으로 격노를 채우고 [광란]으로 맵을 쓸어버리며, 보스전에는 [걸어다니는 대재난]으로 유성 화염 폭풍을 내립니다.',
      },
      {
        title: '4. 껍질피부 + 방어도/ES 이중 내구',
        detail: '힘/지능 복합 트리에서 방어도·생명력 최대치·[껍질피부] 중첩을 챙겨 근접전에서도 묵직하게 버팁니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'shapeshift', weight: 16 },
        { term: 'bear', weight: 14 },
        { term: 'rage', weight: 15 },
        { term: 'fire damage', weight: 11 },
        { term: 'physical damage', weight: 11 },
        { term: 'spell damage', weight: 9 },
        { term: 'armour', weight: 10 },
        { term: 'maximum life', weight: 12 },
        { term: 'area of effect', weight: 9 },
        { term: 'slam', weight: 10 },
        { term: 'skill effect duration', weight: 8 },
      ],
      avoidKeywords: ['bow', 'crossbow', 'minion', 'chaos damage', 'trap', 'dagger', 'spear'],
      keystoneTargets: ['Resolute Technique'],
    },
    ascendancyKeywords: ['rage', 'shapeshift', 'apocalypse', 'spell', 'armour', 'elemental'],
    basicSkillGuides: [
      {
        skillNameKo: '사나운 발톱',
        grantSourceKo: '곰 변신 부적 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '3막 이후 여유 시 옵션',
        reasonKo: '1~2막 주력기지만 3막 이후 [광포한 격돌]·[지진]·[화산]으로 주력이 전환됩니다. 3막부터는 분노 수급 보조용으로만 남는 보조 젬을 옵션으로 두세요.',
        optionalSupports: ['빠른 공격 I', '격노 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: '곰 변신 부적 장착 시 기본 보유한 [사나운 발톱]은 각인 없이 보조 젬만 연결하세요! Lv.1(1등급)부터 [분개한 강타]·[화산]·[얽어매기]가 모두 열리므로 인간 장판 후 곰 변신으로 밀면 됩니다. → Lv.10(+30 정신력): [재의 전령] 각인.',
        skillLinks: [
          { role: '장비 기본 스킬 (각인 X)', sourceType: 'item_inherent', grantSourceKo: '곰 변신 부적(Talisman) 장착 시 기본 부여 (스킬 젬 각인 불필요)', activeGem: '사나운 발톱', supports: ['격노 I', '빠른 공격 I'] },
          { role: 'Lv.1~ 곰 주력 강타 (1등급)', sourceType: 'skill_gem', activeGem: '분개한 강타', supports: ['전쟁의 주먹 I', '포악함 I'] },
          { role: 'Lv.1~ 화염 장판 (1등급)', sourceType: 'skill_gem', activeGem: '화산', supports: ['지속시간 연장 I', '범위 확대 I'] },
          { role: 'Lv.1~ 자연 속박 (1등급)', sourceType: 'skill_gem', activeGem: '얽어매기', supports: ['지속시간 연장 I', '과잉 I'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 4등급 정신력 젬 각인' },
        ],
        rotation: '얽어매기 + 화산 설치 → 곰 사나운 발톱 2~3타(격노 충전) → 분개한 강타!',
        gearAdvice: '부적(탈리스만)의 물리/화염 피해와 방어도+ES 갑옷을 우선 챙기세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(샤먼)으로 격노 지속 회복/감소 방지 노드를 찍고, 2등급 보조 젬([여진 I], [포악함 II])을 연결합니다.',
        skillLinks: [
          { role: '곰 주력기', sourceType: 'skill_gem', activeGem: '분개한 강타', supports: ['빠른 공격 I', '여진 I', '포악함 II'] },
          { role: '화염 장판', sourceType: 'skill_gem', activeGem: '화산', supports: ['지속시간 연장 I', '과잉 I', '범위 집중'] },
          { role: '곰 부적 기본 스킬', sourceType: 'item_inherent', activeGem: '사나운 발톱', supports: ['격노 I', '빠른 공격 I'] },
          { role: 'Lv.1~ 자연 속박 (1등급)', sourceType: 'skill_gem', activeGem: '얽어매기', supports: ['지속시간 연장 I', '과잉 I'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '맵핑 폭발 유지' },
        ],
        rotation: '얽어매기(감속) + 화산 → 곰 변신 → 분개한 강타 연타',
        gearAdvice: '장갑·반지에서 공격 시 물리/화염 피해 추가 확보.',
      },
      {
        bracketId: 'act3_4',
        questFocus: 'Lv.41(11등급)에 [광란]이 해금되어 곰 형태로 달리며 맵을 밀어버립니다! [껍질피부](Lv.26)도 함께 가동합니다.',
        skillLinks: [
          { role: '곰 돌진 광역 (11등급)', sourceType: 'skill_gem', activeGem: '광란', supports: ['빠른 공격 I', '포악함 II', '범위 확대 II'] },
          { role: '보스 강타', sourceType: 'skill_gem', activeGem: '분개한 강타', supports: ['전쟁의 주먹 I', '여진 I', '포악함 II'] },
          { role: '화염 장판', sourceType: 'skill_gem', activeGem: '화산', supports: ['지속시간 연장 I', '범위 확대 II'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '화염 폭발' },
          { gem: '껍질피부', cost: 30, note: '피격 전까지 방어도/회피 급상승 버프' },
        ],
        rotation: '화산 깔기 → 곰 광란으로 팩 정리 → 보스 앞 분개한 강타',
        gearAdvice: '힘/지능 비율이 맞지 않을 때 목걸이·반지에서 부족한 능력치를 보충하세요.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) [걸어다니는 대재난] 해금 및 4보조 소켓·4등급 보조 젬([묵직한 휘두르기], [격노벼림 I]) 확장!',
        skillLinks: [
          { role: '4보조 주력', sourceType: 'skill_gem', activeGem: '분개한 강타', supports: ['빠른 공격 II', '묵직한 휘두르기', '여진 I', '격노벼림 I'] },
          { role: '4보조 돌진', sourceType: 'skill_gem', activeGem: '광란', supports: ['빠른 공격 II', '포악함 II', '범위 확대 II', '격노벼림 I'] },
          { role: '재앙 유성 (13등급)', sourceType: 'skill_gem', activeGem: '걸어다니는 대재난', supports: ['범위 집중', '지속시간 연장 I', '화염 조율'] },
          { role: '화염 장판', sourceType: 'skill_gem', activeGem: '화산', supports: ['지속시간 연장 I', '범위 확대 II'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '화염 연쇄' },
          { gem: '껍질피부', cost: 30, note: '방어 코어' },
          { gem: '긴요한 시기', cost: 30, note: '주기적 생명력 회복 & 디버프 해제' },
        ],
        rotation: '걸어다니는 대재난 발동 → 화산 → 광란 돌진 → 분개한 강타 폭딜',
        gearAdvice: '원소 저항 75% 캡 및 생명력 최대치 2,800+ 확보.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 샤먼 4차 전직 완성. 5등급 보조 젬 [중량]과 원소 종말 시너지로 아틀라스 전 구역을 격파합니다.',
        skillLinks: [
          { role: '5보조 보스 강타', sourceType: 'skill_gem', activeGem: '분개한 강타', supports: ['빠른 공격 II', '묵직한 휘두르기', '여진 I', '격노벼림 I', '전쟁의 주먹 I'] },
          { role: '5보조 맵핑', sourceType: 'skill_gem', activeGem: '광란', supports: ['빠른 공격 II', '중량', '포악함 II', '범위 확대 II', '격노벼림 I'] },
          { role: '유성 재앙', sourceType: 'skill_gem', activeGem: '걸어다니는 대재난', supports: ['범위 집중', '지속시간 연장 II', '화염 조율', '원소 병기 II'] },
          { role: '화염 장판', sourceType: 'skill_gem', activeGem: '화산', supports: ['지속시간 연장 I', '범위 확대 II'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '클리어 화염' },
          { gem: '껍질피부', cost: 30, note: '물리 방어' },
          { gem: '긴요한 시기', cost: 30, note: '상태이상/생명력 회복' },
          { gem: '압도적인 존재감', cost: 30, note: '기절/점화 한계치 감소' },
        ],
        rotation: '걸어다니는 대재난 + 화산 유지 → 광란 맵핑 & 분개한 강타 보스 마무리',
        gearAdvice: '최상급 부적(물리 DPS 500+, 스킬 +4) + 방어도/ES 혼합 갑옷으로 내구와 딜을 모두 챙기세요.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (부적/탈리스만)', baseType: '우두머리 부적 / 원시 부적', priorityMods: ['물리 피해 #% 증가', '물리/화염 피해 추가', '공격 스킬 레벨 +3~5', '공격 속도'], runeOrCore: '물리 % / 화염 룬', uniqueOptions: ['Fury of the King'] },
      { slot: '보조무기', baseType: '양손 부적 (무기 스왑 활용)', priorityMods: ['무기 세트 2에 주문 +5 지팡이 장착 후 화산/얽어매기 시전 가능'], runeOrCore: '—', uniqueOptions: [] },
      { slot: '투구', baseType: '방어도/ES 복합 투구', priorityMods: ['생명력 최대치', '방어도 & ES', '원소 저항', '힘/지능'], runeOrCore: '저항 룬', uniqueOptions: ['Crown of Eyes'] },
      { slot: '갑옷', baseType: '방어도/ES 복합 갑옷', priorityMods: ['방어도 900+ & ES 300+', '생명력 최대치', '정신력 (+30~50)', '원소 저항'], runeOrCore: '방어/생명력 룬', uniqueOptions: ["Kaom's Heart", 'Morior Invictus'] },
      { slot: '장갑', baseType: 'STR/INT 장갑', priorityMods: ['공격 시 물리/화염 피해', '공격 속도', '생명력 최대치', '근접 스킬 레벨'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Deathblow'] },
      { slot: '장화', baseType: 'STR/INT 장화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '방어도/ES', '저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Birth of Fury'] },
      { slot: '목걸이', baseType: '호박 / 태양 목걸이', priorityMods: ['근접/주문 스킬 레벨 +2~3', '정신력', '생명력 최대치', '격노/원소 피해'], runeOrCore: '성유 부여: 원시의 분노 / 육중한 타격', uniqueOptions: ['Astramentis', 'The Anvil'] },
      { slot: '반지', baseType: '철 / 루비 반지', priorityMods: ['공격 시 물리 피해 추가', '생명력 최대치', '원소/카오스 저항', '생명력/마나 흡수'], runeOrCore: '—', uniqueOptions: ["Ming's Heart", "Thief's Torment"] },
      { slot: '허리띠', baseType: '무거운 허리띠', priorityMods: ['생명력 최대치', '방어도', '힘', '호신부 슬롯'], runeOrCore: '기절/동결 방지 호신부', uniqueOptions: ['Ingenuity', 'Headhunter'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크', priorityMods: ['즉시 생명력 회복 / 충전 증가'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },

  // =========================================================================
  // 9. SHADOW (1.0 NEW) — INFILTRATOR
  // =========================================================================
  {
    id: 'shadow-infiltrator-trap',
    classId: 'Shadow',
    classNameKo: '쉐도우',
    classNameEn: 'Shadow',
    weaponTabKo: '단검 및 덫',
    attr: 'DEX/INT',
    isNew10: true,
    classIndex: 4,
    startNodeId: '44683',
    ascendancyId: 'Shadow2',
    ascStartId: '45406',
    ascendancyNameKo: '인필트레이터',
    ascendancyNameEn: 'Infiltrator',
    altAscendancyNote: '단검 치명타와 암살 플레이를 선호한다면 [어쌔신] 전직이 적합합니다.',
    archetypeBadgeKo: '0티어 · 덫 카이팅',
    tier: 'S+',
    playstyleTags: ['1.0 신규 직업', '덫 카이팅', '독 덫·집속 덫', '은신 & 마름쇠 기동'],
    ratings: { clear: 9, boss: 10, survival: 9, starterFriendly: 9 },
    buildTitleKo: '독 덫 & 집속·파편 덫 중독 인필트레이터',
    buildTitleEn: 'Poison Trap & Cluster/Shrapnel Trap Infiltrator',
    attributePlan: {
      weights: { DEX: 55, INT: 35, STR: 10 },
      guideKo: '단검·덫 스킬과 회피/ES 방어구용 민첩(55%)·지능(35%) 중심, 붉은 보조 젬(포악함 등)용 힘(10%) 소량 배분',
    },
    summaryKo:
      '1.0 정식 출시 쉐도우 0티어 덫 빌드! 1~5레벨 초반에는 덫 도구 기본 스킬인 [파편 덫]과 1등급 각인 젬 [동결의 덫]·[천상의 단도]로 카이팅하고, Lv.22에 [독 덫], Lv.52에 [집속 덫]으로 단계별 업그레이드됩니다.',
    synergyPillars: [
      {
        title: '1. 파편 덫(아이템 기본) → 독 덫 → 집속 덫 단계적 진화',
        detail: '덫 도구 장착 시 주어지는 [파편 덫]으로 초반 물리 꿰뚫기를 챙기고, 중반 [독 덫], 후반 13등급 [집속 덫]이 합류하며 폭탄·중독 연쇄를 완성합니다.',
      },
      {
        title: '2. 마름쇠의 발자취 + 동결의 덫 안전망',
        detail: '위험할 때 회피 구르기만 해도 바닥에 지연 폭발 마름쇠가 깔리고, [동결의 덫]이 정예 몹을 얼려 원거리에서 안전하게 사냥합니다.',
      },
      {
        title: '3. 인필트레이터 덫 쿨다운 & 은신 기습 시너지',
        detail: '인필트레이터 전직 노드가 덫 충전 수, 재사용 대기시간 회복, 은신 후 덫 치명타/상태이상 피해를 폭발적으로 끌어올립니다.',
      },
      {
        title: '4. 역병의 전령 & 고사시키는 존재 중독 극대화',
        detail: '[역병의 전령]으로 중독이 주변 무리에게 전염되고 [고사시키는 존재]가 적 카오스 저항을 깎아 맵핑과 보스전을 모두 잡습니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'trap', weight: 18 },
        { term: 'poison', weight: 14 },
        { term: 'physical damage', weight: 11 },
        { term: 'chaos damage', weight: 10 },
        { term: 'cooldown', weight: 12 },
        { term: 'impale', weight: 13 },
        { term: 'evasion', weight: 10 },
        { term: 'energy shield', weight: 9 },
        { term: 'hazard', weight: 10 },
        { term: 'ailment', weight: 10 },
      ],
      avoidKeywords: ['totem', 'minion', 'slam', 'mace', 'bow', 'two handed', 'warcry', 'shapeshift'],
      keystoneTargets: ['Acrobatics'],
    },
    ascendancyKeywords: ['trap', 'stealth', 'poison', 'impale', 'cooldown', 'evasion'],
    ascendancyChoices: {
      '15622': {
        choiceKey: '51605',
        reasonKo:
          '전직 효과로 선택한 스킬의 정신력 점유가 0이 되어 무료로 룬 수호 잔류물 버프를 유지할 수 있으며, 동결의 덫(이동 불가) 및 처치 시 수호 초과 생존력을 확보합니다.',
      },
      '42151': {
        choiceKey: '42117',
        reasonKo:
          '설치한 덫·마름쇠 등 위해 요소를 주기적 파동으로 자동 발동 및 재무장(Rearm)시켜 보스전 폭딜 효율을 극대화합니다.',
      },
    },
    basicSkillGuides: [
      {
        skillNameKo: '단검 찌르기',
        grantSourceKo: '단검 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요 · 여유 시 옵션',
        reasonKo: '인필트레이터 덫 빌드는 원·중거리 덫 카이팅이 핵심이라 근접 평타인 [단검 찌르기]를 딜 사이클에 쓰지 않습니다. 보조 젬은 주력 덫과 [파편 덫]에 먼저 투자하고, 마나가 마르거나 잔몹 마무리용으로 가끔 쓸 때만 남는 보조 젬을 옵션으로 끼우세요.',
        optionalSupports: ['빠른 공격 I', '꿰뚫는 칼날 I', '약점 찾기'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: '덫 도구를 착용하면 [파편 덫]은 기본 보유 스킬이므로 각인하지 말고 보조 젬만 연결하세요! Lv.1~5(1등급): [동결의 덫]과 [천상의 단도]를 각인하고, 근접 중독 플레이 시 [맹독 타격]+[격화되는 중독]도 우수합니다(기존 [중독 I] 보조 젬은 1.0 정식 출시에서 삭제됨). → Lv.6(3등급): [뇌진탕 덫] 추가 → Lv.10(+30 정신력): [바람의 무희] → Lv.14(5등급): [화염 덫] 각인.',
        skillLinks: [
          { role: '장비 기본 스킬 (각인 X)', sourceType: 'item_inherent', grantSourceKo: '덫 도구 장착 시 기본 부여 (스킬 젬 각인 불필요, 보조 젬만 연결)', activeGem: '파편 덫', supports: ['포악함 I', '재무장 I'] },
          { role: 'Lv.1~ 동결·안전 덫 (1등급)', sourceType: 'skill_gem', activeGem: '동결의 덫', supports: ['원소 병기 I', '얼음 쐐기 I'] },
          { role: 'Lv.1~ 원거리 마무리 (1등급)', sourceType: 'skill_gem', activeGem: '천상의 단도', supports: ['연쇄 I', '퇴각 I'] },
          { role: 'Lv.6~ 광역 덫 (3등급)', sourceType: 'skill_gem', activeGem: '뇌진탕 덫', supports: ['범위 확대 I', '충돌 충격파'] },
          { role: 'Lv.14~ 화염 지속 덫 (5등급)', sourceType: 'skill_gem', activeGem: '화염 덫', supports: ['점화 I', '영원한 화염 I'] },
        ],
        spiritSetup: [
          {
            gem: '바람의 무희',
            cost: 30,
            note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 4등급 정신력 젬 각인',
            supportPolicy: 'optional',
            supportBadgeKo: '여유 시 옵션 (추가 정신력 0)',
            supports: ['Pin', '궁지 탈출'],
            supportNote: '주력 스킬 링크를 먼저 맞춘 뒤, 남는 1등급 보조 젬으로 추가 정신력 0인 [고정]·[궁지 탈출]을 끼우면 근접 반격 생존력이 올라갑니다. 단, [활력 I]·[명상 I]·[정밀함 I] 같은 유지형 버프 보조 젬은 추가 정신력이 필요하므로 기본 정신력 30 구간에서는 아직 넣지 마세요.',
          },
        ],
        rotation: 'Lv.1~5: 동결의 덫 → 파편 덫 → 천상의 단도 | Lv.6+: 동결의 덫 → 뇌진탕 덫/화염 덫 → 파편 덫',
        gearAdvice: '단검과 덫 도구를 함께 착용해야 파편 덫과 덫 보조 스탯을 활용할 수 있습니다.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(인필트레이터)에서 덫 충전량/쿨다운 노드를 찍고, Lv.22(7등급)에 빌드 핵심인 [독 덫]을, Lv.31(9등급)에 [기폭]을 각인합니다!',
        skillLinks: [
          { role: '주력 중독 덫 (7등급)', sourceType: 'skill_gem', activeGem: '독 덫', supports: ['부식', '치명적인 중독 I', '터져 나오는 역병'] },
          { role: '장비 기본 덫', sourceType: 'item_inherent', activeGem: '파편 덫', supports: ['포악함 II', '재무장 I', '범위 집중'] },
          { role: '즉시 기폭 (9등급)', sourceType: 'skill_gem', activeGem: '기폭', supports: ['효율 I', '생명력 전환'] },
          { role: 'Lv.1~ 동결·안전 덫 (1등급)', sourceType: 'skill_gem', activeGem: '동결의 덫', supports: ['원소 병기 I', '얼음 쐐기 I'] },
        ],
        spiritSetup: [
          { gem: '역병의 전령', cost: 30, note: 'Lv.26(8등급) 해금 · 중독 처치 시 주변 전파 (해금 전엔 바람의 무희 유지)' },
        ],
        rotation: '동결의 덫 → 독 덫 + 파편 덫 투척 → 기폭으로 즉시 폭발',
        gearAdvice: '재사용 대기시간 회복 속도 옵션이 붙기 시작하면 덫 회전율이 크게 올라갑니다.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [역병의 전령] + [마름쇠의 발자취](8등급 정신력 젬!)를 켜고, Lv.41(11등급) [무의 덫]과 3등급 보조 젬 [독사 구름]·[범위 확대 II]를 활용합니다.',
        skillLinks: [
          { role: '주력 독 덫', sourceType: 'skill_gem', activeGem: '독 덫', supports: ['부식', '치명적인 중독 I', '독사 구름'] },
          { role: '장비 기본 덫', sourceType: 'item_inherent', activeGem: '파편 덫', supports: ['포악함 II', '재무장 I', '범위 집중'] },
          { role: '카오스 덫 (11등급)', sourceType: 'skill_gem', activeGem: '무의 덫', supports: ['범위 확대 II', '카오스 조율', '재사용 대기시간 회복 I'] },
        ],
        spiritSetup: [
          { gem: '역병의 전령', cost: 30, note: '중독 전파 맵핑' },
          { gem: '마름쇠의 발자취', cost: 30, note: '8등급 정신력 젬 · 구르기 시 자동 마름쇠 살포' },
        ],
        rotation: '구르기(마름쇠 살포) + 독 덫 연사 → 보스 시 무의 덫 + 파편 덫 투척',
        gearAdvice: '회피+에너지 보호막 장비를 맞추고 중독 피해/지속시간 옵션이 붙은 반지 착용.',
      },
      {
        bracketId: 'act5_6',
        questFocus: '드디어 Lv.52(13등급) [집속 덫]이 해금됩니다! 4보조 소켓과 4등급 보조 젬([다중 덫], [꿰뚫기], [치명적인 중독 II])을 연결해 압도적인 꿰뚫기·중독 콤보를 완성하세요.',
        skillLinks: [
          { role: '4보조 주력 (13등급)', sourceType: 'skill_gem', activeGem: '집속 덫', supports: ['포악함 II', '다중 덫', '꿰뚫기', '재사용 대기시간 회복 I'] },
          { role: '4보조 독 덫', sourceType: 'skill_gem', activeGem: '독 덫', supports: ['부식', '치명적인 중독 II', '터져 나오는 역병', '독사 구름'] },
          { role: '장비 기본 덫', sourceType: 'item_inherent', activeGem: '파편 덫', supports: ['포악함 II', '재무장 I', '범위 집중', '지연 반응'] },
        ],
        spiritSetup: [
          { gem: '역병의 전령', cost: 30, note: '중독 전파' },
          { gem: '마름쇠의 발자취', cost: 30, note: '구르기 보조 덫' },
          { gem: '고사시키는 존재', cost: 30, note: '카오스/중독 피해 대폭 증폭' },
        ],
        rotation: '고사시키는 존재 범위 진입 → 집속 덫 + 독 덫 투척 → 파편 덫 연계',
        gearAdvice: '원소 저항 75% 캡 + 덫 투척 속도/쿨다운 회복 허리띠 및 덫 도구 업그레이드.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 인필트레이터 4차 전직 완성. 5등급 보조 젬 [순수한 잔인성]·[재무장 II]·[중량]과 [곡예] 핵심노드로 피나클 보스를 안정 공략합니다.',
        skillLinks: [
          { role: '5보조 주력 집속 덫', sourceType: 'skill_gem', activeGem: '집속 덫', supports: ['순수한 잔인성', '다중 덫', '꿰뚫기', '재무장 II', '재사용 대기시간 회복 II'] },
          { role: '5보조 독 덫', sourceType: 'skill_gem', activeGem: '독 덫', supports: ['치명적인 중독 II', '독사 구름', '터져 나오는 역병', '범위 확대 II', '새로운 활력 III'] },
          { role: '장비 기본 덫', sourceType: 'item_inherent', activeGem: '파편 덫', supports: ['포악함 II', '범위 집중', '중량', '지연 반응'] },
          { role: 'Lv.1~ 동결·안전 덫 (1등급)', sourceType: 'skill_gem', activeGem: '동결의 덫', supports: ['원소 병기 I', '얼음 쐐기 I'] },
        ],
        spiritSetup: [
          { gem: '바람의 무희', cost: 30, note: '곡예 회피 극대화' },
          { gem: '혼의 춤', cost: 30, note: 'ES 회복' },
          { gem: '고사시키는 존재', cost: 30, note: '중독/카오스 시너지' },
          { gem: '마름쇠의 발자취', cost: 30, note: '목걸이/갑옷 정신력 추가 시 동시 유지' },
        ],
        rotation: '구르기 카이팅(마름쇠) + 집속 덫/독 덫 난사, 동결의 덫으로 보스 제어',
        gearAdvice: '쌍 단검 또는 단검+덫 도구(+3~5 덫 스킬 레벨) 및 고유 단검 [독사의 서약]/[벨문드의 파멸] 조합 시 화력 폭발.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (단검)', baseType: '출혈 과다 단검 / 날개 달린 단검', priorityMods: ['덫/물리 스킬 레벨 +3~4', '공격 시 물리/카오스 피해', '중독 피해 #%', '공격/시전 속도'], runeOrCore: '물리/카오스 룬', uniqueOptions: ["Viper's Pledge", "Belmund's Bane", "Seske's Spoon"] },
      { slot: '보조무기 (덫 도구/단검)', baseType: '덫 도구 / 보조 단검', priorityMods: ['덫 재사용 대기시간 회복 속도', '덫 추가 투척/충전', '중독 확률/피해', '회피/ES'], runeOrCore: '—', uniqueOptions: [] },
      { slot: '투구', baseType: '회피/ES 복합 투구', priorityMods: ['생명력 최대치', '회피 & ES', '원소 저항', '지능/민첩'], runeOrCore: '저항 룬', uniqueOptions: ["Atsak's Sight", "Alpha's Howl", "Starkonja's Head"] },
      { slot: '갑옷', baseType: '회피/ES 복합 갑옷', priorityMods: ['고수치 회피/ES', '생명력 최대치', '정신력 (+30~50)', '원소 저항'], runeOrCore: '방어/저항 룬', uniqueOptions: ["Hyrri's Ire", 'Morior Invictus'] },
      { slot: '장갑', baseType: '회피/ES 장갑', priorityMods: ['중독 피해/지속시간', '물리/카오스 피해 추가', '생명력 최대치', '저항'], runeOrCore: '저항 룬', uniqueOptions: ['Snakebite'] },
      { slot: '장화', baseType: '회피/ES 장화', priorityMods: ['이동 속도 30%+', '회피/ES', '생명력 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ["Atziri's Step"] },
      { slot: '목걸이', baseType: '태양 / 비취 목걸이', priorityMods: ['덫/투사체 스킬 레벨 +2~3', '정신력', '중독/카오스 피해', '생명력 최대치'], runeOrCore: '성유 부여: 신속한 군수 / 맹독 타격', uniqueOptions: ['Astramentis'] },
      { slot: '반지', baseType: '자수정 / 토파즈 반지', priorityMods: ['물리/카오스 피해 추가', '중독 피해 #%', '생명력 최대치', '원소/카오스 저항'], runeOrCore: '—', uniqueOptions: ["Ming's Heart", "Thief's Torment"] },
      { slot: '허리띠', baseType: '세공 / 다용도 허리띠', priorityMods: ['재사용 대기시간 회복 속도', '생명력 최대치', '원소 저항', '호신부 슬롯'], runeOrCore: '기절/동결 방지 호신부', uniqueOptions: ['Ingenuity', 'Headhunter'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크', priorityMods: ['즉시 회복 / 충전 속도'], runeOrCore: '—', uniqueOptions: ['Melting Maelstrom'] },
    ],
  },

  // =========================================================================
  // 10. DUELIST (1.0 NEW) — KNIGHT
  // =========================================================================
  {
    id: 'duelist-knight-sword',
    classId: 'Duelist',
    classNameKo: '듀얼리스트',
    classNameEn: 'Duelist',
    weaponTabKo: '검',
    attr: 'STR/DEX',
    isNew10: true,
    classIndex: 3,
    startNodeId: '50986',
    ascendancyId: 'Duelist2',
    ascStartId: '39383',
    ascendancyNameKo: '나이트',
    ascendancyNameEn: 'Knight',
    altAscendancyNote: '순수 양손/쌍수 검술 숙련도를 원하면 [마스터 앳 암즈] 전직도 매력적입니다.',
    archetypeBadgeKo: '대표 메타 · 검방패 나이트',
    tier: 'A+',
    playstyleTags: ['1.0 신규 직업', '모래·피 검술 연계', '비전 흘려보내기', '전쟁 깃발 + 내장 적출'],
    ratings: { clear: 8, boss: 9, survival: 9, starterFriendly: 8 },
    buildTitleKo: '피 묻은 칼날·모래 휩쓸기 & 전쟁 깃발 나이트',
    buildTitleEn: 'Bloodied Blade / Sand Scour & War Banner Knight',
    attributePlan: {
      weights: { STR: 50, DEX: 45, INT: 5 },
      guideKo: '한손 검·방패 및 방어도/회피 복합 장비 요구치에 맞춰 힘(50%)·민첩(45%) 균형 배분, 소량 지능(5%) 보충',
    },
    summaryKo:
      '1.0 정식 출시 듀얼리스트의 핵심 아키타입! 1레벨부터 [모래 휩쓸기]와 [피 묻은 칼날]을 각인해 출혈 검술로 시작하고, 중반 [찢는 질주]·[내장 적출]과 나이트 고유 종자·[전쟁 깃발]로 공수 완벽한 검술을 펼칩니다.',
    synergyPillars: [
      {
        title: '1. 모래 휩쓸기(광역) × 피 묻은 칼날·내장 적출(보스)',
        detail: '일반 팩은 넓은 범위의 [모래 휩쓸기]·[천공]으로 쓸어버리고, 보스전에서는 출혈을 건 뒤 [내장 적출]로 출혈 청산 폭딜을 넣습니다.',
      },
      {
        title: '2. 나이트 고유 종자(Squire) 동반 전투',
        detail: '나이트의 종자에게 여분 방어구와 스킬을 장착시켜 어그로 분산, 방어 오라 공유, 추가 물리 딜링을 동시에 얻습니다.',
      },
      {
        title: '3. 비전 흘려보내기 + 전쟁 깃발 버스트',
        detail: '적 공격을 막아낸 직후 강력한 역습을 가하고, [전쟁 깃발]로 정예·보스전 공격 속도와 물리 피해를 크게 끌어올립니다.',
      },
      {
        title: '4. 방어도 + 회피 + 막기 3중 방어 레이어',
        detail: '하단 STR/DEX 트리에서 막기 확률·방어도·회피 노드를 골고루 챙겨 근접전 안정성이 뛰어납니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'sword', weight: 17 },
        { term: 'one handed', weight: 12 },
        { term: 'physical damage', weight: 12 },
        { term: 'attack speed', weight: 12 },
        { term: 'bleed', weight: 10 },
        { term: 'block', weight: 11 },
        { term: 'armour', weight: 9 },
        { term: 'evasion', weight: 9 },
        { term: 'maximum life', weight: 11 },
        { term: 'banner', weight: 9 },
      ],
      avoidKeywords: ['bow', 'crossbow', 'wand', 'spell damage', 'chaos damage', 'minion', 'trap', 'mace'],
      keystoneTargets: ['Resolute Technique'],
    },
    ascendancyKeywords: ['squire', 'banner', 'stance', 'sword', 'block', 'armour'],
    ascendancyChoices: {
      '36189': {
        choiceKey: '44073',
        reasonKo:
          '설치한 전쟁 깃발이 주기적으로 피의 지대를 형성해 지속 물리 피해와 버프를 동시에 제공하여 출혈 검술 나이트와 시너지가 뛰어납니다.',
      },
    },
    basicSkillGuides: [
      {
        skillNameKo: '검 베기',
        grantSourceKo: '검 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요 · 극초반 옵션',
        reasonKo: '주력 검 스킬을 각인한 뒤에는 기본 [검 베기]에 보조 젬을 투자할 필요가 없습니다. Lv.1~5 극초반에만 남는 보조 젬을 임시로 쓰다 옮기세요.',
        optionalSupports: ['빠른 공격 I', '꿰뚫는 칼날 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [모래 휩쓸기]와 [피 묻은 칼날]을 각인해 출혈 검술로 시작하세요. → Lv.10(+30 정신력): [피의 전령] 각인 → Lv.14(5등급): 기동 돌진기 [찢는 질주]와 출혈 [천공]을 추가 각인합니다.',
        skillLinks: [
          { role: 'Lv.1~ 주력 검 광역 (1등급)', sourceType: 'skill_gem', activeGem: '모래 휩쓸기', supports: ['빠른 공격 I', '범위 확대 I'] },
          { role: 'Lv.1~ 출혈·단일 (1등급)', sourceType: 'skill_gem', activeGem: '피 묻은 칼날', supports: ['포악함 I', '상처 벌리기'] },
          { role: 'Lv.14~ 기동 돌진 (5등급)', sourceType: 'skill_gem', activeGem: '찢는 질주', supports: ['빠른 공격 I', '포악함 I'] },
          { role: 'Lv.14~ 보스 출혈 (5등급)', sourceType: 'skill_gem', activeGem: '천공', supports: ['상처 벌리기'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 4등급 정신력 젬 각인' },
        ],
        rotation: 'Lv.1~13: 모래 휩쓸기 + 피 묻은 칼날 | Lv.14+: 찢는 질주로 진입 → 모래 휩쓸기 → 보스 천공 출혈 유지',
        gearAdvice: '물리 공격력이 높은 한손 검과 막기 확률이 붙은 방패를 착용하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '2막 세케마의 시련에서 나이트 전직 후 종자(Squire)를 소환하고, 2등급 보조 젬([포악함 II])을 연결합니다.',
        skillLinks: [
          { role: '주력 광역', sourceType: 'skill_gem', activeGem: '모래 휩쓸기', supports: ['빠른 공격 I', '포악함 II', '범위 확대 I'] },
          { role: '기동 돌진', sourceType: 'skill_gem', activeGem: '찢는 질주', supports: ['빠른 공격 I', '기세'] },
          { role: '보스 출혈 찌르기', sourceType: 'skill_gem', activeGem: '천공', supports: ['포악함 II', '지속시간 연장 I'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '출혈 처치 폭발 유지' },
        ],
        rotation: '찢는 질주 진입 → 모래 휩쓸기 → 천공 출혈 유지',
        gearAdvice: '종자(Squire)에게 방어력이 높고 저항/오라 옵션이 좋은 장비를 넘겨주면 본체도 이득을 봅니다.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [전쟁 깃발]을 함께 켜고, Lv.41(11등급) 핵심 보스 청산기 [내장 적출]과 3등급 보조 젬 [근접 전투 I]를 연결합니다!',
        skillLinks: [
          { role: '주력 광역', sourceType: 'skill_gem', activeGem: '모래 휩쓸기', supports: ['빠른 공격 I', '포악함 II', '범위 확대 II'] },
          { role: '출혈 청산 폭딜 (11등급)', sourceType: 'skill_gem', activeGem: '내장 적출', supports: ['근접 전투 I', '범위 집중', '포악함 II'] },
          { role: '기동 돌진', sourceType: 'skill_gem', activeGem: '찢는 질주', supports: ['빠른 공격 I', '근접 전투 I'] },
          { role: 'Lv.1~ 출혈·단일 (1등급)', sourceType: 'skill_gem', activeGem: '피 묻은 칼날', supports: ['포악함 I', '상처 벌리기'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '맵핑 혈액 폭발' },
          { gem: '전쟁 깃발', cost: 30, note: '보스전 깃발 전개로 공격력·공속 대폭 상승' },
        ],
        rotation: '전쟁 깃발 설치 → 모래 휩쓸기/피 묻은 칼날 출혈 → 내장 적출로 일격 폭딜',
        gearAdvice: '공격 속도 장갑과 물리 피해 추가 반지 2개로 한손 검의 DPS를 보충하세요.',
      },
      {
        bracketId: 'act5_6',
        questFocus: '4보조 소켓 & 4등급 보조 젬([빠른 공격 II], [묵직한 휘두르기]) 확장 및 3차 전직! 방패 막기 50%+ 세팅이 완성됩니다.',
        skillLinks: [
          { role: '4보조 주력', sourceType: 'skill_gem', activeGem: '모래 휩쓸기', supports: ['빠른 공격 II', '묵직한 휘두르기', '포악함 II', '범위 확대 II'] },
          { role: '4보조 보스 청산', sourceType: 'skill_gem', activeGem: '내장 적출', supports: ['근접 전투 I', '범위 집중', '포악함 II', '빠른 공격 II'] },
          { role: '출혈 세팅', sourceType: 'skill_gem', activeGem: '피 묻은 칼날', supports: ['빠른 공격 II', '효율 I', '포악함 II'] },
          { role: '기동 돌진', sourceType: 'skill_gem', activeGem: '찢는 질주', supports: ['빠른 공격 I', '근접 전투 I'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '클리어 폭발' },
          { gem: '전쟁 깃발', cost: 30, note: '보스 화력 버프' },
          { gem: '주운 판금', cost: 30, note: '방어도 추가 확보' },
        ],
        rotation: '찢는 질주 진입 → 모래 휩쓸기 정리 → 보스전 전쟁 깃발 + 피 묻은 칼날 → 내장 적출',
        gearAdvice: '원소 저항 75% 캡 및 물리 피해 추가가 붙은 고티어 검 확보.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 4차 전직 완성. 5등급 보조 젬 [중량] + 종자 풀장비 세팅으로 아틀라스 보스와 맵핑을 정복합니다.',
        skillLinks: [
          { role: '5보조 주력 광역', sourceType: 'skill_gem', activeGem: '모래 휩쓸기', supports: ['빠른 공격 II', '묵직한 휘두르기', '포악함 II', '범위 확대 II', '근접 전투 I'] },
          { role: '5보조 보스 마무리', sourceType: 'skill_gem', activeGem: '내장 적출', supports: ['근접 전투 I', '중량', '범위 집중', '포악함 II', '빠른 공격 II'] },
          { role: '출혈 보조', sourceType: 'skill_gem', activeGem: '피 묻은 칼날', supports: ['빠른 공격 II', '포악함 II', '효율 I'] },
          { role: '기동 돌진', sourceType: 'skill_gem', activeGem: '찢는 질주', supports: ['빠른 공격 I', '근접 전투 I'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '폭발 맵핑' },
          { gem: '전쟁 깃발', cost: 30, note: '전투 화력 버프' },
          { gem: '주운 판금', cost: 30, note: '물리 방어' },
          { gem: '비전 흘려보내기', cost: 30, note: '막기/흘려보내기 시 반격 오라 (정신력 추가 시)' },
        ],
        rotation: '찢는 질주 & 모래 휩쓸기 맵핑 | 보스: 전쟁 깃발 + 비전 흘려보내기 + 내장 적출',
        gearAdvice: '물리 DPS 450+ 한손 검 + [초록엄니]/[극락] 고유 검 활용 시 2인분 화력을 발휘합니다.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (한손 검)', baseType: '성역 칼날 / 낫 검', priorityMods: ['물리 피해 #% 증가', '물리 피해 추가', '공격 속도 #%', '근접 스킬 레벨 +2~4'], runeOrCore: '물리 % / 공속 룬', uniqueOptions: ['Greentusk', 'Elysium'] },
      { slot: '보조무기 (방패)', baseType: '문장 방패 / 연 방패', priorityMods: ['막기 확률 #%', '방어도/회피', '생명력 최대치', '원소 저항'], runeOrCore: '방어/저항 룬', uniqueOptions: ['Svalinn', 'Oaksworn'] },
      { slot: '투구', baseType: 'STR/DEX 복합 투구', priorityMods: ['생명력 최대치', '방어도 & 회피', '원소 저항', '정확도'], runeOrCore: '저항 룬', uniqueOptions: ["Atziri's Disdain", "Alpha's Howl"] },
      { slot: '갑옷', baseType: 'STR/DEX 복합 갑옷', priorityMods: ['방어도 & 회피', '생명력 최대치', '정신력 (+30~50)', '원소 저항'], runeOrCore: '방어 % 룬', uniqueOptions: ['Belly of the Beast', 'Morior Invictus'] },
      { slot: '장갑', baseType: 'STR/DEX 건틀릿', priorityMods: ['공격 시 물리 피해 추가', '공격 속도', '근접 스킬 레벨', '생명력 최대치'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Deathblow', "Atziri's Acuity"] },
      { slot: '장화', baseType: 'STR/DEX 장화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Wake of Destruction'] },
      { slot: '목걸이', baseType: '태양 / 호박 목걸이', priorityMods: ['근접 스킬 레벨 +2~3', '정신력', '생명력 최대치', '치명타/물리 피해'], runeOrCore: '성유 부여: 칼날 무희 / 기수', uniqueOptions: ['The Anvil', 'Astramentis'] },
      { slot: '반지', baseType: '철 / 분광 반지', priorityMods: ['공격 시 물리 피해 추가', '생명력 최대치', '원소/카오스 저항', '생명력/마나 흡수'], runeOrCore: '—', uniqueOptions: ["Ming's Heart", "Thief's Torment"] },
      { slot: '허리띠', baseType: '무거운 / 세공 허리띠', priorityMods: ['생명력 최대치', '방어도', '원소 저항', '호신부 슬롯'], runeOrCore: '기절/출혈 방지 호신부', uniqueOptions: ['Headhunter', 'Ingenuity'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크', priorityMods: ['즉시 생명력 회복 / 충전 증가'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },
];

// Keep the validated physical spear links and the companion ascendancy in sync
// with their source guides. Ring bonuses belong to the Ritualist only.
function rakeSpiritWalker() {
  const bleed=EXTRA_BUILDS_PART2.find(b=>b.id==='huntress-ritualist-bleed');
  const walker=EXTRA_BUILDS_PART2.find(b=>b.id==='huntress-spiritwalker-frost');
  const tame=walker.stages[1].skillLinks.find(l=>l.activeGem==='짐승 길들이기');
  const focus=[
    '창 찌르기로 시작해 Lv.6 갈퀴질을 각인하세요. 안개 속의 왕 보상 후 피의 전령을 켜고 Lv.14에 신속한 공격을 추가합니다.',
    'Lv.22에 피의 사냥과 짐승 길들이기를 각인하세요. 은빛날개가 있으면 유지하세요. 1차 전직에서 자연의 질서를 찍은 뒤 바스티리 외곽의 토성파괴자도 포획할 수 있습니다.',
    '2차 전직에서 야생 보호자를 선택하세요. 곰 혼백은 반려수 제한과 별개이므로 은빛날개와 함께 활성화하고 남는 정신력으로 피의 전령을 켜세요.',
    '3차 전직 모리건의 균형으로 주 무기 피해가 반려수 공격에 더해집니다. 창을 교체할 때 물리 피해와 반려수 피해를 함께 확인하세요.',
    '4차 우상 숭배를 찍으면 우상이 아닌 증강물마다 원소 저항이 감소합니다. 우상 교체 후 저항과 반려수 점유량을 다시 확인하세요.',
  ];
  const gear=[
    '물리 피해가 높은 창과 생명력·저항이 있는 버클러를 우선하세요.',
    'Lv.10 사슬침 또는 물리 피해가 높은 희귀 창을 사용하고, 갑옷과 목걸이에서 정신력을 확보하세요.',
    'Lv.33 사이타의 창은 출혈 피해를 더 빨리 줍니다. 물리 피해가 더 높은 희귀 창과 비교하세요.',
    '물리 피해가 높은 창, 이동 속도 장화, 생명력과 저항이 붙은 반지를 사용하세요.',
    '반려수 유지가 가능한 정신력을 먼저 확보하고 창의 물리 피해와 출혈 피해를 높이세요.',
  ];
  return {
    ...bleed,id:'huntress-spiritwalker-rake',mainPathTemplateId:bleed.id,
    priorityNotables:walker.priorityNotables,
    ascendancyId:walker.ascendancyId,ascStartId:walker.ascStartId,
    ascendancyNameKo:walker.ascendancyNameKo,ascendancyNameEn:walker.ascendancyNameEn,
    ascendancyPreferredNodes:walker.ascendancyPreferredNodes,ascendancyKeywords:walker.ascendancyKeywords,
    buildTitleKo:'갈퀴질 & 피의 사냥 · 반려수 스피릿 워커',buildTitleEn:'Rake & Blood Hunt Companion Spirit Walker',
    archetypeBadgeKo:'출혈 · 반려수',tier:'커스텀',ratings:undefined,
    playstyleTags:['물리 창','출혈','반려수'],
    altAscendancyNote:'반려수 관리보다 반지 3개를 활용한 본체 강화가 좋다면 갈퀴질 리추얼리스트를 선택하세요.',
    summaryKo:'갈퀴질로 출혈을 걸고 피의 사냥으로 마무리하는 창 빌드입니다. 반려수가 전선을 맡지만, 소환에 쓸 정신력과 물리 피해가 높은 창이 필요합니다.',
    synergyPillars:[
      {title:'갈퀴질과 피의 사냥',detail:'적이 혈액상실을 겪은 뒤 피의 사냥으로 출혈을 소모하세요. 폭발 후 갈퀴질로 다시 출혈을 겁니다.'},
      {title:'물리 창과 모리건의 균형',detail:'창의 물리 피해는 출혈의 기반입니다. 3차 전직 후 반려수도 주 무기 피해의 60%만큼 추가 공격 피해를 얻습니다.'},
      {title:'빌드 근거',detail:'poe.ninja의 갈퀴질 스피릿 워커 사례를 참고해 구성한 커스텀 가이드입니다. 반려수 피해는 주력기 비교 점수와 별도로 판단하세요.'},
    ],
    stages:bleed.stages.map((st,i)=>({
      ...st,questFocus:focus[i],gearAdvice:gear[i],
      skillLinks:i===1?[...st.skillLinks,{...tame,role:'포획용 · 전투 전 준비',supports:[]}]:
        st.skillLinks.filter(l=>l.activeGem!=='솔라리스의 창'),
      spiritSetup:[{...st.spiritSetup[0],note:i?'반려수 소환 후 점유 여유가 있을 때만 피의 전령을 활성화하세요.':'정신력 30 확보 후 사용하세요.'}],
      rotation:i?'갈퀴질로 출혈 → 혈액상실 확인 → 피의 사냥 → 갈퀴질 재사용':st.rotation,
    })),
    equipmentSlots:bleed.equipmentSlots.map(s=>{
      if (s.slot.startsWith('반지')) return {...s,slot:'반지',baseType:'철 / 분광 반지',uniqueOptions:[]};
      if (s.slot==='무기 (창)') return {...s,uniqueOptions:["Saitha's Spear",'Chainsting']};
      return s;
    }),
  };
}

const ALL_RAW_BUILDS = [
  ...FLAGSHIP_BUILD_DEFINITIONS,
  ...EXTRA_BUILDS_PART1,
  ...EXTRA_BUILDS_PART2,
  rakeSpiritWalker(),
];

const CANONICAL_CLASS_ORDER = [
  'Warrior',
  'Ranger',
  'Witch',
  'Sorceress',
  'Mercenary',
  'Monk',
  'Huntress',
  'Druid',
  'Shadow',
  'Duelist',
];

export const BUILD_DEFINITIONS = CANONICAL_CLASS_ORDER.flatMap((classId) =>
  ALL_RAW_BUILDS.filter((b) => b.classId === classId)
);
