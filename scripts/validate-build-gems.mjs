import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkSkillLinkSemantics, checkSupportCompatibility } from '../server/gemCompatibility.mjs';
import {
  BRACKET_PASSIVE_POINTS,
  computeStageSupportAttrReq,
  parseFixedNodeAttributes,
} from '../server/treePathRouter.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CACHE_DIR = path.resolve(__dirname, '../data/cache');

const [gemsData, builds, treeData] = await Promise.all([
  fs.readFile(path.join(CACHE_DIR, 'gems.json'), 'utf8').then(JSON.parse),
  fs.readFile(path.join(CACHE_DIR, 'builds-resolved.json'), 'utf8').then(JSON.parse),
  fs.readFile(path.join(CACHE_DIR, 'passive-tree.json'), 'utf8').then(JSON.parse),
]);

const baseByClass = {};
for (const c of treeData?.classes || []) {
  if (c?.name) {
    baseByClass[String(c.name).toLowerCase()] = {
      STR: c.base_str ?? 7,
      DEX: c.base_dex ?? 7,
      INT: c.base_int ?? 7,
    };
  }
}

function getTreeAvailAtPoints(build, pts) {
  const cur = { ...(baseByClass[String(build.classId || '').toLowerCase()] || { STR: 7, DEX: 7, INT: 7 }) };
  const ordered = build.treePath?.orderedMainNodes || [];
  const choices = build.treePath?.attributeChoices || {};
  const limit = Math.min(pts, ordered.length);
  for (let i = 0; i < limit; i++) {
    const id = String(ordered[i]);
    const node = treeData?.nodes?.[id];
    if (!node) continue;
    if (node.isGenericAttribute) {
      const c = choices[id];
      if (c && cur[c] !== undefined) cur[c] += 5;
    } else {
      const fx = parseFixedNodeAttributes(node);
      cur.STR += fx.STR;
      cur.DEX += fx.DEX;
      cur.INT += fx.INT;
    }
  }
  return cur;
}

let matchTierErrors = 0;
let engineErrors = 0;
let semanticErrors = 0;
let attrErrors = 0;
let totalStages = 0;

for (const b of builds) {
  for (const st of b.stages || []) {
    totalStages++;
    const br = st.bracket || {};

    for (const sl of st.skillLinks || []) {
      const actGem = sl.active?.id ? gemsData.byId?.[sl.active.id] : null;
      if (!sl.active?.matched || !actGem) {
        matchTierErrors++;
        console.error(`[UNMATCHED ACTIVE] ${b.id} (${br.id}): ${sl.active?.query}`);
      } else if (sl.sourceType === 'skill_gem' && (!sl.active.isCraftable || sl.active.craftingLevel < 1)) {
        matchTierErrors++;
        console.error(`[UNCRAFTABLE ACTIVE] ${b.id} (${br.id}): ${sl.active.nameKo}`);
      } else if (sl.sourceType === 'skill_gem' && sl.active.reqCharLevel > br.maxLevel) {
        matchTierErrors++;
        console.error(
          `[ACTIVE TIER EXCEEDS] ${b.id} (${br.id}): ${sl.active.nameKo} ReqLv.${sl.active.reqCharLevel} > ${br.maxLevel}`
        );
      }

      const supGemObjs = [];
      for (const sp of sl.supports || []) {
        const supGem = sp.id ? gemsData.byId?.[sp.id] : null;
        if (!sp.matched || !supGem) {
          matchTierErrors++;
          console.error(`[UNMATCHED SUPPORT] ${b.id} (${br.id}) ${sl.active?.nameKo}: ${sp.query}`);
          continue;
        }
        if (supGem.gemType !== 'support') {
          matchTierErrors++;
          console.error(`[NON-SUPPORT GEM] ${b.id} (${br.id}) ${sl.active?.nameKo}: ${sp.nameKo}`);
        } else if (!supGem.isCraftable || supGem.isLineage || supGem.craftingLevel < 1) {
          matchTierErrors++;
          console.error(`[UNCRAFTABLE/LINEAGE SUPPORT] ${b.id} (${br.id}) ${sl.active?.nameKo}: ${sp.nameKo}`);
        } else if (supGem.craftingLevel > br.maxSupportTier) {
          matchTierErrors++;
          console.error(
            `[SUPPORT TIER EXCEEDS] ${b.id} (${br.id}) ${sl.active?.nameKo}: ${sp.nameKo} T${supGem.craftingLevel} > T${br.maxSupportTier}`
          );
        }

        supGemObjs.push(supGem);
        if (actGem) {
          const compat = checkSupportCompatibility(actGem, supGem, {
            isInherent: sl.sourceType === 'item_inherent',
          });
          if (!compat.ok) {
            engineErrors++;
            console.error(
              `[ENGINE INCOMPATIBLE] ${b.id} (${br.id}) ${sl.active.nameKo} <- ${sp.nameKo}: ${compat.reason}`
            );
          }
        }
      }

      if (actGem) {
        const semConflicts = checkSkillLinkSemantics(actGem, supGemObjs);
        for (const msg of semConflicts) {
          semanticErrors++;
          console.error(`[SEMANTIC CONFLICT] ${b.id} (${br.id}) ${sl.active.nameKo}: ${msg}`);
        }
      }
    }

    for (const sp of st.spiritSetup || []) {
      const spGem = sp.id ? gemsData.byId?.[sp.id] : null;
      if (!sp.matched || !spGem) {
        matchTierErrors++;
        console.error(`[UNMATCHED SPIRIT] ${b.id} (${br.id}): ${sp.query}`);
      } else if (!sp.isCraftable || sp.craftingLevel < 1) {
        matchTierErrors++;
        console.error(`[UNCRAFTABLE SPIRIT] ${b.id} (${br.id}): ${sp.nameKo}`);
      } else if (sp.reqCharLevel > br.maxLevel || sp.craftingLevel > br.maxSpiritTier) {
        matchTierErrors++;
        console.error(
          `[SPIRIT TIER EXCEEDS] ${b.id} (${br.id}): ${sp.nameKo} T${sp.craftingLevel} ReqLv.${sp.reqCharLevel}`
        );
      }

      for (const sup of sp.supports || []) {
        const supGem = sup.id ? gemsData.byId?.[sup.id] : null;
        if (!sup.matched || !supGem) {
          matchTierErrors++;
          console.error(`[UNMATCHED SPIRIT SUPPORT] ${b.id} (${br.id}) ${sp.nameKo}: ${sup.query}`);
          continue;
        }
        if (supGem.craftingLevel > br.maxSupportTier) {
          matchTierErrors++;
          console.error(
            `[SPIRIT SUPPORT TIER EXCEEDS] ${b.id} (${br.id}) ${sp.nameKo}: ${sup.nameKo} T${supGem.craftingLevel} > T${br.maxSupportTier}`
          );
        }
        if (spGem) {
          const compat = checkSupportCompatibility(spGem, supGem, { isInherent: false });
          if (!compat.ok) {
            engineErrors++;
            console.error(
              `[ENGINE INCOMPATIBLE SPIRIT] ${b.id} (${br.id}) ${sp.nameKo} <- ${sup.nameKo}: ${compat.reason}`
            );
          }
        }
      }
    }

    const pts = BRACKET_PASSIVE_POINTS[st.bracketId] ?? 115;
    const avail = getTreeAvailAtPoints(b, pts);
    const req = computeStageSupportAttrReq(st);
    const summaryOk = st.supportAttributeSummary ? Boolean(st.supportAttributeSummary.ok) : true;
    if (!summaryOk || req.STR > avail.STR || req.DEX > avail.DEX || req.INT > avail.INT) {
      attrErrors++;
      console.error(
        `[SUPPORT ATTR DEFICIT] ${b.id} (${st.bracketId}, pts=${pts}): req={S:${req.STR},D:${req.DEX},I:${req.INT}} > avail={S:${avail.STR},D:${avail.DEX},I:${avail.INT}}`
      );
    }
  }
}

console.log(
  `Validated ${builds.length} builds / ${totalStages} stages: matchTierErrors=${matchTierErrors}, engineErrors=${engineErrors}, semanticErrors=${semanticErrors}, attrErrors=${attrErrors}`
);
if (matchTierErrors + engineErrors + semanticErrors + attrErrors > 0) {
  process.exitCode = 1;
}
