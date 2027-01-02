import type { ClassBuild } from '../types';
import { useState } from 'react';

export function VideoLink({href,children}:{href:string;children:string}) {
  const [status,setStatus]=useState<{url:string;ok:boolean}>();
  const copy=async()=>{
    try {
      await navigator.clipboard.writeText(href);
      setStatus({url:href,ok:true});
    } catch {
      setStatus({url:href,ok:false});
    }
  };
  return <span>
    <Source href={href}>{children}</Source>{' '}
    <button className="poe-btn-ghost" type="button" style={{fontSize:11,padding:'2px 6px'}}
      onClick={copy} title="영상이 닫히면 주소를 복사해 다른 브라우저에서 여세요">
      {status?.url===href && status.ok?'주소 복사됨':'영상 주소 복사'}
    </button>
    {status?.url===href && !status.ok && <input aria-label="복사할 영상 주소" readOnly value={href}
      onFocus={e=>e.target.select()}/>}
  </span>;
}

const date = (at?:number) => at ? new Date(at).toLocaleString('ko-KR',{timeZone:'Asia/Seoul',dateStyle:'short',timeStyle:'short'}) : '수집 실패';
const diff = (value:number) => (value>0?'+':'')+value;
function Source({href,children}:{href:string;children:string}) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children} ↗</a>;
}

export function RecommendationDetails({build}:{build:ClassBuild}) {
  const r=build.recommendation;
  if (!r) return null;
  const {guide,sim}=r;
  return <details className="rank-detail">
    <summary>
      <strong>추천 근거와 출처</strong>　{sim.skill} · 고유 장비 효과 {diff(sim.gain)}점
      {r.difference && <span>　{r.rank===1&&!r.variant?'차순위':'1위'} 대비 {['메타','가이드','시뮬레이션'].map((label,i)=>label+' '+diff(r.difference![i])).join(' / ')}</span>}
      {(r.stale || r.playerStale) && <em>　일부 이전 자료 사용 또는 수집 실패</em>}
    </summary>
    <div className="rank-columns">
      <section>
        <strong>유저 메타　{r.usage} / 30</strong>
        <p>{r.metaAt ? <>{r.league} · {r.total?.toLocaleString()}명<br/>{build.ascendancyNameKo} {r.share==null ? '상위 '+r.top+'개 밖 · 관측 점수 0점' : r.share.toFixed(2)+'%'}<br/>
          전직 점유율을 1위 전직 점유율로 나눈 비율을 사용합니다.</> : '전직 통계 없음 · 해당 배점의 절반 적용'}</p>
        <Source href={r.sources.meta}>poe.ninja</Source> · {date(r.metaAt)}
        <p>{r.samples ? <>이 직업의 공개 PoB {r.samples}건 중 전직과 주력기가 일치하는 기록 {r.matching}건.
          전직 비율과 표본 내 일치율의 제곱근에 각각 15점을 곱합니다. 가이드에 연결된 공개 PoB 표본으로 전체 유저 분포와 다를 수 있습니다.<br/>
          <Source href={'https://www.poebuilds.cc/poe2/'+build.classId.toLowerCase()}>PoE Builds</Source> · {date(r.playersAt)}</> :
          '확인된 공개 PoB 표본 없음 · 전직 비율의 제곱근에 30점을 곱합니다.'}</p>
        {!!r.excluded && <p>이 직업의 PoB 중 전직·주력기·패시브 확인이 부족한 {r.excluded}건은 제외했습니다.</p>}
        {!!r.pending && <p>전체 직업에서 아직 읽지 않은 링크 {r.pending}건은 다음 수집 때 이어서 확인합니다.</p>}
      </section>
      <section>
        <strong>영상과 전문 가이드　{r.media} / 20</strong>
        <p>{!r.guidesAt && !guide ? '목록 없음 · 중립값 10점' : guide ?
          <>YouTube {guide.videos}개 · 가이드 및 플래너 {guide.links.length}개<br/>
            {guide.video && <VideoLink href={guide.video}>대표 영상</VideoLink>}
            {guide.links.map((link,i)=><Source key={link} href={link}>{(link.includes('maxroll.gg')?'Maxroll ':'Mobalytics ')+(i+1)}</Source>)}</>
          : '공개 목록 '+r.guideCount+'건 중 주력 스킬과 전직이 모두 일치하는 항목 없음 · 0점'}</p>
        <p>영상당 3점(최대 12점), 가이드 링크당 4점(최대 8점). 공개 목록에 없는 자료는 집계에서 제외합니다.</p>
        <Source href={guide?.url || r.sources.guides}>{r.fallbackVideo?'PoE Builds':'PoE2 Sensei'}</Source> · {date(r.fallbackVideo?r.playersAt:r.guidesAt)}
      </section>
      <section>
        <strong>능력치 시뮬레이션　{r.simulation} / 50</strong>
        <p>종결 주력기 · {sim.skill}<br/>
          공격 지수 {sim.hit?.toLocaleString() ?? '산출 불가 · 중립값 12.5점'} / 방어 지수 {sim.pool.toLocaleString()}<br/>
          호환 확인 보조 젬 {sim.supports.length}개 · {sim.supports.join(' / ')}<br/>
          {sim.profile && <>{sim.profile.dot?'초당 물리 지속 피해':'기본값'} {sim.profile.base} · {sim.profile.ms}ms · 특수 효과 및 무기 ×{sim.multiplier.toFixed(2)}<br/></>}
          피해 {diff(sim.damage)}% · 속도 {diff(sim.speed)}% · 적용 옵션 {sim.matched}개</p>
        <Source href={r.sources.skills}>RePoE2</Source> · {date(r.skillsAt)}<br/>
        <Source href="https://github.com/grindinggear/poe2-skilltree-export">GGG 트리</Source>
        <Source href="https://poe2db.tw/kr/Unique_item">PoE2DB 고유 장비</Source>
        <Source href="https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2">PoB</Source>
      </section>
    </div>
    <strong>고유 장비 조합 · 고유 장비 제외 시와 비교 {diff(sim.gain)}점</strong>
    {build.prediction && <p>자체 예측은 직접 사용하는 주력기 후보에서 보조젬의 효과 유형·스킬 태그·등급·게임 추천 여부에 가중치를 주고 비용 배율로 나눕니다. 이 적합도({build.prediction.score})의 10%를 시뮬레이션 점수에 더해 직업별 한 조합을 고릅니다. 피해 자료가 있는 조합을 우선합니다. 전체 순위에는 기존 30·20·50점 기준만 적용합니다. 표본 일치는 전직과 주력기에 한정됩니다.</p>}
    {sim.contributions?.length ? <>
      <p>같은 전직·주력기 표본의 장착 건수와 해당 장비 하나만 뺐을 때의 점수 차이입니다. 0점은 계산된 변화가 없다는 뜻입니다.</p>
      <div className="rank-columns">{sim.contributions.map((c,i)=><section key={i}>
        <strong>{c.nameKo}</strong>　{c.count}/{r.matching}건 · {diff(c.delta)}점
      </section>)}</div>
    </> : <p>{sim.items.join(' · ') || '고유 장비 없음'}</p>}
    {!!sim.effects.length && <ul>{sim.effects.map((s,i)=><li key={i}>{s}</li>)}</ul>}
    {!!sim.conditional.length && <p><em>추가 조건 및 비용 · 점수 미반영</em>　{sim.conditional.join(' / ')}</p>}
    {!!sim.alternatives.length && <details>
      <summary>다른 장비의 조건부 효과 · 점수 미반영 {sim.alternatives.length}건</summary>
      <ul>{sim.alternatives.map(s=><li key={s}>{s}</li>)}</ul>
    </details>}
    <details>
      <summary>계산 조건과 한계 · 패치 v{r.version} · 수집 시각은 한국 시간</summary>
      <p>종결 단계 첫 스킬의 20레벨 첫 피해 수치를 사용합니다. 기본 무기 피해 100 또는 주문 평균 피해에 트리와 장비의 피해·속도 및 특수 효과를 적용하고 사용 시간(초)으로 나눕니다.
      방어 지수는 기본 생명력 2,000에 생명력 옵션을 적용한 뒤 (1 + 방어 관련 증가율 합계 ÷ 500)을 곱합니다. 공격은 25 × 지수 ÷ (지수 + 800), 방어는 20 × 지수 ÷ (지수 + 3,000)입니다. 호환 확인된 보조 젬은 종류당 1점, 최대 5점입니다.</p>
      <p>공개 PoB는 장착 장비 조합을 유지하고 인식한 희귀 옵션과 고유 장비 DB의 중간값으로 평가합니다. 기존 가이드는 부위별 장비 후보를 두 차례 비교합니다. 전직과 주력기가 같으면 최고점 조합만 TOP 3에 올립니다.
      일부 조건부 효과, 보조 젬별 피해 배율, 부가 지속 피해, 다중 적중, 소모 자원 및 적 저항은 계산에서 빠져 있습니다. 비교용 지수이며 실제 DPS나 장착 가능 여부를 보장하지 않습니다.</p>
      <p>서버 시작 시와 매시간 패치를 확인합니다. 외부 통계는 6시간마다 갱신하고 실패 시 같은 패치에서 24시간 이내 수집값을 사용합니다. 영상과 전직 통계에는 패치 이전 기록이 포함될 수 있습니다.</p>
    </details>
  </details>;
}
