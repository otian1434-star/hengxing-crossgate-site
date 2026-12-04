// One-time copy alignment for accept-1732k-r3. Exact matches prevent drift.
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=fileURLToPath(new URL('../',import.meta.url));
function edit(file,replacements){
  let text=readFileSync(path.join(root,file),'utf8');
  for(const [oldValue,newValue] of replacements){
    if (text.includes(newValue)) continue;
    assert(text.includes(oldValue),`${file}: missing ${oldValue.slice(0,60)}`);
    text=text.replace(oldValue,newValue);
  }
  writeFileSync(path.join(root,file),text);
}
edit('jobs.html',[
  ['43 種經典職業的就職步驟','45 種職業的就職步驟'],
  ['<strong id="job-total">43</strong> 種職業。','<strong id="job-total">45</strong> 種職業（43 種經典＋2 種本服追加）。'],
  ['選擇職業即可在本站閱讀就職與升階流程。','選擇職業即可在本站閱讀就職與升階流程。本服第 5 階的 17 個製造專業，本職技能上限可由 10 提升至 11；第 6、7 階的玩家流程仍待核對。']
]);
edit('guide.html',[
  ['查看 43 種經典職業','查看 45 種職業'],
  ['<div class="guide-tip"><strong>給第一次玩的你</strong>','<div class="guide-tip"><strong>本服 r3 的任務與材料入口</strong><p>PC 畫面展開側籤後按「任務」，可瀏覽主線、支線、技能、活動、職業與寵物；「每日」目前顯示尚未開放。新手可先看<a href="./quests.html#quest-18">新手試煉</a>。找採集物時，另開「材料」輸入名稱、選地點並步行；也可先查<a href="./database.html?category=%E6%8E%A1%E9%9B%86#db-search">本站採集資料</a>。</p></div><div class="guide-tip"><strong>給第一次玩的你</strong>']
]);
edit('database.html',[['43 種職業的就職與升階流程','45 種職業的就職與升階流程']]);
edit('database.html',[
  ['資料室整理的是<strong>經典版參考資料</strong>。','資料室以<strong>經典版參考資料</strong>為底，並把已核對的本服 r3 數值、採集點、卡片與任務互動證據標在對應欄位。機房是否已套用 r3 仍待管理者確認。'],
  ['目前收錄 <strong>231 種</strong>，其中 182 種有取得線索、49 種仍待核實。','目前收錄 <strong>232 種</strong>，其中部分有本服核對取得點，其餘維持經典參考或待核實。'],
  ['資料集更新日期：<span id="db-date">—</span>。恆星魔力實際開放內容及數值，以遊戲內和本站公告為準。','資料集更新日期：<span id="db-date">—</span>。標示「本服 r3」的欄位來自 accept-1732k-r3 資料對照；機房套版仍待確認。實際開放內容以遊戲內和本站公告為準。']
]);
edit('quests.html',[
  ['本手冊整理經典版任務資料，並非恆星魔力的實裝清單。','本手冊以經典任務資料為底，依本服 r3 對照標明已核互動物件、任務追蹤、結案證據或待核範圍；這些標記不代表整條流程已驗證。'],
  ['資料整理日期：2026-12-02。','本服 r3 對照日期：2026-12-04；機房是否已套用 r3 仍待確認。']
]);
edit('index.html',[
  ['桌上型電腦與手機平台分開提供入口。各平台的正式下載網址公布後，對應按鈕即可使用。','本服 r3 已有 Windows、macOS 13 以上（Intel／Apple Silicon）與 Android 6 以上的安裝版本；對外下載連結待官方公布。'],
  ['<h3>選擇遊玩平台</h3><span>四種平台</span>','<h3>選擇遊玩平台</h3><span>已核三種平台</span>'],
  ['<strong>Windows</strong><small>電腦版</small>','<strong>Windows</strong><small>完整 ZIP · 連結待公布</small>'],
  ['<strong>macOS</strong><small>Mac 電腦</small>','<strong>macOS</strong><small>13 以上 · Intel／Apple Silicon</small>'],
  ['<strong>Android</strong><small>手機／平板</small>','<strong>Android</strong><small>6 以上 · APK 連結待公布</small>'],
  ['<strong>iOS</strong><small>iPhone／iPad</small>','<strong>iOS</strong><small>此批 r3 尚無交付依據</small>'],
  ['<em class="download-status">即將開放</em></a></div><p class="download-note">','<em class="download-status">待確認</em></a></div><p class="download-note">']
]);
edit('atlas.html',[
  ['七條原版製作路線各有不同的持法與附加能力。','七條經典武器製作路線各有不同的持法與附加能力。本服另有<a href="./database.html?category=%E6%AD%A6%E5%99%A8&q=%E8%87%AD%E5%BD%88#db-search">炸彈配方</a>與<a href="./jobs.html#job-%E7%88%86%E5%BD%88%E5%B8%AB">爆彈師就職</a>。']
]);
edit('wiki-data.js',[
  ["where:'伊爾村西側芙蕾雅（約 596,247）'","where:'本服 r3 一般狩獵：蓋雷布倫森林（110,140）；狩獵體驗另有芙蕾雅點'"],
  ["where:'伊爾村東北海岸（約 724,235）'","where:'本服 r3：米內葛爾島（616,378）'"],
  ["where:'伊爾村外道路（約 684,337）'","where:'本服 r3：米內葛爾島（635,388）'"],
  ["where:'伊爾村外海岸（約 693,341）'","where:'本服 r3：芙蕾雅（715,133）'"],
  ["effect:'閃躲 -1～+6、反擊 -5～+10'","effect:'本服 r3 基礎值：閃躲 -1～+5；反擊欄仍依經典參考'"],
]);
edit('README.md',[
  ['**2,322 筆**經典資料','**2,326 筆**資料（經典資料加上本服補錄）'],
  ['463 筆製作配方、231 種材料','464 筆製作配方、232 種材料'],
  ['原有的 43 種職業','45 種職業（43 種經典＋2 種本服追加）'],
  ['以及 43 個職業的站內就職、升階流程','以及 45 個職業的站內就職、升階流程']
]);
// An interrupted first run can leave repeated copy where a replacement includes
// its original text. Collapse only these two exact fragments.
for (const [file, fragment] of [
  ['jobs.html','本服第 5 階的 17 個製造專業，本職技能上限可由 10 提升至 11；第 6、7 階的玩家流程仍待核對。'],
  ['guide.html','<div class="guide-tip"><strong>本服 r3 的任務與材料入口</strong><p>PC 畫面展開側籤後按「任務」，可瀏覽主線、支線、技能、活動、職業與寵物；「每日」目前顯示尚未開放。新手可先看<a href="./quests.html#quest-18">新手試煉</a>。找採集物時，另開「材料」輸入名稱、選地點並步行；也可先查<a href="./database.html?category=%E6%8E%A1%E9%9B%86#db-search">本站採集資料</a>。</p></div>']
]){
  const target=path.join(root,file);
  let content=readFileSync(target,'utf8');
  while(content.includes(fragment+fragment)) content=content.replace(fragment+fragment,fragment);
  writeFileSync(target,content);
}
console.log('r3 page copy updated');
