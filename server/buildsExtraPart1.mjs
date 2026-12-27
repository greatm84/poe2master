// Extra Recommended Builds Part 1: Classes 1–5 (Warrior, Ranger, Witch, Sorceress, Mercenary)

const painOffering = {
  role: '소환수 버프',
  sourceType: 'skill_gem',
  activeGem: '고통의 공물',
  levelUpPolicy: 'optional_upgrade',
  levelUpBadgeKo: '여유 시 레벨업',
  levelUpNote: '캐릭터 Lv.14부터 5등급으로 각인할 수 있습니다. 젬 레벨이 오르면 소환수 피해와 공격·시전 속도 버프가 강해집니다. 해골 방화범을 먼저 올리고, 지능과 마나가 충분하면 현재 각인 가능한 최고 등급까지 올리세요.',
};

export const EXTRA_BUILDS_PART1 = [
  // =========================================================================
  // 1B. WARRIOR — WARBRINGER (TOTEM & ARMOUR BREAK)
  // =========================================================================
  {
    id: 'warrior-warbringer-totem',
    classId: 'Warrior',
    classNameKo: '워리어',
    classNameEn: 'Warrior',
    weaponTabKo: '철퇴',
    attr: 'STR',
    isNew10: false,
    classIndex: 6,
    startNodeId: '47175',
    ascendancyId: 'Warrior2',
    ascStartId: '33812',
    ascendancyNameKo: '워브링어',
    ascendancyNameEn: 'Warbringer',
    altAscendancyNote: '직접 강타 위주라면 [타이탄], 초반 저항과 화염 방어가 편한 빌드는 [스미스 오브 키타바]를 선택하세요.',
    archetypeBadgeKo: '토템 · 방어구 파괴',
    tier: 'S',
    playstyleTags: ['선대의 전사 토템', '방어구 완전 파괴', '비취 방어막', '안전한 보스전'],
    ratings: { clear: 8, boss: 10, survival: 10, starterFriendly: 9 },
    buildTitleKo: '선대의 전사 토템 & 방어구 파괴 워브링어',
    buildTitleEn: 'Ancestral Warrior Totem & Armour Break Warbringer',
    attributePlan: {
      weights: { STR: 85, DEX: 15, INT: 0 },
      guideKo: '양손 철퇴·토템 체력 및 방어도 보너스를 위해 힘(85%) 최우선, 빠른 공격 등 녹색 보조 젬용 민첩(15%) 배분',
    },
    summaryKo:
      '워브링어의 방어구 마이너스 파괴(0 이하로 깎기)와 토템·함성 특화를 결합한 설치형 근접 전사. 보스 패턴을 피하면서 [충격파 토템]과 [선대의 전사 토템]이 끊임없이 땅을 울려 안정성과 보스 화력을 모두 잡습니다.',
    synergyPillars: [
      {
        title: '1. 워브링어 방어구 마이너스 파괴',
        detail: '[방어구 파괴자]와 [방어구 폭발]로 적 방어도를 0 이하까지 깎아 물리 피해가 1.4배 이상 증폭됩니다.',
      },
      {
        title: '2. 충격파 토템 + 선대의 전사 토템 이중 포화',
        detail: '초중반 [충격파 토템]으로 기틀을 잡고, Lv.52 이후 [선대의 전사 토템]이 합류해 보스를 자동으로 분쇄합니다.',
      },
      {
        title: '3. 비취의 전승 + 철의 수호 2중 생존',
        detail: '워브링어 고유 비취 중첩 피해 감쇄와 [철의 수호]·[주운 판금]으로 고티어 보스의 일격을 버텨냅니다.',
      },
      {
        title: '4. 함성 쿨다운 초기화 & 선대의 영혼 소환',
        detail: '함성을 외칠 때마다 주변 시체 폭발과 선대 영혼이 함께 튀어나와 맵핑 속도를 크게 끌어올립니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'totem', weight: 18 },
        { term: 'armour break', weight: 14 },
        { term: 'warcry', weight: 12 },
        { term: 'slam', weight: 12 },
        { term: 'physical damage', weight: 11 },
        { term: 'mace', weight: 10 },
        { term: 'maximum life', weight: 12 },
        { term: 'armour', weight: 10 },
        { term: 'area of effect', weight: 8 },
        { term: 'block', weight: 8 },
      ],
      avoidKeywords: ['energy shield', 'bow', 'crossbow', 'chaos damage', 'spell damage', 'trap', 'wand'],
      keystoneTargets: ['Ancestral Bond', 'Resolute Technique'],
    },
    ascendancyKeywords: ['imploding', 'armour', 'jade', 'warcry', 'totem', 'answered'],
    basicSkillGuides: [
      {
        skillNameKo: '철퇴 타격',
        grantSourceKo: '철퇴 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요 · 극초반 옵션',
        reasonKo: 'Lv.1부터 [지진]과 Lv.6 [충격파 토템]으로 사냥하므로 기본 평타에는 보조 젬을 쓰지 말고 토템/함성에 투자하세요.',
        optionalSupports: ['빠른 공격 I', '격노 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [지진]으로 여진 장판을 깔며 전진하세요. → Lv.6(3등급): 빌드 핵심 [충격파 토템]과 [방어구 파괴자] 해금 → Lv.10(+30 정신력): [주운 판금] 활성화.',
        skillLinks: [
          { role: 'Lv.1~ 여진 강타 (1등급)', sourceType: 'skill_gem', activeGem: '지진', supports: ['범위 확대 I'] },
          { role: 'Lv.6~ 메인 토템 (3등급)', sourceType: 'skill_gem', activeGem: '충격파 토템', supports: ['과잉 I', '포악함 I'] },
          { role: 'Lv.6~ 방어구 파쇄 (3등급)', sourceType: 'skill_gem', activeGem: '방어구 파괴자', supports: ['방어구 폭발', '방어구 철거자 I'] },
        ],
        spiritSetup: [
          { gem: '주운 판금', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 적 방어구 파괴 시 방어도 누적' },
        ],
        rotation: '방어구 파괴자 1~2타(파쇄) → 충격파 토템 설치 → 지진 보조 타격',
        gearAdvice: '물리 피해와 +근접 스킬 레벨이 붙은 양손 철퇴(또는 한손 철퇴+방패)를 착용하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(워브링어)에서 방어구 파괴 마이너스 노드를 찍고, Lv.31(9등급)에 [보강하는 함성]과 2등급 보조 젬([긴급한 토템 I], [방어구 철거자 I])을 연결합니다.',
        skillLinks: [
          { role: '메인 토템', sourceType: 'skill_gem', activeGem: '충격파 토템', supports: ['과잉 I', '긴급한 토템 I', '포악함 II'] },
          { role: '방어구 파쇄기', sourceType: 'skill_gem', activeGem: '방어구 파괴자', supports: ['빠른 공격 I', '방어구 폭발', '방어구 철거자 I'] },
          { role: '방어·강화 함성 (9등급)', sourceType: 'skill_gem', activeGem: '보강하는 함성', supports: ['지속시간 연장 I', '격노하는 함성'] },
        ],
        spiritSetup: [
          { gem: '주운 판금', cost: 30, note: '방어도 스택 유지' },
        ],
        rotation: '보강하는 함성 → 방어구 파괴자로 파쇄 → 충격파 토템 2기 유지',
        gearAdvice: '장갑·반지 물리 피해 추가 및 방패 막기 확률 30%+ 확보.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [주운 판금] + [철의 수호]를 동시 가동하고, 3등급 보조 젬 [파편 토템 I]·[긴급한 토템 I]을 연결합니다.',
        skillLinks: [
          { role: '메인 토템', sourceType: 'skill_gem', activeGem: '충격파 토템', supports: ['긴급한 토템 I', '파편 토템 I', '범위 확대 II'] },
          { role: '방어구 파쇄기', sourceType: 'skill_gem', activeGem: '방어구 파괴자', supports: ['빠른 공격 I', '방어구 폭발', '방어구 철거자 II'] },
          { role: '방어 함성', sourceType: 'skill_gem', activeGem: '보강하는 함성', supports: ['지속시간 연장 I', '범위 확대 II'] },
        ],
        spiritSetup: [
          { gem: '주운 판금', cost: 30, note: '방어구 파괴 시 방어도 보너스' },
          { gem: '철의 수호', cost: 30, note: '방어구·방패 시너지 생존 버프' },
        ],
        rotation: '함성 → 방어구 파괴자 파쇄 → 충격파 토템 집중 유지',
        gearAdvice: '원소 저항 65%+ 및 토템 최대 수/속도 패시브 노드 우선 투자.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) 핵심 궁극 토템 [선대의 전사 토템]과 [선대의 함성]이 해금됩니다! 4등급 보조 젬 [빠른 공격 II]·[묵직한 휘두르기]를 연결하세요.',
        skillLinks: [
          { role: '4보조 보스 토템 (내부 강타 장착 · 13등급)', sourceType: 'skill_gem', activeGem: '선대의 전사 토템', supports: ['빠른 공격 II', '묵직한 휘두르기', '긴급한 토템 I', '포악함 II'] },
          { role: '4보조 충격파 토템', sourceType: 'skill_gem', activeGem: '충격파 토템', supports: ['과잉 II', '긴급한 토템 I', '범위 확대 II', '강인한 토템 II'] },
          { role: '선대 함성 (13등급)', sourceType: 'skill_gem', activeGem: '선대의 함성', supports: ['화염 조율', '지속시간 연장 II'] },
        ],
        spiritSetup: [
          { gem: '주운 판금', cost: 30, note: '고단 방어도 유지' },
          { gem: '철의 수호', cost: 30, note: '물리 생존' },
          { gem: '긴요한 시기', cost: 30, note: '생명력 회복 및 상태이상 정화' },
        ],
        rotation: '선대의 함성 → 선대의 전사 토템 + 충격파 토템 설치 → 패턴 회피',
        gearAdvice: '근접 스킬 레벨 +4~5 양손 철퇴 2자루([거인의 피] 없이도 토템은 양손 무기 기준 딜 적용 가능) 또는 방패 병행.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & [선대의 유대] 핵심노드 완성. 5등급 보조 젬 [중량]·[순수한 잔인성]·[파편 토템 II]로 토템 군단 보스 극딜을 완성합니다.',
        skillLinks: [
          { role: '5보조 선대 토템 (내부 강타 장착)', sourceType: 'skill_gem', activeGem: '선대의 전사 토템', supports: ['빠른 공격 II', '묵직한 휘두르기', '긴급한 토템 I', '중량', '지속시간 연장 II'] },
          { role: '5보조 충격파 토템', sourceType: 'skill_gem', activeGem: '충격파 토템', supports: ['긴급한 토템 I', '파편 토템 II', '범위 확대 II', '격화되는 토템', '순수한 잔인성'] },
          { role: '방파·함성 연계', sourceType: 'skill_gem', activeGem: '선대의 함성', supports: ['보상 유예', '격앙된 함성 II', '노출의 함성'] },
        ],
        spiritSetup: [
          { gem: '주운 판금', cost: 30, note: '물리 방어' },
          { gem: '철의 수호', cost: 30, note: '방패/방어 보강' },
          { gem: '긴요한 시기', cost: 30, note: '지속 회복 유틸' },
        ],
        rotation: '선대의 함성 → 선대의 전사 토템 2~3기 + 충격파 토템 전개 → 무빙 회피만으로 보스 제압',
        gearAdvice: '근접 스킬 레벨 +5 양손 철퇴 + 목걸이 근접 레벨 +3 조합 시 토템 DPS가 기하급수적으로 증가합니다.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (주무기)', baseType: '양손 철퇴 (대형 철퇴 / 광신도 대형망치)', priorityMods: ['근접 스킬 레벨 +4~5', '물리 피해 #% 증가', '물리 피해 추가', '공격 속도 #%'], runeOrCore: '철 룬 (물리 피해 %)', uniqueOptions: ["Hrimnor's Hymn", 'Marohi Erqi'] },
      { slot: '보조무기 (방패)', baseType: '탑 방패 (스왑 또는 거인의 피 조합)', priorityMods: ['막기 확률 #%', '방어도', '생명력 최대치', '원소 저항'], runeOrCore: '저항 룬', uniqueOptions: ['Svalinn', 'Oaksworn'] },
      { slot: '투구', baseType: '순수 방어도 판금 투구', priorityMods: ['생명력 최대치', '방어도', '힘', '원소/카오스 저항'], runeOrCore: '저항 룬', uniqueOptions: ['Ezomyte Peak', "Atziri's Disdain"] },
      { slot: '갑옷', baseType: '대형 판금 갑옷', priorityMods: ['고수치 방어도 (1500+)', '생명력 최대치', '정신력 (+30~50)', '원소 저항'], runeOrCore: '방어도 % 영혼 핵', uniqueOptions: ["Kaom's Heart", 'Bramblejack'] },
      { slot: '장갑', baseType: '판금 건틀릿', priorityMods: ['근접 스킬 레벨 +1~2', '공격 속도', '생명력 최대치', '물리 피해 추가'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Deathblow'] },
      { slot: '장화', baseType: '판금 군화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '원소 저항 2줄', '방어도'], runeOrCore: '저항 룬', uniqueOptions: ['Birth of Fury'] },
      { slot: '목걸이', baseType: '태양 / 호박 목걸이', priorityMods: ['근접 스킬 레벨 +2~3', '정신력', '생명력 최대치', '힘 / 방어도'], runeOrCore: '성유 부여: 선대의 결속 / 육중한 타격', uniqueOptions: ['The Anvil', 'Astramentis'] },
      { slot: '반지', baseType: '철 / 분광 반지', priorityMods: ['공격 시 물리 피해 추가', '생명력 최대치', '원소/카오스 저항', '힘'], runeOrCore: '—', uniqueOptions: ["Ming's Heart", "Thief's Torment"] },
      { slot: '허리띠', baseType: '무거운 / 판금 허리띠', priorityMods: ['생명력 최대치', '방어도', '힘', '호신부 슬롯'], runeOrCore: '기절/동결 방지 호신부', uniqueOptions: ['Ingenuity', 'Meginord\'s Girdle'] },
      { slot: '플라스크 & 호신부', baseType: '궁극의 생명력 플라스크 + 돌 호신부', priorityMods: ['즉시 회복 / 충전 회복 증가'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },

  // =========================================================================
  // 1C. WARRIOR — SMITH OF KITAVA (FIRE SLAM & ULTRA TANK)
  // =========================================================================
  {
    id: 'warrior-kitava-fire',
    classId: 'Warrior',
    classNameKo: '워리어',
    classNameEn: 'Warrior',
    weaponTabKo: '철퇴',
    attr: 'STR',
    isNew10: false,
    classIndex: 6,
    startNodeId: '47175',
    ascendancyId: 'Warrior3',
    ascStartId: '5852',
    ascendancyNameKo: '스미스 오브 키타바',
    ascendancyNameEn: 'Smith of Kitava',
    altAscendancyNote: '순수 물리 여진 극딜은 [타이탄], 토템 위주 운용은 [워브링어] 전직이 좋습니다.',
    archetypeBadgeKo: '화염 · 초고저항 스타터',
    tier: 'S',
    playstyleTags: ['화염 전환 강타', '원소 저항 85%+', '화산 균열 연쇄', '대장간 무기 강화'],
    ratings: { clear: 9, boss: 9, survival: 10, starterFriendly: 10 },
    buildTitleKo: '화산 균열 & 대장간 망치 화염 스미스 오브 키타바',
    buildTitleEn: 'Volcanic Fissure & Forge Hammer Smith of Kitava',
    attributePlan: {
      weights: { STR: 85, DEX: 15, INT: 0 },
      guideKo: '양손/한손 철퇴 및 대장장이 방어구 보너스용 힘(85%) 집중, 공격 속도 보조 젬용 민첩(15%) 배분',
    },
    summaryKo:
      '스미스 오브 키타바 전직으로 모든 원소 저항과 최대 저항을 쉽게 채우고, [화산 균열]과 [대장간 망치]·[녹아내린 폭발]을 연쇄 점화시켜 화면을 용암으로 덮는 초안정 화염 워리어 빌드입니다.',
    synergyPillars: [
      {
        title: '1. 스미스 오브 키타바 원소 저항 무료 캡핑',
        detail: '전직 노드로 화염 저항의 일정 비율을 냉기·번개 저항 및 최대 저항으로 복사해 레지 맞추기 스트레스가 제로입니다.',
      },
      {
        title: '2. 화산 균열 + 지옥불 함성 용암 폭발',
        detail: '[화산 균열]이 바닥에 깔린 뒤 [지옥불 함성]과 강타가 적중할 때마다 용암 파동이 연쇄 폭발합니다.',
      },
      {
        title: '3. 대장간 망치 & 무기 담금질 화염 강타',
        detail: '대장간 테마 전직과 [대장간 망치]·[완벽한 타격]의 확정 점화로 단일 보스에게 높은 화상 지속 딜을 줍니다.',
      },
      {
        title: '4. 마그마 장벽 + 재의 전령 공수 일체',
        detail: '방패·방어 기반 [마그마 장벽]으로 막기 시 화염 반격을 가하고, [재의 전령]으로 잔몹을 태워 정리합니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'fire damage', weight: 16 },
        { term: 'ignite', weight: 12 },
        { term: 'slam', weight: 13 },
        { term: 'mace', weight: 12 },
        { term: 'maximum fire resistance', weight: 14 },
        { term: 'armour', weight: 11 },
        { term: 'maximum life', weight: 12 },
        { term: 'elemental damage', weight: 10 },
        { term: 'warcry', weight: 9 },
        { term: 'area of effect', weight: 9 },
      ],
      avoidKeywords: ['energy shield', 'bow', 'crossbow', 'chaos damage', 'minion', 'trap', 'wand'],
      keystoneTargets: ['Avatar of Fire', 'Resolute Technique'],
    },
    ascendancyKeywords: ['smith', 'fire', 'molten', 'metal', 'resistance', 'kitava'],
    ascendancyPreferredNodes: ['14960', '57959', '63401', '48537', '47236', '60298', '5386', '22541'],
    basicSkillGuides: [
      {
        skillNameKo: '철퇴 타격',
        grantSourceKo: '철퇴 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요',
        reasonKo: 'Lv.1부터 [녹아내린 용광로]·[지진]과 Lv.6 [지옥불 함성]을 쓰므로 기본 평타에는 보조 젬을 넣지 마세요.',
        optionalSupports: ['빠른 공격 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [녹아내린 용광로]와 [지진]으로 시작하세요. → Lv.6(3등급): [지옥불 함성] → Lv.10(+30 정신력): [재의 전령] → Lv.14(5등급): [완벽한 타격]·[녹아내린 폭발]을 각인합니다.',
        skillLinks: [
          { role: 'Lv.1~ 화염 타격 (1등급)', sourceType: 'skill_gem', activeGem: '녹아내린 용광로', supports: ['화염 조율', '빠른 공격 I'] },
          { role: 'Lv.6~ 화염 함성 (3등급)', sourceType: 'skill_gem', activeGem: '지옥불 함성', supports: ['지속시간 연장 I'] },
          { role: 'Lv.14~ 보스 점화기 (5등급)', sourceType: 'skill_gem', activeGem: '완벽한 타격', supports: ['점화 I', '영원한 화염 I'] },
          { role: 'Lv.14~ 투사체 화염 (5등급)', sourceType: 'skill_gem', activeGem: '녹아내린 폭발', supports: ['원소 병기 I', '범위 집중'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 4등급 정신력 젬 각인' },
        ],
        rotation: '지옥불 함성 → 녹아내린 용광로/완벽한 타격으로 점화 → 녹아내린 폭발로 마무리',
        gearAdvice: '화염 저항과 물리/화염 피해가 높은 철퇴를 우선 착용하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(스미스 오브 키타바) 후 Lv.22(7등급) 핵심 광역기 [화산 균열]과 Lv.31(9등급) [대장간 망치]를 각인합니다!',
        skillLinks: [
          { role: '메인 용암 균열 (7등급)', sourceType: 'skill_gem', activeGem: '화산 균열', supports: ['여진 I', '화염 조율', '빠른 공격 I'] },
          { role: '보스 점화 망치 (9등급)', sourceType: 'skill_gem', activeGem: '대장간 망치', supports: ['이글거리는 화염 I', '원소 병기 II', '점화 I'] },
          { role: '화염 함성', sourceType: 'skill_gem', activeGem: '지옥불 함성', supports: ['지속시간 연장 I', '격노하는 함성'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '화염 폭발 맵핑 유지' },
        ],
        rotation: '화산 균열 설치 → 지옥불 함성 → 대장간 망치 투하로 균열 연쇄 기폭',
        gearAdvice: '화염 저항만 높여도 전직 시너지로 냉기/번개 저항이 함께 올라갑니다.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [재의 전령] + [마그마 장벽]을 함께 켜고, 3등급 보조 젬 [이글거리는 화염 II]·[원소 병기 II]를 연결합니다.',
        skillLinks: [
          { role: '메인 용암 균열', sourceType: 'skill_gem', activeGem: '화산 균열', supports: ['여진 I', '화염 조율', '빠른 공격 I'] },
          { role: '보스 점화 망치', sourceType: 'skill_gem', activeGem: '대장간 망치', supports: ['이글거리는 화염 II', '원소 병기 II', '범위 집중'] },
          { role: '화염 함성', sourceType: 'skill_gem', activeGem: '지옥불 함성', supports: ['지속시간 연장 I', '범위 확대 II'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '화염 연쇄 폭발' },
          { gem: '마그마 장벽', cost: 30, note: '방어 및 근접 화염 반격 장벽' },
        ],
        rotation: '지옥불 함성 → 화산 균열 2회 → 대장간 망치로 연속 발동',
        gearAdvice: '최대 생명력과 화염 피해 #% 증가 옵션을 장갑·반지에서 확보하세요.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) [신들의 망치] 해금 및 4보조 소켓 확장! 4등급 보조 젬 [화염 노출]·[빠른 공격 II]·[이글거리는 화염 III]로 화력을 폭발시킵니다.',
        skillLinks: [
          { role: '4보조 주력 균열', sourceType: 'skill_gem', activeGem: '화산 균열', supports: ['빠른 공격 II', '여진 II', '화염 조율', '원소 병기 II'] },
          { role: '4보조 대장간 망치', sourceType: 'skill_gem', activeGem: '대장간 망치', supports: ['이글거리는 화염 III', '화염 노출', '원소 병기 II', '범위 집중'] },
          { role: '궁극 일격 (13등급)', sourceType: 'skill_gem', activeGem: '신들의 망치', supports: ['이글거리는 화염 III', '전쟁의 주먹 II', '화염 조율'] },
          { role: '화염 함성', sourceType: 'skill_gem', activeGem: '지옥불 함성', supports: ['지속시간 연장 I', '범위 확대 II'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '맵핑 폭발' },
          { gem: '마그마 장벽', cost: 30, note: '생존 장벽' },
          { gem: '긴요한 시기', cost: 30, note: '생명력 회복 및 상태이상 해제' },
        ],
        rotation: '지옥불 함성 → 화산 균열 → 대장간 망치 → 보스 그로기 시 신들의 망치',
        gearAdvice: '모든 원소 저항 80%+ 확보 시 캠페인 보스의 원소 공격을 거의 무시할 수 있습니다.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) + [불의 화신] 핵심노드 연계. 5등급 보조 젬 [화염 숙련]·[점화 III]·[중량]으로 불멸의 화염 전사를 완성합니다.',
        skillLinks: [
          { role: '5보조 주력 균열', sourceType: 'skill_gem', activeGem: '화산 균열', supports: ['빠른 공격 II', '여진 II', '화염 숙련', '원소 병기 II', '묵직한 휘두르기'] },
          { role: '5보조 대장간 망치', sourceType: 'skill_gem', activeGem: '대장간 망치', supports: ['이글거리는 화염 III', '점화 III', '화염 노출', '원소 병기 II', '범위 집중'] },
          { role: '보스 일격기', sourceType: 'skill_gem', activeGem: '신들의 망치', supports: ['중량', '이글거리는 화염 III', '점화 III', '전쟁의 주먹 II'] },
          { role: '화염 함성', sourceType: 'skill_gem', activeGem: '지옥불 함성', supports: ['지속시간 연장 I', '범위 확대 II'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '클리어 폭발' },
          { gem: '마그마 장벽', cost: 30, note: '막기/방어 반격' },
          { gem: '긴요한 시기', cost: 30, note: '회복 유틸' },
        ],
        rotation: '지옥불 함성 → 화산 균열 → 대장간 망치 & 신들의 망치로 용암 연쇄 폭격',
        gearAdvice: '고물리/화염 양손 철퇴 + 대장장이 걸작 갑옷으로 최대 원소 저항 85%+ 세팅.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (주무기)', baseType: '양손 철퇴 / 대형망치', priorityMods: ['물리/화염 피해 추가', '물리/원소 피해 #% 증가', '근접 스킬 레벨 +3~5', '공격 속도'], runeOrCore: '화염 피해 / 물리 % 룬', uniqueOptions: ["Hrimnor's Hymn", 'The Hammer of Faith'] },
      { slot: '보조무기 (방패)', baseType: '탑 방패 (한손+방패 또는 거인의 피)', priorityMods: ['막기 확률 #%', '화염 저항', '생명력 최대치', '방어도'], runeOrCore: '화염 저항 룬', uniqueOptions: ['Rise of the Phoenix', 'Svalinn'] },
      { slot: '투구', baseType: '순수 방어도 판금 투구', priorityMods: ['생명력 최대치', '방어도', '화염 저항', '힘'], runeOrCore: '화염 저항 룬', uniqueOptions: ['Ezomyte Peak'] },
      { slot: '갑옷', baseType: '일반/고급 판금 갑옷 (스미스 걸작)', priorityMods: ['대장장이의 걸작 노드 시 일반(흰) 갑옷 커스텀 또는 고방어/정신력 갑옷'], runeOrCore: '방어도 % 영혼 핵', uniqueOptions: ["Kaom's Heart", 'Bramblejack'] },
      { slot: '장갑', baseType: '판금 건틀릿', priorityMods: ['공격 시 화염/물리 피해 추가', '공격 속도', '근접 스킬 레벨', '생명력 최대치'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Deathblow'] },
      { slot: '장화', baseType: '판금 군화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '화염/카오스 저항'], runeOrCore: '저항 룬', uniqueOptions: ['Birth of Fury'] },
      { slot: '목걸이', baseType: '태양 / 루비 목걸이', priorityMods: ['근접 스킬 레벨 +2~3', '정신력', '생명력 최대치', '화염 저항'], runeOrCore: '성유 부여: 화염 숙련 / 육중한 타격', uniqueOptions: ['The Anvil', 'Yoke of Suffering'] },
      { slot: '반지', baseType: '루비 / 분광 반지', priorityMods: ['공격 시 화염/물리 피해 추가', '화염 저항', '생명력 최대치', '화염 피해 #%'], runeOrCore: '—', uniqueOptions: ["Berek's Pass", "Ming's Heart"] },
      { slot: '허리띠', baseType: '무거운 / 판금 허리띠', priorityMods: ['생명력 최대치', '화염 저항', '방어도', '호신부 슬롯'], runeOrCore: '기절/점화 방지 호신부', uniqueOptions: ['Molten Tenet', 'Ingenuity'] },
      { slot: '플라스크 & 호신부', baseType: '궁극의 생명력 플라스크 + 루비 호신부', priorityMods: ['즉시 회복 / 충전 증가'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },

  // =========================================================================
  // 2B. RANGER — PATHFINDER (POISON & GAS ARROW)
  // =========================================================================
  {
    id: 'ranger-pathfinder-poison',
    classId: 'Ranger',
    classNameKo: '레인저',
    classNameEn: 'Ranger',
    weaponTabKo: '활',
    attr: 'DEX',
    isNew10: false,
    classIndex: 2,
    startNodeId: '50459',
    ascendancyId: 'Ranger3',
    ascStartId: '1583',
    ascendancyNameKo: '패스파인더',
    ascendancyNameEn: 'Pathfinder',
    altAscendancyNote: '순수 번개 원거리 고속 맵핑은 [데드아이] 전직이 가장 빠릅니다.',
    archetypeBadgeKo: '독 지속피해 · 스타터',
    tier: 'S',
    playstyleTags: ['가스 화살 구름', '중독 중첩 2배', '이동 페널티 감소', '저예산 스타터'],
    ratings: { clear: 9, boss: 9, survival: 9, starterFriendly: 10 },
    buildTitleKo: '가스 화살 & 독 폭발 화살 맹독 패스파인더',
    buildTitleEn: 'Gas Arrow & Poisonburst Arrow Pathfinder',
    attributePlan: {
      weights: { DEX: 80, INT: 15, STR: 5 },
      guideKo: '활·중독 스킬 요구치를 위해 민첩(80%) 집중, 카오스/유틸 보조 젬용 지능(15%)·힘(5%) 소량 보충',
    },
    summaryKo:
      '패스파인더의 중독 중첩 2배 및 중독 전염 시너지를 극대화한 활 지속피해 스타터. 공격 중 이동 속도 페널티가 크게 줄어 보스 패턴을 걸어다니며 피하면서 [가스 화살]과 [독 폭발 화살]로 적을 녹입니다.',
    synergyPillars: [
      {
        title: '1. 패스파인더 압도적인 맹독성(중독 중첩 2배)',
        detail: '적에게 거는 중독 최대 중첩 수를 2배로 늘리고 주변 적으로 중독을 전염시켜 방 전체를 한 번에 지웁니다.',
      },
      {
        title: '2. 가스 화살 + 덩굴 화살 지속 독 장판',
        detail: '[가스 화살]이 뿜어내는 독구름과 [덩굴 화살]의 카오스 연결이 보스의 발밑에서 끊임없이 중독 스택을 쌓습니다.',
      },
      {
        title: '3. 끊임없는 추적(공격 중 이동 속도 유지)',
        detail: '활을 당기며 이동할 때 감속이 대폭 완화되어 카이팅과 생존력이 전 클래스 중 최상위권입니다.',
      },
      {
        title: '4. 역병의 전령 + 독성 운반자 시너지',
        detail: '중독 스택이 터질 때마다 [역병의 전령]과 [독성 운반자]가 광역 카오스 파동을 터뜨립니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'poison', weight: 18 },
        { term: 'chaos damage', weight: 14 },
        { term: 'bow', weight: 13 },
        { term: 'projectile', weight: 11 },
        { term: 'damage over time', weight: 13 },
        { term: 'evasion', weight: 10 },
        { term: 'movement speed', weight: 10 },
        { term: 'attack speed', weight: 10 },
        { term: 'ailment', weight: 9 },
        { term: 'flask', weight: 7 },
      ],
      avoidKeywords: ['two handed', 'mace', 'slam', 'totem', 'minion', 'armour', 'spell damage'],
      keystoneTargets: [],
    },
    ascendancyKeywords: ['poison', 'toxic', 'pursuit', 'flask', 'sustainable', 'path'],
    ascendancyChoices: {
      '57141': {
        choiceKey: '58379',
        reasonKo:
          '중독된 대상에게 명중 시 가연성 독성 가스 구름을 생성해 가스 화살·독 폭발 화살의 중독·기폭 루프와 직결됩니다.',
      },
    },
    basicSkillGuides: [
      {
        skillNameKo: '활 사격',
        grantSourceKo: '활 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요',
        reasonKo: 'Lv.1부터 [독 폭발 화살]로 바로 중독 사냥을 시작하므로 기본 [활 사격]에는 보조 젬을 투자하지 마세요.',
        optionalSupports: ['빠른 공격 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [독 폭발 화살]로 시작하세요([중독 I] 보조는 1.0에서 삭제되었으므로 [격화되는 중독]과 [부식]을 연결!). → Lv.6(3등급): [덩굴 화살] → Lv.10(+30 정신력): [바람의 무희] → Lv.14(5등급): [맹독성 종양] 각인.',
        skillLinks: [
          { role: 'Lv.1~ 주력 독 화살 (1등급)', sourceType: 'skill_gem', activeGem: '독 폭발 화살', supports: ['격화되는 중독', '부식'] },
          { role: 'Lv.6~ 보스 덩굴 (3등급)', sourceType: 'skill_gem', activeGem: '덩굴 화살', supports: ['지속시간 연장 I'] },
          { role: 'Lv.14~ 보스 종양 (5등급)', sourceType: 'skill_gem', activeGem: '맹독성 종양', supports: ['다중 사격 I', '범위 확대 I'] },
        ],
        spiritSetup: [
          { gem: '바람의 무희', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 회피/생존 확보 (또는 독성 운반자)' },
        ],
        rotation: '덩굴 화살 + 맹독성 종양 설치 → 독 폭발 화살 연사',
        gearAdvice: '물리 피해 + 카오스 피해 추가가 붙은 활과 화살통을 챙기세요(독 피해는 물리+카오스 기반).',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(패스파인더) 후 Lv.22(7등급) 빌드 핵심 [가스 화살]이 해금됩니다! 2등급 보조 젬 [치명적인 중독 I]·[터져 나오는 역병]을 연결하세요.',
        skillLinks: [
          { role: '주력 구름 화살 (7등급)', sourceType: 'skill_gem', activeGem: '가스 화살', supports: ['치명적인 중독 I', '부식', '다중 사격 II'] },
          { role: '맵핑 독 폭발', sourceType: 'skill_gem', activeGem: '독 폭발 화살', supports: ['격화되는 중독', '터져 나오는 역병', '빠른 공격 I'] },
          { role: '보스 종양', sourceType: 'skill_gem', activeGem: '맹독성 종양', supports: ['격화되는 중독', '범위 확대 I'] },
          { role: 'Lv.6~ 보스 덩굴 (3등급)', sourceType: 'skill_gem', activeGem: '덩굴 화살', supports: ['지속시간 연장 I'] },
        ],
        spiritSetup: [
          { gem: '역병의 전령', cost: 30, note: 'Lv.26(8등급) 해금 · 중독 처치 시 주변 전파 (해금 전 바람의 무희 유지)' },
        ],
        rotation: '덩굴 화살 + 맹독성 종양 → 가스 화살 2발 깔고 독 폭발 화살 연사',
        gearAdvice: '활과 화살통에서 물리 피해 추가 + 공격 속도를 최우선으로 맞추세요.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [역병의 전령] + [바람의 무희] 동시 운용! 3등급 보조 젬 [독사 구름]·[독 포자]로 광역 중독을 키웁니다.',
        skillLinks: [
          { role: '주력 가스 화살', sourceType: 'skill_gem', activeGem: '가스 화살', supports: ['치명적인 중독 I', '독사 구름', '다중 사격 II'] },
          { role: '맵핑 독 폭발', sourceType: 'skill_gem', activeGem: '독 폭발 화살', supports: ['격화되는 중독', '터져 나오는 역병', '관통 II'] },
          { role: '보스 종양', sourceType: 'skill_gem', activeGem: '맹독성 종양', supports: ['독 포자', '범위 확대 II'] },
        ],
        spiritSetup: [
          { gem: '역병의 전령', cost: 30, note: '중독 폭발 전염' },
          { gem: '바람의 무희', cost: 30, note: '원거리 회피 생존' },
        ],
        rotation: '맹독성 종양 → 가스 화살 구름 생성 → 무빙하며 독 폭발 화살',
        gearAdvice: '중독 피해 #% 및 중독 지속시간 옵션이 붙은 반지/목걸이 착용.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) [맹독성 영역] 해금 및 4보조 소켓·4등급 보조 젬([치명적인 중독 II], [빠른 공격 II]) 적용!',
        skillLinks: [
          { role: '4보조 가스 화살', sourceType: 'skill_gem', activeGem: '가스 화살', supports: ['치명적인 중독 II', '독사 구름', '다중 사격 II', '부식'] },
          { role: '4보조 독 폭발', sourceType: 'skill_gem', activeGem: '독 폭발 화살', supports: ['빠른 공격 II', '터져 나오는 역병', '격화되는 중독', '관통 II'] },
          { role: '맹독 장판 (13등급)', sourceType: 'skill_gem', activeGem: '맹독성 영역', supports: ['지속시간 연장 II', '범위 확대 II', '독 포자'] },
          { role: '보스 종양', sourceType: 'skill_gem', activeGem: '맹독성 종양', supports: ['독 포자', '범위 확대 II'] },
        ],
        spiritSetup: [
          { gem: '역병의 전령', cost: 30, note: '전염 클리어' },
          { gem: '바람의 무희', cost: 30, note: '회피 버프' },
          { gem: '혼의 춤', cost: 30, note: '회피/ES 2중 생존' },
        ],
        rotation: '맹독성 영역 + 맹독성 종양 → 가스 화살 → 독 폭발 화살 난사',
        gearAdvice: '원소 저항 75% 캡 + 물리/카오스 DPS 높은 쌍현궁 확보.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 패스파인더 4차 전직 완성. 5등급 보조 젬 [유지되는 대지 II]·[치명적인 중독 II]로 피나클 보스를 중독사로 녹입니다.',
        skillLinks: [
          { role: '5보조 보스 가스 화살', sourceType: 'skill_gem', activeGem: '가스 화살', supports: ['치명적인 중독 II', '독사 구름', '다중 사격 II', '부식', '유지되는 대지 II'] },
          { role: '5보조 맵핑 독 폭발', sourceType: 'skill_gem', activeGem: '독 폭발 화살', supports: ['빠른 공격 II', '터져 나오는 역병', '격화되는 중독', '관통 III', '치명적인 중독 II'] },
          { role: '맹독 영역', sourceType: 'skill_gem', activeGem: '맹독성 영역', supports: ['지속시간 연장 II', '범위 확대 II', '독 포자'] },
        ],
        spiritSetup: [
          { gem: '역병의 전령', cost: 30, note: '맵핑 코어' },
          { gem: '바람의 무희', cost: 30, note: '생존 코어' },
          { gem: '혼의 춤', cost: 30, note: 'ES 회복' },
          { gem: '독성 운반자', cost: 30, note: '추가 정신력 확보 시 중독 폭발력 강화' },
        ],
        rotation: '맹독성 영역(보스) + 가스 화살 중첩 → 독 폭발 화살로 쾌속 맵핑',
        gearAdvice: '[뱀 구덩이] 반지나 [죽음의 하프]/[과부우박] 등 활/중독 시너지 고유 장비 활용.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (활)', baseType: '쌍현궁 / 문화 활', priorityMods: ['물리/카오스 피해 추가', '물리 피해 #% 증가', '공격 속도', '투사체 스킬 레벨 +3~4'], runeOrCore: '물리 % / 카오스 룬', uniqueOptions: ['Death\'s Harp', 'Widowhail'] },
      { slot: '보조무기 (화살통)', baseType: '넓은촉 / 준비된 화살통', priorityMods: ['물리/카오스 피해 추가', '활 스킬 피해', '공격 속도', '중독/투사체 속도'], runeOrCore: '—', uniqueOptions: ["Asphyxia's Wrath", 'Drillneck'] },
      { slot: '투구', baseType: '회피/ES 복합 투구', priorityMods: ['생명력 최대치', '회피/ES', '원소 저항', '카오스 저항'], runeOrCore: '저항 룬', uniqueOptions: ["Atsak's Sight", "Starkonja's Head"] },
      { slot: '갑옷', baseType: '회피/ES 복합 갑옷', priorityMods: ['회피 900+ & ES 250+', '생명력 최대치', '정신력 (+30~50)', '원소 저항'], runeOrCore: '방어/저항 룬', uniqueOptions: ['Queen of the Forest', "Hyrri's Ire"] },
      { slot: '장갑', baseType: '회피 장갑', priorityMods: ['공격 시 물리/카오스 피해', '공격 속도', '중독 피해/지속시간', '생명력 최대치'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Snakebite'] },
      { slot: '장화', baseType: '회피 장화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Seven-League Step'] },
      { slot: '목걸이', baseType: '비취 / 태양 목걸이', priorityMods: ['투사체 스킬 레벨 +2~3', '정신력', '생명력 최대치', '중독/카오스 피해'], runeOrCore: '성유 부여: 맹독성 타격 / 시드는 손길', uniqueOptions: ['Astramentis', 'Serpent\'s Egg'] },
      { slot: '반지', baseType: '자수정 / 분광 반지', priorityMods: ['공격 시 물리 피해 추가', '중독 피해 #%', '생명력 최대치', '원소/카오스 저항'], runeOrCore: '—', uniqueOptions: ['Snakepit', "Ming's Heart"] },
      { slot: '허리띠', baseType: '세공 / 다용도 허리띠', priorityMods: ['생명력 최대치', '원소 저항', '플라스크 회복', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Ingenuity', 'Headhunter'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크 + 해빙 호신부', priorityMods: ['패스파인더 플라스크 회복량 & 충전 유지'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },

  // =========================================================================
  // 2C. RANGER — DEADEYE (COLD / ICE SHOT)
  // =========================================================================
  {
    id: 'ranger-deadeye-ice',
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
    altAscendancyNote: '번개 화살 기반 고점 클리어는 [번개 화살 데드아이] 빌드를 참고하세요.',
    archetypeBadgeKo: '냉기 · 동결 폭발',
    tier: 'A+',
    playstyleTags: ['얼음의 전령 연쇄', '화면 동결 제어', '얼음촉 다중 폭격', '치명타 냉기 활'],
    ratings: { clear: 9, boss: 8, survival: 9, starterFriendly: 8 },
    buildTitleKo: '얼음 화살 & 얼음촉 화살 빙결 데드아이',
    buildTitleEn: 'Ice Shot & Freezing Salvo Deadeye',
    attributePlan: {
      weights: { DEX: 80, INT: 15, STR: 5 },
      guideKo: '활·치명타 및 녹색 스킬 요구치용 민첩(80%) 우선, 냉기·치명타 파란 보조 젬용 지능(15%) 배분',
    },
    summaryKo:
      '적을 즉각 얼려버리는 압도적 안정감의 냉기 활 빌드. Lv.14 [얼음 화살]과 [얼음의 전령]이 결합하면 몬스터 무리가 얼음 파편과 함께 연쇄 폭발하고, 보스전에는 [얼음촉 화살]을 충전해 일격에 동결시킵니다.',
    synergyPillars: [
      {
        title: '1. 얼음 화살 × 얼음의 전령 산산조각 연쇄',
        detail: '[얼음 화살]로 적을 동결시키고 처치하면 [얼음의 전령]이 주변 적을 연달아 얼리고 터뜨립니다.',
      },
      {
        title: '2. 얼음촉 화살 + 동결의 징표 보스 폭딜',
        detail: '보스에게 [동결의 징표]를 찍은 뒤 미리 누적된 [얼음촉 화살] 12발을 쏟아부어 즉각 동결과 폭딜을 넣습니다.',
      },
      {
        title: '3. 데드아이 순풍 + 원거리 사격 증폭',
        detail: '순풍으로 회피와 공격 속도를 올리고 추가 투사체로 부채꼴 냉기 화살 범위를 극대화합니다.',
      },
      {
        title: '4. 탈출 사격 + 회오리 사격 유틸 기동',
        detail: '적이 다가오면 [탈출 사격]으로 뒤로 도약하며 냉각 지대를 깔아 근접 피격을 원천 봉쇄합니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'cold damage', weight: 16 },
        { term: 'freeze', weight: 12 },
        { term: 'bow', weight: 14 },
        { term: 'projectile', weight: 13 },
        { term: 'critical', weight: 11 },
        { term: 'attack speed', weight: 11 },
        { term: 'evasion', weight: 9 },
        { term: 'movement speed', weight: 9 },
        { term: 'elemental damage', weight: 10 },
      ],
      avoidKeywords: ['two handed', 'mace', 'slam', 'totem', 'minion', 'armour', 'spell damage'],
      keystoneTargets: ['Acrobatics'],
    },
    ascendancyKeywords: ['projectile', 'tailwind', 'gathering', 'mark', 'far shot', 'mirage'],
    basicSkillGuides: [
      {
        skillNameKo: '활 사격',
        grantSourceKo: '활 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요',
        reasonKo: 'Lv.1부터 [탈출 사격]과 Lv.6 [얼어붙는 포화]를 거쳐 Lv.14 [얼음 화살]로 전환되므로 기본 평타는 비워두세요.',
        optionalSupports: ['빠른 공격 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [탈출 사격]과 [피뢰침]/[번개 화살]을 임시로 쓰다 Lv.6(3등급)에 [얼어붙는 포화]를 각인하세요. → Lv.10(+30 정신력): [얼음의 전령] → Lv.14(5등급): 주력 [얼음 화살] 해금!',
        skillLinks: [
          { role: 'Lv.1~ 냉각 도약기 (1등급)', sourceType: 'skill_gem', activeGem: '탈출 사격', supports: ['얼음 쐐기 I', '냉기 조율'] },
          { role: 'Lv.6~ 동결 포화 (3등급)', sourceType: 'skill_gem', activeGem: '얼어붙는 포화', supports: ['다중 사격 I', '결빙'] },
          { role: 'Lv.14~ 주력 빙결 화살 (5등급)', sourceType: 'skill_gem', activeGem: '얼음 화살', supports: ['빠른 공격 I', '원소 병기 I'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 동결 연쇄 폭발' },
        ],
        rotation: '얼어붙는 포화(냉각/동결) → 탈출 사격 거리 조절 → Lv.14+ 얼음 화살 연사',
        gearAdvice: '냉기 피해 추가 + 물리 피해 높은 활과 화살통을 우선 사용하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(데드아이) 후 Lv.22(7등급) [동결의 징표]와 Lv.31(9등급) 보스 폭딜기 [얼음촉 화살]을 각인합니다.',
        skillLinks: [
          { role: '주력 얼음 화살', sourceType: 'skill_gem', activeGem: '얼음 화살', supports: ['빠른 공격 I', '냉기 조율', '원소 병기 II'] },
          { role: '보스 일제 사격 (9등급)', sourceType: 'skill_gem', activeGem: '얼음촉 화살', supports: ['동결', '원거리 사격 I', '다중 사격 II'] },
          { role: '동결 징표 (7등급)', sourceType: 'skill_gem', activeGem: '동결의 징표', supports: ['지속시간 연장 I'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '동결 폭발 맵핑 유지' },
        ],
        rotation: '보스에 동결의 징표 → 얼음촉 화살 전탄 발사 → 얼음 화살 연타',
        gearAdvice: '쌍현궁 베이스에 냉기/물리 피해와 공격 속도를 확보하세요.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [얼음의 전령] + [바람의 무희]를 켜고, Lv.41(11등급) [회오리 사격]과 3등급 보조 젬 [얼음 쐐기 II]·[살을 에는 서리 I]를 연결합니다.',
        skillLinks: [
          { role: '주력 얼음 화살', sourceType: 'skill_gem', activeGem: '얼음 화살', supports: ['빠른 공격 I', '얼음 쐐기 II', '원소 병기 II'] },
          { role: '보스 얼음촉', sourceType: 'skill_gem', activeGem: '얼음촉 화살', supports: ['살을 에는 서리 I', '냉기 조율', '원소 병기 II'] },
          { role: '확산 소용돌이 (11등급)', sourceType: 'skill_gem', activeGem: '회오리 사격', supports: ['범위 확대 II', '지속시간 연장 I'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '팩 클리어 폭발' },
          { gem: '바람의 무희', cost: 30, note: '회피 버프' },
        ],
        rotation: '회오리 사격 설치 → 얼음 화살로 관통/분열 → 정예·보스 얼음촉 화살',
        gearAdvice: '치명타 확률과 냉기 피해 #%가 붙은 화살통·반지 챙기기.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) [나선 사격 공세] 해금 및 4보조 소켓·4등급 보조 젬([냉기 노출], [빠른 공격 II], [원거리 사격 II]) 적용!',
        skillLinks: [
          { role: '4보조 얼음 화살', sourceType: 'skill_gem', activeGem: '얼음 화살', supports: ['빠른 공격 II', '얼음 쐐기 II', '원소 병기 II', '원거리 사격 II'] },
          { role: '4보조 얼음촉', sourceType: 'skill_gem', activeGem: '얼음촉 화살', supports: ['살을 에는 서리 I', '짧은 퓨즈 II', '냉기 조율', '원소 병기 II'] },
          { role: '나선 공세 (13등급)', sourceType: 'skill_gem', activeGem: '나선 사격 공세', supports: ['빠른 공격 II', '다중 사격 II', '냉기 조율'] },
          { role: '동결 징표 (7등급)', sourceType: 'skill_gem', activeGem: '동결의 징표', supports: ['지속시간 연장 I'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '동결 연쇄' },
          { gem: '바람의 무희', cost: 30, note: '회피 레이어' },
          { gem: '전투 격분', cost: 30, note: '동결 유발 시 격분 충전 자동 획득' },
        ],
        rotation: '동결의 징표 → 얼음촉 화살 → 얼음 화살 / 나선 사격 공세',
        gearAdvice: '원소 저항 75% 캡 및 치명타 피해 보너스 확보.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & [곡예] 완성. 5등급 보조 젬 [냉기 숙련]·[살을 에는 서리 II]로 화면 전체를 얼음 조각으로 덮습니다.',
        skillLinks: [
          { role: '5보조 맵핑', sourceType: 'skill_gem', activeGem: '얼음 화살', supports: ['빠른 공격 II', '얼음 쐐기 II', '원소 병기 II', '원거리 사격 II', '냉기 숙련'] },
          { role: '5보조 보스 폭딜', sourceType: 'skill_gem', activeGem: '얼음촉 화살', supports: ['살을 에는 서리 II', '짧은 퓨즈 II', '냉기 숙련', '원소 병기 II', '원거리 사격 II'] },
          { role: '광역 나선 사격', sourceType: 'skill_gem', activeGem: '나선 사격 공세', supports: ['빠른 공격 II', '다중 사격 II', '정렬 I'] },
          { role: '동결 징표 (7등급)', sourceType: 'skill_gem', activeGem: '동결의 징표', supports: ['지속시간 연장 I'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '클리어 코어' },
          { gem: '바람의 무희', cost: 30, note: '곡예 회피 시너지' },
          { gem: '전투 격분', cost: 30, note: '격분 공급' },
          { gem: '혼의 춤', cost: 30, note: '추가 정신력 확보 시 ES 회복' },
        ],
        rotation: '얼음 화살 원거리 동결 맵핑 | 보스전 동결의 징표 + 얼음촉 화살 + 나선 사격',
        gearAdvice: '추가 화살(+1~2) + 치명타 확률 + 냉기/물리 피해 쌍현궁 및 [질식의 진노] 화살통.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (활)', baseType: '쌍현궁 (쌍둥이 활 / 제미니 활)', priorityMods: ['물리/냉기 피해 추가', '원소/물리 피해 #% 증가', '치명타 확률', '공격 속도'], runeOrCore: '냉기 / 물리 % 룬', uniqueOptions: ['Slivertongue', 'Widowhail'] },
      { slot: '보조무기 (화살통)', baseType: '넓은촉 화살통', priorityMods: ['냉기/물리 피해 추가', '활 스킬 피해', '공격 속도', '치명타 피해'], runeOrCore: '—', uniqueOptions: ["Asphyxia's Wrath"] },
      { slot: '투구', baseType: '회피/ES 투구', priorityMods: ['생명력 최대치', '치명타 확률', '회피/ES', '원소 저항'], runeOrCore: '저항 룬', uniqueOptions: ["Starkonja's Head"] },
      { slot: '갑옷', baseType: '회피/ES 복합 갑옷', priorityMods: ['고수치 회피/ES', '생명력 최대치', '정신력 (+30~50)', '원소 저항'], runeOrCore: '방어/저항 룬', uniqueOptions: ["Hyrri's Ire", 'Queen of the Forest'] },
      { slot: '장갑', baseType: '회피 장갑', priorityMods: ['공격 시 냉기 피해 추가', '공격 속도', '치명타 피해', '생명력 최대치'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Grip of Winter'] },
      { slot: '장화', baseType: '회피 장화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Seven-League Step'] },
      { slot: '목걸이', baseType: '사파이어 / 비취 목걸이', priorityMods: ['투사체 스킬 레벨 +2~3', '정신력', '치명타 확률/피해', '생명력 최대치'], runeOrCore: '성유 부여: 심장 관통 / 서리의 숨결', uniqueOptions: ['The Pandemonius', 'Astramentis'] },
      { slot: '반지', baseType: '사파이어 / 분광 반지', priorityMods: ['공격 시 냉기 피해 추가', '냉기 피해 #%', '생명력 최대치', '원소 저항'], runeOrCore: '—', uniqueOptions: ['Call of the Brotherhood', "Thief's Torment"] },
      { slot: '허리띠', baseType: '세공 / 다용도 허리띠', priorityMods: ['생명력 최대치', '원소 저항', '플라스크 회복', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Ingenuity', 'Headhunter'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크', priorityMods: ['즉시 회복 / 충전 회복'], runeOrCore: '—', uniqueOptions: ['Melting Maelstrom'] },
    ],
  },

  // =========================================================================
  // 3B. WITCH — INFERNALIST (MINION ARMY)
  // =========================================================================
  {
    id: 'witch-infernalist-minion',
    classId: 'Witch',
    classNameKo: '위치',
    classNameEn: 'Witch',
    weaponTabKo: '비술',
    attr: 'INT',
    isNew10: false,
    classIndex: 1,
    startNodeId: '54447',
    ascendancyId: 'Witch1',
    ascStartId: '32699',
    ascendancyNameKo: '인퍼널리스트',
    ascendancyNameEn: 'Infernalist',
    altAscendancyNote: '직접 시전하는 카오스 지속피해를 원한다면 [리치], 치명타 물리 주문을 원하면 [블러드 메이지]를 선택하세요.',
    archetypeBadgeKo: '소환수 군단 · 안정 스타터',
    tier: 'S+',
    playstyleTags: ['해골 방화범 화망', '격노의 유령 자동소환', '지옥불 사냥개 탱킹', '극강 편안함'],
    ratings: { clear: 9, boss: 9, survival: 10, starterFriendly: 10 },
    buildTitleKo: '해골 방화범 & 격노의 유령 화염 소환수 인퍼널리스트',
    buildTitleEn: 'Skeletal Arsonist & Raging Spirits Infernalist',
    attributePlan: {
      weights: { INT: 80, STR: 15, DEX: 5 },
      guideKo: '소환수 셉터·정신력·ES 요구치용 지능(80%) 최우선, 붉은 화염/소환수 보조 젬용 힘(15%) 배분',
    },
    summaryKo:
      '초보자부터 엔드게임까지 가장 편하고 안전한 소환수 군단 빌드! [화염 벽]을 깔면 [격노의 유령]이 10마리까지 자동 튀어나오고, [해골 방화범]의 수류탄 폭격과 전직 지옥사냥개가 전장을 휩씁니다.',
    synergyPillars: [
      {
        title: '1. 화염 벽 × 격노의 유령 자동 소환 엔진',
        detail: '[화염 벽] 또는 화염 주문을 시전할 때마다 [격노의 유령] 불꽃 해골들이 자동 생성되어 적에게 돌진합니다.',
      },
      {
        title: '2. 해골 방화범 폭격 + 고통의 공물 버프',
        detail: '원거리에서 광역 화염 폭탄을 던지는 [해골 방화범] 다수를 유지하고, [고통의 공물]로 공속/피해를 대폭 끌어올립니다.',
      },
      {
        title: '3. 인퍼널리스트 지옥사냥개 & 생명력→정신력 전환',
        detail: '전직 [충성스러운 지옥사냥개]가 본체 피해의 20%를 대신 맞고, 최대 생명력의 일부를 추가 정신력으로 바꿔 소환수 수를 늘립니다.',
      },
      {
        title: '4. 소환수 사망 시 시전 / 화염 노출 연계',
        detail: '유령이나 소환수가 소멸·사망할 때 자동으로 화염 저주와 추가 폭격을 발동해 빈틈이 없습니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'minion', weight: 20 },
        { term: 'minion damage', weight: 16 },
        { term: 'minion life', weight: 10 },
        { term: 'spirit', weight: 12 },
        { term: 'energy shield', weight: 11 },
        { term: 'maximum life', weight: 9 },
        { term: 'fire damage', weight: 7 },
        { term: 'curse', weight: 7 },
        { term: 'intelligence', weight: 5 },
      ],
      avoidKeywords: ['attack speed', 'bow', 'mace', 'slam', 'bleed', 'two handed', 'trap'],
      keystoneTargets: ['Necromantic Talisman'],
    },
    ascendancyKeywords: ['hellhound', 'spirit', 'minion', 'infernal', 'reserve', 'flesh'],
    basicSkillGuides: [
      {
        skillNameKo: '지팡이·셉터 기본 스킬',
        grantSourceKo: '셉터 장착 시 해골 전사 자동 소환',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 여유 시 옵션',
        reasonKo: '보조 젬은 먼저 [해골 방화범]과 [격노의 유령]에 투자하고, 남는 보조 젬이 있을 때 셉터 기본 해골 전사에 [육탄 방어 I] 등을 넣어 탱킹만 챙기세요.',
        optionalSupports: ['육탄 방어 I', '마지막 헐떡임'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: '해골 소환수는 젬 자체에 정신력이 필요합니다! 셉터(+100 정신력)를 들고 Lv.1~5 [해골 저격수]·[화염 벽]으로 시작 → Lv.6(3등급) [해골 방화범] 각인 시 해골 저격수는 빼고 방화범으로 교체하세요! Lv.10(+30 정신력, 총 130) 이후에는 [격노의 유령(30)] + [해골 방화범 2기(약 94~100)] 조합이 정석입니다.',
        skillLinks: [
          {
            role: 'Lv.1~5 임시 소환수 (Lv.6 방화범 습득 시 교체·제거)',
            sourceType: 'skill_gem',
            activeGem: '해골 저격수',
            supports: ['다중 사격 I', '마지막 헐떡임'],
            levelUpPolicy: 'keep_low',
            levelUpBadgeKo: 'Lv.1~5 임시 · Lv.6 방화범 교체',
            replacedBySkill: '해골 방화범',
            levelUpNote:
              'Lv.6에 [해골 방화범]을 각인하면 정신력이 부족해 함께 쓸 수 없습니다. 방화범 습득 후에는 해골 저격수 소환 수를 0으로 내리거나(또는 젬 제거) 남은 정신력을 전부 [해골 방화범]과 [격노의 유령]에 배분하세요. 추가 레벨업도 불필요합니다.',
          },
          { role: 'Lv.1~ 유령 트리거 (1등급)', sourceType: 'skill_gem', activeGem: '화염 벽', supports: ['요새 I', '범위 확대 I'] },
          { role: 'Lv.6~ 핵심 주력 소환수 (3등급 · 저격수 대체)', sourceType: 'skill_gem', activeGem: '해골 방화범', supports: ['다중 사격 I', '원소 병기 I'] },
        ],
        spiritSetup: [
          { gem: '격노의 유령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 각인 · 총 130 정신력 기준 [격노의 유령(30)] + [해골 방화범 2기] 배분 (해골 저격수는 0마리/제거)' },
        ],
        rotation: 'Lv.1~5: 화염 벽 + 해골 저격수 | Lv.6+: 해골 저격수 빼고 방화범 집중 → 화염 벽(격노의 유령 생성) + 방화범 포격',
        gearAdvice: '무조건 주무기에 +100 정신력 이상과 "+소환수 스킬 레벨"이 붙은 셉터(Sceptre)를 착용하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(인퍼널리스트)으로 지옥불 사냥개를 소환해 생존력을 챙기고, Lv.14 [고통의 공물]과 Lv.31 [해골 강탈자]를 연결합니다.',
        skillLinks: [
          { role: '주력 화염 소환수', sourceType: 'skill_gem', activeGem: '해골 방화범', supports: ['다중 사격 II', '원소 병기 II', '원소 관통'] },
          { role: '유령 트리거 주문', sourceType: 'skill_gem', activeGem: '화염 벽', supports: ['요새 I', '범위 확대 I'] },
          { ...painOffering, supports: ['지속시간 연장 I', '섬뜩한 무도'] },
        ],
        spiritSetup: [
          { gem: '격노의 유령', cost: 30, note: '핵심 화염 유령 군단 유지 (나머지 정신력은 해골 방화범 마릿수에 배분)' },
        ],
        rotation: '화염 벽(유령 소환) → 해골에 고통의 공물 버프 → 이동하며 사냥',
        gearAdvice: '방패/투구/목걸이에서 "+소환수 스킬 레벨"과 "정신력"을 꾸준히 챙기세요.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보 + 인퍼널리스트 2차 전직 추가 정신력 확보! [소환수 사망 시 시전] 또는 [으스스한 연회]로 탱킹과 자동 딜을 추가합니다.',
        skillLinks: [
          { role: '주력 소환수', sourceType: 'skill_gem', activeGem: '해골 방화범', supports: ['다중 사격 II', '원소 집중', '원소 병기 II'] },
          { role: '근접 소환수 (9등급)', sourceType: 'skill_gem', activeGem: '해골 강탈자', supports: ['빠른 공격 I', '격분 주입 I', '육탄 방어 II'] },
          { role: '유령 트리거', sourceType: 'skill_gem', activeGem: '화염 벽', supports: ['요새 II', '지속시간 연장 I'] },
          { ...painOffering, supports: ['지속시간 연장 I', '섬뜩한 무도'] },
        ],
        spiritSetup: [
          { gem: '격노의 유령', cost: 30, note: '화염 유령 10기 유지' },
          { gem: '으스스한 연회', cost: 30, note: '소환수/적 처치 구슬로 ES 대폭 회복' },
        ],
        rotation: '화염 벽 반복(유령 유지) → 고통의 공물 → 방화범 화염 집중 포격',
        gearAdvice: '셉터의 "아군에게 주는 피해 증가"와 "정신력 % 증가"가 핵심 스탯입니다.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) 부활 보조 [해골 성직자] 1기 편성 + 4보조 소켓·4등급 보조 젬([격분 주입 II], [육중한 소환수], [화염 노출]) 완성!',
        skillLinks: [
          { role: '4보조 주력 방화범', sourceType: 'skill_gem', activeGem: '해골 방화범', supports: ['다중 사격 II', '격분 주입 II', '육중한 소환수', '화염 노출'] },
          { role: '소환수 힐러 (13등급)', sourceType: 'skill_gem', activeGem: '해골 성직자', supports: ['마지막 헐떡임', '빠른 시전 II'] },
          { ...painOffering, supports: ['지속시간 연장 II', '범위 확대 II'] },
          { role: '유령 트리거', sourceType: 'skill_gem', activeGem: '화염 벽', supports: ['요새 II', '지속시간 연장 I'] },
        ],
        spiritSetup: [
          { gem: '격노의 유령', cost: 30, note: '유령 군단' },
          { gem: '소환수 사망 시 시전', cost: 60, note: '유령/해골 소멸 시 화염 저주·주문 자동 발동 (여분 정신력 시)' },
        ],
        rotation: '화염 벽 2회 → 고통의 공물 → 해골 성직자·방화범 군단이 자동 전멸',
        gearAdvice: '고유 방패 [오크스원]과 정신력 갑옷/목걸이로 정신력 260~320+ 달성 시 소환수 8기 이상 유지.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) + 5등급 보조 젬 [소환수 숙련]·[지옥불 군단 II]·[주인의 뜻] 완성으로 모든 피나클 보스를 안정 파밍합니다.',
        skillLinks: [
          { role: '5보조 주력 방화범', sourceType: 'skill_gem', activeGem: '해골 방화범', supports: ['다중 사격 II', '소환수 숙련', '격분 주입 II', '육중한 소환수', '화염 노출'] },
          { role: '보조 전위 해골', sourceType: 'skill_gem', activeGem: '해골 강탈자', supports: ['소환수 방사 II', '지옥불 군단 II', '주인의 뜻', '육탄 방어 II'] },
          { ...painOffering, supports: ['지속시간 연장 II', '효율 II', '범위 확대 II'] },
          { role: '유령 트리거', sourceType: 'skill_gem', activeGem: '화염 벽', supports: ['요새 II', '지속시간 연장 I'] },
        ],
        spiritSetup: [
          { gem: '격노의 유령', cost: 30, note: '유령 화력 핵심' },
          { gem: '소환수 사망 시 시전', cost: 60, note: '유령 폭사 시 화염구/저주 자동 트리거' },
          { gem: '으스스한 연회', cost: 30, note: '고단 ES 오버차지 생존' },
        ],
        rotation: '화염 벽 + 고통의 공물만 주기적으로 눌러주면 군단이 모든 보스를 자동 처치',
        gearAdvice: '+4~5 소환수 레벨 셉터 + [어둠의 모독자]/[신성한 불꽃] + [유령의 궤]/[해골 결합] 조합 종결.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (셉터)', baseType: '흉조 / 지휘 셉터', priorityMods: ['소환수 스킬 레벨 +3~5', '정신력 #% 증가 (또는 +정신력)', '전방 아군 피해/공속', '지능'], runeOrCore: '정신력 / 소환수 룬', uniqueOptions: ['The Dark Defiler', 'Sacred Flame'] },
      { slot: '보조무기 (방패)', baseType: '문장 방패 / 집중구', priorityMods: ['정신력 (+40~50)', '막기 확률 / ES', '생명력 최대치', '소환수 레벨'], runeOrCore: '방어/저항 룬', uniqueOptions: ['Oaksworn', 'Rathpith Globe'] },
      { slot: '투구', baseType: '순수 ES 투구', priorityMods: ['소환수 스킬 레벨 +2', '에너지 보호막 최대치', '원소 저항', '생명력 최대치'], runeOrCore: 'ES / 저항 룬', uniqueOptions: ['The Devouring Diadem', 'Crown of Thorns'] },
      { slot: '갑옷', baseType: 'ES 로브', priorityMods: ['정신력 (+40~60)', '에너지 보호막 최대치', '생명력 최대치', '원소 저항'], runeOrCore: 'ES % 영혼 핵', uniqueOptions: ['Enfolding Dawn', 'Ghostwrithe'] },
      { slot: '장갑', baseType: 'ES 장갑', priorityMods: ['에너지 보호막', '생명력 최대치', '원소 저항', '지능'], runeOrCore: '저항 룬', uniqueOptions: ['Killjoy', 'Doedre\'s Tenure'] },
      { slot: '장화', baseType: 'ES 장화', priorityMods: ['이동 속도 30%+', '정신력 / ES', '생명력 최대치', '원소 저항'], runeOrCore: '저항 룬', uniqueOptions: ['Wanderlust', 'Windscream'] },
      { slot: '목걸이', baseType: '태양 목걸이', priorityMods: ['소환수 스킬 레벨 +2~3', '정신력 (+40~50)', 'ES/생명력 최대치', '원소 저항'], runeOrCore: '성유 부여: 군주의 명령 / 생명의 인도자', uniqueOptions: ['Bonemeld', 'Astramentis'] },
      { slot: '반지', baseType: '자수정 / 사파이어 반지', priorityMods: ['소환수 피해 #%', '생명력/ES 최대치', '원소/카오스 저항', '지능'], runeOrCore: '—', uniqueOptions: ['Heartbound Loop', 'Ventor\'s Gamble'] },
      { slot: '허리띠', baseType: '수정 / 무거운 허리띠', priorityMods: ['생명력/ES 최대치', '원소 저항', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Umbilicus Immortalis', 'Ingenuity'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크', priorityMods: ['즉시 회복 / 충전 속도'], runeOrCore: '—', uniqueOptions: ['Melting Maelstrom'] },
    ],
  },

  // =========================================================================
  // 3C. WITCH — BLOOD MAGE (BONE CRIT / DETONATE DEAD)
  // =========================================================================
  {
    id: 'witch-bloodmage-bone',
    classId: 'Witch',
    classNameKo: '위치',
    classNameEn: 'Witch',
    weaponTabKo: '비술',
    attr: 'INT',
    isNew10: false,
    classIndex: 1,
    startNodeId: '54447',
    ascendancyId: 'Witch2',
    ascStartId: '59822',
    ascendancyNameKo: '블러드 메이지',
    ascendancyNameEn: 'Blood Mage',
    altAscendancyNote: '초반 가성비 지속피해 스타터는 [리치], 소환수 군단은 [인퍼널리스트]를 추천합니다.',
    archetypeBadgeKo: '물리 치명타 · 생명력 오버플로',
    tier: 'S',
    playstyleTags: ['뼈 폭풍 차징', '치명타 생명력 흡수', '시체 폭발 광역', '최대 생명력 2배'],
    ratings: { clear: 9, boss: 10, survival: 9, starterFriendly: 7 },
    buildTitleKo: '뼈 폭풍 & 시체 폭발 물리 치명타 블러드 메이지',
    buildTitleEn: 'Bonestorm & Detonate Dead Blood Mage',
    attributePlan: {
      weights: { INT: 80, STR: 15, DEX: 5 },
      guideKo: '물리 주문 젬·ES/크리티컬용 지능(80%) 중심, 생명력·방어구 보조 젬용 힘(15%) 보충',
    },
    summaryKo:
      '블러드 메이지의 15% 기본 주문 치명타 확률과 적 처치 시 생명력 구슬 오버플로를 활용하는 뼈 마법 치명타 빌드. [뼈 폭풍]을 모아 쏘면 보스에게 꿰뚫기와 치명타가 동시에 꽂히고 [시체 폭발]로 무리를 폭파합니다.',
    synergyPillars: [
      {
        title: '1. 살점 가르기(주문 기본 치명타 확률 15%)',
        detail: '원래 치명타가 잘 안 터지는 주문도 블러드 메이지 전직으로 기본 치명타 15%를 얻어 치명타 세팅이 극도로 쉬워집니다.',
      },
      {
        title: '2. 뼈 폭풍 × 꿰뚫기 단일 보스 폭격',
        detail: '[뼈 폭풍]을 잠깐 차징해 발사하면 다수의 뼈 창이 보스에게 박히며 물리 꿰뚫기 중첩을 터뜨립니다.',
      },
      {
        title: '3. 시체 폭발 + 발굴 연쇄 청소',
        detail: '적 시체나 [발굴]로 솟아오른 전갈 시체를 [시체 폭발]·[사술 폭발]로 터뜨려 맵핑을 빠르게 끝냅니다.',
      },
      {
        title: '4. 혈액술 생명력 구슬 오버플로 + 생명력 흡수',
        detail: '주문 적중 시 주문 피해의 10%를 생명력으로 흡수하고, 구슬을 주워 최대 생명력의 200%까지 체력을 겹쳐 쌓습니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'physical damage', weight: 15 },
        { term: 'critical', weight: 16 },
        { term: 'spell damage', weight: 13 },
        { term: 'cast speed', weight: 11 },
        { term: 'maximum life', weight: 12 },
        { term: 'energy shield', weight: 10 },
        { term: 'area of effect', weight: 8 },
        { term: 'impale', weight: 10 },
        { term: 'curse', weight: 7 },
      ],
      avoidKeywords: ['attack speed', 'bow', 'mace', 'slam', 'minion', 'chaos damage', 'trap'],
      keystoneTargets: ['Pain Attunement'],
    },
    ascendancyKeywords: ['sanguimancy', 'vitality', 'blood', 'sunder', 'crit', 'life'],
    basicSkillGuides: [
      {
        skillNameKo: '마법봉·지팡이 기본 주문',
        grantSourceKo: '마법봉 장착 시 기본 부여',
        policy: 'do_not_slot',
        badgeKo: '보조 젬 불필요',
        reasonKo: 'Lv.1부터 [발굴]·[전염], Lv.6부터 [뼈 창살]을 직접 사용하므로 무기 기본 공격에는 보조 젬을 쓰지 마세요.',
        optionalSupports: [],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [전염]·[발굴]로 빠르게 돌파 → Lv.6(3등급): 물리 뼈 주문 [뼈 창살]과 저주 [쇠약화] 해금 → Lv.10(+30 정신력): [요양] → Lv.14(5등급): 핵심 주력기 [뼈 폭풍] 각인!',
        skillLinks: [
          { role: 'Lv.1~ 초반 시체·소환 (1등급)', sourceType: 'skill_gem', activeGem: '발굴', supports: ['포악함 I', '과잉 I'] },
          { role: 'Lv.6~ 뼈 탄막 (3등급)', sourceType: 'skill_gem', activeGem: '뼈 창살', supports: ['빠른 시전 I', '포악함 I'] },
          { role: 'Lv.6~ 안전 저주 (3등급)', sourceType: 'skill_gem', activeGem: '쇠약화', supports: ['범위 확대 I', '지속시간 연장 I'] },
          { role: 'Lv.14~ 핵심 뼈 폭풍 (5등급)', sourceType: 'skill_gem', activeGem: '뼈 폭풍', supports: ['빠른 시전 I', '제어된 파괴'] },
        ],
        spiritSetup: [
          { gem: '요양', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 비상 ES 회복' },
        ],
        rotation: '뼈 창살로 전방 제압 → Lv.14+ 보스에 뼈 폭풍 차징 발사',
        gearAdvice: '+물리 주문 스킬 레벨 또는 +모든 주문 스킬 레벨 마법봉·집중구를 우선 장착하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(블러드 메이지) 후 Lv.22(7등급) [시체 폭발]과 물리 방어 감소 저주 [취약성]을 각인합니다.',
        skillLinks: [
          { role: '보스 주력 (뼈 폭풍)', sourceType: 'skill_gem', activeGem: '뼈 폭풍', supports: ['빠른 시전 I', '제어된 파괴', '과집중'] },
          { role: '맵핑 시체 폭발 (7등급)', sourceType: 'skill_gem', activeGem: '시체 폭발', supports: ['범위 확대 I', '포악함 II', '주문 메아리'] },
          { role: '물리 취약 저주 (7등급)', sourceType: 'skill_gem', activeGem: '취약성', supports: ['지속시간 연장 I', '집중된 저주'] },
        ],
        spiritSetup: [
          { gem: '요양', cost: 30, note: '생존 버프' },
        ],
        rotation: '취약성 저주 → 뼈 폭풍(첫 킬) → 시체 폭발 연쇄 정리',
        gearAdvice: '블러드 메이지는 생명력 소모가 크므로 생명력 최대치와 플라스크 회복을 넉넉히 챙기세요.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '2차 전직으로 주문 생명력 흡수를 열고, 3막 정신력 60 확보로 [으스스한 연회]+[요양](또는 [신성 모독] 저주 오라)을 운용합니다. Lv.41 [사술 폭발] 추가.',
        skillLinks: [
          { role: '주력 뼈 폭풍', sourceType: 'skill_gem', activeGem: '뼈 폭풍', supports: ['빠른 시전 I', '과집중', '초치명타'] },
          { role: '맵핑 시체 폭발', sourceType: 'skill_gem', activeGem: '시체 폭발', supports: ['범위 확대 II', '포악함 II', '주문 메아리'] },
          { role: '저주 기폭 (11등급)', sourceType: 'skill_gem', activeGem: '사술 폭발', supports: ['신중한 시전', '범위 확대 II'] },
          { role: '물리 취약 저주 (7등급)', sourceType: 'skill_gem', activeGem: '취약성', supports: ['지속시간 연장 I', '집중된 저주'] },
        ],
        spiritSetup: [
          { gem: '으스스한 연회', cost: 30, note: '처치 구슬로 ES 오버차지' },
          { gem: '요양', cost: 30, note: '피의 대가 상쇄용 ES 회복' },
        ],
        rotation: '취약성 저주 → 사술 폭발/뼈 폭풍 → 시체 폭발 연쇄',
        gearAdvice: '주문 치명타 피해 보너스와 시전 속도가 붙은 마법봉/집중구가 핵심입니다.',
      },
      {
        bracketId: 'act5_6',
        questFocus: '4보조 소켓 & 4등급 보조 젬([빠른 시전 II], [포악함 II], [급성장 II]) 적용! Lv.58(14등급) [치명타 시 시전]으로 자동 시체 폭발을 연동합니다.',
        skillLinks: [
          { role: '4보조 뼈 폭풍', sourceType: 'skill_gem', activeGem: '뼈 폭풍', supports: ['빠른 시전 II', '과집중', '포악함 II', '급성장 II'] },
          { role: '4보조 시체 폭발', sourceType: 'skill_gem', activeGem: '시체 폭발', supports: ['범위 확대 II', '포악함 II', '주문 메아리', '빠른 시전 II'] },
          { role: '물리 취약 저주', sourceType: 'skill_gem', activeGem: '취약성', supports: ['집중된 저주', '지속시간 연장 I'] },
        ],
        spiritSetup: [
          { gem: '치명타 시 시전', cost: 60, note: 'Lv.58 해금 · 뼈 폭풍 치명타 시 뼈 창살/시체 폭발 자동 발동' },
          { gem: '으스스한 연회', cost: 30, note: 'ES 유지 (총 90 정신력)' },
        ],
        rotation: '취약성 → 뼈 폭풍 차징 연사 (치명타 시 시전으로 자동 광역 연계)',
        gearAdvice: '생명력+ES 복합 갑옷(높은 ES는 블러드 메이지 전직으로 생명력 보너스 전환 가능).',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓 + 블러드 메이지 4차 전직 완성. 5등급 보조 젬 [물리 숙련]·[순수한 잔인성]·[중량]으로 보스를 순식간에 관통 처치합니다.',
        skillLinks: [
          { role: '5보조 주력 뼈 폭풍', sourceType: 'skill_gem', activeGem: '뼈 폭풍', supports: ['빠른 시전 II', '과집중', '순수한 잔인성', '급성장 II', '물리 숙련'] },
          { role: '5보조 시체 폭발', sourceType: 'skill_gem', activeGem: '시체 폭발', supports: ['범위 확대 II', '순수한 잔인성', '주문 메아리', '중량', '빠른 시전 II'] },
          { role: '저주 보조', sourceType: 'skill_gem', activeGem: '취약성', supports: ['고조된 저주', '지속시간 연장 II'] },
        ],
        spiritSetup: [
          { gem: '치명타 시 시전', cost: 60, note: '자동 뼈 창살/사술 폭발 발동' },
          { gem: '으스스한 연회', cost: 30, note: 'ES 오버차지' },
          { gem: '신성 모독', cost: 60, note: '추가 정신력 확보 시 취약성 오라 자동화' },
        ],
        rotation: '취약성 오라 진입 → 뼈 폭풍 한 번에 정예/보스 처치 + 치명타 자동 시체 폭발',
        gearAdvice: '+5 물리/주문 마법봉 + [래스피스 구체] 집중구 + [눈알 왕관]/[고스트라이스] 활용.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (마법봉)', baseType: '뼈 마법봉 / 조율된 마법봉', priorityMods: ['물리/모든 주문 스킬 레벨 +4~5', '치명타 확률 #%', '주문 치명타 피해', '시전 속도'], runeOrCore: '치명타 / 물리 룬', uniqueOptions: ['Sanguine Diviner', 'Liminal Coil'] },
      { slot: '보조무기 (집중구)', baseType: '에너지 보호막 집중구', priorityMods: ['모든 주문 스킬 레벨 +2', '주문 치명타 확률', '생명력/ES 최대치', '시전 속도'], runeOrCore: 'ES / 치명타 룬', uniqueOptions: ['Rathpith Globe', 'Effigy of Cruelty'] },
      { slot: '투구', baseType: 'ES / 생명력 투구', priorityMods: ['생명력 최대치', '에너지 보호막 최대치', '치명타 확률', '원소 저항'], runeOrCore: '저항 룬', uniqueOptions: ['Crown of Eyes', 'Sandstorm Visage'] },
      { slot: '갑옷', baseType: 'ES / 생명력 로브', priorityMods: ['높은 에너지 보호막 (800+)', '생명력 최대치', '정신력 (+40~50)', '원소 저항'], runeOrCore: '생명력/ES 룬', uniqueOptions: ['Ghostwrithe', 'The Covenant'] },
      { slot: '장갑', baseType: 'ES 장갑', priorityMods: ['시전 속도', '치명타 피해', '생명력 최대치', '원소 저항'], runeOrCore: '저항 룬', uniqueOptions: ["Atziri's Acuity", "Doedre's Tenure"] },
      { slot: '장화', baseType: 'ES 장화', priorityMods: ['이동 속도 30%+', '생명력/ES 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Luminous Pace'] },
      { slot: '목걸이', baseType: '태양 목걸이', priorityMods: ['주문 스킬 레벨 +2~3', '정신력', '생명력 최대치', '치명타 피해'], runeOrCore: '성유 부여: 심장 관통 / 치명적 유산', uniqueOptions: ['Beacon of Azis', 'Astramentis'] },
      { slot: '반지', baseType: '자수정 / 분광 반지', priorityMods: ['시전 속도', '생명력 최대치', '물리/주문 피해', '원소/카오스 저항'], runeOrCore: '—', uniqueOptions: ['Seed of Cataclysm', 'Prized Pain'] },
      { slot: '허리띠', baseType: '무거운 / 수정 허리띠', priorityMods: ['생명력 최대치', '원소 저항 2줄', '플라스크 회복', '호신부 슬롯'], runeOrCore: '출혈/동결 방지 호신부', uniqueOptions: ['Ingenuity', 'Goregirdle'] },
      { slot: '플라스크 & 호신부', baseType: '궁극의 생명력 플라스크 + 마나 플라스크', priorityMods: ['생명력 즉시 회복 (스킬 비용 보충용)'], runeOrCore: '—', uniqueOptions: ['Blood of the Warrior'] },
    ],
  },

  // =========================================================================
  // 4B. SORCERESS — CHRONOMANCER (FROST & TIME FREEZE)
  // =========================================================================
  {
    id: 'sorceress-chronomancer-frost',
    classId: 'Sorceress',
    classNameKo: '소서리스',
    classNameEn: 'Sorceress',
    weaponTabKo: '원소',
    attr: 'INT',
    isNew10: false,
    classIndex: 7,
    startNodeId: '54447',
    ascendancyId: 'Sorceress2',
    ascStartId: '22147',
    ascendancyNameKo: '크로노맨서',
    ascendancyNameEn: 'Chronomancer',
    altAscendancyNote: '초고속 전기불꽃 마나 스태킹은 [스톰위버], 진(Djinn) 화염 소환수는 [바라시타의 제자]를 참고하세요.',
    archetypeBadgeKo: '냉기 폭딜 · 시간 정지',
    tier: 'S',
    playstyleTags: ['혜성 낙하 폭딜', '시간 정지 + 동결', '쿨다운 초기화', '서리 구체 연쇄'],
    ratings: { clear: 8, boss: 10, survival: 10, starterFriendly: 8 },
    buildTitleKo: '혜성 & 서리 구체 시간 정지 크로노맨서',
    buildTitleEn: 'Comet & Frostbolt Chronomancer',
    attributePlan: {
      weights: { INT: 90, DEX: 10, STR: 0 },
      guideKo: '냉기 주문·마나·에너지 보호막 확보를 위해 지능(90%) 몰빵, 보조 젬용 민첩(10%) 소량 배분',
    },
    summaryKo:
      '적을 얼린 뒤 [시간 정지]로 보스의 패턴까지 완전히 멈춰버리고, 하늘에서 거대한 냉기 운석 [혜성]을 연속 낙하시키는 시간·냉기 지배자 빌드입니다. 위험한 순간에 시간을 되돌려 체력을 복구할 수도 있습니다.',
    synergyPillars: [
      {
        title: '1. 시간 정지 + 동결 이중 봉인',
        detail: '일반 냉각/동결에 더해 크로노맨서 고유 [시간 정지]로 피나클 보스조차 아무것도 못 하게 묶고 폭딜을 넣습니다.',
      },
      {
        title: '2. 서리 구체 × 얼음 폭발 × 혜성 연쇄',
        detail: '[서리 구체]를 깔고 [얼음 폭발]로 터뜨린 뒤, Lv.41부터 [혜성]을 연속 낙하시켜 극강의 냉기 한방 데미지를 뽑습니다.',
      },
      {
        title: '3. 재사용 대기시간 초기화 & 시간 균열 생존기',
        detail: '전직의 쿨타임 초기화 확률과 [시간의 균열] 체력/마나/ES 원위치 복구로 생존력이 압도적입니다.',
      },
      {
        title: '4. 원소 상태 이상 시 시전 자동 혜성 폭격',
        detail: '엔드게임에서는 동결/냉각이 터질 때마다 [원소 상태 이상 시 시전]이 [혜성]을 자동으로 떨어뜨립니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'cold damage', weight: 16 },
        { term: 'freeze', weight: 13 },
        { term: 'spell damage', weight: 13 },
        { term: 'cast speed', weight: 12 },
        { term: 'cooldown', weight: 11 },
        { term: 'energy shield', weight: 12 },
        { term: 'area of effect', weight: 10 },
        { term: 'maximum mana', weight: 9 },
        { term: 'critical', weight: 9 },
      ],
      avoidKeywords: ['attack', 'bow', 'mace', 'slam', 'minion', 'chaos damage', 'bleed', 'armour'],
      keystoneTargets: ['Mind Over Matter'],
    },
    ascendancyKeywords: ['time', 'cooldown', 'chill', 'slow', 'chrono', 'temporal'],
    basicSkillGuides: [
      {
        skillNameKo: '지팡이·마법봉 기본 원소 스킬',
        grantSourceKo: '지팡이/마법봉 장착 시 기본 부여',
        policy: 'do_not_slot',
        badgeKo: '보조 젬 불필요',
        reasonKo: 'Lv.1부터 [얼음 폭발]·[서리 폭탄]과 Lv.6 [서리 화살침]으로 사냥하므로 기본 평타에는 보조 젬을 쓰지 마세요.',
        optionalSupports: [],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [서리 폭탄]과 [얼음 폭발]로 동결 폭발을 내세요. → Lv.6(3등급): [서리 화살침] 해금 → Lv.10(+30 정신력): [한기의 방어구] → Lv.14(5등급): [서리 구체] 각인!',
        skillLinks: [
          { role: 'Lv.1~ 동결 폭탄 (1등급)', sourceType: 'skill_gem', activeGem: '서리 폭탄', supports: ['범위 확대 I'] },
          { role: 'Lv.1~ 근접 냉기 폭발 (1등급)', sourceType: 'skill_gem', activeGem: '얼음 폭발', supports: ['얼음 쐐기 I'] },
          { role: 'Lv.6~13 임시 투사체 (Lv.14 서리 구체 교체)', sourceType: 'skill_gem', activeGem: '서리 화살침', supports: ['다중 사격 I'], replacedBySkill: '서리 구체' },
          { role: 'Lv.14~ 얼음 구체 (5등급)', sourceType: 'skill_gem', activeGem: '서리 구체', supports: ['다중 사격 I', '빠른 시전 I'] },
        ],
        spiritSetup: [
          { gem: '한기의 방어구', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 근접 적 냉각 방어' },
        ],
        rotation: '서리 폭탄 → 서리 구체 발사 → 구체 위에서 얼음 폭발로 광역 폭발',
        gearAdvice: '+냉기 주문 레벨 마법봉/지팡이와 시전 속도 장갑을 챙기세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(크로노맨서) 후 Lv.22(7등급) [시간의 사슬] 저주로 적을 느리게 만들고 Lv.31(9등급) [서리 방벽]과 2등급 보조 [동결]·[주문 메아리]를 활용합니다.',
        skillLinks: [
          { role: '구체 시너지', sourceType: 'skill_gem', activeGem: '서리 구체', supports: ['다중 사격 II', '동결', '빠른 시전 I'] },
          { role: '폭발 주력기', sourceType: 'skill_gem', activeGem: '얼음 폭발', supports: ['주문 메아리', '냉기 조율', '범위 확대 I'] },
          { role: '빙벽 폭파 (9등급)', sourceType: 'skill_gem', activeGem: '서리 방벽', supports: ['얼어붙은 악의', '요새 I'] },
          { role: '빙벽/저주', sourceType: 'skill_gem', activeGem: '시간의 사슬', supports: ['지속시간 연장 I'] },
          { role: 'Lv.1~ 동결 폭탄 (1등급)', sourceType: 'skill_gem', activeGem: '서리 폭탄', supports: ['범위 확대 I'] },
        ],
        spiritSetup: [
          { gem: '한기의 방어구', cost: 30, note: '근접 동결 방어' },
        ],
        rotation: '시간의 사슬(또는 서리 폭탄) → 서리 방벽으로 보스 가두기 → 서리 구체 + 얼음 폭발',
        gearAdvice: '에너지 보호막과 마나 재생 옵션을 꾸준히 챙기세요.',
      },
      {
        bracketId: 'act3_4',
        questFocus: 'Lv.41(11등급) 핵심 궁극 주문 [혜성] 해금! 3막 정신력 60 확보로 [한기의 방어구] + [마나 잔류물]을 켜고, [혜성]을 3등급 보조 젬으로 강화합니다.',
        skillLinks: [
          { role: '주력 운석 (11등급)', sourceType: 'skill_gem', activeGem: '혜성', supports: ['주문 메아리', '원소 집중', '범위 확대 II'] },
          { role: '구체 세팅', sourceType: 'skill_gem', activeGem: '서리 구체', supports: ['다중 사격 II', '동결', '빠른 시전 I'] },
          { role: '빙벽/저주', sourceType: 'skill_gem', activeGem: '시간의 사슬', supports: ['지속시간 연장 I', '범위 확대 II'] },
          { role: 'Lv.1~ 동결 폭탄 (1등급)', sourceType: 'skill_gem', activeGem: '서리 폭탄', supports: ['범위 확대 I'] },
        ],
        spiritSetup: [
          { gem: '한기의 방어구', cost: 30, note: '방어 오라' },
          { gem: '마나 잔류물', cost: 30, note: '동결 처치 시 마나 구슬 생성으로 혜성 마나 소모 충당' },
        ],
        rotation: '시간의 사슬 + 서리 폭탄(노출) → 시간 정지 → 혜성 연속 낙하!',
        gearAdvice: '혜성 시전 속도와 마나 소모량을 감당하기 위해 시전 속도/마나 재생 필수.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) [겨울의 눈] 해금 및 Lv.58(14등급) [원소 상태 이상 시 시전]으로 서리 구체/겨울의 눈이 적을 얼릴 때 [혜성]이 자동 낙하하게 만듭니다!',
        skillLinks: [
          { role: '4보조 주력 혜성', sourceType: 'skill_gem', activeGem: '혜성', supports: ['주문 메아리', '냉기 노출', '처형 II', '신중한 시전'] },
          { role: '4보조 겨울의 눈 (13등급)', sourceType: 'skill_gem', activeGem: '겨울의 눈', supports: ['빠른 시전 II', '동결', '원소 관통', '투사체 가속'] },
          { role: '방벽/폭탄', sourceType: 'skill_gem', activeGem: '서리 폭탄', supports: ['범위 확대 II', '냉기 노출'] },
        ],
        spiritSetup: [
          { gem: '원소 상태 이상 시 시전', cost: 60, note: 'Lv.58 해금 · 내부 소켓에 [혜성] 장착 시 동결마다 자동 낙하' },
          { gem: '한기의 방어구', cost: 30, note: '근접 동결 방어' },
        ],
        rotation: '서리 폭탄 → 겨울의 눈 연사 → 원소 상태 이상 시 시전으로 혜성 자동 폭격',
        gearAdvice: 'ES 3,000+ 확보 및 냉기 저항 깎기 옵션 챙기기.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 크로노맨서 4차 전직 완성. 5등급 보조 젬 [냉기 숙련]·[살을 에는 서리 II]로 시간 정지 내에 피나클 보스를 녹입니다.',
        skillLinks: [
          { role: '5보조 종결 혜성', sourceType: 'skill_gem', activeGem: '혜성', supports: ['주문 메아리', '냉기 숙련', '신중한 시전', '처형 II', '살을 에는 서리 II'] },
          { role: '5보조 겨울의 눈', sourceType: 'skill_gem', activeGem: '겨울의 눈', supports: ['빠른 시전 II', '동결', '냉기 노출', '냉기 숙련', '투사체 가속'] },
          { role: '시간 저주', sourceType: 'skill_gem', activeGem: '시간의 사슬', supports: ['고조된 저주', '범위 확대 II'] },
          { role: '방벽/폭탄', sourceType: 'skill_gem', activeGem: '서리 폭탄', supports: ['범위 확대 II', '냉기 노출'] },
        ],
        spiritSetup: [
          { gem: '원소 상태 이상 시 시전', cost: 60, note: '자동 혜성 코어' },
          { gem: '한기의 방어구', cost: 30, note: '방어 오라' },
          { gem: '마나 잔류물', cost: 30, note: '마나 유지 (목걸이/갑옷 정신력 추가 시)' },
        ],
        rotation: '겨울의 눈 이동 사냥(혜성 자동 낙하) | 보스: 서리 폭탄 → 시간 정지 → 혜성 수동+자동 동시 폭격',
        gearAdvice: '+5 냉기/주문 지팡이 또는 마법봉 + [타린의 오한]/[속삭이는 얼음] + [기발함] 허리띠.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (마법봉/지팡이)', baseType: '조율된 마법봉 / 빙결 지팡이', priorityMods: ['냉기/모든 주문 스킬 레벨 +4~5', '시전 속도', '주문/냉기 피해 #%', '주문 치명타 확률'], runeOrCore: '냉기 피해 / 시전 속도 룬', uniqueOptions: ["Taryn's Shiver", 'The Whispering Ice'] },
      { slot: '보조무기 (집중구)', baseType: '에너지 보호막 집중구', priorityMods: ['모든 주문 스킬 레벨 +2', '에너지 보호막 최대치', '냉기/주문 피해', '시전 속도'], runeOrCore: 'ES % 룬', uniqueOptions: ['Rathpith Globe', 'Effigy of Cruelty'] },
      { slot: '투구', baseType: '순수 ES 티아라', priorityMods: ['에너지 보호막 최대치 (350+)', '생명력/마나 최대치', '원소 저항', '치명타 확률'], runeOrCore: 'ES / 저항 룬', uniqueOptions: ['Crown of Eyes', 'Sandstorm Visage'] },
      { slot: '갑옷', baseType: '순수 ES 로브', priorityMods: ['초고수치 ES (800+)', '정신력 (+30~50)', '원소 저항 2줄', '지능'], runeOrCore: 'ES % 영혼 핵', uniqueOptions: ['Ghostwrithe', 'Morior Invictus'] },
      { slot: '장갑', baseType: 'ES 장갑', priorityMods: ['시전 속도', '에너지 보호막', '원소 저항', '지능'], runeOrCore: '저항 룬', uniqueOptions: ['Doedre\'s Tenure'] },
      { slot: '장화', baseType: 'ES 장화', priorityMods: ['이동 속도 30%+', '에너지 보호막 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Luminous Pace'] },
      { slot: '목걸이', baseType: '태양 / 사파이어 목걸이', priorityMods: ['주문 스킬 레벨 +2~3', '정신력', 'ES 최대치 #%', '시전 속도'], runeOrCore: '성유 부여: 서리의 숨결 / 비전 강도', uniqueOptions: ['The Pandemonius', 'Beacon of Azis'] },
      { slot: '반지', baseType: '사파이어 / 균열 반지', priorityMods: ['시전 속도', '냉기 피해 #%', '마나 재생 / 최대 마나', 'ES 최대치'], runeOrCore: '—', uniqueOptions: ['Dream Fragments', 'Call of the Brotherhood'] },
      { slot: '허리띠', baseType: '수정 / 세공 허리띠', priorityMods: ['ES/생명력 최대치', '재사용 대기시간 회복 속도', '원소 저항', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Ingenuity'] },
      { slot: '플라스크 & 호신부', baseType: '궁극의 마나 플라스크 + 생명력 플라스크', priorityMods: ['마나 고속 회복 / 충전 증가'], runeOrCore: '—', uniqueOptions: ['Melting Maelstrom'] },
    ],
  },

  // =========================================================================
  // 4C. SORCERESS — DISCIPLE OF VARASHTA (1.0 NEW ASCENDANCY · FIRE / DJINN)
  // =========================================================================
  {
    id: 'sorceress-varashta-fire',
    classId: 'Sorceress',
    classNameKo: '소서리스',
    classNameEn: 'Sorceress',
    weaponTabKo: '원소',
    attr: 'INT',
    isNew10: false,
    classIndex: 7,
    startNodeId: '54447',
    ascendancyId: 'Sorceress3',
    ascStartId: '8305',
    ascendancyNameKo: '바라시타의 제자',
    ascendancyNameEn: 'Disciple of Varashta',
    altAscendancyNote: '번개 마나 스태킹은 [스톰위버], 냉기 시간 제어는 [크로노맨서] 전직을 선택하세요.',
    archetypeBadgeKo: '1.0 신규 전직 · 화염 진',
    tier: 'A+',
    playstyleTags: ['고대 진(Djinn) 지휘', '화염구 다중 분열', '화염 폭풍 도배', '원소 기원 융합'],
    ratings: { clear: 9, boss: 9, survival: 8, starterFriendly: 8 },
    buildTitleKo: '화염구 & 화염 폭풍 진(Djinn) 소환 바라시타의 제자',
    buildTitleEn: 'Fireball & Firestorm Disciple of Varashta',
    attributePlan: {
      weights: { INT: 85, DEX: 10, STR: 5 },
      guideKo: '화염 주문과 진(Djinn) 지휘 스킬·ES 방어를 위해 지능(85%) 집중, 투사체/방어 보조 젬용 민첩(10%)·힘(5%) 배분',
    },
    summaryKo:
      '바라시타의 제자 전직의 고유 진(Djinn) 정령 루잔(화염)·켈라리·나비라를 부리며, [화염구]와 [살아있는 폭탄]·[화염 폭풍]으로 전장을 불바다로 만드는 화염 소서리스 아키타입입니다.',
    synergyPillars: [
      {
        title: '1. 루잔의 광분 & 바라시타 진(Djinn) 협공',
        detail: '주문을 시전할 때마다 화염 진 루잔이 함께 불타는 검을 내리쳐 추가 점화와 광역 화염 피해를 입힙니다.',
      },
      {
        title: '2. 살아있는 폭탄 × 화염구 연쇄 분열',
        detail: '[살아있는 폭탄]으로 불씨 잔류물을 남기고 [화염구] 다중 투사체로 점화·폭발을 연쇄 유발합니다.',
      },
      {
        title: '3. 불씨 일제 사격 + 화염 폭풍 + 소각 보스전',
        detail: '보스에게는 [원소 약화] 후 [소각]으로 화염 저항을 깎고 [화염 폭풍]과 [불씨 일제 사격]을 쏟아붓습니다.',
      },
      {
        title: '4. 나비라의 오아시스 & 요양 ES 방어막',
        detail: '진(Djinn)의 회복 오아시스와 [요양]·[솔레라이의 혼백]으로 안정적인 에너지 보호막 회복력을 확보합니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'fire damage', weight: 16 },
        { term: 'ignite', weight: 12 },
        { term: 'spell damage', weight: 13 },
        { term: 'cast speed', weight: 11 },
        { term: 'elemental damage', weight: 11 },
        { term: 'energy shield', weight: 11 },
        { term: 'area of effect', weight: 9 },
        { term: 'projectile', weight: 8 },
        { term: 'minion', weight: 7 },
      ],
      avoidKeywords: ['attack', 'bow', 'mace', 'slam', 'chaos damage', 'bleed', 'armour'],
      keystoneTargets: ['Eldritch Battery'],
    },
    ascendancyKeywords: ['varashta', 'ruzhan', 'kelari', 'navira', 'djinn', 'barya'],
    basicSkillGuides: [
      {
        skillNameKo: '지팡이·마법봉 기본 원소 스킬',
        grantSourceKo: '지팡이/마법봉 장착 시 기본 부여',
        policy: 'do_not_slot',
        badgeKo: '보조 젬 불필요',
        reasonKo: '1레벨부터 [화염 벽], Lv.6부터 [화염구]·[살아있는 폭탄]을 사용하므로 기본 평타에는 보조 젬을 쓰지 마세요.',
        optionalSupports: [],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [화염 벽]과 [서리 폭탄]으로 시작하세요. → Lv.6(3등급): 주력 [화염구]와 [살아있는 폭탄] 해금 → Lv.10(+30 정신력): [솔레라이의 혼백] → Lv.14(5등급): [불씨 일제 사격] 각인.',
        skillLinks: [
          { role: 'Lv.1~ 화염 증폭 벽 (1등급)', sourceType: 'skill_gem', activeGem: '화염 벽', supports: ['요새 I'] },
          { role: 'Lv.6~ 주력 화염구 (3등급)', sourceType: 'skill_gem', activeGem: '화염구', supports: ['다중 사격 I', '화염 조율'] },
          { role: 'Lv.6~ 화염 폭탄 (3등급)', sourceType: 'skill_gem', activeGem: '살아있는 폭탄', supports: ['범위 확대 I'] },
          { role: 'Lv.14~ 연발 불씨 (5등급)', sourceType: 'skill_gem', activeGem: '불씨 일제 사격', supports: ['빠른 시전 I'] },
        ],
        spiritSetup: [
          { gem: '솔레라이의 혼백', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 화염/방어 영혼 보조' },
        ],
        rotation: '살아있는 폭탄 + 화염 벽 → 화염구/불씨 일제 사격 연사',
        gearAdvice: '+화염 주문 스킬 레벨 마법봉/지팡이와 시전 속도 장갑을 챙기세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(바라시타의 제자)으로 진(Djinn) 지휘 스킬을 열고, Lv.22(7등급) [원소 약화] 저주와 Lv.31(9등급) [소각]을 각인합니다.',
        skillLinks: [
          { role: '주력 화염구', sourceType: 'skill_gem', activeGem: '화염구', supports: ['다중 사격 II', '화염 조율', '빠른 시전 I'] },
          { role: '저항 깎기 광선 (9등급)', sourceType: 'skill_gem', activeGem: '소각', supports: ['이글거리는 화염 I', '범위 확대 I'] },
          { role: '원소 저주 (7등급)', sourceType: 'skill_gem', activeGem: '원소 약화', supports: ['지속시간 연장 I', '집중된 저주'] },
          { role: 'Lv.6~ 화염 폭탄 (3등급)', sourceType: 'skill_gem', activeGem: '살아있는 폭탄', supports: ['범위 확대 I'] },
        ],
        spiritSetup: [
          { gem: '솔레라이의 혼백', cost: 30, note: '화염 영혼 유지' },
        ],
        rotation: '원소 약화 → 살아있는 폭탄 → 루잔 진 명령 + 화염구 난사',
        gearAdvice: '화염 피해 #%와 에너지 보호막 수치를 꾸준히 업그레이드하세요.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [요양] 또는 [원소 기원]을 추가하고, Lv.41(11등급) [화염 폭풍]을 각인해 화염 잔류물 폭발을 극대화합니다.',
        skillLinks: [
          { role: '주력 화염구', sourceType: 'skill_gem', activeGem: '화염구', supports: ['다중 사격 II', '원소 집중', '빠른 시전 I'] },
          { role: '광역 화염 폭풍 (11등급)', sourceType: 'skill_gem', activeGem: '화염 폭풍', supports: ['범위 확대 II', '이글거리는 화염 II', '지속시간 연장 I'] },
          { role: '잔류물 폭탄', sourceType: 'skill_gem', activeGem: '살아있는 폭탄', supports: ['영원한 화염 II', '풍부한 잔류물 I'] },
        ],
        spiritSetup: [
          { gem: '솔레라이의 혼백', cost: 30, note: '영혼 보조' },
          { gem: '요양', cost: 30, note: 'ES 생존 회복' },
        ],
        rotation: '살아있는 폭탄 → 화염 폭풍 전개 → 화염구 + 진 명령 동시 타격',
        gearAdvice: '시전 속도 + 최대 에너지 보호막 중심 파밍.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) [화염파] 해금 및 4보조 소켓·4등급 보조 젬([화염 노출], [빠른 시전 II], [이글거리는 화염 III]) 완성!',
        skillLinks: [
          { role: '4보조 화염구', sourceType: 'skill_gem', activeGem: '화염구', supports: ['다중 사격 II', '빠른 시전 II', '화염 조율', '화염 노출'] },
          { role: '4보조 화염 폭풍', sourceType: 'skill_gem', activeGem: '화염 폭풍', supports: ['이글거리는 화염 III', '범위 확대 II', '지속시간 연장 II', '주문 메아리'] },
          { role: '화염파 (13등급)', sourceType: 'skill_gem', activeGem: '화염파', supports: ['빠른 시전 II', '화염 조율', '범위 확대 II'] },
          { role: '원소 저주 (7등급)', sourceType: 'skill_gem', activeGem: '원소 약화', supports: ['지속시간 연장 I', '집중된 저주'] },
        ],
        spiritSetup: [
          { gem: '원소 상태 이상 시 시전', cost: 60, note: 'Lv.58 해금 · 점화 유발 시 살아있는 폭탄/화염파 자동 발동' },
          { gem: '요양', cost: 30, note: 'ES 생존 오라' },
        ],
        rotation: '원소 약화 → 화염 폭풍 → 화염구 연사 (상태이상 자동 폭발)',
        gearAdvice: '원소 저항 75% 캡 + 주문 스킬 +4 이상 확보.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 바라시타 4차 전직 완성. 5등급 보조 젬 [화염 숙련]·[점화 III]로 화염 진과 함께 아틀라스를 불태웁니다.',
        skillLinks: [
          { role: '5보조 종결 화염구', sourceType: 'skill_gem', activeGem: '화염구', supports: ['다중 사격 II', '빠른 시전 II', '화염 숙련', '원소 관통', '화염 노출'] },
          { role: '5보조 화염 폭풍', sourceType: 'skill_gem', activeGem: '화염 폭풍', supports: ['이글거리는 화염 III', '점화 III', '범위 확대 II', '지속시간 연장 II', '주문 메아리'] },
          { role: '화염파 보조', sourceType: 'skill_gem', activeGem: '화염파', supports: ['빠른 시전 II', '화염 숙련', '범위 확대 II'] },
          { role: '원소 저주 (7등급)', sourceType: 'skill_gem', activeGem: '원소 약화', supports: ['지속시간 연장 I', '집중된 저주'] },
        ],
        spiritSetup: [
          { gem: '원소 상태 이상 시 시전', cost: 60, note: '자동 화염 발동' },
          { gem: '요양', cost: 30, note: 'ES 유지' },
          { gem: '원소 기원', cost: 30, note: '추가 정신력 확보 시 축적 원소 해방' },
        ],
        rotation: '화염구 난사 + 진(Djinn) 명령 쿨마다 사용, 보스전 화염 폭풍 + 원소 약화 중첩',
        gearAdvice: '[파편의 영주] 또는 +5 화염 마법봉 + [이글거리는 손길]/[아지스의 등불] 조합 추천.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (마법봉/지팡이)', baseType: '화염 마법봉 / 지팡이', priorityMods: ['화염/모든 주문 스킬 레벨 +4~5', '화염 피해 #%', '시전 속도', '마나 최대치'], runeOrCore: '화염 피해 / 시전 속도 룬', uniqueOptions: ['Sire of Shards', 'The Searing Touch'] },
      { slot: '보조무기 (집중구)', baseType: '에너지 보호막 집중구', priorityMods: ['모든 주문 스킬 레벨 +2', '에너지 보호막 최대치', '화염 피해', '시전 속도'], runeOrCore: 'ES % 룬', uniqueOptions: ['The Eternal Spark', 'Rathpith Globe'] },
      { slot: '투구', baseType: '순수 ES 투구', priorityMods: ['에너지 보호막 최대치', '원소 저항', '지능', '생명력 최대치'], runeOrCore: '저항 룬', uniqueOptions: ['Crown of Eyes'] },
      { slot: '갑옷', baseType: '순수 ES 로브', priorityMods: ['높은 에너지 보호막', '정신력 (+40~50)', '원소 저항 2줄', '지능'], runeOrCore: 'ES % 영혼 핵', uniqueOptions: ['Ghostwrithe', 'Morior Invictus'] },
      { slot: '장갑', baseType: 'ES 장갑', priorityMods: ['시전 속도', '에너지 보호막', '원소 저항', '마나'], runeOrCore: '저항 룬', uniqueOptions: ["Doedre's Tenure"] },
      { slot: '장화', baseType: 'ES 장화', priorityMods: ['이동 속도 30%+', '에너지 보호막', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Luminous Pace'] },
      { slot: '목걸이', baseType: '태양 목걸이', priorityMods: ['주문 스킬 레벨 +2~3', '정신력', 'ES 최대치 #%', '시전 속도'], runeOrCore: '성유 부여: 불꽃의 심장 / 비전 강도', uniqueOptions: ['Beacon of Azis', 'Yoke of Suffering'] },
      { slot: '반지', baseType: '루비 / 균열 반지', priorityMods: ['화염 피해 #%', '시전 속도', '마나 재생', '원소 저항'], runeOrCore: '—', uniqueOptions: ["Berek's Pass", 'Dream Fragments'] },
      { slot: '허리띠', baseType: '수정 / 세공 허리띠', priorityMods: ['ES/생명력 최대치', '원소 저항', '재사용 대기시간 회복', '호신부 슬롯'], runeOrCore: '동결/점화 방지 호신부', uniqueOptions: ['Ingenuity'] },
      { slot: '플라스크 & 호신부', baseType: '궁극의 마나 플라스크 + 생명력 플라스크', priorityMods: ['마나 고속 회복'], runeOrCore: '—', uniqueOptions: ['Melting Maelstrom'] },
    ],
  },

  // =========================================================================
  // 5B. MERCENARY — WITCHHUNTER (GRENADE & EXPLOSIVE SHOT)
  // =========================================================================
  {
    id: 'mercenary-witchhunter-grenade',
    classId: 'Mercenary',
    classNameKo: '머서너리',
    classNameEn: 'Mercenary',
    weaponTabKo: '석궁',
    attr: 'STR/DEX',
    isNew10: false,
    classIndex: 9,
    startNodeId: '50986',
    ascendancyId: 'Mercenary2',
    ascStartId: '7120',
    ascendancyNameKo: '위치헌터',
    ascendancyNameEn: 'Witchhunter',
    altAscendancyNote: '동결-파편 쇠뇌 운용은 [택티션], 잼 스태킹 번개 연사는 [젬링 리저네어] 전직을 선택하세요.',
    archetypeBadgeKo: '유탄 폭격 · 처치 폭발',
    tier: 'S',
    playstyleTags: ['폭발·집속 유탄 융단폭격', '열띤 이단 심문 연쇄 폭발', '폭발성 사격 즉시 기폭', '박격포 대포'],
    ratings: { clear: 10, boss: 9, survival: 8, starterFriendly: 9 },
    buildTitleKo: '폭발 유탄 & 집속 유탄·폭발성 사격 위치헌터',
    buildTitleEn: 'Explosive & Cluster Grenade Witchhunter',
    attributePlan: {
      weights: { STR: 50, DEX: 45, INT: 5 },
      guideKo: '석궁·유탄 요구치와 방어도/회피 장비를 위해 힘(50%)과 민첩(45%) 균형 배분, 소량 지능(5%) 보충',
    },
    summaryKo:
      '각종 유탄을 바닥에 도배한 뒤 [폭발성 사격] 한 발로 동시에 터뜨려 화면을 초토화하는 폭발물 전문가 빌드! 위치헌터의 처치 시 체력 비례 연쇄 폭발과 마법 수호 방어막이 더해져 화끈한 사냥감을 선사합니다.',
    synergyPillars: [
      {
        title: '1. 폭발·가스·기름 유탄 × 폭발성 사격 즉시 기폭',
        detail: '지연 폭발하는 [폭발 유탄]·[가스 유탄]·[집속 유탄]을 깔고 [폭발성 사격]을 쏘면 모든 유탄이 기다림 없이 즉시 동시 기폭합니다.',
      },
      {
        title: '2. 위치헌터 열띤 이단 심문(처치 시 체력 폭발)',
        detail: '처치한 적이 최대 생명력에 비례해 폭발하므로 팩 밀도가 높은 맵일수록 연쇄 폭발이 전 화면으로 퍼집니다.',
      },
      {
        title: '3. 박격포 대포 자동 유탄 투척기',
        detail: 'Lv.41 [박격포 대포]를 설치하면 포탑이 자동으로 유탄을 쏘아대어 보스전에서도 쉴 새 없이 폭발이 이어집니다.',
      },
      {
        title: '4. 마녀의 파멸 & 목욕재계 원소 방어막',
        detail: '적의 집중력을 깎아 패턴을 억제하고, 원소 피해를 흡수하는 [마술의 수호] 보호막으로 끔찍한 원소 한방사를 막아줍니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'grenade', weight: 18 },
        { term: 'fire damage', weight: 13 },
        { term: 'area of effect', weight: 13 },
        { term: 'crossbow', weight: 13 },
        { term: 'cooldown', weight: 11 },
        { term: 'elemental damage', weight: 10 },
        { term: 'armour', weight: 8 },
        { term: 'evasion', weight: 8 },
        { term: 'ignite', weight: 9 },
        { term: 'reload speed', weight: 8 },
      ],
      avoidKeywords: ['spell damage', 'minion', 'chaos damage', 'bow', 'wand', 'slam', 'mace'],
      keystoneTargets: [],
    },
    ascendancyKeywords: ['witchbane', 'inquisition', 'sorcery', 'culmination', 'decimating', 'ceremonial'],
    basicSkillGuides: [
      {
        skillNameKo: '석궁 사격',
        grantSourceKo: '석궁 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요',
        reasonKo: '1레벨부터 [폭발 유탄]·[소이 사격]·[파편 탄환]을 쓰므로 기본 평타에는 보조 젬을 쓰지 마세요.',
        optionalSupports: ['빠른 공격 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [폭발 유탄]을 던지고 [파편 탄환]이나 Lv.6(3등급) [소이 사격]으로 폭격하세요. → Lv.6(3등급): [섬광 유탄] 추가 → Lv.10(+30 정신력): [재의 전령] → Lv.14(5등급): [가스 유탄] 각인!',
        skillLinks: [
          { role: 'Lv.1~ 주력 유탄 (1등급)', sourceType: 'skill_gem', activeGem: '폭발 유탄', supports: ['범위 확대 I', '화염 조율'] },
          { role: 'Lv.6~ 기절 섬광탄 (3등급)', sourceType: 'skill_gem', activeGem: '섬광 유탄', supports: ['고정'] },
          { role: 'Lv.14~ 맹독 가스탄 (5등급)', sourceType: 'skill_gem', activeGem: '가스 유탄', supports: ['부식', '지속시간 연장 I'] },
          { role: '가스 유탄 점화', sourceType: 'skill_gem', activeGem: '소이 사격', supports: [] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 화염 연쇄 폭발' },
        ],
        rotation: '가스 유탄 + 폭발 유탄 투척 → 소이 사격으로 가스탄 점화 폭발!',
        gearAdvice: '높은 물리/화염 피해가 붙은 포격 석궁(유탄 추가 발사)이 있다면 최우선 착용하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(위치헌터) 후 Lv.22(7등급) 핵심 기폭기 [폭발성 사격]과 Lv.31(9등급) [기름 유탄]이 해금됩니다!',
        skillLinks: [
          { role: '주력 폭발 유탄', sourceType: 'skill_gem', activeGem: '폭발 유탄', supports: ['범위 확대 I', '접착 유탄 I', '원소 병기 II'] },
          { role: '즉시 기폭 사격 (7등급)', sourceType: 'skill_gem', activeGem: '폭발성 사격', supports: ['더블배럴 II', '화염 조율', '빠른 공격 I'] },
          { role: '노출 기름탄 (9등급)', sourceType: 'skill_gem', activeGem: '기름 유탄', supports: ['범위 확대 I', '효력 있는 노출'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '처치 폭발 유지' },
        ],
        rotation: '기름 유탄(노출) + 폭발 유탄 → 폭발성 사격 한 발로 즉시 동시 기폭!',
        gearAdvice: '장갑·반지 화염/물리 피해 추가 및 재사용 대기시간 회복 옵션을 챙기세요.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [재의 전령] + [바람의 무희]를 켜고, Lv.41(11등급) 자동 유탄 포탑 [박격포 대포]를 추가합니다!',
        skillLinks: [
          { role: '주력 폭발 유탄', sourceType: 'skill_gem', activeGem: '폭발 유탄', supports: ['범위 확대 II', '접착 유탄 II', '원소 집중'] },
          { role: '즉시 기폭 사격', sourceType: 'skill_gem', activeGem: '폭발성 사격', supports: ['더블배럴 II', '화염 조율', '원소 병기 II'] },
          { role: '유탄 포탑 (11등급)', sourceType: 'skill_gem', activeGem: '박격포 대포', supports: ['과잉 I', '긴급한 토템 II', '분노의 샘'] },
          { role: '노출 기름탄 (9등급)', sourceType: 'skill_gem', activeGem: '기름 유탄', supports: ['범위 확대 I', '효력 있는 노출'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '맵핑 폭발' },
          { gem: '바람의 무희', cost: 30, note: '회피/방어도 생존' },
        ],
        rotation: '박격포 대포 설치 → 기름 유탄 + 폭발 유탄 → 폭발성 사격 기폭',
        gearAdvice: '포격 석궁(유탄 +1 추가 투척) 또는 +투사체 스킬 레벨 석궁 확보.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) [집속 유탄] 해금 및 4보조 소켓·4등급 보조 젬([화염 노출], [짧은 퓨즈 II], [빠른 공격 II]) 완성!',
        skillLinks: [
          { role: '4보조 집속 유탄 (13등급)', sourceType: 'skill_gem', activeGem: '집속 유탄', supports: ['짧은 퓨즈 II', '범위 확대 II', '화염 노출', '원소 병기 II'] },
          { role: '4보조 폭발 유탄', sourceType: 'skill_gem', activeGem: '폭발 유탄', supports: ['접착 유탄 II', '원소 병기 II', '재사용 대기시간 회복 II', '이글거리는 화염 III'] },
          { role: '즉시 기폭 사격', sourceType: 'skill_gem', activeGem: '폭발성 사격', supports: ['빠른 공격 II', '더블배럴 II', '신속한 탄창'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '화염 폭발' },
          { gem: '바람의 무희', cost: 30, note: '생존 버프' },
          { gem: '압도적인 존재감', cost: 30, note: '적 기절/점화 한계치 감소' },
        ],
        rotation: '집속 유탄 + 폭발 유탄 → 폭발성 사격으로 단번에 융단 폭격',
        gearAdvice: '원소 저항 75% 캡 + 위치헌터 마술의 수호로 생존 완성.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 위치헌터 4차 전직 완성. 5등급 보조 젬 [화염 숙련]·[설계된 퓨즈]·[원소 병기 II]로 화면 전체를 불바다로 만듭니다.',
        skillLinks: [
          { role: '5보조 집속 유탄', sourceType: 'skill_gem', activeGem: '집속 유탄', supports: ['설계된 퓨즈', '범위 확대 II', '화염 노출', '화염 숙련', '원소 병기 II'] },
          { role: '5보조 폭발 유탄', sourceType: 'skill_gem', activeGem: '폭발 유탄', supports: ['접착 유탄 II', '화염 숙련', '재사용 대기시간 회복 II', '이글거리는 화염 III', '원소 병기 II'] },
          { role: '즉시 기폭 사격', sourceType: 'skill_gem', activeGem: '폭발성 사격', supports: ['빠른 공격 II', '더블배럴 III', '신속한 탄창', '중량'] },
          { role: '유탄 포탑 (11등급)', sourceType: 'skill_gem', activeGem: '박격포 대포', supports: ['과잉 I', '긴급한 토템 II', '분노의 샘'] },
        ],
        spiritSetup: [
          { gem: '재의 전령', cost: 30, note: '클리어 폭발' },
          { gem: '바람의 무희', cost: 30, note: '생존 코어' },
          { gem: '압도적인 존재감', cost: 30, note: '상태이상/기절 시너지' },
        ],
        rotation: '집속 유탄 + 폭발 유탄 투척 → 폭발성 사격 기폭 (박격포 대포 보스 지원)',
        gearAdvice: '포격 석궁(+1 유탄 투척) + 투사체 레벨 +4~5 + [선대의 쇠뇌]/[최후의 한탄] 고유 석궁 활용.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (석궁)', baseType: '포격 석궁 (유탄 +1 발사)', priorityMods: ['물리/화염 피해 추가', '물리 피해 #% 증가', '투사체 스킬 레벨 +3~5', '공격/재장전 속도'], runeOrCore: '화염 / 물리 % 룬', uniqueOptions: ['Ancestral Arbalest', 'The Last Lament'] },
      { slot: '보조무기', baseType: '양손 석궁 (무기 스왑 박격포 특화 가능)', priorityMods: ['무기 세트 2에 박격포/투사체 쿨감 특화 가능'], runeOrCore: '—', uniqueOptions: [] },
      { slot: '투구', baseType: '방어도/회피 복합 투구', priorityMods: ['생명력 최대치', '방어도 & 회피', '원소 저항', '재사용 대기시간 회복'], runeOrCore: '저항 룬', uniqueOptions: ['Assailum', 'The Vertex'] },
      { slot: '갑옷', baseType: '방어도/회피 복합 갑옷', priorityMods: ['고수치 방어도·회피', '생명력 최대치', '정신력 (+30~50)', '원소 저항'], runeOrCore: '방어/저항 룬', uniqueOptions: ['Belly of the Beast', 'Morior Invictus'] },
      { slot: '장갑', baseType: 'STR/DEX 건틀릿', priorityMods: ['공격 시 화염/물리 피해 추가', '공격 속도', '생명력 최대치', '원소 저항'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Hand of Wisdom and Action'] },
      { slot: '장화', baseType: 'STR/DEX 장화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Wake of Destruction'] },
      { slot: '목걸이', baseType: '태양 / 루비 목걸이', priorityMods: ['투사체 스킬 레벨 +2~3', '정신력', '생명력 최대치', '화염/원소 피해'], runeOrCore: '성유 부여: 빠른 퓨즈 / 화염 숙련', uniqueOptions: ['Yoke of Suffering', 'Astramentis'] },
      { slot: '반지', baseType: '루비 / 철 반지', priorityMods: ['공격 시 화염/물리 피해 추가', '화염 피해 #%', '생명력 최대치', '원소/카오스 저항'], runeOrCore: '—', uniqueOptions: ["Berek's Pass", "Thief's Torment"] },
      { slot: '허리띠', baseType: '무거운 / 세공 허리띠', priorityMods: ['재사용 대기시간 회복 속도', '생명력 최대치', '원소 저항', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Ingenuity', 'Headhunter'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크', priorityMods: ['즉시 회복 / 충전 증가'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },

  // =========================================================================
  // 5C. MERCENARY — GEMLING LEGIONNAIRE (GALVANIC / PLASMA)
  // =========================================================================
  {
    id: 'mercenary-gemling-galvanic',
    classId: 'Mercenary',
    classNameKo: '머서너리',
    classNameEn: 'Mercenary',
    weaponTabKo: '석궁',
    attr: 'STR/DEX',
    isNew10: false,
    classIndex: 9,
    startNodeId: '50986',
    ascendancyId: 'Mercenary3',
    ascStartId: '55536',
    ascendancyNameKo: '젬링 리저네어',
    ascendancyNameEn: 'Gemling Legionnaire',
    altAscendancyNote: '초반 가성비 쇠뇌·동결은 [택티션], 폭발 유탄 사냥은 [위치헌터]를 추천합니다.',
    archetypeBadgeKo: '번개 연사 · 고투자 종결',
    tier: 'S',
    playstyleTags: ['충격 탄환 광역', '플라스마 폭발 극딜', '능력치 2배 스태킹', '모든 보조젬 중복'],
    ratings: { clear: 10, boss: 10, survival: 8, starterFriendly: 7 },
    buildTitleKo: '충격 탄환 & 태풍 파열·플라스마 폭발 젬링 리저네어',
    buildTitleEn: 'Galvanic Shards & Plasma Blast Gemling Legionnaire',
    attributePlan: {
      weights: { STR: 40, DEX: 40, INT: 20 },
      guideKo: '젬링의 능력치 보너스 2배 및 모든 색깔 젬 요구치 완화 시너지를 위해 힘(40%)·민첩(40%)·지능(20%) 고루 배분',
    },
    summaryKo:
      '젬링 리저네어의 "동일 보조 젬 중복 장착"·"능력치 보너스 2배"·"모든 스킬 레벨/품질 +1~14%" 전직 특성을 활용해 [충격 탄환]으로 화면을 지우고 [플라스마 폭발] 레일건으로 보스를 일격사시키는 고점 종결 석궁 빌드입니다.',
    synergyPillars: [
      {
        title: '1. 충격 탄환 감전 산탄 연쇄',
        detail: '[충격 탄환]이 부채꼴로 뿜어져 적을 명중시킬 때마다 연쇄 번개 파편이 튕기며 빠른 맵핑 속도를 냅니다.',
      },
      {
        title: '2. 플라스마 폭발 + 태풍 파열 볼트 보스 처형',
        detail: '보스 패턴 틈에 [플라스마 폭발]을 완충해 쏘면 거대한 관통 레이저가 꽂히고, [태풍 파열 볼트]가 연속 낙뢰를 떨어뜨립니다.',
      },
      {
        title: '3. 젬링 리저네어 능력치·스킬 품질·젬 레벨 극대화',
        detail: '적응형 역량으로 모든 능력치를 가장 높은 스탯 기준으로 충족하고, 젬 품질과 최대 저항 보너스를 공짜로 얻습니다.',
      },
      {
        title: '4. 지혜와 행동의 손 + 충전 제어 하이엔드 스케일링',
        detail: '지능과 민첩이 오를수록 장갑에서 막대한 번개 피해와 공격 속도가 붙어 엔드게임 천장이 사실상 없습니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'lightning damage', weight: 16 },
        { term: 'crossbow', weight: 15 },
        { term: 'projectile', weight: 13 },
        { term: 'attack speed', weight: 12 },
        { term: 'reload speed', weight: 12 },
        { term: 'shock', weight: 11 },
        { term: 'elemental damage', weight: 10 },
        { term: 'attribute', weight: 10 },
        { term: 'penetration', weight: 9 },
      ],
      avoidKeywords: ['spell damage', 'minion', 'chaos damage', 'bow', 'wand', 'slam', 'mace'],
      keystoneTargets: [],
    },
    ascendancyKeywords: ['gem', 'attribute', 'thaumaturg', 'quality', 'adaptive', 'virtue'],
    basicSkillGuides: [
      {
        skillNameKo: '석궁 사격',
        grantSourceKo: '석궁 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요',
        reasonKo: '탄약 스킬([방어구 관통 탄환], [충격 탄환])을 장전해 사격하므로 기본 평타에는 보조 젬을 쓰지 마세요.',
        optionalSupports: ['빠른 공격 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [방어구 관통 탄환]과 [파편 탄환]으로 사냥하세요. → Lv.6(3등급): [고속 탄환] 추가 → Lv.10(+30 정신력): [천둥의 전령] → Lv.14(5등급): 핵심 주력기 [충격 탄환] 해금!',
        skillLinks: [
          { role: 'Lv.1~ 초반 장갑 관통 (1등급)', sourceType: 'skill_gem', activeGem: '방어구 관통 탄환', supports: ['더블배럴 I', '빠른 공격 I'] },
          { role: 'Lv.6~ 단일 관통탄 (3등급)', sourceType: 'skill_gem', activeGem: '고속 탄환', supports: ['무거운 투사체 I', '포악함 I'] },
          { role: 'Lv.14~ 핵심 번개 산탄 (5등급)', sourceType: 'skill_gem', activeGem: '충격 탄환', supports: ['번개 조율', '연쇄 I'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 감전 낙뢰 연쇄' },
        ],
        rotation: 'Lv.1~13: 방어구 관통/고속 탄환 | Lv.14+: 충격 탄환 광역 난사 + 고속 탄환 보스전',
        gearAdvice: '번개 피해 추가 + 물리 피해가 높은 석궁과 공격 속도 장갑을 착용하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(젬링 리저네어)으로 적응형 역량을 열고, Lv.22(7등급) [전도성 유탄]과 Lv.31(9등급) [감전 파열 파편]을 연결합니다.',
        skillLinks: [
          { role: '주력 번개 산탄', sourceType: 'skill_gem', activeGem: '충격 탄환', supports: ['번개 조율', '연쇄 II', '빠른 공격 I'] },
          { role: '감전 보스 탄환 (9등급)', sourceType: 'skill_gem', activeGem: '감전 파열 파편', supports: ['새 탄창', '원소 병기 II', '전기 처형'] },
          { role: '감전 유탄 (7등급)', sourceType: 'skill_gem', activeGem: '전도성 유탄', supports: ['범위 확대 I', '원소 병기 II'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '감전 연쇄 폭발 유지' },
        ],
        rotation: '전도성 유탄 투척 → 충격 탄환 → 감전된 보스에 감전 파열 파편 연사',
        gearAdvice: '쌍약실 석궁(장탄 수 증가)을 사용하면 재장전 횟수가 크게 줄어듭니다.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [천둥의 전령] + [바람의 무희]를 켜고, Lv.41(11등급) [태풍 파열 볼트]와 3등급 보조 젬 [접지침]·[원소 집중]을 연결합니다.',
        skillLinks: [
          { role: '주력 충격 탄환', sourceType: 'skill_gem', activeGem: '충격 탄환', supports: ['번개 조율', '연쇄 II', '원소 집중'] },
          { role: '번개 장판 볼트 (11등급)', sourceType: 'skill_gem', activeGem: '태풍 파열 볼트', supports: ['지속시간 연장 II', '새 탄창', '정전기 감전'] },
          { role: '감전 파열 탄환', sourceType: 'skill_gem', activeGem: '감전 파열 파편', supports: ['빠른 공격 I', '원소 병기 II', '근접 전투 I'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '번개 폭발 맵핑' },
          { gem: '바람의 무희', cost: 30, note: '회피 생존' },
        ],
        rotation: '태풍 파열 볼트 깔기 → 충격 탄환 & 감전 파열 파편 난사',
        gearAdvice: '지능/민첩/힘 스탯이 붙은 장비를 고루 챙겨 젬링 전직 효율을 높이세요.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) 최강 단발기 [플라스마 폭발]과 Lv.58(14등급) [충전 제어] 해금! 4보조 소켓과 [번개 노출]·[빠른 공격 II]로 무장합니다.',
        skillLinks: [
          { role: '4보조 맵핑', sourceType: 'skill_gem', activeGem: '충격 탄환', supports: ['빠른 공격 II', '번개 조율', '연쇄 II', '원소 병기 II'] },
          { role: '4보조 레일건 (13등급)', sourceType: 'skill_gem', activeGem: '플라스마 폭발', supports: ['번개 노출', '원소 병기 II', '관통 II', '과증폭'] },
          { role: '4보조 낙뢰 볼트', sourceType: 'skill_gem', activeGem: '태풍 파열 볼트', supports: ['새 탄창', '지속시간 연장 II', '신속한 탄창', '번개 조율'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '연쇄 낙뢰' },
          { gem: '전투 격분', cost: 30, note: '감전 시 충전 생성' },
          { gem: '충전 제어', cost: 30, note: 'Lv.58 해금 · 충전 소비해 감전/공속/방어 증폭' },
        ],
        rotation: '태풍 파열 볼트 → 플라스마 폭발(보스 개막 원콤) → 충격 탄환 마무리',
        gearAdvice: '고유 장갑 [지혜와 행동의 손] 착용 시 스탯 스태킹 화력이 폭발합니다.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 젬링 4차 전직 완성. 5등급 보조 젬 [번개 숙련]·[중량]·[더블배럴 III]로 피나클 보스를 플라스마 한 발로 반피 이상 날립니다.',
        skillLinks: [
          { role: '5보조 충격 탄환', sourceType: 'skill_gem', activeGem: '충격 탄환', supports: ['빠른 공격 II', '번개 숙련', '연쇄 III', '원소 병기 II', '더블배럴 III'] },
          { role: '5보조 플라스마 폭발', sourceType: 'skill_gem', activeGem: '플라스마 폭발', supports: ['번개 노출', '원소 합일', '번개 숙련', '중량', '과증폭'] },
          { role: '낙뢰 볼트 보조', sourceType: 'skill_gem', activeGem: '태풍 파열 볼트', supports: ['새 탄창', '신속한 탄창', '지속시간 연장 II', '원소 병기 II'] },
          { role: '감전 파열 탄환', sourceType: 'skill_gem', activeGem: '감전 파열 파편', supports: ['빠른 공격 I', '원소 병기 II', '근접 전투 I'] },
          { role: '감전 유탄 (7등급)', sourceType: 'skill_gem', activeGem: '전도성 유탄', supports: ['범위 확대 I', '원소 병기 II'] },
        ],
        spiritSetup: [
          { gem: '천둥의 전령', cost: 30, note: '필수 클리어' },
          { gem: '전투 격분', cost: 30, note: '충전 공급' },
          { gem: '충전 제어', cost: 30, note: '번개/공속 버프' },
          { gem: '바람의 무희', cost: 30, note: '목걸이/갑옷 정신력 추가 시 생존 확보' },
        ],
        rotation: '충격 탄환 원거리 청소 | 보스: 전도성 유탄 → 플라스마 폭발 완충 → 감전 파열 파편/태풍 파열 볼트',
        gearAdvice: '[지혜와 행동의 손] 장갑 + [별의 보석] 목걸이 + [이중 시각]/[연무의 속삭임] 석궁 조합이 종결급입니다.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (석궁)', baseType: '쌍약실 석궁 / 포격 석궁', priorityMods: ['번개/물리 피해 추가', '원소 피해 #% 증가', '투사체 스킬 레벨 +4~5', '공격/재장전 속도'], runeOrCore: '번개 피해 / 공속 룬', uniqueOptions: ['Double Vision', 'Mist Whisper'] },
      { slot: '보조무기', baseType: '양손 석궁 (무기 스왑 활용)', priorityMods: ['무기 세트 2에 보스용 플라스마 전용 석궁 배치 가능'], runeOrCore: '—', uniqueOptions: [] },
      { slot: '투구', baseType: '회피/ES 복합 투구', priorityMods: ['능력치 (지능/민첩/힘)', '생명력 최대치', '회피/ES', '원소 저항'], runeOrCore: '능력치 / 저항 룬', uniqueOptions: ['Black Sun Crest', 'The Vertex'] },
      { slot: '갑옷', baseType: '방어도/회피/ES 갑옷', priorityMods: ['생명력 최대치', '정신력 (+30~50)', '모든 능력치', '원소 저항'], runeOrCore: '방어/능력치 룬', uniqueOptions: ['Morior Invictus', 'Belly of the Beast'] },
      { slot: '장갑', baseType: 'STR/DEX 건틀릿', priorityMods: ['공격 시 번개 피해 추가', '공격 속도', '지능/민첩', '생명력 최대치'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Hand of Wisdom and Action'] },
      { slot: '장화', baseType: '회피/ES 장화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Wake of Destruction'] },
      { slot: '목걸이', baseType: '별의 목걸이 / 태양 목걸이', priorityMods: ['모든 능력치', '투사체 스킬 레벨 +2~3', '정신력', '번개 피해'], runeOrCore: '성유 부여: 순수한 힘 / 번개의 신속함', uniqueOptions: ['Astramentis', 'Beacon of Azis'] },
      { slot: '반지', baseType: '균열 반지 / 토파즈 반지', priorityMods: ['번개 피해 추가', '능력치 (지능/민첩/힘)', '생명력 최대치', '원소 저항'], runeOrCore: '—', uniqueOptions: ['Call of the Brotherhood', "Thief's Torment"] },
      { slot: '허리띠', baseType: '다용도 / 세공 허리띠', priorityMods: ['능력치', '생명력 최대치', '원소 저항', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Ingenuity', 'Headhunter'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크', priorityMods: ['즉시 회복 / 충전 증가'], runeOrCore: '—', uniqueOptions: ['Melting Maelstrom'] },
    ],
  },
];
