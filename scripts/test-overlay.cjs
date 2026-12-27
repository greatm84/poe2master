// Run with node scripts/test-overlay.cjs after building the UI.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.join(__dirname,'..');
if (!process.versions.electron) {
  const temp = fs.mkdtempSync(path.join(root,'.overlay-test-'));
  try {
    const result = require('node:child_process').spawnSync(require('electron'),[__filename,temp],
      {stdio:'inherit',timeout:60000});
    if (result.error) throw result.error;
    process.exitCode = result.status ?? 1;
  } finally {
    if (path.dirname(temp) === root && /^\.overlay-test-\w+$/.test(path.basename(temp))) {
      fs.rmSync(temp,{recursive:true,force:true,maxRetries:4});
    }
  }
  return;
}
const { app, BrowserWindow, Tray, globalShortcut } = require('electron');
const temp = process.argv[2];
assert(path.dirname(temp) === root && /^\.overlay-test-\w+$/.test(path.basename(temp)));
const cache = path.join(temp,'data/cache');
fs.mkdirSync(cache,{recursive:true});
for (const name of ['electron','dist','server']) fs.cpSync(path.join(root,name),path.join(temp,name),{recursive:true});
for (const name of ['builds-resolved','gems','meta-version','passive-tree','uniques']) {
  fs.copyFileSync(path.join(root,'data/cache',name+'.json'),path.join(cache,name+'.json'));
}
const log = path.join(temp,'Client.txt');
fs.writeFileSync(log,'');
const settings = {enabled:true, auto:true, position:'right', keys:{quest:'Ctrl+Alt+F8',done:'',pending:'',gems:''},log};
fs.writeFileSync(path.join(cache,'overlay-settings.json'),JSON.stringify(settings));
app.setPath('userData',temp);
let menu;
const original = Tray.prototype.setContextMenu;
Tray.prototype.setContextMenu = function(m) { menu=m; return original.call(this,m); };
const wait = ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn) {
  for(let i=0;i<60;i++){ if(await fn()) return; await wait(150); }
  throw Error('Timeout: '+fn);
}
async function test() {
  await until(()=>menu && BrowserWindow.getAllWindows().length===2);
  const main = BrowserWindow.getAllWindows().find(w=>w.isFocusable());
  const panel = BrowserWindow.getAllWindows().find(w=>!w.isFocusable());
  const run = code=>main.webContents.executeJavaScript(code);
  const click = label=>menu.items.find(i=>i.label.startsWith(label)).click();
  await until(()=>run("!!document.querySelector('.header-bar')"));
  click('단축키 및');
  await until(()=>run("document.querySelectorAll('dialog select').length===9"));
  assert(globalShortcut.isRegistered(settings.keys.quest));
  const save = v=>run('window.poe2Desktop.saveGuide('+JSON.stringify(v)+')');
  assert.match(await save({...settings,keys:{...settings.keys,done:settings.keys.quest}}),/중복/);
  settings.keys.quest='Ctrl+Alt+F9';
  assert.equal(await save(settings),'');
  assert(globalShortcut.isRegistered(settings.keys.quest));
  assert(!globalShortcut.isRegistered('Ctrl+Alt+F8'));
  main.close();
  await until(()=>!main.isVisible());
  const scene = name => '2026/12/27 13:23:48 123 abc [INFO Client 123] [SCENE] Set Source ['+name+']\r\n';
  fs.appendFileSync(log,scene('3장')+scene('지구라트 야영지'));
  await until(()=>panel.isVisible());
  const body=()=>panel.webContents.executeJavaScript('document.body.innerText');
  await until(async()=> (await body()).includes('미완료 필수'));
  fs.appendFileSync(log,scene('키메랄 습지대')+scene('(unknown)'));
  await until(async()=> (await body()).includes('혼돈의 시련'));
  click('첫 퀘스트');
  await until(async()=> (await body()).includes('표시할 항목이 없습니다'));
  click('빌드 스킬');
  await until(async()=> (await body()).includes('등급부터'));
  click('대시보드');
  await until(()=>main.isVisible());
  console.log('PASS: settings, registration, tray, zone, completion, skill overlay');
}
require(path.join(temp,'electron/main.cjs'));
test().then(()=>app.quit()).catch(e=>{console.error(e); app.exit(1);});
