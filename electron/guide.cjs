const fs = require('node:fs');
const path = require('node:path');
const { StringDecoder } = require('node:string_decoder');

const defaults = { quest: 'Alt+Q', done: 'Alt+W', gems: 'Alt+E', pending: 'Alt+R' };
const labels = { quest: '현재 지역 퀘스트', done: '첫 퀘스트 완료', gems: '빌드 스킬 젬', pending: '미완료 필수 퀘스트' };

function detectLog() {
  const candidates = [];
  for (const drive of ['C','D','E','F','G','H','I','J']) {
    for (const dir of ['Kakaogames','Daum Games','SteamLibrary/steamapps/common',
      'Program Files (x86)/Steam/steamapps/common','Program Files (x86)/Grinding Gear Games','Games']) {
      for (const game of ['Path of Exile2','Path of Exile 2']) {
        for (const file of ['KakaoClient.txt','Client.txt','LatestClient.txt']) {
          const name = path.join(drive + ':/', dir, game, 'logs', file);
          try { candidates.push({name, time: fs.statSync(name).mtimeMs}); } catch {}
        }
      }
    }
  }
  return candidates.sort((a,b) => b.time-a.time)[0]?.name || '';
}

// Ignore incomplete lines and transient loading scenes. Never forward raw log lines.
function followLog(file, onZone, onStatus) {
  let offset, identity, fragment, decoder, last, status;
  function report(s) { if (status !== s) { status = s; onStatus(s); } }
  function poll() {
    let fd;
    try {
      fd = fs.openSync(file, 'r');
      const stat = fs.fstatSync(fd);
      const initial = offset === undefined;
      if (initial || identity !== stat.ino || stat.size < offset) {
        offset = initial ? Math.max(0, stat.size - 512*1024) : 0;
        identity = stat.ino;
        fragment = '';
        decoder = new StringDecoder('utf8');
        last = '';
      }
      report('로그 연결됨');
      const size = Math.min(stat.size - offset, 512*1024);
      if (!size) return;
      const buf = Buffer.alloc(size);
      const count = fs.readSync(fd, buf, 0, size, offset);
      offset += count;
      const lines = (fragment + decoder.write(buf.subarray(0,count))).split(/\r?\n/);
      fragment = lines.pop().slice(-4096);
      let zone, chapter;
      for (const line of lines) {
        const name = line.match(/\[INFO Client \d+\] \[SCENE\] Set Source \[([^\]]{1,100})\]\s*$/)?.[1];
        if (!name || /^\((null|unknown)\)$/i.test(name)) continue;
        const marker = name.match(/^([1-6])[장막]$/);
        if (marker) chapter = Number(marker[1]);
        zone = name;
      }
      if (zone && (zone !== last || chapter)) { last = zone; onZone(zone, initial, chapter); }
    } catch { report('로그 대기 중 · 설정에서 경로 확인'); }
    finally { if (fd !== undefined) fs.closeSync(fd); }
  }
  poll();
  const timer = setInterval(poll, 800);
  return () => clearInterval(timer);
}

function matches(q, zone) {
  return [q.areaKo,q.areaEn].some(area => area?.split(/\s*(?:→|·|\/)\s*/).some(n =>
    n.trim().toLowerCase() === zone.toLowerCase()));
}

function validateKeys(keys) {
  const used = new Set();
  for (const action of Object.keys(defaults)) {
    const key = keys[action];
    if (key === '') continue;
    if (typeof key !== 'string' || !/^(?:(?:Ctrl\+(?:Alt\+)?|Alt\+)(?:Shift\+)?(?:[A-Z0-9]|F(?:[1-9]|1\d|2[0-4]))|(?:Shift\+)?F(?:[1-9]|1\d|2[0-4]))$/.test(key))
      throw Error('Ctrl 또는 Alt 조합이나 기능 키(F1~F24)를 사용하세요.');
    if (used.has(key)) throw Error('중복된 단축키입니다. ' + key);
    used.add(key);
  }
}
module.exports = { defaults, labels, detectLog, followLog, matches, validateKeys };
