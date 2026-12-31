// Public trade website search links. No session, API request or page reader.
const modifiers = [
  [/생명력 최대치|최대 생명력|maximum life/i,3299347043,'생명력'],
  [/마나 최대치|최대 마나|maximum mana/i,1050105434,'마나'],
  [/모든 원소 저항|all elemental resistances/i,2901986750,'모든 원소 저항'],
  [/화염 저항|fire resistance/i,3372524247,'화염 저항'],
  [/냉기 저항|cold resistance/i,4220027924,'냉기 저항'],
  [/번개 저항|lightning resistance/i,1671376347,'번개 저항'],
  [/카오스 저항|chaos resistance/i,2923486259,'카오스 저항'],
  [/이동 속도|movement speed/i,2250533757,'이동 속도'],
  [/공격 속도|attack speed/i,681332047,'공격 속도'],
  [/시전 속도|cast speed/i,2891184298,'시전 속도'],
  [/아이템.*희귀도|rarity of items/i,3917489142,'희귀도'],
  [/모든 능력치|all attributes/i,1379411836,'모든 능력치'],
  [/정신력|spirit/i,3981240776,'정신력'],
  [/물리 피해.*증가|increased physical damage/i,1509134228,'물리 피해'],
  [/주문 피해.*증가|increased spell damage/i,2974417149,'주문 피해'],
  [/에너지 보호막 최대치|maximum energy shield/i,3489782002,'에너지 보호막'],
  [/모든 근접 스킬|level of all melee skills/i,9187492,'근접 스킬'],
  [/모든 투사체 스킬|level of all projectile skills/i,1202301673,'투사체 스킬'],
  [/모든 소환수 스킬|level of all minion skills/i,2162097452,'소환수 스킬'],
  [/모든 주문 스킬|level of all spell skills/i,124131830,'주문 스킬'],
  [/모든 공격 스킬|level of all attack skills/i,3035140377,'공격 스킬'],
  [/모든 스킬|level of all skills/i,4283407333,'모든 스킬']
];
const classes = [
  [/목걸이|amulets?/i,'accessory.amulet'], [/반지|rings?/i,'accessory.ring'],
  [/허리띠|belts?/i,'accessory.belt'], [/장화|신발|boots/i,'armour.boots'],
  [/장갑|gloves/i,'armour.gloves'], [/투구|helmets?/i,'armour.helmet'],
  [/갑옷|body armour/i,'armour.chest'], [/방패|shields?/i,'armour.shield'],
  [/활|bows?/i,'weapon.bow'], [/마법봉|wands?/i,'weapon.wand']
];
const clean = s=>s.toLowerCase().replace(/\s/g,'');
export function comparison({items,lines,rarity,names,hits,league}) {
  if (!league || rarity==='고유') return;
  const magic = rarity==='마법';
  const last = clean(names.at(-1));
  const match = str=>str && (magic ? last.includes(clean(str)) : last===clean(str));
  const known = items.filter(i=>i.base && /^[A-Za-z][A-Za-z '’-]+$/.test(i.base) &&
    (match(i.base) || match(i.unique ? i.detail : i.ko))).sort((a,b)=>b.base.length-a.base.length)[0];
  const itemClass = lines.find(l=>/^(Item Class|아이템 종류|아이템 유형)\s*[:：]/i.test(l))?.split(/[:：]/)[1]?.trim();
  const category = itemClass && classes.find(([rx])=>new RegExp('^(?:'+rx.source+')$','i').test(itemClass))?.[1];
  if (!known && (!category || rarity==='일반')) return;
  const type = {rarity:{option:magic?'magic':rarity==='희귀'?'rare':'normal'}};
  if (!known) type.category={option:category};
  const ilvl = Number(lines.find(l=>/^(아이템 레벨|Item Level)\s*[:：]/i.test(l))?.match(/\d+/)?.[0]);
  const corrupted = lines.some(l=>/^(타락|Corrupted)$/i.test(l));
  const extra = {corrupted:{option:String(corrupted)},mirrored:{option:'false'}};
  const labels = [known?.base || itemClass,rarity,corrupted?'타락':'비타락'];
  if (ilvl>0 && ilvl<=100 && rarity==='일반') {
    type.ilvl={min:ilvl};
    labels.push('iLv '+ilvl+'+');
  }
  const filters = [];
  for (const {line,value} of hits) {
    if (/implicit|enchant|rune|고정|인챈트|룬|penetrate|관통|maximum .*resistance|저항 최대치/i.test(line)) continue;
    const mod = modifiers.find(([rx])=>rx.test(line));
    if (!mod || !(value>0)) continue;
    const id = 'explicit.stat_'+mod[1];
    if (filters.some(f=>f.id===id)) continue;
    const min = Math.ceil(value*0.85);
    filters.push({id,value:{min}});
    labels.push(mod[2]+' ≥ '+min);
    if (filters.length===3) break;
  }
  if (rarity!=='일반' && !filters.length) return;
  const query = {status:{option:'securable'},type:known?.base,
    filters:{type_filters:{filters:type},misc_filters:{filters:extra}},
    stats:filters.length?[{type:'and',filters}]:[]};
  const url = 'https://www.pathofexile.com/trade2/search/poe2/'+encodeURIComponent(league)+
    '?q='+encodeURIComponent(JSON.stringify({query,sort:{price:'asc'}}));
  return {url,summary:labels.join(' · '),league};
}

const priceLine = /^(?:(?:~(?:b\/o|price)|buyout price|asking price|price|즉시 구매가|판매가|가격)\s*:?\s*)?(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d+))?\s*×?\s*(div(?:ine)?|신성한|디바인|딥|카오스|chaos|ex(?:alted)?|엑잘(?:티드)?)(?:\s*(?:orbs?|오브))?$/i;
export function estimate(text,rates={}) {
  const values=[];
  let skipped=0;
  const lines = text.slice(0,100000).split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
  for (let i=0;i<lines.length && values.length<100;i++) {
    const match = priceLine.exec(lines[i]) || (lines[i+1] && priceLine.exec(lines[i]+' '+lines[i+1]));
    if (!match) continue;
    if (!priceLine.test(lines[i])) i++;
    const amount = Number(match[1].replaceAll(',','')+'.'+(match[2] || '0'));
    const rate = /^(div|신성|디바인|딥)/i.test(match[3]) ? rates.divine :
      /^(chaos|카오스)/i.test(match[3]) ? rates.chaos : 1;
    if (rate>0 && amount>0 && Number.isFinite(amount*rate)) values.push(amount*rate);
    else skipped++;
  }
  if (!values.length) return;
  values.sort((a,b)=>a-b);
  const mid = Math.floor(values.length/2);
  const median = (values[mid]+values[Math.floor((values.length-1)/2)])/2;
  const fmt = n=>Number(n.toPrecision(4));
  return {count:values.length,skipped,median:fmt(median),low:fmt(values[0]),high:fmt(values.at(-1))};
}
export function estimateRows(result,threshold) {
  const {count,median,low,high,skipped}=result;
  return [[(count<3?'표본 부족 · ':'예상 시세 · ')+median+' 엑잘',
    '복사한 호가 '+count+'건 중앙값 · '+low+'~'+high+' 엑잘'+(skipped?' · 제외 '+skipped+'건':'')+
    (count>=3?'\n기준가 '+threshold+' 엑잘 '+(median>=threshold?'이상':'미만'):'')]];
}
