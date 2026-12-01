// 經典《魔力寶貝》資料整理。恆星魔力實際設定請依遊戲內公告校正。
// 每筆的 source 對應本檔底部來源清單；網站不需連線即可閱讀內容。
window.HENGXING_WIKI = {
  recipes: [
    {name:'麵包',type:'料理 R1',materials:'小麥粉 ×16、牛奶 ×10、鹽 ×5',result:'原版約回復 100 MP',note:'先由獵人採集三種食材，再交給廚師製作。',source:'food'},
    {name:'法國麵包',type:'料理 R2',materials:'小麥粉 ×20、牛奶 ×20、鹽 ×20',result:'原版約回復 200 MP',note:'比麵包需要更多原料；可把材料先分組再開工。',source:'food'},
    {name:'生命力回復藥（100）',type:'製藥 R1',materials:'蘋果薄荷 ×10、檸檬草 ×1',result:'原版約回復 100 HP',note:'草藥由樵夫以伐木技能採集，再由藥劑師調製。',source:'potion'},
    {name:'生命力回復藥（150）',type:'製藥 R2',materials:'蘋果薄荷 ×10、檸檬草 ×10',result:'原版約回復 150 HP',note:'同樣兩種草藥，所需檸檬草數量增加。',source:'potion'},
    {name:'長劍',type:'鑄劍 R1',materials:'銅條 ×4、印度輕木 ×20',result:'原版單手劍，攻擊約 +12～24',note:'先挖銅礦並壓成銅條，再與木材交給鑄劍工匠。',source:'sword'},
    {name:'硬皮頭盔',type:'製頭盔 R1',materials:'鹿皮 ×20、麻布 ×2',result:'原版頭部防具，防禦約 +6～11',note:'鹿皮由狩獵取得；麻先剪取，再到織布工坊加工。',source:'helmet'}
  ],
  materials: [
    {name:'銅',method:'挖掘 R1／體驗',where:'國營第 24 號坑道地下 1 樓入口附近',use:'先壓成銅條，供基礎武器與防具製作。',source:'ore'},
    {name:'鐵',method:'挖掘 R2',where:'國營第 24 號坑道地下 4 樓東北側；地下 2 樓可混採',use:'進階金屬裝備原料。',source:'ore'},
    {name:'銀',method:'挖掘 R3',where:'國營第 24 號坑道地下 4 樓西北側',use:'進階武器與防具原料。',source:'ore'},
    {name:'孟宗竹',method:'伐木體驗',where:'法蘭城東門外芙蕾雅一帶（約 490,196）',use:'原版製造職就職試煉材料。',source:'wood'},
    {name:'印度輕木',method:'伐木 R1',where:'芙蕾雅法蘭城周邊',use:'初階武器柄與木製材料。',source:'wood'},
    {name:'蘋果薄荷',method:'伐木 R1',where:'芙蕾雅北邊花園（500,85）',use:'初階生命力回復藥材料。',source:'wood'},
    {name:'檸檬草',method:'伐木 R2',where:'芙蕾雅北邊花園（515,100）',use:'初階生命力回復藥材料。',source:'wood'},
    {name:'鹿皮',method:'狩獵 R1',where:'伊爾村西側芙蕾雅（約 596,247）',use:'硬皮頭盔與其他初階裝備材料。',source:'hunt'},
    {name:'蕃茄',method:'狩獵 R1',where:'芙蕾雅各地',use:'可做蕃茄醬，也可依原版交換流程取得小麥粉。',source:'hunt'},
    {name:'小麥粉',method:'狩獵 R1',where:'伊爾村東北海岸（約 724,235）',use:'麵包與法國麵包材料。',source:'hunt'},
    {name:'牛奶',method:'狩獵 R2',where:'伊爾村外道路（約 684,337）',use:'麵包、法國麵包等料理材料。',source:'hunt'},
    {name:'鹽',method:'狩獵 R3',where:'伊爾村外海岸（約 693,341）',use:'多種料理的調味材料。',source:'hunt'},
    {name:'麻布',method:'剪取 R1＋加工',where:'東門外剪取麻（約 563,161），回法蘭城織布工坊（116,119）加工',use:'初階防具材料。',source:'cloth'}
  ],
  drops: [
    {name:'魔石',target:'一般野外戰鬥',where:'法蘭城東、西門外等初階練功區',use:'打怪後有機會取得，可帶回城內販售，兼顧練功與起步收入。',source:'newbie'},
    {name:'綠頭盔',target:'哥布林',where:'法蘭城外芙蕾雅',use:'原版士兵就職需交 10 頂綠頭盔，或改交 1 頂紅頭盔。',source:'officialJobs'},
    {name:'紅頭盔',target:'紅帽哥布林',where:'法蘭城外芙蕾雅',use:'原版士兵就職的另一種任務道具。',source:'officialJobs'},
    {name:'怪物圖鑑卡',target:'對應野怪',where:'按目標怪物的出沒地點尋找',use:'打怪有機會取得，鑑定後可配合相應封印卡進行寵物封印。',source:'petbook'},
    {name:'艾裡克的大劍／樹苗',target:'樹精長老任務',where:'維諾亞村北側洞窟後的歎息森林',use:'擊敗樹精長老後依隊伍結果領取；樹苗可鑑定成生命之花，作為晉階流程的一環。',source:'tree'},
    {name:'神聖油',target:'陸行鯊',where:'法蘭城廢墟、蓋雷布倫森林等原版區域',use:'原版家族設立任務所需的材料之一。',source:'family'}
  ],
  leveling: [
    {range:'Lv 1～10',place:'法蘭城東、西門外',plan:'先在城門附近熟悉回合戰鬥，背包留空間收魔石；東門外第一座橋附近是舊版常見練功點。',tip:'回城補給方便，先把技能和隊伍操作練順。',source:'level30'},
    {range:'Lv 10～20',place:'靈堂／哈巴魯東邊洞窟',plan:'兩處都是原版常見的下一站；靈堂有進入時間與等級條件，哈洞可通往亞留特村。',tip:'怪物數量增加，組隊比單打穩定。',source:'level30'},
    {range:'Lv 20～30',place:'牛鬼洞窟／里歐波多洞窟（里洞）',plan:'開始比較經驗、魔石和回補距離；里洞可能有路口通行費。',tip:'帶好補給並留出戰利品格數，隊伍先商量撤退時機。',source:'level30'},
    {range:'Lv 30～40',place:'神木外／雪山',plan:'玩家路線常由神木周邊接到雪山；先看自身裝備與怪物傷害再轉點。',tip:'清怪速度比地點名氣重要，打不穩就先回較低區間。',source:'player80'},
    {range:'Lv 40～50',place:'炎之洞窟',plan:'經典玩家攻略常把炎洞列為此區間；確認能否到達與隊伍的續航，再深入樓層。',tip:'準備足夠料理、藥水與耐久，避免走到深處才需要回城。',source:'player80'},
    {range:'Lv 50～60',place:'魚人洞窟／冰樹區',plan:'玩家分享常用魚洞或冰樹過渡；按隊伍火力與回補成本選一處。',tip:'先用短時間試打，記錄每次補給能打幾場。',source:'player80'},
    {range:'Lv 60～70',place:'水之洞窟',plan:'經典玩家路線會轉向水洞；先完成所需通行與前置，並核對恆星是否開放。',tip:'怪物與法術壓力提高，確認隊友補血、裝備及逃跑策略。',source:'player80'},
    {range:'Lv 70～80',place:'雪拉威森塔／伊姆爾森林',plan:'高等玩家可評估雪塔與任務區域；進入條件和練功效率依版本不同。',tip:'先查開放與前置，再以隊伍穩定度決定是否長駐。',source:'player80'}
  ],
  sources: {
    officialSkill:{title:'大宇《魔力寶貝》角色技能',url:'https://cg.softstar.com.tw/Information/skill.aspx'},
    officialJobs:{title:'大宇《魔力寶貝》職業任務',url:'https://cg.softstar.com.tw/Guide/jobs.htm'},
    food:{title:'蔚藍幻境｜料理配方',url:'https://cg.skyey.tw/made/03/17.htm'},
    potion:{title:'蔚藍幻境｜藥水配方',url:'https://cg.skyey.tw/made/03/18.htm'},
    sword:{title:'蔚藍幻境｜劍配方',url:'https://cg.skyey.tw/made/03/01.htm'},
    helmet:{title:'蔚藍幻境｜頭盔配方',url:'https://cg.skyey.tw/made/03/09.htm'},
    ore:{title:'御劍軒｜挖掘資料',url:'https://cgsword.com/Digores.htm'},
    wood:{title:'御劍軒｜伐木資料',url:'https://cgsword.com/Lumbering.htm'},
    hunt:{title:'御劍軒｜狩獵資料',url:'https://cgsword.com/Collection.htm'},
    cloth:{title:'蔚藍幻境｜剪取資料',url:'https://cg.skyey.tw/made/01/04.htm'},
    newbie:{title:'御劍軒｜新手指南',url:'https://atlantis.cgsword.com/guide2/guide_05.htm'},
    petbook:{title:'蔚藍幻境｜寵物圖鑑入門',url:'https://cg.skyey.tw/pet/petbook.html'},
    tree:{title:'御劍軒｜樹精長老任務',url:'https://cgsword.com/Mission39.htm'},
    family:{title:'蔚藍幻境｜家族設立任務',url:'https://cg.skyey.tw/errand/mebb03.htm'},
    level30:{title:'御劍軒｜30 級以下練功地點',url:'https://atlantis.cgsword.com/guide2/guide_06.htm'},
    player80:{title:'巴哈姆特玩家｜1～80 級練功心得',url:'https://forum.gamer.com.tw/C.php?bsn=70151&snA=2162'}
  }
};
