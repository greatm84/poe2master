import type { PassiveTreeData, TreeNode } from '../types';

function collectOverridePairs(
  overridePairs: Record<string, number> | never[] | undefined
): Array<[string, number]> {
  if (!overridePairs || Array.isArray(overridePairs) || typeof overridePairs !== 'object') {
    return [];
  }
  return Object.entries(overridePairs);
}

/**
 * Returns a passive-node map with class/ascendancy-specific overrides (`overridePairs` + `skillOverrides`)
 * applied strictly to display and stat fields (`name`, `nameEn`, `stats`, `koSummaries`).
 * Base structural fields (`id`, `gggId`, `skill`, `x`, `y`, node type flags) remain intact so that
 * graph navigation and `.build` export IDs stay 100% compatible with GGG's schema.
 */
export function resolveEffectiveTreeNodes(
  tree: PassiveTreeData,
  classId: string,
  ascendancyId?: string
): Record<string, TreeNode> {
  const skillOverrides = tree.skillOverrides;
  if (!skillOverrides || !Array.isArray(tree.classes)) {
    return tree.nodes;
  }

  const cls = tree.classes.find(
    (c) => String(c.name || '').toLowerCase() === String(classId || '').toLowerCase()
  );
  if (!cls) return tree.nodes;

  const pairEntries: Array<[string, number]> = collectOverridePairs(cls.overridePairs);
  if (ascendancyId && Array.isArray(cls.ascendancies)) {
    const asc = cls.ascendancies.find((a) => a.id === ascendancyId);
    if (asc) {
      pairEntries.push(...collectOverridePairs(asc.overridePairs));
    }
  }

  if (pairEntries.length === 0) return tree.nodes;

  const effective: Record<string, TreeNode> = { ...tree.nodes };
  let changed = false;
  // A variant such as Witch3b uses the base graph (Witch3) with its own stats.
  const variant=cls.ascendancies?.find(a=>a.id===ascendancyId);
  const graphIds=new Set(collectOverridePairs(variant?.overridePairs)
    .map(([id])=>tree.nodes[id]?.ascendancyId).filter(Boolean));
  if (ascendancyId && graphIds.size===1 && !graphIds.has(ascendancyId) &&
      !Object.values(tree.nodes).some(n=>n.ascendancyId===ascendancyId)) {
    for (const [id,n] of Object.entries(tree.nodes)) {
      if (graphIds.has(n.ascendancyId)) effective[id]={...n,ascendancyId};
    }
    changed=true;
  }

  for (const [baseId, ovId] of pairEntries) {
    const baseNode = effective[String(baseId)];
    const ov = skillOverrides[String(ovId)];
    if (!baseNode || !ov) continue;

    effective[String(baseId)] = {
      ...baseNode,
      name: ov.name || baseNode.name,
      nameEn: ov.nameEn || baseNode.nameEn,
      stats: ov.stats?.length ? ov.stats : baseNode.stats,
      koSummaries: ov.koSummaries?.length ? ov.koSummaries : baseNode.koSummaries,
      isClassOverridden: true,
    };
    changed = true;
  }

  return changed ? effective : tree.nodes;
}
