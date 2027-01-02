export interface SyncSourceMeta {
  label: string;
  sha: string;
  dateIso: string | null;
  dateKst: string | null;
  message: string;
}

export interface SyncHistoryItem {
  syncedAtKst: string;
  gameVersion: string;
  upstreamLatestDate: string;
  summary: string;
}

export interface ReferenceSite {
  name: string;
  url: string;
  category: string;
}

export interface MetaVersion {
  gameVersion: string;
  expansionName: string;
  baselineDate: string;
  upstreamLatestDate: string;
  lastSyncAtKst: string;
  sources: SyncSourceMeta[];
  counts: {
    treeNodes: number;
    treeEdges: number;
    releasedGems: number;
    activeGems: number;
    supportGems: number;
    spiritGems: number;
    uniques: number;
    builds: number;
  };
  referenceSites: ReferenceSite[];
  lastSyncDiff: string[];
  syncHistory: SyncHistoryItem[];
}

export interface LevelBracket {
  id: string;
  label: string;
  subLabel: string;
  minLevel: number;
  maxLevel: number;
  defaultLevel: number;
  mainPointsHint: string;
  ascPoints: number;
  supportSockets: number;
  maxSupportTier?: number;
  baseSpirit: number;
  campaignMilestone: string;
}

export interface ResolvedSupportGem {
  level?:number;
  query: string;
  id: string | null;
  nameEn: string;
  nameKo: string;
  color: 'r' | 'g' | 'b';
  craftingLevel?: number;
  reqCharLevel?: number;
  supportText: string;
  addsSpiritCost?: boolean;
  matched: boolean;
}

export interface ResolvedActiveGem {
  level?:number;
  query: string;
  id: string | null;
  nameEn: string;
  nameKo: string;
  color: 'r' | 'g' | 'b';
  craftingLevel: number;
  reqCharLevel?: number;
  isInherent?: boolean;
  tags: string[];
  matched: boolean;
}

export type GemLevelUpPolicy = 'priority_upgrade' | 'optional_upgrade' | 'keep_low' | 'item_level';

export interface ResolvedSkillLink {
  trial?:number;
  triggeredBy?: string;
  socketed?:ResolvedActiveGem[];
  role: string;
  sourceType?: 'item_inherent' | 'skill_gem';
  grantSourceKo?: string | null;
  levelUpPolicy?: GemLevelUpPolicy;
  levelUpBadgeKo?: string;
  levelUpNote?: string;
  replacedBySkill?: string;
  socketedIn?: string;
  active: ResolvedActiveGem;
  supports: ResolvedSupportGem[];
}

export type SpiritSupportPolicy = 'do_not_slot_yet' | 'optional' | 'recommended' | 'meta_skill';

export type BasicSkillSupportPolicy = 'do_not_slot' | 'skip_or_optional';

export interface ResolvedBasicSkillGuide {
  skillNameKo: string;
  nameEn?: string;
  color: 'r' | 'g' | 'b' | 'w';
  grantSourceKo: string;
  policy: BasicSkillSupportPolicy;
  badgeKo: string;
  reasonKo: string;
  optionalSupports: ResolvedSupportGem[];
}

export interface ResolvedSpiritGem {
  query: string;
  id: string | null;
  nameEn: string;
  nameKo: string;
  color: 'r' | 'g' | 'b';
  craftingLevel?: number;
  reqCharLevel?: number;
  cost: number;
  note: string;
  supportPolicy?: SpiritSupportPolicy;
  supportBadgeKo?: string;
  supportNote?: string;
  supports?: ResolvedSupportGem[];
  levelUpPolicy?: GemLevelUpPolicy;
  levelUpBadgeKo?: string;
  levelUpNote?: string;
  matched: boolean;
}

export interface AscendancyWeaponSetCase {
  titleKo: string;
  badgeKo: string;
  tone: 'recommended' | 'caution' | 'warning';
  detailKo: string;
}

export interface ResolvedAscendancySkill {
  nodeId: string;
  nodeNameKo: string;
  nodeNameEn?: string;
  trialTier: number;
  order: number;
  nameKo: string;
  nameEn?: string;
  color: 'r' | 'g' | 'b';
  usageMode: 'active' | 'persistent' | 'triggered';
  tagsKo: string[];
  cooldown?: string | null;
  cost?: string | null;
  descriptionKo?: string;
  subStatsKo?: string[];
  keybindGuideKo: string;
  comboPhase: 'setup' | 'buff' | 'payoff' | 'persistent' | 'triggered';
  useInMapping: boolean;
  mappingActionKo?: string;
  bossActionKo?: string;
  levelUpBadgeKo: string;
  levelUpNote: string;
  supportNoteKo?: string;
  supports: ResolvedSupportGem[];
  weaponSetGuide?: AscendancyWeaponSetCase[];
}

export interface SupportAttributeSummary {
  available: { STR: number; DEX: number; INT: number };
  required: { STR: number; DEX: number; INT: number };
  ok: boolean;
  passivePoints: number;
}

export interface BuildStage {
  equipment?:EquipmentSlotGuide[];
  minLevel?:number;
  useStarter?:boolean;
  bracketId: string;
  bracket?: LevelBracket;
  questFocus: string;
  skillLinks: ResolvedSkillLink[];
  spiritSetup: ResolvedSpiritGem[];
  unusedBasicSkills?: ResolvedBasicSkillGuide[];
  optionalBasic?: ResolvedSkillLink;
  ascendancySkills?: ResolvedAscendancySkill[];
  supportAttributeSummary?: SupportAttributeSummary;
  rotation: string;
  gearAdvice: string;
}

export interface UniqueDetail {
  requiredLevel?: number;
  name: string;
  nameKo?: string;
  baseType: string;
  baseTypeKo?: string;
  itemClass: string;
  itemClassKo?: string;
  mods: string[];
  matched: boolean;
}

export interface EquipmentSlotGuide {
  itemLevelReq?:number;
  originalBase?:string;
  originalMods?:string[];
  alternative?:string;
  available?:boolean;
  slot: string;
  baseType: string;
  priorityMods: string[];
  runeOrCore: string;
  uniqueOptions: string[];
  uniqueDetails: UniqueDetail[];
}

export interface NotableMilestone {
  id: string;
  order: number;
  recommendedLevel: number;
  name: string;
  nameEn?: string;
  type: 'notable' | 'keystone' | 'jewel';
  stats: string[];
  koSummaries: string[];
}

export interface TreeNodeChoiceOption {
  key: string;
  index: number;
  labelKo: string;
  labelEn?: string;
  grantedSkillKo?: string;
  grantedSkillEn?: string;
  descriptionKo?: string;
  stats: string[];
  unlockedNodeIds?: string[];
  unlockedNodeNamesKo?: string[];
}

export interface AscNodeChoiceGuide {
  nodeId: string;
  recommendedKey: string;
  recommendedIndex: number;
  recommendedLabelKo: string;
  recommendedLabelEn?: string;
  reasonKo: string;
  options: TreeNodeChoiceOption[];
}

export interface AscNotable {
  choiceOptions?: TreeNodeChoiceOption[];
  id: string;
  order: number;
  trialTier: number;
  name: string;
  nameEn?: string;
  stats: string[];
  choiceGuide?: AscNodeChoiceGuide;
}

export type AttributeChoice = 'STR' | 'DEX' | 'INT';

export interface AttributeNodeChoice {
  id: string;
  order: number;
  recommendedLevel: number;
  attr: AttributeChoice;
}

export interface BuildTreePath {
  added?:string[];
  skipped?:string[];
  startNodeId: string;
  ascStartId: string;
  ascendancyId: string;
  orderedMainNodes: string[];
  orderedAscNodes: string[];
  milestoneNotables: NotableMilestone[];
  ascNotables: AscNotable[];
  ascNodeChoices?: Record<string, AscNodeChoiceGuide>;
  ascendancyGrantedSkills?: Array<
    Pick<
      ResolvedAscendancySkill,
      | 'nodeId'
      | 'nodeNameKo'
      | 'nodeNameEn'
      | 'trialTier'
      | 'order'
      | 'nameKo'
      | 'nameEn'
      | 'color'
      | 'usageMode'
      | 'tagsKo'
      | 'cooldown'
      | 'cost'
      | 'descriptionKo'
      | 'subStatsKo'
    >
  >;
  attributeChoices?: Record<string, AttributeChoice>;
  attributeNodes?: AttributeNodeChoice[];
  validation: {
    mainPointCount: number;
    ascPointCount: number;
    mainConnected: boolean;
    ascConnected: boolean;
  };
}

export interface ClassBuild {
  progression?:{
    snapshot:BuildStage;
    steps:BuildStage[];
    schedule:{name:string;level?:number;condition?:string}[];
    supportSchedule:{name:string;color:string;level?:number;condition?:string}[];
  };
  player?:{ level:number; url:string; index:string; video?:string; inferred?:boolean; at:number };
  prediction?:{template:string; weapon:string; mana:number|null; cost:number; skills:number; tested:number; score:number; reasons:string[]};
  recommendation?: {
    samples:number; matching:number; playersAt?:number; playerStale:boolean; fallbackVideo:boolean; variant:boolean;
    excluded?:number; pending?:number;
    rank:number; score:number; usage:number; media:number; simulation:number; difference?:number[];
    league?:string; top:number; total?:number; share?:number; version:string; guideCount:number;
    partial:boolean; stale:boolean; metaAt?:number; guidesAt?:number; skillsAt?:number;
    sources:{meta:string; guides:string; skills:string};
    guide?:{videos:number; links:string[]; video?:string; url:string};
    sim:{skill:string; hit:number|null; pool:number; damage:number; speed:number; matched:number; supports:string[];
      contributions?:{name:string;nameKo:string;delta:number;count:number}[];
      gain:number; items:string[]; effects:string[]; conditional:string[]; alternatives:string[]; multiplier:number;
      profile?:{base:number;ms:number;dot?:boolean}};
  };
  id: string;
  classId: string;
  classNameKo: string;
  classNameEn: string;
  weaponTabKo?: string;
  attr: 'STR' | 'DEX' | 'INT' | 'STR/DEX' | 'DEX/INT' | 'STR/INT';
  isNew10: boolean;
  classIndex: number;
  startNodeId: string;
  ascendancyId: string;
  ascStartId: string;
  ascendancyNameKo: string;
  ascendancyNameEn: string;
  altAscendancyNote: string;
  archetypeBadgeKo?: string;
  tier: string;
  playstyleTags: string[];
  ratings?: {
    clear: number;
    boss: number;
    survival: number;
    starterFriendly: number;
  };
  buildTitleKo: string;
  buildTitleEn: string;
  attributePlan?: {
    weights: Record<AttributeChoice, number>;
    guideKo: string;
  };
  summaryKo: string;
  synergyPillars: { title: string; detail: string }[];
  stages: BuildStage[];
  equipmentSlots: EquipmentSlotGuide[];
  treePath: BuildTreePath;
}

export interface TreeNode {
  id: string;
  gggId?: string | null;
  skill?: number;
  name: string;
  nameEn?: string;
  ascendancyId: string | null;
  isAscendancyStart: boolean;
  isNotable: boolean;
  isKeystone: boolean;
  isJewelSocket: boolean;
  isMastery: boolean;
  isGenericAttribute: boolean;
  isChoiceNode?: boolean;
  isClassOverridden?: boolean;
  choiceOptions?: TreeNodeChoiceOption[];
  unlockEffectIds?: string[];
  isPlaceholder?: boolean;
  classStartIndex: number[] | null;
  hideConnection: boolean;
  x: number;
  y: number;
  stats: string[];
  koSummaries: string[];
}

// [u, v, orbit, orbitX, orbitY, ascId]
export type TreeEdge = [string, string, number, number | null, number | null, string | null];

export interface SkillOverrideNode {
  skill: number;
  gggId?: string | null;
  name: string;
  nameEn: string;
  stats: string[];
  koSummaries: string[];
}

export interface PassiveTreeData {
  bounds: { minX: number; minY: number; maxX: number; maxY: number };
  classes: {
    name: string;
    overridePairs?: Record<string, number> | never[];
    ascendancies: {
      id: string;
      name: string;
      overridePairs?: Record<string, number> | never[];
    }[];
  }[];
  nodes: Record<string, TreeNode>;
  edges: TreeEdge[];
  skillOverrides?: Record<string, SkillOverrideNode>;
}

export interface GemRecord {
  manaByTier?: (number|null)[];
  manaPerSecond?: boolean;
  costMultiplier?: number;
  id: string;
  nameEn: string;
  nameKo: string;
  gemType: 'active' | 'support' | 'spirit';
  color: 'r' | 'g' | 'b';
  craftingLevel: number;
  reqCharLevel?: number;
  isInherent?: boolean;
  grantSourceKo?: string | null;
  weaponTabKo?: string | null;
  craftingTypes: string[];
  tags: string[];
  tagsKo?: string[];
  supportText: string;
  supportTextEn?: string;
  isLineage: boolean;
  isMeta?: boolean;
  activeSkillTypes?: { key: string; types: string[]; minionTypes: string[] }[];
  requirementWeights: { strength: number; dexterity: number; intelligence: number };
  recommendedSupports: string[];
}

export interface UniqueRecord {
  name: string;
  nameKo?: string;
  baseType: string;
  baseTypeKo?: string;
  itemClass: string;
  itemClassKo?: string;
  mods: string[];
}

export interface SynergyAnalysisResponse {
  ok: boolean;
  score: number;
  grade: string;
  activeGem: {
    id: string;
    nameEn: string;
    nameKo: string;
    color: 'r' | 'g' | 'b';
    tagsKo: string[];
    craftingTypes: string[];
  };
  maxSupportSlots: number;
  baseSpiritBudget: number;
  estimatedSpiritCost: number;
  attributeBalance: { str: number; dex: number; int: number };
  supportEvaluations: {
    id: string;
    nameEn: string;
    nameKo: string;
    color: 'r' | 'g' | 'b';
    status: 'official_synergy' | 'tag_synergy' | 'compatible' | 'warning';
    isOfficialRec: boolean;
    sharedTags: string[];
    supportText: string;
    conflicts: string[];
  }[];
  spiritEvaluations: {
    id: string;
    nameEn: string;
    nameKo: string;
    estimatedCost: number;
    synergyTags: string[];
  }[];
  uniqueEvaluations: {
    name: string;
    nameKo?: string;
    baseType: string;
    itemClass: string;
    matchedTags: string[];
    mods: string[];
  }[];
  recommendedMissingSupports: { id: string; nameEn: string; nameKo: string; color: 'r' | 'g' | 'b' }[];
  warnings: string[];
}

export type QuestRewardCategory =
  | 'passive'
  | 'spirit'
  | 'resistance'
  | 'stat'
  | 'choice'
  | 'ascendancy'
  | 'utility';

export interface ActQuestGroup {
  id: string;
  actNumber: number;
  shortLabelKo: string;
  titleKo: string;
  titleEn: string;
  levelRangeLabel: string;
  minLevel: number;
  maxLevel: number;
}

export interface ActQuestChoiceOption {
  labelKo: string;
  effectKo: string;
  recommendedForAttrs: string[];
  noteKo: string;
}

export interface ActQuestItem {
  id: string;
  actId: string;
  actNumber: number;
  zoneLevel: number;
  areaKo: string;
  areaEn: string;
  questOrTargetKo: string;
  questOrTargetEn: string;
  rewardCategory: QuestRewardCategory;
  priority: 'essential' | 'recommended';
  rewardLabelKo: string;
  passivePoints: number;
  spiritBonus: number;
  ascPoints: number;
  howToKo: string;
  isChoice?: boolean;
  isRespecable?: boolean;
  choices?: ActQuestChoiceOption[];
  nextAreaKo?: string;
  nextAreaEn?: string;
  nextReasonKo?: string;
  fromAreasKo?: string[];
  fromAreasEn?: string[];
  fromReasonKo?: string;
}

export interface ActQuestGuideData {
  acts: ActQuestGroup[];
  items: ActQuestItem[];
  totals: {
    totalPassivePoints: number;
    totalSpirit: number;
    totalAscPoints: number;
    totalItems: number;
  };
}
