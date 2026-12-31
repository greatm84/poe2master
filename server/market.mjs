const root = 'https://poe.ninja/poe2/api/economy/';
const categories = ['UniqueAccessories','UniqueWeapons','UniqueArmours','UniqueFlasks','UniqueJewels','UniqueCharms'];
const minute = 60000;

export function createMarket(request = fetch, now = Date.now) {
  const cache = new Map();
  const pending = new Map();
  async function load(path, parse) {
    const old = cache.get(path);
    if (old?.until > now()) return old;
    if (pending.has(path)) return pending.get(path);
    const job = (async()=>{
      try {
        const headers = {'User-Agent':'PoE2Master/1.0 (local equipment dashboard)', Accept:'application/json'};
        if (old?.etag) headers['If-None-Match'] = old.etag;
        const res = await request(root+path,{headers,signal:AbortSignal.timeout(12000)});
        if (!res.ok && !(res.status===304 && old?.value)) throw Error('HTTP '+res.status);
        const value = res.status===304 ? old.value : parse(await res.json());
        const maxAge = Number(res.headers.get('cache-control')?.match(/max-age=(\d+)/i)?.[1]) || 0;
        const entry = {value,etag:res.headers.get('etag') || (res.status===304 ? old.etag : null),
          checked:now(),until:now()+Math.max(10*minute,maxAge*1000)};
        cache.set(path,entry);
        return entry;
      } catch {
        const entry = {...(old?.checked > now()-120*minute ? old : {}),stale:true,until:now()+minute};
        cache.set(path,entry);
        return entry;
      }
    })();
    pending.set(path,job);
    try { return await job; } finally { pending.delete(path); }
  }
  return async (selected='')=>{
    const leagues = await load('leagues',list=>{
      const ids = list.map(l=>l.id).filter(id=>typeof id==='string' && id);
      if (!ids.length) throw Error('No leagues');
      return ids;
    });
    if (!leagues.value) throw Error('League list unavailable');
    const league = leagues.value.includes(selected) ? selected : leagues.value[0];
    const groups = await Promise.all(categories.map(type=>load(
      'stash/current/item/overview?'+new URLSearchParams({league,type}),normalize
    )));
    const quotes = Object.create(null);
    const rates = groups.find(g=>g.value && !g.stale)?.value.rates;
    for (const group of groups) for (const row of group.value?.rows || []) {
      if (!quotes[row.name] || quotes[row.name].count < row.count)
        quotes[row.name] = {...row,checked:group.checked,stale:!!group.stale};
    }
    return {league,leagues:leagues.value,quotes,rates,partial:!!leagues.stale || groups.some(g=>g.stale)};
  };
}

function normalize({core,lines}) {
  const rate = core.primary==='exalted' ? 1 : core.rates?.exalted;
  if (!(rate>0) || !Array.isArray(lines)) throw Error('Invalid market data');
  const rates = {exalted:1};
  for (const currency of ['divine','chaos']) {
    const units = core.primary===currency ? 1 : core.rates?.[currency];
    if (units>0) rates[currency] = rate/units;
  }
  const rows = lines.filter(l=>l.name && !l.corrupted && l.listingCount>0 && Number.isFinite(l.primaryValue) && l.primaryValue>0)
    .map(l=>({name:l.name,base:l.baseType,ex:Number((l.primaryValue*rate).toPrecision(4)),count:l.listingCount}));
  return {rows,rates};
}
