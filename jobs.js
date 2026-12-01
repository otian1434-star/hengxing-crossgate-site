const groups = window.HENGXING_JOBS || [];
const total = groups.reduce((sum, group) => sum + group.jobs.length, 0);
document.getElementById('job-total').textContent = String(total);
const container = document.getElementById('job-groups');
const search = document.getElementById('job-search');
const buttons = [...document.querySelectorAll('[data-filter]')];
const result = document.getElementById('job-result');
const empty = document.getElementById('job-empty');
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
      `${name} ${focus} ${intro} ${group.name}`.toLocaleLowerCase('zh-Hant').includes(query));
    if (!matches.length) continue;
    visible += matches.length;
    const section = element('section', 'job-group');
    section.id = `group-${group.id}`;
    const heading = element('div', 'job-group-head');
    const symbol = element('span', 'job-group-icon', group.icon);
    const text = element('div');
    text.append(element('h3', '', group.name), element('p', '', group.intro));
    heading.append(symbol, text, element('span', 'job-group-count', `${matches.length} 種職業`));
    const grid = element('div', 'job-card-grid');
    for (const [name, focus, intro] of matches) {
      const card = element('article', 'job-card');
      card.append(element('span', 'job-card-category', group.name), element('h4', '', name), element('p', '', intro), element('span', 'job-card-focus', `相關玩法｜${focus}`));
      grid.append(card);
    }
    section.append(heading, grid);
    container.append(section);
  }
  result.textContent = query || activeFilter !== 'all' ? `找到 ${visible} 種職業` : `目前收錄 ${visible} 種經典職業`;
  empty.hidden = visible !== 0;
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
