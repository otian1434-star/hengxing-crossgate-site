import * as cheerio from 'cheerio';
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = 'https://cg.skyey.tw/made/01/06.htm';
const response = await fetch(source);
if (!response.ok) throw new Error(`${response.status} ${source}`);
const $ = cheerio.load(await response.text());
const clean = value => (value || '').replace(/\s+/g, ' ').trim();
const rows = $('table.table').filter((_, table) => clean($(table).find('tr').first().text()).includes('販售地點')).first().find('tr').toArray();
if (rows.length < 3) throw new Error('找不到布料販售表');
const records = [];
for (let i = 1; i + 1 < rows.length; i += 2) {
  const cells = $(rows[i]).children('td').toArray();
  const name = clean($(rows[i + 1]).text());
  if (!name || cells.length < 4) continue;
  records.push({ name, rank: clean($(cells[0]).text()), location: clean($(cells[2]).text()), price: clean($(cells[3]).text()), source });
}
writeFileSync(path.join(root, 'data', 'cloth-shops.json'), JSON.stringify(records));
console.log(`布料販售／取得紀錄 ${records.length} 筆`);
