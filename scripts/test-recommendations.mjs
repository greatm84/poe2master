import assert from 'node:assert/strict';
import { mkdtemp, unlink, rmdir } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { readCachedData } from '../server/syncService.mjs';
import { rankBuilds, sources, parseGuides, parseMeta, skillProfiles } from '../server/recommendations.mjs';
import { refreshEvidence, readEvidence } from '../server/recommendationSync.mjs';
import { evaluateGear } from '../server/uniqueSimulation.mjs';
import { createDashboardServer } from '../server/index.mjs';

const state=await readCachedData();
const version=state.meta.gameVersion;
const season=version.split('.').slice(0,2).join('.');
const league={leagueBuilds:[{category:0,hardcore:false,frozen:false,status:0,total:1000,leagueName:'Test',
  statistics:[{class:'Deadeye',percentage:20},{class:'Titan',percentage:5}]}]};
const html='<title>Builds for '+season+', meta</title><li><a class="bm-row__name" href="/builds/meta/lightning-arrow-deadeye">Lightning Arrow</a><span>YouTube <!-- -->4</span><a href="https://maxroll.gg/poe2/planner/abc"></a><a href="https://mobalytics.gg/poe-2/builds/test"></a><a href="https://maxroll.gg.example.org/bad"></a></li>';
assert.throws(()=>parseGuides(html,'99.5'));
assert.throws(()=>parseMeta({leagueBuilds:[]}));
assert.equal(parseGuides(html,version)['lightning-arrow-deadeye'].links.length,2);
const raw={LightningArrowPlayer:{cast_time:1000,stat_sets:[{per_level:{20:{damage_multiplier:250}}}]}};
const profiles=skillProfiles(raw,state.gems);
assert.equal(profiles.LightningArrowPlayer.base,250);
const dir=await mkdtemp(path.join(os.tmpdir(),'poe-recommend-'));
try {
  let calls=0;
  const request=async url=>{
    calls++;
    if (url===sources.meta) return Response.json(league);
    if (url===sources.guides) return new Response(html);
    if (url===sources.version) return new Response(version);
    if (url===sources.skills) return Response.json(raw);
    throw Error('Unexpected URL');
  };
  const e=await refreshEvidence(state,dir,{request});
  const before=calls;
  await refreshEvidence(state,dir,{request});
  assert.equal(calls,before);
  const ranked=rankBuilds(state,e);
  assert.equal(ranked.filter(b=>!b.prediction).length,state.builds.length);
  for (const id of new Set(ranked.map(b=>b.classId))) {
    const recs=ranked.filter(b=>b.classId===id).map(b=>b.recommendation);
    assert.equal(recs[0].rank,1);
    for (const [i,r] of recs.entries()) {
      assert.ok(r.score>=0 && r.score<=100 && (!i || r.score<=recs[i-1].score));
      assert.ok(Math.abs(r.score-r.usage-r.media-r.simulation)<1e-6);
      assert.ok(r.simulation<=50 && r.simulation>=0);
    }
  }
  const la=ranked.find(b=>b.stages.at(-1).skillLinks[0].active.nameEn==='Lightning Arrow').recommendation;
  assert.equal(la.usage,30);
  assert.equal(la.media,20);
  assert.equal(la.rank,1);
  assert.ok(la.sim.hit>0 && la.sim.gain>0);
  assert.equal(ranked.find(b=>b.ascendancyNameEn==='Titan').recommendation.usage,15);
  const newState={...state,meta:{gameVersion:'99.9'}};
  assert.deepEqual(await readEvidence(dir,'99.9'),{});
  assert.ok(rankBuilds(newState,e).every(b=>b.recommendation.partial && b.recommendation.media===10 && !b.recommendation.metaAt));
  const failed=await refreshEvidence(state,dir,{request:async()=>new Response('',{status:503}),force:true});
  assert.ok(failed.meta.stale && failed.guides.stale && failed.skills.stale);
} finally {
  await unlink(path.join(dir,'recommendation-sources.json')).catch(()=>{});
  await rmdir(dir);
}

const ctx={damage:0,speed:0,life:0,lifePct:0,defence:0,matched:0,profile:{base:100,ms:1000},damageTypes:new Set(['피해'])};
function testHit(tags,...items) {
  return evaluateGear(items.map(mod=>({nameKo:'Test',mods:[mod]})),{...ctx,tags:new Set(tags)}).hit;
}
const slam='직접 사용하는 강타 스킬이 추가 여진 유발';
assert.equal(testHit(['slam','attack'],slam),150);
for (const t of ['totem','trap','trigger','minion']) assert.equal(testHit(['slam',t],slam),100);
assert.equal(testHit(['spell'],'주문 피해 50% 증폭','주문 피해 50% 증폭'),225);
assert.equal(testHit(['attack'],'주문 피해 50% 증폭'),100);
const globe='생명력 최대치 100당 비-집중 유지 스킬로 주는 주문 피해 7% 증가';
assert.equal(testHit(['spell'],globe,'생명력 최대치 +1000'),310);
assert.equal(testHit(['spell','channelling'],globe),100);
const server=await createDashboardServer({port:0,checkForUpdates:false});
try {
  const boot=await (await fetch(server.url+'/api/bootstrap')).json();
  assert.ok(boot.ok && boot.builds.filter(b=>!b.player && !b.prediction).length===state.builds.length && boot.builds.every(b=>b.recommendation?.version===version));
  for (const id of new Set(state.builds.map(x=>x.classId))) {
    const group=boot.builds.filter(x=>x.classId===id);
    assert.deepEqual(group.slice(0,3).map(b=>b.recommendation.rank),[1,2,3]);
    assert.equal(new Set(group.slice(0,3).map(b=>b.ascendancyId+b.stages.at(-1).skillLinks[0].active.id)).size,3);
  }
} finally {
  await server.close();
}
console.log('Recommendation tests passed · '+state.builds.length+' builds');
