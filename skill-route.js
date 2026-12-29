// 技能圖鑑和法蘭資料室共用同一份路線與步驟順序。
function createSkillRoute(name, guide) {
  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function paragraph(text, className) {
    const p = element('p', '', className);
    // 座標保持在同一行，讓對話選項與一般敘述容易區分。
    const parts = text.split(/(（\d+,\d+）|「[是否]」|不會自動轉職|第 \d+ 步|「頭目的鑰匙」|「往哥拉爾」|「哥拉爾港」)/u);
    parts.forEach((part, index) => {
      if (index % 2 === 0) p.append(part);
      else if (part.startsWith('（')) p.append(element('span', part, 'route-coord'));
      else p.append(element('strong', part));
    });
    return p;
  }

  const root = element('details', '', 'skill-route');
  const summary = element('summary');
  const title = element('span');
  title.append(element('strong', name + '｜玩家學習路線'), element('small', guide.path));
  summary.append(title, element('span', '', 'route-toggle'));
  const body = element('div', '', 'route-body');
  const jumps = element('div', '', 'route-jumps');
  jumps.setAttribute('role', 'group');
  jumps.setAttribute('aria-label', '跳到學習路線段落');
  body.append(jumps);

  for (const section of guide.sections) {
    const block = element('section');
    const heading = element('h3', section.title);
    heading.tabIndex = -1;
    block.append(heading);
    if (section.jump) {
      const button = element('button', section.jump);
      button.type = 'button';
      button.addEventListener('click', () => {
        heading.focus({ preventScroll: true });
        heading.scrollIntoView({ block: 'start' });
      });
      jumps.append(button);
    }
    if (section.text) block.append(paragraph(section.text));
    if (section.steps) {
      const list = element('ol');
      for (const [label, text] of section.steps) {
        const item = element('li');
        item.append(element('b', label), paragraph(text));
        list.append(item);
      }
      block.append(list);
    }
    if (section.tip) block.append(paragraph(section.tip, 'route-tip'));
    body.append(block);
  }

  root.append(summary, body);
  return root;
}
