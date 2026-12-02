import * as cheerio from 'cheerio';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dataDir = path.join(root, 'data');
const imageDir = path.join(root, 'assets', 'database', 'maps');
mkdirSync(dataDir, { recursive: true });
mkdirSync(imageDir, { recursive: true });
const regions = [['法蘭王國','maindex.htm'],['亞諾曼王國','mbindex.htm'],['蘇國','mcindex.htm'],['艾爾巴尼亞王國','mdindex.htm'],['神聖大陸','meindex.htm'],['天界之域','mfindex.htm'],['蘭國','mg_index.htm']];
const clean = value => (value || '').replace(/\s+/g, ' ').trim();
const maps = new Map();
for (const [region, file] of regions) {
  const url = `https://cg.skyey.tw/map/${file}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  const $ = cheerio.load(await response.text());
  $('table.table tr').each((_, row) => {
    const cells = $(row).children('td');
    const link = $(cells[0]).find('a[href]').first();
    const href = link.attr('href') || '';
    const name = clean(link.text());
    if (!href.endsWith('.htm') || href.includes('index') || !name) return;
    const source = new URL(href, url).href;
    if (!maps.has(source)) maps.set(source, { id: `map-${maps.size + 1}`, name, region, summary: clean($(cells[1]).text()), source });
  });
}
const list = [...maps.values()];
let cursor = 0;
async function enrich() {
  while (cursor < list.length) {
    const map = list[cursor++];
    try {
      const response = await fetch(map.source);
      if (!response.ok) continue;
      const $ = cheerio.load(await response.text());
      const rows = $('table.table').first().find('tr');
      map.route = clean($(rows[3]).text());
      const imageUrl = $('img[src*="images/map/"]').first().attr('src');
      if (!imageUrl) continue;
      const filename = path.basename(imageUrl);
      const target = path.join(imageDir, filename);
      if (!existsSync(target)) {
        const asset = await fetch(new URL(imageUrl, map.source));
        if (asset.ok && asset.headers.get('content-type')?.includes('image')) {
          const bytes = Buffer.from(await asset.arrayBuffer());
          const signature = bytes.subarray(0, 6).toString();
          const isKnownAd = bytes.length === 95502 && bytes.subarray(1, 4).toString() === 'PNG';
          const valid = !isKnownAd && (filename.endsWith('.gif') ? ['GIF87a', 'GIF89a'].includes(signature)
            : filename.endsWith('.png') ? bytes.subarray(1, 4).toString() === 'PNG'
            : filename.match(/\.jpe?g$/i) ? bytes[0] === 0xff && bytes[1] === 0xd8
            : filename.endsWith('.bmp') ? bytes.subarray(0, 2).toString() === 'BM' : false);
          if (valid) writeFileSync(target, bytes);
          else console.warn(`略過格式不符的地圖圖片：${asset.url}`);
        }
      }
      if (existsSync(target)) map.image = `assets/database/maps/${filename}`;
    } catch { /* Preserve the index entry when an older map page is unavailable. */ }
  }
}
await Promise.all(Array.from({ length: 8 }, () => enrich()));
writeFileSync(path.join(dataDir, 'maps.json'), JSON.stringify(list));
console.log(`地圖／地點 ${list.length} 筆；有圖片 ${list.filter(m => m.image).length} 筆`);
