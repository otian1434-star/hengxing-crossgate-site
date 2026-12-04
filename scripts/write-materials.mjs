import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = filename => JSON.parse(readFileSync(path.join(root, 'data', filename), 'utf8'));
const classic = read('classic.json');
const gathering = read('gathering.json');
const shops = read('cloth-shops.json');
const byName = new Map();
const get = name => {
  if (!byName.has(name)) byName.set(name, { name, usedBy: [], categories: [], image: '', acquisition: [] });
  return byName.get(name);
};
const addAcquisition = (name, route) => {
  const item = get(name);
  if (!item.acquisition.some(old => JSON.stringify(old) === JSON.stringify(route))) item.acquisition.push(route);
};

for (const material of classic.materials) {
  const item = get(material.name);
  item.usedBy = material.usedBy;
  item.categories = material.categories;
  item.image = material.image;
}
for (const entry of gathering) {
  const item = get(entry.name);
  if (!item.image) item.image = entry.image;
  addAcquisition(entry.name, { type: '採集', method: entry.method, rank: entry.rank, location: entry.location, recommended: entry.recommended, serverRecommended: entry.serverRecommended, serverAlternative: entry.serverAlternative, serverName: entry.serverName, note: entry.extra });
}
for (const shop of shops) {
  const item = get(shop.name);
  if (!item.image) item.image = shop.image;
  const route = { type: shop.price ? '商店' : '其他線索', method: shop.price ? '購買' : '任務／商店', rank: shop.rank, location: shop.location, price: shop.price };
  addAcquisition(shop.name, route);
}
for (const recipe of classic.recipes) {
  if (!byName.has(recipe.name)) continue;
  addAcquisition(recipe.name, { type: '製作', method: recipe.type, rank: recipe.rank, materials: recipe.materials.map(part => `${part.name} × ${part.amount}`).join('、') });
}

// Ore bars and cloth products are explicitly named by the source gathering records.
// Link the processed item to its corresponding raw material only when the source
// actually records the processing location or output name.
for (const material of byName.values()) {
  if (material.name.endsWith('條')) {
    const base = material.name.slice(0, -1);
    const raw = gathering.find(entry => entry.method === '挖掘' && entry.name === base && /^\d+$/.test(entry.rank) && /交換|加工/.test(entry.extra))
      || gathering.find(entry => entry.method === '挖掘' && entry.name === base && /交換|加工/.test(entry.extra));
    if (raw) addAcquisition(material.name, { type: '加工', method: `${base}加工`, rank: raw.rank, location: raw.extra, raw: base });
  }
  for (const raw of gathering.filter(entry => entry.method === '剪取' && (entry.extra.includes(`織${material.name}`) || (entry.name === '阿巴尼斯棉' && entry.extra.includes(material.name))))) {
    if (raw.name === material.name) continue;
    addAcquisition(material.name, { type: '加工', method: `${raw.name}織製`, rank: raw.rank, location: raw.extra, raw: raw.name });
  }
}

const materials = [...byName.values()].sort((a, b) => a.name.localeCompare(b.name, 'zh-Hant'));
writeFileSync(path.join(root, 'data', 'materials.json'), JSON.stringify(materials));
const covered = materials.filter(item => item.acquisition.length).length;
console.log(`材料 ${materials.length} 種；已記錄取得線索 ${covered} 種；待核實 ${materials.length - covered} 種`);
