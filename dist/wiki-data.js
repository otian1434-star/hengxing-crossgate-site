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
  weapons: [
    {name:'劍',icon:'item-weapon-sword.gif',skill:'鑄劍',hands:'單手示例',example:'闊劍（R1）',materials:'銅條 ×4、鐵條 ×3、印度輕木 ×20',effect:'攻擊 +18～36',guide:'先確認劍士等職業的裝備上限與技能，再比較攻擊與耐久。單手劍可再檢查盾牌配置。',source:'sword'},
    {name:'斧',icon:'item-weapon-axe.gif',skill:'造斧',hands:'單手示例',example:'手斧（R1）',materials:'銅條 ×4、印度輕木 ×20',effect:'攻擊 +15～29；防禦 -2、敏捷 -5～-6、必殺 +18',guide:'斧類常用攻擊與必殺換取部分防禦、速度；組隊前看清單件道具的增減值。',source:'axe'},
    {name:'槍',icon:'item-weapon-spear.gif',skill:'造槍',hands:'單手示例',example:'短矛（R1）',materials:'銅條 ×4、印度輕木 ×20',effect:'攻擊 +10～20；反擊 +6、命中 +3',guide:'槍的原版示例兼顧命中與反擊。選用前核對職業可裝等級與手持欄位。',source:'spear'},
    {name:'弓',icon:'item-weapon-bow.gif',skill:'造弓',hands:'雙手示例',example:'威力短弓（R1）',materials:'銅條 ×2、印度輕木 ×20、樅 ×20、麻布 ×3、木棉布 ×2',effect:'攻擊 +17～33',guide:'弓是遠距武器；此例佔雙手，準備裝備時先看是否仍能配盾。',source:'bow'},
    {name:'杖',icon:'item-weapon-staff.gif',skill:'造杖',hands:'單手示例',example:'權杖（R1）',materials:'銅條 ×6、鐵條 ×2、印度輕木 ×20',effect:'攻擊 +5～10；精神 +5、魔攻 +11～12',guide:'施法職業除了攻擊力，更要核對精神、魔攻與可裝備等級。',source:'staff'},
    {name:'小刀',icon:'item-weapon-knife.gif',skill:'造小刀',hands:'雙手示例',example:'銳刃小刀（R1）',materials:'銅條 ×4、鐵條 ×4、樅 ×20',effect:'攻擊 +14～27；必殺 +3',guide:'小刀走投擲武器路線；此例為雙手，和劍的持法、技能配合須分開看。',source:'knife'},
    {name:'回力鏢',icon:'item-weapon-boomerang.gif',skill:'造投擲武器',hands:'雙手示例',example:'青銅回力鏢（R1）',materials:'銅條 ×7、印度輕木 ×20、樅 ×20',effect:'攻擊 +18～35',guide:'回力鏢是另一種投具。先核對角色職業與技能，再挑選適合的等級。',source:'boomerang'}
  ],
  equipment: [
    {name:'頭盔',icon:'item-equip-helmet.gif',slot:'頭部',skill:'造頭盔',example:'銅製頭盔（R1）',materials:'銅條 ×3、麻布 ×3',effect:'防禦 +9～17；抗魔 +3～5',guide:'偏向重裝頭部路線；與帽子相比要注意職業裝備限制。',source:'helmet'},
    {name:'帽子',icon:'item-equip-hat.gif',slot:'頭部',skill:'造帽子',example:'麻布帽（R1）',materials:'鹿皮 ×20、麻布 ×2',effect:'防禦 +4～7；命中 +5',guide:'這個輕裝示例同時提供命中；別只按防禦數字選頭部裝備。',source:'hat'},
    {name:'鎧甲',icon:'item-equip-armor.gif',slot:'身體',skill:'造鎧甲',example:'軟皮甲（R1）',materials:'銅條 ×3、印度輕木 ×20、鹿皮 ×20',effect:'防禦 +11～21；閃躲 -10、抗魔 +6～8',guide:'鎧甲防禦較高，但此例會降低閃躲；先確認角色能否穿重裝。',source:'armor'},
    {name:'衣服',icon:'item-equip-clothes.gif',slot:'身體',skill:'製衣服',example:'旅人之服（R1）',materials:'鹿皮 ×20、麻布 ×4、印度輕木 ×10',effect:'防禦 +7～14；閃躲 +5',guide:'想兼顧基礎防禦與閃躲時，可先比較衣服和鎧甲的差異。',source:'clothes'},
    {name:'長袍',icon:'item-equip-robe.gif',slot:'身體',skill:'造長袍',example:'羽毛袍（R1）',materials:'鹿皮 ×20、麻布 ×4、印度輕木 ×10',effect:'防禦 +4～8；魔力 +40～50',guide:'長袍的這個示例增加魔力，適合先看施法與補給需求。',source:'robe'},
    {name:'靴子',icon:'item-equip-boots.gif',slot:'足部',skill:'造靴子',example:'軟皮靴（R1）',materials:'鹿皮 ×20、麻布 ×4',effect:'防禦 +5～10；抗魔 +3～5',guide:'重視防禦時可看靴子；仍要與鞋子的敏捷取向比較。',source:'boots'},
    {name:'鞋子',icon:'item-equip-shoes.gif',slot:'足部',skill:'造鞋子',example:'運動鞋（R1）',materials:'鹿皮 ×20、麻布 ×4',effect:'防禦 +2～3；敏捷 +3～4',guide:'此例以敏捷換取較低防禦；依隊伍位置和先後手需求選擇。',source:'shoes'},
    {name:'盾牌',icon:'item-equip-shield.gif',slot:'手持',skill:'造盾',example:'小圓盾（R1）',materials:'銅條 ×4、麻布 ×1',effect:'防禦 +6～11；閃躲 -5、抗魔 +10～12',guide:'確認目前武器是否佔雙手，再看盾的防禦、抗魔與閃躲變化。',source:'shield'}
  ],
  accessories: [
    {name:'鹿皮手套',icon:'item-accessory-gloves.gif',grade:'飾品 R1',materials:'鹿皮 ×20、麻 ×20、麻布 ×1',effect:'防傷害一次；耐久 3/3',guide:'低階飾品示例，使用前要看耐久與一次性效果。',source:'accessories'},
    {name:'薰香包',icon:'item-accessory-sachet.gif',grade:'飾品 R2',materials:'蘋果薄荷 ×10、檸檬草 ×10、麻布 ×1、木棉布 ×1',effect:'精神 -3～+5、魅力 +5',guide:'香草與布料製成的飾品；效果有浮動，製作後再檢查成品。',source:'accessories'},
    {name:'雪之結晶',icon:'item-accessory-snow.gif',grade:'飾品 R3',materials:'永久冰石 ×10、鹽 ×20、鐵條 ×1',effect:'精神 -3～+8',guide:'飾品也會用到採集與金屬材料；特殊材料先確認來源。',source:'accessories'},
    {name:'銀折扇',icon:'item-accessory-fan.gif',grade:'飾品 R3',materials:'蝴蝶花 ×10、銀條 ×5、茱萸木 ×20',effect:'閃躲 -1～+6、反擊 -5～+10',guide:'此例的閃躲與反擊都有正負浮動，拿到成品後逐項看數值。',source:'accessories'},
    {name:'黑魔法之戒',icon:'item-accessory-ring.gif',grade:'飾品 R6',materials:'魔力手環 ×1、純銀條 ×1、金條 ×3、蠶絲 ×2',effect:'魔力 +110～200；耐久 100/100',guide:'進階飾品可能要以前一件飾品再製；先核對材料、稱號與等級。',source:'accessories'}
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
    production:{title:'蔚藍幻境｜生產教學',url:'https://cg.skyey.tw/made/03/21.htm'},
    accessories:{title:'蔚藍幻境｜飾品配方',url:'https://cg.skyey.tw/made/03/19.htm'},
    food:{title:'蔚藍幻境｜料理配方',url:'https://cg.skyey.tw/made/03/17.htm'},
    potion:{title:'蔚藍幻境｜藥水配方',url:'https://cg.skyey.tw/made/03/18.htm'},
    sword:{title:'蔚藍幻境｜劍配方',url:'https://cg.skyey.tw/made/03/01.htm'},
    axe:{title:'蔚藍幻境｜斧配方',url:'https://cg.skyey.tw/made/03/02.htm'},
    spear:{title:'蔚藍幻境｜槍配方',url:'https://cg.skyey.tw/made/03/03.htm'},
    bow:{title:'蔚藍幻境｜弓配方',url:'https://cg.skyey.tw/made/03/04.htm'},
    staff:{title:'蔚藍幻境｜杖配方',url:'https://cg.skyey.tw/made/03/05.htm'},
    boomerang:{title:'蔚藍幻境｜投具配方',url:'https://cg.skyey.tw/made/03/06.htm'},
    knife:{title:'蔚藍幻境｜小刀配方',url:'https://cg.skyey.tw/made/03/07.htm'},
    helmet:{title:'蔚藍幻境｜頭盔配方',url:'https://cg.skyey.tw/made/03/09.htm'},
    hat:{title:'蔚藍幻境｜帽子配方',url:'https://cg.skyey.tw/made/03/10.htm'},
    armor:{title:'蔚藍幻境｜鎧甲配方',url:'https://cg.skyey.tw/made/03/11.htm'},
    clothes:{title:'蔚藍幻境｜衣服配方',url:'https://cg.skyey.tw/made/03/12.htm'},
    robe:{title:'蔚藍幻境｜長袍配方',url:'https://cg.skyey.tw/made/03/13.htm'},
    boots:{title:'蔚藍幻境｜靴子配方',url:'https://cg.skyey.tw/made/03/14.htm'},
    shoes:{title:'蔚藍幻境｜鞋子配方',url:'https://cg.skyey.tw/made/03/15.htm'},
    shield:{title:'蔚藍幻境｜盾牌配方',url:'https://cg.skyey.tw/made/03/16.htm'},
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
