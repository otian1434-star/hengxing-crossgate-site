import * as cheerio from 'cheerio';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const quests = JSON.parse(readFileSync(path.join(root, 'data/quests.json'), 'utf8'));
const clean = text => (text || '').replace(/\s+/g, ' ').trim();
const meaningful = text => text && !/^(?:☆|＊|\*|△|▲|※|圖例|資料來源)/.test(text);

// Keep factual checkpoints (places, items, actions), not the source's prose.
function digest(text) {
  const raw = clean(text).replace(/^\d{1,3}\s*[.．、,，]\s*/, '');
  const unique = values => [...new Set(values.map(clean).filter(Boolean))];
  const places = unique([...raw.matchAll(/([\p{Script=Han}A-Za-z0-9·？\s]{2,22})[（(]([東南西北\d,.\s]{2,18})[）)]/gu)]
    .map(match => {
      const name = match[1].replace(/^.*(?:到|進|給|向|與|和|找)(?=[\p{Script=Han}A-Za-z])/u, '').replace(/^(?:旁邊的|裡的|的)/, '').trim();
      return `${name}(${match[2].replace(/\s/g, '')})`;
    })).slice(0, 3);
  const items = unique([...raw.matchAll(/["「『]([^"」』]{2,25})["」』]/g)].map(match => match[1])).slice(0, 4);
  const actions = unique([
    /(?:購買|買|花費)/.test(raw) && '購買',
    /(?:對話|交談|談話|說話)/.test(raw) && '對話',
    /(?:擊敗|打倒|戰鬥|打贏)/.test(raw) && '戰鬥',
    /(?:調查|點擊|雙點)/.test(raw) && '調查／使用',
    /(?:交出|交給|交換|換取)/.test(raw) && '交付／交換',
    /(?:取得|獲得|拿到|得到)/.test(raw) && '取得',
    /(?:進入|傳送|通過|抵達)/.test(raw) && '移動'
  ]).slice(0, 4);
  const unquotedItem = raw.match(/(?:買|購買|取得|獲得|換取|交出|交給)([\p{Script=Han}A-Za-z0-9]{2,12})(?=[，。；\s]|$)/u)?.[1];
  if (!items.length && unquotedItem) items.push(unquotedItem);
  const time = raw.match(/清晨|白天|黃昏|夜晚|晚上|早上|現實時間/u)?.[0];
  const choices = unique([...raw.matchAll(/(?:選|選擇)[「"『]([^」"』]{1,15})[」"』]/g)].map(match => match[1])).slice(0, 3);
  const battle = raw.match(/(?:擊敗|打倒|戰勝)([\p{Script=Han}A-Za-z0-9·]{2,18})/u)?.[1];
  const parts = [];
  if (time) parts.push(`時段：${time}`);
  if (places.length) parts.push(`地點：${places.join(' → ')}`);
  if (items.length) parts.push(`物品：${items.join('、')}`);
  if (choices.length) parts.push(`選項：${choices.join('、')}`);
  if (battle) parts.push(`戰鬥：${battle}`);
  if (!places.length && !items.length) {
    const topic = raw.split(/[，。；：]/)[0].replace(/^\d+[.．、,，]/, '').slice(0, 28);
    if (topic) parts.push(`線索：${topic}`);
  }
  if (actions.length) parts.push(`操作：${actions.join('、')}`);
  if (!parts.length) {
    const topic = raw.split(/[，。；：]/)[0].replace(/^(?:到|前往|進入|返回|與|跟|向|在|從)/, '').slice(0, 28);
    return `線索：${topic}`;
  }
  return parts.join('｜');
}

function extract($) {
  const middle = $('.page_middle').first();
  const details = {};
  middle.children('table').first().find('tr').each((_, row) => {
    const cells = $(row).children('th,td').toArray().map(cell => clean($(cell).text()));
    for (let i = 0; i + 1 < cells.length; i += 2) if (cells[i]) details[cells[i]] = cells[i + 1];
  });
  const lines = [];
  middle.children('p').not('.t1,.t2').each((_, p) => {
    const html = ($(p).html() || '').replace(/<br\s*\/?\s*>/gi, '\n');
    lines.push(...cheerio.load(html).text().split('\n').map(clean).filter(Boolean));
  });
  const steps = [];
  let current = '';
  for (const line of lines) {
    if (/^\d{1,3}\s*[.．、,，]/.test(line)) {
      if (current) steps.push(current);
      current = line;
    } else if (current && meaningful(line) && current.length < 150 && !/^\w[.．、]/.test(line)) {
      current += ' ' + line;
    }
  }
  if (current) steps.push(current);
  const candidates = steps.length ? steps : lines.filter(meaningful);
  const route = candidates.map(digest).filter(Boolean);
  return {
    requiredLevel: details['必要等級'] || '',
    jobRestriction: details['職業限定'] || '',
    repeatable: details['重複完成'] || '',
    route,
    sourceStepCount: candidates.length,
    routeIsDigest: true
  };
}

let cursor = 0;
const guides = Array(quests.length);
async function worker() {
  while (cursor < quests.length) {
    const i = cursor++;
    const quest = quests[i];
    try {
      const response = await fetch(quest.source);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      guides[i] = { id: quest.id, ...extract(cheerio.load(await response.text())) };
    } catch (error) {
      guides[i] = { id: quest.id, route: [], sourceStepCount: 0, error: String(error) };
    }
  }
}
await Promise.all(Array.from({ length: 8 }, () => worker()));
writeFileSync(path.join(root, 'data/quest-guides.json'), JSON.stringify(guides));
console.log(`任務路線摘要：${guides.filter(g => g.route.length).length}/${guides.length} 筆`);
console.log(`無法讀取：${guides.filter(g => g.error).map(g => g.id).join(', ') || '無'}`);
