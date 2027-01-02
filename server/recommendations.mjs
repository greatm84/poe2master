import { chooseGear } from './uniqueSimulation.mjs';
import { predictBuilds } from './predictions.mjs';
import { archetype, discover } from './discovery.mjs';
import { checkSupportCompatibility } from './gemCompatibility.mjs';

export const sources = {
  meta: 'https://poe.ninja/poe2/api/data/build-index-state',
  guides: 'https://poe2sensei.com/builds',
  skills: 'https://raw.githubusercontent.com/repoe-fork/poe2/master/data/skills.json',
  version: 'https://raw.githubusercontent.com/repoe-fork/poe2/master/version.txt',
};

export function parseMeta(data) {
  const league = data.leagueBuilds.find(l => l.category === 0 && !l.hardcore && !l.frozen && l.status === 0 && l.total > 0);
  if (!league?.statistics?.length || !league.statistics.every(s => s.class && s.percentage >= 0 && s.percentage <= 100 && Number.isFinite(s.percentage)))
    throw Error('Invalid league statistics');
  const shares = Object.fromEntries(league.statistics.map(s => [s.class, s.percentage]));
  if (!Math.max(...Object.values(shares))) throw Error('No usage');
  return { league: league.leagueName, total: league.total, shares };
}

export function parseGuides(html, version) {
  const season = version.split('.').slice(0,2).join('.');
  if (!html.match(/<title>(.*?)<\/title>/i)?.[1].includes('for '+season+',')) throw Error('Guide season unavailable');
  const entries = {};
  for (const block of html.replaceAll('<!-- -->','').split('class="bm-row__name"').slice(1)) {
    const row = block.split('</li>')[0];
    const path = row.match(/href="(\/builds\/meta\/[a-z0-9-]+)"/)?.[1];
    if (!path) continue;
    const videos = Number(row.match(/YouTube\s+(\d+)/)?.[1] || 0);
    const links = [...new Set([...row.matchAll(/href="(https:\/\/(?:mobalytics\.gg\/poe-2\/|maxroll\.gg\/poe2\/)[^"]+)"/g)].map(m=>m[1]))];
    const video = row.match(/href="(https:\/\/www\.youtube\.com\/watch\?v=[\w-]+)"/)?.[1];
    entries[path.split('/').pop()] = { videos, links, video, url: 'https://poe2sensei.com'+path };
  }
  if (!Object.values(entries).some(x=>x.videos)) throw Error('Guide data unavailable');
  return entries;
}

// Single-hit benchmark. Only the first damaging stat set per granted skill is used.
export function skillProfiles(raw, gems) {
  const profiles = {};
  for (const gem of Object.values(gems.byId || gems.list)) {
    for (const {key} of gem.activeSkillTypes || []) {
      const skill = raw[key];
      if (!skill?.cast_time) continue;
      for (const set of skill.stat_sets || []) {
        const level = set.per_level?.[20];
        if (!level) continue;
        const range = Object.values(level.stat_text || {}).join('\n').match(/Deals (\d+(?:\.\d+)?) to (\d+(?:\.\d+)?).*?Damage/i);
        const dot = level.stat_text?.base_physical_damage_to_deal_per_minute?.match(/^Deals ([\d.]+) .*damage per second$/i);
        const base = range ? (+range[1]+ +range[2])/2 : level.damage_multiplier ?? Number(dot?.[1]);
        if (!(base > 0)) continue;
        profiles[key] = dot && !level.damage_multiplier && !range ? {base,ms:1000,dot:true} : {base,ms:skill.cast_time};
        break;
      }
    }
  }
  if (!Object.keys(profiles).length) throw Error('Missing level 20 profiles');
  return profiles;
}

const tagsKo = {attack:'공격',spell:'주문',projectile:'투사체',melee:'근접',area:'범위',minion:'소환수',
  fire:'화염',cold:'냉기',lightning:'번개',physical:'물리',chaos:'카오스',slam:'강타',trap:'덫',totem:'토템'};

export function simulate(build, state, profiles) {
  const link = build.stages.at(-1).skillLinks[0];
  const gem = state.gems.byId[link.active.id];
  const profile = gem?.activeSkillTypes?.map(a=>profiles?.[a.key]).find(Boolean);
  const tags = new Set(gem?.tags || []);
  const damageTypes = new Set(['피해']);
  for (const [tag,name] of Object.entries(tagsKo)) if (tags.has(tag)) damageTypes.add(name+' 피해');
  if (profile?.dot) {
    damageTypes.delete('화염 피해');
    damageTypes.delete('냉기 피해');
    damageTypes.delete('번개 피해');
    damageTypes.add('지속 피해');
  } else if (['fire','cold','lightning'].some(x=>tags.has(x))) damageTypes.add('원소 피해');
  const nodes = new Set([...build.treePath.orderedMainNodes,...build.treePath.orderedAscNodes]);
  const lines = [...nodes].flatMap(k=>state.tree.nodes[k]?.stats || []);
  let damage=0, speed=0, life=0, lifePct=0, defence=0, matched=0;
  for (const line of lines) {
    const stat = line.replace(/\((\d+)[—–-](\d+)\)/g,(_,a,b)=>(+a + +b)/2);
    const flat = stat.match(/^(?:최대 생명력|생명력 최대치) \+([\d.]+)$/);
    if (flat) { life+=Number(flat[1]); matched++; continue; }
    const mod = stat.match(/^(.+?) ([\d.]+)% (증가|감소)$/);
    if (!mod) continue;
    const [,name,value,sign]=mod, n=Number(value)*(sign==='증가'?1:-1);
    if (damageTypes.has(name)) damage+=n;
    else if (name==='스킬 속도' || (tags.has('attack') && name==='공격 속도') || (tags.has('spell') && name==='시전 속도')) speed+=n;
    else if (['최대 생명력','생명력 최대치'].includes(name)) lifePct+=n;
    else if (['방어도','회피','에너지 보호막 최대치','최대 에너지 보호막','방어도 및 회피'].includes(name)) defence+=n;
    else continue;
    matched++;
  }
  const supports=link.supports.filter(s=>{
    const check=checkSupportCompatibility(gem,state.gems.byId[s.id],{isInherent:gem?.isInherent});
    return check.ok && !check.unknown;
  }).map(s=>s.nameKo);
  const stats=chooseGear(build,state,gem,{damage,speed,life,lifePct,defence,matched,tags,damageTypes,profile,
    linkPoints:Math.min(5,new Set(supports).size)});
  return {...stats,supports,skill:link.active.nameKo,profile};
}

const round = n=>Math.round(n*10)/10;
const slug = s=>s.toLowerCase().replaceAll("'",'').replace(/[^a-z0-9]+/g,'-');
export function rankBuilds(state, evidence={}, players) {
  const {meta,guides,skills} = evidence.version===state.meta.gameVersion ? evidence : {};
  const excluded=[];
  const observed=discover(state,players,excluded);
  const groups=new Map();
  const predictions=predictBuilds(state,skills?.value,simulate);
  for (const b of [...state.builds,...observed,...predictions]) {
    const peers=observed.filter(x=>x.classId===b.classId);
    const same=peers.filter(x=>archetype(x)===archetype(b));
    const sim=simulate(b,state,skills?.value);
    if(b.prediction){
      sim.contributions=b.equipmentSlots.flatMap((slot,index)=>slot.uniqueDetails.map(item=>{
        const equipmentSlots=b.equipmentSlots.map((s,i)=>index===i?{...s,uniqueDetails:[],uniqueOptions:[]}:s);
        const without=simulate({...b,equipmentSlots},state,skills?.value);
        return {name:item.name,nameKo:item.nameKo,delta:round(sim.points-without.points)};
      }));
    }
    for (const item of sim.contributions || []) {
      item.count=same.filter(record=>record.equipmentSlots.some(slot=>slot.uniqueOptions.includes(item.name))).length;
    }
    const share=meta?.value.shares[b.ascendancyNameEn];
    const shares=Object.values(meta?.value.shares || {});
    const key=slug(b.stages.at(-1).skillLinks[0].active.nameEn+' '+b.ascendancyNameEn);
    const known=guides?.value[key];
    const videos=new Set(same.filter(x=>!x.player.inferred).map(x=>x.player.video).filter(Boolean));
    const guide=known || (videos.size ? {videos:videos.size,links:[],video:[...videos][0],url:same[0].player.index} : undefined);
    const ascUsage=meta ? 30*Math.sqrt((share ?? 0)/Math.max(...shares)) : 15;
    const usage=peers.length ? ascUsage/2 + 15*Math.sqrt(same.length/peers.length) : ascUsage;
    const media=guides || guide ? Math.min(12,(guide?.videos || 0)*3)+Math.min(8,(guide?.links.length || 0)*4) : 10;
    const score=round(round(usage)+media+round(sim.points));
    const recommendation={score,usage:round(usage),media,simulation:round(sim.points),sim,share,guide,
      excluded:excluded.filter(x=>x.classId===b.classId).length,pending:players?.data?.pending || 0,
      samples:peers.length,matching:same.length,playersAt:peers.length?players.at:undefined,
      fallbackVideo:!known && !!guide,playerStale:!!players?.stale || !!players?.data?.failures,
      league:meta?.value.league,total:meta?.value.total,top:shares.length,guideCount:Object.keys(guides?.value || {}).length,
      version:state.meta.gameVersion,metaAt:meta?.at,guidesAt:guides?.at,skillsAt:skills?.at,
      stale:!!(meta?.stale || guides?.stale || skills?.stale),
      partial:!meta || !guides || sim.hit===null || !!(b.player && !b.treePath.validation.mainConnected), sources};
    if (!groups.has(b.classId)) groups.set(b.classId,[]);
    groups.get(b.classId).push({...b,recommendation});
  }
  return [...groups.values()].flatMap(group=>{
    group.sort((a,b)=>b.recommendation.score-a.recommendation.score || Number(!!b.player)-Number(!!a.player) || a.id.localeCompare(b.id));
    const unique=new Map(),variants=[];
    for (const b of group) {
      const key=archetype(b);
      if (unique.has(key)) variants.push(b);
      else unique.set(key,b);
    }
    group=[...unique.values(),...variants];
    for (const [i,b] of group.entries()) {
      const r=b.recommendation, other=group[i===0?1:0]?.recommendation;
      r.variant=i>=unique.size;
      r.rank=r.variant ? unique.get(archetype(b)).recommendation.rank : i+1;
      if (other) r.difference=[r.usage-other.usage,r.media-other.media,r.simulation-other.simulation].map(round);
    }
    return group;
  });
}
