import { checkSupportCompatibility, checkSkillLinkSemantics } from '../../server/gemCompatibility.mjs';
import { resolveEffectiveTreeNodes } from './passiveTreeOverrides.ts';

export const grantedSockets=level=>level>=90?5:level>=64?4:level>=36?3:2;
const trials=[22,38,55,75];
const weapons={Mace:'철퇴',Sword:'검',Bow:'활',Crossbow:'석궁',Quarterstaff:'육척봉',Spear:'창',
  'Dagger & Trap':'단검',Occult:'마법봉',Elemental:'마법봉',Primal:'부적'};
const basicByWeapon={'철퇴':'1HMace','활':'Bow','석궁':'Crossbow','창':'Spear','단검':'Dagger',
  '검':'1HSword','육척봉':'Quarterstaff'};
const starters={Mace:'Rolling Slam',Sword:'Charged Slash',Bow:'Lightning Arrow',Crossbow:'Fragmentation Rounds',
  Quarterstaff:'Glacial Cascade',Spear:'Twister','Dagger & Trap':'Ethereal Knives',Occult:'Unearth',
  Elemental:'Spark',Primal:'Furious Slam'};
const classFamily={Warrior:'Mace',Witch:'Occult',Ranger:'Bow',Duelist:'Sword',Shadow:'Dagger & Trap',
  Mercenary:'Crossbow',Druid:'Primal',Huntress:'Spear',Monk:'Quarterstaff',Sorceress:'Elemental'};

function familyFor(gem,build) {
  if (gem?.craftingTypes?.[0]) return gem.craftingTypes[0];
  const name=gem?.nameEn || '';
  const base=build.equipmentSlots[0]?.baseType || '';
  if (/Bow Shot|Blazing Vortex/.test(name)) return 'Bow';
  if (/Dagger|Trap/.test(name)) return 'Dagger & Trap';
  if (/Mace Strike/.test(name)) return 'Mace';
  if (/Sword Slash|Sword Strike/.test(name)) return 'Sword';
  if (/Spear Throw|Spear Stab/.test(name)) return 'Spear';
  if (gem?.tags?.includes('spell')) return gem.tags.includes('physical')?'Occult':'Elemental';
  if (/bow$/i.test(base)) return /crossbow/i.test(base)?'Crossbow':'Bow';
  if (/Dagger|Dirk|Knife|Kris|Shank|Trap/.test(base)) return 'Dagger & Trap';
  return classFamily[build.classId];
}

// Build a connected prefix at every point. Reach the nearest useful notable
// before opening another branch. Only add travel nodes when the export has gaps.
function route(build,tree,active) {
  const original=build.treePath, adj=new Map(), added=[], skipped=[];
  for (const [a,b] of tree.edges) for (const [u,v] of [[a,b],[b,a]]) {
    if (!adj.has(u)) adj.set(u,[]);
    adj.get(u).push(v);
  }
  const tags=new Set(active.tagsKo);
  function priority(id) {
    const n=tree.nodes[id], text=[n.name,...n.stats].join(' ');
    return (n.isNotable?3:0)+(n.isKeystone?-2:0)+(/최대 생명력|생명력 최대치|모든 원소 저항|회피|방어도|에너지 보호막/.test(text)?2:0)
      +([...tags].some(tag=>tag.length>1 && text.includes(tag))?3:0);
  }
  function sequence(start,ids,asc) {
    const valid=k=>{
      const n=tree.nodes[k];
      return n && !n.hideConnection && !n.isMastery && !n.isAscendancyStart && !n.classStartIndex &&
        (asc?n.ascendancyId===build.ascendancyId:!n.ascendancyId);
    };
    const targets=new Set(ids.filter(valid)), used=new Set([start]), result=[];
    const limit=asc?8:ids.length;
    while (targets.size && result.length<limit) {
      const queue=[...used], parent=new Map(), depth=new Map(), candidates=[];
      for (const k of queue) {
        for (const next of adj.get(k)||[]) {
          if (used.has(next) || parent.has(next) || !targets.has(next)) continue;
          parent.set(next,k);
          depth.set(next,(depth.get(k)||0)+1);
          queue.push(next);
          candidates.push(next);
        }
      }
      let goal=candidates.sort((a,b)=>priority(b)-depth.get(b)-(priority(a)-depth.get(a)))[0];
      if (!goal && !asc) {
        // Use shortest connecting paths, never route through another class or a new keystone.
        search: for (const k of queue) {
          for (const next of adj.get(k)||[]) {
            if (used.has(next) || parent.has(next) || !valid(next)) continue;
            if (!targets.has(next) && (tree.nodes[next].isKeystone || tree.nodes[next].isJewelSocket)) continue;
            parent.set(next,k);
            if (targets.has(next)) { goal=next; break search; }
            queue.push(next);
          }
        }
      }
      if (!goal) break;
      const branch=[];
      while (!used.has(goal)) { branch.push(goal); goal=parent.get(goal); }
      for (const k of branch.reverse()) {
        if (result.length>=limit) break;
        if (!targets.delete(k)) added.push(k);
        used.add(k);
        result.push(k);
      }
    }
    skipped.push(...ids.filter(k=>!used.has(k)));
    return result;
  }
  const main=sequence(original.startNodeId,original.orderedMainNodes,false);
  const asc=sequence(original.ascStartId,original.orderedAscNodes,true);
  const names=ids=>ids.map((id,i)=>({...tree.nodes[id],order:i+1})).filter(n=>n.isNotable||n.isKeystone);
  const attr={r:'STR',b:'INT',g:'DEX'}[active.color] || build.attr.split('/')[0];
  const attributeChoices={...original.attributeChoices};
  for (const k of main) if (tree.nodes[k].isGenericAttribute) attributeChoices[k]??=attr;
  return {...original,orderedMainNodes:main,orderedAscNodes:asc,attributeChoices,added,skipped,
    milestoneNotables:names(main).map(n=>({...n,type:n.isKeystone?'keystone':'notable',recommendedLevel:pointLevel(n.order)})),
    ascNotables:names(asc).map(n=>({...n,trialTier:Math.ceil(n.order/2),choiceGuide:original.ascNodeChoices?.[n.id]})),
    validation:{mainPointCount:main.length,ascPointCount:asc.length,mainConnected:!!main.length,ascConnected:!!asc.length}};
}

export const pointLevel=order=>Math.min(95,1+Math.ceil((order-0.5)/1.22));
export const pointsAt=(length,level)=>level>=95?length:Math.min(length,Math.round((level-1)*1.22));

function unlock(g,build,tree,uniques) {
  if (g.isCraftable && g.reqCharLevel>0) return {level:g.reqCharLevel};
  const grants=lines=>lines?.some(line=>line.startsWith('스킬 부여: ') &&
    line.replace(/^스킬 부여: (?:레벨 \d+ )?/,'')===g.nameKo);
  const item=build.equipmentSlots.flatMap(slot=>slot.uniqueDetails).find(u=>grants(u.mods) || u.modsEn?.some(line=>line.startsWith('Grants ') && line.endsWith(g.nameEn)));
  if (item?.requiredLevel) {
    const equipped=build.equipmentSlots.find(s=>s.uniqueDetails.includes(item));
    return {level:Math.max(item.requiredLevel,equipped?.itemLevelReq || 0),condition:item.nameKo+' 장착'};
  }
  const index=build.treePath.orderedAscNodes.findIndex(k=>grants(tree.nodes[k].stats));
  if (index>=0) {
    const trial=Math.floor(index/2)+1;
    return {level:trials[trial-1],trial,condition:trial+'차 전직 · '+tree.nodes[build.treePath.orderedAscNodes[index]].name};
  }
  if (g.id?.includes('SkillGemPlayerDefault') || g.grantSourceKo) {
    return {level:1,condition:g.grantSourceKo || weapons[familyFor(g,build)]+' 장착'};
  }
  const gear=build.equipmentSlots.find(s=>s.priorityMods.some(m=>m.startsWith('Grants Skill: ') && m.endsWith(' '+g.nameEn)));
  if (gear) return {level:gear.itemLevelReq,condition:gear.baseType+' 장착 · 원본 장비 기준',base:gear.baseType};
  const other=g.id===build.stages.at(-1).skillLinks[0].active.id && uniques.find(u=>u.requiredLevel && grants(u.mods));
  if (other) return {level:other.requiredLevel,condition:other.nameKo+' 장착 · DB에서 찾은 대체 부여 장비',other};
  return {condition:'스킬 부여 장비 또는 전직 확인 필요'};
}

function gearPlan(build,main,level,gate) {
  const tags=new Set(main.tags), caster=tags.has('spell'), minion=tags.has('minion');
  const family=familyFor(main,build);
  const weapon=minion?'셉터':tags.has('trap')?'덫 도구':family==='Primal' && !tags.has('shapeshift')?'마법봉':weapons[family];
  const damage=minion?'소환수 스킬 레벨':caster?'주문 피해':'무기 물리 피해';
  const speed=minion?'소환수 피해':caster?'시전 속도':'공격 속도';
  const resist=level<16?'화염·냉기 저항':'부족한 원소 저항';
  const defence=build.attr.includes('INT')?'에너지 보호막':build.attr.includes('DEX')?'회피':'방어도';
  const armour=level<16?['최대 생명력',defence,resist]:[resist,'최대 생명력',defence];
  const mainUnique=build.equipmentSlots[0].uniqueDetails[0];
  const twoHanded=family==='Crossbow' || family==='Quarterstaff' || weapon==='부적' ||
    (mainUnique?.requiredLevel<=level && /양손|지팡이/.test(mainUnique.itemClassKo)) ||
    (gate.level<=level && /Staff/.test(gate.base));
  const equipment=build.equipmentSlots.map((slot,i)=>{
    const replace=i===0 && gate.other && gate.other.itemClassKo===weapon;
    const u=replace?gate.other:slot.uniqueDetails[0];
    let base=slot.slot.replace(/ \d$/,'');
    let mods=armour;
    if (i===0) { base=weapon; mods=[damage,speed,minion?'정신력':caster?'주문 스킬 레벨':'공격 시 피해 추가']; }
    else if (i===1) {
      base=family==='Bow'?'화살통':twoHanded?'양손 무기 사용 시 비움':caster?'집중구':'방패';
      mods=base==='화살통'?['투사체 피해','공격 속도','공격 시 피해 추가']:base==='집중구'?['주문 피해','시전 속도',resist]:armour;
    } else if (base==='장화') mods=['이동 속도',...armour.slice(0,2)];
    else if (base==='장갑') mods=[speed,...armour.slice(0,2)];
    else if (base==='목걸이') mods=['부족한 능력치',minion?'정신력':damage,resist];
    else if (base==='반지') mods=[resist,'최대 생명력',caster?'마나 재생':'부족한 능력치'];
    else if (base==='허리띠') mods=['최대 생명력',resist,'플라스크 충전'];
    const requiredLevel=replace?u.requiredLevel:Math.max(slot.itemLevelReq || 0,u?.requiredLevel || 0);
    const incompatible=(i===1 && (twoHanded || (family==='Bow' && u?.itemClassKo!=='화살통'))) ||
      (i===0 && main.tags.includes('attack') && ['Bow','Crossbow','Quarterstaff','Spear','Sword','Mace'].includes(family)
        && u && !u.itemClassKo?.includes(weapon) && !(family==='Crossbow' && u.itemClassKo==='쇠뇌'));
    const available=!!u && requiredLevel>0 && level>=requiredLevel && !incompatible;
    const empty=base.includes('비움') || (slot.slot==='반지 3' && !available);
    const alternative=empty?(i===1?base:'추가 슬롯 필요'):(level<16?'마법 또는 희귀 ':'희귀 ')+base;
    const grantedBase=i===0 && gate.base && gate.level && level>=gate.level;
    return {...slot,baseType:available?u.nameKo || u.name:grantedBase?gate.base:alternative,alternative,
      priorityMods:empty?[]:mods,available,originalBase:slot.baseType,originalMods:slot.priorityMods,
      uniqueDetails:u?[{...u,requiredLevel:requiredLevel || undefined}]:[],
      uniqueOptions:available?[u.name]:[],runeOrCore:u?requiredLevel?'Lv.'+requiredLevel+'부터':'요구 레벨 미확인':''};
  });
  return {equipment,weapon};
}

const familyName=g=>g.nameEn.replace(/\s+[IV]+$/,'');
const compact=g=>({id:g.id,query:g.nameEn,nameKo:g.nameKo,nameEn:g.nameEn,color:g.color,craftingLevel:g.craftingLevel,
  reqCharLevel:g.reqCharLevel,tags:g.tags,tagsKo:g.tagsKo,isCraftable:g.isCraftable,matched:true,supportText:g.supportText});

function supportPicker(db) {
  const families=new Map();
  for (const g of Object.values(db)) {
    if (g.gemType!=='support' || !g.isCraftable) continue;
    const family=familyName(g);
    if (!families.has(family)) families.set(family,[]);
    families.get(family).push(g);
  }
  return (active,desired,bracket,level,fill)=>{
    const chosen=[];
    const rank=g=>g.craftingLevel;
    const consider=g=>{
      if (!g?.isCraftable || g.gemType!=='support' || g.reqCharLevel>level ||
        rank(g)>bracket.maxSupportTier || chosen.length>=bracket.supportSockets) return;
      const check=checkSupportCompatibility(active,g,{isInherent:active.isInherent});
      if (!check.ok || check.unknown || checkSkillLinkSemantics(active,[...chosen,g]).length) return;
      chosen.push(g);
    };
    for (const s of desired) {
      const target=db[s.id];
      if (!target?.isCraftable) continue;
      const options=(families.get(familyName(target)) || []).filter(g=>rank(g)<=rank(target));
      for (const option of options.sort((a,b)=>rank(b)-rank(a))) consider(option);
    }
    if (fill) for (const id of active.recommendedSupports || []) consider(db[id]);
    return chosen.map(compact);
  };
}

export function createLevelGuide(source,tree,db,brackets,uniques=[],manual) {
  if (!(source?.player || source?.prediction) || !tree || !brackets.length || !db || !Object.keys(db).length) return source;
  const snapshot=source.stages.at(-1), first=snapshot.skillLinks[0];
  const target=db[first.active.id] || first.active;
  tree={...tree,nodes:resolveEffectiveTreeNodes(tree,source.classId,source.ascendancyId)};
  const build={...source,treePath:route(source,tree,target)};
  const family=familyFor(target,build);
  const startName=target.tags?.includes('minion')?'Skeletal Sniper':
    family==='Occult' && !target.tags?.includes('minion')?'Contagion':
    target.tags?.includes('trap')?'Freezing Trap':target.tags?.includes('wolf')?'Lunar Assault':
    family==='Primal' && target.tags?.includes('spell')?'Entangle':starters[family];
  const starter=Object.values(db).find(g=>g.isCraftable && g.reqCharLevel===1 && g.nameEn===startName)
    || Object.values(db).find(g=>g.isCraftable && g.gemType==='active' && g.reqCharLevel===1);
  if (!starter) return source;
  const pick=supportPicker(db);
  const gates=new Map();
  const gate=g=>{
    if (!gates.has(g.id)) gates.set(g.id,unlock(db[g.id] || g,build,tree,uniques));
    return gates.get(g.id);
  };
  const schedule=snapshot.skillLinks.map(l=>({name:l.active.nameKo,...gate(l.active)}));
  const mainGate=gate(first.active);
  const supportSchedule=first.supports.map(s=>{
    const gem=db[s.id];
    return {name:s.nameKo,color:s.color,level:gem?.isCraftable?gem.reqCharLevel:undefined,
      condition:gem?.isCraftable?gem.craftingLevel+'등급':gem?.isLineage?'혈통 보조 · 별도 획득':'부여 조건 확인'};
  });
  const milestones=new Set([1,36,64,90,...trials,...brackets.map(b=>b.minLevel),...schedule.map(g=>g.level)]);
  for (const g of [...snapshot.spiritSetup,...snapshot.skillLinks.flatMap(l=>l.socketed||[])]) milestones.add(gate(g).level);
  for (const slot of build.equipmentSlots) milestones.add(Math.max(slot.itemLevelReq||0,slot.uniqueDetails[0]?.requiredLevel||0));
  for (const s of Object.values(db)) if (s.isCraftable && s.gemType==='support') milestones.add(s.reqCharLevel);

  const plan=(level,completed)=>{
    const bracket=brackets.find(b=>level>=b.minLevel && level<=b.maxLevel) || brackets.at(-1);
    const ascSlots=grantedSockets(level);
    const ascGuides=source.ascGuides?.[bracket.id] || {};
    const ready=g=>{
      const gem=db[g.id] || g;
      const requirement=gate(g);
      if (requirement.trial && completed!=null) return completed>=requirement.trial;
      if (!requirement.level || requirement.level>level) return false;
      if (!gem.isCraftable) return !!requirement.condition;
      return gem.craftingLevel<=(gem.gemType==='spirit'?bracket.maxSpiritTier:bracket.maxActiveTier);
    };
    const useStarter=!ready(first.active) || (!!first.socketed?.length && !first.socketed.some(ready));
    const links=useStarter?[{active:compact(starter),supports:[],sourceType:'skill_gem',role:'임시 주력'}]:[];
    const used=new Set(links.map(l=>l.active.nameKo));
    for (const link of snapshot.skillLinks) {
      if (used.has(link.active.nameKo) || !ready(link.active)) continue;
      const g=db[link.active.id] || link.active;
      if (link!==first && (g.id?.includes('SkillGemPlayerDefault') ||
          (g.tags?.includes('attack') && familyFor(g,build)!==family))) continue;
      const requirement=gate(link.active);
      const capacity=requirement.condition?Math.min(ascSlots,bracket.supportSockets):bracket.supportSockets;
      const inner=(link.socketed||[]).filter(ready).slice(0,capacity);
      if (link.socketed?.length && !inner.length) continue;
      links.push({...link,active:{...link.active,reqCharLevel:requirement.trial && completed!=null?Math.min(level,requirement.level):requirement.level},socketed:inner,
        trial:requirement.trial,levelUpNote:requirement.trial?ascGuides[link.active.nameKo]?.keybindGuideKo:undefined,
        grantSourceKo:requirement.condition,sourceType:requirement.condition?'item_inherent':'skill_gem'});
      used.add(link.active.nameKo);
    }
    const skillLinks=links.map((l,i)=>({...l,role:i===0?(useStarter?'임시 주력':'주력'):'보조 스킬',
      supports:pick(db[l.active.id] || l.active,l.supports,bracket,level,!source.prediction || useStarter)
        .slice(0,(l.sourceType==='item_inherent'?Math.min(ascSlots,bracket.supportSockets):bracket.supportSockets)-(l.socketed?.length||0))}));
    const ascendancySkills=Object.values(ascGuides).flatMap(sk=>{
      const node=build.treePath.ascNotables.find(n=>n.id===String(sk.nodeId));
      if (!node || used.has(sk.nameKo)) return [];
      return [{...sk,trialTier:node.trialTier,order:node.order,supports:sk.supports
        .filter(g=>g.reqCharLevel<=level).slice(0,ascSlots)}];
    });
    const spiritSetup=snapshot.spiritSetup.filter(ready).map(g=>({...g,reqCharLevel:gate(g).level,
      note:'정신력 여유 확인 후 활성화',supports:pick(db[g.id] || g,g.supports||[],bracket,level,true)}));
    const main=skillLinks[0].active;
    const {equipment,weapon}=gearPlan(build,db[main.id] || main,level,mainGate);
    const basic=weapon==='덫 도구'?db['Metadata/Items/Gems/SkillGemShrapnelTrap']:
      db['Metadata/Items/Gem/SkillGemPlayerDefault'+basicByWeapon[weapon]];
    const optionalBasic=basic && !used.has(basic.nameKo) ? {
      active:{...compact(basic),isInherent:true,reqCharLevel:1},role:'대체 기본기',sourceType:'item_inherent',
      grantSourceKo:weapon+' 착용 시 · 기본 스킬 창에서 확인',supports:pick(basic,[],bracket,level,true).slice(0,ascSlots)
    }:undefined;
    const next=equipment.filter(x=>x.uniqueDetails[0]?.requiredLevel>level)
      .sort((a,b)=>a.uniqueDetails[0].requiredLevel-b.uniqueDetails[0].requiredLevel)[0]?.uniqueDetails[0];
    const gearAdvice=equipment[0].baseType+' · '+equipment[0].priorityMods.slice(0,2).join(' / ')+
      (next?' · 다음 교체 후보 Lv.'+next.requiredLevel+' '+next.nameKo:'');
    const goal=(mainGate.level && !(completed!=null && mainGate.trial)?'Lv.'+mainGate.level+'부터 ':'')+first.active.nameKo+
      (mainGate.condition?' ('+mainGate.condition+')':'');
    const questFocus=useStarter?main.nameKo+' 사용 → '+goal:goal+' 중심으로 육성';
    return {bracket,bracketId:bracket.id,questFocus,skillLinks,spiritSetup,gearAdvice,equipment,optionalBasic,ascendancySkills,
      rotation:main.nameKo+' 중심 · 보유 체크에 따라 전투 순서 조정',useStarter,minLevel:level};
  };
  const steps=[...milestones].filter(n=>n>=1 && n<=95).sort((a,b)=>a-b).map(level=>plan(level));
  const stages=brackets.map(br=>plan(br.maxLevel));
  const current=manual?.tier!=null?plan(manual.level,manual.tier):undefined;
  return {...build,stages,progression:{steps,snapshot,schedule,supportSchedule,current}};
}

export function stageAt(build,level,bracket) {
  if (!build || !bracket) return null;
  if (build.progression?.current?.minLevel===level) return build.progression.current;
  if (build.progression) return build.progression.steps.filter(s=>s.minLevel<=level).at(-1);
  const index=build.stages.findIndex(s=>s.bracketId===bracket.id);
  const stage=build.stages[index] || build.stages[0];
  const target=stage?.skillLinks[0]?.active;
  if (index<=0 || !target || !(level<target.reqCharLevel)) return stage;
  const previous=build.stages[index-1].skillLinks.find(l=>!l.socketedIn && !l.replacedBySkill &&
    (l.active.reqCharLevel||1)<=level && l.levelUpPolicy!=='keep_low');
  if (!previous || stage.skillLinks.some(l=>l.active.nameKo===previous.active.nameKo)) return stage;
  const carry={...previous,role:'임시 주력 · Lv.'+target.reqCharLevel+' 전까지',replacedBySkill:target.nameKo};
  return {...stage,skillLinks:[carry,...stage.skillLinks],questFocus:previous.active.nameKo+' 유지 → Lv.'+
    target.reqCharLevel+' '+target.nameKo+' 전환. '+stage.questFocus};
}
