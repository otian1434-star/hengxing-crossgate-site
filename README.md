# 恆星魔力網站

獨立 GitHub 專案：<https://github.com/otian1434-star/hengxing-crossgate-site>
網站網址：<https://otian1434-star.github.io/hengxing-crossgate-site/>

GitHub Pages 從 `main` 分支的根目錄發布。根目錄的 HTML、CSS、JavaScript 和 `assets/` 是網站來源；`npm run build` 會另外同步一份到 `dist/`，供本機預覽或其他靜態託管使用。

此資料夾是恆星魔力的獨立網站專案。**請編輯最外層的 `index.html`、`guide.html`、`atlas.html`、`jobs.html`、`database.html`、對應的 CSS 與 JavaScript、`data/`、`site-config.js` 和 `assets/`。** 它們都是一般檔案，可用 VS Code 等編輯器開啟。直接雙擊 `index.html` 或 `database.html` 也能在瀏覽器查看；資料庫不需要網路 API 或登入帳號。

修改完成後，在此資料夾執行 `npm run build`，便會將檔案同步到 `dist/`。`dist/` 是網站部署用的副本，平時不必直接修改。最初提供的圖片保存在 `圖片素材/`，網站使用的圖片在 `assets/`。

本機檔案不依賴登入哪個 ChatGPT 帳號；切換帳號後，仍可在同一個資料夾繼續編輯。

`guide.html` 是新朋友與回鍋玩家的新手導覽。`site-config.js` 集中管理 LINE 官方帳號、LINE 社群、Discord 與各平台下載網址。正式版由 1.00.00 起算。公開版號請更新 `site-config.js` 的 `HENGXING_VERSION`，平台內部建置號不作公告版號。首頁 `#download` 提供四平台下載與 TestFlight 公開邀請，`#install` 提供安裝步驟與 SHA-256。更換檔案時，請核對首頁檔名、容量及校驗碼，並確認 Android APK、iOS 教學及 TestFlight 三張 QR Code 解碼後與各自的網址一致。頁尾的私服123 GIF 副本保存在本站的 `assets/`，與其他專案分開。

`atlas.html` 是遊戲百科，提供站內搜尋、製作步驟與經典配方、材料採集地點、七種武器、八種裝備、獨立飾品介紹、掉落、1～80 級練功方向與常見問題。條目在 `wiki-data.js`，畫面邏輯在 `wiki.js`。原版資料和玩家心得只作經典版參考；恆星魔力實際數值、開放地圖與掉落條件仍須在遊戲內核對。

`database.html` 是玩家用的「法蘭資料室」。可用關鍵字、主分類與細分類搜尋目前整理的 **2,327 筆**資料，預設列出 2,185 筆（經典資料加上本服補錄）：464 筆製作配方、232 種材料、171 筆採集資訊、130 項人物技能、874 筆寵物、332 項任務索引、65 張地圖，以及 45 種職業（含台版後期加入的爆彈師與紡織工）、6 筆掉落線索和 8 段練功建議。材料清單合併配方、四種採集、加工品及布料販售資訊，其中 183 種有取得線索、49 種待核實。點擊條目會在本站顯示材料數量、能力、採集點、技能學習地點、寵物屬性及出沒地點、任務條件與獎賞或地圖圖片。任務詳情可連到 `quests.html` 任務手冊；就職任務可連到職業流程頁。

`quests.html` 是獨立的任務手冊，整理 332 筆經典任務，支援名稱、地點、道具、獎賞搜尋與地區、玩法篩選。`data/quest-guides.json` 記錄來源路線摘要；`data/quests.json` 的 `serverEvidence` 標出本服 r3 核對範圍：185 筆有部分互動物件或任務追蹤證據、4 筆有結案證據、1 筆為本服更新的「起司與美酒」、142 筆仍待對照。預設共列出 190 筆，勾選後才會另列 142 筆經典任務。這些不代表整條流程已完成驗證。`npm run build` 會生成 `quests-data.js` 並同步至 `dist/`。

`data/classic.json`、`data/gathering.json`、`data/cloth-shops.json`、`data/materials.json`、`data/pets.json`、`data/quests.json`、`data/maps.json` 是結構化資料。`scripts/import-classic-*.mjs` 可從列明的來源重新整理經典資料；`npm run build` 會重建材料索引、合成 `database-data.js`，再同步到 `dist/`。資料庫道具、寵物及地圖圖片都在本站 `assets/database/`，不依賴遠端圖片載入。**經典資料集不是恆星服資料庫的匯出；實際開放、數值、捕捉與掉落仍須以遊戲內資料校正。**

本服欄位依 2026-12-04 的 `accept-1732k-r3` 差異報告修訂。已核對 71 件裝備的 99 個基礎值、68 種材料的 92 個採集座標、兩張配方、兩種武器持法、部分職業導師與寵物卡片／騎乘造型設定。`scripts/apply-r3-*.mjs` 可在重新匯入原始經典資料後，搭配該報告重套本服覆寫；其中裝備值有舊值斷言，避免錯套。機房是否已套用 r3 仍待管理者確認。

圖片檢查已納入 `npm run build`；也可單獨執行 `npm run check:images`。檢查會核對圖檔格式及資料引用，避免來源站的宣傳橫幅再次被當成 `.gif` 道具或地圖圖片存入。若舊資料已有此類橫幅，可執行 `node scripts/repair-database-images.mjs` 重新取得原圖後再建置。
技能、任務與職業卡片沒有逐筆的原版圖像時，使用本站既有道具圖作分類示意；個別寵物原版造型未能核實時，顯示明確的通用圖示與提示。這些示意圖不代表該任務或技能的遊戲內物品。

`jobs.html` 是全職業介紹，提供六類篩選、關鍵字搜尋，以及 45 個職業的站內就職、升階流程。`jobs-data.js` 管職業清單與簡介；`jobs-guides.js` 管各職業就職步驟；`jobs-ranks.js` 管共通晉階任務與職業提醒。修改這三個檔即可更新攻略。職業清單依大宇官網的新手啟程頁整理，恆星魔力實際開放範圍與條件請依遊戲設定調整。

刪檔封測時間為 2026/12/18（五）20:00 至 12/24（四）18:00，封測資料不保留至正式開服。正式開服時間為 2026/12/25（五）20:00。以上均為台灣時間，如有調整以最新公告為準。LINE 官方客服 ID 為 `@753qwowj`，加入好友與玩家討論社群網址已填入 `site-config.js`。Windows 和 Mac 提供完整包，Android 提供正式 APK。Mac 既有玩家可到 `#mac-update-guide` 下載更新包。Mac 多開啟動器仍為選用工具。iPhone 和 iPad 透過 TestFlight 測試，教學位於 `#ios-install`。

Mac 多開啟動器是獨立選用工具。請保留 `site-config.js` 的 `macos` 完整包網址，使用 `macLauncher` 管理多開下載。`#mac-launcher` 連到下載按鈕，`#mac-launcher-guide` 會展開步驟與工具專屬的 SHA-256。

## 圖片來源

`assets/` 中的原版小道具 GIF 取自[蔚藍幻境製作資料](https://cg.skyey.tw/made/03/17.htm)、[御劍軒道具庫](https://atlantis.cgsword.com/item.php)與[樹精長老任務道具圖](https://cg.skyey.tw/errand/maae01.htm)，檔案已存於本站，不依賴外部圖片網址。原版圖片只用來辨認遊戲道具；「未鑑定物品」等分類卡採同類道具作外觀示例。`圖片素材/網路參考/` 保存了[魔力百科角色圖](https://molibaike.cn/index/role.html)、[巴哈姆特角色一覽](https://forum.gamer.com.tw/C.php?bsn=71753&snA=436)、[新浪網原版哥布林圖鑑](https://games.sina.com.cn/zhqu/cross/cwtj/cwtj10_7.shtml)及水藍鼠參考圖。`adventurer-sword.png`、`monster-goblin.png`、`pet-water-mouse.png` 是依上述造型參考另外繪製的透明背景網站素材。首頁、職業頁與百科顯示的 76 張小圖各用不同檔案，並已檢查圖檔內容沒有重複。

資料室另外保存了[蔚藍幻境製作與採集頁](https://cg.skyey.tw/made/03/index.htm)所列道具小圖、[御劍軒寵物圖鑑](https://atlantis.cgsword.com/petbook.php)使用的寵物原版動態圖第一格，以及[蔚藍幻境地圖頁](https://cg.skyey.tw/map/index.htm)的地圖。寵物若在原版圖鑑共用同一個造型，資料室會共用該來源圖；不同寵物造型對應不同圖片檔。

## 設計參考

- [魔力寶貝台灣官網](https://cg.softstar.com.tw/)：清楚提供下載、帳號與公告入口。
- [魔力寶貝：新世界](https://crossgate.movergames.com/index.html)：主視覺、特色介紹、公告和新手攻略。
- [魔力寶貝・起源](https://www.cgorig.com/?lang=zh-Hant)：版本說明、下載、消息與攻略的導覽結構。
- [大宇《魔力寶貝》新手啟程](https://cg.softstar.com.tw/Guide/introduce.aspx)：新手導覽中法蘭城、職業、回合戰鬥、名片與採集生產等經典玩法的參考。
- [大宇《魔力寶貝》角色技能](https://cg.softstar.com.tw/Information/skill.aspx)：武器、防具、料理、製藥、採集與修理的技能分類。
- [大宇《魔力寶貝》職業任務](https://cg.softstar.com.tw/Guide/jobs.htm)：各職業就職任務的原版參考。
- [御劍軒職業總覽](https://cgsword.com/jobs)：職業就職 NPC、路線與階級條件的交叉參考。
- [蔚藍幻境晉階任務](https://cg.skyey.tw/errand/maae02.htm)：生產系任務的流程參考；其他晉階任務可由該站任務頁查找。
- [蔚藍幻境生產教學](https://cg.skyey.tw/made/03/21.htm)：製作視窗的實際操作順序。
- [蔚藍幻境武器、防具、飾品資料](https://cg.skyey.tw/made/03/index.htm)：七種武器、八種裝備與飾品的原版實例、材料與能力；各條目的直接來源也列在遊戲百科頁尾。

本站保留既有的恆星魔力主視覺；百科文字在本站重新撰寫，圖片來源如上。正式公開前請確認所有遊戲美術素材的使用權與最終版本設定。

## 本服內容維護

練功地點由 wiki-data.js 同時供百科與資料室讀取。新增前請核對本服地圖、傳送點、遇敵組合及怪物等級。地圖存在不代表每個角色都具備通行資格。2026-12-25 核對範圍為 Lv.1～80。
資料室建置時會讀取 `skills.html` 的人物技能，套用本服名稱、費用、格數、基礎耗魔和原版學習方式。每項技能的 `locations` 保留地點、座標和導師，`route` 可補充任務、條件或路線。本服新增的「飛刃亂舞」由技能圖鑑直接收錄到資料室，可用「狂刃風暴」搜尋。圖鑑和資料室共用技能卡的 `learningGuide` 及 `skill-route.js`、`skill-route.css`。分享 `skills.html?skill=飛刃亂舞#learn` 可直接展開學習路線。兩頁均可搜尋提示，資料室也可搜尋舊名。

`npm run build` 會先檢查來源，並在同步 `dist/` 前後核對技能圖鑑、資料室與任務手冊。單獨檢查可執行 `npm run check:skills`。若混入已移除的學習地點或進入證、人物技能少於 130 項、提示少於 70 項，或資料室與圖鑑的學習方式不一致，檢查會失敗。請修正原始資料後重新建置。

任務預設顯示範圍由 `script.js` 的 `serverQuestStatus` 管理，任務手冊與資料室共用。

生產系二轉「起司與美酒」沿用 `quests.html#quest-109`。修改任務資料時一併更新 `jobs-ranks.js` 的四個步驟。三頁共用 `cheese-wine.js` 的熟成與交件試算。建置會執行 `scripts/check-cheese.mjs` 檢查路線一致性、跨日和謝禮分界。
