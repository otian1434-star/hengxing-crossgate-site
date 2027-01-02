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

// 與圖鑑共用氣功彈的數值，資料室也能直接查到每顆和合計倍率。
export function skillDescription(card) {
  if (!card.orbRates) return card.desc;
  const [base] = card.orbRates;
  const rates = card.orbRates.slice(3).map((rate, i) =>
    (i + 4) + ' 隻每顆約 ' + rate + '%（合計約 ' + (i + 4) * rate + '%）');
  return card.desc + '攻擊 1～3 隻時每顆約 ' + base + '%（合計約 ' + base + '～' + 3 * base + '%），' + rates.join('，') + '。';
}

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
  if (players.size < 130 || hints < 70) throw new Error('人物技能或學習提示缺漏，請核對圖鑑與交付資料');
  const volley = players.get('亂射');
  if (!volley || !volley.desc.includes('首箭 45%、第 2 箭 30%、第 3 箭 15%，第 4 箭起每箭 5%') ||
      volley.rows.length !== 10 || volley.rows.some((row, i) =>
        row.effect !== (i + 3) + ' 箭' || !row.detail.includes('同一目標約 ' + (90 + i * 5) + '%'))) {
    throw new Error('亂射箭數或同一目標倍率不符，請核對本服設定');
  }
  const orb = players.get('氣功彈');
  const counts = [[1,1],[1,2],[2,2],[2,3],[3,3],[3,4],[3,5],[4,5],[4,6],[5,7]];
  if (JSON.stringify(orb?.orbRates) !== JSON.stringify([125,125,125,118,110,104,100]) ||
      orb.rows.length !== counts.length || orb.rows.at(-1).name !== '活殺氣功彈' ||
      !['5～7 顆', '敵人數量', '不會重複命中', '可觸發必殺'].every(s => orb.desc.includes(s)) ||
      orb.rows.some((row, i) => {
        const [lo, hi] = counts[i];
        return row.lv !== i + 1 || row.lo !== lo || row.val !== hi ||
          row.effect !== (lo === hi ? String(lo) : lo + '～' + hi) + ' 顆';
      })) {
    throw new Error('請核對氣功彈各級顆數、目標數限制、每顆倍率和必殺說明');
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
      blade.locations[0] !== '頭目的房間（16, 15）飛刃導師' || Object.keys(blade.prof).length !== 4 ||
      Object.entries(caps).some(([job, ranks]) =>
        blade.prof[job] !== ranks.at(-1) || JSON.stringify(blade.ranks[job]) !== JSON.stringify(ranks)) ||
      JSON.stringify(blade.targetRates) !== JSON.stringify({ 4:75, 5:72, 6:70 }) ||
      !blade.desc.includes('每刀 70%，合計 420%') ||
      blade.rows.length !== 10 || blade.rows[9].name !== '狂刃風暴' ||
      blade.rows.some((r,i) => {
        const lv = i + 1;
        return r.lv !== lv || r.mp !== 5 * lv || r.hit !== -lv || r.crit !== 3 * Math.ceil(lv / 2) ||
          r.lo !== (lv === 1 ? 1 : Math.floor(lv / 2) + 1) || r.hi !== (lv === 1 ? 1 : Math.ceil(lv / 2) + 1) ||
          r.rate !== (lv === 1 ? 100 : lv % 2 ? 75 : 80);
      })) {
    throw new Error('請核對飛刃亂舞的導師、學費、技能欄、職階上限、刀數、基礎與多目標倍率、命中、必殺與耗魔');
  }
  // 盜賊就職與飛刃學習的資料分開核對，避免帶入其他路線或把兩位導師對調。
  const sections = blade.learningGuide?.sections || [];
  const travel = sections[1]?.steps, rescue = sections[3]?.steps;
  const coords = section => [...JSON.stringify(section).matchAll(/（(\d+,\d+)）/gu)].map(m => m[1]).join(' ');
  const answers = step => [...step[1].matchAll(/「([是否])」/gu)].map(m => m[1]).join('');
  if (!blade.route || sections.length !== 6 || travel?.length !== 3 || rescue?.length !== 4 ||
      !sections[0].text.includes('見習或實習') || !sections[0].text.includes('1 格背包') ||
      coords(travel) !== '281,88 681,343 59,71 30,21 25,23 52,50 71,26 84,54 14,15' ||
      coords(sections[2]) !== '176,105 406,407' || !sections[2].tip.includes('第 2 步') ||
      coords(rescue) !== '135,158 48,55 176,105 406,407 11,6 18,4 13,8' ||
      rescue.map(answers).join('/') !== '否否/否/是/否是' || !rescue[3][1].includes('不會自動轉職') ||
      !sections[4].text.includes('站在（16,16），面向（16,15）手持小刀的飛刃導師') || !sections[4].tip.includes('（16,10）的歐魯桑') ||
      !sections[5].text.includes('第 4 步') || !sections[5].tip.includes('裘拜安')) {
    throw new Error('請核對飛刃亂舞的學習路線、座標、對話、導師與任務重接提示');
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
    if (['氣功彈', '亂射', '暗殺', '追月', '飛刃亂舞'].includes(card.name) && skill.serverDescription !== skillDescription(card)) throw new Error('資料室技能說明未同步 ' + card.name);
    if (JSON.stringify(skill.learningGuide) !== JSON.stringify(card.learningGuide)) {
      throw new Error(skill.serverName + ' 的玩家學習路線與圖鑑不一致，請重新建置');
    }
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
