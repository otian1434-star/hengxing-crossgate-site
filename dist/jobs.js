const groups = window.HENGXING_JOBS || [];
const total = groups.reduce((sum, group) => sum + group.jobs.length, 0);
document.getElementById('job-total').textContent = String(total);
const container = document.getElementById('job-groups');
const search = document.getElementById('job-search');
const buttons = [...document.querySelectorAll('[data-filter]')];
const result = document.getElementById('job-result');
const empty = document.getElementById('job-empty');
const guidePanel = document.getElementById('job-guide');
const startTab = document.getElementById('job-tab-start');
const rankTab = document.getElementById('job-tab-rank');
const startPanel = document.getElementById('job-panel-start');
const rankPanel = document.getElementById('job-panel-rank');
let activeFilter = 'all';

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content != null) node.textContent = content;
  return node;
}

function render() {
  const query = search.value.trim().toLocaleLowerCase('zh-Hant');
  container.replaceChildren();
  let visible = 0;
  for (const group of groups) {
    if (activeFilter !== 'all' && activeFilter !== group.id) continue;
    const matches = group.jobs.filter(([name, focus, intro]) =>
      `${name} ${name.replace('格鬥家','格鬥士').replace(/師傅$/, '工')} ${focus} ${intro} ${group.name}`.toLocaleLowerCase('zh-Hant').includes(query));
    if (!matches.length) continue;
    visible += matches.length;
    const section = element('section', 'job-group');
    section.id = `group-${group.id}`;
    const heading = element('div', 'job-group-head');
    const symbol = element('span', 'job-group-icon');
    const groupArt = {battle:'item-extra-bow.gif',magic:'item-extra-stone.gif',pet:'item-pet-card.gif',gather:'item-extra-egg.gif',support:'item-extra-bandage.gif',craft:'item-copper-bar.gif'};
    const image = element('img', 'job-group-art');
    image.src = `./assets/${groupArt[group.id]}`;
    image.alt = '';
    symbol.append(image);
    const text = element('div');
    text.append(element('h3', '', group.name), element('p', '', group.intro));
    heading.append(symbol, text, element('span', 'job-group-count', `${matches.length} 種職業`));
    const grid = element('div', 'job-card-grid');
    for (const [name, focus, intro] of matches) {
      const card = element('article', 'job-card');
      const cardArt = element('img', 'job-card-art');
      cardArt.src = `./assets/${groupArt[group.id]}`;
      cardArt.alt = '';
      cardArt.loading = 'lazy';
      const open = element('button', 'job-card-open', '閱讀就職與升階攻略');
      open.type = 'button';
      open.setAttribute('aria-label', `查看${name}就職與升階攻略`);
      open.addEventListener('click', () => showGuide(name));
      card.append(cardArt, element('span', 'job-card-category', group.name), element('h4', '', name), element('p', '', intro), element('span', 'job-card-focus', `相關玩法｜${focus}`), open);
      grid.append(card);
    }
    section.append(heading, grid);
    container.append(section);
  }
  result.textContent = query || activeFilter !== 'all' ? `找到 ${visible} 種職業` : `目前收錄 ${visible} 種職業`;
  empty.hidden = visible !== 0;
}

function showTab(which) {
  const isStart = which === 'start';
  startTab.setAttribute('aria-selected', String(isStart));
  rankTab.setAttribute('aria-selected', String(!isStart));
  startPanel.hidden = !isStart;
  rankPanel.hidden = isStart;
}

function stepList(items) {
  const list = element('ol', 'job-steps');
  items.forEach(item => list.append(element('li', '', item)));
  return list;
}

function showGuide(name, scroll = true) {
  const group = groups.find(item => item.jobs.some(job => job[0] === name));
  const job = group?.jobs.find(item => item[0] === name);
  const guide = window.HENGXING_JOB_GUIDES?.[name];
  if (!group || !job || !guide) return;
  document.getElementById('job-guide-category').textContent = group.name;
  document.getElementById('job-guide-title').textContent = `${name}｜就職與升階攻略`;
  document.getElementById('job-guide-intro').textContent = job[2];
  const skillJob = name.replace('格鬥家','格鬥士').replace(/師傅$/, '工');
  document.getElementById('job-skills').href = './skills.html?job=' + encodeURIComponent(skillJob);
  document.getElementById('job-start-steps').replaceChildren(...guide.steps.map(step => element('li', '', step)));

  const isBattle = ['battle', 'magic', 'pet'].includes(group.id) || ['醫生', '護士'].includes(name);
  const blueJobs = ['士兵','忍者','盜賊','舞者','飼養師','封印師','馴獸師','醫生','護士'];
  const flowerColor = group.id === 'craft' ? '綠色' : isBattle ? (blueJobs.includes(name) ? '藍色' : '紅色') : '黃色';
  const flowerRoute = {
    '綠色':'依序向藍、黃、藍、黃路線玩家交換花朵，按取得的顏色調查印記。',
    '黃色':'依序向紅、綠、紅、綠路線玩家交換花朵，按取得的顏色調查印記。',
    '紅色':'依序向黃、藍、黃路線玩家交換花朵，按取得的顏色調查印記。',
    '藍色':'依序向綠、紅、綠路線玩家交換花朵，按取得的顏色調查印記。'
  };
  const pendingRankGuide = ['紡織工', '爆彈師'].includes(name);
  const stages = pendingRankGuide ? [] : window.HENGXING_RANK_ROUTES[isBattle ? 'battle' : 'work'];
  const stagesBox = document.getElementById('job-rank-stages');
  stagesBox.replaceChildren();
  if (pendingRankGuide) stagesBox.append(element('p', 'job-rank-gate', '本服已核對就職導師；此職業的玩家升階流程與條件仍待核對。'));
  stages.forEach((stage, index) => {
    const box = element('details', 'job-rank-stage');
    if (index === 0) box.open = true;
    const summary = element('summary', '', stage.title);
    const content = element('div', 'job-rank-content');
    const specialThird = index === 2 && ['偵探','仙人'].includes(name);
    const fourthItem = index === 3 ? window.HENGXING_FOURTH_ITEMS?.[name] : null;
    content.append(element('p', 'job-rank-mission', `任務｜${specialThird ? '魔法大學接字遊戲' : stage.mission}`), element('p', 'job-rank-gate', `先確認｜${stage.gate}${fourthItem ? `；此職業需準備：${fourthItem}` : ''}`));
    if (stage.cheeseWine) {
      content.append(createCheeseGuide(stage.steps));
      const link = element('a', 'cheese-link', '開啟起司與美酒任務手冊 →');
      link.href = './quests.html#quest-109';
      content.append(link);
    } else if (specialThird) {
      content.append(stepList([
        '到魔法大學 2 樓教師室找考試官，領取考試用紙條。',
        '依紙條提示，在校內調查名稱能接續前一項末字的物品與人物；每答對一項紙條便會更新。',
        '路線由棺木、木乃伊、醫生、生命之花等線索串接，最後回教師室向仙人考試官交卷。',
        '確認取得晉階資格，再回原就職 NPC。'
      ]));
    } else {
      const steps = [...stage.steps];
      if (index === 3) {
        steps[1] = `此職業走${flowerColor}守衛路線。${flowerRoute[flowerColor]}`;
        if (!isBattle) steps[2] = `沿${flowerColor}路線前進至第四層，與確認者對話。`;
      }
      content.append(stepList(steps));
    }
    box.append(summary, content);
    stagesBox.append(box);
  });
  const note = window.HENGXING_JOB_RANK_NOTES?.[name];
  const noteNode = document.getElementById('job-rank-note');
  noteNode.textContent = note ? `此職業提醒｜${note}` : '';
  noteNode.hidden = !note;
  showTab('start');
  guidePanel.hidden = false;
  try { history.replaceState(null, '', `#job-${encodeURIComponent(name)}`); } catch { /* 離線檔案仍可瀏覽 */ }
  if (scroll) guidePanel.scrollIntoView({ behavior:'smooth', block:'start' });
}

startTab.addEventListener('click', () => showTab('start'));
rankTab.addEventListener('click', () => showTab('rank'));
for (const [tab, panel, other] of [[startTab, startPanel, rankTab], [rankTab, rankPanel, startTab]]) {
  tab.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showTab(other === startTab ? 'start' : 'rank');
    other.focus();
  });
}

buttons.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  render();
}));
search.addEventListener('input', render);
document.getElementById('job-reset').addEventListener('click', () => {
  search.value = '';
  activeFilter = 'all';
  buttons.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.filter === 'all')));
  render();
  search.focus();
});
render();
function showLinkedJob() {
  if (!location.hash.startsWith('#job-')) return;
  try { showGuide(decodeURIComponent(location.hash.slice(5)), true); } catch { /* 無效網址仍可使用職業目錄 */ }
}
window.addEventListener('hashchange', showLinkedJob);
showLinkedJob();
