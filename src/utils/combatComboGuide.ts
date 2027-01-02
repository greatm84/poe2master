import type {
  BuildStage,
  ClassBuild,
  GemRecord,
  ResolvedAscendancySkill,
  ResolvedSkillLink,
} from '../types';

export interface DynamicComboInput {
  build: ClassBuild;
  stage: BuildStage;
  ownedSkillNames: string[];
  gems: GemRecord[];
  characterLevel: number;
  unlockedAscSkills?: ResolvedAscendancySkill[];
}

export interface ComboStep {
  skillNameKo: string;
  actionNote: string;
  phaseLabel: string;
  color: 'r' | 'g' | 'b' | 'w';
  isAscendancy?: boolean;
}

export interface DynamicComboResult {
  isFullStageKit: boolean;
  ownedCount: number;
  stageTotalCount: number;
  missingStageSkills: {
    nameKo: string;
    reqCharLevel: number;
    craftingLevel: number;
    role: string;
    color: string;
  }[];
  mappingSteps: ComboStep[];
  bossSteps: ComboStep[];
  synergyTips: string[];
  emptyFallbackHint: string | null;
}

const SETUP_SKILL_NAMES = new Set([
  '피뢰침',
  '화염 벽',
  '폭풍 보주',
  '서리 폭탄',
  '서리 방벽',
  '방어구 파괴자',
  '영구 결빙 볼트',
  '전염',
  '기름 유탄',
  '가스 유탄',
  '덩굴 화살',
  '맹독성 종양',
  '화산',
  '얽어매기',
  '뇌우',
  '칼날 도관',
  '대지 분리',
  '서리 구체',
  '폭풍의 종',
]);

const AOE_DETONATOR_NAMES = new Set([
  '시체 폭발',
  '폭발성 사격',
  '파편 탄환',
  '기폭',
  '얼음 폭발',
  '사술 폭발',
  '자성 포화',
  '그림자 추출',
]);

const PAYOFF_ROLE_RE = /보스|원콤|궁극|처형|폭발|기폭|청산|내리꽂기|일격/;

function normalizeColor(c?: string): 'r' | 'g' | 'b' | 'w' {
  if (c === 'r' || c === 'g' || c === 'b' || c === 'w') return c;
  return 'g';
}

// Keep optional carried skills out of automatic ownership and stage completion.
export function getCombatEngravings(build: ClassBuild, stage: BuildStage, combo: DynamicComboResult) {
  const links = new Map(stage.skillLinks.map(link => [link.active.nameKo, link]));
  const used = new Set([...combo.mappingSteps, ...combo.bossSteps]
    .filter(step => !step.isAscendancy).map(step => step.skillNameKo));
  const index = build.stages.findIndex(s => s.bracketId === stage.bracketId);
  const previous = build.stages.slice(0, index).reverse();
  for (const other of [...previous, ...build.stages.slice(index + 1)]) {
    for (const link of other.skillLinks) {
      const name = link.active.nameKo;
      if (used.has(name) && !links.has(name)) {
        links.set(name, {
          ...link,
          role: '직접 선택 · ' + link.role,
          supports: previous.includes(other) ? link.supports : [],
        });
      }
    }
  }
  return [...links.values()]
    .filter(link => link.sourceType !== 'item_inherent' && !link.active.isInherent)
    .sort((a, b) => (a.active.reqCharLevel ?? 1) - (b.active.reqCharLevel ?? 1));
}

export function buildDynamicCombatCombo({
  build,
  stage,
  ownedSkillNames,
  gems,
  characterLevel,
  unlockedAscSkills = [],
}: DynamicComboInput): DynamicComboResult {
  const ascByName = new Map<string, ResolvedAscendancySkill>();
  for (const sk of unlockedAscSkills) {
    if (sk?.nameKo) ascByName.set(sk.nameKo, sk);
  }

  const gemByNameKo = new Map<string, GemRecord>();
  for (const g of gems) {
    if (g.gemType === 'active' && !gemByNameKo.has(g.nameKo)) {
      gemByNameKo.set(g.nameKo, g);
    }
  }

  const linkByNameKo = new Map<string, ResolvedSkillLink>();
  for (const st of build.stages || []) {
    for (const sl of st.skillLinks || []) {
      if (!linkByNameKo.has(sl.active.nameKo)) {
        linkByNameKo.set(sl.active.nameKo, sl);
      }
    }
  }
  for (const sl of stage.skillLinks || []) {
    linkByNameKo.set(sl.active.nameKo, sl);
  }

  const uniqueOwned: string[] = [];
  const ownedSet = new Set<string>();
  for (const name of ownedSkillNames) {
    if ((linkByNameKo.has(name) || ascByName.has(name)) && !ownedSet.has(name)) {
      ownedSet.add(name);
      uniqueOwned.push(name);
    }
  }

  const stageSkillLinks = stage.skillLinks || [];
  const stageLinkByName = new Map<string, ResolvedSkillLink>();
  const replacedByMap = new Map<string, string>();
  for (const sl of stageSkillLinks) {
    stageLinkByName.set(sl.active.nameKo, sl);
    if (sl.replacedBySkill) {
      replacedByMap.set(sl.active.nameKo, sl.replacedBySkill);
    }
  }

  const isStageLinkSuperseded = (sl: ResolvedSkillLink): boolean => {
    const repName = sl.replacedBySkill;
    if (!repName) return false;
    const repLink = stageLinkByName.get(repName);
    if (!repLink) return false;
    return ownedSet.has(repName) || characterLevel >= (repLink.active.reqCharLevel ?? 1);
  };

  const effectiveStageLinks = stageSkillLinks.filter((sl) => !isStageLinkSuperseded(sl));
  const missingStageSkills = effectiveStageLinks
    .filter((sl) => !ownedSet.has(sl.active.nameKo))
    .map((sl) => ({
      nameKo: sl.active.nameKo,
      reqCharLevel: sl.active.reqCharLevel ?? 1,
      craftingLevel: Math.max(1, sl.active.craftingLevel ?? 1),
      role: sl.role,
      color: sl.active.color || 'g',
    }));

  const ownedStageCount = effectiveStageLinks.filter((sl) => ownedSet.has(sl.active.nameKo)).length;
  const isFullStageKit = effectiveStageLinks.length > 0 && missingStageSkills.length === 0;

  const supersededOwned: { nameKo: string; replacement: string }[] = [];
  const activeOwned: string[] = [];
  for (const nameKo of uniqueOwned) {
    if (stageLinkByName.get(nameKo)?.socketedIn) continue;
    const replacement = replacedByMap.get(nameKo);
    if (replacement && ownedSet.has(replacement)) {
      supersededOwned.push({ nameKo, replacement });
    } else {
      activeOwned.push(nameKo);
    }
  }
  const activeOwnedSet = new Set(activeOwned);

  if (activeOwned.length === 0) {
    const inherent =
      stageSkillLinks.find((sl) => sl.sourceType === 'item_inherent' || sl.active.isInherent)?.active
        .nameKo || stage.unusedBasicSkills?.[0]?.skillNameKo;
    return {
      isFullStageKit: false,
      ownedCount: ownedStageCount,
      stageTotalCount: effectiveStageLinks.length,
      missingStageSkills,
      mappingSteps: [],
      bossSteps: [],
      synergyTips: [],
      emptyFallbackHint: uniqueOwned.length
        ? '연결용 젬만 선택했습니다. 직접 사용하는 스킬도 체크하세요.'
        : inherent
        ? `현재 체크된 스킬 젬이 없습니다. 위 목록에서 보유 중인 스킬 젬을 체크하거나, 우선 무기 기본 스킬 [${inherent}]로 사냥하며 첫 미가공 스킬 젬을 각인하세요.`
        : '현재 체크된 스킬 젬이 없습니다. 위 목록에서 현재 보유 중인 스킬 젬을 체크하면 보유 조합에 맞는 실전 콤보를 바로 안내해 드립니다.',
    };
  }

  const getEngineTypes = (nameKo: string): Set<string> => {
    const out = new Set<string>();
    const g = gemByNameKo.get(nameKo);
    for (const ast of g?.activeSkillTypes || []) {
      for (const t of ast.types || []) out.add(t);
    }
    return out;
  };

  const getColor = (nameKo: string): 'r' | 'g' | 'b' | 'w' =>
    normalizeColor(linkByNameKo.get(nameKo)?.active.color || gemByNameKo.get(nameKo)?.color);

  const synergyTips: string[] = [];

  for (const { nameKo, replacement } of supersededOwned) {
    synergyTips.push(
      `[${replacement}]이(가) 확보되어 초반 임시 스킬 [${nameKo}]은(는) 콤보에서 자동 제외되었습니다. (정신력 부족 방지 — 스킬 창(G)에서 소환 수 0 또는 젬 제거 권장)`
    );
  }

  // Ready Stance & Buried Blades detection
  const stancePriority = ['피 묻은 칼날', '검투사의 기량', '모래 휩쓸기'];
  const stanceEnablers = uniqueOwned
    .filter((n) => getEngineTypes(n).has('EntersReadiedStance'))
    .sort((a, b) => {
      const ia = stancePriority.indexOf(a);
      const ib = stancePriority.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });

  const readiedConsumers = uniqueOwned.filter((n) => getEngineTypes(n).has('ReadiedSkill'));
  const nonCycloneReadied = readiedConsumers.filter((n) => n !== '회오리바람');

  if (readiedConsumers.length > 0 && stanceEnablers.length === 0) {
    if (nonCycloneReadied.length > 0) {
      synergyTips.push(
        '현재 준비 태세 진입 스킬(피 묻은 칼날·모래 휩쓸기)이 체크되어 있지 않습니다. 1등급 [피 묻은 칼날]을 각인해 키를 꾹 눌러 준비 태세를 밟고 사용하면 [충전 베기](연쇄 번개)·[대지 분리](다수 칼날) 화력이 크게 올라갑니다.'
      );
    }
  }

  // Classify each owned skill into 4 phases
  type Phase = 1 | 2 | 3 | 4;
  interface ClassifiedSkill {
    nameKo: string;
    phase: Phase;
    actionNote: string;
    phaseLabel: string;
    color: 'r' | 'g' | 'b' | 'w';
    isAscendancy?: boolean;
  }

  const forgeTriggers = ['실혈', '꿰기', '천공', '모래돌풍', '내장 적출'].filter((n) => ownedSet.has(n));

  const classified: ClassifiedSkill[] = activeOwned.map((nameKo) => {
    const ascSkill = ascByName.get(nameKo);
    if (ascSkill && ascSkill.usageMode === 'active') {
      const phase: Phase =
        ascSkill.comboPhase === 'buff'
          ? 1
          : ascSkill.comboPhase === 'setup'
          ? 2
          : ascSkill.comboPhase === 'payoff'
          ? 4
          : 3;

      if (nameKo === '폭풍이 치는 바다의 도관') {
        return {
          nameKo,
          phase,
          actionNote: '보스 앞에 먼저 투척 → 도관 타격 또는 화살·던진 창·석궁 볼트 통과 → 재사용해 회수',
          phaseLabel: '① 보스 시작 · 전직 설치',
          color: ascSkill.color,
          isAscendancy: true,
        };
      }
      if (nameKo === '녹아내린 신의 용광로') {
        return {
          nameKo,
          phase,
          actionNote: `보스·정예 조우 직후 1순위 투척 설치 → 근처에서 [${forgeTriggers.join('·') || '타격·강타'}]로 섬광·용암 분출 (종료 후 재사용 회수)`,
          phaseLabel: '① 보스 시작 · 전직 설치',
          color: ascSkill.color,
          isAscendancy: true,
        };
      }

      const phaseLabel =
        ascSkill.comboPhase === 'setup'
          ? '전직 설치·셋업'
          : ascSkill.comboPhase === 'buff'
          ? '전직 버프·징표'
          : '전직 연계 딜';
      return {
        nameKo,
        phase,
        actionNote: ascSkill.bossActionKo || ascSkill.mappingActionKo || '전직 스킬 시전',
        phaseLabel,
        color: ascSkill.color,
        isAscendancy: true,
      };
    }

    const types = getEngineTypes(nameKo);
    const link = linkByNameKo.get(nameKo);
    const role = link?.role || '';
    const policy = link?.levelUpPolicy;
    const color = getColor(nameKo);
    if (nameKo==='갈퀴질') return {nameKo,phase:3,color,phaseLabel:'출혈 부여',actionNote:ownedSet.has('피의 사냥')?'무리로 도약 · 출혈 소모 후 다시 사용':'무리로 도약해 출혈 유지'};
    if (build.id==='huntress-spiritwalker-rake' && nameKo==='철수') return {nameKo,phase:3,color,phaseLabel:'위치 조정',actionNote:'적에게 포위됐을 때 이탈용으로 사용'};
    if (build.id==='huntress-spiritwalker-rake' && nameKo==='신속한 공격') return {nameKo,phase:3,color,phaseLabel:'연타',actionNote:'가까운 단일 적에게 연속 공격'};
    if (nameKo==='피의 사냥') return {nameKo,phase:4,color,phaseLabel:'출혈 소모',actionNote:'혈액상실을 확인한 뒤 명중시켜 폭발'};
    if (nameKo==='짐승 길들이기') return {nameKo,phase:1,color,phaseLabel:'전투 전 준비',actionNote:'야수 포획 후 소환 · 전투 중 반복 사용 불필요'};

    if ((build.player || build.prediction) && link?.triggeredBy && (ownedSet.has(link.triggeredBy) ||
        stage.spiritSetup.some(g=>g.nameKo===link.triggeredBy))) {
      return {nameKo,phase:4,color,phaseLabel:'연결 발동',actionNote:link.triggeredBy+' 연결 시 자동 발동 · 조건 확인'};
    }
    if ((build.player || build.prediction) && types.has('HasReservation') && !types.has('CreatesMinion')) {
      return {nameKo,phase:1,color,phaseLabel:'상시 유지',actionNote:'정신력 여유 확인 후 한 번 활성화'};
    }
    if ((build.player || build.prediction) && types.has('Travel') && link!==stage.skillLinks[0]) {
      return {nameKo,phase:3,color,phaseLabel:'위치 조정',actionNote:'위험 지역 이탈용으로 남겨 두세요'};
    }

    // Persistent minions (keep above keep_low buff check and Detonator payoff check)
    if (types.has('Persistent') && types.has('CreatesMinion')) {
      if (nameKo === '해골 성직자') {
        return {
          nameKo,
          phase: 1,
          actionNote: '상시 소환 유지 (아군 해골 회복·부활 지원)',
          phaseLabel: '상시 소환 · 힐러',
          color,
        };
      }
      return {
        nameKo,
        phase: 3,
        actionNote:
          nameKo === '해골 방화범'
            ? '상시 소환 유지 (자동 화염 폭탄 포격)'
            : '상시 소환 유지 (자동 전투 지원)',
        phaseLabel: '상시 소환 · 주력 딜',
        color,
      };
    }

    // Phase 1: Buffs, Curses, Marks, Warcries, Ready Stance
    if (types.has('EntersReadiedStance')) {
      return {
        nameKo,
        phase: 1,
        actionNote: '키 꾹 눌러 준비 태세 진입',
        phaseLabel: '태세 진입',
        color,
      };
    }
    if (types.has('Warcry')) {
      return {
        nameKo,
        phase: 1,
        actionNote: '함성으로 다음 공격 강화',
        phaseLabel: '사전 함성',
        color,
      };
    }
    if (types.has('AppliesCurse')) {
      return {
        nameKo,
        phase: 1,
        actionNote: '저주 부여 (저항·방어 약화)',
        phaseLabel: '저주 부여',
        color,
      };
    }
    if (types.has('Mark')) {
      return {
        nameKo,
        phase: 1,
        actionNote: '보스·정예에 징표 부착',
        phaseLabel: '징표',
        color,
      };
    }
    if (
      types.has('EmpowersOtherSkill') ||
      (types.has('Buff') && !types.has('Channel') && !types.has('Attack') && !types.has('CanGainGlory')) ||
      (policy === 'keep_low' && !types.has('Detonator') && !types.has('Travel'))
    ) {
      return {
        nameKo,
        phase: 1,
        actionNote: '사전 버프 활성화',
        phaseLabel: '사전 버프',
        color,
      };
    }

    // Phase 4: Detonators, Payoffs, Boss finishers (check before Phase 2 for skills like Blade Plunge)
    if (nameKo === '칼날 내리꽂기') {
      return {
        nameKo,
        phase: 4,
        actionNote: '추가 1공격 시간 꾹 유지 → 프라임 폭발',
        phaseLabel: '보스 마무리',
        color,
      };
    }
    if (
      types.has('Detonator') ||
      types.has('Payoff') ||
      types.has('SkillConsumesFreeze') ||
      types.has('SkillConsumesBleeding') ||
      types.has('TargetsDestructibleCorpses') ||
      types.has('CanGainGlory') ||
      (PAYOFF_ROLE_RE.test(role) && !SETUP_SKILL_NAMES.has(nameKo) && policy !== 'priority_upgrade')
    ) {
      return {
        nameKo,
        phase: 4,
        actionNote:
          types.has('Detonator') || types.has('TargetsDestructibleCorpses') || AOE_DETONATOR_NAMES.has(nameKo)
            ? '설치물·상태이상 일괄 기폭'
            : '보스 딜 타임 집중 마무리',
        phaseLabel: '기폭·마무리',
        color,
      };
    }

    // Phase 2: Totems, Traps, Ground/Orb/Wall/Fissure/Gas setup
    if (
      SETUP_SKILL_NAMES.has(nameKo) ||
      types.has('SummonsTotem') ||
      types.has('ThrowsTrap') ||
      types.has('CreatesGroundEffect') ||
      types.has('CreatesFissure') ||
      types.has('CreatesBuriedBlades') ||
      types.has('Orb') ||
      types.has('Wall') ||
      types.has('CreatesGasCloud') ||
      types.has('Hazard')
    ) {
      let actionNote = '장판·오브 전개';
      if (types.has('SummonsTotem')) actionNote = '토템 설치 (자동 지원)';
      else if (types.has('ThrowsTrap')) actionNote = '덫 투척·설치';
      else if (nameKo === '대지 분리') actionNote = '균열 따라 매립 칼날 생성';
      else if (nameKo === '방어구 파괴자') actionNote = '방어구 완전 파괴 셋업';
      else if (nameKo === '영구 결빙 볼트' || nameKo === '기름 유탄' || nameKo === '전도성 유탄') {
        actionNote = '상태이상·노출 셋업';
      }
      return {
        nameKo,
        phase: 2,
        actionNote,
        phaseLabel: '설치·셋업',
        color,
      };
    }

    if ((build.player || build.prediction)) {
      const primary=link===stage.skillLinks[0];
      const actionNote=types.has('Channel')?'안전할 때 집중 유지 · 위험 시 중단':
        types.has('Cooldown')?'사용 가능할 때 시전 후 재사용 대기':
        types.has('Projectile')?'적 무리를 일렬로 두고 발사':types.has('Area')?'적이 모인 중심을 조준':
        types.has('Melee')?'접근 후 짧게 공격하고 이동':'공격 후 다음 무리로 이동';
      return {nameKo,phase:3,color,phaseLabel:primary?'주력 딜링':'보조 공격',actionNote};
    }

    // Phase 3: Main damage skill
    return {
      nameKo,
      phase: 3,
      actionNote:
        nameKo === '충전 베기' && stanceEnablers.length > 0
          ? '회전 베기 + 연쇄 번개 투사체'
          : nameKo === '회오리바람'
            ? '회전 이동하며 팩 정리'
            : '주력 공격·주문 반복',
      phaseLabel: '주력 딜링',
      color,
    };
  });

  // Build mapping & boss steps
  let mappingSteps: ComboStep[] = [];
  let bossSteps: ComboStep[] = [];

  const isSwordStanceFlow =
    stanceEnablers.length > 0 &&
    readiedConsumers.length > 0 &&
    (ownedSet.has('충전 베기') || ownedSet.has('대지 분리') || ownedSet.has('칼날 내리꽂기') || ownedSet.has('실혈') || ownedSet.has('천공'));

  if (isSwordStanceFlow) {
    const primaryStance = stanceEnablers[0];
    const stanceColor = getColor(primaryStance);

    // Mapping steps for Sword/Duelist builds
    for (const item of classified) {
      const asc = ascByName.get(item.nameKo);
      if (asc && asc.usageMode === 'active' && asc.useInMapping && asc.comboPhase !== 'payoff') {
        mappingSteps.push({
          skillNameKo: item.nameKo,
          actionNote: asc.mappingActionKo || item.actionNote,
          phaseLabel: item.phaseLabel,
          color: item.color,
          isAscendancy: true,
        });
      }
    }
    if (ownedSet.has('회오리바람')) {
      if (ownedSet.has('칼날 도관')) {
        mappingSteps.push({
          skillNameKo: '칼날 도관',
          actionNote: '전방 검기 장판 전개',
          phaseLabel: '설치·셋업',
          color: getColor('칼날 도관'),
        });
      }
      mappingSteps.push({
        skillNameKo: '회오리바람',
        actionNote: '회전 이동하며 팩 정리 (피/모래 태세 시 추가 파동)',
        phaseLabel: '주력 딜링',
        color: getColor('회오리바람'),
      });
    } else if (ownedSet.has('충전 베기')) {
      mappingSteps.push({
        skillNameKo: primaryStance,
        actionNote: '키 꾹 눌러 준비 태세 진입',
        phaseLabel: '태세 진입',
        color: stanceColor,
      });
      mappingSteps.push({
        skillNameKo: '충전 베기',
        actionNote: '회전 베기 + 연쇄 번개 투사체',
        phaseLabel: '주력 딜링',
        color: getColor('충전 베기'),
      });
    } else {
      // Bleed/Impale stance flow (e.g. 피 묻은 칼날 + 실혈/천공/대지 분리)
      mappingSteps.push({
        skillNameKo: primaryStance,
        actionNote: '키 꾹 눌러 준비 태세 진입',
        phaseLabel: '태세 진입',
        color: stanceColor,
      });
      for (const item of classified) {
        if (item.nameKo !== primaryStance && item.phase !== 4) {
          mappingSteps.push({
            skillNameKo: item.nameKo,
            actionNote: item.actionNote,
            phaseLabel: item.phaseLabel,
            color: item.color,
          });
        }
      }
    }

    // Boss steps for Sword/Duelist builds
    const pushedAscBossNames = new Set<string>();
    for (const item of classified) {
      if (item.nameKo === '폭풍이 치는 바다의 도관' || item.nameKo === '녹아내린 신의 용광로') {
        bossSteps.push({
          skillNameKo: item.nameKo,
          actionNote: item.actionNote,
          phaseLabel: item.phaseLabel,
          color: item.color,
          isAscendancy: true,
        });
        pushedAscBossNames.add(item.nameKo);
      }
    }
    for (const item of classified) {
      if (pushedAscBossNames.has(item.nameKo)) continue;
      const asc = ascByName.get(item.nameKo);
      if (asc && asc.usageMode === 'active' && (asc.comboPhase === 'setup' || asc.comboPhase === 'buff')) {
        bossSteps.push({
          skillNameKo: item.nameKo,
          actionNote: item.actionNote,
          phaseLabel: item.phaseLabel,
          color: item.color,
          isAscendancy: true,
        });
        pushedAscBossNames.add(item.nameKo);
      }
    }
    if (ownedSet.has('위협')) {
      bossSteps.push({
        skillNameKo: '위협',
        actionNote: '함성으로 적 위협·다음 근접 공격 충격파 강화',
        phaseLabel: '사전 함성',
        color: getColor('위협'),
      });
    }
    if (ownedSet.has('대지 분리') && ownedSet.has('충전 베기')) {
      bossSteps.push({
        skillNameKo: primaryStance,
        actionNote: '키 꾹 눌러 준비 태세 진입',
        phaseLabel: '태세 진입',
        color: stanceColor,
      });
      bossSteps.push({
        skillNameKo: '대지 분리',
        actionNote: '균열 경로 따라 매립된 칼날 다수 생성',
        phaseLabel: '칼날 매립',
        color: getColor('대지 분리'),
      });
      bossSteps.push({
        skillNameKo: primaryStance,
        actionNote: '다시 꾹 눌러 준비 태세 재진입',
        phaseLabel: '태세 재진입',
        color: stanceColor,
      });
      bossSteps.push({
        skillNameKo: '충전 베기',
        actionNote: '연쇄 번개로 매립된 칼날까지 동시 방전',
        phaseLabel: '연쇄 방전',
        color: getColor('충전 베기'),
      });
    } else {
      bossSteps.push({
        skillNameKo: primaryStance,
        actionNote: '키 꾹 눌러 준비 태세 진입',
        phaseLabel: '태세 진입',
        color: stanceColor,
      });
      for (const item of classified) {
        if (
          item.phase >= 2 &&
          item.phase <= 3 &&
          item.nameKo !== primaryStance &&
          !(ascByName.get(item.nameKo)?.usageMode === 'active' && ascByName.get(item.nameKo)?.comboPhase === 'setup')
        ) {
          bossSteps.push({
            skillNameKo: item.nameKo,
            actionNote: item.actionNote,
            phaseLabel: item.phaseLabel,
            color: item.color,
          });
        }
      }
    }
    for (const item of classified) {
      if (item.phase === 4) {
        bossSteps.push({
          skillNameKo: item.nameKo,
          actionNote: item.actionNote,
          phaseLabel: item.phaseLabel,
          color: item.color,
          isAscendancy: item.isAscendancy,
        });
      }
    }

    if (ownedSet.has('대지 분리') && ownedSet.has('충전 베기')) {
      synergyTips.push(
        `[${primaryStance}]를 꾹 눌러 준비 태세에 들어간 뒤 [대지 분리]를 쓰면 칼날이 여러 개 매립되며, 이어서 다시 준비 태세를 밟고 [충전 베기]를 날리면 연쇄 번개가 매립된 칼날들을 충전해 추가 번개를 뿜어냅니다.`
      );
    } else if (ownedSet.has('충전 베기')) {
      synergyTips.push(
        `[${primaryStance}]로 준비 태세를 먼저 밟아야 [충전 베기]가 단순 근접 1타 대신 회전 베기 + 연쇄 번개 투사체로 발동합니다.`
      );
    }
    if (ownedSet.has('칼날 내리꽂기')) {
      synergyTips.push(
        '[칼날 내리꽂기]는 바로 떼지 말고 추가 1공격 시간만큼 꾹 유지해 칼날이 강화(Prime)된 뒤 폭발시키세요. [흘려보내기(패링)] 후 [피 묻은 칼날]로 피 태세를 밟으면 피 웅덩이까지 추가 생성됩니다.'
      );
    }
  } else {
    // General 4-phase flow for all classes
    const phase1 = classified.filter((c) => c.phase === 1);
    const phase2 = classified.filter((c) => c.phase === 2);
    const phase3 = classified.filter((c) => c.phase === 3);
    const phase4 = classified.filter((c) => c.phase === 4);

    // Mapping: skip Mark/Boss-only warcries & boss-only ascendancy skills; keep quick setup + main + AoE detonators
    const shouldIncludeInMapping = (c: ClassifiedSkill) => {
      const asc = ascByName.get(c.nameKo);
      if (asc) return asc.usageMode === 'active' && asc.useInMapping;
      return true;
    };
    const mapP1 = phase1.filter((c) => shouldIncludeInMapping(c) && !getEngineTypes(c.nameKo).has('Mark'));
    const mapP2 = phase2.filter((c) => shouldIncludeInMapping(c) && c.nameKo !== '피뢰침').slice(0, 2);
    const mapP3 = phase3.filter(shouldIncludeInMapping);
    const mapP4 = phase4.filter((c) => shouldIncludeInMapping(c) && (
      ((build.player || build.prediction) && c.nameKo===stage.skillLinks[0]?.active.nameKo) ||
      AOE_DETONATOR_NAMES.has(c.nameKo) || ascByName.get(c.nameKo)?.useInMapping));

    const mapPool = [...mapP1, ...mapP2, ...mapP3, ...mapP4];
    mappingSteps = (mapPool.length > 0 ? mapPool : classified).map((c) => ({
      skillNameKo: c.nameKo,
      actionNote: ascByName.get(c.nameKo)?.mappingActionKo || c.actionNote,
      phaseLabel: c.phaseLabel,
      color: c.color,
      isAscendancy: c.isAscendancy,
    }));

    // Set up the thrown weapon before the attacks that interact with it.
    const opener=(s:ClassifiedSkill)=>s.isAscendancy && ['폭풍이 치는 바다의 도관','녹아내린 신의 용광로'].includes(s.nameKo);
    const bossOrder=[...phase1,...phase2,...phase3,...phase4];
    bossSteps = [...bossOrder.filter(opener), ...bossOrder.filter(c=>!opener(c))].map((c) => ({
      skillNameKo: c.nameKo,
      actionNote: (build.player || build.prediction) && ['주력 딜링','보조 공격'].includes(c.phaseLabel)
        ? (getEngineTypes(c.nameKo).has('Cooldown')?'재사용 대기 종료 후 빈틈에 사용':
          getEngineTypes(c.nameKo).has('Channel')?'보스 공격 직후 집중 · 다음 예고에 중단':'보스 공격을 피한 뒤 집중 공격 · 다음 예고에 이동')
        : c.actionNote,
      phaseLabel: c.phaseLabel,
      color: c.color,
      isAscendancy: c.isAscendancy,
    }));
  }

  // Fallback guard: never leave mappingSteps or bossSteps empty if owned skills exist
  if (mappingSteps.length === 0) {
    mappingSteps = classified.map((c) => ({
      skillNameKo: c.nameKo,
      actionNote: c.actionNote,
      phaseLabel: c.phaseLabel,
      color: c.color,
    }));
  }
  if (bossSteps.length === 0) {
    bossSteps = [...mappingSteps];
  }

  if ((build.player || build.prediction)) {
    const toggles=classified.filter(c=>c.phaseLabel==='상시 유지');
    if (toggles.length) {
      synergyTips.push('전투 전 한 번 활성화 · '+toggles.map(c=>c.nameKo).join(', ')+' (정신력이 부족하면 보유 체크에서 제외)');
      const manual=(step:ComboStep)=>step.phaseLabel!=='상시 유지';
      if (mappingSteps.some(manual)) mappingSteps=mappingSteps.filter(manual);
      if (bossSteps.some(manual)) bossSteps=bossSteps.filter(manual);
    }
  }

  // Class-specific helpful synergy tips based on checked gems
  if (ownedSet.has('피뢰침') && ownedSet.has('번개 화살')) {
    synergyTips.push('보스 발밑에 [피뢰침]을 2~3발 먼저 꽂아둔 뒤 [번개 화살]을 쏘면 연쇄 번개가 피뢰침에 꽂혀 광역 낙뢰가 터집니다.');
  }
  if (ownedSet.has('영구 결빙 볼트') && ownedSet.has('파편 탄환')) {
    synergyTips.push('[영구 결빙 볼트]로 적을 동결시킨 뒤 [파편 탄환]을 명중시키면 동결을 소모하며 강력한 파편 폭발이 발생합니다.');
  }
  if ((ownedSet.has('가스 유탄') || ownedSet.has('폭발 유탄')) && ownedSet.has('폭발성 사격')) {
    synergyTips.push('유탄을 먼저 던진 뒤 [폭발성 사격] 한 발을 쏘면 지연 시간 없이 즉시 동시 기폭됩니다.');
  }
  if (ownedSet.has('전염') && ownedSet.has('정수 흡수')) {
    synergyTips.push('[전염]을 먼저 건 적에게 [정수 흡수]를 맞추면 적 처치 시 두 지속 피해가 주변 무리로 함께 전이됩니다.');
  }
  if (ownedSet.has('서리 구체') && ownedSet.has('얼음 폭발')) {
    synergyTips.push('날아가는 [서리 구체] 위에서 [얼음 폭발]을 시전하면 구체를 터뜨려 더 넓은 냉기 폭발을 일으킵니다.');
  }
  if (activeOwnedSet.has('화염 벽') && activeOwnedSet.has('해골 방화범')) {
    synergyTips.push('[화염 벽]을 시전하면 [격노의 유령]이 자동 소환되어 돌진하고, [해골 방화범]의 화염 폭탄이 화염 벽을 통과하며 추가 화염 피해를 입힙니다.');
  }
  if (activeOwnedSet.has('화염 벽') && (activeOwnedSet.has('불꽃') || activeOwnedSet.has('전기불꽃') || activeOwnedSet.has('해골 저격수'))) {
    synergyTips.push('[화염 벽]을 먼저 깔고 그 너머로 투사체 스킬을 발사하면 화염 피해가 추가됩니다.');
  }

  // Ascendancy-granted skill operational tips
  if (ownedSet.has('폭풍이 치는 바다의 도관') && ascByName.has('폭풍이 치는 바다의 도관')) {
    synergyTips.push(
      '일반 무리는 주력기로 처리하세요. 정예·보스 앞에서는 도관을 먼저 던지세요. 도관을 직접 타격하면 살아 있는 도관이 나타나며, 화살·던진 창·석궁 볼트를 통과시키면 연쇄 번개가 발동합니다. 양손검 한 세트라면 투척 후 공격할 무기가 없을 때 즉시 회수하세요.'
    );
  }
  if (ownedSet.has('녹아내린 신의 용광로') && ascByName.has('녹아내린 신의 용광로')) {
    synergyTips.push(
      `사용 타이밍 — 일반 잡몹 팩은 주력기로 빠르게 밀고, 정예·보스 조우 직후 가장 먼저 [녹아내린 신의 용광로]를 보스 앞에 던져 설치하세요. 구체 근처에서 ${
        forgeTriggers.length
          ? `[${forgeTriggers.join('·')}] 등 타격·강타`
          : '타격·강타'
      }를 쓰면 섬광·용암 분출이 폭발합니다. 무기 운용: ① 무기 세트 II 전용 지정(가장 추천, 주무기 공격 차단 없음) · ② 쌍수 단일 세트(처치 후 재사용 회수) · ③ 양손 검 단일 세트(투척 중 공격 불가 주의 — 세트 II 여분 근접 무기 필수).`
    );
  }
  const unlockedPersistentAsc = unlockedAscSkills.filter((sk) => sk.usageMode === 'persistent');
  if (unlockedPersistentAsc.length > 0) {
    synergyTips.push(
      `전직 상시 유지 스킬(${unlockedPersistentAsc.map((s) => s.nameKo).join(', ')})은 단축키가 필요 없습니다. 스킬 창(G)에서 활성화 토글만 켜두세요.`
    );
  }

  return {
    isFullStageKit,
    ownedCount: ownedStageCount,
    stageTotalCount: effectiveStageLinks.length,
    missingStageSkills,
    mappingSteps,
    bossSteps,
    synergyTips,
    emptyFallbackHint: null,
  };
}
