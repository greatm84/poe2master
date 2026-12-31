// Compare the suggested alternatives in each slot against a neutral rare.
// Weapon and off-hand are evaluated together (e.g. Widowhail and quiver).
const mid = text=>text.replace(/\(([\d.]+)[—–-]([\d.]+)\)/g,(_,a,b)=>(+a + +b)/2);
const twoHanded=/양손|지팡이|육척봉|쇠뇌|석궁|부적/;
function choices(build, state, gem) {
  const slots=build.equipmentSlots.map(slot=>[null,...(slot.uniqueDetails || [])
    .filter(d=>d.matched)
    .map(d=>state.uniques.byName[d.name] || d)
    .filter(d=>!(d.mods.includes('정신력이 없음') && build.stages.at(-1).spiritSetup.length))
    .map(d=>({...d,mods:d.mods.map(mid)}))]);
  const hands=[];
  for (const weapon of slots[0]) {
    if (weapon && gem?.craftingTypes?.includes('Quarterstaff') && weapon.itemClassKo!=='육척봉') continue;
    for (const off of slots[1]) {
      const weaponType=weapon?.itemClassKo || build.equipmentSlots[0].baseType.split('/')[0];
      if (off && (twoHanded.test(weaponType) || (off.itemClassKo==='화살통' && !weaponType.includes('활')))) continue;
      hands.push([weapon,off].filter(Boolean));
    }
  }
  return [hands,...slots.slice(2).map(options=>options.map(x=>x?[x]:[]))];
}

export function evaluateGear(items,ctx) {
  const {tags,damageTypes,profile}=ctx;
  const attack=tags.has('attack'), spell=tags.has('spell'), projectile=tags.has('projectile');
  const effects=[],conditional=[];
  let {damage,speed,life,lifePct,defence,matched}=ctx;
  let more=1,extra=0,aftershock=1,perLife=0,flat=0,localPhysical=0,quiver=1;
  for (const item of items) {
    for (const line of item.mods) {
      const effect=()=>effects.push(item.nameKo+' · '+line);
      const condition=()=>conditional.push(item.nameKo+' · '+line);
      const factor=item.itemClassKo==='화살통'?quiver:1;
      let m;
      if ((m=line.match(/^장착 중인 화살통으로 받는 보너스 ([\d.]+)% 증가$/)) && attack && items.some(i=>i.itemClassKo==='화살통')) {
        quiver=1+Number(m[1])/100;
        effect();
      } else if (line.includes('직접 사용하는 강타 스킬이 추가 여진') && tags.has('slam') && !['totem','trap','trigger','minion'].some(t=>tags.has(t))) {
        aftershock=1.5; // stationary target, 50% expected overlap
        effects.push(item.nameKo+' · 직접 강타 여진 1회, 적중 기댓값 50%');
      } else if ((m=line.match(/^생명력 최대치 100당 비-집중 유지 스킬로 주는 주문 피해 (\d+)% 증가$/)) && spell && !tags.has('channelling')) {
        perLife+=Number(m[1]); effect();
      } else if (line.includes('비-집중 유지 주문이 최대 생명력') && spell && !tags.has('channelling')) {
        condition();
      } else if ((m=line.match(/^(공격이 )?피해의 ([\d.]+)%를 추가 .+ 피해로 획득$/)) && (!m[1] || attack) && !tags.has('minion') && !profile?.dot) {
        extra+=Number(m[2])*factor; effect();
      } else if ((m=line.match(/^(?:공격 시 )?(?:냉기|번개|화염|물리|카오스) 피해 ([\d.]+)~([\d.]+) 추가$/)) && attack) {
        flat+=(+m[1]+ +m[2])/2*factor; effect();
      } else if ((m=line.match(/^(.+?) ([\d.]+)% (증폭|감폭)$/)) && (damageTypes.has(m[1]) || (spell && m[1].startsWith('주문 ') && damageTypes.has(m[1].slice(3))))) {
        more*=1+Number(m[2])*(m[3]==='증폭'?1:-1)/100; effect();
      } else if ((m=line.match(/^(?:최대 생명력|생명력 최대치) \+([\d.]+)$/))) {
        life+=Number(m[1]);
      } else if ((m=line.match(/^(.+?) ([\d.]+)% (증가|감소)$/))) {
        const n=Number(m[2])*(m[3]==='증가'?1:-1)*factor;
        if (m[1]==='물리 피해' && attack && item===items[0] && /철퇴|활|쇠뇌|창|단검|검|육척봉|부적|물리 무기/.test(item.itemClassKo)) localPhysical+=n;
        else if (damageTypes.has(m[1])) damage+=n;
        else if (m[1]==='스킬 속도' || (attack && m[1]==='공격 속도') || (spell && m[1]==='시전 속도')) speed+=n;
        else if (['최대 생명력','생명력 최대치'].includes(m[1])) lifePct+=n;
        else if (['방어도','회피','에너지 보호막 최대치','최대 에너지 보호막','방어도 및 회피'].includes(m[1])) defence+=n;
        else continue;
      } else if ((tags.has('minion') && /접근해 있는 동료들이 피해|언데드 소환수 하나당/.test(line)) ||
        (projectile && spell && /주문이 추가 투사체|주문의 투사체/.test(line)) ||
        (attack && projectile && /투사체.*관통|추가 투사체|추가 연쇄/.test(line)) ||
        (tags.has('lightning') && /번개 피해의.*전환/.test(line)) ||
        (attack && /지능 .*당 공격 시/.test(line)) || /치명타 명중 시 .*발동/.test(line)) {
        condition();
        continue;
      } else continue;
      matched++;
    }
  }
  const hp=Math.max(0,(2000+life)*(1+lifePct/100));
  if (profile?.dot) speed=0;
  damage+=Math.floor(hp/100)*perLife;
  const weapon=attack?Math.max(0,1+(flat+localPhysical)/100):1;
  const multiplier=weapon*more*(1+extra/100)*aftershock;
  const hit=profile ? Math.round(profile.base*Math.max(0,1+damage/100)*Math.max(0,1+speed/100)*1000/profile.ms*multiplier) : null;
  const pool=Math.round(hp*Math.max(0,1+defence/500));
  const points=(hit===null?12.5:25*hit/(hit+800))+20*pool/(pool+3000)+(ctx.linkPoints||0);
  return {points,hit,pool,matched,damage,speed,effects,conditional,items:items.map(i=>i.nameKo),multiplier};
}

const rareMods={
  'Attack Speed':'공격 속도','Cast Speed':'시전 속도','Spell Damage':'주문 피해','Physical Damage':'물리 피해',
  'Projectile Damage':'투사체 피해','Attack Damage':'공격 피해','Elemental Damage':'원소 피해',
  'Fire Damage':'화염 피해','Cold Damage':'냉기 피해','Lightning Damage':'번개 피해','Chaos Damage':'카오스 피해',
  Armour:'방어도','Evasion Rating':'회피','Energy Shield':'에너지 보호막 최대치','maximum Life':'최대 생명력',
};
function rareStat(line) {
  const stat=mid(line);
  const life=stat.match(/^\+([\d.]+) to maximum Life$/);
  if (life) return '생명력 최대치 +'+life[1];
  const mod=stat.match(/^([\d.]+)% increased (.+)$/);
  if (mod && Object.hasOwn(rareMods,mod[2])) return rareMods[mod[2]]+' '+mod[1]+'% 증가';
  const flat=stat.match(/^Adds ([\d.]+) to ([\d.]+) ((?:Lightning|Cold|Physical|Fire|Chaos) Damage)(?: to Attacks)?$/);
  if (flat) return rareMods[flat[3]]+' '+flat[1]+'~'+flat[2]+' 추가';
}

function observedGear(build,context) {
  const equipped=build.equipmentSlots.filter(s=>s.baseType!=='미장착').map(slot=>{
    const item=slot.uniqueDetails[0];
    if (item?.matched) return {...item,mods:item.mods.map(mid),unique:true};
    const weapon=slot.slot==='무기' && context.tags.has('attack');
    return {name:item?.name,nameKo:item?.nameKo || slot.baseType,itemClassKo:weapon?'물리 무기':'',
      unique:!!item,mods:slot.priorityMods.map(rareStat).filter(Boolean)};
  });
  const baseline=evaluateGear(equipped.filter(x=>!x.unique),context);
  const result=evaluateGear(equipped,context);
  const contributions=equipped.filter(x=>x.unique).map(item=>{
    const without=evaluateGear(equipped.filter(x=>x!==item),context);
    return {name:item.name,nameKo:item.nameKo,delta:Math.round((result.points-without.points)*10)/10};
  });
  return {...result,items:equipped.filter(x=>x.unique).map(x=>x.nameKo),alternatives:[],
    contributions,gain:Math.round((result.points-baseline.points)*10)/10};
}

export function chooseGear(build,state,gem,context) {
  if (build.player) return observedGear(build,context);
  const groups=choices(build,state,gem);
  const selected=groups.map(()=>[]);
  const baseline=evaluateGear([],context);
  const possible=new Set();
  let best=baseline;
  // Revisit early choices after life and other modifiers have changed.
  for (let pass=0;pass<2;pass++) {
    groups.forEach((group,i)=>{
      let winner=selected[i];
      for (const option of group) {
        selected[i]=option;
        const items=selected.flat();
        if (new Set(items.map(x=>x.name)).size!==items.length) continue;
        const result=evaluateGear(items,context);
        for (const note of result.conditional) possible.add(note);
        if (result.points>best.points) { best=result; winner=option; }
      }
      selected[i]=winner;
    });
  }
  const alternatives=[...possible].filter(note=>!best.conditional.includes(note));
  return {...best,alternatives,gain:Math.round((best.points-baseline.points)*10)/10};
}
