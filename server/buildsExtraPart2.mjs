// Extra Recommended Builds Part 2: Classes 6–10 (Monk, Huntress, Druid, Shadow, Duelist)

export const EXTRA_BUILDS_PART2 = [
  // =========================================================================
  // 6B. MONK — MARTIAL ARTIST (HOLLOW PALM / STORM WAVE)
  // =========================================================================
  {
    id: 'monk-martial-combo',
    classId: 'Monk',
    classNameKo: '몽크',
    classNameEn: 'Monk',
    weaponTabKo: '육척봉',
    attr: 'DEX/INT',
    isNew10: false,
    classIndex: 10,
    startNodeId: '44683',
    ascendancyId: 'Monk1',
    ascStartId: '11495',
    ascendancyNameKo: '마셜 아티스트',
    ascendancyNameEn: 'Martial Artist',
    altAscendancyNote: '원소 쌍전령과 갑옷 기반 정신력 세팅은 [인보커], 카오스 흡수는 [애컬라이트 오브 차율라]를 추천합니다.',
    archetypeBadgeKo: '공허 기공 · 원거리 파동',
    tier: 'S',
    playstyleTags: ['폭풍 파도 원거리 충격파', '공허의 형상 기술', '격파 장법 광역 빙결', '권능 충전 콤보'],
    ratings: { clear: 10, boss: 9, survival: 9, starterFriendly: 9 },
    buildTitleKo: '폭풍 파도 & 격파 장법 공허 기공 마셜 아티스트',
    buildTitleEn: 'Storm Wave & Shattering Palm Martial Artist',
    attributePlan: {
      weights: { DEX: 55, INT: 40, STR: 5 },
      guideKo: '육척봉/맨손 기공 공속과 회피/ES 방어를 위해 민첩(55%)·지능(40%) 균형 배분, 힘(5%) 소량 보충',
    },
    summaryKo:
      '마셜 아티스트의 공허 기공(Hollow Form/Resonance) 시너지와 육척봉 원거리 충격파 [폭풍 파도]를 결합해, 근접 직업이면서도 원거리 사거리로 안전하게 화면을 쓸어버리는 무도가 빌드입니다.',
    synergyPillars: [
      {
        title: '1. 폭풍 파도 장거리 번개 충격파 맵핑',
        detail: '근접 타격 위험 없이 전방 길게 뻗어나가는 [폭풍 파도]로 몬스터 무리를 멀리서 쓸어버립니다.',
      },
      {
        title: '2. 격파 장법 × 얼음의 전령 연쇄 폭발',
        detail: '[격파 장법]으로 적진에 돌진해 냉기 표식을 남기면 후속 [폭풍 파도]에 맞은 적이 일제히 얼음 파편으로 폭발합니다.',
      },
      {
        title: '3. 마셜 아티스트 공허의 공명 & 집중 기공',
        detail: '마셜 아티스트 전직의 공격 속도·공명·충전 전환 시너지가 [폭풍의 종]과 콤보 스킬의 화력을 극대화합니다.',
      },
      {
        title: '4. 살상 장법 + 공명 핵심노드 권능 충전 무한 공급',
        detail: '체력이 낮은 적을 [살상 장법]으로 마무리하거나 [전투 격분] + [공명]으로 권능 충전을 쌓아 [몰려드는 폭풍]·[폭풍의 종]을 난사합니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'quarterstaff', weight: 15 },
        { term: 'lightning damage', weight: 14 },
        { term: 'cold damage', weight: 11 },
        { term: 'attack speed', weight: 13 },
        { term: 'evasion', weight: 10 },
        { term: 'energy shield', weight: 10 },
        { term: 'power charge', weight: 10 },
        { term: 'elemental damage', weight: 10 },
        { term: 'area of effect', weight: 9 },
      ],
      avoidKeywords: ['bow', 'crossbow', 'mace', 'slam', 'totem', 'minion', 'trap', 'spell damage'],
      keystoneTargets: ['Resonance'],
    },
    ascendancyKeywords: ['hollow', 'martial', 'runic', 'stonefist', 'combo', 'resonance'],
    basicSkillGuides: [
      {
        skillNameKo: '육척봉 타격',
        grantSourceKo: '육척봉 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요',
        reasonKo: 'Lv.1부터 [빙하 폭포]와 [살상 장법], Lv.22부터 [폭풍 파도]를 사용하므로 기본 평타에는 보조 젬을 쓰지 마세요.',
        optionalSupports: ['빠른 공격 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [빙하 폭포]와 [살상 장법]으로 시작하세요. → Lv.6(3등급): [바람 폭발]과 [폭풍의 종] 해금 → Lv.10(+30 정신력): [얼음의 전령] → Lv.14(5등급): [뜀틀 충격] 각인!',
        skillLinks: [
          { role: 'Lv.1~ 원거리 파동 (1등급)', sourceType: 'skill_gem', activeGem: '빙하 폭포', supports: ['빠른 공격 I', '냉기 조율'] },
          { role: 'Lv.1~ 처형 기동 (1등급)', sourceType: 'skill_gem', activeGem: '살상 장법', supports: ['범위 확대 I', '넘치는 충전 I'] },
          { role: 'Lv.6~ 보스 공명 종 (3등급)', sourceType: 'skill_gem', activeGem: '폭풍의 종', supports: ['범위 집중', '원소 병기 I'] },
          { role: 'Lv.14~ 도약 충격 (5등급)', sourceType: 'skill_gem', activeGem: '뜀틀 충격', supports: ['빠른 공격 I'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 냉기 폭발' },
        ],
        rotation: '빙하 폭포로 전방 정리 → 살상 장법 처형(권능 충전) → 보스 앞 폭풍의 종',
        gearAdvice: '공격 속도와 물리/원소 피해가 높은 육척봉을 우선 착용하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(마셜 아티스트) 후 Lv.22(7등급) 빌드 핵심 원거리 파동 [폭풍 파도]가 해금됩니다! 2등급 보조 젬 [원소 병기 II]·[밀려오는 폭풍]을 연결하세요.',
        skillLinks: [
          { role: '주력 원거리 파동 (7등급)', sourceType: 'skill_gem', activeGem: '폭풍 파도', supports: ['빠른 공격 I', '번개 조율', '원소 병기 II'] },
          { role: '보스 공명 종', sourceType: 'skill_gem', activeGem: '폭풍의 종', supports: ['범위 집중', '과잉 I', '밀려오는 폭풍'] },
          { role: '충전 처형기', sourceType: 'skill_gem', activeGem: '살상 장법', supports: ['범위 확대 I', '넘치는 충전 I'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '폭발 맵핑 유지 (번개 중심 시 천둥의 전령 선택 가능)' },
        ],
        rotation: '폭풍 파도로 원거리 견제/사냥 → 보스전 폭풍의 종 소환 후 폭풍 파도 집중',
        gearAdvice: '장갑·반지에서 냉기 또는 번개 피해 추가 옵션을 챙기면 전령 연쇄가 쉬워집니다.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [얼음의 전령] + [바람의 무희]를 켜고, Lv.41(11등급) 돌진 빙결기 [격파 장법]을 각인합니다!',
        skillLinks: [
          { role: '주력 폭풍 파도', sourceType: 'skill_gem', activeGem: '폭풍 파도', supports: ['빠른 공격 I', '번개 조율', '원소 집중'] },
          { role: '빙결 돌진기 (11등급)', sourceType: 'skill_gem', activeGem: '격파 장법', supports: ['얼음 쐐기 II', '범위 확대 II', '근접 전투 I'] },
          { role: '보스 공명 종', sourceType: 'skill_gem', activeGem: '폭풍의 종', supports: ['범위 집중', '과잉 I', '근접 전투 I'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '격파 장법 연계 폭발' },
          { gem: '바람의 무희', cost: 30, note: '회피 생존 레이어' },
        ],
        rotation: '격파 장법 돌진(얼음 폭탄 표식) → 폭풍 파도로 일괄 기폭',
        gearAdvice: '공격 속도 + 치명타 확률이 붙은 육척봉으로 업그레이드.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) [몰려드는 폭풍] 해금 및 4보조 소켓·4등급 보조 젬([빠른 공격 II], [번개 노출], [급성장 II]) 적용!',
        skillLinks: [
          { role: '4보조 폭풍 파도', sourceType: 'skill_gem', activeGem: '폭풍 파도', supports: ['빠른 공격 II', '번개 조율', '원소 병기 II', '번개 노출'] },
          { role: '4보조 격파 장법', sourceType: 'skill_gem', activeGem: '격파 장법', supports: ['빠른 공격 II', '얼음 쐐기 II', '범위 확대 II', '원소 병기 II'] },
          { role: '폭풍 해방 (13등급)', sourceType: 'skill_gem', activeGem: '몰려드는 폭풍', supports: ['범위 집중', '원소 병기 II', '급성장 II'] },
          { role: '보스 공명 종', sourceType: 'skill_gem', activeGem: '폭풍의 종', supports: ['범위 집중', '과잉 I', '근접 전투 I'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '팩 클리어' },
          { gem: '전투 격분', cost: 30, note: '충전 자동 공급 (공명 노드와 시너지)' },
          { gem: '바람의 무희', cost: 30, note: '생존 버프' },
        ],
        rotation: '격파 장법 → 폭풍 파도 광역 사냥 | 보스: 폭풍의 종 + 몰려드는 폭풍 집중',
        gearAdvice: '원소 저항 75% 캡 + 회피/ES 복합 갑옷 확보.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 마셜 아티스트 4차 전직 완성. 5등급 보조 젬 [번개 숙련]·[중량]으로 아틀라스 최상위 보스를 원거리 파동으로 녹입니다.',
        skillLinks: [
          { role: '5보조 종결 폭풍 파도', sourceType: 'skill_gem', activeGem: '폭풍 파도', supports: ['빠른 공격 II', '번개 숙련', '원소 병기 II', '번개 노출', '중량'] },
          { role: '5보조 격파 장법', sourceType: 'skill_gem', activeGem: '격파 장법', supports: ['빠른 공격 II', '얼음 쐐기 II', '범위 확대 II', '원소 병기 II', '근접 전투 II'] },
          { role: '보스 종 & 폭풍', sourceType: 'skill_gem', activeGem: '폭풍의 종', supports: ['범위 집중', '과잉 II', '근접 전투 II', '중량'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '클리어 폭발' },
          { gem: '전투 격분', cost: 30, note: '권능 충전 공급' },
          { gem: '바람의 무희', cost: 30, note: '생존 오라' },
          { gem: '혼의 춤', cost: 30, note: '추가 정신력 시 ES 회복' },
        ],
        rotation: '격파 장법 진입 → 폭풍 파도 난사로 전방 초토화 → 보스 폭풍의 종 연타',
        gearAdvice: '[갇힌 신의 기둥] 또는 최상급 원소/물리 육척봉 + [지혜와 행동의 손] 장갑 추천.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (육척봉)', baseType: '초승달 / 장벽 육척봉', priorityMods: ['물리/번개 피해 추가', '물리 피해 #% 증가', '공격 속도', '근접 스킬 레벨 +3~5'], runeOrCore: '물리 % / 공속 룬', uniqueOptions: ['Pillar of the Caged God', 'Collapsing Horizon'] },
      { slot: '보조무기', baseType: '양손 무기 (해당 없음)', priorityMods: ['—'], runeOrCore: '—', uniqueOptions: [] },
      { slot: '투구', baseType: '회피/ES 복합 투구', priorityMods: ['생명력 최대치', '회피 & ES', '원소 저항', '치명타 확률'], runeOrCore: '저항 룬', uniqueOptions: ["Alpha's Howl"] },
      { slot: '갑옷', baseType: '회피/ES 복합 갑옷', priorityMods: ['고수치 회피/ES', '생명력 최대치', '정신력 (+30~50)', '원소 저항'], runeOrCore: '방어/저항 룬', uniqueOptions: ['Morior Invictus', "Hyrri's Ire"] },
      { slot: '장갑', baseType: '회피/ES 장갑', priorityMods: ['공격 시 번개/냉기 피해 추가', '공격 속도', '생명력 최대치', '저항'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Hand of Wisdom and Action'] },
      { slot: '장화', baseType: '회피/ES 장화', priorityMods: ['이동 속도 30%+', '회피/ES', '생명력 최대치', '저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Wake of Destruction'] },
      { slot: '목걸이', baseType: '비취 / 태양 목걸이', priorityMods: ['근접 스킬 레벨 +2~3', '정신력', '치명타 피해', '생명력 최대치'], runeOrCore: '성유 부여: 공명 / 번개의 신속함', uniqueOptions: ['Astramentis', 'Beacon of Azis'] },
      { slot: '반지', baseType: '토파즈 / 사파이어 반지', priorityMods: ['공격 시 번개/냉기 피해 추가', '마나/생명력 흡수', '원소 저항'], runeOrCore: '—', uniqueOptions: ['Polcirkeln', 'Call of the Brotherhood'] },
      { slot: '허리띠', baseType: '세공 / 무거운 허리띠', priorityMods: ['생명력 최대치', '원소 저항', '능력치', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Ingenuity', 'Headhunter'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크', priorityMods: ['즉시 회복 / 충전 속도'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },

  // =========================================================================
  // 6C. MONK — ACOLYTE OF CHAYULA (CHAOS ICE STRIKE / CI)
  // =========================================================================
  {
    id: 'monk-chayula-chaos',
    classId: 'Monk',
    classNameKo: '몽크',
    classNameEn: 'Monk',
    weaponTabKo: '육척봉',
    attr: 'DEX/INT',
    isNew10: false,
    classIndex: 10,
    startNodeId: '44683',
    ascendancyId: 'Monk3',
    ascStartId: '74',
    ascendancyNameKo: '애컬라이트 오브 차율라',
    ascendancyNameEn: 'Acolyte of Chayula',
    altAscendancyNote: '순수 원소 쌍전령은 [인보커], 원거리 충격파 콤보는 [마셜 아티스트]를 선택하세요.',
    archetypeBadgeKo: '카오스 전환 · ES 흡수',
    tier: 'A+',
    playstyleTags: ['차율라의 손 저주·징표 자동화', '카오스 피해 추가', '악몽의 진액 ES 흡수', '카오스 면역'],
    ratings: { clear: 9, boss: 9, survival: 9, starterFriendly: 7 },
    buildTitleKo: '얼음 타격 & 차율라의 손 카오스 애컬라이트 오브 차율라',
    buildTitleEn: 'Ice Strike & Hand of Chayula Acolyte of Chayula',
    attributePlan: {
      weights: { DEX: 45, INT: 50, STR: 5 },
      guideKo: '카오스 면역(CI) 고수치 ES 방어구와 육척봉 요구치에 맞춰 지능(50%)·민첩(45%) 배분',
    },
    summaryKo:
      '애컬라이트 오브 차율라의 보라색 균열 불꽃과 카오스 추가 피해, 에너지 보호막 즉시 흡수 특화를 극대화한 암흑 수도승 빌드! [차율라의 손]으로 돌진해 저주·징표를 한 번에 걸고 [얼음 타격]으로 적을 분쇄합니다.',
    synergyPillars: [
      {
        title: '1. 차율라의 손 × 저주·징표 원클릭 시전',
        detail: '[차율라의 손] 내부에 [절망]·[동결의 징표] 등을 소켓팅하면 적에게 순간이동 타격과 동시에 디버프가 자동 적용됩니다.',
      },
      {
        title: '2. 얼음 타격 + 폭풍의 종 카오스·냉기 하이브리드',
        detail: '전직의 카오스 추가 피해 증폭이 [얼음 타격]의 빠른 연타와 [폭풍의 종]에 그대로 얹혀 막대한 하이브리드 딜을 냅니다.',
      },
      {
        title: '3. 악몽의 진액 ES/마나 즉시 흡수 + 카오스 면역',
        detail: '원래 생명력에만 적용되는 흡수가 에너지 보호막에도 적용되어, 후반 [카오스 면역(CI)] 전환 시 무적에 가까운 지속력을 발휘합니다.',
      },
      {
        title: '4. 차율라의 불꽃 & 고사시키는 존재 위축 중첩',
        detail: '보라색 균열 불꽃을 주워 카오스 피해와 보호막을 얻고, [고사시키는 존재]로 보스의 카오스 저항을 깎습니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'quarterstaff', weight: 15 },
        { term: 'chaos damage', weight: 14 },
        { term: 'energy shield', weight: 14 },
        { term: 'cold damage', weight: 10 },
        { term: 'attack speed', weight: 12 },
        { term: 'evasion', weight: 9 },
        { term: 'leech', weight: 10 },
        { term: 'wither', weight: 11 },
        { term: 'critical', weight: 8 },
      ],
      avoidKeywords: ['bow', 'crossbow', 'mace', 'slam', 'totem', 'minion', 'trap', 'spell damage'],
      keystoneTargets: ['Chaos Inoculation'],
    },
    ascendancyKeywords: ['chayula', 'chaos', 'nightmare', 'void', 'breach', 'leech'],
    basicSkillGuides: [
      {
        skillNameKo: '육척봉 타격',
        grantSourceKo: '육척봉 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요',
        reasonKo: 'Lv.1~13에는 [빙하 폭포]·[떨어지는 천둥], Lv.14부터 [얼음 타격]을 주력으로 쓰므로 기본 평타는 비워두세요.',
        optionalSupports: ['빠른 공격 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [빙하 폭포]·[살상 장법]으로 진행 → Lv.6(3등급): [폭풍의 종]·[충격 장법] → Lv.10(+30 정신력): [고사시키는 존재] → Lv.14(5등급): 주력 연타기 [얼음 타격] 각인!',
        skillLinks: [
          { role: 'Lv.1~ 초반 주력 (1등급)', sourceType: 'skill_gem', activeGem: '빙하 폭포', supports: ['빠른 공격 I', '냉기 조율'] },
          { role: 'Lv.6~ 보스 종 (3등급)', sourceType: 'skill_gem', activeGem: '폭풍의 종', supports: ['범위 집중', '원소 병기 I'] },
          { role: 'Lv.14~ 메인 연타 (5등급)', sourceType: 'skill_gem', activeGem: '얼음 타격', supports: ['빠른 공격 I', '얼음 쐐기 I'] },
        ],
        spiritSetup: [
          { gem: '고사시키는 존재', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 주변 적 위축 중첩' },
        ],
        rotation: 'Lv.1~13: 빙하 폭포 + 폭풍의 종 | Lv.14+: 얼음 타격 연타 → 폭풍의 종 소환 타격',
        gearAdvice: '물리 DPS 높은 육척봉과 에너지 보호막+회피 방어구를 우선 챙기세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(애컬라이트 오브 차율라) 후 Lv.22(7등급) [착취 타격]과 Lv.31(9등급) 핵심 돌진 메타기 [차율라의 손]을 각인합니다!',
        skillLinks: [
          { role: '주력 연타기', sourceType: 'skill_gem', activeGem: '얼음 타격', supports: ['빠른 공격 I', '냉기 조율', '원소 병기 II'] },
          { role: '디버프 돌진 (9등급)', sourceType: 'skill_gem', activeGem: '차율라의 손', supports: ['범위 확대 I'] },
          { role: '보스 공명 종', sourceType: 'skill_gem', activeGem: '폭풍의 종', supports: ['범위 집중', '과잉 I', '밀려오는 폭풍'] },
          { role: '차율라의 손에 장착', socketedIn: '차율라의 손', sourceType: 'skill_gem', activeGem: '절망', supports: [] },
          { role: '차율라의 손에 장착', socketedIn: '차율라의 손', sourceType: 'skill_gem', activeGem: '동결의 징표', supports: [] },
        ],
        spiritSetup: [
          { gem: '고사시키는 존재', cost: 30, note: '카오스 위축 오라 유지' },
        ],
        rotation: '차율라의 손 돌진(저주/징표 자동 부착) → 얼음 타격 → 폭풍의 종',
        gearAdvice: '장갑·반지 마나/생명력 흡수 옵션이 전직과 맞물려 효율이 높아집니다.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [고사시키는 존재] + [혼의 춤]을 함께 가동하고, 3등급 보조 젬 [카오스 조율]·[근접 전투 I]·[생명력 흡수 II]를 활용합니다.',
        skillLinks: [
          { role: '주력 얼음 타격', sourceType: 'skill_gem', activeGem: '얼음 타격', supports: ['빠른 공격 I', '카오스 조율', '근접 전투 I'] },
          { role: '디버프 돌진', sourceType: 'skill_gem', activeGem: '차율라의 손', supports: ['범위 확대 II'] },
          { role: '보스 종', sourceType: 'skill_gem', activeGem: '폭풍의 종', supports: ['범위 집중', '과잉 I', '근접 전투 I'] },
          { role: '차율라의 손에 장착', socketedIn: '차율라의 손', sourceType: 'skill_gem', activeGem: '절망', supports: [] },
          { role: '차율라의 손에 장착', socketedIn: '차율라의 손', sourceType: 'skill_gem', activeGem: '동결의 징표', supports: [] },
        ],
        spiritSetup: [
          { gem: '고사시키는 존재', cost: 30, note: '위축 오라' },
          { gem: '혼의 춤', cost: 30, note: '피격 시 회피 비례 ES 즉시 회복' },
        ],
        rotation: '차율라의 손(절망/동결의 징표 부여) → 얼음 타격 폭딜 + 폭풍의 종',
        gearAdvice: '악몽의 진액(ES 흡수) 전직을 찍으면 에너지 보호막 중심 장비로 전환 준비 완료.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) [점멸 타격] 해금 및 4보조 소켓·4등급 보조 젬([빠른 공격 II], [과잉 II], [냉기 노출]) 완성!',
        skillLinks: [
          { role: '4보조 얼음 타격', sourceType: 'skill_gem', activeGem: '얼음 타격', supports: ['빠른 공격 II', '카오스 조율', '근접 전투 I', '냉기 노출'] },
          { role: '4보조 보스 종', sourceType: 'skill_gem', activeGem: '폭풍의 종', supports: ['범위 집중', '과잉 II', '묵직한 휘두르기', '근접 전투 I'] },
          { role: '광역 점멸 (13등급)', sourceType: 'skill_gem', activeGem: '점멸 타격', supports: ['빠른 공격 II', '카오스 조율', '범위 확대 II'] },
          { role: '차율라의 손에 장착', socketedIn: '차율라의 손', sourceType: 'skill_gem', activeGem: '절망', supports: [] },
          { role: '차율라의 손에 장착', socketedIn: '차율라의 손', sourceType: 'skill_gem', activeGem: '동결의 징표', supports: [] },
          { role: '디버프 돌진', sourceType: 'skill_gem', activeGem: '차율라의 손', supports: ['범위 확대 II', '위축의 손길'] },
        ],
        spiritSetup: [
          { gem: '고사시키는 존재', cost: 30, note: '보스 위축 유지' },
          { gem: '혼의 춤', cost: 30, note: 'ES 회복 코어' },
          { gem: '바람의 무희', cost: 30, note: '회피 버프' },
        ],
        rotation: '차율라의 손 진입 → 점멸 타격으로 정리 / 보스는 얼음 타격 + 폭풍의 종',
        gearAdvice: '원소 저항 75% 캡 + ES 3,000+ 확보 시 [카오스 면역(CI)] 찍을 수 있습니다.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓 & [카오스 면역(CI)] 완성. 5등급 보조 젬 [냉기 숙련]·[중량]·[근접 전투 II]로 카오스 피해에 완전 면역인 불사의 몽크를 완성합니다.',
        skillLinks: [
          { role: '5보조 종결 얼음 타격', sourceType: 'skill_gem', activeGem: '얼음 타격', supports: ['빠른 공격 II', '냉기 숙련', '근접 전투 II', '냉기 노출', '중량'] },
          { role: '5보조 종결 폭풍의 종', sourceType: 'skill_gem', activeGem: '폭풍의 종', supports: ['범위 집중', '과잉 II', '묵직한 휘두르기', '근접 전투 II', '중량'] },
          { role: '디버프 돌진 (내부 저주 장착)', sourceType: 'skill_gem', activeGem: '차율라의 손', supports: ['범위 확대 II', '고조된 저주'] },
          { role: '차율라의 손에 장착', socketedIn: '차율라의 손', sourceType: 'skill_gem', activeGem: '절망', supports: [] },
          { role: '차율라의 손에 장착', socketedIn: '차율라의 손', sourceType: 'skill_gem', activeGem: '동결의 징표', supports: [] },
          { role: '광역 점멸 (13등급)', sourceType: 'skill_gem', activeGem: '점멸 타격', supports: ['빠른 공격 II', '카오스 조율', '범위 확대 II'] },
        ],
        spiritSetup: [
          { gem: '고사시키는 존재', cost: 30, note: '위축 중첩' },
          { gem: '혼의 춤', cost: 30, note: 'ES 즉시 회복' },
          { gem: '바람의 무희', cost: 30, note: '회피 생존' },
          { gem: '전투 격분', cost: 30, note: '추가 정신력 확보 시 충전 유지' },
        ],
        rotation: '차율라의 손 진입 → 얼음 타격 + 점멸 타격 고속 맵핑, 보스 앞 폭풍의 종 폭격',
        gearAdvice: '고물리/카오스 육척봉 + 순수 고수치 ES 투구·갑옷(CI 기준 카오스 저항 불필요).',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (육척봉)', baseType: '초승달 / 장벽 육척봉', priorityMods: ['물리/카오스 피해 추가', '물리 피해 #% 증가', '공격 속도', '근접 스킬 레벨 +3~5'], runeOrCore: '물리 % / 카오스 룬', uniqueOptions: ['Duality', 'The Empty Roar'] },
      { slot: '보조무기', baseType: '양손 무기 (해당 없음)', priorityMods: ['—'], runeOrCore: '—', uniqueOptions: [] },
      { slot: '투구', baseType: '순수 ES / 회피·ES 투구', priorityMods: ['높은 에너지 보호막 (350+)', '원소 저항', '지능/민첩'], runeOrCore: 'ES / 저항 룬', uniqueOptions: ['Sandstorm Visage', "Alpha's Howl"] },
      { slot: '갑옷', baseType: '순수 ES 또는 고회피/ES 갑옷', priorityMods: ['높은 ES (700+) & 회피', '정신력 (+30~50)', '원소 저항 2줄'], runeOrCore: 'ES % 영혼 핵', uniqueOptions: ['Ghostwrithe', 'Morior Invictus'] },
      { slot: '장갑', baseType: '회피/ES 장갑', priorityMods: ['공격 시 물리/냉기/카오스 피해', '공격 속도', 'ES 최대치', '흡수'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Hand of Wisdom and Action'] },
      { slot: '장화', baseType: '회피/ES 장화', priorityMods: ['이동 속도 30%+', '에너지 보호막', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Luminous Pace'] },
      { slot: '목걸이', baseType: '태양 / 호박 목걸이', priorityMods: ['근접 스킬 레벨 +2~3', '정신력', 'ES 최대치 #%', '능력치'], runeOrCore: '성유 부여: 어둠의 헌신 / 공명', uniqueOptions: ['Eye of Chayula', 'Astramentis'] },
      { slot: '반지', baseType: '자수정 / 사파이어 반지', priorityMods: ['공격 시 물리/냉기 피해', '마나/생명력 흡수', 'ES 최대치', '원소 저항'], runeOrCore: '—', uniqueOptions: ["Ming's Heart", "Thief's Torment"] },
      { slot: '허리띠', baseType: '수정 / 세공 허리띠', priorityMods: ['ES 최대치', '원소 저항', '기절 한계치', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Ingenuity', 'Darkness Enthroned'] },
      { slot: '플라스크 & 호신부', baseType: '마나 플라스크 + 해빙/진화 호신부', priorityMods: ['CI 전환 시 마나 플라스크 + 상태이상 호신부 집중'], runeOrCore: '—', uniqueOptions: ['Melting Maelstrom'] },
    ],
  },

  // =========================================================================
  // 7B. HUNTRESS — RITUALIST (BLEED RAKE & BLOOD HUNT)
  // =========================================================================
  {
    id: 'huntress-ritualist-bleed',
    classId: 'Huntress',
    classNameKo: '헌트리스',
    classNameEn: 'Huntress',
    weaponTabKo: '창',
    attr: 'DEX',
    isNew10: false,
    classIndex: 8,
    startNodeId: '50459',
    ascendancyId: 'Huntress3',
    ascStartId: '36365',
    ascendancyNameKo: '리추얼리스트',
    ascendancyNameEn: 'Ritualist',
    altAscendancyNote: '원거리 번개 창 치명타는 [아마존], 냉기 창·야수 동반자는 [스피릿 워커]를 선택하세요.',
    archetypeBadgeKo: '출혈 청산 · 반지 3슬롯',
    tier: 'S',
    playstyleTags: ['반지 3개 + 스탯 25% 증폭', '갈퀴질 출혈 도약', '피의 사냥 일격 청산', '피의 전령 연쇄 폭발'],
    ratings: { clear: 9, boss: 10, survival: 8, starterFriendly: 8 },
    buildTitleKo: '갈퀴질 & 피의 사냥 출혈 폭발 리추얼리스트',
    buildTitleEn: 'Rake & Blood Hunt Bleed Ritualist',
    attributePlan: {
      weights: { DEX: 65, STR: 30, INT: 5 },
      guideKo: '창 요구치 및 회피/속도용 민첩(65%) 중심, 붉은 출혈·물리 보조 젬(포악함·상처 벌리기)용 힘(30%) 배분',
    },
    summaryKo:
      '리추얼리스트 전직의 독보적인 "반지 3개 착용 + 반지/목걸이 옵션 25% 증폭"으로 극한의 물리 피해 추가를 끌어올리고, [갈퀴질]로 깊은 출혈을 건 뒤 [피의 사냥]으로 출혈을 터뜨려 보스를 순삭하는 암살 창술 빌드입니다.',
    synergyPillars: [
      {
        title: '1. 리추얼리스트 반지 3슬롯 & 장신구 25% 증폭',
        detail: '다른 직업보다 반지를 1개 더 끼고 모든 장신구 옵션이 25% 증폭되어, 물리 피해 추가·저항·생명력 수치가 차원이 다릅니다.',
      },
      {
        title: '2. 갈퀴질(깊은 출혈) → 피의 사냥(출혈 청산 폭딜)',
        detail: '[갈퀴질]로 거리를 좁히며 높은 배율의 출혈을 긋고, [피의 사냥] 찌르기로 출혈량을 한 번에 터뜨립니다.',
      },
      {
        title: '3. 피의 전령 혈액 연쇄 폭발',
        detail: '출혈 상태의 적이 죽을 때마다 [피의 전령]이 체력 비례 물리 폭발을 일으켜 맵핑 속도를 보완합니다.',
      },
      {
        title: '4. 의식 희생 희귀 몹 버프 강탈',
        detail: '전직 [의식 희생]으로 처치한 희귀 몬스터의 강력한 오라/속성을 흡수해 사냥 내내 폭발적인 버프를 유지합니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'bleed', weight: 18 },
        { term: 'spear', weight: 15 },
        { term: 'physical damage', weight: 14 },
        { term: 'aggravate', weight: 14 },
        { term: 'attack speed', weight: 10 },
        { term: 'evasion', weight: 9 },
        { term: 'maximum life', weight: 10 },
        { term: 'ailment', weight: 10 },
        { term: 'movement speed', weight: 8 },
      ],
      avoidKeywords: ['bow', 'crossbow', 'mace', 'slam', 'spell damage', 'totem', 'minion', 'chaos damage'],
      keystoneTargets: ['Crimson Assault'],
    },
    ascendancyKeywords: ['ritual', 'finger', 'attunement', 'sacrifice', 'bleed', 'blood'],
    basicSkillGuides: [
      {
        skillNameKo: '창 찌르기',
        grantSourceKo: '창 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '2막 이후 보조 젬 불필요',
        reasonKo: 'Lv.1~5에만 잠깐 사용하고 Lv.6 [갈퀴질] 해금 후에는 주력을 [갈퀴질]로 교체하세요.',
        optionalSupports: ['빠른 공격 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): 기본 [창 찌르기]와 [철수]로 시작하세요. → Lv.6(3등급): 핵심 출혈 스킬 [갈퀴질]과 [약자 솎아내기] 해금([출혈 I] 보조는 1.0 삭제됨 → [상처 벌리기]·[꿰뚫는 칼날 I] 사용!) → Lv.10(+30 정신력): [피의 전령] → Lv.14(5등급): [신속한 공격] 각인.',
        skillLinks: [
          { role: '장비 기본 스킬 (각인 X)', sourceType: 'item_inherent', grantSourceKo: '창 장착 시 기본 부여 (1막 초반 보조 후 2막 교체)', activeGem: '창 찌르기', supports: ['빠른 공격 I', '포악함 I'], replacedBySkill: '갈퀴질' },
          { role: 'Lv.6~ 핵심 출혈 도약 (3등급)', sourceType: 'skill_gem', activeGem: '갈퀴질', supports: ['상처 벌리기', '꿰뚫는 칼날 I'] },
          { role: 'Lv.6~ 처형 돌진 (3등급)', sourceType: 'skill_gem', activeGem: '약자 솎아내기', supports: ['넘치는 충전 I'] },
          { role: 'Lv.14~ 연타 출혈 (5등급)', sourceType: 'skill_gem', activeGem: '신속한 공격', supports: ['빠른 공격 I', '포악함 I'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 출혈 처치 폭발' },
        ],
        rotation: '갈퀴질로 진입·출혈 부여 → 신속한 공격/창 찌르기 → 약자 솎아내기 마무리',
        gearAdvice: '순수 물리 피해가 높은 창(갈매기/미늘 창)과 물리 피해 추가 반지를 착용하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(리추얼리스트) 후 Lv.22(7등급) 빌드 핵심 청산기 [피의 사냥]과 [피의 격노]를 각인합니다! 2등급 보조 젬 [포악함 II]·[혈액수정] 연결.',
        skillLinks: [
          { role: '주력 출혈 도약', sourceType: 'skill_gem', activeGem: '갈퀴질', supports: ['상처 벌리기', '포악함 II', '꿰뚫는 칼날 I'] },
          { role: '보스 출혈 폭발 (7등급)', sourceType: 'skill_gem', activeGem: '피의 사냥', supports: ['범위 집중', '혈액수정', '포악함 II'] },
          { role: '이탈·격분', sourceType: 'skill_gem', activeGem: '철수', supports: ['힘줄 절단'] },
          { role: 'Lv.14~ 연타 출혈 (5등급)', sourceType: 'skill_gem', activeGem: '신속한 공격', supports: ['빠른 공격 I', '포악함 I'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '출혈 폭발 맵핑 유지' },
        ],
        rotation: '갈퀴질 출혈 → 신속한 공격으로 콤보 축적 → 피의 사냥으로 출혈 일괄 폭발!',
        gearAdvice: '리추얼리스트 3번째 반지 슬롯 해금 시 물리 피해 추가+저항 반지를 추가 장착하세요.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [피의 전령] + [바람의 무희]를 켜고, 3등급 보조 젬 [깊은 상처 I]·[근접 전투 I]·[꿰뚫는 칼날 II]로 출혈 딜을 배가합니다.',
        skillLinks: [
          { role: '주력 갈퀴질', sourceType: 'skill_gem', activeGem: '갈퀴질', supports: ['깊은 상처 I', '포악함 II', '근접 전투 I'] },
          { role: '보스 피의 사냥', sourceType: 'skill_gem', activeGem: '피의 사냥', supports: ['범위 집중', '근접 전투 I', '혈액수정'] },
          { role: '연타 출혈 보조', sourceType: 'skill_gem', activeGem: '신속한 공격', supports: ['빠른 공격 I', '꿰뚫는 칼날 II', '상처 벌리기'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '맵핑 혈액 폭발' },
          { gem: '바람의 무희', cost: 30, note: '회피/반격 생존' },
        ],
        rotation: '갈퀴질(깊은 출혈) → 피의 사냥 폭딜 → 피의 전령 연쇄',
        gearAdvice: '원소 저항과 물리 피해 추가가 붙은 반지 3개를 세팅하세요.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) [솔라리스의 창] 해금 및 4보조 소켓·4등급 보조 젬([빠른 공격 II], [묵직한 휘두르기], [모래와 죽음]) 완성!',
        skillLinks: [
          { role: '4보조 갈퀴질', sourceType: 'skill_gem', activeGem: '갈퀴질', supports: ['깊은 상처 I', '묵직한 휘두르기', '포악함 II', '근접 전투 I'] },
          { role: '4보조 피의 사냥', sourceType: 'skill_gem', activeGem: '피의 사냥', supports: ['범위 집중', '묵직한 휘두르기', '근접 전투 I', '빠른 공격 II'] },
          { role: '보스 창 투척 (13등급)', sourceType: 'skill_gem', activeGem: '솔라리스의 창', supports: ['범위 집중', '원소 병기 II', '빠른 공격 II'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '클리어 폭발' },
          { gem: '바람의 무희', cost: 30, note: '회피 버프' },
          { gem: '압도적인 존재감', cost: 30, note: '출혈/기절 한계치 감소' },
        ],
        rotation: '갈퀴질로 출혈 유발 → 피의 사냥 & 솔라리스의 창으로 보스 처형',
        gearAdvice: '원소 저항 75% 캡 + 장신구 3개에 물리 피해 추가 풀세팅.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 리추얼리스트 4차 전직 완성. 5등급 보조 젬 [물리 숙련]·[깊은 상처 II]·[상처 벌리기 II]·[중량]으로 출혈 보스전 최강에 등극합니다.',
        skillLinks: [
          { role: '5보조 종결 갈퀴질', sourceType: 'skill_gem', activeGem: '갈퀴질', supports: ['깊은 상처 II', '상처 벌리기 II', '물리 숙련', '묵직한 휘두르기', '근접 전투 II'] },
          { role: '5보조 종결 피의 사냥', sourceType: 'skill_gem', activeGem: '피의 사냥', supports: ['범위 집중', '물리 숙련', '근접 전투 II', '중량', '빠른 공격 II'] },
          { role: '솔라리스 창', sourceType: 'skill_gem', activeGem: '솔라리스의 창', supports: ['범위 집중', '화염 숙련', '원소 병기 II'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '혈액 폭발' },
          { gem: '바람의 무희', cost: 30, note: '회피 코어' },
          { gem: '압도적인 존재감', cost: 30, note: '상태이상/기절 시너지' },
        ],
        rotation: '갈퀴질 도약 사냥(피의 전령 폭발) → 보스전 갈퀴질+피의 사냥 콤보 순삭',
        gearAdvice: '[꼬인혀]/[사이타의 창] 또는 고물리 창 + 장신구 3슬롯(물리 플랫 3줄) + [인제뉴이티] 허리띠 종결.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (창)', baseType: '바다유리 창 / 날개 창', priorityMods: ['물리 피해 #% 증가', '물리 피해 추가', '근접/투사체 스킬 레벨 +3~5', '치명타/공격 속도'], runeOrCore: '물리 % 룬', uniqueOptions: ["Saitha's Spear", 'Tangletongue'] },
      { slot: '보조무기 (버클러)', baseType: '버클러 방패', priorityMods: ['막기 확률', '회피', '생명력 최대치', '원소 저항'], runeOrCore: '저항 룬', uniqueOptions: ['Oaksworn', 'Svalinn'] },
      { slot: '투구', baseType: '회피/방어 복합 투구', priorityMods: ['생명력 최대치', '회피', '원소 저항', '힘/민첩'], runeOrCore: '저항 룬', uniqueOptions: ["Starkonja's Head"] },
      { slot: '갑옷', baseType: '회피/ES 복합 갑옷', priorityMods: ['고수치 회피', '생명력 최대치', '정신력 (+30~50)', '원소 저항'], runeOrCore: '방어/저항 룬', uniqueOptions: ['Belly of the Beast', 'Morior Invictus'] },
      { slot: '장갑', baseType: 'STR/DEX 장갑', priorityMods: ['공격 시 물리 피해 추가', '공격 속도', '근접 스킬 레벨', '생명력 최대치'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Deathblow'] },
      { slot: '장화', baseType: '회피 장화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Wake of Destruction'] },
      { slot: '목걸이', baseType: '태양 / 비취 목걸이', priorityMods: ['근접 스킬 레벨 +2~3', '정신력', '생명력 최대치', '물리/출혈 피해'], runeOrCore: '성유 부여: 육중한 타격 / 상처 벌리기', uniqueOptions: ['The Anvil', 'Astramentis'] },
      { slot: '반지 (3슬롯)', baseType: '철 / 분광 반지 (전직 3번째 반지 포함)', priorityMods: ['공격 시 물리 피해 추가', '생명력 최대치', '생명력 흡수', '원소/카오스 저항'], runeOrCore: '—', uniqueOptions: ["Ming's Heart", "Thief's Torment"] },
      { slot: '허리띠', baseType: '무거운 / 세공 허리띠', priorityMods: ['생명력 최대치', '원소 저항', '플라스크 회복', '호신부 슬롯'], runeOrCore: '출혈/기절 방지 호신부', uniqueOptions: ['Ingenuity', 'Ryslatha\'s Coil'] },
      { slot: '플라스크 & 호신부', baseType: '궁극의 생명력 플라스크 + 마나 플라스크', priorityMods: ['즉시 회복 / 충전 증가'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },

  // =========================================================================
  // 7C. HUNTRESS — SPIRIT WALKER (GLACIAL LANCE & TAME BEAST)
  // =========================================================================
  {
    id: 'huntress-spiritwalker-frost',
    classId: 'Huntress',
    classNameKo: '헌트리스',
    classNameEn: 'Huntress',
    weaponTabKo: '창',
    attr: 'DEX',
    isNew10: false,
    classIndex: 8,
    startNodeId: '50459',
    ascendancyId: 'Huntress2',
    ascStartId: '63493',
    ascendancyNameKo: '스피릿 워커',
    ascendancyNameEn: 'Spirit Walker',
    altAscendancyNote: '순수 번개 창 치명타는 [아마존], 출혈 청산·반지 3슬롯은 [리추얼리스트]를 추천합니다.',
    archetypeBadgeKo: '냉기 창 · 야수 동반자',
    tier: 'A+',
    playstyleTags: ['빙하 창 관통 폭발', '길들인 야수 동반자', '서리의 송곳니 격분', '곰 혼백'],
    priorityNotables: ['Nourishing Ally', 'Unspoken Bond'],
    ratings: { clear: 9, boss: 8, survival: 9, starterFriendly: 8 },
    buildTitleKo: '빙하 창 & 서리의 송곳니·야수 동반자 스피릿 워커',
    buildTitleEn: 'Glacial Lance & Tame Beast Spirit Walker',
    attributePlan: {
      weights: { DEX: 75, INT: 20, STR: 5 },
      guideKo: '창·회피 및 동반자 요구치를 위해 민첩(75%) 우선, 냉기·소환수/동반자 보조 젬용 지능(20%) 배분',
    },
    summaryKo:
      '스피릿 워커 전직의 자연 신성 시너지와 [짐승 길들이기]로 야수 동반자를 대동하고, [서리의 송곳니]와 [빙하 창]으로 전장을 얼음 창으로 꿰뚫는 냉기 하이브리드 헌트리스 빌드입니다.',
    synergyPillars: [
      {
        title: '1. 길들인 야수와 야생 보호자',
        detail: '2차 전직의 곰 혼백은 반려수 제한에서 제외됩니다. 은빛날개와 곰을 함께 쓰는 데 신뢰의 연대감은 필요하지 않습니다.',
      },
      {
        title: '2. 서리의 송곳니 × 빙하 창 관통·분열 콤보',
        detail: '[서리의 송곳니]로 근접 동결과 격분/냉각을 쌓고, 투척 창 [빙하 창]으로 화면 끝까지 관통하는 얼음 파동을 날립니다.',
      },
      {
        title: '3. 반려수 생명력과 저항',
        detail: '자양분을 주는 동료로 최대 생명력을 높이고 말 없는 유대로 원소·카오스 저항을 보완합니다.',
      },
      {
        title: '4. 얼음의 전령 + 전투 격분 자동 순환',
        detail: '동결된 적을 터뜨려 [얼음의 전령] 폭발을 일으키고 [전투 격분]으로 얻은 격분 충전을 [빙하 창]·[원소 작렬]에 소모합니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'cold damage', weight: 15 },
        { term: 'spear', weight: 15 },
        { term: 'companion', weight: 14 },
        { term: 'freeze', weight: 11 },
        { term: 'projectile', weight: 11 },
        { term: 'attack speed', weight: 10 },
        { term: 'evasion', weight: 9 },
        { term: 'elemental damage', weight: 10 },
      ],
      avoidKeywords: ['bow', 'crossbow', 'mace', 'slam', 'spell damage', 'totem', 'chaos damage'],
      keystoneTargets: [],
    },
    // 자연의 질서 → 야생 보호자 → 모리건의 균형 → 우상 숭배
    ascendancyPreferredNodes: ['45228', '39887', '37769', '62743', '21519', '765', '5733', '56489'],
    ascendancyKeywords: ['반려수', '야수'],
    basicSkillGuides: [
      {
        skillNameKo: '창 찌르기',
        grantSourceKo: '창 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요',
        reasonKo: 'Lv.1부터 [돌개바람]·[소용돌이 베기], Lv.6부터 [서리의 송곳니]를 쓰므로 기본 평타는 비워두세요.',
        optionalSupports: ['빠른 공격 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [돌개바람]·[소용돌이 베기]로 사냥 → Lv.6(3등급): 핵심 냉기 창 [서리의 송곳니] 해금 → Lv.10(+30 정신력): [얼음의 전령] → Lv.14(5등급): [창의 지대] 각인!',
        skillLinks: [
          { role: 'Lv.1~ 회오리 창 (1등급)', sourceType: 'skill_gem', activeGem: '돌개바람', supports: ['범위 확대 I', '빠른 공격 I'] },
          { role: 'Lv.6~ 근접 냉기 창 (3등급)', sourceType: 'skill_gem', activeGem: '서리의 송곳니', supports: ['냉기 조율', '얼음 쐐기 I'] },
          { role: 'Lv.14~ 창 함정 지대 (5등급)', sourceType: 'skill_gem', activeGem: '창의 지대', supports: ['지속시간 연장 I', '범위 확대 I'] },
          { role: '근접 공격', sourceType: 'skill_gem', activeGem: '소용돌이 베기', supports: [] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 동결 폭발' },
        ],
        rotation: '소용돌이 베기 + 돌개바람 → Lv.6+ 서리의 송곳니 찌르기로 동결 폭파',
        gearAdvice: '냉기/물리 피해와 공격 속도가 붙은 창과 버클러를 착용하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직은 [반려수 생명력 및 범위] → [자연의 질서] 순서입니다. Lv.22에 7등급 [빙하 창]과 [짐승 길들이기]를 각인하세요. 은빛날개가 있으면 유지하세요. 고유 야수 대안은 2막 바스티리 외곽의 토성파괴자입니다. 정신력이 부족하면 얼음의 전령을 끄세요.',
        skillLinks: [
          { role: '주력 빙하 창 (7등급)', sourceType: 'skill_gem', activeGem: '빙하 창', supports: ['냉기 조율', '동결', '원소 병기 II'] },
          { role: '근접 동결 창', sourceType: 'skill_gem', activeGem: '서리의 송곳니', supports: ['빠른 공격 I', '얼음 쐐기 I', '원소 병기 II'] },
          { role: '포획용 · 전투 전 준비', sourceType: 'skill_gem', activeGem: '짐승 길들이기', supports: [],
            levelUpPolicy: 'optional_upgrade', levelUpBadgeKo: '포획 후 반려수 젬 관리',
            levelUpNote: '포획 후 바뀐 반려수 젬의 레벨과 요구 능력치를 확인하세요. 원소의 군단은 포획한 반려수에 연결합니다.' },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '맵핑 동결 폭발 (정신력 30뿐일 때는 짐승 길들이기와 동시 유지 불가 — 장비 정신력 확보 전에는 택1)' },
        ],
        rotation: '야수 동반자 상시 동행 → 서리의 송곳니(동결/격분) → 빙하 창 원거리 관통',
        gearAdvice: '희귀 야수(신속/오라/무적 등 좋은 속성)를 길들여 동반자 효율을 높이세요.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '2차 전직에서 야생 보호자를 선택하고 길들인 야수와 곰을 먼저 활성화하세요. 남는 정신력으로 얼음의 전령과 전투 격분을 켜세요. Lv.41(11등급)에 원소 작렬과 3등급 보조 살을 에는 서리 I을 연결하세요.',
        skillLinks: [
          { role: '주력 빙하 창', sourceType: 'skill_gem', activeGem: '빙하 창', supports: ['냉기 조율', '동결', '원소 병기 II'] },
          { role: '근접 냉기 창', sourceType: 'skill_gem', activeGem: '서리의 송곳니', supports: ['빠른 공격 I', '근접 전투 I', '얼음 쐐기 II'] },
          { role: '원소 폭발 (11등급)', sourceType: 'skill_gem', activeGem: '원소 작렬', supports: ['원소 병기 II', '범위 확대 II'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '동결 연쇄' },
          { gem: '전투 격분', cost: 30, note: '격분 충전 자동 공급' },
        ],
        rotation: '전투 격분 유지 → 빙하 창 투척 → 원소 작렬로 얼음 폭발 마무리',
        gearAdvice: '창 공격 속도 + 냉기 피해 + 정확도/회피 옵션 챙기기.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) [바람 독사의 광분] 해금 및 4보조 소켓·4등급 보조 젬([냉기 노출], [빠른 공격 II], [원소 병기 II]) 완성!',
        skillLinks: [
          { role: '4보조 빙하 창', sourceType: 'skill_gem', activeGem: '빙하 창', supports: ['빠른 공격 II', '영체 사격 공세', '냉기 노출', '원소 병기 II'] },
          { role: '4보조 서리의 송곳니', sourceType: 'skill_gem', activeGem: '서리의 송곳니', supports: ['빠른 공격 II', '근접 전투 I', '얼음 쐐기 II', '원소 병기 II'] },
          { role: '맹수 돌풍 (13등급)', sourceType: 'skill_gem', activeGem: '바람 독사의 광분', supports: ['범위 확대 II', '빠른 공격 II', '원소 집중'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '동결 폭발' },
          { gem: '전투 격분', cost: 30, note: '격분 공급' },
          { gem: '바람의 무희', cost: 30, note: '회피 버프' },
        ],
        rotation: '야수 동반자 탱킹 → 빙하 창 + 바람 독사의 광분으로 광역 제압',
        gearAdvice: '본체 원소 저항을 맞춘 뒤 길들인 야수와 곰 혼백을 먼저 활성화하고 남는 정신력으로 전령을 켜세요.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 스피릿 워커 4차 전직 완성. 5등급 보조 젬 [냉기 숙련]·[살을 에는 서리 II]로 동반자와 함께 아틀라스를 정복합니다.',
        skillLinks: [
          { role: '5보조 종결 빙하 창', sourceType: 'skill_gem', activeGem: '빙하 창', supports: ['빠른 공격 II', '영체 사격 공세', '냉기 숙련', '냉기 노출', '원소 병기 II'] },
          { role: '5보조 서리의 송곳니', sourceType: 'skill_gem', activeGem: '서리의 송곳니', supports: ['빠른 공격 II', '근접 전투 II', '얼음 쐐기 II', '냉기 숙련', '중량'] },
          { role: '바람 독사 광분', sourceType: 'skill_gem', activeGem: '바람 독사의 광분', supports: ['범위 확대 II', '빠른 공격 II', '중량'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '클리어 폭발' },
          { gem: '전투 격분', cost: 30, note: '격분 공급' },
          { gem: '바람의 무희', cost: 30, note: '생존 코어' },
        ],
        rotation: '동반자 어그로/오라 버프 받으며 빙하 창 관통 투척 + 근접 보스 서리의 송곳니',
        gearAdvice: '고냉기/물리 창 + 정신력 갑옷/목걸이(야수 동반자 2마리 + 3오라 동시 유지용).',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (창)', baseType: '바다유리 창 / 날개 창', priorityMods: ['물리/냉기 피해 추가', '물리/원소 피해 #% 증가', '공격 속도', '투사체/근접 스킬 레벨 +3~5'], runeOrCore: '냉기 / 물리 % 룬', uniqueOptions: ['Riptide', 'Tangletongue'] },
      { slot: '보조무기 (버클러)', baseType: '버클러 방패', priorityMods: ['막기 확률', '회피', '생명력 최대치', '원소 저항'], runeOrCore: '저항 룬', uniqueOptions: ['Kaltenhalt', 'Oaksworn'] },
      { slot: '투구', baseType: '회피/ES 투구', priorityMods: ['생명력 최대치', '회피/ES', '원소 저항', '민첩'], runeOrCore: '저항 룬', uniqueOptions: ["Starkonja's Head"] },
      { slot: '갑옷', baseType: '회피/ES 복합 갑옷', priorityMods: ['정신력 (+40~50)', '회피 & ES', '생명력 최대치', '원소 저항'], runeOrCore: '방어/저항 룬', uniqueOptions: ["Hyrri's Ire", 'Morior Invictus'] },
      { slot: '장갑', baseType: '회피 장갑', priorityMods: ['공격 시 냉기/물리 피해', '공격 속도', '생명력 최대치', '저항'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Grip of Winter'] },
      { slot: '장화', baseType: '회피 장화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Wake of Destruction'] },
      { slot: '목걸이', baseType: '비취 / 태양 목걸이', priorityMods: ['투사체/근접 스킬 레벨 +2~3', '정신력 (+30~50)', '생명력 최대치', '냉기 피해'], runeOrCore: '성유 부여: 서리의 숨결 / 야수의 결속', uniqueOptions: ['The Pandemonius', 'Astramentis'] },
      { slot: '반지', baseType: '사파이어 / 분광 반지', priorityMods: ['공격 시 냉기 피해 추가', '냉기 피해 #%', '생명력 최대치', '원소 저항'], runeOrCore: '—', uniqueOptions: ['Call of the Brotherhood', "Thief's Torment"] },
      { slot: '허리띠', baseType: '세공 / 다용도 허리띠', priorityMods: ['생명력 최대치', '원소 저항', '플라스크 회복', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Ingenuity'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크', priorityMods: ['즉시 회복 / 충전 증가'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },

  // =========================================================================
  // 8B. DRUID — ORACLE (PURE NATURE / ELEMENTAL SPELL)
  // =========================================================================
  {
    id: 'druid-oracle-nature',
    classId: 'Druid',
    classNameKo: '드루이드',
    classNameEn: 'Druid',
    weaponTabKo: '원시',
    attr: 'STR/INT',
    isNew10: false,
    classIndex: 11,
    startNodeId: '61525',
    ascendancyId: 'Druid1',
    ascStartId: '42761',
    ascendancyNameKo: '오라클',
    ascendancyNameEn: 'Oracle',
    altAscendancyNote: '인간 장판 + 곰 변신 하이브리드는 [샤먼], 고속 근접 냉기는 [늑대 변신 샤먼]을 선택하세요.',
    archetypeBadgeKo: '순수 자연 주문 · 예지 치명타',
    tier: 'S',
    playstyleTags: ['얽어매기 + 뇌우 연쇄', '회오리 다중 장판', '오라클 숨겨진 패시브', '예지 확정 치명타'],
    ratings: { clear: 10, boss: 9, survival: 9, starterFriendly: 9 },
    buildTitleKo: '얽어매기·뇌우 & 회오리 자연 주문 오라클',
    buildTitleEn: 'Entangle, Thunderstorm & Tornado Oracle',
    attributePlan: {
      weights: { INT: 75, STR: 20, DEX: 5 },
      guideKo: '원시 주문·지팡이 및 마나/ES 방어를 위해 지능(75%) 우선, 방어도·체력 및 보조 젬용 힘(20%) 배분',
    },
    summaryKo:
      '변신 없이 순수 인간 폼으로 자연의 비와 폭풍을 부르는 드루이드 캐스터 빌드! [뇌우]로 비를 내려 땅에 꽂힌 [얽어매기] 가시와 [몸부림치는 덩굴]을 성장시키고, [회오리]와 [걸어다니는 대재난]으로 전장을 초토화합니다.',
    synergyPillars: [
      {
        title: '1. 뇌우(비) × 얽어매기·몸부림치는 덩굴 급성장 시너지',
        detail: '[뇌우]를 깔아 비를 뿌리면 범위 내 식물 스킬([얽어매기]·[몸부림치는 덩굴])이 과성장하며 피해와 속박 효과가 폭발적으로 증가합니다.',
      },
      {
        title: '2. 오라클 보이지 않는 길(숨겨진 패시브) & 예지 치명타',
        detail: '오라클 전직으로 일반 직업은 찍을 수 없는 특수 패시브 노드를 개방하고, 쿨타임·치명타 예지 버프를 얻습니다.',
      },
      {
        title: '3. 회오리 + 화산 다중 지속 장판 중첩',
        detail: '[화산]·[뇌우]·[회오리]를 동시에 깔아두면 캐릭터가 무빙하는 동안에도 초당 수십 회의 원소/물리 타격이 들어갑니다.',
      },
      {
        title: '4. 가시밭 + 껍질피부 + 물질보다 정신 3중 방어',
        detail: '원거리에서 장판으로 적을 묶어두면서 [껍질피부]와 마나/ES 방어 레이어로 안전한 캐스터 플레이를 보장합니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'spell damage', weight: 15 },
        { term: 'physical damage', weight: 11 },
        { term: 'lightning damage', weight: 11 },
        { term: 'elemental damage', weight: 11 },
        { term: 'area of effect', weight: 12 },
        { term: 'skill effect duration', weight: 11 },
        { term: 'cast speed', weight: 11 },
        { term: 'critical', weight: 10 },
        { term: 'energy shield', weight: 10 },
      ],
      avoidKeywords: ['bow', 'crossbow', 'minion', 'trap', 'dagger', 'spear', 'mace'],
      keystoneTargets: ['Mind Over Matter'],
    },
    ascendancyKeywords: ['oracle', 'unseen', 'converging', 'harmony', 'entwined', 'foreseen'],
    basicSkillGuides: [
      {
        skillNameKo: '지팡이·마법봉 기본 스킬',
        grantSourceKo: '지팡이/마법봉 장착 시 기본 부여',
        policy: 'do_not_slot',
        badgeKo: '보조 젬 불필요',
        reasonKo: 'Lv.1부터 [얽어매기]와 [화산]으로 장판을 깔아 사냥하므로 무기 기본 스킬에는 보조 젬을 넣지 마세요.',
        optionalSupports: [],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [얽어매기]와 [화산]으로 시작하세요. → Lv.6(3등급): [날개 돌풍] 추가 → Lv.10(+30 정신력): [가시밭] → Lv.14(5등급): 식물 성장 핵심 [뇌우] 각인!',
        skillLinks: [
          { role: 'Lv.1~ 자연 가시 장판 (1등급)', sourceType: 'skill_gem', activeGem: '얽어매기', supports: ['격변', '범위 확대 I'] },
          { role: 'Lv.1~ 용암 장판 (1등급)', sourceType: 'skill_gem', activeGem: '화산', supports: ['지속시간 연장 I', '화염 조율'] },
          { role: 'Lv.6~ 돌풍 넉백 (3등급)', sourceType: 'skill_gem', activeGem: '날개 돌풍', supports: ['빠른 공격 I', '범위 확대 I'] },
          { role: 'Lv.14~ 비·감전 장판 (5등급)', sourceType: 'skill_gem', activeGem: '뇌우', supports: ['지속시간 연장 I', '번개 조율'] },
        ],
        spiritSetup: [
          { gem: '가시밭', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 장판 방어/반격' },
        ],
        rotation: '얽어매기 + 화산 설치 → Lv.14+ 뇌우 시전으로 식물 급성장 & 감전',
        gearAdvice: '+원소/물리 주문 스킬 레벨 지팡이나 마법봉+집중구를 착용하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(오라클)으로 숨겨진 노드를 열고, 2등급 보조 젬 [지속시간 연장 I]·[감전 전도 I]·[포악함 II]로 장판 중첩 속도를 높입니다.',
        skillLinks: [
          { role: '주력 얽어매기', sourceType: 'skill_gem', activeGem: '얽어매기', supports: ['격변', '지속시간 연장 I', '포악함 II'] },
          { role: '비 구름 뇌우', sourceType: 'skill_gem', activeGem: '뇌우', supports: ['지속시간 연장 I', '범위 확대 I', '감전 전도 I'] },
          { role: '화산 장판', sourceType: 'skill_gem', activeGem: '화산', supports: ['지속시간 연장 I', '화염 조율', '범위 집중'] },
        ],
        spiritSetup: [
          { gem: '가시밭', cost: 30, note: '생존/반격 유지' },
        ],
        rotation: '뇌우(비) → 얽어매기(급성장) → 화산 2회 깔고 회피 무빙',
        gearAdvice: '시전 속도와 주문 피해가 붙은 마법봉/집중구 교체.',
      },
      {
        bracketId: 'act3_4',
        questFocus: 'Lv.31(9등급) [몸부림치는 덩굴]과 Lv.41(11등급) 핵심 궁극기 [회오리]가 합류합니다! 3막 정신력 60 확보로 [가시밭] + [껍질피부]를 동시 가동하세요.',
        skillLinks: [
          { role: '이동 폭풍 회오리 (11등급)', sourceType: 'skill_gem', activeGem: '회오리', supports: ['지속시간 연장 II', '범위 확대 II', '고통 격화 II'] },
          { role: '단일 덩굴 (9등급)', sourceType: 'skill_gem', activeGem: '몸부림치는 덩굴', supports: ['지속시간 연장 II', '포악함 II', '빠른 시전 I'] },
          { role: '뇌우 & 얽어매기', sourceType: 'skill_gem', activeGem: '뇌우', supports: ['지속시간 연장 II', '번개 조율', '범위 확대 II'] },
          { role: '주력 얽어매기', sourceType: 'skill_gem', activeGem: '얽어매기', supports: ['격변', '지속시간 연장 I', '포악함 II'] },
        ],
        spiritSetup: [
          { gem: '가시밭', cost: 30, note: '근접 접근 차단' },
          { gem: '껍질피부', cost: 30, note: '방어도/회피 생존 버프' },
        ],
        rotation: '뇌우 → 얽어매기 + 몸부림치는 덩굴 → 회오리 소환 후 원소 흡수 딜링',
        gearAdvice: '지속시간 증가와 시전 속도가 붙은 장신구를 챙기세요.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) [걸어다니는 대재난] + Lv.58(14등급) [원소 상태 이상 시 시전] 해금! 4보조 소켓·4등급 보조 젬([고통 격화 II], [빠른 시전 II]) 적용.',
        skillLinks: [
          { role: '4보조 회오리', sourceType: 'skill_gem', activeGem: '회오리', supports: ['지속시간 연장 II', '범위 확대 II', '빠른 시전 II', '고통 격화 II'] },
          { role: '4보조 얽어매기', sourceType: 'skill_gem', activeGem: '얽어매기', supports: ['격변', '지속시간 연장 II', '빠른 시전 II', '포악함 II'] },
          { role: '재앙 유성 (13등급)', sourceType: 'skill_gem', activeGem: '걸어다니는 대재난', supports: ['지속시간 연장 II', '범위 집중', '원소 집중'] },
          { role: '뇌우 & 얽어매기', sourceType: 'skill_gem', activeGem: '뇌우', supports: ['지속시간 연장 II', '번개 조율', '범위 확대 II'] },
        ],
        spiritSetup: [
          { gem: '원소 상태 이상 시 시전', cost: 60, note: 'Lv.58 해금 · 감전/점화 시 [몸부림치는 덩굴]·[얽어매기] 자동 시전' },
          { gem: '껍질피부', cost: 30, note: '방어 버프' },
        ],
        rotation: '뇌우 + 회오리 + 얽어매기 설치 → 걸어다니는 대재난 발동 후 무빙',
        gearAdvice: '원소 저항 75% 캡 + ES 3,000+ 확보.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 오라클 4차 전직 완성. 5등급 보조 젬 [물리 숙련]·[번개 숙련]·[순수한 잔인성]으로 화면을 자연 재해로 뒤덮습니다.',
        skillLinks: [
          { role: '5보조 종결 회오리', sourceType: 'skill_gem', activeGem: '회오리', supports: ['지속시간 연장 II', '범위 확대 II', '빠른 시전 II', '고통 격화 II', '신중한 시전'] },
          { role: '5보조 종결 얽어매기', sourceType: 'skill_gem', activeGem: '얽어매기', supports: ['격변', '지속시간 연장 II', '빠른 시전 II', '물리 숙련', '순수한 잔인성'] },
          { role: '뇌우 트리거', sourceType: 'skill_gem', activeGem: '뇌우', supports: ['지속시간 연장 II', '번개 숙련', '범위 확대 II'] },
        ],
        spiritSetup: [
          { gem: '원소 상태 이상 시 시전', cost: 60, note: '자동 자연 주문 트리거' },
          { gem: '껍질피부', cost: 30, note: '생존 코어' },
          { gem: '가시밭', cost: 30, note: '추가 정신력 확보 시 유지' },
        ],
        rotation: '뇌우 + 회오리 + 얽어매기 원버튼 순환으로 아틀라스 고속 클리어',
        gearAdvice: '+5 모든 주문 지팡이(또는 마법봉+집중구) + 오라클 숨겨진 패시브 시너지 세팅.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (지팡이/마법봉)', baseType: '원시 지팡이 / 조율된 마법봉', priorityMods: ['모든/물리/번개 주문 스킬 레벨 +4~5', '주문 피해 #%', '시전 속도', '마나 최대치'], runeOrCore: '주문 피해 / 시전 속도 룬', uniqueOptions: ['Earthbound', 'Sanguine Diviner'] },
      { slot: '보조무기 (집중구)', baseType: '에너지 보호막 집중구', priorityMods: ['모든 주문 스킬 레벨 +2', '에너지 보호막 최대치', '시전 속도', '주문 치명타'], runeOrCore: 'ES % 룬', uniqueOptions: ['Rathpith Globe', 'The Eternal Spark'] },
      { slot: '투구', baseType: '방어도/ES 복합 투구', priorityMods: ['에너지 보호막 최대치', '생명력 최대치', '원소 저항', '지능'], runeOrCore: '저항 룬', uniqueOptions: ['Crown of Eyes'] },
      { slot: '갑옷', baseType: '방어도/ES 복합 갑옷', priorityMods: ['높은 ES/방어도', '정신력 (+40~50)', '생명력 최대치', '원소 저항'], runeOrCore: 'ES/방어 룬', uniqueOptions: ['Ghostwrithe', 'Morior Invictus'] },
      { slot: '장갑', baseType: 'ES / STR·INT 장갑', priorityMods: ['시전 속도', '에너지 보호막', '생명력 최대치', '원소 저항'], runeOrCore: '저항 룬', uniqueOptions: ["Doedre's Tenure"] },
      { slot: '장화', baseType: 'ES / STR·INT 장화', priorityMods: ['이동 속도 30%+', '에너지 보호막', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Luminous Pace'] },
      { slot: '목걸이', baseType: '태양 목걸이', priorityMods: ['주문 스킬 레벨 +2~3', '정신력', 'ES/생명력 최대치', '시전 속도'], runeOrCore: '성유 부여: 비전 강도 / 대지의 숨결', uniqueOptions: ['Beacon of Azis', 'Astramentis'] },
      { slot: '반지', baseType: '사파이어 / 자수정 반지', priorityMods: ['시전 속도', '주문/원소 피해', '마나 재생', '생명력/ES 최대치'], runeOrCore: '—', uniqueOptions: ['Dream Fragments', 'Seed of Cataclysm'] },
      { slot: '허리띠', baseType: '수정 / 세공 허리띠', priorityMods: ['ES/생명력 최대치', '원소 저항', '플라스크 회복', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Ingenuity'] },
      { slot: '플라스크 & 호신부', baseType: '마나 & 생명력 플라스크', priorityMods: ['즉시 회복 / 마나 지속 회복'], runeOrCore: '—', uniqueOptions: ['Melting Maelstrom'] },
    ],
  },

  // =========================================================================
  // 8C. DRUID — SHAMAN (WOLF FORM · COLD & PACK)
  // =========================================================================
  {
    id: 'druid-shaman-wolf',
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
    altAscendancyNote: '묵직한 곰 변신 강타는 [곰 샤먼], 순수 자연 주문은 [오라클] 빌드를 참고하세요.',
    archetypeBadgeKo: '늑대 변신 · 냉기 고속 근접',
    tier: 'A+',
    playstyleTags: ['늑대 변신 고속 연타', '달의 공격 동결', '늑대 무리 소환', '달의 축복 폭딜'],
    ratings: { clear: 9, boss: 9, survival: 8, starterFriendly: 8 },
    buildTitleKo: '달의 공격·십자 베기 & 늑대 무리 냉기 늑대 샤먼',
    buildTitleEn: 'Lunar Assault, Cross Slash & Wolf Pack Shaman',
    attributePlan: {
      weights: { STR: 45, INT: 45, DEX: 10 },
      guideKo: '늑대 변신 부적(탈리스만) 공격력과 방어·정신력을 위해 힘(45%)·지능(45%) 균형, 빠른 공격 보조 젬용 민첩(10%) 배분',
    },
    summaryKo:
      '묵직한 곰 대신 민첩하고 날카로운 늑대 인간으로 변신해, [달의 공격]으로 적을 즉각 얼리고 [포식]·[십자 베기]로 얼음 파편을 터뜨리며 [늑대 무리] 동료들과 함께 사냥하는 고속 냉기 야수 빌드입니다.',
    synergyPillars: [
      {
        title: '1. 달의 공격(광역 동결) × 얼음의 전령 연쇄 폭발',
        detail: '1레벨부터 열리는 [달의 공격]이 넓은 전방 호를 그리며 냉기 피해를 입혀, [얼음의 전령]과 결합하면 팩 전체가 산산조각납니다.',
      },
      {
        title: '2. 한기의 울부짖음 + 늑대 무리 소환 협공',
        detail: '[한기의 울부짖음]으로 아군·본체에 냉기 추가 피해를 부여하고, [늑대 무리] 늑대들과 함께 적을 물어뜯습니다.',
      },
      {
        title: '3. 십자 베기 + 달의 축복 보스 순간 폭딜',
        detail: '[십자 베기]의 빠른 X자 연속 베기와 Lv.52 [달의 축복] 달빛 낙하 버프로 보스를 순식간에 녹입니다.',
      },
      {
        title: '4. 야만적인 광분 + 샤먼 격노 유지 시너지',
        detail: '공격할수록 쌓이는 격노가 늑대의 공격 속도와 샤먼의 원소 피해를 동시에 증폭시켜 손맛이 뛰어납니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'shapeshift', weight: 16 },
        { term: 'cold damage', weight: 14 },
        { term: 'attack speed', weight: 13 },
        { term: 'freeze', weight: 11 },
        { term: 'rage', weight: 12 },
        { term: 'elemental damage', weight: 10 },
        { term: 'critical', weight: 10 },
        { term: 'armour', weight: 8 },
        { term: 'energy shield', weight: 8 },
      ],
      avoidKeywords: ['bow', 'crossbow', 'trap', 'dagger', 'spear', 'wand', 'chaos damage'],
      keystoneTargets: [],
    },
    ascendancyKeywords: ['rage', 'shapeshift', 'apocalypse', 'elemental', 'wellspring', 'wisdom'],
    basicSkillGuides: [
      {
        skillNameKo: '사나운 발톱',
        grantSourceKo: '변신 부적 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요',
        reasonKo: '늑대 빌드는 Lv.1부터 [달의 공격]을 주력 연타기로 사용하므로 기본 평타에는 보조 젬을 쓰지 마세요.',
        optionalSupports: ['빠른 공격 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [달의 공격]으로 바로 늑대 냉기 사냥을 시작하세요! → Lv.6(3등급): [몰려오는 마그마] 보조 → Lv.10(+30 정신력): [얼음의 전령] → Lv.14(5등급): [한기의 울부짖음]·[포식] 각인!',
        skillLinks: [
          { role: 'Lv.1~ 늑대 주력 연타 (1등급)', sourceType: 'skill_gem', activeGem: '달의 공격', supports: ['빠른 공격 I', '냉기 조율'] },
          { role: 'Lv.14~ 냉기 버프 포효 (5등급)', sourceType: 'skill_gem', activeGem: '한기의 울부짖음', supports: ['지속시간 연장 I', '범위 확대 I'] },
          { role: 'Lv.14~ 마무리 도약 (5등급)', sourceType: 'skill_gem', activeGem: '포식', supports: ['빠른 공격 I', '포악함 I'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 동결 폭발 맵핑' },
        ],
        rotation: '한기의 울부짖음(냉기 강화) → 달의 공격 연타 → 포식 마무리',
        gearAdvice: '공격 속도와 물리/냉기 피해가 붙은 부적(탈리스만)을 최우선 착용하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(샤먼)으로 격노 유지를 열고, Lv.22(7등급) 핵심 X자 베기 [십자 베기]와 2등급 보조 젬 [동결]·[원소 병기 II]를 연결합니다.',
        skillLinks: [
          { role: '주력 달의 공격', sourceType: 'skill_gem', activeGem: '달의 공격', supports: ['빠른 공격 I', '동결', '원소 병기 II'] },
          { role: '보스 X자 베기 (7등급)', sourceType: 'skill_gem', activeGem: '십자 베기', supports: ['빠른 공격 I', '기습 공격', '냉기 조율'] },
          { role: '냉기 포효', sourceType: 'skill_gem', activeGem: '한기의 울부짖음', supports: ['지속시간 연장 I', '격노하는 함성'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '맵핑 동결 폭발 유지' },
        ],
        rotation: '한기의 울부짖음 → 달의 공격(동결) → 십자 베기 폭발',
        gearAdvice: '장갑·반지 냉기/물리 피해 추가 + 공격 속도 확보.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [얼음의 전령] + [늑대 무리](Lv.26 소환!) 또는 [껍질피부]를 동시 가동하고, 3등급 보조 젬 [얼음 쐐기 II]·[근접 전투 I]를 연결합니다.',
        skillLinks: [
          { role: '주력 달의 공격', sourceType: 'skill_gem', activeGem: '달의 공격', supports: ['빠른 공격 I', '얼음 쐐기 II', '근접 전투 I'] },
          { role: '보스 십자 베기', sourceType: 'skill_gem', activeGem: '십자 베기', supports: ['근접 전투 I', '살을 에는 서리 I', '기습 공격'] },
          { role: '도약 처형', sourceType: 'skill_gem', activeGem: '포식', supports: ['넘치는 충전 I', '빠른 공격 I'] },
          { role: '냉기 포효', sourceType: 'skill_gem', activeGem: '한기의 울부짖음', supports: ['지속시간 연장 I', '격노하는 함성'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '동결 폭발' },
          { gem: '늑대 무리', cost: 30, note: '8등급 정신력 젬 · 냉기 강화된 늑대 동료 소환' },
        ],
        rotation: '늑대 무리 상시 동행 → 한기의 울부짖음(아군 포함 버프) → 달의 공격 & 십자 베기',
        gearAdvice: '회피+방어도 또는 방어도+ES 갑옷으로 근접 탱킹 보완.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) 핵심 궁극 변신 버프 [달의 축복] 해금! 4보조 소켓·4등급 보조 젬([빠른 공격 II], [냉기 노출], [격노벼림 I])으로 무장합니다.',
        skillLinks: [
          { role: '4보조 달의 공격', sourceType: 'skill_gem', activeGem: '달의 공격', supports: ['빠른 공격 II', '얼음 쐐기 II', '근접 전투 I', '냉기 노출'] },
          { role: '4보조 십자 베기', sourceType: 'skill_gem', activeGem: '십자 베기', supports: ['빠른 공격 II', '근접 전투 I', '격노벼림 I', '살을 에는 서리 I'] },
          { role: '달빛 궁극 버프 (13등급)', sourceType: 'skill_gem', activeGem: '달의 축복', supports: ['지속시간 연장 II', '범위 확대 II', '냉기 조율'] },
          { role: '냉기 포효', sourceType: 'skill_gem', activeGem: '한기의 울부짖음', supports: ['지속시간 연장 I', '격노하는 함성'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '맵핑 코어' },
          { gem: '늑대 무리', cost: 30, note: '늑대 동료 협공' },
          { gem: '껍질피부', cost: 30, note: '방어 버프' },
        ],
        rotation: '달의 축복 + 한기의 울부짖음 → 달의 공격 광속 타격 → 십자 베기 폭딜',
        gearAdvice: '원소 저항 75% 캡 + 치명타 확률과 공격 속도 집중.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 샤먼 4차 전직 완성. 5등급 보조 젬 [냉기 숙련]·[근접 전투 II]·[살을 에는 서리 II]로 폭풍 같은 늑대 인간 빌드를 완성합니다.',
        skillLinks: [
          { role: '5보조 종결 달의 공격', sourceType: 'skill_gem', activeGem: '달의 공격', supports: ['빠른 공격 II', '얼음 쐐기 II', '근접 전투 II', '냉기 노출', '냉기 숙련'] },
          { role: '5보조 종결 십자 베기', sourceType: 'skill_gem', activeGem: '십자 베기', supports: ['빠른 공격 II', '근접 전투 II', '격노벼림 II', '살을 에는 서리 II', '중량'] },
          { role: '달의 축복', sourceType: 'skill_gem', activeGem: '달의 축복', supports: ['지속시간 연장 II', '범위 확대 II', '냉기 숙련'] },
          { role: '냉기 포효', sourceType: 'skill_gem', activeGem: '한기의 울부짖음', supports: ['지속시간 연장 I', '격노하는 함성'] },
        ],
        spiritSetup: [
          { gem: '얼음의 전령', cost: 30, note: '동결 폭발' },
          { gem: '늑대 무리', cost: 30, note: '늑대 군단' },
          { gem: '껍질피부', cost: 30, note: '물리 방어' },
          { gem: '야만적인 광분', cost: 30, note: '추가 정신력 확보 시 공속/격노 극대화' },
        ],
        rotation: '달의 축복 + 한기의 울부짖음 유지 → 달의 공격 연사로 보스 동결 & 십자 베기 마무리',
        gearAdvice: '[히세그의 발톱] 또는 고공속·고냉기 부적 + [겨울의 손아귀] 장갑 추천.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (부적/탈리스만)', baseType: '달빛/원시 부적', priorityMods: ['물리/냉기 피해 추가', '공격 속도 #%', '근접 스킬 레벨 +3~5', '치명타 확률'], runeOrCore: '냉기 / 공속 룬', uniqueOptions: ["Hysseg's Claw", 'Fury of the King'] },
      { slot: '보조무기', baseType: '양손 부적 (해당 없음)', priorityMods: ['—'], runeOrCore: '—', uniqueOptions: [] },
      { slot: '투구', baseType: '방어도/ES 복합 투구', priorityMods: ['생명력 최대치', '방어도 & ES', '원소 저항', '치명타 확률'], runeOrCore: '저항 룬', uniqueOptions: ["Alpha's Howl"] },
      { slot: '갑옷', baseType: '방어도/ES 복합 갑옷', priorityMods: ['높은 방어도·ES', '정신력 (+30~50)', '생명력 최대치', '원소 저항'], runeOrCore: '방어/저항 룬', uniqueOptions: ['Morior Invictus', 'Belly of the Beast'] },
      { slot: '장갑', baseType: 'STR/INT 장갑', priorityMods: ['공격 시 냉기/물리 피해', '공격 속도', '치명타 피해', '생명력 최대치'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Grip of Winter'] },
      { slot: '장화', baseType: 'STR/INT 장화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Wake of Destruction'] },
      { slot: '목걸이', baseType: '호박 / 태양 목걸이', priorityMods: ['근접 스킬 레벨 +2~3', '정신력', '생명력 최대치', '치명타 피해'], runeOrCore: '성유 부여: 서리의 숨결 / 원시의 분노', uniqueOptions: ['The Pandemonius', 'Astramentis'] },
      { slot: '반지', baseType: '사파이어 / 철 반지', priorityMods: ['공격 시 냉기/물리 피해', '생명력/마나 흡수', '원소 저항'], runeOrCore: '—', uniqueOptions: ['Polcirkeln', "Thief's Torment"] },
      { slot: '허리띠', baseType: '무거운 / 세공 허리띠', priorityMods: ['생명력 최대치', '방어도', '원소 저항', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Ingenuity', 'Headhunter'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크', priorityMods: ['즉시 회복 / 충전 증가'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },

  // =========================================================================
  // 9B. SHADOW (1.0 NEW) — ASSASSIN (CRIT DAGGER & BLADE VORTEX)
  // =========================================================================
  {
    id: 'shadow-assassin-dagger',
    classId: 'Shadow',
    classNameKo: '쉐도우',
    classNameEn: 'Shadow',
    weaponTabKo: '단검 및 덫',
    attr: 'DEX/INT',
    isNew10: true,
    classIndex: 4,
    startNodeId: '44683',
    ascendancyId: 'Shadow1',
    ascStartId: '5162',
    ascendancyNameKo: '어쌔신',
    ascendancyNameEn: 'Assassin',
    altAscendancyNote: '원거리 덫 카이팅은 [인필트레이터], 단검 중독 전파는 [중독 어쌔신] 빌드를 선택하세요.',
    archetypeBadgeKo: '1.0 신규 · 단검 치명타 암살',
    tier: 'S',
    playstyleTags: ['1.0 신규 직업', '칼날 소용돌이 돌진', '100% 치명타 암살', '그림자 은신 폭딜'],
    ratings: { clear: 9, boss: 10, survival: 8, starterFriendly: 8 },
    buildTitleKo: '밤의 칼날 & 그림자 공격·칼날 소용돌이 치명타 어쌔신',
    buildTitleEn: 'Nightblade, Shadow Strike & Blade Vortex Assassin',
    attributePlan: {
      weights: { DEX: 55, INT: 40, STR: 5 },
      guideKo: '쌍단검·단검 치명타와 회피/ES 방어를 위해 민첩(55%)·지능(40%) 균형 배분, 힘(5%) 소량 보충',
    },
    summaryKo:
      '1.0 정식 신규 전직 [어쌔신]의 압도적 치명타 확률과 [죽음의 징표] 처형 시너지를 살린 정통 암살자 빌드! [칼날 소용돌이]를 몸 주위에 두르고 [그림자 공격]으로 적진 한가운데를 베고 지나가며 치명타를 폭발시킵니다.',
    synergyPillars: [
      {
        title: '1. 어쌔신 기본 치명타 보정 & 사신의 손길',
        detail: '전직 노드만 찍어도 단검과 물리 스킬의 치명타 확률이 80~100%에 육박해 매 타격이 치명타로 꽂힙니다.',
      },
      {
        title: '2. 밤의 칼날 × 그림자 공격 고속 암살 연계',
        detail: '[밤의 칼날]·[연막]으로 은신과 치명타 스택을 쌓고, [그림자 공격]·[이중성]으로 보스 배후에 폭딜을 꽂습니다.',
      },
      {
        title: '3. 칼날 소용돌이 + 칼날 선회 자동 광역 정리',
        detail: '캐릭터 주변을 회전하는 [칼날 소용돌이]를 유지하며 이동만 해도 주변 일반 몹이 갈려나갑니다.',
      },
      {
        title: '4. 삐죽삐죽한 칼날 + 혼의 춤 공수 밸런스',
        detail: '[삐죽삐죽한 칼날]로 회전 칼날과 공격 반사를 챙기고, [혼의 춤]·[바람의 무희]로 근접 암살 중 생존을 지킵니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'dagger', weight: 18 },
        { term: 'critical', weight: 16 },
        { term: 'physical damage', weight: 12 },
        { term: 'attack speed', weight: 11 },
        { term: 'evasion', weight: 10 },
        { term: 'energy shield', weight: 9 },
        { term: 'impale', weight: 9 },
        { term: 'movement speed', weight: 8 },
        { term: 'chaos damage', weight: 7 },
      ],
      avoidKeywords: ['totem', 'minion', 'slam', 'mace', 'bow', 'two handed', 'warcry'],
      keystoneTargets: [],
    },
    ascendancyKeywords: ['blade', 'shadow', 'reaper', 'crit', 'mark', 'first blood'],
    basicSkillGuides: [
      {
        skillNameKo: '단검 찌르기',
        grantSourceKo: '단검 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '1막 이후 보조 젬 불필요',
        reasonKo: 'Lv.1~5에만 잠깐 사용하고 Lv.6 [밤의 칼날]과 Lv.14 [그림자 공격] 해금 이후에는 보조 젬을 주력 스킬로 옮기세요.',
        optionalSupports: ['빠른 공격 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): 기본 [단검 찌르기] + [천상의 단도] + [연막]으로 시작하세요. → Lv.6(3등급): 주력 근접기 [밤의 칼날] 해금 → Lv.10(+30 정신력): [바람의 무희] → Lv.14(5등급): [그림자 공격] 각인!',
        skillLinks: [
          { role: '장비 기본 스킬 (각인 X)', sourceType: 'item_inherent', grantSourceKo: '단검 장착 시 기본 부여 (Lv.1~5 임시 보조)', activeGem: '단검 찌르기', supports: ['빠른 공격 I', '약점 찾기'] },
          { role: 'Lv.1~ 원거리 단검 (1등급)', sourceType: 'skill_gem', activeGem: '천상의 단도', supports: ['연쇄 I', '포악함 I'] },
          { role: 'Lv.6~ 주력 치명타 (3등급)', sourceType: 'skill_gem', activeGem: '밤의 칼날', supports: ['빠른 공격 I', '포악함 I'] },
          { role: 'Lv.14~ 그림자 기습 (5등급)', sourceType: 'skill_gem', activeGem: '그림자 공격', supports: ['꿰뚫는 칼날 I', '크레센도 I'] },
          { role: '은신 및 회피', sourceType: 'skill_gem', activeGem: '연막', supports: [] },
        ],
        spiritSetup: [
          { gem: '바람의 무희', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 회피 방어' },
        ],
        rotation: '연막(은신/회피) → 밤의 칼날 → 그림자 공격 급습',
        gearAdvice: '기본 치명타 확률과 물리 피해가 높은 단검(쌍단검 추천)을 우선 교체하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(어쌔신)으로 치명타 확률을 크게 올리고, Lv.22(7등급) [칼날 선회]와 Lv.31(9등급) [이중성]을 각인합니다.',
        skillLinks: [
          { role: '주력 밤의 칼날', sourceType: 'skill_gem', activeGem: '밤의 칼날', supports: ['빠른 공격 I', '포악함 II', '기세'] },
          { role: '회전 칼날 (7등급)', sourceType: 'skill_gem', activeGem: '칼날 선회', supports: ['빠른 공격 I', '원거리 사격 I', '포악함 II'] },
          { role: '쌍수 기습 (9등급)', sourceType: 'skill_gem', activeGem: '이중성', supports: ['빠른 공격 I', '폭발성 음영'] },
        ],
        spiritSetup: [
          { gem: '바람의 무희', cost: 30, note: '회피 버프 유지 (또는 삐죽삐죽한 칼날)' },
        ],
        rotation: '칼날 선회 유지 → 밤의 칼날 + 이중성 연속 치명타 타격',
        gearAdvice: '장갑·반지에서 치명타 피해 보너스와 물리 피해 추가를 챙기세요.',
      },
      {
        bracketId: 'act3_4',
        questFocus: 'Lv.41(11등급) 대망의 [칼날 소용돌이] 해금! 3막 정신력 60 확보로 [삐죽삐죽한 칼날] + [혼의 춤]을 켜고 3등급 보조 젬 [초치명타]·[근접 전투 I]를 연결합니다.',
        skillLinks: [
          { role: '광역 칼날 소용돌이 (11등급)', sourceType: 'skill_gem', activeGem: '칼날 소용돌이', supports: ['지속시간 연장 II', '범위 확대 II', '초치명타'] },
          { role: '보스 밤의 칼날', sourceType: 'skill_gem', activeGem: '밤의 칼날', supports: ['빠른 공격 I', '근접 전투 I', '포악함 II'] },
          { role: '그림자 기습', sourceType: 'skill_gem', activeGem: '그림자 공격', supports: ['초치명타', '근접 전투 I'] },
        ],
        spiritSetup: [
          { gem: '삐죽삐죽한 칼날', cost: 30, note: '4등급 정신력 젬 · 주변 자동 칼날 피해' },
          { gem: '혼의 춤', cost: 30, note: '회피 기반 ES 즉시 회복' },
        ],
        rotation: '칼날 소용돌이 스택 충전 → 그림자 공격 진입 → 밤의 칼날 보스 마무리',
        gearAdvice: '회피+ES 복합 갑옷과 치명타 피해 목걸이 착용.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) [일식]·Lv.58(14등급) [어둠의 망토] 해금! 4보조 소켓·4등급 보조 젬([내구도 II], [빠른 공격 II], [꿰뚫기]) 적용.',
        skillLinks: [
          { role: '4보조 칼날 소용돌이', sourceType: 'skill_gem', activeGem: '칼날 소용돌이', supports: ['빠른 공격 II', '범위 확대 II', '내구도 II', '지속시간 연장 II'] },
          { role: '4보조 밤의 칼날', sourceType: 'skill_gem', activeGem: '밤의 칼날', supports: ['빠른 공격 II', '근접 전투 I', '묵직한 휘두르기', '꿰뚫기'] },
          { role: '궁극 처형 (13등급)', sourceType: 'skill_gem', activeGem: '일식', supports: ['효율 II', '찬란한 학살', '보상 유예'] },
        ],
        spiritSetup: [
          { gem: '어둠의 망토', cost: 60, note: 'Lv.58 해금 · 은신/회피/암살 치명타 극대화 오라' },
          { gem: '혼의 춤', cost: 30, note: 'ES 생존 코어' },
        ],
        rotation: '칼날 소용돌이 10중첩 유지 → 밤의 칼날 + 일식으로 보스 일격 암살',
        gearAdvice: '원소 저항 75% 캡 + 단검 기본 치명타 9%+ 베이스 확보.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 어쌔신 4차 전직 완성. 5등급 보조 젬 [물리 숙련]·[순수한 잔인성]·[중량]으로 보스 원콤 암살을 완성합니다.',
        skillLinks: [
          { role: '5보조 종결 칼날 소용돌이', sourceType: 'skill_gem', activeGem: '칼날 소용돌이', supports: ['빠른 공격 II', '범위 확대 II', '극기 II', '물리 숙련', '순수한 잔인성'] },
          { role: '5보조 종결 밤의 칼날', sourceType: 'skill_gem', activeGem: '밤의 칼날', supports: ['빠른 공격 II', '근접 전투 II', '묵직한 휘두르기', '순수한 잔인성', '중량'] },
          { role: '보스 일식', sourceType: 'skill_gem', activeGem: '일식', supports: ['효율 II', '찬란한 학살', '빠른 시전 II'] },
          { role: '그림자 기습', sourceType: 'skill_gem', activeGem: '그림자 공격', supports: ['초치명타', '근접 전투 I'] },
        ],
        spiritSetup: [
          { gem: '어둠의 망토', cost: 60, note: '어쌔신 핵심 오라' },
          { gem: '혼의 춤', cost: 30, note: '생존 코어' },
          { gem: '바람의 무희', cost: 30, note: '추가 정신력 확보 시 회피 극대화' },
        ],
        rotation: '칼날 소용돌이 켜고 고속 이동 사냥 → 정예/보스 그림자 공격 + 밤의 칼날·일식 마무리',
        gearAdvice: '치명타 확률/피해+물리 쌍단검 + [독사의 서약]/[모래 폭풍의 얼굴] 투구 조합 추천.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (단검)', baseType: '출혈 과다 단검 / 날개 달린 단검', priorityMods: ['물리 피해 #% 증가', '치명타 확률 #%', '치명타 피해 보너스', '근접 스킬 레벨 +3~4'], runeOrCore: '물리 % / 치명타 룬', uniqueOptions: ["Viper's Pledge", "Belmund's Bane"] },
      { slot: '보조무기 (보조 단검)', baseType: '치명타 단검', priorityMods: ['치명타 피해', '물리 피해 추가', '근접 스킬 레벨', '공격 속도'], runeOrCore: '치명타 룬', uniqueOptions: ["Seske's Spoon"] },
      { slot: '투구', baseType: '회피/ES 복합 투구', priorityMods: ['치명타 확률/피해', '생명력 최대치', '회피 & ES', '원소 저항'], runeOrCore: '저항 룬', uniqueOptions: ['Sandstorm Visage', "Alpha's Howl"] },
      { slot: '갑옷', baseType: '회피/ES 복합 갑옷', priorityMods: ['고수치 회피/ES', '정신력 (+30~50)', '생명력 최대치', '원소 저항'], runeOrCore: '방어/저항 룬', uniqueOptions: ["Hyrri's Ire", 'Morior Invictus'] },
      { slot: '장갑', baseType: '회피/ES 장갑', priorityMods: ['치명타 피해 보너스', '공격 속도', '물리 피해 추가', '생명력 최대치'], runeOrCore: '공격 속도 룬', uniqueOptions: ["Atziri's Acuity"] },
      { slot: '장화', baseType: '회피/ES 장화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ["Atziri's Step", 'Seven-League Step'] },
      { slot: '목걸이', baseType: '태양 / 비취 목걸이', priorityMods: ['근접 스킬 레벨 +2~3', '정신력', '치명타 피해', '생명력 최대치'], runeOrCore: '성유 부여: 암살자의 본능 / 심장 관통', uniqueOptions: ['Beacon of Azis', 'Astramentis'] },
      { slot: '반지', baseType: '철 / 분광 반지', priorityMods: ['공격 시 물리 피해 추가', '치명타 피해', '생명력 최대치', '원소/카오스 저항'], runeOrCore: '—', uniqueOptions: ["Thief's Torment", 'Prized Pain'] },
      { slot: '허리띠', baseType: '세공 / 무거운 허리띠', priorityMods: ['생명력 최대치', '원소 저항', '플라스크 회복', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Ingenuity', 'Headhunter'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크', priorityMods: ['즉시 회복 / 충전 속도'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },

  // =========================================================================
  // 9C. SHADOW (1.0 NEW) — ASSASSIN (POISON DAGGER & COBRA LASH)
  // =========================================================================
  {
    id: 'shadow-assassin-poison',
    classId: 'Shadow',
    classNameKo: '쉐도우',
    classNameEn: 'Shadow',
    weaponTabKo: '단검 및 덫',
    attr: 'DEX/INT',
    isNew10: true,
    classIndex: 4,
    startNodeId: '44683',
    ascendancyId: 'Shadow1',
    ascStartId: '5162',
    ascendancyNameKo: '어쌔신',
    ascendancyNameEn: 'Assassin',
    altAscendancyNote: '덫 카이팅은 [인필트레이터], 물리 치명타 암살은 [치명타 어쌔신] 빌드를 선택하세요.',
    archetypeBadgeKo: '1.0 신규 · 단검 맹독 전파',
    tier: 'A+',
    playstyleTags: ['1.0 신규 직업', '코브라 채찍 연쇄', '치명타 독 배율 증폭', '역병의 전령 전염'],
    ratings: { clear: 9, boss: 9, survival: 8, starterFriendly: 9 },
    buildTitleKo: '맹독 타격 & 코브라 채찍·독사의 이빨 중독 어쌔신',
    buildTitleEn: 'Venom Strike & Cobra Lash Poison Assassin',
    attributePlan: {
      weights: { DEX: 55, INT: 40, STR: 5 },
      guideKo: '단검·투사체 중독과 회피/ES 방어를 위해 민첩(55%)·지능(40%) 균형 배분, 힘(5%) 소량 보충',
    },
    summaryKo:
      '덫 대신 단검 투척기 [코브라 채찍]과 치명타 중독 시너지를 결합한 스타일리시한 독 암살자 빌드! 치명타가 터질 때마다 중독 위력이 폭증하고 [역병의 전령]과 [악몽]이 화면 전체를 카오스 독으로 물들입니다.',
    synergyPillars: [
      {
        title: '1. 코브라 채찍 연쇄 투척 맵핑',
        detail: '단검을 휘둘러 연쇄 독 투사체를 날리는 [코브라 채찍]으로 근접 위험 없이 원거리에서 무리를 중독시킵니다.',
      },
      {
        title: '2. 맹독 타격 + 독사의 이빨 보스 중독 스택 폭격',
        detail: '보스 앞에서는 [맹독 타격]과 [독사의 이빨] 연타로 중독 중첩을 빠르게 쌓고 [그림자 추출]로 터뜨립니다.',
      },
      {
        title: '3. 치명타 + 독 배율 어쌔신 시너지',
        detail: '어쌔신 전직의 치명타 확률과 독·출혈 상태이상 피해 증폭이 결합해 보스 체력이 순식간에 녹아내립니다.',
      },
      {
        title: '4. 역병의 전령 + 고사시키는 존재 카오스 증폭',
        detail: '[고사시키는 존재]로 카오스 저항을 깎고 [역병의 전령]으로 중독 폭발을 연쇄 전파합니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'poison', weight: 18 },
        { term: 'dagger', weight: 15 },
        { term: 'chaos damage', weight: 13 },
        { term: 'critical', weight: 12 },
        { term: 'ailment', weight: 11 },
        { term: 'evasion', weight: 10 },
        { term: 'attack speed', weight: 10 },
        { term: 'wither', weight: 10 },
      ],
      avoidKeywords: ['totem', 'minion', 'slam', 'mace', 'bow', 'two handed', 'warcry'],
      keystoneTargets: [],
    },
    ascendancyKeywords: ['poison', 'toxic', 'shadow', 'reaper', 'crit', 'first blood'],
    basicSkillGuides: [
      {
        skillNameKo: '단검 찌르기',
        grantSourceKo: '단검 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요',
        reasonKo: 'Lv.1부터 [맹독 타격]이 바로 열리므로 기본 [단검 찌르기]에는 보조 젬을 투자하지 마세요.',
        optionalSupports: ['빠른 공격 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [맹독 타격]에 [격화되는 중독]·[부식]을 연결해 사냥하세요([중독 I]은 1.0 삭제됨). → Lv.6(3등급): [전염성 사격 공세] → Lv.10(+30 정신력): [고사시키는 존재] → Lv.14(5등급): 핵심 원거리 단검 투척 [코브라 채찍]과 [저주받은 자의 속삭임] 각인!',
        skillLinks: [
          { role: 'Lv.1~ 근접 맹독 타격 (1등급)', sourceType: 'skill_gem', activeGem: '맹독 타격', supports: ['격화되는 중독', '부식'], replacedBySkill: '코브라 채찍' },
          { role: 'Lv.6~ 중독 확산 (3등급)', sourceType: 'skill_gem', activeGem: '전염성 사격 공세', supports: ['범위 확대 I'] },
          { role: 'Lv.14~ 주력 채찍 투척 (5등급)', sourceType: 'skill_gem', activeGem: '코브라 채찍', supports: ['연쇄 I', '빠른 공격 I'] },
          { role: 'Lv.14~ 위축 유틸 (5등급)', sourceType: 'skill_gem', activeGem: '저주받은 자의 속삭임', supports: ['범위 확대 I'] },
        ],
        spiritSetup: [
          { gem: '고사시키는 존재', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 카오스 위축 오라' },
        ],
        rotation: '코브라 채찍으로 중독 전파 → 정예/보스 근접 시 맹독 타격 연타',
        gearAdvice: '카오스/물리 피해 추가 및 중독 피해 옵션이 붙은 단검을 착용하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(어쌔신) 후 Lv.22(7등급) [그림자 추출]과 Lv.31(9등급) 보스 연타기 [독사의 이빨]을 각인합니다! 2등급 보조 젬 [치명적인 중독 I]·[연쇄 II] 연결.',
        skillLinks: [
          { role: '맵핑 코브라 채찍', sourceType: 'skill_gem', activeGem: '코브라 채찍', supports: ['연쇄 II', '치명적인 중독 I', '터져 나오는 역병'] },
          { role: '보스 연타 (9등급)', sourceType: 'skill_gem', activeGem: '독사의 이빨', supports: ['참수 I', '격화되는 중독', '치명적인 중독 I'] },
          { role: '중독 기폭 (7등급)', sourceType: 'skill_gem', activeGem: '그림자 추출', supports: ['범위 확대 I', '폭발성 음영'] },
        ],
        spiritSetup: [
          { gem: '역병의 전령', cost: 30, note: 'Lv.26(8등급) 해금 · 중독 처치 시 전파 (해금 전 고사시키는 존재 유지)' },
        ],
        rotation: '코브라 채찍으로 무리 중독 → 보스전 독사의 이빨 스택 → 그림자 추출',
        gearAdvice: '장갑·반지 중독 피해 및 공격 속도 확보.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [역병의 전령] + [고사시키는 존재] 동시 운용! 3등급 보조 젬 [카오스 조율]·[폭발성 음영]·[근접 전투 I]를 연결합니다.',
        skillLinks: [
          { role: '맵핑 코브라 채찍', sourceType: 'skill_gem', activeGem: '코브라 채찍', supports: ['연쇄 II', '치명적인 중독 I', '카오스 조율'] },
          { role: '보스 독사의 이빨', sourceType: 'skill_gem', activeGem: '독사의 이빨', supports: ['빠른 공격 I', '근접 전투 I', '격화되는 중독'] },
          { role: '기폭 추출', sourceType: 'skill_gem', activeGem: '그림자 추출', supports: ['폭발성 음영', '범위 확대 II'] },
        ],
        spiritSetup: [
          { gem: '역병의 전령', cost: 30, note: '중독 전파 맵핑' },
          { gem: '고사시키는 존재', cost: 30, note: '위축 카오스 증폭' },
        ],
        rotation: '코브라 채찍 원거리 사냥 + 독사의 이빨로 보스 중독 극대화',
        gearAdvice: '회피+ES 복합 방어구와 카오스 피해 반지 챙기기.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) 핵심 궁극 암살기 [악몽] 해금! 4보조 소켓·4등급 보조 젬([치명적인 중독 II], [빠른 공격 II], [고통 격화 II]) 적용.',
        skillLinks: [
          { role: '4보조 코브라 채찍', sourceType: 'skill_gem', activeGem: '코브라 채찍', supports: ['빠른 공격 II', '연쇄 II', '치명적인 중독 II', '터져 나오는 역병'] },
          { role: '4보조 독사의 이빨', sourceType: 'skill_gem', activeGem: '독사의 이빨', supports: ['빠른 공격 II', '근접 전투 I', '치명적인 중독 II', '고통 격화 II'] },
          { role: '궁극 중독기 (13등급)', sourceType: 'skill_gem', activeGem: '악몽', supports: ['범위 확대 II', '치명적인 중독 II', '카오스 조율'] },
        ],
        spiritSetup: [
          { gem: '역병의 전령', cost: 30, note: '전염 맵핑' },
          { gem: '고사시키는 존재', cost: 30, note: '위축 오라' },
          { gem: '바람의 무희', cost: 30, note: '회피 버프' },
        ],
        rotation: '코브라 채찍 연쇄 → 보스에 악몽 + 독사의 이빨 콤보',
        gearAdvice: '원소 저항 75% 캡 + 중독 지속시간/치명타 피해 확보.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 어쌔신 4차 전직 완성. 5등급 보조 젬 [카오스 숙련]·[연쇄 III]·[근접 전투 II]로 최상위 중독 암살자를 완성합니다.',
        skillLinks: [
          { role: '5보조 종결 코브라 채찍', sourceType: 'skill_gem', activeGem: '코브라 채찍', supports: ['빠른 공격 II', '연쇄 III', '치명적인 중독 II', '카오스 숙련', '터져 나오는 역병'] },
          { role: '5보조 종결 독사의 이빨', sourceType: 'skill_gem', activeGem: '독사의 이빨', supports: ['빠른 공격 II', '근접 전투 II', '치명적인 중독 II', '터져 나오는 역병', '고통 격화 II'] },
          { role: '악몽', sourceType: 'skill_gem', activeGem: '악몽', supports: ['범위 확대 II', '카오스 조율', '근접 전투 II'] },
        ],
        spiritSetup: [
          { gem: '역병의 전령', cost: 30, note: '맵핑 코어' },
          { gem: '고사시키는 존재', cost: 30, note: '위축 오라' },
          { gem: '바람의 무희', cost: 30, note: '생존 코어' },
          { gem: '혼의 춤', cost: 30, note: '추가 정신력 시 ES 회복' },
        ],
        rotation: '코브라 채찍 원거리 맵핑 → 보스전 악몽 + 독사의 이빨로 순식간에 중독사',
        gearAdvice: '[독사의 서약]/[벨문드의 파멸] 단검 + [뱀의 손아귀(Snakebite)] 장갑 추천.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (단검)', baseType: '출혈 과다 단검 / 날개 달린 단검', priorityMods: ['물리/카오스 피해 추가', '치명타 확률 #%', '중독 피해 #%', '공격 속도'], runeOrCore: '카오스 / 물리 % 룬', uniqueOptions: ["Viper's Pledge", "Belmund's Bane"] },
      { slot: '보조무기 (보조 단검)', baseType: '치명타/중독 단검', priorityMods: ['중독 피해/지속시간', '카오스 피해 추가', '치명타 피해', '공격 속도'], runeOrCore: '카오스 룬', uniqueOptions: ["Seske's Spoon"] },
      { slot: '투구', baseType: '회피/ES 복합 투구', priorityMods: ['생명력 최대치', '회피 & ES', '치명타 확률', '원소 저항'], runeOrCore: '저항 룬', uniqueOptions: ["Atsak's Sight"] },
      { slot: '갑옷', baseType: '회피/ES 복합 갑옷', priorityMods: ['고수치 회피/ES', '정신력 (+30~50)', '생명력 최대치', '원소 저항'], runeOrCore: '방어/저항 룬', uniqueOptions: ['Morior Invictus', "Hyrri's Ire"] },
      { slot: '장갑', baseType: '회피/ES 장갑', priorityMods: ['중독 피해/지속시간', '공격 속도', '카오스/물리 피해 추가', '생명력 최대치'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Snakebite'] },
      { slot: '장화', baseType: '회피/ES 장화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ["Atziri's Step"] },
      { slot: '목걸이', baseType: '태양 / 비취 목걸이', priorityMods: ['근접/투사체 스킬 레벨 +2~3', '정신력', '중독/카오스 피해', '생명력 최대치'], runeOrCore: '성유 부여: 맹독성 타격 / 어둠의 헌신', uniqueOptions: ['Astramentis', "Serpent's Egg"] },
      { slot: '반지', baseType: '자수정 / 분광 반지', priorityMods: ['공격 시 물리/카오스 피해', '중독 피해 #%', '생명력 최대치', '원소/카오스 저항'], runeOrCore: '—', uniqueOptions: ["Ming's Heart", "Thief's Torment"] },
      { slot: '허리띠', baseType: '세공 / 다용도 허리띠', priorityMods: ['생명력 최대치', '원소 저항', '플라스크 회복', '호신부 슬롯'], runeOrCore: '동결/기절 방지 호신부', uniqueOptions: ['Ingenuity', 'Headhunter'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크', priorityMods: ['즉시 회복 / 충전 속도'], runeOrCore: '—', uniqueOptions: ['Melting Maelstrom'] },
    ],
  },

  // =========================================================================
  // 10B. DUELIST (1.0 NEW) — MASTER AT ARMS (CYCLONE & STEEL RAIN)
  // =========================================================================
  {
    id: 'duelist-maa-cyclone',
    classId: 'Duelist',
    classNameKo: '듀얼리스트',
    classNameEn: 'Duelist',
    weaponTabKo: '검',
    attr: 'STR/DEX',
    isNew10: true,
    classIndex: 3,
    startNodeId: '50986',
    ascendancyId: 'Duelist1',
    ascStartId: '62386',
    ascendancyNameKo: '마스터 앳 암즈',
    ascendancyNameEn: 'Master at Arms',
    altAscendancyNote: '검+방패 종자 시너지는 [나이트], 출혈·꿰뚫기 보스 폭딜은 [출혈·꿰뚫기 마스터 앳 암즈]를 선택하세요.',
    archetypeBadgeKo: '1.0 신규 · 쌍수 회오리 고속 맵핑',
    tier: 'S',
    playstyleTags: ['1.0 신규 직업', '회오리바람 회전 사냥', '마스터 앳 암즈 무기 숙련', '칼날 도관 & 강철 비'],
    ratings: { clear: 10, boss: 9, survival: 8, starterFriendly: 9 },
    buildTitleKo: '회오리바람 & 칼날 도관·강철 비 마스터 앳 암즈',
    buildTitleEn: 'Cyclone, Blade Conduit & Steel Rain Master at Arms',
    attributePlan: {
      weights: { STR: 45, DEX: 50, INT: 5 },
      guideKo: '쌍수 검·집중 유지 공격 속도와 회피/방어도 장비를 위해 민첩(50%)·힘(45%) 균형 배분',
    },
    summaryKo:
      '1.0 정식 신규 직업 듀얼리스트의 대표 고속 회전 빌드! 마스터 앳 암즈의 무기 숙련과 번개/물리 타격 보너스를 등에 업고, [회오리바람]으로 맵을 갈아버리며 [칼날 도관]과 [강철 비]로 사방을 초토화합니다.',
    synergyPillars: [
      {
        title: '1. 회오리바람 이동 사냥과 마나 관리',
        detail: 'Lv.22부터 무리 안에서 짧게 회전하고 이동 중에는 손을 떼세요. 초당 마나를 유지할 수 있을 때만 집중 시간을 늘리세요.',
      },
      {
        title: '2. 마스터 앳 암즈 전쟁의 교훈 & 무기 숙련',
        detail: '전쟁의 교훈(폭풍이 치는 바다의 도관 선택)으로 도관 타격 시 살아 있는 도관과 후속 번개 노드 4종을 해금하고, 성장기(투기장의 피 선택)로 물리 혈액상실 흡수를 확보합니다.',
      },
      {
        title: '3. 칼날 도관 + 강철 비 광역 투사체 보조',
        detail: '보스전이나 원거리 견제가 필요할 때 [칼날 도관]과 Lv.52 [강철 비]를 뿌려 회전 공격의 빈틈을 메웁니다.',
      },
      {
        title: '4. 피의 전령 + 비전 흘려보내기 + 광폭 버프',
        detail: '[피의 전령]으로 잔몹 폭발 정리를 돕고 후반 [광폭] 오라로 공격 속도와 이동 속도를 한계까지 끌어올립니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'sword', weight: 17 },
        { term: 'dual wielding', weight: 13 },
        { term: 'attack speed', weight: 14 },
        { term: 'physical damage', weight: 12 },
        { term: 'area of effect', weight: 10 },
        { term: 'movement speed', weight: 9 },
        { term: 'evasion', weight: 9 },
        { term: 'armour', weight: 9 },
        { term: 'maximum life', weight: 10 },
      ],
      avoidKeywords: ['bow', 'crossbow', 'wand', 'spell damage', 'chaos damage', 'minion', 'trap', 'mace'],
      keystoneTargets: ['Resolute Technique'],
    },
    ascendancyKeywords: ['mastery', 'warband', 'lessons', 'sword', 'lightning', 'deadly'],
    ascendancyPreferredNodes: ['635', '2349', '9029', '5252', '62321', '30726'],
    ascendancyChoices: {
      '635': {
        choiceKey: '20051',
        reasonKo:
          '도관을 타격하면 살아 있는 도관이 나타납니다. 연쇄 번개는 화살·던진 창·석궁 볼트를 통과시켜 발동합니다. 후속 노드(치명적인 흐름·폭풍의 군주·번개 타격·소아사의 축복)로 감전·전기 처형·추가 번개 피해까지 연계됩니다.',
      },
      '30726': {
        choiceKey: '49529',
        reasonKo:
          '회오리바람의 고속 물리 명중으로 혈액상실을 상시 유지하며 생명력을 안정적으로 흡수합니다.',
      },
    },
    basicSkillGuides: [
      {
        skillNameKo: '검 베기',
        grantSourceKo: '검 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요',
        reasonKo: 'Lv.1부터 [피 묻은 칼날]·[충전 베기]로 시작해 Lv.22 [회오리바람]으로 넘어가므로 기본 평타에는 보조 젬을 쓰지 마세요.',
        optionalSupports: ['빠른 공격 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [피 묻은 칼날] 키를 꾹 눌러 준비 태세에 진입한 뒤 [충전 베기]로 회전 연쇄 번개 사냥! → Lv.6(3등급): [대지 분리]로 매립 칼날 다수 생성 → Lv.10(+30 정신력): [피의 전령] → Lv.14(5등급): 보스용 [칼날 내리꽂기] 각인!',
        skillLinks: [
          { role: 'Lv.1~ 초반 주력 검 (1등급)', sourceType: 'skill_gem', activeGem: '충전 베기', supports: ['빠른 공격 I', '번개 조율'] },
          { role: 'Lv.1~ 준비 태세 진입 (1등급)', sourceType: 'skill_gem', activeGem: '피 묻은 칼날', supports: ['빠른 공격 I', '상처 벌리기'] },
          { role: 'Lv.6~ 지면 균열·칼날 (3등급)', sourceType: 'skill_gem', activeGem: '대지 분리', supports: ['격변', '자극하는 칼날 I'] },
          { role: 'Lv.14~ 보스 내리꽂기 (5등급)', sourceType: 'skill_gem', activeGem: '칼날 내리꽂기', supports: ['범위 집중', '포악함 I'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 처치 폭발 맵핑' },
        ],
        rotation: '일반: 피 묻은 칼날(꾹 눌러 준비 태세) → 충전 베기(연쇄 번개) | 정예·보스: 피 묻은 칼날(준비 태세) → 대지 분리(칼날 다수 매립) → 피 묻은 칼날(준비 태세) → 충전 베기(칼날 방전) → Lv.14+ 칼날 내리꽂기(꾹 유지 프라임 폭발)',
        gearAdvice: '쌍수 한손 검(또는 물리 높은 양손 검)과 이동 속도 장화를 우선 확보하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: 'Lv.22 전에는 충전 베기로 사냥하세요. Lv.22에 회오리바람(7등급), Lv.31에 칼날 도관(9등급)을 각인하세요. 폭풍이 치는 바다의 도관은 전직 노드를 선택해야 합니다.',
        skillLinks: [
          { role: '주력 회오리바람 (7등급)', sourceType: 'skill_gem', activeGem: '회오리바람', supports: ['빠른 공격 I', '포악함 II', '범위 확대 I'] },
          { role: '검기 도관 (9등급)', sourceType: 'skill_gem', activeGem: '칼날 도관', supports: ['원소 병기 II', '번개 조율', '자극'] },
          { role: '보스 내리꽂기', sourceType: 'skill_gem', activeGem: '칼날 내리꽂기', supports: ['범위 집중', '포악함 II'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '회오리바람 클리어 폭발 유지' },
        ],
        rotation: '일반: 칼날 도관 전개 → 회오리바람 회전 | 정예·보스: [폭풍이 치는 바다의 도관] 투척 설치(1차 전직 완료 시) → 칼날 도관 → 회오리바람',
        gearAdvice: '쌍수 검 모두 공격 속도와 물리 피해 추가 옵션을 맞춰주세요.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [피의 전령] + [바람의 무희]를 켜고, Lv.41(11등급) [세계절단자]와 3등급 보조 젬 [근접 전투 I]·[범위 확대 II]를 연결합니다.',
        skillLinks: [
          { role: '주력 회오리바람', sourceType: 'skill_gem', activeGem: '회오리바람', supports: ['빠른 공격 I', '근접 전투 I', '범위 확대 II'] },
          { role: '검기 도관', sourceType: 'skill_gem', activeGem: '칼날 도관', supports: ['번개 조율', '원소 병기 II', '범위 확대 II'] },
          { role: '보스 절단 (11등급)', sourceType: 'skill_gem', activeGem: '세계절단자', supports: ['포악함 II', '범위 집중', '근접 전투 I'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '맵핑 폭발' },
          { gem: '바람의 무희', cost: 30, note: '근접 회전 중 회피 생존' },
        ],
        rotation: '일반: 칼날 도관 → 회오리바람 회전 | 정예·보스: [폭풍이 치는 바다의 도관] 투척 설치 → 칼날 도관 → 회오리바람 · 세계절단자 강타',
        gearAdvice: '회오리바람의 초당 소모와 회복량을 비교하세요. 물리 공격 마나 흡수나 마나 재생을 확보하고 부족하면 빠른 공격을 빼고 비교하세요.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) [강철 비] + Lv.58(14등급) [광폭] 해금! 4보조 소켓·4등급 보조 젬([빠른 공격 II], [묵직한 휘두르기], [격노벼림 I])으로 고속 회전 빌드를 완성합니다.',
        skillLinks: [
          { role: '4보조 회오리바람', sourceType: 'skill_gem', activeGem: '회오리바람', supports: ['빠른 공격 II', '근접 전투 I', '범위 확대 II', '묵직한 휘두르기'] },
          { role: '4보조 강철 비 (13등급)', sourceType: 'skill_gem', activeGem: '강철 비', supports: ['다중 사격 II', '빠른 공격 II', '범위 집중', '포악함 II'] },
          { role: '보스 세계절단자', sourceType: 'skill_gem', activeGem: '세계절단자', supports: ['격노벼림 I', '범위 집중', '근접 전투 I'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '클리어 폭발' },
          { gem: '바람의 무희', cost: 30, note: '회피 버프' },
          { gem: '광폭', cost: 30, note: 'Lv.58 해금 · 공격·이동 속도 극한 광폭 버프' },
        ],
        rotation: '일반: 광폭 켜고 회오리바람 회전 | 정예·보스: [폭풍이 치는 바다의 도관] 설치 → 도관 타격 후 강철 비와 세계절단자',
        gearAdvice: '원소 저항 75% 캡 + 물리 DPS 450+ 한손 검 2자루.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 마스터 앳 암즈 4차 전직 완성. 5등급 보조 젬 [순수한 잔인성]·[근접 전투 II]·[중량]으로 아틀라스를 고속 스핀 클리어합니다.',
        skillLinks: [
          { role: '5보조 종결 회오리바람', sourceType: 'skill_gem', activeGem: '회오리바람', supports: ['빠른 공격 II', '근접 전투 II', '범위 확대 II', '순수한 잔인성', '묵직한 휘두르기'] },
          { role: '5보조 종결 강철 비', sourceType: 'skill_gem', activeGem: '강철 비', supports: ['다중 사격 II', '빠른 공격 II', '범위 집중', '순수한 잔인성', '중량'] },
          { role: '보스 세계절단자', sourceType: 'skill_gem', activeGem: '세계절단자', supports: ['격노벼림 II', '범위 집중', '중량'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '폭발 맵핑' },
          { gem: '광폭', cost: 30, note: '고속 공속/이속' },
          { gem: '바람의 무희', cost: 30, note: '생존 레이어' },
          { gem: '비전 흘려보내기', cost: 30, note: '추가 정신력 확보 시 방어 반격' },
        ],
        rotation: '일반: 회오리바람 원버튼 이동 사냥 | 정예·보스: [폭풍이 치는 바다의 도관] 설치 → 강철 비 & 세계절단자 동시 폭격',
        gearAdvice: '쌍수 검과 [도둑의 고통] 사용 시에도 단일 보스전의 실제 마나 회복량을 확인하세요.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (주무기 검)', baseType: '성역 칼날 / 낫 검', priorityMods: ['물리 피해 #% 증가', '물리 피해 추가', '공격 속도 #%', '근접 스킬 레벨 +2~4'], runeOrCore: '물리 % / 공속 룬', uniqueOptions: ['Greentusk', 'Edge of Confluence'] },
      { slot: '보조무기 (보조 검)', baseType: '고속 한손 검', priorityMods: ['공격 속도 #%', '물리 피해 추가', '근접 스킬 레벨', '정확도'], runeOrCore: '공속 룬', uniqueOptions: ['Elysium'] },
      { slot: '투구', baseType: 'STR/DEX 복합 투구', priorityMods: ['생명력 최대치', '방어도 & 회피', '원소 저항', '정확도'], runeOrCore: '저항 룬', uniqueOptions: ["Alpha's Howl", "Starkonja's Head"] },
      { slot: '갑옷', baseType: 'STR/DEX 복합 갑옷', priorityMods: ['고수치 방어도·회피', '정신력 (+30~50)', '생명력 최대치', '원소 저항'], runeOrCore: '방어/저항 룬', uniqueOptions: ["Daresso's Defiance", 'Morior Invictus'] },
      { slot: '장갑', baseType: 'STR/DEX 건틀릿', priorityMods: ['공격 시 물리 피해 추가', '공격 속도', '근접 스킬 레벨', '생명력 최대치'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Deathblow'] },
      { slot: '장화', baseType: 'STR/DEX 장화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Wake of Destruction'] },
      { slot: '목걸이', baseType: '태양 / 호박 목걸이', priorityMods: ['근접 스킬 레벨 +2~3', '정신력', '생명력 최대치', '물리/공격 속도'], runeOrCore: '성유 부여: 칼날 무희 / 기수', uniqueOptions: ['The Anvil', 'Astramentis'] },
      { slot: '반지', baseType: '철 / 분광 반지', priorityMods: ['공격 시 물리 피해 추가', '생명력/마나 흡수', '생명력 최대치', '원소/카오스 저항'], runeOrCore: '—', uniqueOptions: ["Thief's Torment", "Ming's Heart"] },
      { slot: '허리띠', baseType: '무거운 / 세공 허리띠', priorityMods: ['생명력 최대치', '방어도', '원소 저항', '호신부 슬롯'], runeOrCore: '기절/동결 방지 호신부', uniqueOptions: ['Headhunter', 'Ingenuity'] },
      { slot: '플라스크 & 호신부', baseType: '생명력 & 마나 플라스크', priorityMods: ['즉시 회복 / 충전 증가'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },

  // =========================================================================
  // 10C. DUELIST (1.0 NEW) — MASTER AT ARMS (IMPALE & BLEED BOSSING)
  // =========================================================================
  {
    id: 'duelist-maa-impale',
    classId: 'Duelist',
    classNameKo: '듀얼리스트',
    classNameEn: 'Duelist',
    weaponTabKo: '검',
    attr: 'STR/DEX',
    isNew10: true,
    classIndex: 3,
    startNodeId: '50986',
    ascendancyId: 'Duelist1',
    ascStartId: '62386',
    ascendancyNameKo: '마스터 앳 암즈',
    ascendancyNameEn: 'Master at Arms',
    altAscendancyNote: '고속 회전 맵핑은 [회오리바람 마스터 앳 암즈], 방패 종자 안정형은 [나이트]를 추천합니다.',
    archetypeBadgeKo: '1.0 신규 · 출혈·꿰뚫기 보스 폭딜',
    tier: 'A+',
    playstyleTags: ['1.0 신규 직업', '실혈·천공 출혈', '꿰기 물리 꿰뚫기', '모래돌풍 & 공포의 깃발'],
    ratings: { clear: 8, boss: 10, survival: 9, starterFriendly: 8 },
    buildTitleKo: '실혈·꿰기 & 모래돌풍 물리 출혈·꿰뚫기 마스터 앳 암즈',
    buildTitleEn: 'Exsanguinate, Impale & Sandstorm Master at Arms',
    attributePlan: {
      weights: { STR: 50, DEX: 45, INT: 5 },
      guideKo: '양손 검/한손 검 물리 꿰뚫기·출혈 딜과 방어도/회피를 위해 힘(50%)·민첩(45%) 균형 배분',
    },
    summaryKo:
      '마스터 앳 암즈의 순수 물리 타격 숙련을 출혈과 꿰뚫기(Impale) 이중 축적에 집중한 보스 킬러 검술 빌드! [실혈]과 [꿰기]·[천공]으로 출혈·꿰뚫기를 겹겹이 박은 뒤 [모래돌풍]과 [내장 적출]로 보스를 일격에 처형합니다.',
    synergyPillars: [
      {
        title: '1. 꿰기(꿰뚫기) × 실혈·천공(출혈) 이중 물리 축적',
        detail: '적에게 물리 꿰뚫기 스택을 쌓는 동시에 [실혈]·[천공]으로 거대한 출혈을 일으켜 보스 체력을 빠르게 깎습니다.',
      },
      {
        title: '2. 위협 함성 + 전쟁/공포의 깃발 버스트',
        detail: '[위협] 함성과 [전쟁 깃발]·[공포의 깃발]을 전개하면 보스의 물리 방어력이 무너지고 아군/본체 화력이 폭증합니다.',
      },
      {
        title: '3. 모래돌풍 + 검투사의 기량 결투장 제어',
        detail: 'Lv.52 [모래돌풍]으로 광역 모래 폭풍을 일으키고 [내장 적출]로 쌓인 출혈을 일시에 터뜨립니다.',
      },
      {
        title: '4. 피의 전령 + 압도적인 존재감 맵핑 보완',
        detail: '단일 특화 검술의 광역 부족을 [피의 전령]의 혈액 폭발과 [저미는 바람] 횡베기로 보완합니다.',
      },
    ],
    passiveScoring: {
      keywords: [
        { term: 'sword', weight: 17 },
        { term: 'bleed', weight: 15 },
        { term: 'impale', weight: 15 },
        { term: 'physical damage', weight: 14 },
        { term: 'aggravate', weight: 12 },
        { term: 'armour', weight: 9 },
        { term: 'evasion', weight: 8 },
        { term: 'maximum life', weight: 11 },
        { term: 'banner', weight: 8 },
      ],
      avoidKeywords: ['bow', 'crossbow', 'wand', 'spell damage', 'chaos damage', 'minion', 'trap', 'mace'],
      keystoneTargets: ['Resolute Technique'],
    },
    ascendancyKeywords: ['mastery', 'warband', 'lessons', 'sword', 'bleed', 'deadly'],
    ascendancyPreferredNodes: ['635', '15479', '52449', '30726', '34566'],
    ascendancyChoices: {
      '635': {
        choiceKey: '19007',
        reasonKo:
          '투사체 대신 근접 타격(실혈·꿰기)과 강타 시너지에 특화되어 있으며, 후속 노드 열기 신기루·고통 속에서 벼려지다로 타격 복제와 용광로 중첩을 챙깁니다.',
      },
      '30726': {
        choiceKey: '49529',
        reasonKo:
          '물리 명중 시 혈액상실을 유발하고 대상의 혈액상실에 비례해 생명력을 흡수해 출혈 보스전의 핵심 지속력을 제공합니다.',
      },
      '34566': {
        choiceKey: '1718',
        reasonKo:
          '공격 명중 시 출혈 10% 확률 가중(Aggravate), 무기 능력치 요구사항 30% 감소, 물리·화염 생명력 흡수로 출혈 검술 빌드를 완성합니다.',
      },
    },
    basicSkillGuides: [
      {
        skillNameKo: '검 베기',
        grantSourceKo: '검 장착 시 기본 부여',
        policy: 'skip_or_optional',
        badgeKo: '보조 젬 불필요',
        reasonKo: 'Lv.1부터 [피 묻은 칼날], Lv.6부터 [실혈]을 사용하므로 기본 평타에는 보조 젬을 쓰지 마세요.',
        optionalSupports: ['빠른 공격 I'],
      },
    ],
    stages: [
      {
        bracketId: 'act1',
        questFocus: 'Lv.1~5(1등급): [피 묻은 칼날]로 출혈을 걸며 전진하세요. → Lv.6(3등급): 핵심 출혈 [실혈]과 [위협] 함성 해금 → Lv.10(+30 정신력): [피의 전령] → Lv.14(5등급): [천공] 각인!',
        skillLinks: [
          { role: 'Lv.1~ 출혈 검 (1등급)', sourceType: 'skill_gem', activeGem: '피 묻은 칼날', supports: ['상처 벌리기', '빠른 공격 I'] },
          { role: 'Lv.6~ 광역 실혈 (3등급)', sourceType: 'skill_gem', activeGem: '실혈', supports: ['포악함 I', '꿰뚫는 칼날 I'] },
          { role: 'Lv.6~ 위협 함성 (3등급)', sourceType: 'skill_gem', activeGem: '위협', supports: ['끈기', '범위 확대 I'] },
          { role: 'Lv.14~ 보스 찌르기 (5등급)', sourceType: 'skill_gem', activeGem: '천공', supports: ['빠른 공격 I', '크레센도 I'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '1막 안개 속의 왕(+30 정신력 · 약 Lv.10) 처치 후 혈액 폭발 맵핑' },
        ],
        rotation: '위협 함성 → 실혈(출혈) → 천공 찌르기 마무리',
        gearAdvice: '고물리 피해 검(한손+방패 또는 양손 검)을 최우선 교체하세요.',
      },
      {
        bracketId: 'act2',
        questFocus: '1차 전직(마스터 앳 암즈) 후 Lv.22(7등급) [꿰기]·[저미는 바람]과 Lv.31(9등급) [검투사의 기량]을 각인합니다!',
        skillLinks: [
          { role: '광역 저미는 바람 (7등급)', sourceType: 'skill_gem', activeGem: '저미는 바람', supports: ['빠른 공격 I', '포악함 II', '범위 확대 I'] },
          { role: '꿰뚫기 보스 (7등급)', sourceType: 'skill_gem', activeGem: '꿰기', supports: ['꿰뚫는 칼날 I', '상처 벌리기', '힘줄 절단'] },
          { role: '출혈 실혈', sourceType: 'skill_gem', activeGem: '실혈', supports: ['포악함 II', '혈액수정'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '출혈 처치 폭발 유지' },
        ],
        rotation: '일반: 실혈 → 꿰기 → 저미는 바람 | 정예·보스: [녹아내린 신의 용광로] 투척 설치(1차 전직) → 실혈 → 꿰기 → 저미는 바람',
        gearAdvice: '장갑·반지 물리 피해 추가 + 출혈/꿰뚫기 옵션 확보.',
      },
      {
        bracketId: 'act3_4',
        questFocus: '3막 정신력 60 확보로 [피의 전령] + [전쟁 깃발]을 함께 켜고, Lv.41(11등급) 출혈 청산기 [내장 적출]과 3등급 보조 젬 [깊은 상처 I]·[꿰뚫는 칼날 II]를 연결합니다!',
        skillLinks: [
          { role: '주력 꿰기', sourceType: 'skill_gem', activeGem: '꿰기', supports: ['깊은 상처 I', '꿰뚫는 칼날 II', '근접 전투 I'] },
          { role: '출혈 청산 폭딜 (11등급)', sourceType: 'skill_gem', activeGem: '내장 적출', supports: ['범위 집중', '포악함 II', '근접 전투 I'] },
          { role: '광역 저미는 바람', sourceType: 'skill_gem', activeGem: '저미는 바람', supports: ['빠른 공격 I', '범위 확대 II', '상처 벌리기'] },
          { role: '출혈 실혈', sourceType: 'skill_gem', activeGem: '실혈', supports: ['포악함 II', '혈액수정'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '맵핑 혈액 폭발' },
          { gem: '전쟁 깃발', cost: 30, note: '보스전 공격력·공속 버프' },
        ],
        rotation: '일반: 꿰기 + 실혈 → 저미는 바람 | 정예·보스: [녹아내린 신의 용광로] 설치 + 전쟁 깃발 → 꿰기 · 실혈 → 내장 적출 폭딜',
        gearAdvice: '방어도+회피 복합 장비로 원소 저항 70%+ 유지.',
      },
      {
        bracketId: 'act5_6',
        questFocus: 'Lv.52(13등급) [모래돌풍] + Lv.58(14등급) [공포의 깃발] 해금! 4보조 소켓·4등급 보조 젬([꿰뚫기], [묵직한 휘두르기], [빠른 공격 II])으로 무장합니다.',
        skillLinks: [
          { role: '4보조 모래돌풍 (13등급)', sourceType: 'skill_gem', activeGem: '모래돌풍', supports: ['빠른 공격 II', '묵직한 휘두르기', '범위 확대 II', '꿰뚫기'] },
          { role: '4보조 내장 적출', sourceType: 'skill_gem', activeGem: '내장 적출', supports: ['범위 집중', '근접 전투 I', '묵직한 휘두르기', '포악함 II'] },
          { role: '4보조 꿰기', sourceType: 'skill_gem', activeGem: '꿰기', supports: ['깊은 상처 I', '꿰뚫는 칼날 II', '빠른 공격 II', '상처 벌리기'] },
          { role: 'Lv.6~ 위협 함성 (3등급)', sourceType: 'skill_gem', activeGem: '위협', supports: ['끈기', '범위 확대 I'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '클리어 폭발' },
          { gem: '전쟁 깃발', cost: 30, note: '전투 깃발' },
          { gem: '압도적인 존재감', cost: 30, note: '출혈/기절 한계치 감소' },
        ],
        rotation: '일반: 모래돌풍/꿰기 | 정예·보스: [녹아내린 신의 용광로] 설치 + 위협 함성 + 전쟁 깃발 → 모래돌풍/꿰기 → 내장 적출 처형',
        gearAdvice: '물리 DPS 500+ 검 확보 및 원소 저항 75% 캡 달성.',
      },
      {
        bracketId: 'endgame',
        questFocus: '5보조 소켓(완벽한 쥬얼러 오브) & 마스터 앳 암즈 4차 전직 완성. 5등급 보조 젬 [물리 숙련]·[깊은 상처 II]·[꿰뚫는 칼날 III]·[순수한 잔인성]으로 피나클 보스를 베어 넘깁니다.',
        skillLinks: [
          { role: '5보조 종결 모래돌풍', sourceType: 'skill_gem', activeGem: '모래돌풍', supports: ['빠른 공격 II', '묵직한 휘두르기', '물리 숙련', '꿰뚫기', '순수한 잔인성'] },
          { role: '5보조 종결 내장 적출', sourceType: 'skill_gem', activeGem: '내장 적출', supports: ['범위 집중', '근접 전투 II', '물리 숙련', '중량', '순수한 잔인성'] },
          { role: '5보조 꿰기', sourceType: 'skill_gem', activeGem: '꿰기', supports: ['깊은 상처 II', '꿰뚫는 칼날 III', '물리 숙련', '상처 벌리기 II', '빠른 공격 II'] },
          { role: '출혈 실혈', sourceType: 'skill_gem', activeGem: '실혈', supports: ['포악함 II', '혈액수정'] },
        ],
        spiritSetup: [
          { gem: '피의 전령', cost: 30, note: '맵핑 혈액 폭발' },
          { gem: '공포의 깃발', cost: 30, note: 'Lv.58 해금 · 보스 방어력 파쇄 깃발' },
          { gem: '압도적인 존재감', cost: 30, note: '기절/출혈 시너지' },
        ],
        rotation: '일반: 모래돌풍 맵핑 | 정예·보스: [녹아내린 신의 용광로] 설치 + 공포의 깃발 + 꿰기/실혈 → 내장 적출 일격사',
        gearAdvice: '[고통의 검]/[초록엄니]/[아그나] + [리슬라사의 감개] 허리띠 조합 시 출혈/물리 최대 피해가 폭증합니다.',
      },
    ],
    equipmentSlots: [
      { slot: '무기 (주무기 검)', baseType: '성역 칼날 / 대검', priorityMods: ['물리 피해 #% 증가', '물리 피해 추가', '근접 스킬 레벨 +3~5', '공격 속도'], runeOrCore: '물리 % 룬', uniqueOptions: ['Greentusk', 'Hiltless'] },
      { slot: '보조무기 (검/방패)', baseType: '보조 검 또는 문장 방패', priorityMods: ['물리 피해 추가 / 막기 확률', '공격 속도', '생명력 최대치', '원소 저항'], runeOrCore: '물리/저항 룬', uniqueOptions: ['Svalinn'] },
      { slot: '투구', baseType: 'STR/DEX 복합 투구', priorityMods: ['생명력 최대치', '방어도 & 회피', '원소 저항', '힘'], runeOrCore: '저항 룬', uniqueOptions: ["Atziri's Disdain", 'Abyssus'] },
      { slot: '갑옷', baseType: 'STR/DEX 복합 갑옷', priorityMods: ['고수치 방어도·회피', '정신력 (+30~50)', '생명력 최대치', '원소 저항'], runeOrCore: '방어/저항 룬', uniqueOptions: ["Daresso's Defiance", 'Belly of the Beast'] },
      { slot: '장갑', baseType: 'STR/DEX 건틀릿', priorityMods: ['공격 시 물리 피해 추가', '공격 속도', '근접 스킬 레벨', '생명력 최대치'], runeOrCore: '공격 속도 룬', uniqueOptions: ['Deathblow'] },
      { slot: '장화', baseType: 'STR/DEX 장화', priorityMods: ['이동 속도 30%+', '생명력 최대치', '원소 저항 2줄'], runeOrCore: '저항 룬', uniqueOptions: ['Birth of Fury'] },
      { slot: '목걸이', baseType: '태양 / 호박 목걸이', priorityMods: ['근접 스킬 레벨 +2~3', '정신력', '생명력 최대치', '물리/출혈 피해'], runeOrCore: '성유 부여: 상처 벌리기 / 육중한 타격', uniqueOptions: ['The Anvil', 'Astramentis'] },
      { slot: '반지', baseType: '철 / 분광 반지', priorityMods: ['공격 시 물리 피해 추가', '생명력 최대치', '생명력/마나 흡수', '원소/카오스 저항'], runeOrCore: '—', uniqueOptions: ["Ming's Heart", "Thief's Torment"] },
      { slot: '허리띠', baseType: '무거운 / 세공 허리띠', priorityMods: ['생명력 최대치', '방어도', '원소 저항', '호신부 슬롯'], runeOrCore: '출혈/기절 방지 호신부', uniqueOptions: ["Ryslatha's Coil", 'Ingenuity'] },
      { slot: '플라스크 & 호신부', baseType: '궁극의 생명력 플라스크 + 마나 플라스크', priorityMods: ['즉시 회복 / 충전 증가'], runeOrCore: '—', uniqueOptions: ["Olroth's Resolve"] },
    ],
  },
];
