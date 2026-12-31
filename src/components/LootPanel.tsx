import { useEffect, useMemo, useState } from 'react';
import { Download, ScanSearch } from 'lucide-react';
import { catalog, exportFilter, filterable, inspectItem, type Prices, type Market, type LootEntry } from '../../server/loot.mjs';
import { ClassBuild, UniqueRecord } from '../types';
import { getDesktopBridge } from '../utils/desktopBridge';
import { estimate, estimateRows } from '../../server/comparison.mjs';
import './loot.css';

import { PersistedViewState } from '../utils/viewStateStorage';

function tradeLink(league:string, item:LootEntry) {
  const query = {status:{option:'online'}, ...(item.unique ? {name:item.name} : {type:item.base}),
    filters:{type_filters:{filters:{rarity:{option:item.unique?'unique':'normal'}}}}};
  return 'https://www.pathofexile.com/trade2/search/poe2/'+encodeURIComponent(league)+
    '?q='+encodeURIComponent(JSON.stringify({query,sort:{price:'asc'}}));
}

export function useLoot(builds:ClassBuild[], current:string, initial:PersistedViewState['loot'], uniques:UniqueRecord[]) {
  const [settings,restore] = useState<NonNullable<typeof initial>>(initial ?? {prices:{},threshold:20,selected:null});
  const [snapshot,setSnapshot] = useState<{key:string;data:Market}>();
  const [failed,setFailed] = useState(false);
  const [attempt,retry] = useState(0);
  const league = settings.league || '';
  const market = snapshot?.key===league ? snapshot.data : undefined;
  useEffect(()=>{
    const controller = new AbortController();
    let timer:number;
    async function refresh() {
      let delay = 600000;
      try {
        const res = await fetch('/api/market?league='+encodeURIComponent(league),{signal:controller.signal});
        if (!res.ok) throw Error();
        const data:Market = await res.json();
        if (controller.signal.aborted) return;
        setSnapshot({key:league,data});
        setFailed(false);
        if (data.partial) delay = 60000;
      } catch {
        if (controller.signal.aborted) return;
        setFailed(true);
        setSnapshot(undefined);
        delay = 60000;
      }
      timer = window.setTimeout(refresh,delay);
    }
    setFailed(false);
    refresh();
    return ()=>{controller.abort();window.clearTimeout(timer);};
  },[league,attempt]);
  const items = useMemo(()=>{
    const list = catalog(builds,current);
    const known = new Map(list.filter(i=>i.unique).map(i=>[i.name,i]));
    const local = new Map(uniques.map(u=>[u.name,u]));
    for (const [name,{base}] of Object.entries(market?.quotes || {})) {
      const entry = known.get(name);
      if (entry) {
        if (base && entry.base!==base) { entry.base=base; entry.detail=base; }
      } else {
        const u = local.get(name);
        list.push({name,ko:u?.nameKo || name,base:base || u?.baseType || '',detail:u?.baseTypeKo || base,
          unique:true,builds:[],mine:false});
      }
    }
    return list;
  },[builds,current,market,uniques]);
  const prices = useMemo(()=>{
    const result = {...settings.prices};
    for (const [name,q] of Object.entries(market?.quotes || {})) result[name]=q.ex;
    return result;
  },[market,settings.prices]);
  const setPrices = (prices:Prices)=>restore(prev=>({...prev,prices}));
  const setThreshold = (threshold:number)=>restore(prev=>({...prev,threshold}));
  const setSelected = (selected:string[]|null)=>restore(prev=>({...prev,selected}));
  return {items,...settings,prices,settings,restore,setPrices,setThreshold,setSelected,market,failed,retry,
    leagues:snapshot?.data.leagues || []};
}

export function LootPanel({items,prices,setPrices,threshold,setThreshold,selected,setSelected,market,settings,restore,failed,retry,leagues}:ReturnType<typeof useLoot>) {
  const [text,setText] = useState('');
  const [search,setSearch] = useState('');
  const [group,setGroup] = useState('전체');
  const [level,setLevel] = useState(75);
  const [shortcut,setShortcut] = useState('');
  const [tradeKey,setTradeKey] = useState('');
  useEffect(()=>{
    const desktop = getDesktopBridge();
    if (desktop) desktop.guideSettings().then(s=>{
      if (s.enabled && !s.failed.includes(s.keys.inspect)) setShortcut(s.keys.inspect);
      if (s.enabled && !s.failed.includes(s.keys.trade)) setTradeKey(s.keys.trade);
    }).catch(()=>setShortcut(''));
  },[]);
  const report = text.trim() && inspectItem(text,items,prices,threshold,market);
  const chosen = items.filter(i=>filterable(i.base) && (selected ? selected.includes(i.name) : !i.unique || i.mine));
  const high = items.filter(i=>prices[i.name]>=threshold);
  const groups:Record<string,typeof items> = {
    '전체':items, '일반 베이스':items.filter(i=>!i.unique), '내 빌드':items.filter(i=>i.mine),
    '고유':items.filter(i=>i.unique), '기준가 이상':high, '필터 포함':chosen
  };
  const clean = (s:string)=>s.toLowerCase().replace(/\s/g,'');
  const visible = groups[group].filter(i=>clean([i.name,i.ko,i.base,i.detail,...i.builds].join(' ')).includes(clean(search)))
    .sort((a,b)=>(prices[b.name]||0)-(prices[a.name]||0));
  const valid = visible.filter(i=>filterable(i.base));
  const filter = exportFilter(chosen,level);
  function download() {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([filter],{type:'text/plain;charset=utf-8'}));
    link.download='PoE2Master.filter';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }
  return <section className="loot">
    <div className="loot-top">
      <div className="poe-panel">
        <h3><ScanSearch size={18}/> 아이템 감정</h3>
        <p>게임에서 장비에 마우스를 올리고 Ctrl+C 후 아래에 붙여넣으세요.</p>
        <textarea aria-label="아이템 정보" placeholder="Ctrl+V  ·  한글 / English" value={text} maxLength={16000} onChange={e=>setText(e.target.value)}/>
        {report && <div className="loot-report" aria-live="polite">
          <strong>{report.title}</strong>
          {report.search && <Comparison key={report.search.url} search={report.search} market={market} threshold={threshold}/>}
          {report.rows.map(([label,body],i)=><div key={i}><b>{label}</b> {body}</div>)}
        </div>}
        <p>{shortcut ? <><b>{shortcut}</b> 복사한 장비를 14초간 오버레이로 표시합니다. 같은 결과에서 다시 누르면 닫힙니다.</> :
          '데스크톱 앱의 오버레이 설정에서 ‘복사한 아이템 감정’을 켜세요. 기본 Alt+I'}</p>
        {tradeKey && shortcut && <p>장비 복사 → <b>{tradeKey}</b> 공식 거래소 검색 → 가격과 화폐명이 보이는 매물 여러 건 복사 → <b>{shortcut}</b> 예상 시세 확인. 같은 검색 조건은 15분간 기억합니다.</p>}
        <small>일반은 베이스와 아이템 레벨 하한, 마법·희귀는 베이스 또는 부위와 주요 옵션 최대 3개(수치 85% 이상)를 적용합니다. 거래소에서 실제 조건을 확인하세요.</small>
        <small>마법은 강한 옵션 1개, 희귀는 2개부터 고성능 후보입니다. 일부 수치만 비교하며 부위별 티어·시세 판정은 제외합니다.</small>
      </div>
      <div className="poe-panel">
        <h3><Download size={18}/> 아이템 필터</h3>
        <p>선택한 일반 베이스는 금색, 고유 베이스는 주황색 테두리로 강조합니다. 같은 베이스의 다른 고유 장비도 표시됩니다.</p>
        <label>일반 베이스의 마법·희귀 강조　
          <select value={level} onChange={e=>setLevel(Number(e.target.value))}>
            <option value={0}>사용 안 함</option>
            {[1,65,75,80,82].map(n=><option key={n} value={n}>아이템 레벨 {n} 이상</option>)}
          </select>
        </label>
        <p>하늘색은 감정 대상입니다. 드롭 시점에는 상세 옵션을 확인할 수 없습니다. 다른 드롭은 숨기지 않습니다.</p>
        <div className="loot-tools">
          <button className="loot-save" disabled={!chosen.length} onClick={download}>.filter 내보내기 · {chosen.length}개</button>
          <button onClick={()=>setSelected(null)}>기본값 · 일반 + 내 빌드</button>
        </div>
        <details><summary>설치 방법 및 파일 미리보기</summary>
          <p>게임 옵션에서 아이템 필터 폴더를 열어 파일을 넣고 PoE2Master를 선택하세요. 기존 필터와 합치려면 아래 내용을 기존 파일 맨 앞에 추가하세요.</p>
          <pre>{filter}</pre>
        </details>
      </div>
    </div>
    <div className="poe-panel">
      <div className="loot-tools">
        <h3>거래 후보</h3>
        <label>고가 기준 <input type="number" min="1" key={threshold} defaultValue={threshold} onBlur={e=>{ const n=Math.max(1,Number(e.target.value)); e.target.value=String(n); setThreshold(n); }} onKeyDown={e=>{if(e.key==="Enter") e.currentTarget.blur();}}/> 엑잘</label>
        <a target="_blank" rel="noreferrer" href="https://www.pathofexile.com/trade2">공식 거래소 ↗</a>
      </div>
      <div className="loot-tools">
        <select aria-label="시세 리그" value={settings.league || ''} onChange={e=>restore({...settings,league:e.target.value})}>
          <option value="">자동 · 현재 챌린지 리그</option>
          {leagues.map(id=><option key={id}>{id}</option>)}
        </select>
        <a href="https://poe.ninja/poe2/economy" target="_blank" rel="noreferrer">poe.ninja ↗</a>
        <b role="status">{failed?'연결 실패 · 1분 후 재시도':market?
          market.league+' · 고유 '+Object.keys(market.quotes).length+'종'+(market.partial?' · 일부 갱신 실패':''):'시세 불러오는 중…'}</b>
        {(failed || market?.partial) && <button onClick={()=>retry(n=>n+1)}>다시 확인</button>}
      </div>
      <p>10분마다 시세를 확인합니다. 고유 장비는 비타락 매물의 추정가를 엑잘로 환산합니다. 일반 베이스 등 시세가 없는 항목은 직접 입력할 수 있습니다. 수동 참고가는 모든 리그에서 공유됩니다.</p>

      <div className="loot-tools">
        {Object.entries(groups).map(([g,list])=><button key={g} aria-pressed={group===g} onClick={()=>setGroup(g)}>{g} {list.length}</button>)}
        <input type="search" placeholder="장비명 또는 빌드 검색" aria-label="장비명 또는 빌드 검색" value={search} onChange={e=>setSearch(e.target.value)}/>
      </div>
      <div className="loot-tools">
        <button disabled={!high.some(i=>filterable(i.base))} onClick={()=>setSelected(high.map(i=>i.name))}>기준가 이상만 선택</button>
        <button disabled={!valid.length} onClick={()=>setSelected([...new Set([...chosen,...valid].map(i=>i.name))])}>검색 결과 추가</button>
        <button disabled={!valid.length} onClick={()=>setSelected(chosen.filter(i=>!valid.includes(i)).map(i=>i.name))}>검색 결과 제외</button>
        <small>기본형이 불분명한 장비는 필터에서 제외됩니다.</small>
      </div>
      <div className="loot-list">
        <table><thead><tr><th>필터</th><th>장비 / 베이스</th><th>관심 이유 · 추천 빌드</th><th>참고가 (엑잘)</th></tr></thead>
          <tbody>{visible.map(i=><tr key={i.name}>
            <td><input type="checkbox" aria-label={i.ko+' 필터 포함'} disabled={!filterable(i.base)} checked={chosen.includes(i)}
              onChange={e=>setSelected((e.target.checked?[...chosen,i]:chosen.filter(x=>x!==i)).map(x=>x.name))}/></td>
            <td><strong className={i.unique?'unique':''}>{i.ko}</strong> {market && <a href={tradeLink(market.league,i)} target="_blank" rel="noreferrer">매물 ↗</a>}<br/><small>{i.name}{i.unique?' · '+i.detail:''}</small></td>
            <td>{i.mine && <b>내 빌드 </b>}{!i.unique?i.detail:!i.builds.length?'시세 목록':i.builds.length===1?i.builds[0]:
              <details><summary>{i.builds[0]} 외 {i.builds.length-1}개</summary>{i.builds.slice(1).join(' / ')}</details>}</td>
            <td>{market?.quotes[i.name] ? <Quote quote={market.quotes[i.name]}/> : <input type="number" aria-label={i.ko+' 참고가'} placeholder="수동" min={0} step="any" value={settings.prices[i.name]??''}
              onChange={e=>{
                const next={...settings.prices};
                if (+e.target.value>0) next[i.name]=+e.target.value;
                else delete next[i.name];
                setPrices(next);
              }}/>} {high.includes(i)&&<b> 고가</b>}</td>
          </tr>)}</tbody>
        </table>
        {!visible.length && <p>조건에 맞는 장비가 없습니다. 검색어나 참고가를 확인하세요.</p>}
      </div>
    </div>
  </section>;
}

function Quote({quote}:{quote:Market['quotes'][string]}) {
  return <><strong>{quote.ex.toLocaleString('ko-KR')}</strong> <small>{quote.stale?'이전 시세':'자동'}<br/>
    {quote.count}건 · {new Date(quote.checked).toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'})}</small></>;
}

function Comparison({search,market,threshold}:{search:{url:string;summary:string};market?:Market;threshold:number}) {
  const [raw,setRaw] = useState('');
  const result = estimate(raw,market?.rates);
  return <div>
    <a href={search.url} target="_blank" rel="noreferrer">공식 거래소 유사 매물 ↗</a> {search.summary}
    <textarea aria-label="복사한 매물 가격" maxLength={100000} value={raw} onChange={e=>setRaw(e.target.value)}
      placeholder="매물 가격과 화폐명을 한 줄에 하나씩 붙여넣으세요. 예) 20 엑잘"/>
    {result ? estimateRows(result,threshold).map(([label,value])=><div key={label}><b>{label}</b> {value}</div>) :
      raw && <small>인식한 가격이 없습니다. 엑잘·신성·카오스 단위를 확인하세요.</small>}
  </div>;
}
