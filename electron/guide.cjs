const fs = require('node:fs');
const path = require('node:path');
const { StringDecoder } = require('node:string_decoder');

const defaults = { quest: 'Alt+Q', done: 'Alt+W', gems: 'Alt+E', pending: 'Alt+R',
  inspect:'Alt+I', trade:'Alt+T', gear:'Alt+G', slot:'Alt+N', item:'Alt+M', copy:'Alt+C' };
const labels = { quest: '현재 지역 퀘스트', done: '첫 퀘스트 완료', gems: '빌드 스킬 젬', pending: '미완료 필수 퀘스트',
  inspect:'복사한 아이템 감정', trade:'유사 매물 검색', gear:'부위별 추천 장비', slot:'다음 부위', item:'다음 고유 장비', copy:'거래소용 이름 복사' };
function gearCard(data, slot, item) {
  const eq = data.gear[slot];
  const eligible = eq.uniqueDetails.filter(u => u.matched && u.requiredLevel <= data.level);
  const next = eq.uniqueDetails.filter(u => u.requiredLevel > data.level)
    .sort((a,b) => a.requiredLevel-b.requiredLevel)[0];
  const current = eligible.length ? eligible[item % eligible.length] : undefined;
  const rows = [
    [eq.slot+'  ·  '+(slot+1)+' / '+data.gear.length, eq.baseType],
    ['희귀 장비 우선 옵션',eq.priorityMods.join('  ·  ')]
  ];
  if (current) rows.push([
    current.nameKo+'  ·  Lv.'+current.requiredLevel+'  ('+(item%eligible.length+1)+'/'+eligible.length+')',
    current.baseTypeKo+' · 능력치 요구 조건 별도 확인'
  ]);
  if (next) rows.push(['다음 후보 · Lv.'+next.requiredLevel,next.nameKo]);
  if (!current && !next) rows.push(['육성 구간 안내',data.gearAdvice]);
  return { rows, name:current?.nameKo, count:eligible.length };
}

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

function sameZone(a, b) {
  return Boolean(a && b && a.trim().toLowerCase() === b.trim().toLowerCase());
}

/**
 * Collects next-destination hints for essential quests tied to the current zone.
 */
function questNextMoves(items, completed, zone) {
  if (!zone) return [];
  const done = new Set(completed || []);
  const seen = new Set();
  const moves = [];
  const push = (areaKo, questOrTargetKo, reason) => {
    const key = `${areaKo}::${questOrTargetKo}`;
    if (!areaKo || seen.has(key)) return;
    seen.add(key);
    moves.push({ areaKo, questOrTargetKo, reason });
  };
  for (const q of items) {
    if (q.priority !== 'essential' || done.has(q.id)) continue;
    if (matches(q, zone)) {
      if (q.nextAreaKo && !sameZone(zone, q.nextAreaKo) && !sameZone(zone, q.nextAreaEn)) {
        push(q.nextAreaKo, q.questOrTargetKo, q.nextReasonKo || q.howToKo);
      }
      continue;
    }
    const fromMatch = [...(q.fromAreasKo || []), ...(q.fromAreasEn || [])].some(a => sameZone(a, zone));
    if (fromMatch) {
      push(q.areaKo, q.questOrTargetKo, q.fromReasonKo || q.howToKo);
    }
  }
  return moves;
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
module.exports = { defaults, labels, detectLog, followLog, matches, questNextMoves, validateKeys, gearCard };
