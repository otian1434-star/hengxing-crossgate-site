import * as cheerio from 'cheerio';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'data');
mkdirSync(output, { recursive: true });
const imageDir = path.join(root, 'assets', 'database', 'pets');
mkdirSync(imageDir, { recursive: true });
const url = 'https://atlantis.cgsword.com/petbook.php';
const first = await fetch(url);
const cookie = first.headers.get('set-cookie')?.split(';')[0] || '';
const groups = ['野獸系','不死系','飛行系','昆蟲系','植物系','特殊系','金屬系','龍系','人形系','邪魔系','改造寵物','其他寵物'];
const clean = value => (value || '').replace(/\s+/g, ' ').trim();
const pets = [];
const spriteIds = new Set();
for (let index = 1; index <= groups.length; index++) {
  const response = await fetch(`${url}?act=glist`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', Referer: url, Cookie: cookie, 'X-Requested-With': 'XMLHttpRequest' }, body: `group=${index}` });
  if (!response.ok) throw new Error(`${response.status} group ${index}`);
  const $ = cheerio.load(await response.text());
  $('table.style').each((_, table) => {
    const rows = $(table).find('tr').toArray();
    const name = clean($(table).find('.name').first().contents().first().text());
    if (!name) return;
    const number = clean($(table).find('.name').first().text()).match(/\d+$/)?.[0] || '';
    const sprite = $(table).find('.image_party').first();
    const spriteId = sprite.attr('data-id') || '';
    const dimensions = (sprite.attr('data-size') || '').split(',');
    if (spriteId) spriteIds.add(spriteId);
    const firstCells = $(rows[0]).children('td,th').toArray();
    const secondCells = $(rows[1]).children('td,th').toArray();
    const element = clean($(firstCells[2]).text());
    const flags = clean($(firstCells[4]).text());
    const growth = clean($(secondCells[1]).text());
    const location = clean($(secondCells.at(-1)).text());
    const statNames = ['體力','力量','強度','速度','魔法'];
    const stats = {};
    for (let i = 0; i < 5; i++) {
      const cells = $(rows[i + 2]).children('td,th').toArray();
      stats[statNames[i]] = clean($(cells[1]).text());
    }
    const noteRow = rows.find(row => clean($(row).children('th').first().text()) === '備註');
    const notes = noteRow ? clean($(noteRow).children('td').first().text()) : '';
    const skillRow = rows.find(row => clean($(row).children('th').first().text()) === '初 期 技 能');
    const startingSkills = skillRow ? clean($(skillRow).children('td').first().text()) : '';
    pets.push({ id: `pet-${index}-${number || pets.length + 1}`, name, number, group: groups[index - 1], element, flags, growth, stats, location, startingSkills, notes, sprite: spriteId ? `assets/database/pets/${spriteId}.png` : '', spriteWidth: Number(dimensions[0]) || 64, spriteHeight: Number(dimensions[1]) || 64, source: url });
  });
  console.log(`${groups[index - 1]}：${pets.filter(p => p.group === groups[index - 1]).length}`);
}
const pending = [...spriteIds];
let cursor = 0;
let downloaded = 0;
async function saveSprite() {
  while (cursor < pending.length) {
    const id = pending[cursor++];
    const target = path.join(imageDir, `${id}.png`);
    if (existsSync(target)) continue;
    try {
      const response = await fetch(`https://i.cgsword.hk/anim/map/${id}400.png`);
      if (response.ok && response.headers.get('content-type')?.includes('image/png')) {
        writeFileSync(target, Buffer.from(await response.arrayBuffer()));
        downloaded++;
      }
    } catch { /* Some source sprites are no longer hosted. */ }
  }
}
await Promise.all(Array.from({ length: 12 }, () => saveSprite()));
for (const pet of pets) if (pet.sprite && !existsSync(path.join(root, pet.sprite))) pet.sprite = '';
writeFileSync(path.join(output, 'pets.json'), JSON.stringify(pets));
console.log(`寵物總數：${pets.length}；新增原版小圖 ${downloaded} 張／${spriteIds.size} 種`);
