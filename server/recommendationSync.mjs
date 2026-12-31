import fs from 'node:fs/promises';
import path from 'node:path';
import {sources, parseMeta, parseGuides, skillProfiles} from './recommendations.mjs';

const hour = 3600000;
const filename = dir=>path.join(dir,'recommendation-sources.json');

export async function readEvidence(dir,version) {
  try {
    const data=JSON.parse(await fs.readFile(filename(dir),'utf8'));
    if (data.version!==version) return {};
    for (const key of ['meta','guides']) if (!(data[key]?.at>Date.now()-24*hour)) delete data[key];
    return data;
  } catch { return {}; }
}

async function get(url,request) {
  const res=await request(url,{signal:AbortSignal.timeout(20000),headers:{'User-Agent':'PoE2Master/1.0 (local build dashboard)'}});
  if (!res.ok) throw Error('HTTP '+res.status);
  return res;
}

export async function latestVersion(request=fetch) {
  const version=(await (await get(sources.version,request)).text()).trim();
  if (!/^\d+(?:\.\d+){1,6}[a-z]?$/.test(version)) throw Error('Invalid patch identifier');
  return version;
}

export async function refreshEvidence(state,dir,{request=fetch,force=false}={}) {
  const version=state.meta.gameVersion;
  const saved=await readEvidence(dir,version);
  const result={version};
  const loaders={
    meta:async()=>parseMeta(await (await get(sources.meta,request)).json()),
    guides:async()=>parseGuides(await (await get(sources.guides,request)).text(),version),
    skills:async()=>{
      if (state.profiles) return state.profiles;
      if (await latestVersion(request)!==version) throw Error('Skill patch mismatch');
      const profiles=skillProfiles(await (await get(sources.skills,request)).json(),state.gems);
      if (await latestVersion(request)!==version) throw Error('Skill patch changed');
      return profiles;
    },
  };
  await Promise.all(Object.entries(loaders).map(async ([key,load])=>{
    const old=saved[key];
    if (!force && old && (key==='skills' || old.at>Date.now()-6*hour)) {
      result[key]=old;
      return;
    }
    try { result[key]={value:await load(),at:Date.now()}; }
    catch (err) {
      console.warn('[recommendations]',key,err.message);
      if (old) result[key]={...old,stale:true};
    }
  }));
  const file=filename(dir);
  const temp=file+'.'+process.pid+'.tmp';
  try {
    await fs.writeFile(temp,JSON.stringify(result));
    await fs.rename(temp,file);
  } catch (err) { console.warn('[recommendations] cache',err.message); }
  return result;
}
