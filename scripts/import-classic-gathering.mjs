import * as cheerio from 'cheerio';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dataDir = path.join(root, 'data');
const imageDir = path.join(root, 'assets', 'database');
mkdirSync(dataDir, { recursive: true });
mkdirSync(imageDir, { recursive: true });
const clean = value => (value || '').replace(/\s+/g, ' ').trim();
const methods = ['挖掘','伐木','狩獵','剪取'];
const records = [];
const images = new Map();
for (let index = 1; index <= 4; index++) {
  const source = `https://cg.skyey.tw/made/01/${String(index).padStart(2, '0')}.htm`;
  const response = await fetch(source);
  if (!response.ok) throw new Error(`${response.status} ${source}`);
  const $ = cheerio.load(await response.text());
  $('table.table').each((_, table) => {
    const rows = $(table).find('tr').toArray();
    const headerIndex = rows.findIndex(row => clean($(row).text()).includes('物品名稱') && clean($(row).text()).includes('採集地點'));
    if (headerIndex < 0) return;
    for (let i = headerIndex + 1; i + 1 < rows.length; i += 2) {
      const cells = $(rows[i]).children('td').toArray();
      const name = clean($(rows[i + 1]).children('td').first().text());
      if (!name || cells.length < 4) continue;
      const imageUrl = $(cells[1]).find('img').attr('src');
      const imageKey = imageUrl ? path.basename(imageUrl) : '';
      if (imageKey) images.set(imageKey, new URL(imageUrl, source).href);
      const location = clean($(cells[2]).text());
      const recommended = clean($(cells[3]).text());
      const extra = clean($(cells[4]).text());
      records.push({ id: `gather-${index}-${records.length + 1}`, name, method: methods[index - 1], rank: clean($(cells[0]).text()), location, recommended, extra, image: imageKey ? `assets/database/${imageKey}` : '', source });
    }
  });
}
for (const [filename, url] of images) {
  const target = path.join(imageDir, filename);
  if (!existsSync(target)) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status} ${url}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (!['GIF89a', 'GIF87a'].includes(bytes.subarray(0, 6).toString())) throw new Error(`採集圖片格式不符：${url} → ${response.url}`);
    writeFileSync(target, bytes);
  }
}
writeFileSync(path.join(dataDir, 'gathering.json'), JSON.stringify(records));
console.log(`採集資料 ${records.length} 筆；圖片 ${images.size} 張`);
