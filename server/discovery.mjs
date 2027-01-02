import { normLookupKey as key } from './localizationKo.mjs';
import { LEVEL_BRACKETS } from './buildDefinitions.mjs';
import { isSacredUnity } from './treePathRouter.mjs';

const slots={'Weapon 1':'무기','Weapon 2':'보조무기',Helmet:'투구','Body Armour':'갑옷',Gloves:'장갑',Boots:'장화',
  Amulet:'목걸이','Ring 1':'반지 1','Ring 2':'반지 2','Ring 3':'반지 3',Belt:'허리띠'};

function makeGem(g,raw) {
  if (g?.nameEn?.includes('{0}') && /^(Companion|Spectre): /.test(raw.name)) {
    g={...g,nameEn:raw.name,nameKo:raw.name.replace(/^Companion:/,'반려수 ·').replace(/^Spectre:/,'망령 ·')};
  }
  return {id:g?.id || null,query:raw.name,nameEn:g?.nameEn || raw.name,nameKo:g?.nameKo || raw.name,
    color:g?.color || 'w',level:raw.level,craftingLevel:g?.craftingLevel,reqCharLevel:g?.reqCharLevel,
    tags:g?.tags || [],tagsKo:g?.tagsKo || [],isCraftable:g?.isCraftable,matched:!!g};
}

function extractLinks(row,gems) {
  const links=[],spiritSetup=[];
  const find=g=>gems.byId[g.id] || gems.byNormKey[key(g.name)];
  for (const group of row.groups) {
    const [first,...rest]=group.gems;
    const skill=find(first);
    if (skill?.gemType==='support' || !first.name) continue;
    const titleMatch=key(row.skill).includes(key(first.name)) ||
      (!!skill?.nameEn && key(row.skill)===key(skill.nameEn));
    const triggered=rest.filter(x=>find(x)?.gemType==='active' && key(row.skill).includes(key(x.name)))
      .sort((a,b)=>b.name.length-a.name.length)[0];
    const supports=rest.filter(x=>find(x)?.gemType==='support' || x.id?.includes('SupportGem')).map(x=>makeGem(find(x),x));
    const active=makeGem(skill,first);
    if (triggered) links.push({active:makeGem(find(triggered),triggered),supports,triggeredBy:active.nameKo,priority:40,sourceType:'skill_gem',role:'발동'});
    if (skill?.gemType==='spirit' && !titleMatch) {
      spiritSetup.push({...active,supports,note:'공개 PoB',cost:0});
      continue;
    }
    const primary=group.primary && supports.length>=2 && skill?.gemType==='active' &&
      skill.tags?.some(t=>['attack','spell','minion'].includes(t)) &&
      !skill.tags.some(t=>['curse','aura','buff','meta'].includes(t));
    const priority=(titleMatch?20:0)+(primary?6:0)+supports.length;
    const socketed=rest.filter(x=>!x.id?.includes('SupportGem') && find(x)?.gemType!=='support').map(x=>makeGem(find(x),x));
    links.push({active,supports,socketed,priority,primary,sourceType:skill?.isInherent?'item_inherent':'skill_gem',role:'연결 스킬'});
  }
  links.sort((a,b)=>b.priority-a.priority);
  const main=links.find(l=>l.priority>=20 && l.active.matched && l.supports.length) || links.find(l=>l.primary);
  if (!main) return;
  links.unshift(...links.splice(links.indexOf(main),1));
  links[0].role='주력';
  return {skillLinks:links,spiritSetup};
}

function equipment(row,db) {
  return Object.keys(slots).map(slot=>{
    const raw=row.gear[slot];
    const found=raw?.unique && (db.byName[raw.unique] || db.byNormKey[key(raw.unique)]);
    const unique=raw?.unique && (found ? {...found,matched:true} : {
      name:raw.unique,nameKo:raw.unique,mods:raw.mods,baseType:raw.base,matched:false,
    });
    return {slot:slots[slot],baseType:raw?.base || '미장착',itemLevelReq:raw?.requiredLevel,priorityMods:raw?.mods || [],
      uniqueOptions:unique?[unique.name]:[],uniqueDetails:unique?[unique]:[],runeOrCore:''};
  });
}

function treeFor(row,base,tree,adj) {
  const path={startNodeId:base.startNodeId,ascStartId:base.ascStartId,ascendancyId:base.ascendancyId};
  const nodes=[...new Set(row.nodes)].filter(k=>tree.nodes[k] && !tree.nodes[k].gggId?.startsWith('QuestFlag')
    && !isSacredUnity(tree.nodes[k]) && ![base.startNodeId,base.ascStartId].includes(k));
  function order(start,ids) {
    const remaining=new Set(ids), queue=[start];
    for (const id of queue) for (const next of adj.get(id)||[]) if (remaining.delete(next)) queue.push(next);
    return {ids:[...queue.slice(1),...remaining],connected:!remaining.size};
  }
  const main=order(base.startNodeId,nodes.filter(k=>!tree.nodes[k].ascendancyId));
  const graphId=tree.nodes[base.ascStartId]?.ascendancyId || base.ascendancyId;
  const asc=order(base.ascStartId,nodes.filter(k=>tree.nodes[k].ascendancyId===graphId));
  const notables=ids=>ids.map((id,i)=>({...tree.nodes[id],order:i+1})).filter(n=>n.isNotable || n.isKeystone);
  return {...path,orderedMainNodes:main.ids,orderedAscNodes:asc.ids,
    milestoneNotables:notables(main.ids).map(n=>({...n,type:n.isKeystone?'keystone':'notable',recommendedLevel:row.level})),
    ascNotables:notables(asc.ids).map(n=>({...n,trialTier:Math.ceil(n.order/2)})),
    attributeNodes:[],attributeChoices:row.attributeChoices || {},ascNodeChoices:{},ascendancyGrantedSkills:[],
    validation:{mainPointCount:main.ids.length,ascPointCount:asc.ids.length,mainConnected:main.connected,ascConnected:asc.connected}};
}

export const archetype=b=>key(b.ascendancyNameEn)+'-'+key(b.stages.at(-1).skillLinks[0].active.nameEn);

// Only use a branch confirmed by the export's skill or its gated descendants.
function attachAscendancy(treePath,links,templates) {
  const names=new Set([...links.skillLinks.map(l=>l.active),...links.spiritSetup]
    .flatMap(g=>[g.nameKo,g.nameEn]).filter(Boolean).map(key));
  const guides={};
  for (const n of treePath.ascNotables) {
    const options=n.choiceOptions || [];
    const matches=options.filter(o=>[o.grantedSkillKo,o.grantedSkillEn,o.labelEn,o.labelKo]
      .some(t=>t && names.has(key(t))) || o.unlockedNodeIds?.some(k=>treePath.orderedAscNodes.includes(String(k))));
    if (options.length && matches.length!==1) continue;
    const opt=matches[0];
    if (opt) {
      n.choiceGuide=treePath.ascNodeChoices[n.id]={nodeId:n.id,recommendedKey:opt.key,
        recommendedIndex:opt.index,recommendedLabelKo:opt.labelKo,recommendedLabelEn:opt.labelEn,
        reasonKo:'공개 PoB의 장착 스킬 또는 후속 노드와 일치',options};
      for (const l of links.skillLinks) {
        if (opt.grantedSkillEn && key(l.active.nameEn)===key(opt.grantedSkillEn))
          l.active.nameKo=opt.grantedSkillKo || opt.labelKo;
      }
    }
    for (const template of templates) for (const st of template.stages) {
      for (const sk of st.ascendancySkills || []) {
        if (String(sk.nodeId)!==n.id || (opt && sk.nameKo!==opt.grantedSkillKo)) continue;
        (guides[st.bracketId]??={})[sk.nameKo]=sk;
      }
    }
  }
  return guides;
}

function resolveBase(state,row) {
  const templates=state.builds.filter(b=>b.classId===row.classId);
  const exact=templates.find(b=>key(b.ascendancyNameEn)===key(row.asc));
  if (exact) return exact;
  // Variant ascendancies share the graph but have separate stats and export IDs.
  const variant=state.tree.classes?.find(c=>c.name===row.classId)?.ascendancies
    ?.find(a=>a.name && key(a.name)===key(row.asc));
  if (!variant || !Object.keys(variant.overridePairs || {}).length) return;
  const ids=new Set(row.nodes.map(k=>state.tree.nodes[k]?.ascendancyId).filter(Boolean));
  const parent=templates.find(b=>ids.size===1 && ids.has(b.ascendancyId) &&
    Object.keys(variant.overridePairs).some(k=>state.tree.nodes[k]?.ascendancyId===b.ascendancyId));
  if (parent) return {...parent,ascendancyId:variant.id,ascendancyNameEn:variant.name,
    ascendancyNameKo:variant.name==='Abyssal Lich'?'심연의 리치':variant.name};
}

export function discover(state,players,excluded=[]) {
  if (!players?.data?.records?.length || players.version!==state.meta.gameVersion) return [];
  const adj=new Map();
  for (const [a,b] of state.tree.edges) for (const [from,to] of [[a,b],[b,a]]) {
    if (!adj.has(from)) adj.set(from,[]);
    adj.get(from).push(to);
  }
  const builds=[];
  for (const row of players.data.records) {
    const base=resolveBase(state,row);
    if (!base) { excluded.push({classId:row.classId,id:row.id,reason:'asc'}); continue; }
    const links=extractLinks(row,state.gems);
    if (!links) { excluded.push({classId:row.classId,id:row.id,reason:'skill'}); continue; }
    const treePath=treeFor(row,base,state.tree,adj);
    if (treePath.orderedMainNodes.length<30) { excluded.push({classId:row.classId,id:row.id,reason:'tree'}); continue; }
    const ascGuides=attachAscendancy(treePath,links,state.builds.filter(b=>b.ascendancyId===base.ascendancyId));
    const equipmentSlots=equipment(row,state.uniques);
    const active=links.skillLinks[0].active;
    const uniques=equipmentSlots.flatMap(s=>s.uniqueDetails.map(x=>x.nameKo));
    const {classId,classNameKo,classNameEn,attr,classIndex,startNodeId,ascendancyId,ascStartId,ascendancyNameKo,ascendancyNameEn}=base;
    const gearAdvice=uniques.join(' · ') || '공개 장비 목록에서 확인된 고유 장비 없음';
    const summaryKo='Lv.'+row.level+' 공개 PoB 장착 기록 · '+links.skillLinks.length+'개 스킬 · 고유 장비 '+uniques.length+'개';
    builds.push({classId,classNameKo,classNameEn,attr,classIndex,startNodeId,ascendancyId,ascStartId,ascendancyNameKo,ascendancyNameEn,
      id:'player-'+row.id,isNew10:base.isNew10,treePath,ascGuides,equipmentSlots,summaryKo,archetypeBadgeKo:'자동 발굴',
      playstyleTags:active.tagsKo.slice(0,4),buildTitleKo:active.nameKo+' · '+ascendancyNameKo,
      buildTitleEn:active.nameEn+' · '+ascendancyNameEn,altAscendancyNote:'',tier:'',
      player:{level:row.level,url:row.id.startsWith('pobbin-')?'https://pobb.in/'+row.id.slice(7):'https://poe.ninja/poe2/pob/'+row.id,
        inferred:links.skillLinks[0].priority<20,video:row.video && 'https://www.youtube.com/watch?v='+row.video,
        index:'https://www.poebuilds.cc/poe2/'+classId.toLowerCase(),at:players.at},
      synergyPillars:[{title:active.nameKo,detail:links.skillLinks[0].supports.map(s=>s.nameKo).join(' · ')},
        {title:'장착 고유 장비',detail:gearAdvice}],
      stages:[{...links,bracket:LEVEL_BRACKETS.at(-1),bracketId:'endgame',gearAdvice,questFocus:summaryKo,
        rotation:'공개 캐릭터의 장착 기록',unusedBasicSkills:[],ascendancySkills:[]}]});
  }
  return builds;
}
