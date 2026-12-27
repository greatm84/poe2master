import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { buildDynamicCombatCombo, getCombatEngravings } from '../src/utils/combatComboGuide.ts';

const load = async name => JSON.parse(await readFile(new URL('../data/cache/' + name + '.json', import.meta.url)));
const builds = await load('builds-resolved');
const gems = (await load('gems')).list;
const names = new Set(gems.filter(g => g.gemType === 'active' && g.isCraftable).map(g => g.nameKo));
let stages = 0, cases = 0;
for (const build of builds) {
  const carried = new Set();
  for (const stage of build.stages) {
    stages++;
    const label = build.id + '/' + stage.bracketId;
    const links = stage.skillLinks;
    const fixed = [...links.map(l => l.active.nameKo), ...stage.spiritSetup.map(g => g.nameKo),
      ...stage.ascendancySkills.map(g => g.nameKo)];
    let remaining = stage.rotation;
    for (const name of fixed.sort((a,b) => b.length - a.length)) remaining = remaining.replaceAll(name, '_');
    // These phrases describe effects of the preceding skill, not separate casts.
    remaining = remaining.replace(/격분 소모|_로 얼음 폭발 마무리|\([^)]*연쇄 번개\)|기폭(?=!?(?:$| \())/g, '');
    for (const name of names) assert(!remaining.includes(name), label + ' missing ' + name);
    for (const link of links) {
      carried.add(link.active.nameKo);
      const nested = links.filter(l => l.socketedIn === link.active.nameKo);
      if (nested.length) assert(nested.length + link.supports.length <= stage.bracket.supportSockets, label);
    }
    const asc = stage.ascendancySkills.filter(g => g.usageMode === 'active');
    const check = (owned, level) => {
      cases++;
      const combo = buildDynamicCombatCombo({ build, stage, gems, characterLevel: level,
        ownedSkillNames: [...owned, ...asc.map(g => g.nameKo)], unlockedAscSkills: asc });
      const cards = getCombatEngravings(build, stage, combo);
      const shown = new Set(cards.map(l => l.active.nameKo));
      assert.equal(shown.size, cards.length, label);
      for (const link of cards) assert(link.active.isCraftable && link.levelUpNote, label + ' ' + link.active.nameKo);
      for (const link of links) assert.equal(shown.has(link.active.nameKo), link.sourceType === 'skill_gem', label);
      for (const step of [...combo.mappingSteps, ...combo.bossSteps]) {
        const name = step.skillNameKo;
        if (!step.isAscendancy && names.has(name)) assert(shown.has(name), label + ' missing card ' + name);
        assert(!links.some(l => l.active.nameKo === name && l.socketedIn), label + ' nested cast ' + name);
      }
    };
    for (let level = stage.bracket.minLevel; level <= stage.bracket.maxLevel; level++) {
      const unlocked = links.filter(l => l.active.reqCharLevel <= level).map(l => l.active.nameKo);
      check(unlocked.filter(n => !unlocked.includes(links.find(l => l.active.nameKo === n).replacedBySkill)), level);
    }
    check(carried, stage.bracket.maxLevel);
    for (const name of carried) check([name], stage.bracket.maxLevel);
  }
}
console.log('Validated', builds.length, 'builds /', stages, 'stages /', cases, 'combat selections');
