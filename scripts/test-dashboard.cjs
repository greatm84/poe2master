// Isolate cache, server, Electron profile and window state across two real launches.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
if(!process.versions.electron){
  const dir=fs.mkdtempSync(path.join(root,'.overlay-test-'));
  try {
    for (const d of ['server','electron','dist']) fs.cpSync(path.join(root,d),path.join(dir,d),{recursive:true});
    const cache=path.join(dir,'data/cache');
    fs.mkdirSync(cache,{recursive:true});
    for(const name of ['gems','uniques','passive-tree','builds-resolved','meta-version','player-exports','recommendation-sources']){
      const f='data/cache/'+name+'.json';
      if(fs.existsSync(path.join(root,f))) fs.copyFileSync(path.join(root,f),path.join(dir,f));
    }
    fs.writeFileSync(path.join(cache,'overlay-settings.json'),JSON.stringify({enabled:false,auto:false}));
    const custom=['custom','customRestore'];
    for (const pass of (process.argv.includes('--custom')?custom:['set','restore','newPort','all',...custom])){
      const result=spawnSync(require('electron'),[__filename,dir,pass],{stdio:'inherit',timeout:pass==='all'?180000:80000,
        env:{...process.env,PORT:pass==='newPort'?'32942':'32941',POE2_DEV_URL:''}});
      if(result.error) throw result.error;
      assert.equal(result.status,0,pass);
    }
  } finally {
    if(path.dirname(dir)===root && /^\.overlay-test-\w+$/.test(path.basename(dir)))fs.rmSync(dir,{recursive:true,force:true,maxRetries:5});
  }
  return;
}
const {app,BrowserWindow}=require('electron');
const [, ,dir,pass]=process.argv;
assert(path.dirname(dir)===root && /^\.overlay-test-\w+$/.test(path.basename(dir)));
app.setPath('userData',dir);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const conduit='폭풍이 치는 바다의 도관';
const classic='duelist-maa-cyclone', player='player-2f680';
const live=process.env.POE_TEST_VIDEO==='1';
const opened=[];
if(!live)require('electron').shell.openExternal=async url=>{opened.push(url)};
async function test(){
  let win;
  for(let i=0;i<120;i++){
    await wait(200);
    win=BrowserWindow.getAllWindows().find(w=>w.isFocusable() && w.webContents.getURL().startsWith('http://127.0.0.1:'));
    if(win && await win.webContents.executeJavaScript("!!document.querySelector('.engravable-gems-panel')"))break;
  }
  assert(win);
  const errors=[];
  win.webContents.on('console-message',event=>{if(event.level==='error')errors.push(event.message)});
  const run=js=>win.webContents.executeJavaScript(js,true);
  const click=async (selector,match='')=>{
    const ok=await run('(()=>{const b=[...document.querySelectorAll('+JSON.stringify(selector)+')].find(b=>b.textContent.includes('+JSON.stringify(match)+')); if(!b)return false; const d=b.closest("details");if(d)d.open=true;b.scrollIntoView({block:"center"});b.click();return true})()');
    assert(ok,selector+' '+match);
    await wait(240);
  };
  const select=id=>click('[data-build-id="'+id+'"]');
  const skill=name=>click('[data-skill="'+name+'"]');
  const state=()=>run(`(()=>{
    const text=label=>[...document.querySelectorAll('div')].find(x=>x.textContent.trim()===label)?.nextElementSibling?.textContent||'';
    const saved=JSON.parse(localStorage.getItem('poe2master_view_state_v1'));
    const card=document.querySelector('[data-granted-skill="폭풍이 치는 바다의 도관"]');
    return {id:saved.selectedBuildId,level:document.querySelector('input[type=range]')?.value,tab:document.querySelector('.tab-btn.active')?.textContent,
      map:text('일반 사냥 (매핑)'),boss:text('정예 · 보스전'),priority:document.querySelector('.investment-order')?.textContent,
      trial:[...document.querySelectorAll('button[aria-pressed=true]')].find(b=>b.textContent.includes('차 ('))?.textContent,
      count:card?.querySelectorAll('.gem-chip:not(.active-gem)').length||0,
      enabled:document.querySelector('[data-skill="폭풍이 치는 바다의 도관"]')?.getAttribute('aria-pressed')};
  })()`);
  const check=async (id,primary,enabled=true)=>{
    const s=await state();
    console.log(pass,s.id,s.level,s.tab,'boss',s.boss.slice(0,50),'gems',s.priority,'asc',s.enabled,s.count);
    assert.equal(s.id,id); assert.equal(s.level,'26');assert(s.tab.includes('보조젬'));
    assert.equal(s.trial,id===classic?'2차 (4P)':'1차 (2P)');
    assert(!s.priority.includes(primary)&&!s.map.includes(primary)&&!s.boss.includes(primary));
    assert.equal(s.enabled,String(enabled));assert.equal(s.boss.includes(conduit),enabled);
    assert.equal(s.priority.includes(conduit),enabled);
    assert.equal(s.count,enabled?2:0);
  };
  await wait(700);
  if(pass==='customRestore'){
    const s=await state();
    assert.equal(s.id,'huntress-spiritwalker-rake');
    assert.equal(s.trial,'1차 (2P)');
    assert.equal(s.level,'26');
    assert(s.map.includes('갈퀴질') && !s.boss.includes('피의 사냥') && !s.priority.includes('피의 사냥'));
    console.log('PASS: custom restore');
    return;
  }
  if(pass==='custom'){
    await click('.class-tile','헌트리스');
    await click('.tab-btn','스킬 · 보조젬');
    assert.equal(await run(`document.querySelectorAll('[aria-label="시너지 커스텀 빌드"] button').length`),4);
    const id='huntress-spiritwalker-rake';
    await select(id);
    await run(`(()=>{const input=document.querySelector('input[type=range]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'26');input.dispatchEvent(new Event('input',{bubbles:true}))})()`);
    await wait(350);
    await click('button','1차 (2P)');
    const s=await state();
    console.log(s);
    assert.equal(s.id,id);
    assert.equal(s.trial,'1차 (2P)');
    assert(s.map.includes('갈퀴질') && s.boss.includes('피의 사냥'));
    await skill('피의 사냥');
    const off=await state();
    assert(!off.boss.includes('피의 사냥') && !off.priority.includes('피의 사냥'));
    await skill('피의 사냥');
    assert.equal((await state()).boss,s.boss);
    await skill('피의 사냥');
    await wait(600);
    assert.deepEqual(errors,[]);
    return;
  }
  if(pass==='all'){
    await click('.tab-btn','스킬 · 보조젬');
    const report=await run(`(async()=>{
      const pause=()=>new Promise(resolve=>setTimeout(resolve,100));
      const input=document.querySelector('input[type=range]');
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'95');
      input.dispatchEvent(new Event('input',{bubbles:true}));
      await pause();
      const report={classic:0,player:0,prediction:0,checks:0,missing:[],failures:[]};
      const getSkill=name=>[...document.querySelectorAll('[data-skill]')].find(e=>e.dataset.skill===name);
      const first=()=>document.querySelector('.investment-order span')?.textContent?.split(' → ')[0].replace(/^\\d+\\. /,'');
      for(const tile of [...document.querySelectorAll('.class-tile')]){
        tile.click();
        await pause();
        const ids=[...document.querySelectorAll('[data-build-id]')].map(b=>b.dataset.buildId);
        for(const id of ids){
          const button=[...document.querySelectorAll('[data-build-id]')].find(b=>b.dataset.buildId===id);
          if(!button)throw Error(id+' missing');
          const d=button.closest('details');if(d)d.open=true;
          button.click();
          await pause();
          if(!document.querySelector('.engravable-gems-panel') || !document.body.textContent.includes('정예 · 보스전') ||
             JSON.parse(localStorage.getItem('poe2master_view_state_v1')).selectedBuildId!==id) throw Error(id+' render');
          report[id.startsWith('player-')?'player':id.startsWith('predict-')?'prediction':'classic']++;
          const name=first();
          if(!name || !getSkill(name)){report.missing.push([id,name]);continue;}
          getSkill(name).click();
          await pause();
          if(first()===name || getSkill(name)?.getAttribute('aria-pressed')==='true')report.failures.push([id,name,'off']);
          getSkill(name)?.click();
          await pause();
          if(first()!==name)report.failures.push([id,name,'on']);
          report.checks++;
        }
      }
      return report;
    })()`);
    console.log('Desktop census',JSON.stringify(report));
    assert(report.classic>=30 && report.player>0 && report.checks>0);
    assert.equal(report.prediction,10);
    assert.deepEqual(report.missing,[]);
    assert.deepEqual(report.failures,[]);
    assert.deepEqual(errors,[]);
    return;
  }
  if(pass!=='set'){
    await check(player,'충전 베기',false);
    await select(classic);
    await check(classic,'회오리바람');
    await select(player);await check(player,'충전 베기',false);assert.deepEqual(errors,[]);console.log('PASS: restart and per-build isolation');return;
  }
  await click('.class-tile','듀얼리스트');
  await click('.tab-btn','스킬 · 보조젬');
  await run(`(()=>{const input=document.querySelector('input[type=range]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'26');input.dispatchEvent(new Event('input',{bubbles:true}))})()`);
  await wait(350);
  for(const [id,primary] of [[classic,'회오리바람'],[player,'충전 베기']]){
    await select(id);
    await click('button','미전직');
    const before=await state();
    assert.equal(before.enabled,undefined);
    assert(!before.boss.includes(conduit)&&!before.count);
    await click('button',id===classic?'2차 (4P)':'1차 (2P)');
    await wait(150);
    const on=await state();
    assert(on.priority.includes(conduit));
    assert(on.boss.includes(conduit)&&!on.map.includes(conduit)&&on.count===2);
    assert(on.priority.includes(primary));
    await skill(conduit);
    const off=await state();
    assert(!off.priority.includes(conduit));assert.equal(off.count,0);
    assert(!off.boss.includes(conduit));
    await skill(conduit);
    await skill(primary);
    await check(id,primary);
    if(id===player){
      await skill(conduit);
      await check(id,primary,false);
      const href=await run("[...document.links].find(a=>a.href.includes('youtube.com/watch'))?.href");
      assert(href?.startsWith('https://www.youtube.com/watch?v='));
      if(!live){
        // Never change the user's clipboard in a regression test.
        await run("Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.copied=text}}});true");
        await click('button','영상 주소 복사');
        assert.equal(await run('window.copied'),href);
      }
      await click('a','관련 영상');
      if(!live){
        let webWin;
        for(let i=0;i<20;i++){
          webWin=BrowserWindow.getAllWindows().find(w=>w!==win && !w.isDestroyed() && w.isVisible());
          if(webWin)break;
          await wait(100);
        }
        assert(webWin,'in-app web window did not open');
        assert.equal(opened.length,0);
        const expected=await run("[...document.links].find(a=>a.innerText.includes('관련 영상')).href");
        const navUrl=webWin.webContents.getURL() || '';
        assert(!navUrl || navUrl.startsWith('https://www.youtube.com/'), 'unexpected webWin url: '+navUrl);
        webWin.destroy();
        assert(expected.startsWith('https://www.youtube.com/watch?v='));
      } else await wait(25000);
      assert(win.isVisible());
    }
  }
  await wait(900);
  assert.deepEqual(errors,[]);
  win.close();
  await wait(300);
  assert(!win.isDestroyed()&&!win.isVisible());
  console.log('PASS: tray hide, video handoff, triggers');
}
require(path.join(dir,'electron/main.cjs'));
test().then(()=>app.quit()).catch(e=>{console.error(e);app.exit(1)});
