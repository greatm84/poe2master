import { syncAllData, CACHE_DIR } from '../server/syncService.mjs';
import { refreshEvidence } from '../server/recommendationSync.mjs';
import { rankBuilds } from '../server/recommendations.mjs';
import { refreshPlayers, loadPlayers } from '../server/playerExports.mjs';
import { checkSkillLinkSemantics, checkSupportCompatibility } from '../server/gemCompatibility.mjs';

console.log('=== PoE 2 Master Data Sync Starting ===');
const start = Date.now();
const result = await syncAllData({ force: true });
const evidence = await refreshEvidence(result,CACHE_DIR,{force:true});
const players=await refreshPlayers(result,CACHE_DIR,new AbortController().signal).catch(()=>loadPlayers(CACHE_DIR,result.meta.gameVersion));
for (const b of rankBuilds(result,evidence,players).filter(x=>x.recommendation.rank===1 && !x.recommendation.variant)) {
  console.log(b.classNameKo,b.buildTitleKo,b.recommendation.score);
}
const elapsed = ((Date.now() - start) / 1000).toFixed(2);

console.log(`Sync completed in ${elapsed}s`);
console.log('Game Version:', result.meta.gameVersion, '| Baseline Date:', result.meta.baselineDate, '| Upstream Latest:', result.meta.upstreamLatestDate);
console.log('Counts:', JSON.stringify(result.meta.counts));
console.log('Build Tree Connectivity & Gem Tier Validation:');

let tierErrors = 0;
for (const b of result.builds) {
  const v = b.treePath.validation;
  console.log(
    `  - ${b.classNameKo} (${b.ascendancyNameKo}): main=${v.mainPointCount}pts (connected=${v.mainConnected}), asc=${v.ascPointCount}pts (connected=${v.ascConnected})`
  );
  if (!v.mainConnected || v.mainPointCount < 100 || !v.ascConnected || v.ascPointCount < 6) {
    console.warn(`    WARNING: suboptimal connectivity/points for ${b.id}`);
  }

  for (const st of b.stages) {
    const br = st.bracket;
    for (const sl of st.skillLinks) {
      if (!sl.active.matched) {
        tierErrors++;
        console.error(`    [UNMATCHED ACTIVE] ${b.classNameKo} ${br.id}: ${sl.active.query}`);
      } else if (sl.sourceType === 'skill_gem' && (!sl.active.isCraftable || sl.active.craftingLevel < 1)) {
        tierErrors++;
        console.error(`    [UNCRAFTABLE/REMOVED ACTIVE] ${b.classNameKo} ${br.id}: ${sl.active.nameKo}`);
      } else if (sl.sourceType === 'skill_gem' && sl.active.reqCharLevel > br.maxLevel) {
        tierErrors++;
        console.error(
          `    [ACTIVE TIER EXCEEDS BRACKET] ${b.classNameKo} ${br.label} (max Lv.${br.maxLevel}): ${sl.active.nameKo} requires Lv.${sl.active.reqCharLevel} (Tier ${sl.active.craftingLevel})`
        );
      }
      const actGem = sl.active.id ? result.gems.byId?.[sl.active.id] : null;
      const supGemObjs = [];
      for (const sp of sl.supports) {
        const supGem = sp.id ? result.gems.byId?.[sp.id] : null;
        if (!sp.matched) {
          tierErrors++;
          console.error(`    [UNMATCHED SUPPORT] ${b.classNameKo} ${br.id}: ${sp.query}`);
        } else if (!sp.isCraftable || sp.craftingLevel < 1) {
          tierErrors++;
          console.error(`    [UNCRAFTABLE/REMOVED SUPPORT] ${b.classNameKo} ${br.id}: ${sp.nameKo}`);
        } else if (sp.craftingLevel > br.maxSupportTier) {
          tierErrors++;
          console.error(
            `    [SUPPORT TIER EXCEEDS BRACKET] ${b.classNameKo} ${br.label} (max SupTier ${br.maxSupportTier}): ${sp.nameKo} is Tier ${sp.craftingLevel}`
          );
        } else if (actGem && supGem) {
          supGemObjs.push(supGem);
          const compat = checkSupportCompatibility(actGem, supGem, {
            isInherent: sl.sourceType === 'item_inherent',
          });
          if (!compat.ok) {
            tierErrors++;
            console.error(
              `    [INCOMPATIBLE SUPPORT] ${b.id} ${br.id}: ${sl.active.nameKo} <- ${sp.nameKo}`
            );
          }
        }
      }
      if (actGem) {
        for (const msg of checkSkillLinkSemantics(actGem, supGemObjs)) {
          tierErrors++;
          console.error(`    [SEMANTIC CONFLICT] ${b.id} ${br.id} ${sl.active.nameKo}: ${msg}`);
        }
      }
    }
    for (const sp of st.spiritSetup) {
      const spGem = sp.id ? result.gems.byId?.[sp.id] : null;
      if (!sp.matched) {
        tierErrors++;
        console.error(`    [UNMATCHED SPIRIT] ${b.classNameKo} ${br.id}: ${sp.query}`);
      } else if (!sp.isCraftable || sp.craftingLevel < 1) {
        tierErrors++;
        console.error(`    [UNCRAFTABLE/REMOVED SPIRIT] ${b.classNameKo} ${br.id}: ${sp.nameKo}`);
      } else if (sp.reqCharLevel > br.maxLevel || sp.craftingLevel > br.maxSpiritTier) {
        tierErrors++;
        console.error(
          `    [SPIRIT TIER EXCEEDS BRACKET] ${b.classNameKo} ${br.label}: ${sp.nameKo} (Tier ${sp.craftingLevel}, ReqLv.${sp.reqCharLevel})`
        );
      }
      for (const sup of sp.supports || []) {
        const supGem = sup.id ? result.gems.byId?.[sup.id] : null;
        if (spGem && supGem) {
          const compat = checkSupportCompatibility(spGem, supGem, { isInherent: false });
          if (!compat.ok) {
            tierErrors++;
            console.error(
              `    [INCOMPATIBLE SPIRIT SUPPORT] ${b.id} ${br.id}: ${sp.nameKo} <- ${sup.nameKo}`
            );
          }
        }
      }
    }
  }
}

const removedCheck = result.gems.list.filter(
  (g) => ['중독 I', '중독 II', '중독 III', 'Poison I', 'Poison II', 'Poison III'].includes(g.nameKo) || ['Poison I', 'Poison II', 'Poison III'].includes(g.nameEn)
);
if (removedCheck.length > 0) {
  tierErrors += removedCheck.length;
  console.error('Found removed Poison I~III gems still in result.gems.list:', removedCheck.map((x) => x.nameKo));
}

const totalStages = result.builds.reduce((acc, b) => acc + b.stages.length, 0);
const classBuildCounts = {};
for (const b of result.builds) {
  classBuildCounts[b.classNameKo] = (classBuildCounts[b.classNameKo] || 0) + 1;
}
console.log('Builds per class:', Object.entries(classBuildCounts).map(([k, v]) => `${k}:${v}`).join(', '));
console.log(`Total gem match/tier errors across ${totalStages} stages (${result.builds.length} builds): ${tierErrors}`);
if (tierErrors > 0) {
  process.exitCode = 1;
}
