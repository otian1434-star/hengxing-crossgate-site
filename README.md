# 恆星魔力網站

此資料夾是恆星魔力的獨立網站專案。**請編輯最外層的 `index.html`、`guide.html`、`atlas.html`、`jobs.html`、對應的 CSS、`jobs-data.js`、`jobs-guides.js`、`jobs-ranks.js`、`wiki-data.js`、`wiki.js`、`site-config.js`、`script.js` 和 `assets/`。** 它們都是一般檔案，可用 VS Code 等編輯器開啟。直接雙擊 `index.html` 也能在瀏覽器查看主要版面；若要檢查完整網站行為，建議使用編輯器的本機伺服器功能。

修改完成後，在此資料夾執行 `npm run build`，便會將檔案同步到 `dist/`。`dist/` 是網站部署用的副本，平時不必直接修改。最初提供的圖片保存在 `圖片素材/`，網站使用的圖片在 `assets/`。

本機檔案不依賴登入哪個 ChatGPT 帳號；切換帳號後，仍可在同一個資料夾繼續編輯。

`guide.html` 是新朋友與回鍋玩家的新手導覽。`site-config.js` 集中管理 LINE 官方帳號、LINE 社群、Discord，以及 Windows、macOS、Android、iOS 的下載網址。網址留空時按鈕會顯示「即將開放」；填入網址後顯示「點我下載」。頁尾的私服123 GIF 副本保存在本站的 `assets/`，與其他專案分開。

`atlas.html` 是遊戲百科，提供站內搜尋、經典配方、材料採集地點、武器、防具、掉落、1～80 級練功方向與常見問題。條目在 `wiki-data.js`，畫面邏輯在 `wiki.js`。原版資料和玩家心得只作經典版參考；恆星魔力實際數值、開放地圖與掉落條件仍須在遊戲內核對。

`jobs.html` 是全職業介紹，提供六類篩選、關鍵字搜尋，以及 43 個職業的站內就職、升階流程。`jobs-data.js` 管職業清單與簡介；`jobs-guides.js` 管各職業就職步驟；`jobs-ranks.js` 管共通晉階任務與職業提醒。修改這三個檔即可更新攻略。職業清單依大宇官網的新手啟程頁整理，恆星魔力實際開放範圍與條件請依遊戲設定調整。

目前尚未取得正式下載、註冊、社群網址與遊戲營運設定。下載區已做好四平台入口，填入 `site-config.js` 對應網址即可啟用。

## 圖片來源

`assets/` 中的原版小道具 GIF 取自[蔚藍幻境製作資料](https://cg.skyey.tw/made/03/17.htm)，對應料理、藥水、劍、斧、槍、弓、杖、投具、小刀、頭盔及材料頁；僅用於辨認遊戲道具。百科新增的封印卡、水晶、戒指小圖分別取自[御劍軒封印卡](https://atlantis.cgsword.com/item/!封印卡（特殊系）)、[完美水晶](https://atlantis.cgsword.com/item/!完美水晶)與[死者的戒指](https://atlantis.cgsword.com/item/!死者的戒指)道具頁；戒指僅作「待鑑定物品」的外觀示例。`圖片素材/網路參考/` 保存了[魔力百科角色圖](https://molibaike.cn/index/role.html)、[巴哈姆特角色一覽](https://forum.gamer.com.tw/C.php?bsn=71753&snA=436)、[新浪網原版哥布林圖鑑](https://games.sina.com.cn/zhqu/cross/cwtj/cwtj10_7.shtml)及水藍鼠參考圖。`adventurer-sword.png`、`monster-goblin.png`、`pet-water-mouse.png` 是依上述造型參考另外繪製的透明背景網站素材。

## 設計參考

- [魔力寶貝台灣官網](https://cg.softstar.com.tw/)：清楚提供下載、帳號與公告入口。
- [魔力寶貝：新世界](https://crossgate.movergames.com/index.html)：主視覺、特色介紹、公告和新手攻略。
- [魔力寶貝・起源](https://www.cgorig.com/?lang=zh-Hant)：版本說明、下載、消息與攻略的導覽結構。
- [大宇《魔力寶貝》新手啟程](https://cg.softstar.com.tw/Guide/introduce.aspx)：新手導覽中法蘭城、職業、回合戰鬥、名片與採集生產等經典玩法的參考。
- [大宇《魔力寶貝》角色技能](https://cg.softstar.com.tw/Information/skill.aspx)：武器、防具、料理、製藥、採集與修理的技能分類。
- [大宇《魔力寶貝》職業任務](https://cg.softstar.com.tw/Guide/jobs.htm)：各職業就職任務的原版參考。
- [御劍軒職業總覽](https://cgsword.com/jobs)：職業就職 NPC、路線與階級條件的交叉參考。
- [蔚藍幻境晉階任務](https://cg.skyey.tw/errand/maae02.htm)：生產系任務的流程參考；其他晉階任務可由該站任務頁查找。

本站保留既有的恆星魔力主視覺；百科文字在本站重新撰寫，圖片來源如上。正式公開前請確認所有遊戲美術素材的使用權與最終版本設定。
