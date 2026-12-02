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
const textOf = ($, el) => clean($(el).text());
const categoryNames = ['劍', '斧', '槍', '弓', '杖', '投具', '小刀', '炸彈', '頭盔', '帽子', '鎧甲', '衣服', '長袍', '靴子', '鞋子', '盾牌', '料理', '藥水', '飾品'];
const records = [];
const images = new Map();
const materialImages = new Map();

async function getHtml(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return cheerio.load(await response.text());
}

for (let index = 1; index <= 19; index++) {
  const page = String(index).padStart(2, '0');
  const source = `https://cg.skyey.tw/made/03/${page}.htm`;
  const $ = await getHtml(source);
  const category = index <= 8 ? '武器' : index <= 16 ? '裝備' : index === 19 ? '飾品' : '補給';
  $('table.table').each((_, table) => {
    const rows = $(table).find('tr').toArray();
    if (!textOf($, rows[0]).includes('所需材料')) return;
    for (let position = 1; position + 3 < rows.length; position += 4) {
      const cells = rows.slice(position, position + 4).map(row => $(row).children('td,th').toArray());
      const name = textOf($, cells[1][0]);
      const rank = textOf($, cells[0][0]);
      if (!name || !/^\d+$/.test(rank)) continue;
      const imageUrl = $(cells[0][1]).find('img').attr('src');
      const imageKey = imageUrl ? path.basename(imageUrl) : '';
      if (imageKey) images.set(imageKey, new URL(imageUrl, source).href);
      const materialNames = cells[1].slice(1).map(cell => textOf($, cell));
      const materialAmounts = cells[2].slice(1).map(cell => textOf($, cell));
      materialNames.forEach((material, i) => {
        const materialImageUrl = $(cells[0][i + 2]).find('img').attr('src');
        if (material && materialImageUrl && !materialImages.has(material)) {
          const key = path.basename(materialImageUrl);
          materialImages.set(material, key);
          images.set(key, new URL(materialImageUrl, source).href);
        }
      });
      const materials = materialNames.map((material, i) => ({ name: material, amount: materialAmounts[i] }))
        .filter(item => item.name && item.name !== '　' && /^\d+$/.test(item.amount));
      const effect = textOf($, cells[0].at(-1));
      const kind = textOf($, cells[2][0]);
      const salePrice = textOf($, cells[3].at(-1));
      records.push({ id: `make-${page}-${records.filter(r => r.page === page).length + 1}`, page, name, rank: Number(rank), category, type: categoryNames[index - 1], kind, effect, salePrice, materials, image: imageKey ? `assets/database/${imageKey}` : '', source });
    }
  });
}

const skillCategories = ['戰鬥攻擊', '戰鬥防禦', '戰鬥輔助', '屬性攻擊魔法', '狀態變化魔法', '戰鬥輔助魔法', '特殊技能', '生產製作'];
const skills = [];
for (let index = 1; index <= 8; index++) {
  const page = String(index).padStart(2, '0');
  const source = `https://cg.skyey.tw/part/6/${page}.htm`;
  const $ = await getHtml(source);
  $('table.table').each((_, table) => {
    const rows = $(table).find('tr').toArray();
    if (!textOf($, rows[0]).includes('技能名稱')) return;
    const first = $(rows[1]).children('td,th').map((_, cell) => textOf($, cell)).get();
    if (first.length < 4 || !first[0]) return;
    let learn = '';
    let description = '';
    for (let i = 2; i < rows.length; i++) {
      const cells = $(rows[i]).children('td,th');
      if (textOf($, cells[0]).includes('學習地點')) learn = textOf($, $(rows[i + 1]).children('td,th')[0]);
      if (textOf($, cells[0]) === '說明') description = textOf($, $(rows[i + 1]).children('td,th')[0]);
    }
    skills.push({ id: `skill-${page}-${skills.length + 1}`, name: first[0], category: skillCategories[index - 1], slots: first[1], cost: first[2], job: first[3], firstRankMp: first[6] || '', learn, description, source: `${source}#${encodeURIComponent(first[0])}` });
  });
}

const materials = new Map();
for (const recipe of records) for (const material of recipe.materials) {
  const entry = materials.get(material.name) || { name: material.name, usedBy: [], categories: [], image: materialImages.has(material.name) ? `assets/database/${materialImages.get(material.name)}` : '' };
  entry.usedBy.push(recipe.name);
  if (!entry.categories.includes(recipe.category)) entry.categories.push(recipe.category);
  materials.set(material.name, entry);
}

for (const [filename, url] of images) {
  const target = path.join(imageDir, filename);
  if (!existsSync(target)) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status} ${url}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (!['GIF89a', 'GIF87a'].includes(bytes.subarray(0, 6).toString())) throw new Error(`道具圖片格式不符：${url} → ${response.url}`);
    writeFileSync(target, bytes);
  }
}

const payload = { generatedAt: new Date().toISOString().slice(0, 10), sourceLabel: '蔚藍幻境經典版資料', recipes: records, skills, materials: [...materials.values()].sort((a, b) => a.name.localeCompare(b.name, 'zh-Hant')) };
writeFileSync(path.join(dataDir, 'classic.json'), JSON.stringify(payload));
console.log(`配方 ${records.length} 筆；技能 ${skills.length} 筆；材料 ${materials.size} 種；圖片 ${images.size} 張`);
