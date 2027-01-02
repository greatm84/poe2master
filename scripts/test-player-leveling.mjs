import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CACHE_DIR,readCachedData } from '../server/syncService.mjs';
import { LEVEL_BRACKETS as brackets } from '../server/buildDefinitions.mjs';
import { discover } from '../server/discovery.mjs';
import { isAscendancyPathConnected, rerouteAscendancyFromCache, routeBuildTree } from '../server/treePathRouter.mjs';
import { checkSupportCompatibility,checkSkillLinkSemantics } from '../server/gemCompatibility.mjs';
import { createLevelGuide,stageAt,pointsAt,grantedSockets } from '../src/utils/playerLeveling.mjs';
import { resolveEffectiveTreeNodes } from '../src/utils/passiveTreeOverrides.ts';

const state=await readCachedData();
const {tree,gems,uniques}=state;
{
  for(const id of ['huntress-spiritwalker-frost','huntress-spiritwalker-rake']){
    const walker=state.builds.find(b=>b.id===id);
    const expected=['45228','39887','37769','62743','21519','765','5733','56489'];
    assert.deepEqual(walker.treePath.orderedAscNodes,expected);
    assert.equal(isAscendancyPathConnected(tree,walker.treePath),true);
    assert.equal(isAscendancyPathConnected(tree,{...walker.treePath,orderedAscNodes:['28254','5733']}),false);
    assert.deepEqual(rerouteAscendancyFromCache(tree,walker,gems).orderedAscNodes,expected);
    const raw=Object.fromEntries(Object.entries(tree.nodes)
      .filter(([id,n])=>id===walker.startNodeId || n.ascendancyId===walker.ascendancyId)
      .map(([id,n])=>[id,{...n,id:n.gggId,out:[]}]));
    for (const [a,b] of tree.edges) if (raw[a] && raw[b]) raw[a].out.push(b);
    assert.deepEqual(routeBuildTree(raw,walker).orderedAscNodes,expected);
    assert.equal(walker.treePath.ascNotables[0].name,'자연의 질서');
    assert.match(walker.stages.find(s=>s.bracketId==='act2').questFocus,/자연의 질서.*토성파괴자/);
    for (const stage of walker.stages) {
      const bear=stage.ascendancySkills.find(s=>s.nodeId==='62743');
      assert.equal(bear.trialTier,2);
      assert.equal(bear.order,4);
    }
  }
}
const players=await fs.readFile(CACHE_DIR+'/player-exports.json','utf8').then(JSON.parse).catch(()=>null);
const records=discover(state,players);
if (!records.length) {
  // Exercise the generator even on a fresh checkout without live exports.
  for (const b of state.builds) records.push({...b,player:{level:90},stages:[b.stages.at(-1)]});
}
const adjacency=new Map();
for (const [a,b] of tree.edges) for (const [u,v] of [[a,b],[b,a]]) {
  if (!adjacency.has(u)) adjacency.set(u,new Set());
  adjacency.get(u).add(v);
}
const vite=await createServer({server:{middlewareMode:true,hmr:false},optimizeDeps:{noDiscovery:true},appType:'custom'});
let tested=0,uniqueCount=0;
try {
  const {manaTarget}=await vite.ssrLoadModule('/src/components/GemInvestment.tsx');
  const {buildDynamicCombatCombo}=await vite.ssrLoadModule('/src/utils/combatComboGuide.ts');
  const example={manaByTier:[5,8,12,20]};
  assert.equal(manaTarget(example,1,4,1,12).tier,3);
  assert.equal(manaTarget(example,1,4,1.2,12).tier,2);
  assert.ok(manaTarget(example,2,4,1,5).exceeded);
  assert.equal(manaTarget(undefined,1,4,1,8).cost,null);
  assert.ok(gems.list.some(g=>g.manaByTier?.length===20));
  assert.ok(gems.list.some(g=>g.costMultiplier>100));
  const {generatePoe2BuildFile}=await vite.ssrLoadModule('/src/utils/poe2BuildExporter.ts');
  const panels=await Promise.all(['SkillGemLinksPanel','EquipmentGuidePanel','PassiveTreeCanvas'].map(async name=>
    (await vite.ssrLoadModule('/src/components/'+name+'.tsx'))[name]));
  const shadow=state.builds.find(b=>b.id==='shadow-infiltrator-trap').stages[0];
  assert.equal(shadow.skillLinks.find(l=>l.active.nameKo==='파편 덫').sourceType,'item_inherent');
  assert.equal(shadow.skillLinks.find(l=>l.active.nameKo==='화염 덫').active.reqCharLevel,14);
  assert.ok(shadow.unusedBasicSkills.some(s=>s.skillNameKo==='단검 찌르기' && s.optionalSupports.length));
  assert.ok(shadow.spiritSetup.some(g=>g.nameKo==='바람의 무희' && g.supportPolicy==='optional'));
  assert.ok(!gems.list.some(g=>g.isCraftable && g.gemType==='support' && /^중독( I)?$/.test(g.nameKo)));
  for (const cls of ['Witch','Duelist']) {
    const effective=resolveEffectiveTreeNodes(tree,cls);
    const changed=Object.keys(tree.classes.find(c=>c.name===cls).overridePairs).filter(id=>effective[id]?.isClassOverridden);
    assert.ok(changed.length);
    for (const id of changed) assert.equal(effective[id].gggId,tree.nodes[id].gggId);
  }
  const cyclone=gems.list.find(g=>g.nameEn==='Cyclone');
  assert.ok(cyclone.manaPerSecond);
  assert.equal(manaTarget(cyclone,7,9,1,16).tier,7);
  assert.deepEqual([26,35,36,63,64,89,90].map(grantedSockets),[2,2,3,3,4,4,5]);
  const duel=state.builds.find(b=>b.id==='duelist-maa-cyclone');
  assert.equal(stageAt(duel,21,brackets[1]).skillLinks[0].active.nameKo,'충전 베기');
  assert.equal(stageAt(duel,22,brackets[1]).skillLinks[0].active.nameKo,'회오리바람');
  const conduit='폭풍이 치는 바다의 도관';
  const checkConduit=(build,stage)=>{
    const sk=stage.ascendancySkills.find(a=>a.nameKo===conduit);
    assert.equal(sk.supports.length,2);
    assert.ok(sk.weaponSetGuide.length>=3);
    const ownedSkillNames=[...stage.skillLinks.map(l=>l.active.nameKo),conduit];
    const combo=buildDynamicCombatCombo({build,stage,ownedSkillNames,gems:gems.list,characterLevel:26,unlockedAscSkills:[sk]});
    assert.ok(!combo.mappingSteps.some(x=>x.skillNameKo===conduit));
    assert.equal(combo.bossSteps[0].skillNameKo,conduit);
  };
  checkConduit(duel,duel.stages[1]);
  const rendered=renderToStaticMarkup(createElement(panels[0],{build:duel,stage:duel.stages[2],gems:gems.list,characterLevel:33,ascTier:1}));
  assert.match(rendered,/예상 마나 .* \/ 초/);
  assert.match(rendered,/눈 덮인 봉우리의 폭풍/);
  for (const original of records) {
    const build=createLevelGuide(original,tree,gems.byId,brackets,uniques.list);
    const path=build.treePath;
    assert.equal(build.stages.length,5);
    assert.equal(build.progression.snapshot,original.stages.at(-1));
    for (const [root,order] of [[path.startNodeId,path.orderedMainNodes],[path.ascStartId,path.orderedAscNodes]]) {
      const used=new Set([root]);
      for (const id of order) {
        assert.ok(!used.has(id) && !tree.nodes[id].hideConnection);
        assert.ok([...adjacency.get(id)].some(neighbor=>used.has(neighbor)),build.id+' disconnected '+id);
        used.add(id);
      }
    }
    assert.ok(path.orderedAscNodes.length<=8);
    const goal=build.progression.schedule[0];
    if (goal.trial) {
      const trialStage=tier=>stageAt(createLevelGuide(original,tree,gems.byId,brackets,uniques.list,{level:95,tier}),95,brackets.at(-1));
      assert.ok(trialStage(0).useStarter);
      assert.equal(trialStage(goal.trial).skillLinks[0].active.nameKo,goal.name);
    }
    if (build.treePath.ascNotables.some(n=>n.trialTier===1 && n.choiceGuide?.recommendedLabelKo===conduit))
      checkConduit(build,stageAt(build,26,brackets[1]));
    for (let level=1;level<=95;level++) {
      const br=brackets.find(b=>level>=b.minLevel && level<=b.maxLevel);
      const stage=stageAt(build,level,br);
      assert.equal(stage.bracketId,br.id);
      assert.ok(stage.skillLinks.length>0);
      assert.ok(pointsAt(path.orderedMainNodes.length,level)<=path.orderedMainNodes.length);
      if (goal.level && level>=goal.level && level===95) assert.equal(stage.skillLinks[0].active.nameKo,goal.name);
      if (goal.level && level<goal.level) assert.ok(stage.useStarter);
      for (const link of [...stage.skillLinks,...stage.spiritSetup,...(stage.optionalBasic?[stage.optionalBasic]:[])]) {
        const active=link.active||link;
        assert.ok(active.reqCharLevel<=level,build.id+' '+active.nameKo);
        const linked=link.supports.map(g=>gems.byId[g.id]);
        if (link.sourceType==='item_inherent') assert.ok(linked.length+(link.socketed?.length||0)<=grantedSockets(level));
        assert.ok(linked.length+(link.socketed?.length||0)<=br.supportSockets);
        for (const sup of linked) {
          assert.ok(sup.isCraftable && sup.reqCharLevel<=level && sup.craftingLevel<=br.maxSupportTier);
          assert.ok(checkSupportCompatibility(gems.byId[active.id],sup,{isInherent:gems.byId[active.id].isInherent}).ok);
        }
        assert.equal(checkSkillLinkSemantics(gems.byId[active.id],linked).length,0);
      }
      for (const eq of stage.equipment) for (const item of eq.uniqueDetails) {
        if (level===95) uniqueCount++;
        if (!item.requiredLevel || level<item.requiredLevel) {
          assert.ok(!eq.available && !eq.uniqueOptions.length && eq.alternative);
          assert.equal(eq.baseType,eq.alternative);
        }
      }
      tested++;
      if (![1,95].includes(level)) continue;
      const name=stage.skillLinks[0].active.nameKo;
      const combo=ownedSkillNames=>buildDynamicCombatCombo({build,stage,ownedSkillNames,gems:gems.list,characterLevel:level});
      assert.ok(combo([]).emptyFallbackHint);
      const solo=combo([name]);
      for (const steps of [solo.mappingSteps,solo.bossSteps]) {
        assert.ok(steps.length && steps.every(s=>s.skillNameKo===name),name);
      }
      const props={build,tree,brackets,level,characterLevel:level,activeBracket:br,stage,gems:gems.list,
        mainPointsAllocated:pointsAt(path.orderedMainNodes.length,level),ascPointsAllocated:level===1?0:path.orderedAscNodes.length};
      if (records.indexOf(original)<5) for (const panel of panels) assert.ok(renderToStaticMarkup(createElement(panel,props)).length);
      const html=renderToStaticMarkup(createElement(panels[0],{...props,ownedSkills:[name]}));
      assert.match(html,/일반 사냥 \(매핑\)/);
      assert.match(html,/정예 · 보스전/);
      assert.match(html,/직접 각인할 미세공 스킬 젬/);
      if (stage.optionalBasic) assert.ok(html.includes(stage.optionalBasic.active.nameKo));
      const result=generatePoe2BuildFile({...props,mode:level===1?'current':'staged',customAttrChoices:{},
        activeMainOrder:path.orderedMainNodes.slice(0,props.mainPointsAllocated),activeAscOrder:path.orderedAscNodes.slice(0,props.ascPointsAllocated)});
      for (const skill of result.file.skills) {
        const start=skill.level_interval?.[0] || level;
        for (const gem of [skill,...(skill.support_skills||[])]) assert.ok(gems.byId[gem.id].reqCharLevel<=start);
      }
    }
  }
  console.log('Level guides passed',records.length,'builds',tested,'level checks',uniqueCount,'unique slots');
} finally { await vite.close(); }
