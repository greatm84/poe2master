import { comparison } from './comparison.mjs';

const bases = [
  ['Stellar Amulet','별의 목걸이','모든 능력치 · 별의 보석 기회 부여 후보'],
  ['Heavy Belt','무거운 허리띠','힘 · 헤드헌터 기회 부여 후보'],
  ['Sapphire Ring','사파이어 반지','냉기 저항 · 꿈의 조각 기회 부여 후보'],
  ['Gold Ring','황금 반지','아이템 희귀도 세팅'],
  ['Gold Amulet','황금 목걸이','아이템 희귀도 세팅'],
  ['Amethyst Ring','자수정 반지','카오스 저항 보완'],
  ['Prismatic Ring','분광 반지','여러 원소 저항 보완']
];

export function catalog(builds, current) {
  const entries = new Map();
  for (const b of builds) for (const slot of b.equipmentSlots) for (const u of slot.uniqueDetails) {
    if (!u.matched) continue;
    if (!entries.has(u.name)) entries.set(u.name,{
      name:u.name, ko:u.nameKo || u.name, base:u.baseType.replace(/^\{version:[\d,]+\}/,''),
      detail:u.baseTypeKo || u.baseType, builds:[], mine:false, unique:true
    });
    const entry = entries.get(u.name);
    if (!entry.builds.includes(b.buildTitleKo)) entry.builds.push(b.buildTitleKo);
    if (b.id === current) entry.mine = true;
  }
  return [
    ...bases.map(([name,ko,detail])=>({name,ko,detail,base:name,builds:[],mine:false,unique:false})),
    ...Array.from(entries.values()).sort((a,b)=>Number(b.mine)-Number(a.mine)||b.builds.length-a.builds.length)
  ];
}
export function filterable(base) {
  return /^[A-Za-z][A-Za-z '’-]*$/.test(base) && !['Shield','Warstaff'].includes(base);
}
export function exportFilter(items, reviewLevel) {
  const rules = ['# PoE2 Master - highlights only'];
  function rule(rarity, names, color, level) {
    if (!names.length) return;
    rules.push('', 'Show', '    Rarity '+rarity,
      '    BaseType == '+[...new Set(names)].map(n=>'"'+n+'"').join(' '),
      ...(level ? ['    ItemLevel >= '+level] : []),
      '    SetBorderColor '+color,'    SetFontSize 45');
  }
  const names = unique => items.filter(i=>i.unique===unique && filterable(i.base)).map(i=>i.base);
  rule('Unique', names(true), '255 140 60');
  rule('Normal', names(false), '255 218 105');
  if (reviewLevel) for (const rarity of ['Magic','Rare']) {
    rule(rarity, names(false), '106 225 255', reviewLevel);
  }
  return rules.join('\r\n')+'\r\n';
}

// Each row is a separate positive modifier and a screening threshold, not an affix tier.
const checks = [
  [/스킬.*레벨|level.*skills?/i, 2],
  [/생명력 최대치|최대 생명력|maximum life/i, 100],
  [/최대 마나|마나 최대치|maximum mana/i, 100],
  [/모든 원소 저항|all elemental resistances/i, 12],
  [/카오스 저항|chaos resistance/i, 25],
  [/(화염|냉기|번개) 저항|(fire|cold|lightning) resistance/i, 35],
  [/이동 속도|movement speed/i, 30],
  [/공격 속도|시전 속도|attack speed|cast speed/i, 15],
  [/아이템.*희귀도|rarity of items/i, 25],
  [/모든 능력치|all attributes/i, 15],
  [/정신력|spirit/i, 40],
  [/물리 피해.*증가|increased physical damage/i, 120],
  [/주문 피해.*증가|increased spell damage/i, 80],
  [/에너지 보호막 최대치|maximum energy shield/i, 60]
];
function evaluateMods(lines) {
  const hits = [];
  for (const line of lines) {
    if (/^[{]|감소|감폭|소모|재생|흡수|최대 저항|요구|reduced|less |cost|regenerat|leech|requirements|maximum .*resistance|^-|^−|(?:^|\s)[-−]\d/i.test(line)) continue;
    const check = checks.find(([rx])=>rx.test(line));
    const value = line.replace(/\([\d.]+[-–—][\d.]+\)/g, "").match(/\d+(?:\.\d+)?/);
    if (!check || !value || !/[+%]/.test(line)) continue;
    if (/life|mana|생명력|마나/i.test(line) && line.includes('%')) continue;
    const min = check[1];
    hits.push({strong:Number(value[0])>=min,line,min,value:Number(value[0])});
  }
  return hits.sort((a,b)=>Number(b.strong)-Number(a.strong));
}
const norm = s=>s.toLowerCase().replace(/\s/g,'');
export function inspectItem(text, items, prices, threshold, market) {
  if (typeof text !== 'string') text = '';
  const lines = text.slice(0,16000).split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  const i = lines.findIndex(s=>/^(?:아이템\s*)?(희귀도|등급|Rarity)\s*[:：]/i.test(s));
  const rarity = {normal:'일반',magic:'마법',rare:'희귀',unique:'고유',일반:'일반',마법:'마법',희귀:'희귀',고유:'고유'}[
    lines[i]?.split(/[:：]/)[1]?.trim().toLowerCase()
  ];
  const end = lines.findIndex(s=>/^-{4,}$/.test(s));
  if (typeof rarity !== 'string' || end<=i+1 || end>i+3) return {
    title:'장비 정보를 확인할 수 없습니다', rows:[['다시 복사하세요','게임에서 장비 위에 마우스를 놓고 Ctrl+C를 누르세요.']]
  };
  const names = lines.slice(i+1,end);
  const matches = (entry,s)=>[entry.name,entry.ko].some(n=>norm(n)===norm(s));
  const unique = rarity==='고유';
  const unidentified = lines.some(s=>/^(미확인|감정되지 않음|Unidentified)$/i.test(s));
  const entry = items.find(e=>e.unique===unique && matches(e,unique?names[0]:names.at(-1)));
  const rows = [];
  const quote = unique && entry && market?.quotes[entry.name];
  const price = entry && (unique || rarity==='일반') && (quote?.ex ?? prices[entry.name]);
  if (price) rows.push([price>=threshold?'기준가 이상':'기준가 미만',
    quote ? price+' 엑잘 · 매물 '+quote.count+'건\npoe.ninja · '+market.league+(quote.stale?' · 이전 시세':'')
      : '저장한 참고가 '+price+' 엑잘 · 기준 '+threshold+' 엑잘']);
  if (entry && (!unique || entry.builds.length)) rows.push([unique ? (entry.mine?'현재 빌드 추천':'다른 빌드 추천') : '관심 베이스',
    unique ? entry.builds.slice(0,2).join(' / ') : entry.detail]);
  let hits = [];
  if (unidentified) rows.push(['미확인 장비','감정 후 다시 복사하세요.']);
  else if (rarity==='마법'||rarity==='희귀') {
    hits = evaluateMods(lines.slice(end+1));
    const strong = hits.filter(h=>h.strong).length;
    const grade = strong >= (rarity==='마법'?1:2) ? '고성능 후보' : hits.length ? '옵션 검토' : '판단 보류';
    rows.unshift([grade, '강한 옵션 '+strong+'개 · 인식한 유효 옵션 '+hits.length+'개']);
    for (const hit of hits) rows.push([hit.strong?'★ 강함':'유효 옵션',hit.line+'  (기준 '+hit.min+')']);
  }
  if (!rows.length) rows.push(['목록 외 장비','가치를 판단할 정보가 부족합니다.']);
  if (lines.some(s=>/^(타락|Corrupted|복제|Mirrored)$/i.test(s))) rows.unshift(['제작 제한','타락·복제 장비는 일반 시세와 다를 수 있습니다.']);
  const search = !unidentified && !unique ? comparison({items,lines,rarity,names,hits,league:market?.league}) : undefined;
  return {title:rarity+' · '+names.join(' / ').slice(0,62),rows,search};
}
