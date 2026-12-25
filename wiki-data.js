// 練功地點依本服固定地圖、傳送點、遇敵組及怪物資料整理。
// 配方、裝備與掉落保留經典參考資料。
window.HENGXING_WIKI = {
  recipes: [
    {name:'麵包',type:'料理 R1',materials:'小麥粉 ×16、牛奶 ×10、鹽 ×5',result:'原版約回復 100 MP',note:'全民採集可用狩獵取得食材，在製作頁選料理。',source:'food'},
    {name:'法國麵包',type:'料理 R2',materials:'小麥粉 ×20、牛奶 ×20、鹽 ×20',result:'原版約回復 200 MP',note:'比麵包需要更多原料；可把材料先分組再開工。',source:'food'},
    {name:'生命力回復藥（100）',type:'製藥 R1',materials:'蘋果薄荷 ×10、檸檬草 ×1',result:'原版約回復 100 HP',note:'全民採集可用伐木取得藥草，在製作頁選製藥。',source:'potion'},
    {name:'生命力回復藥（150）',type:'製藥 R2',materials:'蘋果薄荷 ×10、檸檬草 ×10',result:'原版約回復 150 HP',note:'同樣兩種草藥，所需檸檬草數量增加。',source:'potion'},
    {name:'長劍',type:'鑄劍 R1',materials:'銅條 ×4、印度輕木 ×20',result:'原版單手劍，攻擊約 +12～24',note:'先將銅礦壓成銅條，再到製作頁選鑄劍。',source:'sword'},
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
    {name:'銀折扇',icon:'item-accessory-fan.gif',grade:'飾品 R3',materials:'蝴蝶花 ×10、銀條 ×5、茱萸木 ×20',effect:'本服 r3 基礎值：閃躲 -1～+5；反擊欄仍依經典參考',guide:'此例的閃躲與反擊都有正負浮動，拿到成品後逐項看數值。',source:'accessories'},
    {name:'黑魔法之戒',icon:'item-accessory-ring.gif',grade:'飾品 R6',materials:'魔力手環 ×1、純銀條 ×1、金條 ×3、蠶絲 ×2',effect:'魔力 +110～200；耐久 100/100',guide:'進階飾品可能要以前一件飾品再製；先核對材料、稱號與等級。',source:'accessories'}
  ],
  materials: [
    {name:'銅',method:'挖掘 R1／體驗',where:'本服採集手冊 · 國營第24坑道 地下1樓（10，30）',use:'先壓成銅條，供基礎武器與防具製作。',source:'ore'},
    {name:'鐵',method:'挖掘 R2',where:'本服採集手冊 · 哈巴魯東邊洞穴 地下2樓（56，20）',use:'進階金屬裝備原料。',source:'ore'},
    {name:'銀',method:'挖掘 R3',where:'本服採集手冊 · 哈巴魯東邊洞穴 地下2樓（38，16）',use:'進階武器與防具原料。',source:'ore'},
    {name:'孟宗竹',method:'伐木體驗',where:'法蘭城東門外芙蕾雅一帶（約 490,196）',use:'原版製造職就職試煉材料。',source:'wood'},
    {name:'印度輕木',method:'伐木 R1',where:'本服採集手冊 · 芙蕾雅（490，196）',use:'初階武器柄與木製材料。',source:'wood'},
    {name:'蘋果薄荷',method:'伐木 R1',where:'本服採集手冊 · 芙蕾雅（500，85）',use:'初階生命力回復藥材料。',source:'wood'},
    {name:'檸檬草',method:'伐木 R2',where:'本服採集手冊 · 芙蕾雅（515，100）',use:'初階生命力回復藥材料。',source:'wood'},
    {name:'鹿皮',method:'狩獵 R1',where:'本服 r3 一般狩獵：蓋雷布倫森林（110,140）；狩獵體驗另有芙蕾雅點',use:'硬皮頭盔與其他初階裝備材料。',source:'hunt'},
    {name:'蕃茄',method:'狩獵 R1',where:'本服採集手冊 · 芙蕾雅（495，191）',use:'可做蕃茄醬，也可依原版交換流程取得小麥粉。',source:'hunt'},
    {name:'小麥粉',method:'狩獵 R1',where:'本服採集手冊 · 芙蕾雅（712，248）',use:'麵包與法國麵包材料。',source:'hunt'},
    {name:'牛奶',method:'狩獵 R2',where:'本服採集手冊 · 芙蕾雅（670，317）',use:'麵包、法國麵包等料理材料。',source:'hunt'},
    {name:'鹽',method:'狩獵 R3',where:'本服採集手冊 · 芙蕾雅（695，329）',use:'多種料理的調味材料。',source:'hunt'},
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
    {"range": "Lv 1～10", "place": "芙蕾雅／哈巴魯東邊洞穴", "plan": "法蘭城外先找哥布林、迷你蝙蝠。隊伍穩定後，從芙蕾雅（672，223）進入哈巴魯東邊洞穴。", "tip": "地下 1 樓有 Lv.7～9 火蜘蛛與 Lv.8～10 史萊姆。"},
    {"range": "Lv 10～20", "place": "索奇亞海底洞窟", "plan": "從芙蕾雅（343，497）進入地下 1 樓，這一帶有 Lv.18～20 水龍蜥與蜥蜴戰士。", "tip": "剛到 10 級可留在哈巴魯東邊洞穴，接近 18 級再換區。"},
    {"range": "Lv 20～30", "place": "維諾亞海底洞窟", "plan": "入口在芙蕾雅（251，493）。洞內可遇到 Lv.26～27 水龍蜥與蜥蜴戰士。", "tip": "同樣是水龍蜥，這裡的等級比索奇亞海底洞窟高。每日調查請跟著當天的任務導航。"},
    {"range": "Lv 30～40", "place": "莎蓮娜西方洞窟", "plan": "從莎蓮娜（235，338）進洞，主要可遇到 Lv.34～36 惡魔貓與胖蝙蝠。", "tip": "已到莎蓮娜另一側的隊伍，也能從（258，180）進洞。"},
    {"range": "Lv 40～50", "place": "詛咒的迷宮", "plan": "地下 11 樓可遇到 Lv.41～43 羅剎與血腥之刃。到地下 21 樓，敵人約 Lv.44～46。", "tip": "通過前段關卡後，地下 31 樓有 Lv.47～49 寶貝炸彈與迷你石像怪。"},
    {"range": "Lv 50～60", "place": "冰之洞窟", "plan": "可從佛利波羅（96，166）進入。洞內可遇到 Lv.57～59 妖狐與黑暗鳥人。", "tip": "剛到 50 級可先留在詛咒的迷宮，能通過第五個難關的隊伍也可在地下 51 樓練到接近 57 級。"},
    {"range": "Lv 60～70", "place": "伊姆爾森林", "plan": "到庫魯克斯島（463，632）可抵達森林入口。進入森林後可遇到 Lv.68～69 赤目黑熊與顎牙。", "tip": "適合接近 70 級、已能進入森林的隊伍。剛到 60 級可先在冰之洞窟試打。"},
    {"range": "Lv 70～80", "place": "貝尼恰斯火山", "plan": "從庫魯克斯島（546，635）進入地下 1 樓。不同區域有 Lv.71～75 的煙羅與鐵剪螃蟹等敵人。", "tip": "先在入口附近試打，再決定是否深入。從島上進入地下 1 樓，不必先爬到山頂。"}
  ]
};
