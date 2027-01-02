import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { learningPath, playerSkills, rejectRetired, skillDescription } from './check-skills.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = name => JSON.parse(readFileSync(path.join(root, 'data', name), 'utf8'));
const payload = { updatedAt: new Date().toISOString().slice(0, 10), classic: read('classic.json'), materials: read('materials.json'), gathering: read('gathering.json'), pets: read('pets.json'), quests: read('quests.json'), maps: read('maps.json') };
// Reuse the published server skill cards. Fail the build on an unmatched name.
const skillHTML = readFileSync(path.join(root, 'skills.html'), 'utf8');
const playerCards = playerSkills(skillHTML);
// 本服新增的招式只維護在圖鑑，重新匯入經典資料時仍會保留。
for (const card of playerCards.values()) {
  if (!card.serverCategory) continue;
  payload.classic.skills.push({
    id:'skill-' + card.i, name:card.name, category:card.serverCategory, serverOnly:true,
    job:Object.keys(card.prof).map(name => name === '醫生' ? '醫師' : name).join('、'),
    firstRankMp:String(card.rows[0].mp), description:card.desc, keywords:[card.keywords, card.rows.at(-1).name].join(' ')
  });
}
const guides = read('quest-guides.json');
rejectRetired('資料室原始資料', payload);
rejectRetired('quest-guides.json', guides);
// 讓資料室也能依四個步驟的地名、人物與座標搜尋生產系二轉。
const cheese = payload.quests.find(q => q.id === 'quest-109');
const guide = guides.find(q => q.id === 'quest-109');
if (!cheese?.cheeseWine || !guide || guide.route.length !== 4) {
  throw new Error('請確認起司與美酒的本服資料未被經典路線覆蓋');
}
cheese.route = guide.route;
const aliases = {
  武器修理:'修理武器', 防具修理:'修理防具', 偷竊:'竊盜', 戰慄襲心:'戰栗襲心',
  造帽子:'製帽子', 造長袍:'製長袍', 造鞋子:'製鞋', 造靴子:'製長靴', 造鎧甲:'造鎧',
  中毒抵抗:'抗毒', 昏睡抵抗:'抗昏睡', 遺忘抵抗:'抗遺忘', 酒醉抵抗:'抗酒醉', 石化抵抗:'抗石化', 混亂抵抗:'抗混亂'
};
for (const skill of payload.classic.skills) {
  const name = aliases[skill.name] || skill.name;
  const card = playerCards.get(name);
  if (!card) throw new Error('缺少或重複的人物技能 ' + name);
  const locations = learningPath(card);
  playerCards.delete(name);
  Object.assign(skill, { serverName:name, learn:locations.join(' ／ '), serverLocations:locations, serverBaseFp:card.rows[0].mp,
    slots:card.slot, cost:card.price, serverDescription:skillDescription(card), learningGuide:card.learningGuide });
}
if (playerCards.size) throw new Error('資料室缺少技能 ' + [...playerCards.keys()].join('、'));
const publicPayload = JSON.parse(JSON.stringify(payload, (key, value) => key === 'source' ? undefined : value));
writeFileSync(path.join(root, 'database-data.js'), `window.HENGXING_DATABASE = ${JSON.stringify(publicPayload)};\n`);
writeFileSync(path.join(root, 'quests-data.js'), `window.HENGXING_QUESTS = ${JSON.stringify({ quests: payload.quests.map(({ source, ...quest }) => quest), guides })};\n`);
console.log('已產生可直接雙擊 HTML 使用的站內資料庫資料檔');
