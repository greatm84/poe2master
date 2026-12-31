import {
  AttributeChoice,
  BuildStage,
  ClassBuild,
  EquipmentSlotGuide,
  LevelBracket,
  PassiveTreeData,
  TreeNode,
} from '../types';
import { resolveEffectiveTreeNodes } from './passiveTreeOverrides';
import { grantedSockets, pointLevel, stageAt } from './playerLeveling.mjs';

export type BuildExportMode = 'staged' | 'full_static' | 'current';

export type LevelInterval = [number, number];

export interface Poe2BuildPassive {
  id: string;
  weapon_set?: number;
  level_interval?: LevelInterval;
  additional_text?: string;
}

export interface Poe2BuildSupport {
  id: string;
  level_interval?: LevelInterval;
  additional_text?: string;
}

export interface Poe2BuildSkill {
  id: string;
  level_interval?: LevelInterval;
  additional_text?: string;
  support_skills?: Poe2BuildSupport[];
}

export interface Poe2BuildInventorySlot {
  inventory_id: OfficialInventoryId;
  unique_name?: string;
  level_interval?: LevelInterval;
  additional_text?: string;
}

export type OfficialInventoryId =
  | 'Weapon1'
  | 'Offhand1'
  | 'Weapon2'
  | 'Offhand2'
  | 'Helm1'
  | 'BodyArmour1'
  | 'Gloves1'
  | 'Boots1'
  | 'Amulet1'
  | 'Belt1'
  | 'Ring1'
  | 'Ring2'
  | 'Flask1'
  | 'Flask2'
  | 'Charm1'
  | 'Charm2'
  | 'Charm3';

export interface Poe2BuildFile {
  name: string;
  author: string;
  description: string;
  ascendancy: string;
  passives: Poe2BuildPassive[];
  skills: Poe2BuildSkill[];
  inventory_slots: Poe2BuildInventorySlot[];
}

export interface BuildExportStats {
  mainNodes: number;
  ascNodes: number;
  passiveEntries: number;
  skillEntries: number;
  inventorySlots: number;
  skippedNodes: number;
  stageCount: number;
}

export interface BuildExportResult {
  file: Poe2BuildFile;
  json: string;
  filename: string;
  stats: BuildExportStats;
}

export interface GenerateBuildFileParams {
  tree: PassiveTreeData;
  build: ClassBuild;
  brackets: LevelBracket[];
  activeBracket: LevelBracket | undefined;
  characterLevel: number;
  activeMainOrder: string[];
  activeAscOrder: string[];
  customAttrChoices: Record<string, AttributeChoice>;
  mode: BuildExportMode;
  isSandboxCustomized?: boolean;
}

export const OFFICIAL_INVENTORY_IDS: ReadonlySet<string> = new Set<OfficialInventoryId>([
  'Weapon1',
  'Offhand1',
  'Weapon2',
  'Offhand2',
  'Helm1',
  'BodyArmour1',
  'Gloves1',
  'Boots1',
  'Amulet1',
  'Belt1',
  'Ring1',
  'Ring2',
  'Flask1',
  'Flask2',
  'Charm1',
  'Charm2',
  'Charm3',
]);

export function mapEquipmentSlotToInventoryIds(
  slotLabel: string
): Array<{ inventoryId: OfficialInventoryId; suffixNote?: string }> {
  const label = (slotLabel || '').trim();
  if (label.startsWith('무기')) {
    return [{ inventoryId: 'Weapon1' }];
  }
  if (label.startsWith('보조무기')) {
    return [{ inventoryId: 'Offhand1' }];
  }
  if (label === '투구') {
    return [{ inventoryId: 'Helm1' }];
  }
  if (label === '갑옷') {
    return [{ inventoryId: 'BodyArmour1' }];
  }
  if (label === '장갑') {
    return [{ inventoryId: 'Gloves1' }];
  }
  if (label === '장화') {
    return [{ inventoryId: 'Boots1' }];
  }
  if (label === '목걸이') {
    return [{ inventoryId: 'Amulet1' }];
  }
  if (label === '허리띠') {
    return [{ inventoryId: 'Belt1' }];
  }
  if (label==='반지 1') return [{inventoryId:'Ring1'}];
  if (label==='반지 2') return [{inventoryId:'Ring2'}];
  if (label==='반지 3') return [];
  if (label.startsWith('반지')) {
    const suffixNote = label.includes('3슬롯')
      ? '리추얼리스트 전직 시 3번째 반지 슬롯에도 동일한 우선 옵션 적용'
      : undefined;
    return [
      { inventoryId: 'Ring1', suffixNote },
      { inventoryId: 'Ring2', suffixNote },
    ];
  }
  if (label === '플라스크 & 호신부') {
    return [{ inventoryId: 'Flask1' }, { inventoryId: 'Charm1' }];
  }
  return [];
}

function getRecommendedLevelForMainOrder(order: number): number {
  return Math.min(95, Math.max(2, Math.round(1 + order / 1.22)));
}

function formatAttributeChoiceMarkup(attr: AttributeChoice): string {
  if (attr === 'STR') return '<red>{힘 +5 선택 추천}';
  if (attr === 'DEX') return '<green>{민첩 +5 선택 추천}';
  return '<blue>{지능 +5 선택 추천}';
}

function getNodeSummaryLine(node: TreeNode): string {
  if (node.koSummaries && node.koSummaries.length > 0) {
    return node.koSummaries.slice(0, 2).join(' · ');
  }
  if (node.stats && node.stats.length > 0) {
    return node.stats.slice(0, 2).join(' / ');
  }
  return '';
}

function formatPassiveNote(params: {
  build: ClassBuild;
  node: TreeNode;
  order: number;
  isAsc: boolean;
  attrChoice: AttributeChoice | null;
}): string {
  const { build, node, order, isAsc, attrChoice } = params;

  if (isAsc) {
    const trialTier = Math.max(1, Math.min(4, Math.ceil(order / 2)));
    const choiceGuide = build.treePath.ascNodeChoices?.[node.id];
    if (choiceGuide) {
      return `${trialTier}차 시련 (#${order}P) · <green>{추천 선택: ${choiceGuide.recommendedLabelKo}}\n${choiceGuide.reasonKo}`;
    }
    const summary = getNodeSummaryLine(node);
    return `${trialTier}차 시련 (#${order}P) · <orange>{${node.name || '전직 노드'}}${summary ? `\n${summary}` : ''}`;
  }

  const recLv = build.progression ? pointLevel(order) : getRecommendedLevelForMainOrder(order);
  if (node.isGenericAttribute && attrChoice) {
    return `#${order}P (권장 Lv.${recLv}) ${formatAttributeChoiceMarkup(attrChoice)}`;
  }

  if (node.isKeystone || node.isNotable || node.isJewelSocket) {
    const summary = getNodeSummaryLine(node);
    return `#${order}P (권장 Lv.${recLv}) · <yellow>{${node.name || '핵심 노드'}}${summary ? `\n${summary}` : ''}`;
  }

  return `#${order}P (권장 Lv.${recLv})`;
}

function extractStageSkills(stage: BuildStage, levelInterval?: LevelInterval): Poe2BuildSkill[] {
  const seenSkillIds = new Set<string>();
  const skills: Poe2BuildSkill[] = [];
  const stageReqLvByName = new Map<string, number>();
  for (const l of stage.skillLinks || []) {
    if (l.active?.nameKo) {
      stageReqLvByName.set(l.active.nameKo, l.active.reqCharLevel ?? 1);
    }
  }

  for (const link of stage.skillLinks || []) {
    const activeId = link.active?.id;
    if (!activeId || !activeId.startsWith('Metadata/') || seenSkillIds.has(activeId)) continue;
    seenSkillIds.add(activeId);

    let skillInterval = levelInterval;
    if (levelInterval && link.replacedBySkill) {
      const repReqLv = stageReqLvByName.get(link.replacedBySkill);
      if (repReqLv !== undefined && repReqLv > levelInterval[0]) {
        skillInterval = [levelInterval[0], Math.min(levelInterval[1], repReqLv - 1)];
      }
    }

    const noteParts: string[] = [];
    if (link.role) noteParts.push(`<yellow>{[${link.role}]}`);
    if (link.levelUpBadgeKo) noteParts.push(link.levelUpBadgeKo);
    if (link.grantSourceKo) noteParts.push(link.grantSourceKo);

    const seenSupIds = new Set<string>();
    const supports: Poe2BuildSupport[] = [];
    for (const sup of link.supports || []) {
      if (!sup.id || !sup.id.startsWith('Metadata/') || seenSupIds.has(sup.id)) continue;
      seenSupIds.add(sup.id);
      const supEntry: Poe2BuildSupport = { id: sup.id };
      if (sup.nameKo) supEntry.additional_text = sup.nameKo;
      supports.push(supEntry);
    }

    const entry: Poe2BuildSkill = { id: activeId };
    if (skillInterval) entry.level_interval = skillInterval;
    if (noteParts.length > 0) entry.additional_text = noteParts.join(' · ');
    if (supports.length > 0) entry.support_skills = supports;
    skills.push(entry);
  }

  for (const sp of stage.spiritSetup || []) {
    const spId = sp.id;
    if (!spId || !spId.startsWith('Metadata/') || seenSkillIds.has(spId)) continue;
    seenSkillIds.add(spId);

    const noteParts: string[] = [sp.cost ? `<cyan>{[정신력 ${sp.cost}]}` : '<cyan>{정신력 확인}'];
    if (sp.supportBadgeKo) noteParts.push(sp.supportBadgeKo);
    if (sp.note) noteParts.push(sp.note);

    const seenSupIds = new Set<string>();
    const supports: Poe2BuildSupport[] = [];
    for (const sup of sp.supports || []) {
      if (!sup.id || !sup.id.startsWith('Metadata/') || seenSupIds.has(sup.id)) continue;
      seenSupIds.add(sup.id);
      const supEntry: Poe2BuildSupport = { id: sup.id };
      if (sup.nameKo) supEntry.additional_text = sup.nameKo;
      supports.push(supEntry);
    }

    const entry: Poe2BuildSkill = { id: spId };
    if (levelInterval) entry.level_interval = levelInterval;
    if (noteParts.length > 0) entry.additional_text = noteParts.join(' · ');
    if (supports.length > 0) entry.support_skills = supports;
    skills.push(entry);
  }

  return skills;
}

function formatSlotGuideText(guide: EquipmentSlotGuide, suffixNote?: string): string {
  const lines: string[] = [];
  if (guide.baseType) {
    lines.push(`<yellow>{${guide.slot}} — ${guide.baseType}`);
  } else {
    lines.push(`<yellow>{${guide.slot}}`);
  }

  if (guide.priorityMods && guide.priorityMods.length > 0) {
    lines.push('');
    lines.push('<grey>{우선 옵션}');
    guide.priorityMods.forEach((mod, idx) => {
      lines.push(`${idx + 1}. ${mod}`);
    });
  }

  if (guide.runeOrCore) {
    lines.push('');
    lines.push(`<green>{룬/코어:} ${guide.runeOrCore}`);
  }

  const uniqueNames = (guide.uniqueOptions || []).filter(Boolean);
  if (uniqueNames.length > 0) {
    lines.push(`<orange>{추천 고유:} ${uniqueNames.join(', ')}`);
  }

  if (suffixNote) {
    lines.push('');
    lines.push(`<blue>{참고:} ${suffixNote}`);
  }

  return lines.join('\n');
}

function buildInventorySlots(equipmentSlots: EquipmentSlotGuide[]): Poe2BuildInventorySlot[] {
  const byId = new Map<OfficialInventoryId, Poe2BuildInventorySlot>();

  for (const guide of equipmentSlots || []) {
    const targets = mapEquipmentSlotToInventoryIds(guide.slot);
    for (const { inventoryId, suffixNote } of targets) {
      if (!OFFICIAL_INVENTORY_IDS.has(inventoryId)) continue;
      const text = formatSlotGuideText(guide, suffixNote);
      const existing = byId.get(inventoryId);
      if (existing) {
        existing.additional_text = existing.additional_text
          ? `${existing.additional_text}\n\n---\n${text}`
          : text;
      } else {
        byId.set(inventoryId, {
          inventory_id: inventoryId,
          additional_text: text,
        });
      }
    }
  }

  return Array.from(byId.values());
}

function sanitizeFilenameSegment(raw: string): string {
  const cleaned = String(raw || 'build')
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return cleaned || 'build';
}

export function generatePoe2BuildFile(params: GenerateBuildFileParams): BuildExportResult {
  const {
    tree,
    build,
    brackets,
    activeBracket,
    characterLevel,
    activeMainOrder,
    activeAscOrder,
    customAttrChoices,
    mode,
    isSandboxCustomized = false,
  } = params;

  const getAttrChoice = (nodeId: string): AttributeChoice | null =>
    customAttrChoices[nodeId] || build.treePath.attributeChoices?.[nodeId] || null;

  const startNodeId = build.treePath.startNodeId;
  const ascStartId = build.treePath.ascStartId;
  const effectiveNodes = resolveEffectiveTreeNodes(tree, build.classId, build.ascendancyId);

  const passives: Poe2BuildPassive[] = [];
  const skills: Poe2BuildSkill[] = [];
  const uniqueMainIds = new Set<string>();
  const uniqueAscIds = new Set<string>();
  let skippedNodes = 0;
  let stageCount = 1;

  const appendPassiveNodes = (
    nodeIds: string[],
    isAsc: boolean,
    levelInterval?: LevelInterval
  ) => {
    const seenInScope = new Set<string>();
    let order = 0;
    for (const nodeId of nodeIds) {
      if (nodeId === startNodeId || nodeId === ascStartId) continue;
      if (seenInScope.has(nodeId)) continue;
      seenInScope.add(nodeId);
      order += 1;

      const node = effectiveNodes[nodeId];
      if (!node || !node.gggId) {
        skippedNodes += 1;
        continue;
      }

      if (isAsc) uniqueAscIds.add(nodeId);
      else uniqueMainIds.add(nodeId);

      const entry: Poe2BuildPassive = { id: node.gggId };
      if (levelInterval) entry.level_interval = levelInterval;
      entry.additional_text = formatPassiveNote({
        build,
        node,
        order,
        isAsc,
        attrChoice: !isAsc && node.isGenericAttribute ? getAttrChoice(nodeId) : null,
      });
      passives.push(entry);
    }
  };

  if (mode === 'staged') {
    const stages = build.progression?.steps ?? build.stages ?? [];
    stageCount = stages.length;

    // Emit the entire connected passive path once without level_interval so
    // in-game Build Planner never truncates the path at bracket boundaries or
    // duplicates node IDs across intervals. Each node's additional_text retains
    // its #orderP (권장 Lv.X) and +5 attribute recommendation.
    appendPassiveNodes(build.treePath.orderedMainNodes, false);
    appendPassiveNodes(build.treePath.orderedAscNodes, true);

    stages.forEach((stage, idx) => {
      const br = stage.bracket || brackets.find((b) => b.id === stage.bracketId);
      const isLast = idx === stages.length - 1;
      const minLv = br ? br.minLevel : idx === 0 ? 1 : 69;
      const maxLv = isLast ? 100 : br ? br.maxLevel : 100;
      const interval: LevelInterval = build.progression
        ? [stage.minLevel ?? minLv, (stages[idx+1]?.minLevel ?? 101)-1] : [minLv, maxLv];

      skills.push(...extractStageSkills(stage, interval));
    });
  } else if (mode === 'full_static') {
    stageCount = 1;
    appendPassiveNodes(build.treePath.orderedMainNodes, false);
    appendPassiveNodes(build.treePath.orderedAscNodes, true);
    const endgameStage = build.stages?.[build.stages.length - 1];
    if (endgameStage) {
      skills.push(...extractStageSkills(endgameStage));
    }
  } else {
    stageCount = 1;
    appendPassiveNodes(activeMainOrder, false);
    appendPassiveNodes(activeAscOrder, true);
    const curStage = stageAt(build,characterLevel,activeBracket) || build.stages[0];
    if (curStage) {
      const unlocked=(g:{reqCharLevel?:number})=>(g.reqCharLevel??1)<=characterLevel;
      const currentLinks=curStage.skillLinks.filter(l=>unlocked(l.active)).map(l=>{
        const limit=l.sourceType==='item_inherent'?grantedSockets(characterLevel):(curStage.bracket?.supportSockets ?? activeBracket?.supportSockets ?? 2);
        return {...l,supports:l.supports.filter(unlocked).slice(0,Math.max(0,limit-(l.socketed?.length||0)))};
      });
      const spiritSetup=curStage.spiritSetup.filter(unlocked).map(g=>({...g,supports:g.supports?.filter(unlocked)}));
      skills.push(...extractStageSkills({...curStage,skillLinks:currentLinks,spiritSetup}));
    }
  }

  const guideSlots=mode==='current' ? stageAt(build,characterLevel,activeBracket)?.equipment :
    mode==='full_static' ? build.progression?.steps.at(-1)?.equipment :
    build.progression?.steps[0]?.equipment?.map(slot=>{
      const u=slot.uniqueDetails[0];
      return {...slot,runeOrCore:'',uniqueOptions:u?[u.nameKo || u.name] : [],
        baseType:(slot.alternative || slot.baseType)+(u?' → '+(u.requiredLevel?'Lv.'+u.requiredLevel:'레벨 확인')+' '+(u.nameKo||u.name):'')};
    });
  const inventorySlots = buildInventorySlots(guideSlots ?? build.equipmentSlots ?? []);

  const pillarLines = (build.synergyPillars || []).map((p) => `- ${p.title}: ${p.detail}`);
  const descriptionParts = [
    build.summaryKo,
    pillarLines.length > 0 ? `\n핵심 시너지\n${pillarLines.join('\n')}` : '',
    build.attributePlan?.guideKo ? `\n능력치 가이드: ${build.attributePlan.guideKo}` : '',
  ].filter(Boolean);

  const name =
    mode === 'staged'
      ? `[PoE2Master] ${build.classNameKo} · ${build.buildTitleKo} (Lv.1~100)`
      : mode === 'full_static'
      ? `[PoE2Master] ${build.classNameKo} · ${build.buildTitleKo} (엔드게임)`
      : `[PoE2Master] ${build.classNameKo} · ${build.buildTitleKo} (Lv.${characterLevel}${
          isSandboxCustomized ? ' 커스텀' : ''
        })`;

  const modeSuffix =
    mode === 'staged'
      ? 'staged'
      : mode === 'full_static'
      ? 'endgame'
      : `lv${characterLevel}${isSandboxCustomized ? '_custom' : ''}`;

  const file: Poe2BuildFile = {
    name,
    author: 'PoE 2 Master Dashboard',
    description: descriptionParts.join('\n').trim(),
    ascendancy: build.ascendancyId,
    passives,
    skills,
    inventory_slots: inventorySlots,
  };

  return {
    file,
    json: JSON.stringify(file, null, 2),
    filename: `PoE2_${sanitizeFilenameSegment(build.id)}_${modeSuffix}.build`,
    stats: {
      mainNodes: uniqueMainIds.size,
      ascNodes: uniqueAscIds.size,
      passiveEntries: passives.length,
      skillEntries: skills.length,
      inventorySlots: inventorySlots.length,
      skippedNodes,
      stageCount,
    },
  };
}

export function downloadPoe2BuildFile(result: BuildExportResult): void {
  const blob = new Blob([result.json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = result.filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
