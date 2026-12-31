// 秒數以買起司當天的午夜為零點，畫面不依賴瀏覽器時區。
function cheeseDelivery(cheese, wine) {
  const day = 86400;
  const wineBought = wine < cheese ? wine + day : wine;
  const cheeseReady = cheese + 20 * 60;
  const wineReady = wineBought + 10 * 60;
  const ready = Math.max(cheeseReady, wineReady);
  const normal = cheese + 26 * 60;
  const late = cheese + 31 * 60;
  return {
    ready,
    ranges: [[ready, normal - 1], [Math.max(ready, normal), late - 1], [Math.max(ready, late), null]]
  };
}

function createCheeseGuide(steps) {
  const panel = document.createElement('section');
  panel.className = 'cheese-guide';
  panel.innerHTML = `
    <h3>任務流程</h3>
    <ol class="cheese-route"></ol>
    <p class="cheese-note"><strong>交件只取得二轉資格。</strong>仍須符合原職業、專技、聲望及升階費用條件，才能向職業導師申請升階。</p>
    <h3>熟成與交件時間</h3>
    <div class="cheese-timers">
      <div><span>起司</span><strong>20 分鐘</strong></div>
      <div><span>美酒</span><strong>10 分鐘</strong></div>
    </div>
    <p>兩樣物品從各自買到時開始計時，可以同時熟成。買完起司就能直接去買酒，不用等滿 10 分鐘。</p>
    <p class="cheese-example">例如 10:00 買起司、10:10 買美酒，兩樣都在 10:20 熟成，這時就能交件。</p>
    <div class="cheese-calc">
      <div class="cheese-head"><h4>交件時間試算</h4><button type="button">還原範例</button></div>
      <div class="cheese-inputs">
        <label>買起司的時間<input type="time" step="1" value="10:00:00" required></label>
        <label>買美酒的時間<input type="time" step="1" value="10:10:00" required></label>
      </div>
      <p class="cheese-caption">若買酒時刻早於買起司的時刻，視為隔日買酒。</p>
      <output aria-live="polite"></output>
    </div>
    <h3>交件獎勵</h3>
    <p>兩樣都熟成後才可交件。謝禮依<strong>購買起司後經過的時間</strong>決定。</p>
    <table aria-label="買起司後的交件獎勵與試算時段">
      <thead><tr><th scope="col">買起司後經過</th><th scope="col">交件獎勵</th><th scope="col">可交件時段（試算）</th></tr></thead>
      <tbody>
        <tr><th scope="row">20 分 00 秒～25 分 59 秒</th><td>晉級資格＋特別謝禮</td><td></td></tr>
        <tr><th scope="row">26 分 00 秒～30 分 59 秒</th><td>晉級資格＋普通謝禮</td><td></td></tr>
        <tr><th scope="row">31 分鐘以上</th><td>晉級資格，無額外謝禮</td><td></td></tr>
      </tbody>
    </table>
    <p class="cheese-note"><strong>超過時間也不用重跑。</strong>即使錯過兩種謝禮，仍可交件取得晉級資格。</p>
    <h3>攜帶與交件注意事項</h3>
    <ul class="cheese-rules">
      <li>登出後物品保留，熟成持續計時。</li>
      <li>提早抵達不會扣除任務物品，NPC 會顯示剩餘熟成時間。</li>
      <li>攜帶任務物品時不能使用傳送石。</li>
      <li>任務物品不可交易、擺攤或寵郵。<strong>丟在地上會消失。</strong></li>
    </ul>`;
  const list = panel.querySelector('ol');
  for (const step of steps) {
    const li = document.createElement('li');
    for (const part of step.split(/((?:葛達|努波|德特老爺爺)?（\d+,\d+）|100 G)/u)) {
      if (!part.includes('（') && part !== '100 G') {
        li.append(part);
        continue;
      }
      const keep = document.createElement('span');
      keep.textContent = part;
      li.append(keep);
    }
    list.append(li);
  }
  const [cheese, wine] = panel.querySelectorAll('input');
  const result = panel.querySelector('output');
  const rows = Array.from(panel.querySelectorAll('tbody tr'));
  const clock = seconds => {
    const prefix = ['', '隔日 ', '後天 '][Math.floor(seconds / 86400)];
    const values = [Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
    return prefix + values.map(n => String(n).padStart(2, '0')).join(':');
  };
  function update() {
    if (!cheese.validity.valid || !wine.validity.valid) {
      result.textContent = '請填妥兩個購買時間。';
      for (const row of rows) row.cells[2].textContent = '—';
      return;
    }
    const {ready, ranges} = cheeseDelivery(cheese.valueAsNumber / 1000, wine.valueAsNumber / 1000);
    const tier = ranges.findIndex(([a,b]) => b === null || a <= b);
    const time = document.createElement('span');
    time.textContent = '最快 ' + clock(ready) + ' 交件';
    const gift = document.createElement('span');
    gift.textContent = rows[tier].cells[1].textContent;
    result.replaceChildren(time, ' ', gift);
    ranges.forEach(([start, end], index) => {
      rows[index].cells[2].textContent = end === null ? clock(start) + ' 起'
        : start > end ? '此時段尚未熟成' : start === end ? clock(start) : clock(start) + '～' + clock(end);
    });
  }
  panel.addEventListener('input', update);
  panel.querySelector('button').addEventListener('click', () => {
    cheese.value = cheese.defaultValue;
    wine.value = wine.defaultValue;
    update();
  });
  update();
  return panel;
}
