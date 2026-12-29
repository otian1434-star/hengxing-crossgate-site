import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (dir, file) => readFileSync(path.join(dir, file), 'utf8');

// Keep unrelated quest passes, e.g. 溫室進入證.
export function rejectRetired(label, value) {
  const text = typeof value === 'string' ? value : JSON.stringify(value);
  const found = text.replace(/[\s\u200b-\u200d]/gu, '').match(/[聖圣]十字勇者殿堂|技能屋|[寵宠]物屋[進进]入[證证]/u);
  if (found) throw new Error(label + ' 混入未開放的地點或道具「' + found[0] + '」');
}

export const learningPath = card => card.route ? [card.route, ...card.locations] : card.locations;

export function playerSkills(html) {
  rejectRetired('skills.html', html);
  const { cards } = JSON.parse(html.split('<script id="skill-data" type="application/json">')[1].split('</script>')[0]);
  rejectRetired('技能圖鑑', cards);
  const players = new Map();
  let hints = 0;
  for (const card of cards.filter(c => c.normal)) {
    if (!card.name || players.has(card.name)) throw new Error('人物技能名稱空白或重複 ' + card.name);
    if (card.route !== undefined) {
      if (typeof card.route !== 'string' || !card.route.trim()) throw new Error(card.name + ' 的學習提示無效');
      hints++;
    }
    // Check the mentor stop, not the coordinates of an earlier entrance.
    const mentor = /^.+[（(]\s*\d+\s*[,，]\s*\d+\s*[）)]\s*\S+/u;
    if (!Array.isArray(card.locations) || !card.locations.length ||
        card.locations.some(place => typeof place !== 'string' || !mentor.test(place.split('→').at(-1).trim())) ||
        learningPath(card).some(place => place.includes('32699'))) {
      throw new Error(card.name + ' 的原版學習地點、座標或導師有誤');
    }
    players.set(card.name, card);
  }
  // Minimum coverage of the reviewed catalogue. New skills and hints may be added.
  if (players.size < 130 || hints < 69) throw new Error('人物技能或學習提示缺漏，請核對圖鑑與交付資料');
  const volley = players.get('亂射');
  if (!volley || !volley.desc.includes('首箭 45%、第 2 箭 30%、第 3 箭 15%，第 4 箭起每箭 5%') ||
      volley.rows.length !== 10 || volley.rows.some((row, i) =>
        row.effect !== (i + 3) + ' 箭' || !row.detail.includes('同一目標約 ' + (90 + i * 5) + '%'))) {
    throw new Error('亂射箭數或同一目標倍率不符，請核對本服設定');
  }
  const moon = players.get('追月');
  if (moon?.perTarget !== 90 || moon.rows.length !== 10 || moon.rows[9].name !== '鴻雁追月' ||
      moon.rows.some((row, i) => {
        const level = i + 1, min = Math.ceil(level / 2), max = Math.floor(level / 2) + 1;
        const targets = min === max ? String(min) : min + '～' + max;
        return row.lv !== level || row.mp !== 5 * level || row.val !== max ||
          row.effect !== targets + ' 隻' || row.detail !== '每隻 90% ・ 最高總倍率 ' + max * 90 + '%';
      })) {
    throw new Error('請核對追月的目標數、單體倍率、最高總倍率及耗魔');
  }
  const blade = players.get('飛刃亂舞');
  const caps = { 盜賊:[4,6,8,10,10], 馴獸師:[2,4,5,5,5], 士兵:[2,4,5,5,5], 醫生:[2,3,4,4,4] };
  if (!blade?.blade || blade.weapons !== '小刀' || blade.price !== 5000 || blade.slot !== 1 ||
      blade.locations[0] !== '頭目的房間（16, 11）飛刃導師' || Object.keys(blade.prof).length !== 4 ||
      Object.entries(caps).some(([job, ranks]) =>
        blade.prof[job] !== ranks.at(-1) || JSON.stringify(blade.ranks[job]) !== JSON.stringify(ranks)) ||
      blade.rows.length !== 10 || blade.rows[9].name !== '狂刃風暴' ||
      blade.rows.some((r,i) => {
        const lv = i + 1;
        return r.lv !== lv || r.mp !== 5 * lv || r.hit !== -lv || r.crit !== 3 * Math.ceil(lv / 2) ||
          r.lo !== (lv === 1 ? 1 : Math.floor(lv / 2) + 1) || r.hi !== (lv === 1 ? 1 : Math.ceil(lv / 2) + 1) ||
          r.rate !== (lv === 1 ? 100 : lv % 2 ? 75 : 80);
      })) {
    throw new Error('請核對飛刃亂舞的導師、學費、技能欄、職階上限、刀數、基礎倍率、命中、必殺與耗魔');
  }
  const kill = players.get('暗殺');
  if (kill?.prof?.忍者 !== 10 || kill.prof.士兵 !== 4 || kill.rows.length !== 10 ||
      kill.rows.some((row, i) => row.lv !== i + 1 || row.val !== 2 * row.lv) ||
      kill.pve?.length !== 15 || kill.pve.some(({range, rates}, band) =>
        range !== (10 * band + 1) + '～' + (band === 14 ? 200 : 10 * (band + 1)) ||
        rates.length !== 10 || rates.some((rate, i) => {
          const step = i - band + 3;
          return rate !== (step >= 1 ? 8 * step : Math.max(1, 4 * 2 ** step));
        }))) {
    throw new Error('請核對暗殺職業上限、對玩家與對一般怪物的成功率');
  }
  return players;
}

export function checkSkillPages(dir) {
  const players = playerSkills(read(dir, 'skills.html'));
  for (const file of ['database.html', 'database.js', 'quests.html', 'quests.js']) {
    rejectRetired(file, read(dir, file));
  }
  const load = file => {
    const js = read(dir, file);
    rejectRetired(file, js);
    const data = JSON.parse(js.slice(js.indexOf('=') + 1).trim().replace(/;$/, ''));
    rejectRetired(file, data);
    return data;
  };
  const database = load('database-data.js');
  load('quests-data.js');
  for (const skill of database.classic.skills) {
    const card = players.get(skill.serverName);
    if (!card) throw new Error('資料室技能重複或無對應圖鑑 ' + skill.name);
    if (['亂射', '暗殺', '追月', '飛刃亂舞'].includes(card.name) && skill.serverDescription !== card.desc) throw new Error('資料室技能說明未同步 ' + card.name);
    const expected = learningPath(card);
    if (skill.learn !== expected.join(' ／ ') || JSON.stringify(skill.serverLocations) !== JSON.stringify(expected)) {
      throw new Error(skill.serverName + ' 的資料室學習方式與圖鑑不一致，請重新建置');
    }
    players.delete(skill.serverName);
  }
  if (players.size) throw new Error('資料室缺少技能 ' + [...players.keys()].join('、'));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  for (const file of ['classic.json', 'quests.json', 'quest-guides.json']) {
    rejectRetired(file, JSON.parse(read(root, 'data/' + file)));
  }
  checkSkillPages(root);
  checkSkillPages(path.join(root, 'dist'));
  console.log('技能學習方式、資料室、任務獎勵及路線檢查通過（官網與 dist）');
}
