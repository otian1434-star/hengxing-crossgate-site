import * as cheerio from 'cheerio';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'data');
mkdirSync(output, { recursive: true });
const regions = [
  ['法蘭王國','maindex.htm'],['亞諾曼王國','mbindex.htm'],['蘇國','mcindex.htm'],
  ['艾爾巴尼亞王國','mdindex.htm'],['神聖大陸','meindex.htm'],['天界之域','mfindex.htm'],
  ['蘭國','mg_index.htm'],['逆星','star_index.htm']
];
const clean = value => (value || '').replace(/\s+/g, ' ').trim();
const quests = new Map();
for (const [region, file] of regions) {
  const url = `https://cg.skyey.tw/errand/${file}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  const $ = cheerio.load(await response.text());
  $('table.table tr').each((_, tr) => {
    const cells = $(tr).children('td');
    const link = $(cells[0]).find('a[href]').first();
    const href = link.attr('href') || '';
    if (!href.endsWith('.htm') || href.includes('index') || cells.length < 3) return;
    const name = clean(link.text());
    if (!name) return;
    const source = new URL(href, url).href;
    const requirement = clean($(cells[1]).text());
    const summary = clean($(cells[2]).text());
    if (!quests.has(source)) quests.set(source, { id: `quest-${quests.size + 1}`, name, region, requirement, summary, maze: clean($(cells[3]).text()) === '○', boss: clean($(cells[4]).text()) === '○', source });
  });
  console.log(`${region}：${[...quests.values()].filter(q => q.region === region).length}`);
}
const list = [...quests.values()];
let cursor = 0;
async function enrich() {
  while (cursor < list.length) {
    const quest = list[cursor++];
    try {
      const response = await fetch(quest.source);
      if (!response.ok) continue;
      const $ = cheerio.load(await response.text());
      const details = {};
      $('table').first().find('tr').each((_, row) => {
        const cells = $(row).children('th,td').toArray().map(cell => clean($(cell).text()));
        for (let i = 0; i + 1 < cells.length; i += 2) if (cells[i] && cells[i + 1]) details[cells[i]] = cells[i + 1];
      });
      quest.start = details['起始地點'] || '';
      quest.suggestedLevel = details['建議等級'] || '';
      quest.reward = details['任務獎賞'] || '';
      quest.timeLimit = details['時間限制'] || '';
    } catch { /* Keep the verified index entry when a detail page is unavailable. */ }
  }
}
await Promise.all(Array.from({ length: 8 }, () => enrich()));
writeFileSync(path.join(output, 'quests.json'), JSON.stringify(list));
console.log(`任務總數：${quests.size}`);
