const wiki = window.HENGXING_WIKI;
const make = (tag, className, value) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value != null) node.textContent = value;
  return node;
};
const sourceName = key => wiki.sources[key]?.title || '原版資料';
const icon = (file, alt) => {
  const image = make('img', 'wiki-item-icon');
  image.src = `./assets/${file}`;
  image.alt = alt;
  image.loading = 'lazy';
  return image;
};
const recipeIcons = {'麵包':'item-recipe-bread.gif','法國麵包':'item-recipe-french-bread.gif','生命力回復藥（100）':'item-recipe-potion-100.gif','生命力回復藥（150）':'item-recipe-potion-150-herb.gif','長劍':'item-recipe-sword.gif','硬皮頭盔':'item-recipe-helmet.gif'};
const materialIcons = {'銅':'item-atlas-ore.gif','鐵':'item-iron.gif','銀':'item-silver.gif','孟宗竹':'item-bamboo.gif','印度輕木':'item-lightwood.gif','蘋果薄荷':'item-herb-apple.gif','檸檬草':'item-herb-lemon.gif','鹿皮':'item-deer-hide.gif','蕃茄':'item-tomato.gif','小麥粉':'item-wheat.gif','牛奶':'item-milk.gif','鹽':'item-salt.gif','麻布':'item-hemp-cloth.gif'};
const dropIcons = {'魔石':'item-magic-stone.gif','綠頭盔':'item-green-helmet.gif','紅頭盔':'item-red-helmet.gif','怪物圖鑑卡':'item-goblin-card.gif','艾裡克的大劍／樹苗':'item-eric-sword.gif','神聖油':'item-holy-oil.gif'};

for (const item of wiki.recipes) {
  const card = make('article', 'wiki-entry wiki-recipe');
  if (recipeIcons[item.name]) card.append(icon(recipeIcons[item.name], item.name === '生命力回復藥（150）' ? '藥草材料圖示' : `${item.name}的原版道具圖示`));
  card.append(make('span', 'wiki-tag', item.type), make('h3', '', item.name), make('p', 'wiki-material-line', `所需材料｜${item.materials}`), make('p', '', item.result), make('p', 'wiki-detail', item.note), make('small', '', `資料：${sourceName(item.source)}`));
  document.getElementById('wiki-recipes').append(card);
}
for (const item of wiki.materials) {
  const row = make('tr', 'wiki-entry');
  const name = make('td', '', item.name);
  if (materialIcons[item.name]) name.prepend(icon(materialIcons[item.name], ''));
  row.append(name);
  for (const value of [item.method, item.where, item.use]) row.append(make('td', '', value));
  document.getElementById('wiki-materials').append(row);
}
for (const item of wiki.drops) {
  const card = make('article', 'wiki-entry wiki-drop');
  if (dropIcons[item.name]) card.append(icon(dropIcons[item.name], `${item.name}的遊戲道具圖示`));
  card.append(make('span', 'wiki-tag', `目標｜${item.target}`), make('h3', '', item.name), make('p', '', `原版地點｜${item.where}`), make('p', 'wiki-detail', item.use), make('small', '', `資料：${sourceName(item.source)}`));
  document.getElementById('wiki-drops').append(card);
}
function renderGear(items, target, kind) {
  const container = document.getElementById(target);
  for (const item of items) {
    const card = make('article', 'wiki-entry wiki-gear-card');
    card.append(icon(item.icon, `${item.example || item.name}的遊戲道具圖示`));
    card.append(make('span', 'wiki-tag', kind === 'weapon' ? `${item.skill} · ${item.hands}` : kind === 'equipment' ? `${item.slot} · ${item.skill}` : item.grade));
    card.append(make('h3', '', item.name));
    if (item.example) card.append(make('p', 'wiki-gear-example', `原版實例｜${item.example}`));
    card.append(make('p', 'wiki-material-line', `材料｜${item.materials}`));
    card.append(make('p', 'wiki-gear-effect', `原版效果｜${item.effect}`));
    card.append(make('p', 'wiki-detail', item.guide));
    card.append(make('small', '', `資料：${sourceName(item.source)}`));
    container.append(card);
  }
}
renderGear(wiki.weapons, 'wiki-weapons', 'weapon');
renderGear(wiki.equipment, 'wiki-equipment', 'equipment');
renderGear(wiki.accessories, 'wiki-accessories', 'accessory');
for (const item of wiki.leveling) {
  const card = make('article', 'wiki-entry wiki-level');
  const head = make('div', 'wiki-level-head');
  head.append(make('span', '', item.range), make('h3', '', item.place));
  card.append(head, make('p', '', item.plan), make('p', 'wiki-tip', `玩家提醒｜${item.tip}`), make('small', '', `資料：${sourceName(item.source)}`));
  document.getElementById('wiki-leveling').append(card);
}
for (const source of Object.values(wiki.sources)) {
  const link = make('a', '', source.title);
  link.href = source.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.getElementById('wiki-sources').append(link);
}
const query = document.getElementById('wiki-query');
const result = document.getElementById('wiki-result');
const entries = [...document.querySelectorAll('.wiki-entry')];
function searchWiki() {
  const text = query.value.trim().toLocaleLowerCase('zh-Hant');
  let visible = 0;
  for (const entry of entries) {
    const match = !text || entry.textContent.toLocaleLowerCase('zh-Hant').includes(text);
    entry.hidden = !match;
    if (entry.tagName === 'DETAILS' && text) entry.open = match;
    if (match) visible++;
  }
  result.textContent = text ? `找到 ${visible} 筆相關條目` : `目前收錄 ${entries.length} 筆百科條目與常見問題`;
}
query.addEventListener('input', searchWiki);
searchWiki();
