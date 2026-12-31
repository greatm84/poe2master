import { grantedSockets } from '../utils/playerLeveling.mjs';
import React, {useMemo, useState} from 'react';
import type {BuildStage, GemRecord, ResolvedSupportGem, GemLevelUpPolicy, ResolvedAscendancySkill} from '../types';
import './gemInvestment.css';
import {loadLocalViewState,saveLocalViewState} from '../utils/viewStateStorage';

interface Props {
  buildId:string;
  stage:BuildStage;
  gems:GemRecord[];
  level:number;
  maxTier:number;
  owned:Set<string>;
  enabledAscSkills:ResolvedAscendancySkill[];
  player:boolean;
  showEnglish:boolean;
}
type Gem = {id:string|null;nameKo:string;nameEn:string;color:string;craftingLevel?:number;reqCharLevel?:number};
type Card = {
  gem:Gem; supports:ResolvedSupportGem[]; role:string; priority:number; policy:GemLevelUpPolicy;
  active:boolean; reason:string; source?:string|null; inner?:Gem[]; spirit?:boolean;
};

export function manaTarget(gem:GemRecord|undefined, min:number, max:number, multiplier:number, budget:number) {
  const cost=(tier:number)=>{
    const base=gem?.manaByTier?.[tier-1];
    return base==null ? null : Math.round(base*multiplier*10)/10;
  };
  let tier=max;
  if (budget>0 && cost(max)!=null) {
    while (tier>=min && (cost(tier)??Infinity)>budget) tier--;
  }
  return {tier:Math.max(min,tier),cost:cost(Math.max(min,tier)),exceeded:tier<min,ceilingCost:cost(max)};
}

export function GemInvestment({buildId,stage,gems,level,maxTier,owned,player,showEnglish,enabledAscSkills}:Props) {
  const db=useMemo(()=>new Map(gems.map(g=>[g.id,g])),[gems]);
  const [{budget,sustain},setMana]=useState(()=>loadLocalViewState().manaByBuild?.[buildId] ?? {budget:'',sustain:''});
  function changeBudget(field:'budget'|'sustain',value:string){
    const next={budget,sustain,[field]:value};
    setMana(next);
    saveLocalViewState({manaByBuild:{[buildId]:next}});
  }
  const get=(g:Gem)=>db.get(g.id||'');
  const cards:Card[]=[];
  const links=[...stage.skillLinks];
  if (stage.optionalBasic && !links.includes(stage.optionalBasic)) links.push(stage.optionalBasic);
  links.forEach((l,i)=>{
    const g=get(l.active);
    const types=new Set(g?.activeSkillTypes?.flatMap(a=>a.types));
    const inherent=l.sourceType==='item_inherent'||l.active.isInherent;
    const basic=l===stage.optionalBasic;
    const main=player ? i===0 : l.levelUpPolicy==='priority_upgrade'||/주력|메인/.test(l.role);
    const reserved=types.has('HasReservation');
    const utility=!main && !types.has('CreatesMinion') && (['Mark','Travel','AppliesCurse','Warcry','Buff','EmpowersOtherSkill'].some(t=>types.has(t)) ||
      l.levelUpPolicy==='keep_low');
    const policy=inherent?'item_level':l.levelUpPolicy||(main?'priority_upgrade':utility?'keep_low':'optional_upgrade');
    const active=owned.has(l.active.nameKo) && (l.active.reqCharLevel||1)<=level &&
      !(l.replacedBySkill && owned.has(l.replacedBySkill));
    const role=basic?'대체 기본기':main?l.role:reserved?'상시 유지':utility?'보조 효과':types.has('ThrowsTrap')||types.has('SummonsTotem')?'설치':'추가 화력';
    cards.push({gem:l.active,role,policy,priority:main?0:basic?2:utility?3:1,active,
      source:l.trial?[l.grantSourceKo,l.levelUpNote || (types.has('Persistent')?'상시 활성화 확인':types.has('Triggered')?'조건 충족 시 자동 발동':'직접 사용하는 경우 단축키 지정')].join(' · '):l.grantSourceKo,inner:l.socketed,
      supports:inherent?l.supports.slice(0,Math.max(0,grantedSockets(level)-(l.socketed?.length||0))):l.supports,
      reason:l.triggeredBy?l.triggeredBy+'에 넣어 쓰는 구성입니다. 연결 스킬과 소켓을 확보한 뒤 발동 조건을 확인하세요.':
        l.active.nameKo==='악마 신관'?'서로 다른 유효 주문을 먼저 장착하세요. 주문과 보조 젬이 홈을 공유하므로 남는 홈이 없으면 보조 젬은 보류합니다.':
        reserved?'정신력 점유와 활성화 여부를 확인하세요. 여유가 없으면 보유 체크를 해제하세요.':
        basic?'주력기 확보 전이나 마나가 부족할 때 사용합니다. 주력기를 쓰기 시작하면 호환되는 보조 젬을 먼저 옮기세요.':
        main?'가장 자주 쓰는 피해원입니다. 첫 두 소켓부터 채우고 연속 사용이 가능한지 확인하세요.':
        utility?'효과가 충분하면 해금 등급에 두세요. 지속시간이나 효과가 부족할 때만 올리세요.':
        '주력기 연결 후 남는 젬을 사용하세요. 보스전에서 자주 쓸 때 등급을 올리세요.'});
  });
  for(const sk of enabledAscSkills) {
    if(sk.usageMode!=='active' || cards.some(c=>c.gem.nameKo===sk.nameKo)) continue;
    cards.push({gem:{id:null,nameKo:sk.nameKo,nameEn:sk.nameEn||sk.nameKo,color:sk.color},
      role:sk.trialTier+'차 전직',priority:1,policy:'item_level',active:true,
      supports:sk.supports.filter(s=>(s.reqCharLevel||1)<=level).slice(0,grantedSockets(level)),
      reason:sk.bossActionKo || sk.keybindGuideKo});
  }
  for(const g of stage.spiritSetup) cards.push({gem:g,priority:4,role:'정신력',spirit:true,
    policy:g.levelUpPolicy||'optional_upgrade',active:false,supports:g.supports||[],
    reason:g.supportNote || '점유량과 남은 정신력을 확인하세요. 주력기 연결 후 점유가 감당되는 보조 젬만 추가하세요.'});
  cards.sort((a,b)=>Number(b.active)-Number(a.active)||a.priority-b.priority);
  const available=(s:ResolvedSupportGem)=>(s.reqCharLevel||1)<=level && (s.craftingLevel||1)<=(stage.bracket?.maxSupportTier??5);
  const queue=cards.filter(c=>c.active && c.supports.some(available));
  const name=(g:Gem)=><><i className={'gem-dot gem-'+g.color}/> {g.nameKo}{showEnglish&&g.nameEn!==g.nameKo?' ('+g.nameEn+')':''}</>;
  function target(g:Gem,policy:GemLevelUpPolicy,supports:ResolvedSupportGem[]) {
    if(policy==='item_level') return <strong>부여 레벨 적용 · 각인 불필요</strong>;
    if(!g.craftingLevel) return <strong>획득 조건 확인</strong>;
    if((g.reqCharLevel||1)>level || g.craftingLevel>maxTier) return <strong>Lv.{g.reqCharLevel} 해금 후 {g.craftingLevel}등급</strong>;
    const max=policy==='keep_low'?g.craftingLevel:maxTier;
    const linked=supports.filter(available);
    const multiplier=linked.reduce((v,s)=>v*(get(s)?.costMultiplier??100)/100,1);
    const continuous=get(g)?.manaPerSecond;
    const m=manaTarget(get(g),g.craftingLevel,max,multiplier,Number(continuous?sustain:budget));
    return <span>
      <strong>{policy==='keep_low'?'유지':policy==='optional_upgrade'?'여유 시 목표':'우선 목표'} {m.tier}등급</strong>
      {m.cost!=null?' · 예상 마나 '+m.cost+(continuous?' / 초':' / 회'):' · 마나 비용 미확인'}
      {m.exceeded?' · 최소 등급도 예산 초과, 보조 젬 조정':m.tier<max?' · '+max+'등급은 마나 '+m.ceilingCost:''}
    </span>;
  }
  return <details className="poe-panel gem-invest" open>
    <summary>보조 젬 투자 순서와 스킬별 목표 등급 · Lv.{level}</summary>
    <div className="investment-order">{queue.length?queue.map((c,i)=>
      <span key={i}>{i+1}. {c.gem.nameKo} → {c.supports.find(available)?.nameKo}</span>):
      '현재 체크한 스킬에 연결할 보조 젬이 없습니다.'}</div>
    <label>1회당 마나 예산 <input type="number" min="0" step="any" placeholder="제한 없음"
      value={budget} onChange={e=>changeBudget('budget',e.target.value)}/></label>
    <p>초당 마나 회복량을 초당 사용 횟수로 나눠 입력하세요. 예를 들어 초당 30 회복에 2회 시전이면 15입니다. 각 스킬을 단독으로 사용할 때의 기준입니다.</p>
    {cards.some(c=>get(c.gem)?.manaPerSecond) && <>
      <label>지속 스킬 초당 마나 예산 <input type="number" min="0" step="any" placeholder="제한 없음"
        value={sustain} onChange={e=>changeBudget('sustain',e.target.value)}/></label>
      <p>다른 스킬에 쓸 마나를 뺀 초당 회복량을 입력하세요. 포션이 계속 필요하면 등급 상승을 멈추고 비용 배율이 높은 보조 젬부터 빼세요.</p>
    </>}
    <p>RePoE 기본 마나와 보조 젬의 알려진 비용 배율로 추정합니다. 공격 속도, 장비·패시브·별도 감폭·발동 비용은 게임에서 확인하세요.</p>
    {player && <p>각 스킬의 번호순으로 연결하세요. 원본 PoB의 호환 젬과 하위 등급을 먼저 고르고 빈자리는 게임 추천 목록에서 채웠습니다. 같은 젬이 부족하면 앞 순위에 먼저 연결하세요.</p>}
    {cards.map((c,i)=><article key={i} data-investment={c.gem.nameKo}>
      <header><b>{name(c.gem)}</b>
        <small>{c.role} · {c.spirit?'점유 확인':!c.active?'미선택 또는 잠김':queue.includes(c)?(queue.indexOf(c)+1)+'순위':'연결 대기'}</small>
        {(c.active || c.spirit) && target(c.gem,c.policy,c.supports)}
      </header>
      {!c.active && !c.spirit ? <p>{c.source || (c.gem.reqCharLevel?'Lv.'+c.gem.reqCharLevel+' 해금':'')} · 보유 체크 후 연결을 추천합니다.</p> : <>
      <p>{c.source && c.source+' · '}{c.reason}</p>
      {c.gem.nameKo==='회오리바람' && <p>회오리바람은 공격 속도에 따라 초당 비용도 달라집니다. 마나가 부족하면 무리 사이에서는 회전을 풀고, 적이 모인 곳에서만 짧게 사용하세요.</p>}
      {c.inner?.map((g,k)=><p key={k}>↳ 내부 장착 {name(g)} · {target(g,'optional_upgrade',[])}</p>)}
      <div className="investment-links">{c.supports.length?c.supports.map((s,j)=>{
        const mult=get(s)?.costMultiplier;
        return <span key={j} title={s.supportText} className={available(s)?'':'locked'}>
          {j+1} · {name(s)} <small>{s.craftingLevel?s.craftingLevel+'등급':''} {s.reqCharLevel?'Lv.'+s.reqCharLevel+'↑':''}
          {mult!=null&&mult!==100?' · 비용 ×'+mult/100:''}{!available(s)?' · 대기':''}</small></span>;
      }):c.inner?.length?'내부 장착 스킬 우선 · 추가 보조는 보류':'현재 호환 보조 젬 추천 없음 · 소켓을 비워 두세요.'}</div>
      </>}
    </article>)}
  </details>;
}
