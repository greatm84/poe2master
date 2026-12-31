import { inflateSync } from 'node:zlib';
import { setTimeout as pause } from 'node:timers/promises';
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

export async function loadPlayers(dir,version) {
  try {
    const saved=JSON.parse(await fs.readFile(path.join(dir,'player-exports.json'),'utf8'));
    if (saved.version===version && saved.data?.schema===2 && Array.isArray(saved.data.records) && saved.at>Date.now()-86400000) return saved;
  } catch { /* First launch or incomplete cache. */ }
}

export async function refreshPlayers(state,dir,signal) {
  const version=state.meta.gameVersion;
  const old=await loadPlayers(dir,version);
  if (old && old.at>Date.now()-6*3600000) return old;
  const data=await collectPlayers(state,old?.data,signal);
  signal.throwIfAborted();
  const result={version,at:Date.now(),data};
  const file=path.join(dir,'player-exports.json');
  const temp=file+'.'+process.pid+'.tmp';
  await fs.writeFile(temp,JSON.stringify(result));
  await fs.rename(temp,file);
  return result;
}

const text = s=>s.replaceAll('&apos;',"'").replaceAll('&#039;',"'").replaceAll('&quot;','"').replaceAll('&amp;','&');
const attrs = s=>Object.fromEntries(Array.from((s||'').matchAll(/(\w+)="([^"]*)"/g),m=>[m[1],text(m[2])]));
const blocks = (s,tag)=>Array.from(s.matchAll(new RegExp('<'+tag+' ([^>]*)>([\\s\\S]*?)</'+tag+'>','g')),m=>({a:attrs(m[1]),body:m[2]}));
const attr = (s,tag)=>attrs(s.match(new RegExp('<'+tag+' ([^>]*)>'))?.[1]);
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-');
export const directory='https://www.poebuilds.cc/poe2/';

export function indexExports(html,season) {
  const results=new Map();
  for (const group of html.split('<section class="skill-group" id="').slice(1)) {
    const skill=group.split('"')[0];
    for (const part of group.split('<div class="build-card-body">').slice(1)) {
      const card=part.split('build-card-page-slot')[0];
      if (!card.includes('build-card-tag--version-current">'+season+' ')) continue;
      const video=card.match(/href="https:\/\/www.youtube.com\/watch\?v=([\w-]{11})"/)?.[1];
      if (!video) continue;
      for (const [,id] of card.matchAll(/href="https:\/\/poe.ninja\/poe2\/pob\/([a-zA-Z0-9_-]{2,32})"/g)) {
        if (!results.has(id)) results.set(id,{id,video,skill});
      }
    }
  }
  return [...results.values()];
}

export function parseExport(code,entry,season) {
  const xml=inflateSync(Buffer.from(code.trim(),'base64url'),{maxOutputLength:4*1024*1024}).toString();
  if (!xml.includes('<PathOfBuilding2>')) return;
  const build=attr(xml,'Build');
  const activeTree=blocks(xml,'Spec')[Number(attr(xml,'Tree').activeSpec||1)-1];
  const spec=activeTree?.a;
  if (spec?.treeVersion!==season.replace('.','_') || !(+build.level>=65 && +build.level<=100)) return;
  const nodes=spec.nodes.split(',').filter(n=>/^\d+$/.test(n));
  const inventory=blocks(xml,'ItemSet').find(x=>x.a.id===attr(xml,'Items').activeItemSet);
  const skills=blocks(xml,'SkillSet').find(x=>x.a.id===attr(xml,'Skills').activeSkillSet);
  if (!inventory || !skills || nodes.length<30) return;
  const items=new Map(blocks(xml,'Item').map(({a,body})=>[a.id,text(body.split('<')[0].trim())]));
  const gear={}, ids=[];
  const weaponSet=inventory.a.weaponSet || '1';
  const assigned=new Set(),inactive=new Set();
  for (const set of ['1','2','3']) {
    for (const id of (attr(activeTree.body,'WeaponSet'+set).nodes || '').split(',')) {
      (set===weaponSet?assigned:inactive).add(id);
    }
  }
  const attributes=attr(activeTree.body,'AttributeOverride');
  const attributeChoices={};
  for (const stat of ['str','int','dex']) for (const id of (attributes[stat+'Nodes'] || '').split(',')) {
    if (/^\d+$/.test(id)) attributeChoices[id]=stat.toUpperCase();
  }
  const suffix=weaponSet==='2'?' Swap':weaponSet==='3'?' Set 3':'';
  for (const [,s] of inventory.body.matchAll(/<Slot ([^>]+)>/g)) {
    const {name,itemId}=attrs(s), raw=items.get(itemId);
    if (!raw || !name || itemId==='0') continue;
    if (name.startsWith('Weapon') && name.slice(8)!==suffix) continue;
    const slot=name.replace(/ Swap$| Set 3$/,'');
    if (!/^(Weapon [12]|Helmet|Body Armour|Gloves|Boots|Amulet|Ring [123]|Belt|Flask \d|Charm \d)$/.test(slot)) continue;
    const lines=raw.split(/\r?\n/);
    const unique=lines[0]==='Rarity: UNIQUE';
    const uid=raw.match(/Unique ID: ([a-f0-9]{32,})/i)?.[1];
    if (uid && raw.includes('Item Level:')) ids.push(uid);
    const base=lines[/^Rarity: (UNIQUE|RARE)$/.test(lines[0])?2:1];
    const start=lines.findIndex(l=>l.startsWith('Implicits:'));
    if (!base) continue;
    const requiredLevel=Number(raw.match(/^LevelReq: (\d+)/m)?.[1]) || undefined;
    gear[slot]={base,requiredLevel,unique:unique?lines[1]:null,mods:start<0?[]:lines.slice(start+1)
      .map(l=>l.replace(/\{[^}]*\}/g,'').trim()).filter(Boolean).slice(0,15)};
  }
  // Require actual imported item identifiers; discard planner-only loadouts.
  if (new Set(ids).size<4 || !gear['Weapon 1']) return;
  const groups=blocks(skills.body,'Skill').map(({a,body},i)=>{
    if (a.enabled==='false') return;
    const gems=[...body.matchAll(/<Gem ([^>]+)>/g)].map(m=>attrs(m[1])).filter(g=>g.enabled!=='false' && g.nameSpec);
    if (!gems.length) return;
    return {primary:i+1===+build.mainSocketGroup,gems:gems.map(g=>({id:g.gemId,name:g.nameSpec,level:+g.level}))};
  }).filter(Boolean);
  if (!groups.length) return;
  const fingerprint=createHash('sha256').update(ids.sort().join('|')).digest('hex').slice(0,20);
  return {...entry,hasGearLevels:true,fingerprint,level:+build.level,classId:build.className,asc:build.ascendClassName,
    nodes:nodes.filter(n=>!inactive.has(n) || assigned.has(n)),attributeChoices,groups,gear};
}

async function download(url,request,signal) {
  const res=await request(url,{signal:AbortSignal.any([signal,AbortSignal.timeout(12000)]),headers:{'User-Agent':'PoE2Master/1.0 (local build dashboard)'}});
  if (!res.ok) throw Object.assign(Error('HTTP '+res.status),{status:res.status});
  const body=await res.text();
  if (body.length>3000000) throw Error('Oversize feed');
  return body;
}

export async function collectPlayers(state,previous,signal,request=fetch) {
  const season=state.meta.gameVersion.split('.').slice(0,2).join('.');
  const classes=[...new Set(state.builds.map(b=>b.classId))];
  const old=previous?.records || [];
  const seen=new Map(old.map(r=>[r.id,r]));
  const records=new Map(), pages=[], rejected=new Set(previous?.rejected || []);
  let failures=0;
  const read=async url=>{
    await pause(400,undefined,{signal});
    try { return await download(url,request,signal); }
    catch(e) {
      if (signal.aborted || [403,429].includes(e.status)) throw e;
      failures++;
      return '';
    }
  };
  for (const id of classes) {
    const html=await read(directory+slug(id));
    const entries=indexExports(html,season);
    if (!entries.length) { failures++; continue; }
    pages.push(entries);
  }
  if (!pages.length) throw Error('No current player exports');
  // Round-robin across classes so a busy class cannot consume the refresh budget.
  let fetched=0;
  for (let i=0;i<25;i++) for (const page of pages) {
    const entry=page[i];
    if (!entry || rejected.has(entry.id)) continue;
    let row=seen.get(entry.id);
    if ((!row || !row.hasGearLevels) && fetched<60) {
      fetched++;
      const code=await read('https://poe.ninja/poe2/pob/raw/'+entry.id);
      if (code) {
        try { row=parseExport(code,entry,season) || row; } catch { /* Malformed or obsolete export. */ }
      } else if (!row) continue;
      if (!row) rejected.add(entry.id);
    }
    if (row) records.set(row.fingerprint,row);
  }
  if (!records.size) throw Error('No valid player loadouts');
  if (failures) for (const r of old) if (!records.has(r.fingerprint)) records.set(r.fingerprint,r);
  return {schema:2,records:[...records.values()],rejected:[...rejected].slice(-400),failures,pages:pages.length};
}
