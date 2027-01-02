import {checkSupportCompatibility,checkSkillLinkSemantics} from './gemCompatibility.mjs';

// Restrict the search to directly usable damage skills. Exclude combo finishers,
// movement, traps, detonation setups and skills needing a separate trigger.
const families={
  Mace:['양손 철퇴','Rolling Slam','Earthquake','Earthshatter','Molten Blast','Armour Breaker','Stampede','Perfect Strike'],
  Bow:['활','Stormcaller Arrow','Poisonburst Arrow','Tornado Shot','Rain of Arrows','Snipe','Electrocuting Arrow'],
  Occult:['마법봉','Bone Cage','Bonestorm','Essence Drain'],
  Elemental:['마법봉','Frostbolt','Arc','Firestorm','Ice Nova','Frost Darts','Ball Lightning','Eye of Winter','Ember Fusillade'],
  Crossbow:['쇠뇌','Explosive Shot','Permafrost Bolts','Armour Piercing Rounds','Ice Shards','Rapid Shot','Glacial Bolt','Incendiary Shot'],
  Quarterstaff:['육척봉','Glacial Cascade','Wind Blast','Whirling Assault','Wave of Frost'],
  Spear:['창','Rapid Assault','Fangs of Frost','Whirling Slash','Twister','Primal Strikes','Explosive Spear','Spearfield'],
  Primal:['부적','Wing Blast','Rolling Magma','Oil Barrage','Lunar Assault','Furious Slam','Flame Breath'],
  'Dagger & Trap':['단검','Ethereal Knives','Viper Strike','Jagged Edge','Cobra Lash'],
  Sword:['한손 검','Charged Slash','Perforate','Skewer','Haemorrhage','Cyclone','Sand Scour'],
};
const rules={
  'Rapid Attacks':['attack',9],'Rapid Casting':['spell',9],'Close Combat':['melee',8],
  'Heavy Projectiles':['projectile',7],'Pierce':['projectile',5],'Wildshards':['projectile',6],
  'Concentrated Area':['area',7],'Magnified Area':['area',4],'Aftershock':['slam',10],
  'Impaling Blade':['strike',7],'Nimble Reload':['ammunition',9],'Culling Strike':['attack',5],
  'Shock Conduction':['lightning',5],'Freeze':['cold',5],'Wildfire':['fire',4],
  'Physical Mastery':['physical',9],'Lightning Mastery':['lightning',9],'Fire Mastery':['fire',9],
  'Cold Mastery':['cold',9],'Chaos Mastery':['chaos',9],'Heightened Accuracy':['attack',4],
  'Heavy Swing':['physical',6],'Stun':['melee',4],'Arcane Surge':['spell',6],
};
const family=g=>g.nameEn.replace(/ [IV]+$/,'');
const effects={
  'Rapid Attacks':'공격 속도','Rapid Casting':'시전 속도','Close Combat':'근거리 명중 피해',
  'Heavy Projectiles':'투사체 피해 증가 · 투사체 감속','Pierce':'무리 관통','Wildshards':'추가 투사체 발사 기회',
  'Concentrated Area':'범위 피해 증가 · 범위 축소','Magnified Area':'공격 범위 확대','Aftershock':'강타 여진',
  'Impaling Blade':'직접 타격 시 추가 공격','Nimble Reload':'탄약 재장전','Culling Strike':'희귀·고유 적 마무리',
  'Shock Conduction':'감전 확산','Freeze':'동결 축적','Wildfire':'점화 확산',
  'Heightened Accuracy':'공격 정확도','Heavy Swing':'물리 피해 증가 · 공격 감속','Stun':'기절 축적','Arcane Surge':'주문 사용 시 비전 쇄도',
};
const compact=g=>({...g,query:g.nameEn,matched:true});
const memo=new WeakMap();

function links(g,supports) {
  const choices=[];
  for(const sup of supports){
    const [tag,weight]=rules[family(sup)];
    if(!g.tags.includes(tag)) continue;
    const check=checkSupportCompatibility(g,sup);
    if(!check.ok || check.unknown) continue;
    const cost=(sup.costMultiplier || 100)/100;
    choices.push({sup,cost,value:weight+(sup.craftingLevel||1)*0.2+(g.recommendedSupports?.includes(sup.id)?1:0)});
  }
  choices.sort((a,b)=>b.value-a.value || a.sup.id.localeCompare(b.sup.id));
  let best={score:0},tested=0;
  function search(start,set,cost,value){
    if(set.length>=2){
      tested++;
      const score=value/Math.max(1,cost);
      if(score>best.score) best={score,set,cost};
    }
    if(set.length===5) return;
    for(let i=start;i<choices.length;i++){
      const c=choices[i], next=[...set,c.sup];
      if(checkSkillLinkSemantics(g,next).length) continue;
      search(i+1,next,cost*c.cost,value+c.value);
    }
  }
  search(0,[],1,0);
  return {...best,tested};
}

const slotNames=['무기','보조무기','투구','갑옷','장갑','장화','목걸이','반지 1','반지 2','허리띠'];
function equipment(weapon,items) {
  return slotNames.map((slot,i)=>{
    const baseType=i===0?weapon:i===1?(weapon==='활'?'화살통':'미장착'):slot.replace(/ \d$/,'');
    const candidates=[0,1,4,6,7].includes(i)?items.filter(u=>u.itemClassKo===baseType):[];
    return {slot,baseType,uniqueDetails:candidates,uniqueOptions:candidates.map(u=>u.name),priorityMods:[],runeOrCore:''};
  });
}

export function predictBuilds(state,profiles,simulate){
  if(!state.gems?.list || !state.uniques?.list) return [];
  const cached=memo.get(state);
  if(cached && cached.profiles===profiles && cached.version===state.meta.gameVersion) return cached.builds;
  const supports=state.gems.list.filter(g=>g.gemType==='support' && g.isCraftable && !g.isLineage &&
    g.reqCharLevel<=95 && g.craftingLevel<=5 && rules[family(g)]);
  const items=state.uniques.list.filter(u=>u.requiredLevel>0 && u.requiredLevel<=95 && !u.mods.includes('물리 피해 없음') &&
    !u.mods.some(m=>/불가|상실|피해를 줄 수 없음|생명력.*감소|전환|장착할 수 없|정신력이 없음|저항.*감소|생명력이 1|시전 시간.*초|피해.*대신|의 화신$|반지 슬롯|요구사항 \+|저항 -|모든 피해.*없음|희생|적들이 피해의|저주의 강도 0|피해를 받음/.test(m)))
    .map(u=>({...u,matched:true}));
  const selected=new Map(),linksByGem=new Map(),counts=new Map();
  for(const base of state.builds){
    const original=state.gems.byId[base.stages.at(-1).skillLinks[0].active.id];
    const type=original?.craftingTypes?.[0], pool=families[type];
    if(!pool || original.tags.some(t=>['totem','minion','trap'].includes(t))) continue;
    const slots=equipment(pool[0],items.filter(u=>original.tags.includes('attack') ||
      !u.mods.some(m=>/^공격 (속도|시)/.test(m))));
    for(const g of state.gems.list){
      if(!pool.includes(g.nameEn) || g.gemType!=='active' || !g.isCraftable || !g.craftingTypes?.includes(type) ||
        !g.reqCharLevel || g.reqCharLevel>95 || !g.tags.includes(original.tags.includes('attack')?'attack':'spell') ||
        (type==='Primal' && !g.tags.includes('attack')) ||
        state.builds.some(b=>b.ascendancyId===base.ascendancyId && b.stages.at(-1).skillLinks[0].active.id===g.id)) continue;
      if(!linksByGem.has(g.id)) linksByGem.set(g.id,links(g,supports));
      const plan=linksByGem.get(g.id);
      if(!plan.set) continue;
      const main={active:compact(g),supports:plan.set.map(compact),sourceType:'skill_gem',role:'주력',levelUpPolicy:'priority_upgrade'};
      const stage={bracket:base.stages.at(-1).bracket,bracketId:'endgame',skillLinks:[main],spiritSetup:[],ascendancySkills:[],unusedBasicSkills:[]};
      const ascGuides=Object.fromEntries(base.stages.map(st=>[st.bracketId,Object.fromEntries((st.ascendancySkills||[]).map(a=>[a.nameKo,a]))]));
      const candidate={...base,id:'predict-'+base.id+'-'+g.id.split('/').at(-1),stages:[stage],equipmentSlots:slots,ascGuides,
        ratings:undefined,tier:'예측',archetypeBadgeKo:'자체 예측',altAscendancyNote:'',playstyleTags:g.tagsKo.slice(0,4),
        buildTitleKo:g.nameKo+' · '+base.ascendancyNameKo,buildTitleEn:g.nameEn+' · '+base.ascendancyNameEn};
      const sim=simulate(candidate,state,profiles);
      if(!sim.items.length) continue;
      const count=counts.get(base.classId)||{skills:new Set(),tested:0};
      count.skills.add(g.id);
      count.tested+=plan.tested;
      counts.set(base.classId,count);
      // Only compare profiles with known base damage when available.
      const score=(sim.hit==null?0:100)+sim.points+plan.score/10;
      if(selected.get(base.classId)?.score>=score) continue;
      candidate.equipmentSlots=slots.map(slot=>{
        const chosen=slot.uniqueDetails.filter(u=>sim.items.includes(u.nameKo)).slice(0,1);
        return {...slot,uniqueDetails:chosen,uniqueOptions:chosen.map(u=>u.name)};
      });
      const mana=g.manaByTier?.[19];
      const alternative=state.gems.list.filter(x=>x.id!==g.id && pool.includes(x.nameEn) && x.isCraftable && x.gemType==='active' &&
        x.craftingTypes?.includes(type) && x.tags.includes(g.tags.includes('attack')?'attack':'spell') && x.reqCharLevel>0 && x.reqCharLevel<=22)
        .sort((a,b)=>Number(b.tags.includes('area'))-Number(a.tags.includes('area')) || a.reqCharLevel-b.reqCharLevel)[0];
      if(alternative){
        if(!linksByGem.has(alternative.id)) linksByGem.set(alternative.id,links(alternative,supports));
        const reserved=new Set(plan.set.map(family));
        const extra=linksByGem.get(alternative.id).set?.filter(s=>!reserved.has(family(s))).slice(0,2);
        if(extra?.length) stage.skillLinks.push({active:compact(alternative),supports:extra.map(compact),sourceType:'skill_gem',role:'보조 공격'});
      }
      candidate.prediction={template:base.buildTitleKo,score:Math.round(plan.score*10)/10,
        reasons:plan.set.map(s=>s.nameKo+' · '+(effects[family(s)] || '해당 유형의 스킬 레벨 상승')),
        mana:mana?Math.ceil(mana*plan.cost):null,cost:Math.round(plan.cost*100),weapon:pool[0]};
      candidate.summaryKo=pool[0]+' 기반 '+g.nameKo+' 중심 조합입니다. '+sim.items.join(' · ')+' 착용 전에는 희귀 장비로 대체하세요.';
      candidate.synergyPillars=[{title:'주력기와 보조 젬',detail:g.nameKo+' → '+main.supports.map(x=>x.nameKo).join(' · ')},
        {title:'고유 장비',detail:sim.items.join(' · ')},{title:'패시브 경로',detail:base.buildTitleKo+'의 경로를 활용합니다.'}];
      selected.set(base.classId,{candidate,score});
    }
  }
  const builds=[...selected.values()].map(({candidate:b})=>{
    const count=counts.get(b.classId);
    Object.assign(b.prediction,{skills:count.skills.size,tested:count.tested});
    return b;
  });
  memo.set(state,{profiles,version:state.meta.gameVersion,builds});
  return builds;
}
