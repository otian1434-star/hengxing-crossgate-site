(() => {
  const payload = window.HENGXING_QUESTS;
  if (!payload) return;
  const guides = new Map(payload.guides.map(guide => [guide.id, guide]));
  const typeFor = quest => {
    const text = `${quest.name} ${quest.summary}`;
    if (quest.cheeseWine || /就職|轉職|晉階|升階/.test(text)) return '職業';
    if (/主線|開啟者|勳章|龍之沙漏|輪迴/.test(text)) return '主線／系列';
    if (/寵物|改造|封印|捕捉/.test(text)) return '寵物';
    if (/技能|學習|魔法/.test(text)) return '技能';
    if (/活動|春節|聖誕|拜年|彩券/.test(text)) return '活動／兌換';
    return '地區／支線';
  };
  const typeArt = { '職業':'item-sword.gif', '主線／系列':'item-crystal.gif', '寵物':'item-pet-card.gif', '技能':'item-staff.gif', '活動／兌換':'item-atlas-ring.gif', '地區／支線':'item-atlas-crystal.gif' };
  const entries = payload.quests.map(quest => {
    const guide = guides.get(quest.id) || { route: [] };
    return { ...quest, guide, type: typeFor(quest), search: [quest.name, ...(quest.aliases || []), quest.region, quest.requirement, quest.summary, quest.start, quest.reward, quest.serverEvidence, quest.serverObjects, ...guide.route].join(' ').toLowerCase() };
  });
  const $ = id => document.getElementById(id);
  const query = $('quest-query');
  const classic = $('quest-classic');
  const region = $('quest-region');
  const type = $('quest-type');
  const status = $('quest-status');
  const results = $('quest-results');
  const empty = $('quest-empty');
  const more = $('quest-more');
  const dialog = $('quest-dialog');
  const detail = $('quest-detail');
  const node = (tag, className, content) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined) element.textContent = playerReferenceText(content);
    return element;
  };
  const addOptions = (select, values) => [...new Set(values)].sort((a, b) => a.localeCompare(b, 'zh-Hant')).forEach(value => select.add(new Option(value, value)));
  addOptions(region, entries.map(entry => entry.region));
  addOptions(type, entries.map(entry => entry.type));
  $('quest-total').textContent = entries.filter(serverQuestStatus).length.toLocaleString('zh-TW');
  let filtered = entries;
  let shown = 0;
  const pageSize = 24;

  function card(entry) {
    const button = node('button', 'quest-card');
    button.type = 'button';
    const top = node('span', 'quest-card-tags');
    top.append(node('small', '', entry.region), node('small', '', entry.type), node('small', '', serverQuestStatus(entry) || '經典路線待核'));
    const art = node('img', 'quest-card-icon');
    art.src = `./assets/${typeArt[entry.type]}`;
    art.alt = '';
    art.loading = 'lazy';
    top.append(art);
    button.append(top, node('strong', '', entry.name), node('span', 'quest-card-summary', entry.summary || '查看起點、條件與獎賞'));
    const foot = node('span', 'quest-card-foot');
    foot.append(node('span', '', entry.cheeseWine ? '最快 20 分鐘' : entry.suggestedLevel && !/^[-—╳]+$/.test(entry.suggestedLevel) ? entry.suggestedLevel : '等級未標示'), node('span', '', '閱讀任務 →'));
    button.append(foot);
    button.addEventListener('click', () => open(entry, true));
    return button;
  }
  function appendPage() {
    const fragment = document.createDocumentFragment();
    filtered.slice(shown, shown + pageSize).forEach(entry => fragment.append(card(entry)));
    results.append(fragment);
    shown = Math.min(shown + pageSize, filtered.length);
    more.hidden = shown >= filtered.length;
    more.textContent = `載入更多任務（剩餘 ${(filtered.length - shown).toLocaleString('zh-TW')} 筆）`;
  }
  function update() {
    const term = query.value.trim().toLowerCase();
    filtered = entries.filter(entry => (classic.checked || serverQuestStatus(entry)) && (!term || entry.search.includes(term)) && (!region.value || entry.region === region.value) && (!type.value || entry.type === type.value));
    shown = 0;
    results.replaceChildren();
    status.textContent = `找到 ${filtered.length.toLocaleString('zh-TW')} 筆任務`;
    empty.hidden = filtered.length > 0;
    appendPage();
  }
  function field(label, value) {
    if (!value || /^[-—╳×\s]+$/.test(String(value))) return null;
    const block = node('div', 'quest-field');
    block.append(node('dt', '', label), node('dd', '', value));
    return block;
  }
  function open(entry, setHash) {
    detail.replaceChildren();
    const top = node('div', 'quest-detail-top');
    top.append(node('p', 'eyebrow', entry.region + ' · ' + (entry.cheeseWine ? '生產系二轉' : entry.type)));
    const title = node('h2', '', entry.name);
    title.id = 'quest-dialog-title';
    top.append(title, node('p', 'quest-detail-summary', entry.summary || '經典版任務資料'));
    detail.append(top);
    if (entry.cheeseWine) {
      detail.append(createCheeseGuide(entry.guide.route));
      const jobs = node('a', 'quest-job-link', '查看各職業升階條件 →');
      jobs.href = './jobs.html';
      detail.append(jobs);
    } else {
      appendClassicQuest(entry);
    }
    if (setHash) {
      try { history.replaceState(null, '', '#' + entry.id); }
      catch { location.hash = entry.id; }
    }
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }
  function appendClassicQuest(entry) {
    if (!serverQuestStatus(entry)) detail.append(node('p','quest-route-note','經典版參考。本服尚未核對這條路線，請先確認任務是否開放。'));
    if (entry.guide.serverNote) detail.append(node('p', 'quest-route-note', entry.guide.serverNote));
    const fields = node('dl', 'quest-fields');
    [
      ['本服核對範圍', entry.serverEvidence], ['已核互動物件／結案人', entry.serverObjects],
      ['經典起始地點', entry.start], ['經典必要條件', entry.requirement],
      ['必要等級', entry.guide.requiredLevel], ['建議等級', entry.suggestedLevel],
      ['經典職業限制', entry.guide.jobRestriction], ['經典時間限制', entry.timeLimit],
      ['經典任務獎賞', entry.reward], ['經典可否重複', entry.guide.repeatable === '○' ? '可重複' : entry.guide.repeatable === '╳' ? '不可重複' : '未標示'],
      ['頭目戰', entry.boss ? '有' : '無'], ['迷宮', entry.maze ? '有' : '無']
    ].forEach(([label, value]) => { const row = field(label, value); if (row) fields.append(row); });
    detail.append(fields);
    const route = node('section', 'quest-route');
    route.append(node('h3', '', '路線關鍵點'));
    route.append(node('p', 'quest-route-note', `共 ${entry.guide.sourceStepCount} 個路線段落，依序整理地點、道具與操作。遇到不同分支或版本差異時，請以遊戲內資訊為準。`));
    const list = node('ol', 'quest-route-list');
    entry.guide.route.slice(0, 10).forEach(point => list.append(node('li', '', point)));
    if (!entry.guide.route.length) list.append(node('li', '', '這筆任務的路線仍待整理，請以遊戲內引導為準。'));
    route.append(list);
    if (entry.guide.route.length > 10) {
      const extra = node('details', 'quest-route-extra');
      extra.append(node('summary', '', `展開其餘 ${entry.guide.route.length - 10} 個關鍵點`));
      const rest = node('ol', 'quest-route-list');
      rest.start = 11;
      entry.guide.route.slice(10).forEach(point => rest.append(node('li', '', point)));
      extra.append(rest);
      route.append(extra);
    }
    detail.append(route);
    if (entry.reward === '轉職保證書') {
      const guide = node('a', 'quest-job-link', '轉職保證書說明與名聲試算 →');
      guide.href = './job-change.html';
      detail.append(guide);
    }
    if (entry.name.endsWith('就職')) {
      const job = node('a', 'quest-job-link', '閱讀本站職業流程 →');
      job.href = jobGuideURL(entry.name);
      detail.append(job);
    }
  }
  classic.addEventListener('change', update);
  query.addEventListener('input', update);
  region.addEventListener('change', update);
  type.addEventListener('change', update);
  more.addEventListener('click', appendPage);
  $('quest-reset').addEventListener('click', () => { classic.checked = false; query.value = ''; region.value = ''; type.value = ''; update(); query.focus(); });
  $('quest-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    if (dialog.open || !entries.some(entry => '#' + entry.id === location.hash)) return;
    try { history.replaceState(null, '', location.pathname + location.search); }
    catch { location.hash = ''; }
  });
  const params = new URLSearchParams(location.search);
  if (params.get('q')) query.value = params.get('q');
  if (params.get('region') && [...region.options].some(option => option.value === params.get('region'))) region.value = params.get('region');
  function showLinkedQuest() {
    const selected = entries.find(entry => '#' + entry.id === location.hash);
    if (selected && !serverQuestStatus(selected)) classic.checked = true;
    update();
    if (selected) open(selected, false);
    else if (dialog.open) dialog.close();
  }
  window.addEventListener('hashchange', showLinkedQuest);
  showLinkedQuest();
})();
