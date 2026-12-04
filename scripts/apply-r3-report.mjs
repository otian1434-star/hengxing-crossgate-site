// Apply the verified accept-1732k-r3 report to the classic source data.
// Usage: node scripts/apply-r3-report.mjs "D:\\...\\官網與遊戲資料差異-1732k-r3.md"
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../', import.meta.url));
const report = readFileSync(process.argv[2], 'utf8');
const read = file => JSON.parse(readFileSync(path.join(root, 'data', file), 'utf8'));
const save = (file, data) => writeFileSync(path.join(root, 'data', file), `${JSON.stringify(data)}\n`);
const byId = (rows, id) => {
  const row = rows.find(item => item.id === id);
  assert(row, `Missing ${id}`);
  return row;
};

const classic = read('classic.json');
const recipes = classic.recipes;
byId(recipes, 'make-06-24').materials[0].amount = '7';
const odor = byId(recipes, 'make-08-11');
odor.materials.find(item => item.name === '赤松').amount = '8';
odor.materials.find(item => item.name === '深藍九號').name = '香水：深藍九號';
for (const id of ['make-05-11', 'make-07-16']) byId(recipes, id).kind = '單手武器';
if (!recipes.some(item => item.name === '貓眼耳環')) recipes.push({
  id:'make-r3-217', page:'19', name:'貓眼耳環', rank:1, category:'飾品', type:'飾品',
  kind:'本服配方 217', effect:'本服成品 40862；鑑定後雙擊碎片可切換耳環材料', salePrice:'',
  materials:[{name:'貓眼石的碎片',amount:'1'},{name:'金條',amount:'1'},{name:'銀條',amount:'3'},{name:'純銀條',amount:'1'}],
  image:'assets/item-extra-ruby.gif', basis:'本服 r3 配方', serverItemId:40862
});

const appendix = report.split('## 附錄 A．')[1].split('**販店價另核')[0];
const field = '(攻擊|防禦|敏捷|必殺|回復|命中|精神|魔攻|魔力|生命|抗魔|閃躲|抗石化|抗混亂|抗毒)';
let equipment = 0, changes = 0;
for (const line of appendix.split(/\r?\n/)) {
  const row = line.match(/^\| (make-[\w-]+) \| ([^|]+) \| (\d+) \| (.+) \|$/);
  if (!row) continue;
  const [, id, name, itemId, text] = row;
  const recipe = byId(recipes, id);
  assert.equal(recipe.name, name);
  recipe.serverItemId = Number(itemId);
  recipe.basis = '本服 r3 成品模板基礎值；實際製成品可能受修正影響';
  equipment++;
  for (const change of text.matchAll(new RegExp(`${field}\\s+(-?\\d+(?:～-?\\d+)?)\\s*→\\s*(模板未填|-?\\d+(?:～-?\\d+)?)`, 'g'))) {
    const [, label, oldValue, newValue] = change;
    const effectMatch = recipe.effect.match(new RegExp(`${label}([+-]\\d+(?:[~+][+-]?\\d+)?)`));
    assert(effectMatch, `${id} ${label}: ${recipe.effect}`);
    const numbers = value => [...value.matchAll(/-?\d+/g)].map(match => Number(match[0])).sort((a,b)=>a-b);
    assert.deepEqual(numbers(effectMatch[1]), numbers(oldValue), `${id} ${label}`);
    if (newValue === '模板未填') recipe.effect = recipe.effect.replace(effectMatch[0], '').replace(/\s+/g, ' ').trim();
    else {
      const formatted = [...newValue.matchAll(/-?\d+/g)].map(m => Number(m[0])).map(n => `${n>=0?'+':''}${n}`).join('~');
      recipe.effect = recipe.effect.replace(effectMatch[0], label + formatted);
    }
    changes++;
  }
}
assert.equal(equipment, 71);
assert.equal(changes, 99);
const perfume = classic.materials.find(item => item.name === '深藍九號');
if (perfume) perfume.name = '香水：深藍九號';
for (const part of byId(recipes, 'make-r3-217').materials) {
  let material = classic.materials.find(item => item.name === part.name);
  if (!material) classic.materials.push(material = {name:part.name, usedBy:[], categories:[], image:'assets/item-extra-ruby.gif'});
  if (!material.usedBy.includes('貓眼耳環')) material.usedBy.push('貓眼耳環');
  if (!material.categories.includes('飾品')) material.categories.push('飾品');
}
save('classic.json', classic);

const guides = read('quest-guides.json');
byId(guides,'quest-7').route.splice(1,2,
  '地點：大聖堂內找托特（16,11）｜物品：僧侶適性檢查合格證｜操作：完成適性檢查、取得',
  '地點：持僧侶適性檢查合格證找大僧侶拉馬隆（17,9）就職｜操作：對話');
for (const id of ['quest-18','quest-19']) byId(guides,id).serverNote = '本服任務導覽列為「新手試煉」；兩篇共用同一個追蹤入口。';
byId(guides,'quest-18').route[4] = '地點：里謝里雅堡 2 樓士兵喬金（51,79）或士兵亞瑟爾（47,79）｜獎賞：喬金分支為國民袍、國民靴；亞瑟爾分支為國民衫、國民鞋｜操作：對話、取得';
byId(guides,'quest-42').route[7] = '地點：織布工坊（地圖 32262）找維絲塔（8,2）就職｜物品：紡織工推薦信｜操作：對話';
byId(guides,'quest-206').route[5] = '地點：隱密的聚落（地圖 32265）找米格（17,17）就職；另可找葛西（11,12）、調查（14,11）｜物品：爆彈師推薦信｜操作：對話';
const adjacent = {'quest-73':[6,'櫃子（17,7）'],'quest-95':[7,'迪爾哈特博士（18,29）'],'quest-113':[1,'黑龍城守門員（123,103）'],'quest-130':[0,'少女蒂克鈴（76,103）'],'quest-142':[1,'琦琦（15,13）'],'quest-179':[2,'災害補助官（68,63）'],'quest-222':[11,'盲目之龍艾汀（23,14）'],'quest-237':[3,'安潔可（56,31）'],'quest-248':[1,'安潔可（56,31）']};
for (const [id, [step, npc]] of Object.entries(adjacent)) byId(guides,id).route[step] += `｜本服物件格：${npc}；原座標可作交談站位參考`;
byId(guides,'quest-179').route[9] += '｜本服物件格：災害補助官（68,63）；原座標可作交談站位參考';
save('quest-guides.json', guides);

const maps = read('maps.json');
byId(maps,'map-13').route = byId(maps,'map-13').route.replace('阿斯提亞神官(260,360)','阿斯提亞神官（260,359）');
save('maps.json', maps);

const gathering = read('gathering.json');
byId(gathering,'gather-3-113').recommended = '本服 r3：索奇亞（215,225）、庫魯克斯島（372,418）';
for (const id of ['gather-2-55','gather-2-56']) byId(gathering,id).recommended = '本服 r3：魯米那斯（65,66）可能採到；伐木技能 225';
byId(gathering,'gather-1-17').recommended = '本服 r3：伊利斯礦山入口大坑道（地圖 46014；118,125）混採；挖掘技能 227';
save('gathering.json', gathering);

const pets = read('pets.json');
byId(pets,'pet-6-106').flags = byId(pets,'pet-6-106').flags.replace('Lv7','Lv6');
byId(pets,'pet-3-304').flags = byId(pets,'pet-3-304').flags.replace('Lv2','Lv1');
byId(pets,'pet-3-311').element = '火7風3';
byId(pets,'pet-3-311').serverNote = '本服 r3 圖鑑 311 型態：火 7、風 3；同名模板可能不同。';
const registered = ['pet-1-159','pet-3-176','pet-3-177','pet-6-107','pet-6-108','pet-6-109','pet-6-110','pet-10-239'];
const unregistered = ['pet-1-243','pet-1-244','pet-1-245','pet-1-246'];
for (const id of [...registered,...unregistered]) {
  const pet = byId(pets,id);
  pet.rideModel = registered.includes(id) ? '本服 r3 已登錄此造型；實際騎乘另看技能與角色條件' : '本服 r3 未登錄此造型';
  pet.flags = pet.flags.replace(/(不可|可)座騎/,'騎乘設定請看下方');
}
const uncertain = new Set('235 243 244 246 248 249 250 251 252 257 258 262 265 266 270 274 277 278 281 282 285 289 290 291 292 293 299 300 301 302 303 304 305 306 307 308 310'.split(' '));
for (const pet of pets) if (uncertain.has(pet.number)) pet.captureStatus = '經典圖鑑記載可捕捉；本服可封印場次待核';
save('pets.json', pets);
console.log(`r3 applied: ${equipment} equipment / ${changes} ability fields, quest, map, gathering and pet corrections`);
