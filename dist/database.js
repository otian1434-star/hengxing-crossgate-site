(() => {
  const source = window.HENGXING_DATABASE;
  if (!source) return;
  const categories = [
    ['全部','全部資料'],['武器','武器'],['裝備','裝備'],['飾品','飾品'],['補給','料理與藥水'],
    ['材料','製作材料'],['採集','採集地點'],['技能','人物技能'],['寵物','寵物圖鑑'],['任務','任務索引'],['地圖','地圖與地點'],['掉落','掉落道具'],['練功','練功路線'],['職業','全職業']
  ];
  const items = [];
  const add = (category, subtype, record, title, image, description, haystack) => {
    items.push({ category, subtype, record, title, image, description, haystack: [title, subtype, description, haystack].join(' ').toLowerCase() });
  };
  const skillArt = { 戰鬥攻擊:'item-sword.gif', 戰鬥防禦:'item-equip-shield.gif', 戰鬥輔助:'item-potion.gif', 屬性攻擊魔法:'item-crystal.gif', 狀態變化魔法:'item-staff.gif', 戰鬥輔助魔法:'item-staff.gif', 特殊技能:'item-seal-card.gif', 生產製作:'item-axe.gif' };
  const jobArt = { 戰士戰鬥系:'item-sword.gif', 法術戰鬥系:'item-staff.gif', 寵物系:'item-pet-card.gif', 原料採集系:'item-atlas-ore.gif', 後援醫護系:'item-extra-bandage.gif', 裝備製造系:'item-copper-bar.gif' };
  const questArt = quest => quest.cheeseWine ? 'item-atlas-food.gif' : /就職|轉職|晉階|升階/.test(quest.name) ? 'item-sword.gif' : /寵物|改造|封印|捕捉/.test(quest.name) ? 'item-pet-card.gif' : quest.boss ? 'item-weapon-sword.gif' : quest.maze ? 'item-crystal.gif' : 'item-atlas-crystal.gif';
  source.classic.recipes.forEach(recipe => add(recipe.category, recipe.type, recipe, recipe.name, recipe.image, `R${recipe.rank} · ${recipe.effect || recipe.kind}`, recipe.materials.map(material => material.name).join(' ')));
  source.materials.forEach(material => {
    const routes = material.acquisition;
    const subtype = routes.length ? [...new Set(routes.map(route => route.type))].join('／') : '途徑待核實';
    const methods = [...new Set(routes.map(route => route.method).filter(Boolean))].join('、');
    const description = routes.length ? `${methods || subtype} · ${material.usedBy.length} 個配方` : `取得途徑待核實 · ${material.usedBy.length} 個配方`;
    add('材料', subtype, material, material.name, material.image, description, [material.usedBy.join(' '), material.categories.join(' '), ...routes.flatMap(route => Object.values(route).filter(value => typeof value === 'string'))].join(' '));
  });
  source.gathering.forEach(entry => add('採集', entry.method, entry, entry.name, entry.image, `${entry.method} · ${entry.serverRecommended || entry.serverAlternative || '經典參考 · ' + (entry.recommended || entry.location || '請看詳情')}`, [entry.location, entry.recommended, entry.serverRecommended, entry.serverAlternative, entry.serverName].join(' ')));
  source.classic.skills.forEach(skill => add('技能', skill.category, skill, skill.serverName || skill.name, `assets/${skill.id === 'skill-blade-dance' ? 'item-knife.gif' : skillArt[skill.category] || 'item-crystal.gif'}`, `${skill.category} · ${skill.serverDescription || skill.description}`, [skill.name, skill.serverLocations, skill.description, skill.keywords].join(' ')));
  source.pets.forEach(pet => add('寵物', pet.group, pet, pet.name, pet.sprite || 'assets/pet-unknown.svg', `經典參考 · ${pet.element || '屬性待查'} · 成長檔 ${pet.growth || '待查'}`, [pet.flags, pet.location, pet.notes, pet.startingSkills].join(' ')));
  source.quests.forEach(quest => add('任務', quest.region, quest, quest.name, `assets/${questArt(quest)}`, `${serverQuestStatus(quest) || '經典待核'} · ${quest.summary || '查看條件與獎賞'}`, [quest.requirement, quest.start, quest.reward, ...(quest.aliases || []), ...(quest.route || [])].join(' ')));
  source.maps.forEach(map => add('地圖', map.region, map, map.name, map.image || '', `${map.region} · ${map.summary || '查看地圖與抵達資訊'}`, map.route));
  const dropIcons = { '魔石':'item-magic-stone.gif', '綠頭盔':'item-green-helmet.gif', '紅頭盔':'item-red-helmet.gif', '怪物圖鑑卡':'item-goblin-card.gif', '艾裡克的大劍／樹苗':'item-eric-sword.gif', '神聖油':'item-holy-oil.gif' };
  (window.HENGXING_WIKI?.drops || []).forEach(drop => add('掉落', drop.target, drop, drop.name, `assets/${dropIcons[drop.name] || 'item-atlas-crystal.gif'}`, `${drop.target} · ${drop.where}`, drop.use));
  (window.HENGXING_WIKI?.leveling || []).forEach(route => add('練功', route.range, route, route.range, 'assets/item-weapon-sword.gif', route.place, [route.plan, route.tip].join(' ')));
  (window.HENGXING_JOBS || []).forEach(group => group.jobs.forEach(job => add('職業', group.name, { name: job[0], play: job[1], description: job[2], group: group.name }, job[0], `assets/${jobArt[group.name] || 'item-sword.gif'}`, `${group.name} · ${job[1]}`, job[2])));

  const create = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = playerReferenceText(value);
    return node;
  };
  const total = document.getElementById('db-total');
  const date = document.getElementById('db-date');
  const categoryRoot = document.getElementById('db-categories');
  const query = document.getElementById('db-query');
  const filter = document.getElementById('db-filter');
  const status = document.getElementById('db-status');
  const results = document.getElementById('db-results');
  const empty = document.getElementById('db-empty');
  const more = document.getElementById('db-more');
  const dialog = document.getElementById('db-dialog');
  const dialogContent = document.getElementById('db-dialog-content');
  const classic = document.getElementById('db-classic');
  const visibleItems = () => items.filter(item => item.category !== '任務' || classic.checked || serverQuestStatus(item.record));
  classic.addEventListener('change', () => setCategory(activeCategory));
  date.textContent = source.updatedAt || source.classic.generatedAt;
  let activeCategory = '全部';
  let shown = 0;
  let matched = [];
  const pageSize = 36;

  function iconFor(item, small = false) {
    const box = create('span', `db-icon ${small ? 'db-icon-small' : ''} ${item.category === '寵物' ? 'db-icon-pet' : ''}`);
    if (item.image) {
      if (item.category === '寵物') {
        const sprite = create('span', 'db-sprite');
        const width = Math.min(Number(item.record.spriteWidth) || 64, 92);
        const height = Math.min(Number(item.record.spriteHeight) || 64, 92);
        sprite.style.width = `${width}px`;
        sprite.style.height = `${height}px`;
        sprite.style.backgroundImage = `url("./${item.image}")`;
        box.append(sprite);
      } else {
        const img = create('img');
        img.src = `./${item.image}`;
        img.alt = '';
        img.loading = 'lazy';
        box.append(img);
      }
    } else {
      box.textContent = ({ 技能:'技', 任務:'任', 職業:'職', 寵物:'寵', 練功:'練', 地圖:'圖' })[item.category] || '物';
    }
    return box;
  }

  function setCategory(category) {
    activeCategory = category;
    classic.closest('label').hidden = !['全部','任務'].includes(category);
    const inScope = visibleItems();
    total.textContent = inScope.length.toLocaleString('zh-TW');
    categoryRoot.querySelector('[data-category="全部"] small').textContent = total.textContent;
    categoryRoot.querySelector('[data-category="任務"] small').textContent = inScope.filter(item => item.category === '任務').length;
    [...categoryRoot.querySelectorAll('button')].forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
    filter.replaceChildren(new Option('全部細分類', ''));
    if (category !== '全部') {
      const types = [...new Set(inScope.filter(item => item.category === category).map(item => item.subtype))].sort((a, b) => a.localeCompare(b, 'zh-Hant'));
      types.forEach(type => filter.add(new Option(type, type)));
    }
    filter.disabled = category === '全部';
    update();
  }

  for (const [key, label] of categories) {
    const count = key === '全部' ? items.length : items.filter(item => item.category === key).length;
    const button = create('button', 'db-category');
    button.type = 'button';
    button.dataset.category = key;
    button.setAttribute('aria-pressed', String(key === activeCategory));
    button.append(create('strong', '', label), create('small', '', count.toLocaleString('zh-TW')));
    button.addEventListener('click', () => setCategory(key));
    categoryRoot.append(button);
  }

  function card(item) {
    const button = create('button', 'db-card');
    button.type = 'button';
    button.append(iconFor(item, true));
    const text = create('span', 'db-card-body');
    text.append(create('small', 'db-card-type', item.category === '練功' ? '練功 · 本服地圖' : item.category === '全部' ? item.subtype : `${item.category} · ${item.subtype}`), create('strong', '', item.title), create('span', 'db-card-description', item.description));
    button.append(text, create('span', 'db-card-arrow', '›'));
    button.addEventListener('click', () => openDetail(item));
    return button;
  }

  function appendPage() {
    const next = matched.slice(shown, shown + pageSize);
    const fragment = document.createDocumentFragment();
    next.forEach(item => fragment.append(card(item)));
    results.append(fragment);
    shown += next.length;
    more.hidden = shown >= matched.length;
    more.textContent = `顯示更多資料（還有 ${(matched.length - shown).toLocaleString('zh-TW')} 筆）`;
  }

  function update() {
    const keyword = query.value.trim().toLowerCase();
    matched = visibleItems().filter(item => (activeCategory === '全部' || item.category === activeCategory) && (!filter.value || item.subtype === filter.value) && (item.category === '練功' ? (matchesTrainingLevel(keyword, item.record.range) ?? item.haystack.includes(keyword)) : item.haystack.includes(keyword)));
    results.replaceChildren();
    shown = 0;
    status.textContent = `找到 ${matched.length.toLocaleString('zh-TW')} 筆資料${keyword ? ` · 搜尋「${query.value.trim()}」` : ''}`;
    empty.hidden = matched.length > 0;
    appendPage();
  }

  function row(label, value) {
    if (value == null || value === '' || value === '--' || value === '---') return null;
    const line = create('div', 'db-detail-row');
    line.append(create('dt', '', label), create('dd', '', value));
    return line;
  }
  function fieldList(values) {
    const dl = create('dl', 'db-detail-fields');
    values.forEach(([label, value]) => { const line = row(label, value); if (line) dl.append(line); });
    return dl;
  }
  function section(title) {
    const block = create('section', 'db-detail-section');
    block.append(create('h3', '', title));
    return block;
  }
  function makeLookupButton(label, keyword, category) {
    const button = create('button', 'db-related', label);
    button.type = 'button';
    button.addEventListener('click', () => {
      dialog.close();
      query.value = keyword;
      setCategory(category);
      document.getElementById('db-search').scrollIntoView({ behavior: 'smooth' });
      query.focus({ preventScroll: true });
    });
    return button;
  }

  function openDetail(item) {
    dialogContent.replaceChildren();
    const head = create('div', 'db-detail-head');
    head.append(iconFor(item), create('div', 'db-detail-head-text'));
    const title = create('h2', '', item.title);
    title.id = 'db-dialog-title';
    head.lastChild.append(create('small', '', `${item.category} · ${item.subtype}`), title);
    dialogContent.append(head);
    const entry = item.record;
    if (['武器','裝備','飾品','補給'].includes(item.category)) {
      dialogContent.append(fieldList([['製作等級', `R${entry.rank}`], ['種類', entry.kind || entry.type], [entry.basis ? '本服基礎值／效果' : '經典能力／效果', entry.effect], ['數值依據', entry.basis], ['經典參考販店價（本服實收待核）', entry.salePrice]]));
      const block = section('需要的材料');
      const list = create('div', 'db-material-list');
      entry.materials.forEach(material => list.append(makeLookupButton(`${material.name} × ${material.amount}`, material.name, '材料')));
      block.append(list);
      dialogContent.append(block);
    } else if (item.category === '材料') {
      dialogContent.append(fieldList([['涉及配方', `${entry.usedBy.length} 個`], ['資料狀態', entry.acquisition.some(route => route.serverRecommended) ? '含本服核對採集點；其餘線索仍為經典參考' : entry.acquisition.length ? '有經典版取得線索；請以恆星魔力遊戲內設定為準' : '本站尚未核實此材料的取得途徑']]));
      if (entry.acquisition.length) {
        const block = section('取得途徑');
        entry.acquisition.forEach(route => {
          const routeBlock = create('div', 'db-acquisition');
          routeBlock.append(create('strong', '', `${route.type} · ${route.method}`));
          routeBlock.append(fieldList([['所需等級', route.rank], ['本服採集點', route.serverRecommended], ['本服替代點', route.serverAlternative], ['經典建議地點', route.recommended], ['經典採集／販售／加工線索', route.location], ['價格', route.price], ['原料', route.raw], ['配方材料', route.materials], ['補充', route.note]]));
          block.append(routeBlock);
        });
        dialogContent.append(block);
      }
      if (entry.usedBy.length) {
        const block = section('可製作的物品');
        const list = create('div', 'db-related-list');
        entry.usedBy.forEach(name => list.append(makeLookupButton(name, name, '全部')));
        block.append(list);
        dialogContent.append(block);
      }
    } else if (item.category === '採集') {
      dialogContent.append(fieldList([['採集技能', entry.method], ['技能等級', entry.rank], ['本服採集點', entry.serverRecommended], ['本服替代點', entry.serverAlternative], ['本服道具名', entry.serverName], ['經典一般地點', entry.location], ['經典建議地點', entry.recommended], ['加工／補充', entry.extra]]));
    } else if (item.category === '技能') {
      if (entry.learningGuide) dialogContent.append(createSkillRoute(item.title, entry.learningGuide));
      const link = create('a', 'db-guide-link', '查技能倍率、耗魔與各職階上限 →');
      link.href = './skills.html?skill=' + encodeURIComponent(item.title);
      dialogContent.append(link,fieldList([['技能類別', entry.category], ['經典名稱', entry.name !== item.title ? entry.name : ''], ['技能格數', entry.slots], ['學習價格', entry.serverOnly ? entry.cost.toLocaleString('en-US') + ' 魔幣' : entry.cost], ['本服一級基礎耗魔', entry.serverBaseFp], ['適用職業', entry.serverOnly ? entry.job : ''], [entry.serverOnly ? '技能學習' : '原版學習方式', entry.serverLocations?.join(' ／ ') || '未列出固定導師'], ['技能效果', entry.serverDescription || entry.description]]));
    } else if (item.category === '寵物') {
      dialogContent.append(fieldList([['圖鑑編號', entry.number], ['種族', entry.group], [entry.serverNote ? '圖鑑型態屬性' : '經典屬性', entry.element], ['本服核對', entry.serverNote], ['最高成長檔（經典）', entry.growth], ['經典圖鑑標記', entry.flags], ['本服騎乘造型登錄', entry.rideModel], ['封印狀態', entry.captureStatus], ['經典一級出沒地點', entry.location], ['經典初始技能', entry.startingSkills], ['經典出沒線索', entry.notes], ['造型圖', entry.sprite ? '' : '原版造型待核實；目前顯示本站通用圖示']]));
      const block = section('成長檔分配');
      block.append(fieldList(Object.entries(entry.stats)));
      dialogContent.append(block);
    } else if (item.category === '任務') {
      dialogContent.append(create('p', 'db-quest-summary', entry.summary || '此任務的簡介待補。'));
      if (entry.cheeseWine) dialogContent.append(createCheeseGuide(entry.route));
      else dialogContent.append(fieldList([['本服核對範圍', entry.serverEvidence], ['已核互動物件／結案人', entry.serverObjects], ['經典地區', entry.region], ['經典起始地點', entry.start], ['經典必要條件', entry.requirement], ['經典建議等級', entry.suggestedLevel], ['經典任務獎賞', entry.reward], ['經典時間限制', entry.timeLimit], ['頭目戰', entry.boss ? '有' : '無'], ['迷宮', entry.maze ? '有' : '無']]));
      const questLink = create('a', 'db-guide-link', '閱讀本站任務路線 →');
      questLink.href = `./quests.html#${entry.id}`;
      dialogContent.append(questLink);
      if (entry.reward === '轉職保證書') {
        const guide = create('a', 'db-guide-link', '轉職保證書說明與名聲試算 →');
        guide.href = './job-change.html';
        dialogContent.append(' ', guide);
      }
      if (entry.name.endsWith('就職')) {
        const link = create('a', 'db-guide-link', '看本站就職與升階流程 →');
        link.href = jobGuideURL(entry.name);
        dialogContent.append(link);
      }
    } else if (item.category === '職業') {
      dialogContent.append(create('p', 'db-quest-summary', entry.description));
      dialogContent.append(fieldList([['職業系別', entry.group], ['主要玩法', entry.play]]));
      const link = create('a', 'db-guide-link', '閱讀本站就職與升階流程 →');
      link.href = `./jobs.html#job-${encodeURIComponent(entry.name)}`;
      dialogContent.append(link);
    } else if (item.category === '掉落') {
      dialogContent.append(fieldList([['目標', entry.target], ['經典掉落線索', entry.where], ['用途', entry.use]]));
    } else if (item.category === '練功') {
      dialogContent.append(fieldList([['等級區間', entry.range], ['本服練功地點', entry.place], ['路線說明', entry.plan], ['出發提醒', entry.tip], ['適用範圍', '依本服地圖與遇敵資料整理。等級是選點建議，通行條件仍依任務進度。']]));
    } else if (item.category === '地圖') {
      dialogContent.append(fieldList([['地區', entry.region], ['經典地點介紹', entry.summary], ['經典抵達方式', entry.route]]));
      if (entry.image) {
        const mapImage = create('img', 'db-map-image');
        mapImage.src = `./${entry.image}`;
        mapImage.alt = `${entry.name}的經典版地圖`;
        mapImage.loading = 'lazy';
        dialogContent.append(mapImage);
      }
    }
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  query.addEventListener('input', update);
  filter.addEventListener('change', update);
  more.addEventListener('click', appendPage);
  document.getElementById('db-reset').addEventListener('click', () => { classic.checked = false; query.value = ''; setCategory('全部'); query.focus(); });
  document.getElementById('db-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  const params = new URLSearchParams(location.search);
  const requestedCategory = params.get('category');
  if (categories.some(([key]) => key === requestedCategory)) activeCategory = requestedCategory;
  if (params.get('q')) query.value = params.get('q');
  setCategory(activeCategory);
})();
