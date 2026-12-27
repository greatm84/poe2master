const { BrowserWindow, Tray, Menu, globalShortcut, screen, ipcMain, dialog, clipboard } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const { defaults, labels, detectLog, followLog, matches, validateKeys, gearCard } = require('./guide.cjs');

module.exports = function startOverlay(main, icon, dir, guide, showMain) {
  const file = path.join(dir, 'overlay-settings.json');
  let prefs = { enabled:true, auto:true, keys:defaults, position:'right', log:'' };
  try {
    const saved = JSON.parse(fs.readFileSync(file,'utf8'));
    for (const [action,key] of Object.entries(defaults)) {
      if (!(action in saved.keys)) saved.keys[action] = Object.values(saved.keys).includes(key) ? '' : key;
    }
    validateKeys(saved.keys);
    prefs = { ...prefs, ...saved };
  } catch {}
  let data, zone = '', act = 0, mode = '', status = '', timer, stop, failed = [], target;
  let detected = detectLog();
  const gearOnly = ['slot','item','copy'];
  let slot = 0, item = 0, feedback = '';
  const tray = new Tray(icon);
  tray.setToolTip('PoE 2 마스터 · 우클릭으로 메뉴 열기');
  tray.on('click', showMain);
  const panel = new BrowserWindow({
    show:false, width:390, height:480, transparent:true, frame:false, focusable:false,
    resizable:false, skipTaskbar:true, hasShadow:false, alwaysOnTop:true,
    webPreferences:{ preload:path.join(__dirname,'panel-preload.cjs'), sandbox:true, contextIsolation:true }
  });
  panel.setIgnoreMouseEvents(true);
  panel.setAlwaysOnTop(true,'screen-saver');
  panel.loadFile(path.join(__dirname,'panel.html'));
  panel.webContents.on('did-finish-load', () => { if (mode) render(); });

  function hide() {
    clearTimeout(timer);
    if (mode === 'gear') releaseGear();
    mode = '';
    target = null;
    panel.hide();
  }
  function localQuests() {
    return guide.items.filter(q => matches(q,zone) && !data.completed.includes(q.id))
      .sort((a,b) => Number(b.priority==='essential') - Number(a.priority==='essential'));
  }
  function render() {
    if (!mode || !data) return;
    const area = screen.getDisplayNearestPoint(screen.getCursorScreenPoint()).workArea;
    panel.setPosition(area.x + (prefs.position === 'left' ? 20 : area.width - 410), area.y + 64);
    const current = localQuests();
    const pending = guide.items.filter(q => q.priority === 'essential' && !data.completed.includes(q.id)
      && q.actNumber <= (act || data.act));
    target = mode === 'quest' ? current[0]?.id : null;
    const card = mode === 'gear' ? gearCard(data,slot,item) : null;
    const rows = card ? card.rows : mode === 'gems' ? data.gems : mode === 'pending'
      ? pending.map(q => [q.actNumber+'막 · '+q.areaKo, q.questOrTargetKo+'  /  '+q.rewardLabelKo])
      : current.slice(0,1).map(q => [(q.priority==='essential'?'필수':'추천')+' · '+q.questOrTargetKo,
        q.rewardLabelKo+'\n'+q.howToKo]);
    const title = mode === 'quest' ? zone || '지역 감지 대기 중' :
      mode === 'pending' ? '현재 막까지 미완료 필수 · '+pending.length : data.build+' · Lv.'+data.level;
    const note = mode === 'quest' && !zone ? status : '표시할 항목이 없습니다.';
    const hint = card ? feedback || [
      ['slot','부위'], ...(card.count>1 ? [['item','후보']] : []),
      ...(card.name ? [['copy','복사']] : [])
    ].map(([id,label]) => (prefs.keys[id] && !failed.includes(prefs.keys[id]) ? prefs.keys[id] : '트레이')+' '+label).join(' · ')
      : target && prefs.keys.done ? prefs.keys.done+'  첫 항목 완료' : labels[mode];
    panel.webContents.send('guide:draw', {title,rows,note,hint, key:prefs.keys[mode]});
    panel.showInactive();
  }
  function show(next, temporary=false) {
    clearTimeout(timer);
    if (mode === 'gear') releaseGear();
    mode = next;
    if (mode === 'gear') {
      feedback = '';
      for (const name of gearOnly) {
        const key = prefs.keys[name];
        if (!key) continue;
        try { if (globalShortcut.register(key,()=>action(name))) continue; } catch {}
        failed.push(key);
      }
      menu();
    }
    render();
    if (temporary) timer = setTimeout(hide, 14000);
  }
  function releaseGear() {
    for (const name of gearOnly) {
      const key = prefs.keys[name];
      if (key && globalShortcut.isRegistered(key)) globalShortcut.unregister(key);
      failed = failed.filter(k=>k!==key);
    }
    mode = '';
    menu();
  }
  function action(name) {
    if (!prefs.enabled || !data) return;
    if (gearOnly.includes(name)) {
      if (mode !== 'gear' || !panel.isVisible()) return;
      feedback = '';
      if (name === 'slot') { slot = (slot+1)%data.gear.length; item = 0; }
      if (name === 'item') item++;
      if (name === 'copy') {
        const card = gearCard(data,slot,item);
        if (card.name) clipboard.writeText(card.name);
        feedback = card.name ? '이름 복사 완료 · 거래소에서 Ctrl+V' : '현재 레벨의 복사 가능한 고유 장비 없음';
      }
      render();
      return;
    }
    if (name === 'done') {
      if (target && panel.isVisible()) {
        main.webContents.send('guide:complete',data.id,target);
        target = null;
      }
    } else if (name === mode) hide();
    else show(name);
  }
  function settings() {
    showMain();
    main.webContents.send('desktop:menu-action','settings');
  }
  function register(config) {
    globalShortcut.unregisterAll();
    const errors = [];
    if (config.enabled) for (const name of Object.keys(defaults)) {
      const key = config.keys[name];
      if (!key || gearOnly.includes(name)) continue;
      try { if (globalShortcut.register(key, () => action(name))) continue; } catch {}
      errors.push(key);
    }
    return errors;
  }
  function menu() {
    tray.setContextMenu(Menu.buildFromTemplate([
      {label:'대시보드 열기',click:showMain},
      {label:'오버레이 활성화',type:'checkbox',checked:prefs.enabled,click:() => {
        try { save({...prefs, enabled:!prefs.enabled}); }
        catch (e) { menu(); dialog.showErrorBox('오버레이 설정',e.message); }
      }},
      ...Object.keys(defaults).map(name => ({
        label: labels[name] + (prefs.keys[name] ? '    '+prefs.keys[name] : ''),
        enabled:prefs.enabled && (!gearOnly.includes(name) || mode==='gear'),click:() => action(name)
      })),
      {label:'오버레이 숨기기',click:hide},
      {type:'separator'},
      {label:'단축키 및 오버레이 설정',click:settings},
      {label:'종료',role:'quit'}
    ]));
  }
  function monitor() {
    stop?.();
    zone = ''; act = 0;
    status = prefs.enabled ? '로그 파일을 선택하세요' : '사용 안 함';
    const log = prefs.log || detected;
    if (!prefs.enabled || !log) return;
    stop = followLog(log, (name, initial, chapter) => {
      zone = name;
      const found = guide.items.find(q => matches(q,zone));
      const enteredAct = chapter && chapter !== act;
      act = found?.actNumber || chapter || act;
      if (!initial && data && prefs.auto && (enteredAct || localQuests().length)) {
        show(localQuests().length ? 'quest' : 'pending',true);
      } else if (mode === 'quest') hide();
      else if (mode) render();
    }, s => { status = s; });
  }
  function save(next) {
    validateKeys(next.keys);
    hide();
    if (next.log && !/^(KakaoClient|LatestClient|Client)\.txt$/i.test(path.basename(next.log)))
      throw Error('게임의 Client.txt 또는 KakaoClient.txt를 선택하세요.');
    const errors = register(next);
    try {
      if (errors.length) throw Error('등록할 수 없는 단축키입니다. 다른 키를 선택하세요. '+errors.join(', '));
      fs.mkdirSync(dir,{recursive:true});
      fs.writeFileSync(file+'.tmp', JSON.stringify(next,null,2));
      fs.renameSync(file+'.tmp',file);
    } catch (e) { failed = register(prefs); throw e; }
    prefs = next;
    failed = [];
    hide();
    menu();
    if (!prefs.log) detected = detectLog();
    monitor();
  }
  function handle(name, fn) {
    ipcMain.handle('guide:'+name,(e,...args) => {
      if (e.sender !== main.webContents || e.senderFrame !== main.webContents.mainFrame) throw Error('Invalid sender');
      return fn(...args);
    });
  }
  handle('state', value => {
    if (value.id !== data?.id || value.level !== data?.level) { slot = item = 0; feedback = ''; }
    data = value;
    if (mode) render();
  });
  handle('settings', () => ({...prefs, detected, failed, status, zone}));
  handle('browse', async () => (await dialog.showOpenDialog(main,{
    title:'PoE 2 로그 선택',filters:[{name:'게임 로그',extensions:['txt']}],properties:['openFile']
  })).filePaths[0]);
  handle('save', ({enabled,auto,position,keys,log}) => {
    try { save({enabled,auto,position,keys,log}); return ''; } catch (e) { return e.message; }
  });
  failed = register(prefs);
  menu();
  monitor();
  if (failed.length) main.webContents.once('did-finish-load', settings);
  return () => {
    stop?.();
    clearTimeout(timer);
    globalShortcut.unregisterAll();
    tray.destroy();
    panel.destroy();
  };
};
