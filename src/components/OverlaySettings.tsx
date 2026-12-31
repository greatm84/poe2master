import React, { useEffect, useRef, useState } from 'react';
import { getDesktopBridge, GuideSettings } from '../utils/desktopBridge';

const actions = {quest:'현재 지역 퀘스트', done:'화면에 표시된 퀘스트 완료', gems:'빌드 스킬 젬', pending:'미완료 필수 퀘스트',
  inspect:'복사한 아이템 감정', trade:'유사 매물 검색', gear:'부위별 추천 장비', slot:'장비 창 · 다음 부위', item:'장비 창 · 다음 고유 장비', copy:'장비 창 · 거래소용 이름 복사'};
const keys = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', ...Array.from({length:24},(_,i)=>'F'+(i+1))];

export function OverlaySettings({ close }: {close:()=>void}) {
  const api = getDesktopBridge()!;
  const dialog = useRef<HTMLDialogElement>(null);
  const [form,set] = useState<GuideSettings>();
  const [error,report] = useState('');
  useEffect(() => {
    dialog.current?.showModal();
    api.guideSettings().then(set).catch(e=>report(e.message));
  },[api]);
  async function save() {
    if (!form) return;
    try {
      const msg = await api.saveGuide(form);
      if (msg) report(msg);
      else close();
    } catch (e) { report(String(e)); }
  }
  return <dialog ref={dialog} className="guide-settings" onCancel={close}>
    <h2>단축키 및 오버레이 설정</h2>
    {form && <>
      <label><input type="checkbox" checked={form.enabled} onChange={e=>set({...form,enabled:e.target.checked})}/> 오버레이 및 전역 단축키 사용</label>
      <div className="guide-line">
        <label><input type="checkbox" checked={form.auto} onChange={e=>set({...form,auto:e.target.checked})}/> 지역 진입 시 14초간 안내</label>
        <select aria-label="표시 위치" value={form.position} onChange={e=>set({...form,position:e.target.value})}>
          <option value="right">오른쪽 위</option><option value="left">왼쪽 위</option>
        </select>
      </div>
      <p>앱을 트레이로 숨겨도 단축키는 모든 프로그램에서 작동합니다.</p>
      {Object.entries(actions).map(([id,label])=>{
        const parts = form.keys[id].split('+');
        const key = parts.pop()!;
        const mod = parts.join('+');
        const change = (m:string,k:string) => set({...form,keys:{...form.keys,[id]:[m,k].filter(Boolean).join('+')}});
        return <div key={id} className="guide-line">
          <span style={{flex:1}}>{label}</span>
          <select aria-label={label+' 조합'} value={key?mod:'off'} onChange={e=>{
            const m=e.target.value;
            if (m==='off') change('','');
            else change(m, !key || ((!m || m==='Shift') && key.length===1) ? 'F1':key);
          }}>
            <option value="off">사용 안 함</option>
            {['Alt','Ctrl','Ctrl+Alt','Alt+Shift','Ctrl+Shift','Ctrl+Alt+Shift','Shift',''].map(m=><option key={m} value={m}>{m||'기능 키만'}</option>)}
          </select>
          <select disabled={!key} aria-label={label+' 키'} value={key} onChange={e=>change(mod,e.target.value)}>
            {!key && <option value="">—</option>}
            {keys.filter(k=>k.length>1 || /Alt|Ctrl/.test(mod)).map(k=><option key={k}>{k}</option>)}
          </select>
        </div>;
      })}
      <div className="guide-line">
        <strong style={{flex:1}}>게임 로그</strong>
        <button onClick={()=>set({...form,log:''})}>자동 감지</button>
        <button onClick={async()=>{const log=await api.browseLog(); if(log)set({...form,log});}}>파일 선택</button>
      </div>
      <p>{form.log||form.detected||'Client.txt 또는 KakaoClient.txt를 선택하세요.'}<br/>
      현재 상태 · {form.status} {form.zone && ' / '+form.zone}</p>
      {form.failed.length>0 && <div role="alert">등록 실패 · {form.failed.join(', ')} — 다른 조합을 선택하세요.</div>}
    </>}
    {error && <div role="alert">{error}</div>}
    <div className="guide-line" style={{justifyContent:'flex-end'}}>
      <button onClick={close}>취소</button><button style={{color:'#ffda92'}} disabled={!form} onClick={save}>저장 및 적용</button>
    </div>
  </dialog>;
}
