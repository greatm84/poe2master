import assert from 'node:assert/strict';
import {deflateSync} from 'node:zlib';
import {readCachedData,parsePoe2dbGemsHtml,supportColor} from '../server/syncService.mjs';
import {collectPlayers,indexExports,parseExport} from '../server/playerExports.mjs';
import {rankBuilds} from '../server/recommendations.mjs';
import {discover} from '../server/discovery.mjs';
const state=await readCachedData();
const version=state.meta.gameVersion;
const season=version.split('.').slice(0,2).join('.');
const card='<section class="skill-group" id="ice-shot"><div class="build-card-body"><a href="https://www.youtube.com/watch?v=12345678901"></a><span class="build-card-tag--version-current">'+season+' Test</span><a href="https://poe.ninja/poe2/pob/sample"></a></div></section>';
const entries=indexExports(card,season);
assert.equal(entries.length,1);
assert.equal(indexExports(card,'0.0').length,0);
const nested=card.replace(season+' Test',season+'<span class="league-name"> Test</span>')
  .replace(/<a href="https:\/\/www.youtube.com[^<]+<\/a>/,'')
  .replace('poe.ninja/poe2/pob/sample','pobb.in/ABC_123');
assert.deepEqual(indexExports(nested,season),[{id:'pobbin-ABC_123',video:undefined,skill:'ice-shot'}]);
assert.equal(indexExports(nested.replace(season+'<',season+'1<'),season).length,0);
const monk=state.builds.find(b=>b.ascendancyNameEn==='Acolyte of Chayula');
const nodes=monk.treePath.orderedMainNodes;
const slots=['Weapon 1','Body Armour','Helmet','Gloves','Weapon 1 Swap'];
const xml=`<PathOfBuilding2>
<Build className="Monk" ascendClassName="Acolyte of Chayula" level="93" mainSocketGroup="1"/>
<Tree activeSpec="1"><Spec treeVersion="${season.replace('.','_')}" nodes="${nodes.join(',')}">
<WeaponSet1 nodes="${nodes[0]}"/><WeaponSet2 nodes="${nodes.at(-1)}"/></Spec></Tree>
<Skills activeSkillSet="1"><SkillSet id="1"><Skill enabled="true">
<Gem nameSpec="Ice Shot" level="20"/><Gem nameSpec="Rapid Attacks I"/><Gem enabled="false" nameSpec="Fire Attunement"/>
</Skill></SkillSet></Skills>
<Items activeItemSet="1">
${slots.map((s,i)=>`<Item id="${i+1}">Rarity: ${i===1?'UNIQUE':'RARE'}
${i===1?'Hyrri&apos;s Ire':'Test'}
Test base
Unique ID: ${String(i).repeat(64)}
Item Level: 85
Implicits: 0
+100 to maximum Life
</Item>`).join('')}
<ItemSet id="1" weaponSet="1">${slots.map((s,i)=>`<Slot itemId="${i+1}" name="${s}"/>`).join('')}</ItemSet>
</Items></PathOfBuilding2>`;
const parse=s=>parseExport(deflateSync(s).toString('base64url'),entries[0],season);
const row=parse(xml);
assert.equal(parse(xml.replaceAll('Unique ID:','Unknown:')),undefined);
assert.equal(parse(xml.replace('treeVersion="','treeVersion="99')),undefined);
assert.equal(row.nodes.includes(nodes.at(-1)),false);
assert.equal(row.nodes.includes(nodes[0]),true);
assert.equal(row.groups[0].gems.length,2);
assert.equal(Object.keys(row.gear).length,4);
const players={version,at:Date.now(),data:{records:[row]}};
const candidate=discover(state,players)[0];
assert.equal(candidate.stages[0].skillLinks[0].active.nameEn,'Ice Shot');
assert.equal(candidate.stages[0].skillLinks[0].supports[0].color,'g');
assert.equal(discover(state,{...players,version:'0.0'}).length,0);
// The directory label can describe the mechanic instead of the equipped skill.
const walker=state.builds.find(b=>b.ascendancyNameEn==='Spirit Walker');
const rake={...row,id:'pobbin-example',skill:'uncategorized',classId:walker.classId,asc:walker.ascendancyNameEn,
  nodes:[...walker.treePath.orderedMainNodes,...walker.treePath.orderedAscNodes],video:undefined,
  groups:[{primary:true,gems:[{name:'Rake'},{name:'Rapid Attacks I'},{name:'Open Wound'}]}]};
const inferred=rankBuilds(state,{version,guides:{value:{}}},{...players,data:{records:[rake]}}).find(b=>b.player);
assert.equal(inferred.buildTitleKo,'갈퀴질 · 스피릿 워커');
assert.equal(inferred.player.inferred,true);
assert.equal(inferred.player.url,'https://pobb.in/example');
assert.equal(inferred.recommendation.media,0);
assert.equal(inferred.treePath.orderedAscNodes.length,8);
const lich=state.builds.find(b=>b.ascendancyNameEn==='Lich');
const alt={...row,classId:'Witch',asc:'Abyssal Lich',
  nodes:[...lich.treePath.orderedMainNodes,...lich.treePath.orderedAscNodes]};
const [abyss]=discover(state,{...players,data:{records:[alt]}});
assert.equal(abyss.ascendancyId,'Witch3b');
assert.equal(abyss.treePath.orderedAscNodes.length,8);
assert.equal(abyss.treePath.ascStartId,lich.ascStartId);
assert.equal(discover(state,{...players,data:{records:[{...alt,nodes:rake.nodes}]}}).length,0);
assert.equal(discover(state,{...players,data:{records:[{...rake,groups:[{...rake.groups[0],primary:false}]}]}}).length,0);
const previous={records:Array.from({length:26},(_,i)=>({...row,id:'old'+i,fingerprint:'gear'+i}))};
const html=previous.records.map(r=>card.replace('/sample','/'+r.id)).join('')+nested+card;
const calls=[];
const fake=async url=>{
  calls.push(url);
  return new Response(url.endsWith('/monk')?html:deflateSync(xml).toString('base64url'));
};
const small={meta:state.meta,builds:[monk]};
const signal=new AbortController().signal;
const collected=await collectPlayers(small,previous,signal,fake);
assert.equal(collected.records.length,27);
assert(calls.includes('https://pobb.in/ABC_123/raw'));
assert.equal(collected.records.at(-1).aliases.length,1);
calls.length=0;
assert.equal((await collectPlayers(small,collected,signal,fake)).records.length,27);
assert.equal(calls.length,1,'known duplicate links must not consume the download budget');
const ranked=rankBuilds(state,{version,skills:{value:{IceShotPlayer:{base:350,ms:1000}}}},players);
const found=ranked.find(b=>b.player);
assert.ok(found.recommendation.sim.effects.some(x=>x.includes('추가 냉기')));
assert.equal(found.recommendation.sim.contributions[0].count,1);
assert.ok(found.recommendation.sim.contributions[0].delta>0);
assert.equal(found.recommendation.matching,1);
assert.ok(found.recommendation.rank<=3);
const sample='<figcaption><a class="gem_red" href="/kr/Fire_Attunement">화염 조율</a></figcaption>';
assert.equal(parsePoe2dbGemsHtml(sample,'support')[0].koName,'화염 조율');
assert.equal(supportColor({requirement_weights:{strength:100},color:'g'}),'r');
const supports=state.builds.flatMap(b=>b.stages.flatMap(s=>s.skillLinks.flatMap(l=>l.supports)));
assert.ok(supports.some(s=>s.nameKo==='화염 조율' && s.color==='r' && s.matched));
assert.ok(supports.every(s=>s.id && s.color===state.gems.byId[s.id].color));
const molten=state.builds.flatMap(b=>b.stages.flatMap(s=>s.skillLinks)).find(l=>l.active.nameKo==='녹아내린 용광로');
assert.deepEqual(molten.supports.slice(0,2).map(g=>g.color),['r','g']);
console.log('Discovery and gem tests passed · '+supports.length+' support links');
