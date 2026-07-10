// ========================================
// 天纪研习 - 核心数据（微信小程序版）
// 迁移自 Web 版 data.js
// ========================================

// ========== 64象数据 ==========
const ALL_GUA = [
// ===== 上经 1-30 =====
// 1. 乾为天
{id:1,name:'乾为天',shortName:'乾',yao:[1,1,1,1,1,1],upper:'qian',lower:'qian',
guaCi:'元亨，利贞。',
tuanZhuan:'《彖》曰：大哉乾元，万物资始，乃统天。云行雨施，品物流形。大明终始，六位时成，时乘六龙以御天。乾道变化，各正性命，保合大和，乃利贞。首出庶物，万国咸宁。',
xiangZhuan:'天行健，君子以自强不息。',
coreMeaning:'乾为天，刚健中正，元亨利贞。观者得此象，宜自强不息，积善修德。认清所处时位：潜龙勿用（韬光养晦）、见龙在田（初露锋芒）、终日乾乾（朝夕警惕）、或跃在渊（进退待时）、飞龙在天（大展宏图）、亢龙有悔（盛极则衰）。用九刚柔并济，满则溢，知进退存亡。',
fortuneLevel:'大吉',
actionAdvice:'此时宜积极进取，把握机遇，但需戒亢龙有悔，知进退存亡。',
yaoCi:[
{pos:'初九',text:'潜龙勿用。',meaning:'事物初始，韬光养晦，不可轻动，积蓄力量以待时。下位之人、新入职场者宜此。'},
{pos:'九二',text:'见龙在田，利见大人。',meaning:'德已著，初露锋芒，得贵人相助。基层主管、将位之人宜此。'},
{pos:'九三',text:'君子终日乾乾，夕惕若，厉，无咎。',meaning:'朝夕警惕，勤勉不懈，虽危无咎。高阶臣子、近君之侧宜此。'},
{pos:'九四',text:'或跃在渊，无咎。',meaning:'进退待时，可进可退，审时度势。近臣、宰相之位宜此。'},
{pos:'九五',text:'飞龙在天，利见大人。',meaning:'大展宏图，广纳贤才，事业鼎盛。君位、领导者宜此，大吉之爻。'},
{pos:'上九',text:'亢龙有悔。',meaning:'盛极必衰，知进退存亡，过刚则折。极位、退休之人宜戒此。'}
],
imageInterp:[
{icon:'👨‍💼',text:'官人在梯上：平步青云象，事业升迁大吉',cat:'career'},
{icon:'🦌',text:'鹿在云中：禄位至，求财财禄自天来',cat:'wealth'},
{icon:'💎',text:'石上玉有光明：人才出，玉在石中含光待识',cat:'all'},
{icon:'👷',text:'工匠琢玉：重立门户、磨砺成才，白手亦可兴家',cat:'career'},
{icon:'🪜',text:'官人登高梯：仕途升迁吉，但亢龙有悔需知进退',cat:'career'},
{icon:'🌙',text:'明月当空：大明终始，出行光明顺利',cat:'travel'},
{icon:'👫',text:'二龙戏珠：男刚女健，婚姻大吉',cat:'marriage'},
{icon:'📦',text:'玉在匣中：失物未失，在金石宝物旁可寻',cat:'lost'}
],
historyStories:[{title:'汉高祖芒砀山卜得',text:'汉高祖刘邦与吕后走在芒砀山时卜得乾象，余人难压，知其终有天下。'}]},

// 2. 坤为地
{id:2,name:'坤为地',shortName:'坤',yao:[0,0,0,0,0,0],upper:'kun',lower:'kun',
guaCi:'元亨，利牝马之贞。君子有攸往，先迷后得主，利西南得朋，东北丧朋。安贞，吉。',
tuanZhuan:'《彖》曰：至哉坤元，万物资生，乃顺承天。坤厚载物，德合无疆。含弘光大，品物咸亨。牝马地类，行地无疆，柔顺利贞。君子攸行，先迷失道，后顺得常。西南得朋，乃与类行；东北丧朋，乃终有庆。安贞之吉，应地无疆。',
xiangZhuan:'地势坤，君子以厚德载物。',
coreMeaning:'坤为地，厚德载物，直方大三德：直来直往、原则不变、容载万物。臣道含晦不居功，妻道柔顺承夫。积善之家必有余庆，积不善之家必有余殃。坤道贵在厚德载物、含弘光大。',
fortuneLevel:'吉',
actionAdvice:'宜厚德载物，柔顺承天，含晦不居功，积善之家必有余庆。',
yaoCi:[
{pos:'初六',text:'履霜，坚冰至。',meaning:'见微知著，防微杜渐，事物发展有渐。'},
{pos:'六二',text:'直，方，大，不习无不利。',meaning:'正直端方，德性弘大，无所不利。'},
{pos:'六三',text:'含章可贞。或从王事，无成有终。',meaning:'含晦不露，不居其功，终有成就。'},
{pos:'六四',text:'括囊；无咎，无誉。',meaning:'谨言慎行，收敛藏锋，可免灾祸。'},
{pos:'六五',text:'黄裳，元吉。',meaning:'中正之德，柔而得中，大吉。'},
{pos:'上六',text:'龙战于野，其血玄黄。',meaning:'阴极盛则与阳争，两败俱伤，戒之。'}
],
imageInterp:[
{icon:'👩',text:'妇人端坐：母仪妻道柔顺承天，婚姻和合',cat:'marriage'},
{icon:'🐂',text:'牛行地上：厚德载物任劳任怨，财运稳实',cat:'wealth'},
{icon:'📦',text:'箱中宝物：财禄丰盈储藏丰厚，守业则吉',cat:'wealth'},
{icon:'🏠',text:'屋舍俨然：安居守业不动为吉，家宅平安',cat:'all'},
{icon:'👶',text:'十一口人在屋下：吉字之象，百事吉',cat:'all'},
{icon:'🚗',text:'小儿在车：出行平安，子息安顺',cat:'travel'},
{icon:'💊',text:'药在桌上：疾病需静养，坤体宜缓不宜急',cat:'health'},
{icon:'📦',text:'物在箱柜中：失物在家中箱柜内，可寻',cat:'lost'}
],
historyStories:[]},

// 3. 水雷屯
{id:3,name:'水雷屯',shortName:'屯',yao:[1,0,0,0,1,0],upper:'kan',lower:'zhen',
guaCi:'元亨，利贞，勿用有攸往，利建侯。',
tuanZhuan:'《彖》曰：屯，刚柔始交而难生。动乎险中，大亨贞。雷雨之动满盈，天造草昧，宜建侯而不宁。',
xiangZhuan:'云雷，屯；君子以经纶。',
coreMeaning:'屯者物之始生，万事开头难。慎始为本，戒之于初，宜建立基础，不宜远行妄动。新官上任、事业初创者遇此象，需艰难经营，经纶天下。',
fortuneLevel:'平',
actionAdvice:'万事开头难，宜建侯固本，不宜远行妄动，经纶以待时。',
yaoCi:[
{pos:'初九',text:'磐桓；利居贞，利建侯。',meaning:'徘徊难进，居正守道，建立基础为吉。'},
{pos:'六二',text:'屯如邅如，乘马班如。匪寇婚媾，女子贞不字，十年乃字。',meaning:'进退两难，非害乃亲，待时终得和合。'},
{pos:'六三',text:'即鹿无虞，惟入于林中，君子几不如舍，往吝。',meaning:'无向导则勿逐，舍之则吉，往则吝。'},
{pos:'六四',text:'乘马班如，求婚媾，往吉，无不利。',meaning:'求贤相助，往则吉利。'},
{pos:'九五',text:'屯其膏，小贞吉，大贞凶。',meaning:'恩泽未施，小事吉大事凶，需广施德惠。'},
{pos:'上六',text:'乘马班如，泣血涟如。',meaning:'穷困之极，不知变通，凶险。'}
],
imageInterp:[
{icon:'🏔️',text:'乱山叠嶂：险阻在前，万事开头难',cat:'all'},
{icon:'🛏️',text:'人卧车上：困顿不安，出行有阻',cat:'travel',bad:true},
{icon:'🐕',text:'犬伤人：小人暗害、口舌破财，防意外',cat:'all',bad:true},
{icon:'🚩',text:'人望旌旗：待时而后动，初建基业利建侯',cat:'career'},
{icon:'🏹',text:'张弓搭箭：蓄势待发，屯难中宜守不宜进',cat:'all'},
{icon:'🔪',text:'刀在地上：病患刀兵之险，慎出入',cat:'health',bad:true},
{icon:'🔍',text:'失物难寻：屯难之时物难寻，待时方见',cat:'lost',bad:true},
{icon:'📚',text:'文书一卷：初建基业，求谋需经纶筹划',cat:'career'}
],
historyStories:[]},

// 4. 山水蒙
{id:4,name:'山水蒙',shortName:'蒙',yao:[0,1,0,0,0,1],upper:'gen',lower:'kan',
guaCi:'亨。匪我求童蒙，童蒙求我。初筮告，再三渎，渎则不告。利贞。',
tuanZhuan:'《彖》曰：蒙，山下有险，险而止，蒙。蒙亨，以亨行时中也。匪我求童蒙，童蒙求我，志应也。初筮告，以刚中也。再三渎，渎则不告，渎蒙也。蒙以养正，圣功也。',
xiangZhuan:'山下出泉，蒙；君子以果行育德。',
coreMeaning:'蒙为蒙昧，发蒙养正之道。初筮告，再三渎，渎则不告——诚心求问方告，反复戏观则不答。教育学习启蒙之事遇此象，需诚心求教，果行育德。',
fortuneLevel:'平',
actionAdvice:'蒙昧之时宜诚心求教，果行育德，发蒙养正，不可反复渎问。',
yaoCi:[
{pos:'初六',text:'发蒙，利用刑人，用说桎梏，以往吝。',meaning:'启蒙需正法，过严则吝。'},
{pos:'九二',text:'包蒙吉；纳妇吉；子克家。',meaning:'包容蒙昧者，吉，能治家。'},
{pos:'六三',text:'勿用取女；见金夫，不有躬，无攸利。',meaning:'见异思迁，无所利。'},
{pos:'六四',text:'困蒙，吝。',meaning:'困于蒙昧，难以启发，吝。'},
{pos:'六五',text:'童蒙，吉。',meaning:'童蒙虚心求教，吉。'},
{pos:'上九',text:'击蒙；不利为寇，利御寇。',meaning:'猛击以启蒙，宜守不宜攻。'}
],
imageInterp:[
{icon:'👶',text:'童子：童蒙之象，需启蒙发智，虚心求教',cat:'all'},
{icon:'📖',text:'书卷在手：教育学习，发蒙养正求师',cat:'career'},
{icon:'🦌',text:'鹿在山上：禄在山中，财禄需发蒙方得',cat:'wealth'},
{icon:'🐒',text:'山中猴：蒙昧未定，心性不定防小人',cat:'all',bad:true},
{icon:'🪨',text:'泉从山下出：蒙泉初涌，出行有阻需问路',cat:'travel'},
{icon:'🙏',text:'人执杖求教：诚心问师则吉，再三渎则不告',cat:'all'},
{icon:'💡',text:'灯在暗处：暗中生明，疾病需明医指点',cat:'health'},
{icon:'👶',text:'失物被小童所藏：问孩童可知去向',cat:'lost'}
],
historyStories:[{title:'王莽篡汉时卜得',text:'卜得蒙象，乃知汉家必有中兴之主（光武帝刘秀）。'}]},

// 5. 水天需
{id:5,name:'水天需',shortName:'需',yao:[1,1,1,0,1,0],upper:'kan',lower:'qian',
guaCi:'有孚，光亨，贞吉。利涉大川。',
tuanZhuan:'《彖》曰：需，须也，险在前也。刚健而不陷，其义不困穷矣。需有孚，光亨，贞吉。位乎天位，以正中也。利涉大川，往有功也。',
xiangZhuan:'云上于天，需；君子以饮食宴乐。',
coreMeaning:'需者待也，需待时机而后进。知待之道，刚健而不陷险。此时不宜冒进，宜饮食宴乐，养精蓄锐，等待时机成熟再行动。',
fortuneLevel:'吉',
actionAdvice:'需待时机，不宜冒进，宜饮食宴乐养精蓄锐，待时而后动。',
yaoCi:[
{pos:'初九',text:'需于郊。利用恒，无咎。',meaning:'远待时机，守恒不动则无咎。'},
{pos:'九二',text:'需于沙。小有言，终吉。',meaning:'接近危险，小有言语是非，终吉。'},
{pos:'九三',text:'需于泥，致寇至。',meaning:'过于逼近危险，招致寇害，慎之。'},
{pos:'六四',text:'需于血，出自穴。',meaning:'陷于险中，顺以听则可出。'},
{pos:'九五',text:'需于酒食，贞吉。',meaning:'安待时机，饮食宴乐，居正吉。'},
{pos:'上六',text:'入于穴，有不速之客三人来，敬之终吉。',meaning:'不速之客至，敬之则终吉。'}
],
imageInterp:[
{icon:'☁️',text:'云上于天：待时而后降，凡事需等待时机',cat:'all'},
{icon:'🍷',text:'酒食在案：宴乐等待养精蓄锐，饮食无碍',cat:'all'},
{icon:'🌙',text:'月下独酌：静待佳期，婚姻待时方成',cat:'marriage'},
{icon:'⛵',text:'舟在岸边：待渡之象，出行待时无咎',cat:'travel'},
{icon:'💰',text:'金在水中：财禄待时，不可强求',cat:'wealth'},
{icon:'🗡️',text:'匣中宝剑：韬光养晦，事业待时而后动',cat:'career'},
{icon:'🩺',text:'病者卧床：疾病需将养，待时方愈',cat:'health'},
{icon:'💧',text:'失物在水旁：待时可寻，近水处',cat:'lost'}
],
historyStories:[]},

// 6. 天水讼
{id:6,name:'天水讼',shortName:'讼',yao:[0,1,0,1,1,1],upper:'qian',lower:'kan',
guaCi:'有孚，窒惕，中吉，终凶。利见大人，不利涉大川。',
tuanZhuan:'《彖》曰：讼，上刚下险，险而健，讼。讼有孚，窒惕，中吉，刚来而得中也。终凶，讼不可成也。利见大人，尚中正也。不利涉大川，入于渊也。',
xiangZhuan:'天与水违行，讼；君子以作事谋始。',
coreMeaning:'讼非善事，不得已而为之。中实则吉，终极其事则凶。遇此象宜和解，不宜争讼到底，利见大人调解，不利冒险涉川。作事谋始，防患未然。',
fortuneLevel:'凶',
actionAdvice:'争讼终凶，宜和解退让，作事谋始防患未然，利见大人调解。',
yaoCi:[
{pos:'初六',text:'不永所事，小有言，终吉。',meaning:'不持久争讼，小有理屈，终吉。'},
{pos:'九二',text:'不克讼，归而逋，其邑人三百户，无眚。',meaning:'讼不胜，逃归则无灾。'},
{pos:'六三',text:'食旧德，贞厉，终吉，或从王事，无成。',meaning:'守旧德，从王事，不居功，终吉。'},
{pos:'九四',text:'不克讼，复即命渝，安贞吉。',meaning:'讼不胜则反归于正，安贞则吉。'},
{pos:'九五',text:'讼，元吉。',meaning:'中正听讼，明断曲直，大吉。'},
{pos:'上九',text:'或锡之鞶带，终朝三褫之。',meaning:'虽胜受赏，终被夺，争讼到底之凶。'}
],
imageInterp:[
{icon:'⚖️',text:'二官人争讼：官司口舌之象，争讼终凶',cat:'all',bad:true},
{icon:'📜',text:'文契破损：合约破裂，合作不利',cat:'career',bad:true},
{icon:'🗣️',text:'二人对骂：是非口舌，防小人谗言',cat:'all',bad:true},
{icon:'🐅',text:'虎在路旁：出行有险，不利涉大川',cat:'travel',bad:true},
{icon:'💔',text:'镜破钗分：婚姻不和，夫妻反目',cat:'marriage',bad:true},
{icon:'💸',text:'财帛分散：争讼破财，不利求财',cat:'wealth',bad:true},
{icon:'🩹',text:'人持杖伤：疾病口舌伤身，宜和解',cat:'health',bad:true},
{icon:'📜',text:'失物因争散失：讼则失物难寻',cat:'lost',bad:true}
],
historyStories:[]},

// 7. 地水师
{id:7,name:'地水师',shortName:'师',yao:[0,1,0,0,0,0],upper:'kun',lower:'kan',
guaCi:'贞，丈人，吉无咎。',
tuanZhuan:'《彖》曰：师，众也，贞正也，能以众正，可以王矣。刚中而应，行险而顺，以此毒天下，而民从之，吉又何咎矣？',
xiangZhuan:'地中有水，师；君子以容民畜众。',
coreMeaning:'师为兵众，兴师动众之象。用兵需丈人（老成持重之人）率领则吉，否则凶。师出有名，以正合众，容民畜众。',
fortuneLevel:'平',
actionAdvice:'兴师动众需老成持重之人率领，师出有名，容民畜众，小人勿用。',
yaoCi:[
{pos:'初六',text:'师出以律，否臧凶。',meaning:'出师需纪律，纪律败坏则凶。'},
{pos:'九二',text:'在师中吉，无咎，王三锡命。',meaning:'在军中得位承宠，吉，受王命。'},
{pos:'六三',text:'师或舆尸，凶。',meaning:'师众载尸而归，大败之象，凶。'},
{pos:'六四',text:'师左次，无咎。',meaning:'退守无咎，量力而行。'},
{pos:'六五',text:'田有禽，利执言，无咎。长子帅师，弟子舆尸，贞凶。',meaning:'任人需当，长子帅师则吉，弟子则凶。'},
{pos:'上六',text:'大君有命，开国承家，小人勿用。',meaning:'功成封赏，小人不可用。'}
],
imageInterp:[
{icon:'⚔️',text:'将军持剑：兵事军旅，领军出征任将',cat:'career'},
{icon:'🚩',text:'旌旗猎猎：师出有名，号令严明则吉',cat:'career'},
{icon:'🐎',text:'战马兵车：兴师动众，出行需伴',cat:'travel'},
{icon:'🥁',text:'战鼓擂动：先声夺人，事业需主动',cat:'career'},
{icon:'💰',text:'粮车随军：财禄随众出，散财聚人',cat:'wealth'},
{icon:'⚠️',text:'舆尸而归：用小人则凶，择将需慎',cat:'all',bad:true},
{icon:'💑',text:'军中无妻：婚姻暂分离，师出后归',cat:'marriage'},
{icon:'⚔️',text:'失物在众人军旅间：问武人军中人可知',cat:'lost'}
],
historyStories:[]},

// 8. 水地比
{id:8,name:'水地比',shortName:'比',yao:[0,0,0,0,1,0],upper:'kan',lower:'kun',
guaCi:'吉。原筮元永贞，无咎。不宁方来，后夫凶。',
tuanZhuan:'《彖》曰：比，吉也。比，辅也，下顺从也。原筮，元永贞，无咎，以刚中也。不宁方来，上下应也。后夫凶，其道穷也。',
xiangZhuan:'地上有水，比；先王以建万国，亲诸侯。',
coreMeaning:'比者亲辅也，水在地上，相亲相辅。择善而从，亲比有德之人则吉。不宁方来，后至者凶——及早亲辅，迟则不利。',
fortuneLevel:'吉',
actionAdvice:'相亲相辅则吉，宜择善而从亲比有德，及早亲辅迟则不利。',
yaoCi:[
{pos:'初六',text:'有孚，比之，无咎。有孚盈缶，终来有它吉。',meaning:'以诚相亲，无咎，终有吉。'},
{pos:'六二',text:'比之自内，贞吉。',meaning:'从内亲比，居正吉。'},
{pos:'六三',text:'比之匪人。',meaning:'所亲非人，伤之。'},
{pos:'六四',text:'外比之，贞吉。',meaning:'外比贤德，居正吉。'},
{pos:'九五',text:'显比，王用三驱，失前禽。邑人不诫，吉。',meaning:'光明正大亲比，吉。'},
{pos:'上六',text:'比之无首，凶。',meaning:'亲辅无主，后至者凶。'}
],
imageInterp:[
{icon:'🤝',text:'二人相辅：亲比辅佐和合，择善而从',cat:'all'},
{icon:'☀️',text:'日月同宫：光明相照，君臣相得婚姻吉',cat:'marriage'},
{icon:'🐟',text:'鱼在水中：得水之欢，财运顺遂',cat:'wealth'},
{icon:'📜',text:'官人捧印：亲比有德，事业得助升迁',cat:'career'},
{icon:'🚗',text:'车在坦途：出行有伴顺行，利见大人',cat:'travel'},
{icon:'⏰',text:'后至者缓：亲辅宜早，迟则不利',cat:'all',bad:true},
{icon:'🔍',text:'比之匪人：所亲非人反受其害，择友慎',cat:'all',bad:true},
{icon:'🐟',text:'失物在水边亲近处：比邻可得',cat:'lost'}
],
historyStories:[]}
];

(function completeAllGua() {
  // 八象基础
  const trigrams = {
    qian:{name:'乾',symbol:'☰',yao:[1,1,1]},dui:{name:'兑',symbol:'☱',yao:[1,1,0]},
    li:{name:'离',symbol:'☲',yao:[1,0,1]},zhen:{name:'雷',symbol:'☳',yao:[1,0,0]},
    xun:{name:'巽',symbol:'☴',yao:[0,1,1]},kan:{name:'坎',symbol:'☵',yao:[0,1,0]},
    gen:{name:'艮',symbol:'☶',yao:[0,0,1]},kun:{name:'坤',symbol:'☷',yao:[0,0,0]}
  };
  const triOrder = ['qian','dui','li','zhen','xun','kan','gen','kun'];

  // 标准象名映射（上象+下象 -> 象全名）
  const dualNames = {
    'qianqian':'乾为天','qiankun':'天地否','qiankan':'天水讼','qianzhen':'天雷无妄',
    'qianxun':'天风姤','qianli':'天火同人','qiangen':'天山遁','qiandui':'天泽履',
    'duiqian':'泽天夬','duikun':'泽地萃','duikan':'泽水困','duizhen':'泽雷随',
    'duixun':'泽风大过','duili':'泽火革','duigen':'泽山咸','duidui':'兑为泽',
    'liqian':'火天大有','likun':'火地晋','likan':'火水未济','lizhen':'火雷噬嗑',
    'lixun':'火风鼎','lili':'离为火','ligen':'火山旅','lidui':'火泽睽',
    'zhenqian':'雷天大壮','zhenkun':'雷地豫','zhenkan':'雷水解','zhenzhen':'震为雷',
    'zhenxun':'雷风恒','zhenli':'雷火丰','zhengen':'雷山小过','zhendui':'雷泽归妹',
    'xunqian':'风天小畜','xunkun':'风地观','xunkan':'风水涣','xunzhen':'风雷益',
    'xunxun':'巽为风','xunli':'风火家人','xungen':'风山渐','xundui':'风泽中孚',
    'kanqian':'水天需','kankun':'水地比','kankan':'坎为水','kanzhen':'水雷屯',
    'kanxun':'水风井','kanli':'水火既济','kangen':'水山蹇','kandui':'水泽节',
    'genqian':'山天大畜','genkun':'山地剥','genkan':'山水蒙','genzhen':'山雷颐',
    'genxun':'山风蛊','genli':'山火贲','gengen':'艮为山','gendui':'山泽损',
    'kunqian':'地天泰','kunkun':'坤为地','kunkan':'地水师','kunzhen':'地雷复',
    'kunxun':'地风升','kunli':'地火明夷','kungen':'地山谦','kundui':'地泽临'
  };

  // 象名简称
  const shortNameMap = {
    '乾为天':'乾','坤为地':'坤','水雷屯':'屯','山水蒙':'蒙','水天需':'需','天水讼':'讼','地水师':'师','水地比':'比',
    '风天小畜':'小畜','天泽履':'履','地天泰':'泰','天地否':'否','天火同人':'同人','火天大有':'大有','地山谦':'谦','雷地豫':'豫',
    '泽雷随':'随','山风蛊':'蛊','地泽临':'临','风地观':'观','火雷噬嗑':'噬嗑','山火贲':'贲','山地剥':'剥','地雷复':'复',
    '天雷无妄':'无妄','山天大畜':'大畜','山雷颐':'颐','泽风大过':'大过','坎为水':'坎','离为火':'离','泽山咸':'咸','雷风恒':'恒',
    '天山遁':'遁','雷天大壮':'大壮','火地晋':'晋','地火明夷':'明夷','风火家人':'家人','火泽睽':'睽','水山蹇':'蹇','雷水解':'解',
    '山泽损':'损','风雷益':'益','泽天夬':'夬','天风姤':'姤','泽地萃':'萃','地风升':'升','泽水困':'困','水风井':'井',
    '泽火革':'革','火风鼎':'鼎','震为雷':'震','艮为山':'艮','风山渐':'渐','雷泽归妹':'归妹','雷火丰':'丰','火山旅':'旅',
    '巽为风':'巽','兑为泽':'兑','风水涣':'涣','水泽节':'节','风泽中孚':'中孚','雷山小过':'小过','水火既济':'既济','火水未济':'未济'
  };

  // 9-64象完整数据（象辞、象传、义理、图像直断）
  // 图像直断参考：倪海厦《天纪》、《断易天机》、《火珠林》象象图
  const guaData9to64 = {
    'xunqian':{guaCi:'亨。密云不雨，自我西郊。',tuanZhuan:'《彖》曰：小畜，柔得位而上下应之，曰小畜。健而巽，刚中而志行，乃亨。密云不雨，尚往也。自我西郊，施未行也。',xiangZhuan:'风行天上，小畜；君子以懿文德。',coreMeaning:'小畜者小有蓄积，实力未足，密云不雨。宜涵养德行，积蓄力量，不可大事作为，小事可成。懿文德以待时。',fortuneLevel:'平',actionAdvice:'实力未足，密云不雨，宜涵养德行积蓄力量，小事可成大事待时。',
      imageInterp:[
        {icon:'☁️',text:'密云不雨：实力未足，待时而后施',cat:'all'},
        {icon:'⛵',text:'舟横岸边：待渡之象，出行待风',cat:'travel'},
        {icon:'🐑',text:'小儿牵羊：小有所获，财运微薄',cat:'wealth'},
        {icon:'💒',text:'匣中宝剑：锋芒暂敛，事业待时',cat:'career'},
        {icon:'💔',text:'夫妻反目（九三）：婚姻有口舌',cat:'marriage',bad:true},
        {icon:'🌾',text:'田中禾苗：小有蓄积，不可贪大',cat:'all'},
        {icon:'🌾',text:'失物在田中禾苗间：小物可寻',cat:'lost'}
      ]},
    'qiandui':{guaCi:'履虎尾，不咥人，亨。',tuanZhuan:'《彖》曰：履，柔履刚也。说而应乎乾，是以履虎尾，不咥人，亨。刚中正，履帝位而不疚，光明也。',xiangZhuan:'上天下泽，履；君子以辨上下，安民志。',coreMeaning:'履者践履、行礼。履虎尾而不被咬，谨慎行险则亨。循礼而行，辨明上下名分，可化险为夷。',fortuneLevel:'平',actionAdvice:'履虎尾慎行则亨，循礼而行辨明上下，谨慎行险可化险为夷。',
      imageInterp:[
        {icon:'🐅',text:'履虎尾不咥人：行险而顺，谨慎则亨',cat:'all'},
        {icon:'👩',text:'女子撑伞：防险护身，出行有惊无险',cat:'travel'},
        {icon:'🪜',text:'官人登梯：循礼渐进，事业步步高升',cat:'career'},
        {icon:'🦢',text:'鹤在云中：高行脱俗，财运有贵人助',cat:'wealth'},
        {icon:'💍',text:'钗钏在盒：婚姻循礼则吉',cat:'marriage'},
        {icon:'💊',text:'病人行泥路：疾病险中求愈，慎之',cat:'health',bad:true},
        {icon:'👣',text:'失物在路旁：履虎尾之象，途中可寻',cat:'lost'}
      ]},
    'kunqian':{guaCi:'小往大来，吉亨。',tuanZhuan:'《彖》曰：泰，小往大来，吉亨。则是天地交而万物通也，上下交而其志同也。内阳而外阴，内健而外顺，内君子而外小人。君子道长，小人道消也。',xiangZhuan:'天地交泰，后以财成天地之道，辅相天地之宜，以左右民。',coreMeaning:'泰者通泰，天地交而万物通。上下相交，阴阳和畅，万事亨通。但泰极则否，需居安思危，无平不陂无往不复。',fortuneLevel:'大吉',actionAdvice:'天地交泰，小往大来，吉亨，宜积极进取，上下沟通，居安思危。',
      imageInterp:[
        {icon:'🌅',text:'天地交泰：日月同辉，万事亨通大吉',cat:'all'},
        {icon:'👶',text:'小儿骑羊：吉祥如意，婚姻得子',cat:'marriage'},
        {icon:'⛵',text:'舟在顺风中：出行平安，涉大川吉',cat:'travel'},
        {icon:'💰',text:'盒中宝物：小往大来，财运亨通',cat:'wealth'},
        {icon:'🦌',text:'鹿在山上：禄位稳固，事业大吉',cat:'career'},
        {icon:'🏠',text:'屋舍整齐：家宅平安，百事顺遂',cat:'all'},
        {icon:'🏠',text:'失物在家中屋舍内：泰平之世物不失',cat:'lost'}
      ]},
    'qiankun':{guaCi:'否之匪人，不利君子贞，大往小来。',tuanZhuan:'《彖》曰：否之匪人，不利君子贞，大往小来。则是天地不交而万物不通也，上下不交，而天下无邦也。内阴而外阳，内柔而外刚，内小人而外君子。小人道长，君子道消也。',xiangZhuan:'天地不交，否；君子以俭德辟难，不可荣以禄。',coreMeaning:'否者闭塞不通，天地不交，万物不通。小人道长，君子道消。此时宜收敛德行，避难自保，不可追求禄位，俭德辟难。',fortuneLevel:'凶',actionAdvice:'天地不交，小人道长君子道消，宜俭德辟难，不可荣以禄。',
      imageInterp:[
        {icon:'🌑',text:'天地不交：闭塞不通，小人道长',cat:'all',bad:true},
        {icon:'🚪',text:'人闭户不出：退守避难，不宜出行',cat:'travel',bad:true},
        {icon:'🗣️',text:'口舌是非：小人谗言，事业受阻',cat:'career',bad:true},
        {icon:'🎩',text:'落帽在地：失位丢官，不利名禄',cat:'career',bad:true},
        {icon:'💔',text:'夫妻反目：婚姻不和，家宅不宁',cat:'marriage',bad:true},
        {icon:'🏚️',text:'屋漏偏逢雨：破财疾患，百事不利',cat:'health',bad:true},
        {icon:'🚪',text:'失物因闭户难寻：否塞之时物难觅',cat:'lost',bad:true}
      ]},
    'qianli':{guaCi:'同人于野，亨。利涉大川，利君子贞。',tuanZhuan:'《彖》曰：同人，柔得位得中，而应乎乾，曰同人。同人曰，同人于野，亨。利涉大川，乾行也。文明以健，中正而应，君子正也。唯君子为能通天下之志。',xiangZhuan:'天与火，同人；君子以类族辨物。',coreMeaning:'同人者与人和同，广阔原野之上与人和同，大公无私。利涉大川，团结众人，利君子守正，类族辨物。',fortuneLevel:'吉',actionAdvice:'与人和同，大公无私，利涉大川，团结众人，类族辨物。',
      imageInterp:[
        {icon:'🤝',text:'二人同行于野：与人和同，大公无私',cat:'all'},
        {icon:'🔥',text:'天与火同：光明正大，事业同人心',cat:'career'},
        {icon:'🌊',text:'涉大川：出行远行利涉大川',cat:'travel'},
        {icon:'💌',text:'雁衔书信：消息至，合作有信',cat:'all'},
        {icon:'💑',text:'男女携手：婚姻同心，和合美满',cat:'marriage'},
        {icon:'🏹',text:'人张弓射猎：求财有利，同心协力',cat:'wealth'},
        {icon:'🏹',text:'失物在野外郊原处：同人于野可寻',cat:'lost'}
      ]},
    'liqian':{guaCi:'元亨。',tuanZhuan:'《彖》曰：大有，柔得尊位，大中而上下应之，曰大有。其德刚健而文明，应乎天而时行，是以元亨。',xiangZhuan:'火在天上，大有；君子以遏恶扬善，顺天休命。',coreMeaning:'大有者所有之大，火在天上，光明普照。大有所得，元亨。宜遏恶扬善，顺天休命，柔得尊位而大中。',fortuneLevel:'大吉',actionAdvice:'大有所得元亨，宜遏恶扬善顺天休命，柔得尊位光明普照。',
      imageInterp:[
        {icon:'☀️',text:'火在天上：光明普照，大有所得大吉',cat:'all'},
        {icon:'💎',text:'金宝满仓：财运大有所获，元亨',cat:'wealth'},
        {icon:'🎁',text:'官人捧盒：赐物加官，事业大吉',cat:'career'},
        {icon:'🪞',text:'镜中明月：明照四方，婚姻圆满',cat:'marriage'},
        {icon:'🏯',text:'仓库丰盈：家宅富足，百事丰亨',cat:'all'},
        {icon:'🌤️',text:'日月同宫：出行光明，利见大人',cat:'travel'},
        {icon:'🏯',text:'失物在仓库中：大有之年物不丢',cat:'lost'}
      ]},
    'kungen':{guaCi:'亨，君子有终。',tuanZhuan:'《彖》曰：谦，亨。天道下济而光明，地道卑而上行。天道亏盈而益谦，地道变盈而流谦，鬼神害盈而福谦，人道恶盈而好谦。谦尊而光，卑而不可逾，君子之终也。',xiangZhuan:'地中有山，谦；君子以裒多益寡，称物平施。',coreMeaning:'谦者谦逊退让，地中有山，内高而外卑。谦亨，君子有终。满招损谦受益，六爻皆吉，为周易中唯一全吉之象。裒多益寡，称物平施。',fortuneLevel:'大吉',actionAdvice:'谦亨君子有终，劳谦君子万民服，最吉之象，宜保持谦逊。',
      imageInterp:[
        {icon:'⛰️',text:'地中有山：内高外卑，谦逊退让大吉',cat:'all'},
        {icon:'🌙',text:'月在半空：渐明渐盛，财运稳进',cat:'wealth'},
        {icon:'👥',text:'二人对坐论道：得人相助，事业谦和有成',cat:'career'},
        {icon:'🐑',text:'羊在山前：吉祥如意，婚姻谦和美满',cat:'marriage'},
        {icon:'🪜',text:'梯在地上：步步登高，出行顺遂',cat:'travel'},
        {icon:'🧘',text:'人在山下静坐：疾病宜静养，谦和则愈',cat:'health'},
        {icon:'⛰️',text:'失物在山下低处：谦下之物可寻',cat:'lost'}
      ]},
    'zhenkun':{guaCi:'利建侯，行师。',tuanZhuan:'《彖》曰：豫，刚应而志行，顺以动，豫。豫，顺以动，故天地如之，而况建侯行师乎！天地以顺动，故日月不过而四时不忒。圣人以顺动，则刑罚清而民服。豫之时义大矣哉！',xiangZhuan:'雷出地奋，豫。先王以作乐崇德，殷荐之上帝，以配祖考。',coreMeaning:'豫者和乐、预备。雷出地奋，万物欢欣。利建侯行师，宜顺时而动，但需预防逸乐丧志。',fortuneLevel:'吉',actionAdvice:'顺时而动和乐预备，利建侯行师，但需预防逸乐丧志。',
      imageInterp:[
        {icon:'⚡',text:'雷出地奋：万物欢欣，顺时而动吉',cat:'all'},
        {icon:'🦚',text:'凤凰来仪：吉兆降临，婚姻喜庆',cat:'marriage'},
        {icon:'🍷',text:'官人饮酒作乐：和乐豫悦，但防逸乐',cat:'all',bad:true},
        {icon:'🚩',text:'旌旗飘扬：利建侯行师，事业顺动',cat:'career'},
        {icon:'🐎',text:'白马驮金：出行得利，财运顺遂',cat:'travel'},
        {icon:'🎭',text:'台上奏乐：声名远播，名利双收',cat:'career'},
        {icon:'🎭',text:'失物在乐坊台上：豫乐之处可问',cat:'lost'}
      ]},
    'duizhen':{guaCi:'元亨利贞，无咎。',tuanZhuan:'《彖》曰：随，刚来而下柔，动而说，随。大亨贞，无咎，而天下随时。随之时义大矣哉！',xiangZhuan:'泽中有雷，随；君子以向晦入宴息。',coreMeaning:'随者随从、随时。泽中有雷，随顺而动。元亨利贞无咎，宜随顺正道，随时而动，不可随人以邪，向晦入宴息。',fortuneLevel:'吉',actionAdvice:'随顺正道随时而动，元亨利贞无咎，不可随人以邪，向晦入宴息。',
      imageInterp:[
        {icon:'🌊',text:'泽中有雷：随顺而动，元亨利贞',cat:'all'},
        {icon:'🚶',text:'人随车后：随从得宜，事业随顺正道',cat:'career'},
        {icon:'🎩',text:'月下弹冠：相庆有喜，婚姻随时而成',cat:'marriage'},
        {icon:'🐔',text:'鸡在篱边：归家有信，出行有归期',cat:'travel'},
        {icon:'🐦',text:'鹊噪枝头：喜事临门，财运随至',cat:'wealth'},
        {icon:'🌙',text:'向晦宴息：劳逸有度，疾病宜休养',cat:'health'},
        {icon:'🐔',text:'失物在鸡篱旁：随从之处可寻',cat:'lost'}
      ]},
    'genxun':{guaCi:'元亨，利涉大川。先甲三日，后甲三日。',tuanZhuan:'《彖》曰：蛊，刚上而柔下，巽而止，蛊。蛊，元亨，而天下治也。利涉大川，往有事也。先甲三日，后甲三日，终则有始，天行也。',xiangZhuan:'山下有风，蛊；君子以振民育德。',coreMeaning:'蛊者事弊、腐败。山下有风，物坏而有事。当整治积弊，元亨利涉大川。先甲三日后甲三日，终始相因，慎重变革，振民育德。',fortuneLevel:'平',actionAdvice:'积弊待整治，元亨利涉大川，终始相因慎重变革，振民育德。',
      imageInterp:[
        {icon:'🐛',text:'三虫在器：积弊腐败，蛊坏之象',cat:'all',bad:true},
        {icon:'🏚️',text:'破屋残垣：事弊待整，家宅不宁',cat:'all',bad:true},
        {icon:'🧹',text:'人持扫帚：振民育德，整治积弊',cat:'career'},
        {icon:'💌',text:'雁衔书至：消息传来，出行先甲后甲',cat:'travel'},
        {icon:'👫',text:'男女相对惑乱：婚姻有蛊惑，慎之',cat:'marriage',bad:true},
        {icon:'💊',text:'药在桌上：疾病有积，需治根本',cat:'health'},
        {icon:'🐛',text:'失物为虫蛀腐坏：蛊弊之物已坏',cat:'lost',bad:true}
      ]},
    'kundui':{guaCi:'元，亨，利，贞。至于八月有凶。',tuanZhuan:'《彖》曰：临，刚浸而长。说而顺，刚中而应。大亨以正，天之道也。至于八月有凶，消不久也。',xiangZhuan:'泽上有地，临；君子以教思无穷，容保民无疆。',coreMeaning:'临者以上临下，莅临。泽上有地，高临于下。元亨利贞，但盛极必衰，至于八月有凶，需知戒惧，教思无穷。',fortuneLevel:'吉',actionAdvice:'以上临下元亨利贞，但盛极必衰，需知戒惧，教思无穷容保民。',
      imageInterp:[
        {icon:'👀',text:'人在上临下：以上临下，莅临指导',cat:'career'},
        {icon:'👩‍👦',text:'妇人抱子：临民如子，婚姻得子吉',cat:'marriage'},
        {icon:'🌕',text:'月圆将满：盛极将衰，戒之防凶',cat:'all',bad:true},
        {icon:'🚶',text:'官人乘轿：出行有仪仗，顺行吉',cat:'travel'},
        {icon:'🐔',text:'鸡在架上：家宅安稳，财运渐长',cat:'wealth'},
        {icon:'📅',text:'八月有凶：盛极防衰，守正戒惧',cat:'all',bad:true},
        {icon:'👩‍👦',text:'失物在妇人处：临民之物问妇人',cat:'lost'}
      ]},
    'xunkun':{guaCi:'盥而不荐，有孚颙若。',tuanZhuan:'《彖》曰：大观在上，顺而巽，中正以观天下，观。盥而不荐，有孚颙若，下观而化也。观天之神道，而四时不忒。圣人以神道设教，而天下服矣。',xiangZhuan:'风行地上，观；先王以省方观民设教。',coreMeaning:'观者观察、示人。风行地上，万物毕见。盥而不荐，诚敬在心不尚外饰。观察民情，设教施化，省方观民。',fortuneLevel:'平',actionAdvice:'观察民情设教施化，盥而不荐诚敬在心，省方观民神道设教。',
      imageInterp:[
        {icon:'🔭',text:'人在楼上观望：观察审视，高瞻远瞩',cat:'all'},
        {icon:'🌤️',text:'日月在天：光明可观，出行宜观望',cat:'travel'},
        {icon:'🕊️',text:'云中雁阵：远观形势，事业需观察后动',cat:'career'},
        {icon:'🙏',text:'香案祭祀：诚敬在心，婚姻重礼',cat:'marriage'},
        {icon:'👑',text:'王者登台：设教施化，利见大人',cat:'career'},
        {icon:'🔍',text:'盥而不荐：诚敬在心，不尚虚饰',cat:'all'},
        {icon:'🕊️',text:'失物在远处：观望远去难追回',cat:'lost',bad:true}
      ]},
    'lizhen':{guaCi:'亨。利用狱。',tuanZhuan:'《彖》曰：颐中有物曰噬嗑。噬嗑而亨，刚柔分，动而明，雷电合而章。柔得中而上行，虽不当位，利用狱也。',xiangZhuan:'雷电噬嗑；先王以明罚敕法。',coreMeaning:'噬嗑者咬合，口中有物必啮而合之。雷电交作，威明并济。利于断狱执法，明罚敕法，除去障碍。',fortuneLevel:'平',actionAdvice:'口中有物必啮而合之，利于断狱执法明罚敕法，除去障碍。',
      imageInterp:[
        {icon:'⚡',text:'雷电交作：威明并济，明罚敕法',cat:'career'},
        {icon:'🦴',text:'口中有物：啮合去碍，事有阻滞需断',cat:'all'},
        {icon:'⛓️',text:'牢狱枷锁：官司刑法，不利讼者凶',cat:'all',bad:true},
        {icon:'🦯',text:'人持木棍：执法断事，出行有杖护身',cat:'travel'},
        {icon:'🐅',text:'虎头在侧：威权在手，财运需明断',cat:'wealth'},
        {icon:'💊',text:'药中骨鲠：疾病有阻，需除病根',cat:'health'},
        {icon:'🦴',text:'失物在口中/食物中：啮合之物可寻',cat:'lost'}
      ]},
    'genli':{guaCi:'亨。小利有攸往。',tuanZhuan:'《彖》曰：贲，亨，柔来而文刚，故亨。分刚上而文柔，故小利有攸往，天文也。文明以止，人文也。观乎天文，以察时变；观乎人文，以化成天下。',xiangZhuan:'山下有火，贲；君子以明庶政，无敢折狱。',coreMeaning:'贲者文饰、装饰。山下有火，光彩相映。文饰亨通，但文不胜质，小利有攸往。不可文饰过甚，折狱需实不可文。',fortuneLevel:'平',actionAdvice:'文饰亨通但文不胜质，小利有攸往，折狱需实不可文饰过甚。',
      imageInterp:[
        {icon:'🕯️',text:'灯烛辉煌：文饰光彩，小利有攸往',cat:'all'},
        {icon:'🌸',text:'镜中花：虚饰不实，婚姻不可徒有其表',cat:'marriage',bad:true},
        {icon:'🐎',text:'官人骑马：荣耀加身，事业小有成就',cat:'career'},
        {icon:'🌈',text:'彩云映山：文采可观，出行小吉',cat:'travel'},
        {icon:'💄',text:'妇人梳妆：文饰外表现象，财运小得',cat:'wealth'},
        {icon:'⚠️',text:'无敢折狱：折狱需实，不可文饰',cat:'all'},
        {icon:'💄',text:'失物在妆奁镜台旁：文饰之物可寻',cat:'lost'}
      ]},
    'genkun':{guaCi:'不利有攸往。',tuanZhuan:'《彖》曰：剥，剥也。柔变刚也。不利有攸往，小人长也。顺而止之，观象也。君子尚消息盈虚，天行也。',xiangZhuan:'山附于地，剥；上以厚下安宅。',coreMeaning:'剥者剥落、侵蚀。山附于地，高山崩剥于地。小人道长，君子道消，不利有攸往。此时宜厚下安宅，顺时而止。',fortuneLevel:'凶',actionAdvice:'小人道长君子道消，不利有攸往，宜厚下安宅顺时而止。',
      imageInterp:[
        {icon:'🛏️',text:'床剥至足：剥落之始，步步侵蚀凶',cat:'all',bad:true},
        {icon:'👩',text:'妇人倚门：孤立无援，婚姻不利',cat:'marriage',bad:true},
        {icon:'🍂',text:'果落地上：剥落已甚，财运破败',cat:'wealth',bad:true},
        {icon:'🔪',text:'刀在床边：病患刀兵，疾病凶险',cat:'health',bad:true},
        {icon:'🧱',text:'山崩于地：事业倾颓，不利有攸往',cat:'career',bad:true},
        {icon:'🏠',text:'厚下安宅：顺时而止，守宅则安',cat:'all'},
        {icon:'🍂',text:'失物已剥落损坏：剥极难寻',cat:'lost',bad:true}
      ]},
    'kunzhen':{guaCi:'亨。出入无疾，朋来无咎。反复其道，七日来复，利有攸往。',tuanZhuan:'《彖》曰：复，亨。刚反，动而以顺行，是以出入无疾，朋来无咎。反复其道，七日来复，天行也。利有攸往，刚长也。复其见天地之心乎？',xiangZhuan:'雷在地中，复；先王以至日闭关，商旅不行，后不省方。',coreMeaning:'复者回复、一阳来复。雷在地中，阳刚复返。七日来复，天道循环，阳气渐长，利有所往，复归正道。至日闭关静养。',fortuneLevel:'吉',actionAdvice:'一阳来复阳气渐长，利有所往复归正道，至日闭关静养待时。',
      imageInterp:[
        {icon:'🌱',text:'雷在地中：一阳来复，阳气渐长吉',cat:'all'},
        {icon:'🚗',text:'人在车中归：复返之象，出行归吉',cat:'travel'},
        {icon:'🚪',text:'城门重开：复通之象，事业重启',cat:'career'},
        {icon:'🚶',text:'一人独行：阳刚复返，财运复来',cat:'wealth'},
        {icon:'📚',text:'书在架上：反复其道，七日来复',cat:'all'},
        {icon:'🌙',text:'月在天边：阴极阳生，疾病渐愈',cat:'health'},
        {icon:'📚',text:'失物在书架空处：反复其道七日可寻',cat:'lost'}
      ]},
    'qianzhen':{guaCi:'元亨，利贞。其匪正有眚，不利有攸往。',tuanZhuan:'《彖》曰：无妄，刚自外来而为主于内。动而健，刚中而应，大亨以正，天之命也。其匪正有眚，不利有攸往。无妄之往，何之矣？天命不佑，行矣哉？',xiangZhuan:'天下雷行，物与无妄；先王以茂对时，育万物。',coreMeaning:'无妄者不妄为、真实无伪。天下雷行，万物皆实。元亨利贞，守正则吉；若不正有灾，不宜妄动，茂对时育万物。',fortuneLevel:'平',actionAdvice:'真实无伪不妄为，守正则吉，不正有灾不宜妄动，茂对时育万物。',
      imageInterp:[
        {icon:'⚡',text:'天下雷行：万物皆实，不妄为则吉',cat:'all'},
        {icon:'🐦',text:'飞鸟坠地：无妄之灾，出行防意外',cat:'travel',bad:true},
        {icon:'🦌',text:'人追鹿：无妄之失，不宜妄求',cat:'wealth',bad:true},
        {icon:'🌾',text:'牛在田中：农耕守正，事业守本',cat:'career'},
        {icon:'☁️',text:'云中龙：天命所归，守正则吉',cat:'all'},
        {icon:'💊',text:'勿药有喜：疾病不药而愈，勿妄治',cat:'health'},
        {icon:'🌾',text:'失物在田野间：无妄之失不寻自返',cat:'lost'}
      ]},
    'genqian':{guaCi:'利贞，不家食吉，利涉大川。',tuanZhuan:'《彖》曰：大畜，刚健笃实，辉光日新，其德刚上而尚贤。能止健，大正也。不家食吉，养贤也。利涉大川，应乎天也。',xiangZhuan:'天在山中，大畜；君子以多识前言往行，以畜其德。',coreMeaning:'大畜者大有蓄积。天在山中，所畜至大。利贞，不家食吉（养贤），利涉大川。蓄积德行才学，多识前言往行，待时大用。',fortuneLevel:'吉',actionAdvice:'大有蓄积利涉大川，不家食吉养贤，多识前言往行以畜其德。',
      imageInterp:[
        {icon:'⛰️',text:'天在山中：大有蓄积，所畜至大',cat:'all'},
        {icon:'🐷',text:'猪豕牛马：六畜兴旺，财运大畜',cat:'wealth'},
        {icon:'🐕',text:'人牵犬狩：蓄才待时，事业畜德',cat:'career'},
        {icon:'💰',text:'钱堆如山：蓄积丰厚，利涉大川',cat:'wealth'},
        {icon:'🚢',text:'舟行大川：出行远行，利涉大川吉',cat:'travel'},
        {icon:'📖',text:'多识前言往行：畜德养贤，不家食吉',cat:'career'},
        {icon:'🐕',text:'失物在犬豕处：家畜旁可寻',cat:'lost'}
      ]},
    'genzhen':{guaCi:'贞吉。观颐，自求口实。',tuanZhuan:'《彖》曰：颐，贞吉，养正则吉也。观颐，观其所养也。自求口实，观其自养也。天地养万物，圣人养贤以及万民，颐之时义大矣哉。',xiangZhuan:'山下有雷，颐；君子以慎言语，节饮食。',coreMeaning:'颐者颐养。山下有雷，上止下动，颐养之象。贞吉，观其所养，自求口食。养人养德，慎言语节饮食。',fortuneLevel:'平',actionAdvice:'颐养之道贞吉，观其所养自求口实，慎言语节饮食，养德养人。',
      imageInterp:[
        {icon:'👄',text:'人张口求食：颐养之象，自求口实',cat:'all'},
        {icon:'🍚',text:'碗中食物：颐养有道，节饮食则吉',cat:'health'},
        {icon:'🛏️',text:'病者卧床：疾病需颐养，慎言语',cat:'health'},
        {icon:'🍎',text:'果子在树：自求口食，财运自养',cat:'wealth'},
        {icon:'⛰️',text:'人在山中静养：颐养德行，事业养贤',cat:'career'},
        {icon:'🤫',text:'慎言语节饮食：养德养身之道',cat:'all'},
        {icon:'🍎',text:'失物在食物果树旁：颐养之处可寻',cat:'lost'}
      ]},
    'duixun':{guaCi:'栋桡，利有攸往，亨。',tuanZhuan:'《彖》曰：大过，大者过也。栋桡，本末弱也。刚过而中，巽而说行，利有攸往，乃亨。大过之时义大矣哉。',xiangZhuan:'泽灭木，大过；君子以独立不惧，遁世无闷。',coreMeaning:'大过者大为过越。泽灭木，水淹没木，非常之时。栋梁弯曲，事有危机，但利有攸往可亨。需独立不惧，遁世无闷，非常行动以救时弊。',fortuneLevel:'凶',actionAdvice:'栋桡之时有危机，然利有攸往乃亨，当独立不惧、遁世无闷，以非常之举救时弊。',
      imageInterp:[
        {icon:'🏚️',text:'栋梁弯曲：本末皆弱，事有危机凶',cat:'all',bad:true},
        {icon:'🚢',text:'舟在水中将覆：非常之时，出行险',cat:'travel',bad:true},
        {icon:'🌳',text:'花木折断：大过之象，婚姻有折',cat:'marriage',bad:true},
        {icon:'🏥',text:'人卧病榻：栋桡之象，疾病宜静养勿妄动',cat:'health',bad:true},
        {icon:'🦸',text:'独立不惧：非常行动救时弊，可亨',cat:'career'},
        {icon:'🏊',text:'人在水中涉险：利有攸往，冒险可成',cat:'all'},
        {icon:'📦',text:'物在损毁处：失物已破损难寻',cat:'lost',bad:true}
      ]},
    'kankan':{guaCi:'习坎，有孚，维心亨，行有尚。',tuanZhuan:'《彖》曰：习坎，重险也。水流而不盈，行险而不失其信。维心亨，乃以刚中也。行有尚，往有功也。天险，不可升也；地险，山川丘陵也。王公设险以守其国。险之时用大矣哉！',xiangZhuan:'水洊至，习坎；君子以常德行，习教事。',coreMeaning:'坎者险陷、重险。水洊至，险中有险。处险之道，心存诚信维系于心则亨。行事贵有崇尚，常德行习教事，险中求通。',fortuneLevel:'凶',actionAdvice:'重险相连，然有孚维心亨，当常德行、习教事，心存诚信以出险，不可妄动。',
      imageInterp:[
        {icon:'🌊',text:'重险相连：坎险重重，险中有险凶',cat:'all',bad:true},
        {icon:'🚶',text:'人在险中：步步维艰，出行不利',cat:'travel',bad:true},
        {icon:'🕳️',text:'人在阱中：陷困境地，事业受困',cat:'career',bad:true},
        {icon:'🐃',text:'牛鼠（坎象）：水险之象，财运有陷',cat:'wealth',bad:true},
        {icon:'🍶',text:'酒樽在险：险中用享，诚信维心则亨',cat:'all'},
        {icon:'💊',text:'病者加忧：疾病重重，需耐心调养',cat:'health',bad:true},
        {icon:'🌊',text:'失物在水中险境：坎险之物难寻',cat:'lost',bad:true}
      ]},
    'lili':{guaCi:'利贞，亨。畜牝牛，吉。',tuanZhuan:'《彖》曰：离，丽也。日月丽乎天，百谷草木丽乎土。重明以丽乎正，乃化成天下。柔丽乎中正，故亨，是以畜牝牛吉也。',xiangZhuan:'明两作离，大人以继明照于四方。',coreMeaning:'离者附丽、光明。明两作，光明相继。利贞亨，畜牝牛之顺德则吉。附丽正道，继明照四方，柔顺中正。',fortuneLevel:'吉',actionAdvice:'光明相继附丽正道，畜牝牛顺德则吉，继明照四方柔顺中正。',
      imageInterp:[
        {icon:'☀️',text:'明两作离：光明相继，日月丽天吉',cat:'all'},
        {icon:'🏮',text:'人持灯烛：继明照四方，事业光明',cat:'career'},
        {icon:'🐂',text:'牝牛柔顺：顺德附丽，财运稳顺',cat:'wealth'},
        {icon:'🕸️',text:'网罟在野：张罗有所得，出行光明',cat:'travel'},
        {icon:'💑',text:'日月同宫：婚姻附丽正道，柔顺中正',cat:'marriage'},
        {icon:'🔥',text:'火光冲天：文明之象，疾病宜明医',cat:'health'},
        {icon:'🕸️',text:'失物在网罟罗网间：离丽之物可寻',cat:'lost'}
      ]},
    'duigen':{guaCi:'亨，利贞，取女吉。',tuanZhuan:'《彖》曰：咸，感也。柔上而刚下，二气感应以相与。止而说，男下女。是以亨利贞，取女吉也。天地感而万物化生，圣人感人心而天下和平。观其所感，而天地万物之情可见矣。',xiangZhuan:'山上有泽，咸；君子以虚受人。',coreMeaning:'咸者交感、感应。山上有泽，二气感应。亨利贞，取女吉。男女相感，人心相通，虚怀受人，感而遂通。',fortuneLevel:'吉',actionAdvice:'二气感应亨利贞取女吉，虚怀受人感而遂通，男女相感人心相通。',
      imageInterp:[
        {icon:'💞',text:'男女相感：二气感应，取女吉',cat:'marriage'},
        {icon:'⛰️',text:'山上有泽：山泽通气，感应之象',cat:'all'},
        {icon:'🌙',text:'月在水中：感应相通，出行有应',cat:'travel'},
        {icon:'🐦',text:'鹊衔枝来：喜事感应，财运自来',cat:'wealth'},
        {icon:'☁️',text:'云行雨施：天地交感，事业感通',cat:'career'},
        {icon:'🤲',text:'虚怀受人：虚心纳谏，感而遂通',cat:'all'},
        {icon:'🐦',text:'失物在鹊巢高处：感应之物自来',cat:'lost'}
      ]},
    'zhenxun':{guaCi:'亨，无咎，利贞，利有攸往。',tuanZhuan:'《彖》曰：恒，久也。刚上而柔下。雷风相与，巽而动，刚柔皆应，恒。恒亨，无咎，利贞；久于其道也。天地之道，恒久而不已也。利有攸往，终则有始也。日月得天而能久照，四时变化而能久成，圣人久于其道而天下化成。观其所恒，而天地万物之情可见矣！',xiangZhuan:'雷风，恒；君子以立不易方。',coreMeaning:'恒者恒久、常久。雷风相与，恒常不变。亨无咎利贞，利有攸往。立不易方，守常持久，夫妇之道恒久。',fortuneLevel:'吉',actionAdvice:'恒久之道亨无咎利贞，立不易方守常持久，夫妇之道贵在恒久。',
      imageInterp:[
        {icon:'⚡',text:'雷风相与：恒常不变，恒久之道吉',cat:'all'},
        {icon:'🌞',text:'日月常明：守恒持久，事业长久',cat:'career'},
        {icon:'🏹',text:'人持弓箭：守常不变，婚姻夫妇恒久',cat:'marriage'},
        {icon:'🐟',text:'鱼在水中：常得其所，财运恒有',cat:'wealth'},
        {icon:'🔔',text:'钟鼓长鸣：声名恒久，出行顺利',cat:'travel'},
        {icon:'🧘',text:'立不易方：守常持久，疾病需缓治',cat:'health'},
        {icon:'🐟',text:'失物在水中鱼处：恒久之物常在',cat:'lost'}
      ]},
    'qiangen':{guaCi:'亨，小利贞。',tuanZhuan:'《彖》曰：遁亨，遁而亨也。刚当位而应，与时行也。小利贞，浸而长也。遁之时义大矣哉。',xiangZhuan:'天下有山，遁；君子以远小人，不恶而严。',coreMeaning:'遁者退避、隐遁。天下有山，山高逼天，阴长阳消。当遁则遁，退避小人，小利贞，遁世以守正道，远小人不恶而严。',fortuneLevel:'平',actionAdvice:'阴长阳消当遁则遁，退避小人守正道，远小人不恶而严。',
      imageInterp:[
        {icon:'⛰️',text:'天下有山：山高逼天，阴长阳消当遁',cat:'all'},
        {icon:'🙈',text:'人在山后隐：退避隐遁，远小人',cat:'career'},
        {icon:'🐒',text:'山中猴：遁隐山林，出行不利远行',cat:'travel',bad:true},
        {icon:'☁️',text:'人在云外：遁世高蹈，财运暂退',cat:'wealth'},
        {icon:'🌳',text:'树下人独坐：隐遁守正，婚姻暂避',cat:'marriage'},
        {icon:'🦌',text:'鹿在远山：禄位远遁，小利贞',cat:'all'},
        {icon:'🐒',text:'失物在山中猴处：遁去之物远遁',cat:'lost',bad:true}
      ]},
    'zhenqian':{guaCi:'利贞。',tuanZhuan:'《彖》曰：大壮，大者壮也。刚以动，故壮。大壮利贞，大者正也。正大而天地之情可见矣！',xiangZhuan:'雷在天上，大壮；君子以非礼弗履。',coreMeaning:'大壮者大者壮盛。雷在天上，声势壮大。利贞，大壮须守正，非礼弗履，恃强妄动则凶。',fortuneLevel:'吉',actionAdvice:'大者壮盛利贞，须守正非礼弗履，恃强妄动则凶。',
      imageInterp:[
        {icon:'⚡',text:'雷在天上：声势壮大，大壮利贞',cat:'all'},
        {icon:'🐏',text:'羝羊触藩：壮盛须守正，妄动则凶',cat:'all',bad:true},
        {icon:'⚔️',text:'官人执剑：威武壮盛，事业壮行',cat:'career'},
        {icon:'🚪',text:'城门大开：壮行无阻，出行壮往',cat:'travel'},
        {icon:'🐎',text:'马行于道：壮盛有力，财运壮旺',cat:'wealth'},
        {icon:'💑',text:'夫壮妻顺：婚姻大壮，非礼勿行',cat:'marriage'},
        {icon:'🐎',text:'失物在马行路旁：壮行之物中途可寻',cat:'lost'}
      ]},
    'likun':{guaCi:'康侯用锡马蕃庶，昼日三接。',tuanZhuan:'《彖》曰：晋，进也。明出地上，顺而丽乎大明。柔进而上行，是以康侯用锡马蕃庶，昼日三接也。',xiangZhuan:'明出地上，晋；君子以自昭明德。',coreMeaning:'晋者进长、晋升。明出地上，光明上进。如康侯受赐车马一日三接，自昭明德，顺而丽乎大明。',fortuneLevel:'吉',actionAdvice:'明出地上晋升光明，自昭明德顺而丽乎大明，如康侯受赐蕃庶。',
      imageInterp:[
        {icon:'🌅',text:'日出地上：光明晋升，明出地上吉',cat:'all'},
        {icon:'🐓',text:'金鸡报晓：晋长之象，事业晋升',cat:'career'},
        {icon:'🐎',text:'人骑马前行：晋升有马，出行顺进',cat:'travel'},
        {icon:'📜',text:'官人执圭：受赐晋爵，财运受赏',cat:'wealth'},
        {icon:'🥁',text:'鼙鼓齐鸣：声名远播，升迁大吉',cat:'career'},
        {icon:'🌻',text:'花向太阳：附丽光明，婚姻和顺',cat:'marriage'},
        {icon:'🐓',text:'失物在鸡禽旁：晋出之物可寻',cat:'lost'}
      ]},
    'kunli':{guaCi:'利艰贞。',tuanZhuan:'《彖》曰：明入地中，明夷。内文明而外柔顺，以蒙大难，文王以之。利艰贞，晦其明也。内难而能正其志，箕子以之。',xiangZhuan:'明入地中，明夷；君子以莅众，用晦而明。',coreMeaning:'明夷者光明受伤。明入地中，光明被掩。利艰贞，处明夷之时，用晦而明，外晦内明，艰难守正，莅众用晦。',fortuneLevel:'凶',actionAdvice:'明入地中光明受伤，当外晦内明、艰难守正，用晦而明，以莅众莅事。',
      imageInterp:[
        {icon:'🌑',text:'日入地中：光明被掩，明夷伤明凶',cat:'all',bad:true},
        {icon:'🕳️',text:'人在坑阱中：陷入困境，出行有险',cat:'travel',bad:true},
        {icon:'🐔',text:'鸡在笼中：被拘被困，事业受抑',cat:'career',bad:true},
        {icon:'🦶',text:'伤足之人：明伤之象，疾病伤足',cat:'health',bad:true},
        {icon:'🌙',text:'夜里行人：外晦内明，艰难守正',cat:'all'},
        {icon:'💡',text:'用晦而明：内文明外柔顺，晦中有明',cat:'all'},
        {icon:'🐔',text:'失物在笼中暗处：明夷被拘难出',cat:'lost',bad:true}
      ]},
    'xunli':{guaCi:'利女贞。',tuanZhuan:'《彖》曰：家人，女正位乎内，男正位乎外。男女正，天地之大义也。家人有严君焉，父母之谓也。父父，子子，兄兄，弟弟，夫夫，妇妇，而家道正，正家而天下定矣。',xiangZhuan:'风自火出，家人；君子以言有物而行有恒。',coreMeaning:'家人者一家之人。风自火出，一家之风化自内而出。利女贞，治家以女正位乎内，言有物行有恒。',fortuneLevel:'吉',actionAdvice:'治家之道利女贞，女正位乎内男正位乎外，言有物而行有恒。',
      imageInterp:[
        {icon:'🏠',text:'人在屋内：一家之人，家道正吉',cat:'all'},
        {icon:'👩‍🍳',text:'妇人持家烹饪：女正位内，婚姻家宅吉',cat:'marriage'},
        {icon:'🪔',text:'灯在室内：室内光明，家宅平安',cat:'all'},
        {icon:'🚪',text:'门庭整洁：家道整齐，财运居家稳',cat:'wealth'},
        {icon:'🛏️',text:'床帐整齐：家内和睦，疾病居家养',cat:'health'},
        {icon:'📜',text:'言有物行有恒：治家有则，事业家齐',cat:'career'},
        {icon:'🪔',text:'失物在室内灯旁：家人之物在家中',cat:'lost'}
      ]},
    'lidui':{guaCi:'小事吉。',tuanZhuan:'《彖》曰：睽，火动而上，泽动而下。二女同居，其志不同行；说而丽乎明，柔进而上行，得中而应乎刚。是以小事吉。天地睽而其事同也，男女睽而其志通也，万物睽而其事类也。睽之时用大矣哉！',xiangZhuan:'上火下泽，睽；君子以同而异。',coreMeaning:'睽者乖违、背离。火炎上泽润下，二体相违。小事吉，求同存异，同中有异，合而不同。',fortuneLevel:'平',actionAdvice:'乖违背离小事吉，求同存异同中有异，合而不同以济睽违。',
      imageInterp:[
        {icon:'🔥',text:'火炎上泽润下：二体相违，乖违背离',cat:'all',bad:true},
        {icon:'👭',text:'二女同居志不同：婚姻不合，家宅睽违',cat:'marriage',bad:true},
        {icon:'🔭',text:'人在高处望下：睽违观望，出行宜缓',cat:'travel'},
        {icon:'🐂🐎',text:'牛马奔走：各走各路，财运分散',cat:'wealth',bad:true},
        {icon:'🌧️',text:'人在雨中：睽违困顿，小事吉大事凶',cat:'all'},
        {icon:'🪞',text:'破镜重圆：求同存异，终可和合',cat:'all'},
        {icon:'🌧️',text:'失物分散难收：睽违之物各散',cat:'lost',bad:true}
      ]},
    'kangen':{guaCi:'利西南，不利东北；利见大人，贞吉。',tuanZhuan:'《彖》曰：蹇，难也，险在前也。见险而能止，知矣哉。蹇利西南，往得中也。不利东北，其道穷也。利见大人，往有功也。当位贞吉，以正邦也。蹇之时用大矣哉。',xiangZhuan:'山上有水，蹇；君子以反身修德。',coreMeaning:'蹇者跛蹇、困难。山上有水，行险而难。利西南不利东北，利见大人，反身修德以济蹇。',fortuneLevel:'凶',actionAdvice:'险难在前利见大人，反身修德以济蹇，往得中往有功。',
      imageInterp:[
        {icon:'⛰️',text:'山上有水：险难在前，蹇跛难行凶',cat:'all',bad:true},
        {icon:'🦯',text:'跛足者难行：步履维艰，出行不利',cat:'travel',bad:true},
        {icon:'🌧️',text:'雨雪载途：泥泞难行，事业蹇滞',cat:'career',bad:true},
        {icon:'🌉',text:'断桥绝路：前路不通，财运蹇塞',cat:'wealth',bad:true},
        {icon:'🙏',text:'利见大人：反身修德，得人相助',cat:'all'},
        {icon:'💊',text:'病者难行：疾病蹇滞，需缓治修德',cat:'health',bad:true},
        {icon:'🌉',text:'失物在断桥险处：蹇难之物难寻',cat:'lost',bad:true}
      ]},
    'zhenkan':{guaCi:'利西南，无所往，其来复吉。有攸往，夙吉。',tuanZhuan:'《彖》曰：解，险以动，动而免乎险，解。解利西南，往得众也。其来复吉，乃得中也。有攸往，夙吉，往有功也。天地解而雷雨作，雷雨作而百果草木皆甲坼。解之时义大矣哉。',xiangZhuan:'雷雨作，解；君子以赦过宥罪。',coreMeaning:'解者缓解、解散。雷雨作，万物舒解。利西南，无往来复吉，有往速吉，赦过宥罪，纾难解纷。',fortuneLevel:'吉',actionAdvice:'雷雨作万物舒解，有往速吉无往来复吉，赦过宥罪纾难解纷。',
      imageInterp:[
        {icon:'⛈️',text:'雷雨作解：万物舒解，纾难解纷吉',cat:'all'},
        {icon:'🔓',text:'人脱桎梏：解脱之象，事业解困',cat:'career'},
        {icon:'❄️',text:'冰雪消融：寒极转暖，财运解冻',cat:'wealth'},
        {icon:'🐂',text:'牛行田野：解脱归耕，出行归复吉',cat:'travel'},
        {icon:'🗡️',text:'人持刀断结：决断解难，婚姻解疑',cat:'marriage'},
        {icon:'🕊️',text:'雁飞南北：消息解散，疾病得愈',cat:'health'},
        {icon:'❄️',text:'失物解冻方现：解后物自现',cat:'lost'}
      ]},
    'gendui':{guaCi:'有孚，元吉，无咎，可贞，利有攸往。曷之用？二簋可用享。',tuanZhuan:'《彖》曰：损，损下益上，其道上行。损而有孚，元吉，无咎，可贞。利有攸往。曷之用？二簋可用享。二簋应有时，损刚益柔有时。损益盈虚，与时偕行。',xiangZhuan:'山下有泽，损；君子以惩忿窒欲。',coreMeaning:'损者减损。山下有泽，损下益上。有孚元吉，减损以诚信为本，惩忿窒欲，损过而就中。',fortuneLevel:'平',actionAdvice:'损下益上有孚元吉，惩忿窒欲损过就中，损益盈虚与时偕行。',
      imageInterp:[
        {icon:'🍶',text:'二簋用享：简约祭享，损下益上',cat:'all'},
        {icon:'🪞',text:'破镜之象：减损之兆，婚姻有损',cat:'marriage',bad:true},
        {icon:'🎁',text:'人持物赠予：损己益人，财运有散',cat:'wealth'},
        {icon:'🧘',text:'僧人舍己：惩忿窒欲，事业损过就中',cat:'career'},
        {icon:'💊',text:'药在炉中：损欲养身，疾病损之则愈',cat:'health'},
        {icon:'⚖️',text:'损益有时：与时偕行，损极必益',cat:'all'},
        {icon:'🪞',text:'失物已破损：损之物难全',cat:'lost',bad:true}
      ]},
    'xunzhen':{guaCi:'利有攸往，利涉大川。',tuanZhuan:'《彖》曰：益，损上益下，民说无疆。自上下下，其道大光。利有攸往，中正有庆。利涉大川，木道乃行。益动而巽，日进无疆。天施地生，其益无方。凡益之道，与时偕行。',xiangZhuan:'风雷益；君子以见善则迁，有过则改。',coreMeaning:'益者增益。风雷相助，损上益下。利有攸往利涉大川，见善则迁有过则改，益下而民说。',fortuneLevel:'大吉',actionAdvice:'损上益下民说无疆，利有攸往利涉大川，见善则迁有过则改。',
      imageInterp:[
        {icon:'🌾',text:'风雷相助：损上益下，增益大吉',cat:'all'},
        {icon:'⛵',text:'人在船中顺水：得益之象，出行涉川吉',cat:'travel'},
        {icon:'🕊️',text:'雁带书信：益信至，事业得益友',cat:'career'},
        {icon:'📜',text:'官人送书：诏命增益，财运益下',cat:'wealth'},
        {icon:'🌱',text:'禾苗生长：日进无疆，婚姻得益',cat:'marriage'},
        {icon:'🔄',text:'见善则迁有过则改：益德修身，疾病渐愈',cat:'health'},
        {icon:'🌱',text:'失物在草木间：日益之利可寻',cat:'lost'}
      ]},
    'duiqian':{guaCi:'扬于王庭，孚号有厉，告自邑，不利即戎，利有攸往。',tuanZhuan:'《彖》曰：夬，决也，刚决柔也。健而说，决而和。扬于王庭，柔乘五刚也。孚号有厉，其危乃光也。告自邑，不利即戎，所尚乃穷也。利有攸往，刚长乃终也。',xiangZhuan:'泽上于天，夬；君子以施禄及下，居德则忌。',coreMeaning:'夬者决断、以刚决柔。泽上于天，决去小人。扬于王庭，明信号令，施禄及下，但需戒备，不可恃武。',fortuneLevel:'平',actionAdvice:'刚决柔决去小人，扬于王庭明信号令，施禄及下但需戒备不恃武。',
      imageInterp:[
        {icon:'🗡️',text:'五阳决一阴：决去小人，刚决柔',cat:'career'},
        {icon:'🔔',text:'扬于王庭：明信号令，事业决断',cat:'career'},
        {icon:'🐏',text:'羊行中路：夬夬中行，出行决往',cat:'travel'},
        {icon:'📜',text:'文书破损：决去旧约，财运宜散禄',cat:'wealth'},
        {icon:'⚠️',text:'不利即戎：不可恃武，婚姻决去小人',cat:'marriage'},
        {icon:'🎁',text:'施禄及下：分散财禄，居德则忌',cat:'all'},
        {icon:'📜',text:'失物因决断弃去：夬决之物不返',cat:'lost',bad:true}
      ]},
    'qianxun':{guaCi:'女壮，勿用取女。',tuanZhuan:'《彖》曰：姤，遇也，柔遇刚也。勿用取女，不可与长也。天地相遇，品物咸章也。刚遇中正，天下大行也。姤之时义大矣哉！',xiangZhuan:'天下有风，姤；后以施命诰四方。',coreMeaning:'姤者相遇、一阴遇五阳。天下有风，柔遇刚也。女壮勿娶，戒阴长渐盛，施命诰四方，慎防阴邪。',fortuneLevel:'凶',actionAdvice:'一阴遇五阳女壮勿娶，戒阴长渐盛，施命诰四方慎防阴邪。',
      imageInterp:[
        {icon:'💨',text:'天下有风：柔遇刚，一阴遇五阳凶',cat:'all',bad:true},
        {icon:'🐟',text:'鱼在水中：姤遇之象，婚姻女壮勿娶',cat:'marriage',bad:true},
        {icon:'🤝',text:'二人相遇于路：不期而遇，出行防遇人',cat:'travel',bad:true},
        {icon:'🐓',text:'公鸡司晨：女壮男弱，事业防小人',cat:'career',bad:true},
        {icon:'🌬️',text:'风行天下：诰命四方，财运防阴邪',cat:'wealth',bad:true},
        {icon:'⚠️',text:'女壮勿娶：戒阴长渐盛，慎之',cat:'all',bad:true},
        {icon:'🐟',text:'失物在水中鱼处：姤遇之物偶得',cat:'lost'}
      ]},
    'duikun':{guaCi:'亨。王假有庙，利见大人，亨，利贞。用大牲吉，利有攸往。',tuanZhuan:'《彖》曰：萃，聚也。顺以说，刚中而应，故聚也。王假有庙，致孝享也。利见大人亨，聚以正也。用大牲吉，利有攸往，顺天命也。观其所聚，而天地万物之情可见矣。',xiangZhuan:'泽上于地，萃；君子以除戎器，戒不虞。',coreMeaning:'萃者聚萃。泽上于地，万物聚萃。亨，聚以正道，利见大人，除戎器戒不虞，防备意外。',fortuneLevel:'吉',actionAdvice:'万物聚萃亨聚以正道，利见大人，除戎器戒不虞防备意外。',
      imageInterp:[
        {icon:'👥',text:'众人聚集：聚萃之象，聚以正道吉',cat:'all'},
        {icon:'🏛️',text:'王在庙中：祭祀聚萃，事业聚贤',cat:'career'},
        {icon:'🐟',text:'鱼聚水中：聚萃丰盈，财运聚财',cat:'wealth'},
        {icon:'🏯',text:'楼阁亭台：聚萃之所，出行聚伴吉',cat:'travel'},
        {icon:'⚔️',text:'除戎器戒不虞：防备意外，婚姻聚亲',cat:'marriage'},
        {icon:'🤝',text:'官人相会：利见大人，聚萃有庆',cat:'career'},
        {icon:'🐟',text:'失物在水泽鱼聚处：萃聚之物可寻',cat:'lost'}
      ]},
    'kunxun':{guaCi:'元亨，用见大人，勿恤，南征吉。',tuanZhuan:'《彖》曰：柔以时升，巽而顺，刚中而应，是以大亨。用见大人，勿恤，有庆也。南征吉，志行也。',xiangZhuan:'地中生木，升；君子以顺德，积小以高大。',coreMeaning:'升者上升、进升。地中生木，由小渐大。元亨，顺德积小成大，南征吉，顺势而上，勿忧。',fortuneLevel:'吉',actionAdvice:'地中生木由小渐大，元亨顺德积小成大，南征吉顺势而上勿忧。',
      imageInterp:[
        {icon:'🌳',text:'地中生木：由小渐大，上升进升吉',cat:'all'},
        {icon:'🪜',text:'人登梯子：步步高升，事业晋升',cat:'career'},
        {icon:'🌿',text:'木上生枝：渐长渐高，财运积小成大',cat:'wealth'},
        {icon:'☁️',text:'云梯高攀：南征吉，出行南方向吉',cat:'travel'},
        {icon:'🐎',text:'官人骑马升进：顺势而上，婚姻升进',cat:'marriage'},
        {icon:'🦅',text:'雁飞高空：高升远举，勿忧有庆',cat:'all'},
        {icon:'🌿',text:'失物在草木高处：上升之物在高处',cat:'lost'}
      ]},
    'duikan':{guaCi:'亨，贞，大人吉，无咎，有言不信。',tuanZhuan:'《彖》曰：困，刚掩也。险以说，困而不失其所，亨，其唯君子乎。贞，大人吉，以刚中也。有言不信，尚口乃穷也。',xiangZhuan:'泽无水，困；君子以致命遂志。',coreMeaning:'困者困穷。泽无水，困乏之象。亨贞大人吉，处困不失其志，致命遂志，有言不信，当务实修德。',fortuneLevel:'凶',actionAdvice:'处困不失其志致命遂志，有言不信当务实修德，贞大人吉。',
      imageInterp:[
        {icon:'🏜️',text:'泽无水：困乏穷厄，处困守志凶',cat:'all',bad:true},
        {icon:'🕳️',text:'人在阱中：身陷困境，出行不利',cat:'travel',bad:true},
        {icon:'🛞',text:'车陷泥中：困顿难行，事业困厄',cat:'career',bad:true},
        {icon:'🍷',text:'酒食无人：困穷之象，财运困乏',cat:'wealth',bad:true},
        {icon:'⛓️',text:'桎梏在身：被困之象，疾病困笃',cat:'health',bad:true},
        {icon:'🦁',text:'致命遂志：处困不失其志，大人吉',cat:'all'},
        {icon:'🍷',text:'失物在酒食处困：困乏之物难寻',cat:'lost',bad:true}
      ]},
    'kanxun':{guaCi:'改邑不改井，无丧无得，往来井井。汔至亦未繘井，羸其瓶，凶。',tuanZhuan:'《彖》曰：巽乎水而上水，井。井养而不穷也。改邑不改井，乃以刚中也。汔至亦未繘井，未有功也。羸其瓶，是以凶也。',xiangZhuan:'木上有水，井；君子以劳民劝相。',coreMeaning:'井者水井、养民不穷。木上有水，汲取不竭。邑改井不改，养民之道恒久，但需善始善终，羸瓶则凶。劳民劝相。',fortuneLevel:'吉',actionAdvice:'养民不穷邑改井不改，养民之道恒久，善始善终羸瓶则凶。',
      imageInterp:[
        {icon:'🪣',text:'井水汲取不竭：养民不穷，恒久之道',cat:'all'},
        {icon:'🏺',text:'人汲水于井：井养之象，财运有源',cat:'wealth'},
        {icon:'🏺',text:'瓶瓮汲水：善始善终，出行用井不竭',cat:'travel'},
        {icon:'💧',text:'清泉涌出：井养不穷，事业养民',cat:'career'},
        {icon:'🐟',text:'鱼在井中：得水所养，婚姻井水不犯河水',cat:'marriage'},
        {icon:'🏺',text:'羸瓶凶：汲水破瓶，功亏一篑凶',cat:'all',bad:true},
        {icon:'💧',text:'失物在井水边：井养之物常在',cat:'lost'}
      ]},
    'duili':{guaCi:'己日乃孚，元亨利贞，悔亡。',tuanZhuan:'《彖》曰：革，水火相息，二女同居，其志不相得，曰革。己日乃孚，革而信之。文明以说，大亨以正。革而当，其悔乃亡。天地革而四时成，汤武革命，顺乎天而应乎人，革之时义大矣哉。',xiangZhuan:'泽中有火，革；君子以治历明时。',coreMeaning:'革者变革。泽中有火，水火相息，变革之象。己日乃孚，信而后革，元亨利贞悔亡，治历明时，顺天应人。',fortuneLevel:'吉',actionAdvice:'变革之道己日乃孚信而后革，元亨利贞悔亡，顺天应人治历明时。',
      imageInterp:[
        {icon:'🔥',text:'泽中有火：水火相息，变革之象吉',cat:'all'},
        {icon:'🐅',text:'虎变文炳：变革更新，事业革故鼎新',cat:'career'},
        {icon:'👘',text:'人改旧服：革新之象，出行改途',cat:'travel'},
        {icon:'🐆',text:'豹变：变革由微至著，财运变革得利',cat:'wealth'},
        {icon:'🦋',text:'飞蛾扑火：变革之烈，婚姻变革慎之',cat:'marriage'},
        {icon:'📅',text:'治历明时：顺天应人，信而后革',cat:'all'},
        {icon:'🐆',text:'失物经变革换新：革故之物已变',cat:'lost'}
      ]},
    'lixun':{guaCi:'元吉，亨。',tuanZhuan:'《彖》曰：鼎，象也。以木巽火，亨饪也。圣人亨以享上帝，而大亨以养圣贤。巽而耳目聪明，柔进而上行，得中而应乎刚，是以元亨。',xiangZhuan:'木上有火，鼎；君子以正位凝命。',coreMeaning:'鼎者鼎器、取新。木上有火，烹饪鼎新。元吉亨，正位凝命，革故鼎新，定鼎立业之象。',fortuneLevel:'大吉',actionAdvice:'鼎新革故大吉亨，宜变革创新，正位凝命，凝聚人才成就大业。',
      imageInterp:[
        {icon:'🏺',text:'三足鼎立：定鼎立业，鼎新革故大吉',cat:'career'},
        {icon:'🦢',text:'云鹤高飞：鼎元之象，事业大吉',cat:'career'},
        {icon:'💎',text:'财宝在鼎：鼎中有实，财运鼎旺',cat:'wealth'},
        {icon:'🐟',text:'鱼在鼎中：烹饪养贤，婚姻鼎新和合',cat:'marriage'},
        {icon:'👑',text:'正位凝命：定鼎立业，出行乘鼎',cat:'travel'},
        {icon:'🔥',text:'木上有火：鼎烹之象，革故取新',cat:'all'},
        {icon:'🐟',text:'失物在鼎器烹饪处：鼎新之物在灶',cat:'lost'}
      ]},
    'zhenzhen':{guaCi:'亨。震来虩虩，笑言哑哑。震惊百里，不丧匕鬯。',tuanZhuan:'《彖》曰：震，亨。震来虩虩，恐致福也。笑言哑哑，后有则也。震惊百里，惊远而惧迩也。出可以守宗庙社稷，以为祭主也。',xiangZhuan:'洊雷震，君子以恐惧修省。',coreMeaning:'震为雷，震动惊惧。震来虩虩，戒惧而后笑言哑哑。震惊百里而不丧匕鬯，主祭者镇静如常，恐惧修省。',fortuneLevel:'平',actionAdvice:'震动惊惧戒惧修省，震来虩虩恐致福，笑言哑哑后有则。',
      imageInterp:[
        {icon:'⚡',text:'洊雷震惊：震动惊惧，戒惧修省',cat:'all'},
        {icon:'🏃',text:'人惊走：震来虩虩，出行有惊',cat:'travel'},
        {icon:'🔔',text:'钟鼓齐鸣：震惊百里，事业震动',cat:'career'},
        {icon:'🐉',text:'龙在云中：震象，恐惧修省则吉',cat:'all'},
        {icon:'🍚',text:'不丧匕鬯：主祭镇静，婚姻有惊无险',cat:'marriage'},
        {icon:'🌸',text:'花落满地：震惊之象，疾病惊恐',cat:'health',bad:true},
        {icon:'🔔',text:'失物在钟鼓鸣处：震惊之物移动',cat:'lost'}
      ]},
    'gengen':{guaCi:'艮其背，不获其身，行其庭，不见其人，无咎。',tuanZhuan:'《彖》曰：艮，止也。时止则止，时行则行，动静不失其时，其道光明。艮其止，止其所也。上下敌应，不相与也。是以不获其身，行其庭不见其人，无咎也。',xiangZhuan:'兼山，艮；君子以思不出其位。',coreMeaning:'艮为山，止也。艮其背止于所止，思不出其位，当止则止，动静得宜。行其庭不见其人，无咎。',fortuneLevel:'平',actionAdvice:'止也当止则止，思不出其位，动静不失其时其道光明。',
      imageInterp:[
        {icon:'⛰️',text:'兼山艮止：当止则止，思不出位',cat:'all'},
        {icon:'🚶‍♂️',text:'人背身止步：艮其背，止于所止',cat:'all'},
        {icon:'🐕',text:'狗守门前：止守之象，出行宜止',cat:'travel'},
        {icon:'🚪',text:'门阙耸立：止而不动，事业守止',cat:'career'},
        {icon:'🌳',text:'树在石上：止而不动，婚姻止而待时',cat:'marriage'},
        {icon:'🧘',text:'思不出其位：安守本分，疾病宜静养',cat:'health'},
        {icon:'🐕',text:'失物在门前狗守处：艮止之物未动',cat:'lost'}
      ]},
    'xungen':{guaCi:'女归吉，利贞。',tuanZhuan:'《彖》曰：渐之进也，女归吉也。进得位，往有功也。进以正，可以正邦也。其位刚得中也。止而巽，动不穷也。',xiangZhuan:'山上有木，渐；君子以居贤德善俗。',coreMeaning:'渐者渐进。山上有木，渐长渐高。女归吉，循序渐进，如女子出嫁循礼渐进，居贤德善俗。',fortuneLevel:'吉',actionAdvice:'循序渐进如女归吉，进得位往有功，居贤德善俗。',
      imageInterp:[
        {icon:'🦆',text:'鸿雁渐进：鸿渐于干磐陆木陵阿，循序渐进吉',cat:'all'},
        {icon:'🪜',text:'人上山梯：步步高升，事业渐进',cat:'career'},
        {icon:'🌸',text:'花开渐荣：渐开渐盛，财运渐长',cat:'wealth'},
        {icon:'⛵',text:'舟在山上渐行：渐行渐进，出行渐吉',cat:'travel'},
        {icon:'💒',text:'女出嫁循礼：女归吉，婚姻循礼渐进',cat:'marriage'},
        {icon:'🌳',text:'山上有木：渐长渐高，居贤德善俗',cat:'all'},
        {icon:'🌸',text:'失物在花木园林间：渐开之花可寻',cat:'lost'}
      ]},
    'zhendui':{guaCi:'征凶，无攸利。',tuanZhuan:'《彖》曰：归妹，天地之大义也。天地不交，而万物不兴。归妹，人之终始也。说以动，所归妹也。征凶，位不当也。无攸利，柔乘刚也。',xiangZhuan:'泽上有雷，归妹；君子以永终知敝。',coreMeaning:'归妹者嫁妹、失位之合。泽上有雷，男动女说，但其位不当。征凶无攸利，需永终知敝，慎始虑终。',fortuneLevel:'凶',actionAdvice:'征凶无攸利位不当，永终知敝慎始虑终，说以动需防失位之合。',
      imageInterp:[
        {icon:'💒',text:'女出嫁乘车：归妹之象，但位不当凶',cat:'marriage',bad:true},
        {icon:'🧑‍🦯',text:'奴婢随嫁：位不当，婚姻不正凶',cat:'marriage',bad:true},
        {icon:'☂️',text:'雨伞在轿：遮阴之象，出行有阻',cat:'travel',bad:true},
        {icon:'⚡',text:'泽上有雷：男动女说，但征凶无攸利',cat:'all',bad:true},
        {icon:'💔',text:'夫妇失位：柔乘刚，婚姻不顺',cat:'marriage',bad:true},
        {icon:'🔍',text:'永终知敝：慎始虑终，防不正之合',cat:'all'},
        {icon:'☂️',text:'失物在轿中伞下：归妹之物随嫁去',cat:'lost',bad:true}
      ]},
    'zhenli':{guaCi:'亨，王假之，勿忧，宜日中。',tuanZhuan:'《彖》曰：丰，大也。明以动，故丰。王假之，尚大也。勿忧宜日中，宜照天下也。日中则昃，月盈则食，天地盈虚，与时消息，而况于人乎？况于鬼神乎？',xiangZhuan:'雷电皆至，丰；君子以折狱致刑。',coreMeaning:'丰者丰大。雷电皆至，明动相资，盛大丰满。亨王假之勿忧宜日中，盛极当戒，折狱致刑，明察。',fortuneLevel:'吉',actionAdvice:'盛大丰满勿忧宜日中，盛极当戒日中则昃，折狱致刑明察决断。',
      imageInterp:[
        {icon:'⛈️',text:'雷电皆至：明动相资，盛大丰满吉',cat:'all'},
        {icon:'🌞',text:'日中见斗：盛极当戒，日中则昃',cat:'all',bad:true},
        {icon:'🏛️',text:'屋舍高大：丰大之象，事业丰亨',cat:'career'},
        {icon:'🏮',text:'人举灯照：明察之象，出行日中吉',cat:'travel'},
        {icon:'📜',text:'文书丰收：丰大之兆，财运丰盛',cat:'wealth'},
        {icon:'⚖️',text:'折狱致刑：明察决断，婚姻丰美',cat:'marriage'},
        {icon:'📜',text:'失物在文书房：丰大之物在高处',cat:'lost'}
      ]},
    'ligen':{guaCi:'小亨，旅贞吉。',tuanZhuan:'《彖》曰：旅，小亨，柔得中乎外，而顺乎刚，止而丽乎明，是以小亨，旅贞吉也。旅之时义大矣哉！',xiangZhuan:'山上有火，旅；君子以明慎用刑而不留狱。',coreMeaning:'旅者行旅、客居。山上有火，火在山上行而不止。小亨旅贞吉，旅居在外柔顺得中，明慎用刑。',fortuneLevel:'平',actionAdvice:'旅居在外柔顺得中，小亨旅贞吉，明慎用刑而不留狱。',
      imageInterp:[
        {icon:'🔥',text:'山上有火：行旅不止，旅居在外',cat:'travel'},
        {icon:'🏨',text:'人在旅店：客居之象，出行旅贞吉',cat:'travel'},
        {icon:'🐦',text:'鸟焚其巢：旅中失所，安身无所凶',cat:'all',bad:true},
        {icon:'🎒',text:'行李包袱：行旅之具，事业旅居不定',cat:'career'},
        {icon:'🍷',text:'旗亭沽酒：旅中小憩，财运小亨',cat:'wealth'},
        {icon:'🏠',text:'旅居在外：婚姻旅中求合，明慎用刑',cat:'marriage'},
        {icon:'🎒',text:'失物在旅途行李中：旅中之物随行',cat:'lost'}
      ]},
    'xunxun':{guaCi:'小亨，利有攸往，利见大人。',tuanZhuan:'《彖》曰：重巽以申命，刚巽乎中正而志行。柔皆顺乎刚，是以小亨，利有攸往，利见大人。',xiangZhuan:'随风，巽；君子以申命行事。',coreMeaning:'巽为风，顺也、入也。随风巽，谦逊顺从。小亨利有攸往利见大人，申命行事，柔顺以入。',fortuneLevel:'平',actionAdvice:'谦逊顺从小亨利有攸往，利见大人，申命行事柔顺以入。',
      imageInterp:[
        {icon:'🌬️',text:'随风巽顺：谦逊顺从，申命行事',cat:'all'},
        {icon:'⛵',text:'人在船中顺风：顺风而行，出行利涉',cat:'travel'},
        {icon:'✂️',text:'剪刀裁物：裁断申命，事业顺入',cat:'career'},
        {icon:'🐛',text:'虫（巽象）：无孔不入，财运小亨',cat:'wealth'},
        {icon:'🐔',text:'鸡（巽象）：顺时鸣晨，婚姻柔顺',cat:'marriage'},
        {icon:'🌿',text:'草随风伏：柔顺以入，利见大人',cat:'all'},
        {icon:'✂️',text:'失物在裁剪处：巽入之物在工处',cat:'lost'}
      ]},
    'duidui':{guaCi:'亨，利贞。',tuanZhuan:'《彖》曰：兑，说也。刚中而柔外，说以利贞，是以顺乎天而应乎人。说以先民，民忘其劳；说以犯难，民忘其死。说之大，民劝矣哉！',xiangZhuan:'丽泽，兑；君子以朋友讲习。',coreMeaning:'兑为泽，悦也。丽泽兑，两泽相附丽，彼此滋益。亨利贞，朋友讲习，和悦相处，说以先民。',fortuneLevel:'吉',actionAdvice:'和悦相处亨利贞，朋友讲习彼此滋益，说以先民民忘其劳。',
      imageInterp:[
        {icon:'💧',text:'两泽相丽：彼此滋益，和悦相处吉',cat:'all'},
        {icon:'👥',text:'朋友讲习：朋友切磋，事业和悦',cat:'career'},
        {icon:'🗣️',text:'口舌悦言：兑为口，和悦言谈',cat:'all'},
        {icon:'👧',text:'少女（兑象）：喜悦之象，婚姻少女吉',cat:'marriage'},
        {icon:'🏺',text:'器皿破损：兑为毁折，防破损',cat:'wealth',bad:true},
        {icon:'😄',text:'说以先民：民忘其劳，出行悦行',cat:'travel'},
        {icon:'🗣️',text:'失物因口舌说破：兑悦之物在少女处',cat:'lost'}
      ]},
    'xunkan':{guaCi:'亨。王假有庙，利涉大川，利贞。',tuanZhuan:'《彖》曰：涣，亨。刚来而不穷，柔得位乎外而上同。王假有庙，王乃在中也。利涉大川，乘木有功也。',xiangZhuan:'风行水上，涣；先王以享于帝立庙。',coreMeaning:'涣者涣散。风行水上，水波离散。亨王假有庙，聚人心以济涣，享帝立庙，利涉大川。',fortuneLevel:'平',actionAdvice:'涣散之时聚人心以济涣，亨王假有庙享帝立庙，利涉大川。',
      imageInterp:[
        {icon:'🌊',text:'风行水上：水波涣散，涣散之象',cat:'all'},
        {icon:'⛵',text:'舟行水上：乘木有功，出行涉川吉',cat:'travel'},
        {icon:'🚩',text:'旗帜飘扬：随风涣散，事业涣散需聚',cat:'career'},
        {icon:'🏯',text:'王在庙中：聚人心济涣，婚姻聚散',cat:'marriage'},
        {icon:'🐎',text:'人在马上：涣散而行，财运散中有聚',cat:'wealth'},
        {icon:'🙏',text:'享帝立庙：聚神聚心，疾病散则愈',cat:'health'},
        {icon:'🚩',text:'失物在旗帜舟船处：涣散之物已漂散',cat:'lost',bad:true}
      ]},
    'kandui':{guaCi:'亨。苦节不可贞。',tuanZhuan:'《彖》曰：节亨，刚柔分而刚得中。苦节不可贞，其道穷也。说以行险，当位以节，中正以通。天地节而四时成，节以制度，不伤财，不害民。',xiangZhuan:'泽上有水，节；君子以制数度，议德行。',coreMeaning:'节者节制、节度。泽上有水，有限节止。亨但苦节不可贞，节制需适中，制数度议德行。',fortuneLevel:'平',actionAdvice:'节制有度亨但苦节不可贞，制数度议德行，节制需适中。',
      imageInterp:[
        {icon:'💧',text:'泽上有水：有限节止，节制有度',cat:'all'},
        {icon:'📜',text:'人持符节：节度之象，事业制度',cat:'career'},
        {icon:'🐟',text:'鱼跃于渊：节而有度，财运节制则吉',cat:'wealth'},
        {icon:'🍶',text:'酒器有节：节制饮食，疾病节饮食',cat:'health'},
        {icon:'🚪',text:'门有限止：节止之象，出行有节',cat:'travel'},
        {icon:'⚠️',text:'苦节不可贞：过度节制则凶，适中则亨',cat:'all',bad:true},
        {icon:'🐟',text:'失物在水中鱼跃处：节制之物有定处',cat:'lost'}
      ]},
    'xundui':{guaCi:'豚鱼吉，利涉大川，利贞。',tuanZhuan:'《彖》曰：中孚，柔在内而刚得中，说而巽，孚乃化邦也。豚鱼吉，信及豚鱼也。利涉大川，乘木舟虚也。中孚以利贞，乃应乎天也。',xiangZhuan:'泽上有风，中孚；君子以议狱缓死。',coreMeaning:'中孚者诚信在中。泽上有风，至诚感物。豚鱼吉信及豚鱼，利涉大川利贞，议狱缓死，诚信之至。',fortuneLevel:'吉',actionAdvice:'诚信在中豚鱼吉，信及豚鱼利涉大川，议狱缓死至诚感物。',
      imageInterp:[
        {icon:'🦢',text:'鹤鸣子和：至诚感物，中孚诚信吉',cat:'all'},
        {icon:'🐟',text:'豚鱼吉：信及豚鱼，诚信之至',cat:'all'},
        {icon:'⛵',text:'虚舟涉川：诚信涉险，出行利涉大川',cat:'travel'},
        {icon:'💌',text:'文书信印：诚信之符，事业以信立',cat:'career'},
        {icon:'💍',text:'信物在握：婚姻诚信，和合美满',cat:'marriage'},
        {icon:'⚖️',text:'议狱缓死：诚信及物，财运信则有',cat:'wealth'},
        {icon:'💍',text:'失物在信物文书处：中孚信物可凭',cat:'lost'}
      ]},
    'zhengen':{guaCi:'亨，利贞，可小事，不可大事。飞鸟遗之音，不宜上宜下，大吉。',tuanZhuan:'《彖》曰：小过，小者过而亨也。过以利贞，与时行也。柔得中，是以小事吉也。刚失位而不中，是以不可大事也。有飞鸟之象焉，飞鸟遗之音，不宜上宜下，大吉，上逆而下顺也。',xiangZhuan:'山上有雷，小过；君子以行过乎恭，丧过乎哀，用过乎俭。',coreMeaning:'小过者小有过越。山上有雷，小有所过。亨利贞可小事不可大事，不宜上宜下大吉，行恭丧哀用俭，小过而顺。',fortuneLevel:'平',actionAdvice:'小有过越可小事不可大事，不宜上宜下大吉，行恭丧哀用俭。',
      imageInterp:[
        {icon:'🐦',text:'飞鸟遗音：不宜上宜下，小过大吉',cat:'all'},
        {icon:'🌉',text:'人过小桥：小过之象，出行宜下不宜上',cat:'travel'},
        {icon:'🐤',text:'小鸟高飞：小过之象，事业可小事不可大事',cat:'career'},
        {icon:'🍂',text:'树叶随风：小有所过，财运小过则吉',cat:'wealth'},
        {icon:'🙇',text:'行过乎恭：恭谨小过，婚姻宜下顺',cat:'marriage'},
        {icon:'⛰️',text:'山上有雷：小有所过，行恭丧哀用俭',cat:'all'},
        {icon:'🍂',text:'失物在树叶飞鸟处：小过之物在高处',cat:'lost'}
      ]},
    'kanli':{guaCi:'亨，小利贞，初吉终乱。',tuanZhuan:'《彖》曰：既济，亨，小者亨也。利贞，刚柔正而位当也。初吉，柔得中也。终止则乱，其道穷也。',xiangZhuan:'水在火上，既济；君子以思患而豫防之。',coreMeaning:'既济者事已成。水在火上，水火相交各得其用。亨小利贞初吉终乱，事成之后当思患预防，守成最难。',fortuneLevel:'吉',actionAdvice:'事已成功，宜守成防乱，思患预防，慎终如始，初吉终乱当戒。',
      imageInterp:[
        {icon:'🔥',text:'水在火上：水火相交，事已成功吉',cat:'all'},
        {icon:'⛵',text:'舟渡江河平安：既济之象，出行顺利',cat:'travel'},
        {icon:'💊',text:'药物既济：调和之象，疾病初愈防复',cat:'health'},
        {icon:'🏠',text:'火光映水：家宅既济，婚姻既济和合',cat:'marriage'},
        {icon:'⚠️',text:'初吉终乱：守成最难，思患预防',cat:'all',bad:true},
        {icon:'💰',text:'水火相济：财运既济，小利贞',cat:'wealth'},
        {icon:'💊',text:'失物在药炉水火旁：既济之物已调和',cat:'lost'}
      ]},
    'likan':{guaCi:'亨，小狐汔济，濡其尾，无攸利。',tuanZhuan:'《彖》曰：未济，亨，柔得中也。小狐汔济，未出中也。濡其尾，无攸利，不续终也。虽不当位，刚柔应也。',xiangZhuan:'火在水上，未济；君子以慎辨物居方。',coreMeaning:'未济者事未成。火在水上，水火不交，事未成就。亨但小狐汔济濡其尾无攸利，慎辨物居方，审慎以求成。',fortuneLevel:'平',actionAdvice:'事未成就亨，慎辨物居方，审慎以求成，小狐汔济濡其尾无攸利。',
      imageInterp:[
        {icon:'🔥',text:'火在水上：水火不交，事未成就',cat:'all'},
        {icon:'🦊',text:'小狐渡水濡尾：将成未成，无攸利',cat:'all',bad:true},
        {icon:'🦊',text:'狐狸在岸望水：未济之象，出行未渡',cat:'travel'},
        {icon:'🍷',text:'酒樽在岸：未济之兆，事业审慎求成',cat:'career'},
        {icon:'💧',text:'火水不交：事未成就，婚姻未成',cat:'marriage'},
        {icon:'🔍',text:'慎辨物居方：审慎以求成，财运待时',cat:'wealth'},
        {icon:'🦊',text:'失物在水岸狐狸处：未济之物待渡',cat:'lost'}
      ]}
  };

  // 标准象序（9-64的上下象组合）
  const standardOrderUpperLower = [
    ['xun','qian'],['qian','dui'],['kun','qian'],['qian','kun'],['qian','li'],['li','qian'],['kun','gen'],['zhen','kun'],
    ['dui','zhen'],['gen','xun'],['kun','dui'],['xun','kun'],['li','zhen'],['gen','li'],['gen','kun'],['kun','zhen'],
    ['qian','zhen'],['gen','qian'],['gen','zhen'],['dui','xun'],['kan','kan'],['li','li'],['dui','gen'],['zhen','xun'],
    ['qian','gen'],['zhen','qian'],['li','kun'],['kun','li'],['xun','li'],['li','dui'],['kan','gen'],['zhen','kan'],
    ['gen','dui'],['xun','zhen'],['dui','qian'],['qian','xun'],['dui','kun'],['kun','xun'],['dui','kan'],['kan','xun'],
    ['dui','li'],['li','xun'],['zhen','zhen'],['gen','gen'],['xun','gen'],['zhen','dui'],['zhen','li'],['li','gen'],
    ['xun','xun'],['dui','dui'],['xun','kan'],['kan','dui'],['xun','dui'],['zhen','gen'],['kan','li'],['li','kan']
  ];

  // 为9-64象自动生成yao数组和爻辞
  function generateYao(upperKey, lowerKey) {
    const lower = trigrams[lowerKey].yao; // 下象：初、二、三
    const upper = trigrams[upperKey].yao; // 上象：四、五、上
    return [...lower, ...upper];
  }

  // 爻辞默认模板
  function makeDefaultYaoCi(yaoArr, guaName, yaoCiTexts) {
    const positions = ['初六','九二','六三','九四','九五','上六'];
    if (yaoArr[0] === 1) positions[0] = '初九';
    if (yaoArr[1] === 0) positions[1] = '六二';
    if (yaoArr[2] === 1) positions[2] = '九三';
    if (yaoArr[3] === 0) positions[3] = '六四';
    if (yaoArr[4] === 0) positions[4] = '六五';
    if (yaoArr[5] === 1) positions[5] = '上九';
    return positions.map((p, idx) => ({
      pos: p,
      text: yaoCiTexts ? yaoCiTexts[idx] : '（详见《周易》原文）',
      meaning: yaoCiTexts
        ? `此爻为${guaName}${p}，爻辞原文已补入，请结合象辞与当前问题详参。`
        : `此爻为${guaName}${p}，请结合象辞与当前问题详参。`
    }));
  }

  const YAO_CI_TEXTS = {
    xunqian:['复自道，何其咎，吉。','牵复，吉。','舆说辐，夫妻反目。','有孚，血去惕出，无咎。','有孚挛如，富以其邻。','既雨既处，尚德载，妇贞厉。月几望，君子征凶。'],
    qiandui:['素履，往，无咎。','履道坦坦，幽人贞吉。','眇能视，跛能履，履虎尾，咥人，凶。武人为于大君。','履虎尾，愬愬，终吉。','夬履，贞厉。','视履考祥，其旋元吉。'],
    kunqian:['拔茅茹，以其汇，征吉。','包荒，用冯河，不遐遗。朋亡，得尚于中行。','无平不陂，无往不复。艰贞无咎，勿恤其孚，于食有福。','翩翩，不富以其邻，不戒以孚。','帝乙归妹，以祉元吉。','城复于隍，勿用师。自邑告命，贞吝。'],
    qiankun:['拔茅茹，以其汇，贞吉，亨。','包承，小人吉，大人否，亨。','包羞。','有命无咎，畴离祉。','休否，大人吉。其亡其亡，系于苞桑。','倾否，先否后喜。'],
    qianli:['同人于门，无咎。','同人于宗，吝。','伏戎于莽，升其高陵，三岁不兴。','乘其墉，弗克攻，吉。','同人先号啕而后笑，大师克相遇。','同人于郊，无悔。'],
    liqian:['无交害，匪咎，艰则无咎。','大车以载，有攸往，无咎。','公用亨于天子，小人弗克。','匪其彭，无咎。','厥孚交如，威如，吉。','自天祐之，吉无不利。'],
    kungen:['谦谦君子，用涉大川，吉。','鸣谦，贞吉。','劳谦君子，有终，吉。','无不利，撝谦。','不富以其邻，利用侵伐，无不利。','鸣谦，利用行师，征邑国。'],
    zhenkun:['鸣豫，凶。','介于石，不终日，贞吉。','盱豫，悔。迟有悔。','由豫，大有得，勿疑，朋盍簪。','贞疾，恒不死。','冥豫，成有渝，无咎。'],
    duizhen:['官有渝，贞吉。出门交有功。','系小子，失丈夫。','系丈夫，失小子。随有求得，利居贞。','随有获，贞凶。有孚在道，以明，何咎。','孚于嘉，吉。','拘系之，乃从维之。王用亨于西山。'],
    genxun:['干父之蛊，有子，考无咎，厉终吉。','干母之蛊，不可贞。','干父之蛊，小有悔，无大咎。','裕父之蛊，往见吝。','干父之蛊，用誉。','不事王侯，高尚其事。'],
    kundui:['咸临，贞吉。','咸临，吉无不利。','甘临，无攸利。既忧之，无咎。','至临，无咎。','知临，大君之宜，吉。','敦临，吉无咎。'],
    xunkun:['童观，小人无咎，君子吝。','窥观，利女贞。','观我生，进退。','观国之光，利用宾于王。','观我生，君子无咎。','观其生，君子无咎。'],
    lizhen:['屦校灭趾，无咎。','噬肤灭鼻，无咎。','噬腊肉，遇毒，小吝，无咎。','噬干胏，得金矢，利艰贞，吉。','噬干肉，得黄金，贞厉，无咎。','何校灭耳，凶。'],
    genli:['贲其趾，舍车而徒。','贲其须。','贲如，濡如，永贞吉。','贲如，皤如，白马翰如。匪寇，婚媾。','贲于丘园，束帛戋戋，吝，终吉。','白贲，无咎。'],
    genkun:['剥床以足，蔑贞，凶。','剥床以辨，蔑贞，凶。','剥之，无咎。','剥床以肤，凶。','贯鱼，以宫人宠，无不利。','硕果不食，君子得舆，小人剥庐。'],
    kunzhen:['不远复，无祇悔，元吉。','休复，吉。','频复，厉，无咎。','中行独复。','敦复，无悔。','迷复，凶，有灾眚。用行师，终有大败。以其国君凶，至于十年不克征。'],
    qianzhen:['无妄，往吉。','不耕获，不菑畬，则利有攸往。','无妄之灾，或系之牛，行人之得，邑人之灾。','可贞，无咎。','无妄之疾，勿药有喜。','无妄，行有眚，无攸利。'],
    genqian:['有厉，利已。','舆说輹。','良马逐，利艰贞。曰闲舆卫，利有攸往。','童牛之牿，元吉。','豮豕之牙，吉。','何天之衢，亨。'],
    genzhen:['舍尔灵龟，观我朵颐，凶。','颠颐，拂经，于丘颐，征凶。','拂颐，贞凶，十年勿用，无攸利。','颠颐，吉。虎视眈眈，其欲逐逐，无咎。','拂经，居贞吉，不可涉大川。','由颐，厉吉，利涉大川。'],
    duixun:['藉用白茅，无咎。','枯杨生稊，老夫得其女妻，无不利。','栋桡，凶。','栋隆，吉，有它吝。','枯杨生华，老妇得其士夫，无咎无誉。','过涉灭顶，凶，无咎。'],
    kankan:['习坎，入于坎窞，凶。','坎有险，求小得。','来之坎坎，险且枕，入于坎窞，勿用。','樽酒簋贰，用缶，纳约自牖，终无咎。','坎不盈，祗既平，无咎。','系用徽纆，寘于丛棘，三岁不得，凶。'],
    lili:['履错然，敬之，无咎。','黄离，元吉。','日昃之离，不鼓缶而歌，则大耋之嗟，凶。','突如其来如，焚如，死如，弃如。','出涕沱若，戚嗟若，吉。','王用出征，有嘉，折首，获匪其丑，无咎。'],
    duigen:['咸其拇。','咸其腓，凶，居吉。','咸其股，执其随，往吝。','贞吉，悔亡。憧憧往来，朋从尔思。','咸其脢，无悔。','咸其辅颊舌。'],
    zhenxun:['浚恒，贞凶，无攸利。','悔亡。','不恒其德，或承之羞，贞吝。','田无禽。','恒其德，贞，妇人吉，夫子凶。','振恒，凶。'],
    qiangen:['遁尾，厉，勿用有攸往。','执之用黄牛之革，莫之胜说。','系遁，有疾厉，畜臣妾吉。','好遁，君子吉，小人否。','嘉遁，贞吉。','肥遁，无不利。'],
    zhenqian:['壮于趾，征凶，有孚。','贞吉。','小人用壮，君子用罔，贞厉。羝羊触藩，羸其角。','贞吉，悔亡。藩决不羸，壮于大舆之輹。','丧羊于易，无悔。','羝羊触藩，不能退，不能遂，无攸利，艰则吉。'],
    likun:['晋如，摧如，贞吉。罔孚，裕无咎。','晋如，愁如，贞吉。受兹介福，于其王母。','众允，悔亡。','晋如鼫鼠，贞厉。','悔亡，失得勿恤，往吉无不利。','晋其角，维用伐邑，厉吉无咎，贞吝。'],
    kunli:['明夷于飞，垂其翼。君子于行，三日不食。有攸往，主人有言。','明夷，夷于左股，用拯马壮，吉。','明夷于南狩，得其大首，不可疾贞。','入于左腹，获明夷之心，于出门庭。','箕子之明夷，利贞。','不明晦，初登于天，后入于地。'],
    xunli:['闲有家，悔亡。','无攸遂，在中馈，贞吉。','家人嗃嗃，悔厉吉。妇子嘻嘻，终吝。','富家，大吉。','王假有家，勿恤，吉。','有孚威如，终吉。'],
    lidui:['悔亡，丧马勿逐，自复。见恶人，无咎。','遇主于巷，无咎。','见舆曳，其牛掣，其人天且劓，无初有终。','睽孤，遇元夫，交孚，厉无咎。','悔亡，厥宗噬肤，往何咎。','睽孤，见豕负涂，载鬼一车。先张之弧，后说之弧。匪寇，婚媾。往遇雨则吉。'],
    kangen:['往蹇，来誉。','王臣蹇蹇，匪躬之故。','往蹇，来反。','往蹇，来连。','大蹇，朋来。','往蹇，来硕，吉，利见大人。'],
    zhenkan:['无咎。','田获三狐，得黄矢，贞吉。','负且乘，致寇至，贞吝。','解而拇，朋至斯孚。','君子维有解，吉，有孚于小人。','公用射隼于高墉之上，获之，无不利。'],
    gendui:['已事遄往，无咎，酌损之。','利贞，征凶，弗损益之。','三人行，则损一人；一人行，则得其友。','损其疾，使遄有喜，无咎。','或益之十朋之龟，弗克违，元吉。','弗损益之，无咎，贞吉，利有攸往，得臣无家。'],
    xunzhen:['利用为大作，元吉，无咎。','或益之十朋之龟，弗克违，永贞吉。王用享于帝，吉。','益之用凶事，无咎。有孚中行，告公用圭。','中行，告公从，利用为依迁国。','有孚惠心，勿问元吉。有孚惠我德。','莫益之，或击之，立心勿恒，凶。'],
    duiqian:['壮于前趾，往不胜，为咎。','惕号，莫夜有戎，勿恤。','壮于頄，有凶。君子夬夬，独行遇雨，若濡有愠，无咎。','臀无肤，其行次且。牵羊悔亡，闻言不信。','苋陆夬夬，中行无咎。','无号，终有凶。'],
    qianxun:['系于金柅，贞吉。有攸往，见凶。羸豕孚蹢躅。','包有鱼，无咎，不利宾。','臀无肤，其行次且，厉，无大咎。','包无鱼，起凶。','以杞包瓜，含章，有陨自天。','姤其角，吝，无咎。'],
    duikun:['有孚不终，乃乱乃萃。若号，一握为笑，勿恤，往无咎。','引吉，无咎，孚乃利用禴。','萃如，嗟如，无攸利。往无咎，小吝。','大吉，无咎。','萃有位，无咎。匪孚，元永贞，悔亡。','赍咨涕洟，无咎。'],
    kunxun:['允升，大吉。','孚乃利用禴，无咎。','升虚邑。','王用亨于岐山，吉无咎。','贞吉，升阶。','冥升，利于不息之贞。'],
    duikan:['臀困于株木，入于幽谷，三岁不觌。','困于酒食，朱绂方来，利用亨祀。征凶，无咎。','困于石，据于蒺藜，入于其宫，不见其妻，凶。','来徐徐，困于金车，吝，有终。','劓刖，困于赤绂，乃徐有说，利用祭祀。','困于葛藟，于臲卼，曰动悔。有悔，征吉。'],
    kanxun:['井泥不食，旧井无禽。','井谷射鲋，瓮敝漏。','井渫不食，为我心恻，可用汲。王明，并受其福。','井甃，无咎。','井冽，寒泉食。','井收勿幕，有孚元吉。'],
    duili:['巩用黄牛之革。','己日乃革之，征吉，无咎。','征凶，贞厉。革言三就，有孚。','悔亡，有孚改命，吉。','大人虎变，未观有孚。','君子豹变，小人革面。征凶，居贞吉。'],
    lixun:['鼎颠趾，利出否，得妾以其子，无咎。','鼎有实，我仇有疾，不我能即，吉。','鼎耳革，其行塞，雉膏不食。方雨亏悔，终吉。','鼎折足，覆公餗，其形渥，凶。','鼎黄耳金铉，利贞。','鼎玉铉，大吉，无不利。'],
    zhenzhen:['震来虩虩，后笑言哑哑，吉。','震来厉，亿丧贝，跻于九陵。勿逐，七日得。','震苏苏，震行无眚。','震遂泥。','震往来厉，亿无丧，有事。','震索索，视矍矍，征凶。震不于其躬，于其邻，无咎。婚媾有言。'],
    gengen:['艮其趾，无咎，利永贞。','艮其腓，不拯其随，其心不快。','艮其限，列其夤，厉薰心。','艮其身，无咎。','艮其辅，言有序，悔亡。','敦艮，吉。'],
    xungen:['鸿渐于干，小子厉，有言，无咎。','鸿渐于磐，饮食衎衎，吉。','鸿渐于陆，夫征不复，妇孕不育，凶，利御寇。','鸿渐于木，或得其桷，无咎。','鸿渐于陵，妇三岁不孕，终莫之胜，吉。','鸿渐于陆，其羽可用为仪，吉。'],
    zhendui:['归妹以娣，跛能履，征吉。','眇能视，利幽人之贞。','归妹以须，反归以娣。','归妹愆期，迟归有时。','帝乙归妹，其君之袂，不如其娣之袂良，月几望，吉。','女承筐无实，士刲羊无血，无攸利。'],
    zhenli:['遇其配主，虽旬无咎，往有尚。','丰其蔀，日中见斗，往得疑疾，有孚发若，吉。','丰其沛，日中见沬，折其右肱，无咎。','丰其蔀，日中见斗，遇其夷主，吉。','来章，有庆誉，吉。','丰其屋，蔀其家，窥其户，阒其无人，三岁不觌，凶。'],
    ligen:['旅琐琐，斯其所取灾。','旅即次，怀其资，得童仆贞。','旅焚其次，丧其童仆，贞厉。','旅于处，得其资斧，我心不快。','射雉一矢亡，终以誉命。','鸟焚其巢，旅人先笑后号啕。丧牛于易，凶。'],
    xunxun:['进退，利武人之贞。','巽在床下，用史巫纷若，吉无咎。','频巽，吝。','悔亡，田获三品。','贞吉，悔亡，无不利。无初有终。先庚三日，后庚三日，吉。','巽在床下，丧其资斧，贞凶。'],
    duidui:['和兑，吉。','孚兑，吉，悔亡。','来兑，凶。','商兑，未宁，介疾有喜。','孚于剥，有厉。','引兑。'],
    xunkan:['用拯马壮，吉。','涣奔其机，悔亡。','涣其躬，无悔。','涣其群，元吉。涣有丘，匪夷所思。','涣汗其大号，涣王居，无咎。','涣其血，去逖出，无咎。'],
    kandui:['不出户庭，无咎。','不出门庭，凶。','不节若，则嗟若，无咎。','安节，亨。','甘节，吉，往有尚。','苦节，贞凶，悔亡。'],
    xundui:['虞吉，有它不燕。','鸣鹤在阴，其子和之。我有好爵，吾与尔靡之。','得敌，或鼓或罢，或泣或歌。','月几望，马匹亡，无咎。','有孚挛如，无咎。','翰音登于天，贞凶。'],
    zhengen:['飞鸟以凶。','不及其君，遇其臣，无咎。','弗过防之，从或戕之，凶。','无咎，弗过遇之。往厉必戒，勿用永贞。','密云不雨，自我西郊。公弋取彼在穴。','弗遇过之，飞鸟离之，凶，是谓灾眚。'],
    kanli:['曳其轮，濡其尾，无咎。','妇丧其茀，勿逐，七日得。','高宗伐鬼方，三年克之，小人勿用。','繻有衣袽，终日戒。','东邻杀牛，不如西邻之禴祭，实受其福。','濡其首，厉。'],
    likan:['濡其尾，吝。','曳其轮，贞吉。','未济，征凶，利涉大川。','贞吉，悔亡。震用伐鬼方，三年有赏于大国。','贞吉，无悔。君子之光，有孚，吉。','有孚于饮酒，无咎。濡其首，有孚失是。']
  };

  // 生成9-64象
  for (let i = 0; i < standardOrderUpperLower.length; i++) {
    const [upper, lower] = standardOrderUpperLower[i];
    const key = upper + lower;
    const name = dualNames[key];
    if (!name) { console.error('Missing name for', key); continue; }
    const data = guaData9to64[key];
    if (!data) { console.error('Missing data for', key); continue; }
    const yaoArr = generateYao(upper, lower);
    ALL_GUA.push({
      id: i + 9,
      name: name,
      shortName: shortNameMap[name] || name.slice(-1),
      yao: yaoArr,
      upper: upper,
      lower: lower,
      guaCi: data.guaCi,
      tuanZhuan: data.tuanZhuan,
      xiangZhuan: data.xiangZhuan,
      coreMeaning: data.coreMeaning,
      fortuneLevel: data.fortuneLevel,
      actionAdvice: data.actionAdvice,
      yaoCi: makeDefaultYaoCi(yaoArr, name, YAO_CI_TEXTS[key]),
      imageInterp: data.imageInterp || [{icon:'☯️',text:`${name}象象，详见象辞义理`,cat:'all'}],
      historyStories: []
    });
  }
})();

// ========== 六壬小助手数据 ==========
const LIUREN_DATA = [
  {
    index: 0, name: '大安', jixiong: 'good',
    fortune: '大吉', color: '#4caf50',
    shortInterp: '平安吉祥，诸事顺利',
    fullInterp: '大安为吉象，主事体安稳，百事吉昌。凡谋为皆可成就，静守安康，不动则吉。',
    meaning: '大安属木，为青龙吉神，主百事吉昌，谋为皆就，静守安康。失物在屋，行人未动，病者无妨，求财可得。',
    poem: '大安事事昌，求谋在东方，失物去不远，宅舍保安康。行人身未动，病者主无妨，将军回田野，仔细更推详。',
    judgment: '吉。诸事安稳，静守则吉。失物在近处，行人未动身，问病无妨，求财东方有利。不宜妄动，待时而发。',
    niShiJie: '大安就是大约一个礼拜左右，你会看到一个好的结果。平安吉祥，诸事顺利。',
    yingQi: '约一周左右（7日内）可见结果',
    suitable: '日常百事、出行平安、等待消息、求财谋事、问病无妨',
    advice: '此事安稳，无需多虑，静待时机，静守则吉。出行平安，谋事可成，失物在近处，病人无妨。'
  },
  {
    index: 1, name: '留连', jixiong: 'bad',
    fortune: '小凶', color: '#ffc107',
    shortInterp: '事情停滞，拖延纠缠',
    fullInterp: '留连为凶象，主事有牵连，迟滞不前。凡事拖延难决，难以速了，此时不可妄动。',
    meaning: '留连属水，为玄武勾陈，主事有阻滞，牵连难解。失物在远方，行人未归，病者缠绵，求财不利。',
    poem: '留连事难成，求谋日未明，官事凡宜缓，去者未回程。失物南方见，急讨方心称，更须防口舌，人口且平平。',
    judgment: '凶。事有拖延，难有进展。失物南方可寻，行人未归，问病缠绵，求财不利。不宜主动，防口舌是非。',
    niShiJie: '留连代表事情停滞不前啊，此行不利！需要谨慎行事，暂时不要动。',
    yingQi: '迟缓无定期，拖延日久',
    suitable: '不宜谋事、不宜出行、不宜求财——暂宜守旧，等待时机',
    advice: '此事暂时停滞，难有进展。不宜主动出击，宜静不宜动，防止被人牵连。等待时机好转再行动。'
  },
  {
    index: 2, name: '速喜', jixiong: 'good',
    fortune: '大吉', color: '#00f5ff',
    shortInterp: '立竿见影，喜事将至',
    fullInterp: '速喜为吉象，主喜事速至，消息立到。凡谋为皆快，即刻便有结果，失物可寻。',
    meaning: '速喜属火，为朱雀吉神，主喜事速至，消息即来。失物即刻可见，行人立至，问病即愈，求财速得。',
    poem: '速喜喜来临，求财向南行，失物申未午，逢人路上寻。官事有福德，病者无祸侵，田宅六畜吉，行人有信音。',
    judgment: '吉。喜事即刻到来，消息马上就到。失物速寻可得（申未午日时），行人有信，求财南方有利，病者无妨。',
    niShiJie: '速喜是立竿见影，马上看到结果，用在找寻东西，失落东西，或者找重要文件、掉钱。',
    yingQi: '即刻、当日、三日内必应',
    suitable: '找寻失物、文件、钱财、消息即至、求财即得、行人即至、喜事临门',
    advice: '此事即刻有结果，喜事将至。失物速寻可得，求财即有，消息马上就到。赶紧行动，机不可失。'
  },
  {
    index: 3, name: '赤口', jixiong: 'bad',
    fortune: '大凶', color: '#f44336',
    shortInterp: '是非口舌，小人破财',
    fullInterp: '赤口为凶象，主是非口舌，小人侵害，破财之灾。凡事宜谨慎，防与人争执，防财物损失。',
    meaning: '赤口属金，为白虎凶神，主口舌是非，官讼破财。失物不见，行人有灾，病者加重，求财有失。',
    poem: '赤口主口舌，官非切宜防，失物速速讨，行人有惊慌。六畜多作怪，病者出西方，更须防咀咒，诚恐染瘟皇。',
    judgment: '大凶。口舌是非难免，官讼宜和解。失物难寻，行人有惊恐，问病危险（西方求医），求财不利，防小人暗算。',
    niShiJie: '赤口代表有第三者介入，有小人窃财，是非有人为的因素。要防小人，防口舌是非。',
    yingQi: '口舌是非即时爆发',
    suitable: '防小人、防破财、防官非口舌、不宜争讼、不宜合伙',
    advice: '此事有小人作祟，是非口舌难免。谨防破财，不宜与人争执，不宜签约合伙，慎言慎行。'
  },
  {
    index: 4, name: '小吉', jixiong: 'good',
    fortune: '小吉', color: '#8bc34a',
    shortInterp: '吉祥顺利，待时有成',
    fullInterp: '小吉为吉象，主凡事吉利，小有成就。虽不是大吉大利，但谋事可成，需耐心等待。',
    meaning: '小吉属木，为六合吉神，主和合吉利，谋事可成。失物在坤方（西南），行人将至，病者祈福，求财有利。',
    poem: '小吉最吉昌，路上好商量，阴人来报喜，失物在坤方。行人即便至，交关甚是强，凡事皆和合，病者叩穹苍。',
    judgment: '吉。和合吉利，贵人相助。失物西南方可寻，行人即将到来，问病需祈福，凡事和合可成，合作有利。',
    niShiJie: '小吉大概两个礼拜会看到一个好的结果。吉祥顺利，但需要等待。',
    yingQi: '约两周左右（14日内）可见好结果',
    suitable: '谋事、求财、婚姻、等人来、合作和合、小病无妨',
    advice: '此事吉利，虽需等待一段时间，但终有好结果。耐心等候，和合可成，求财有利，婚姻美满。'
  },
  {
    index: 5, name: '空亡', jixiong: 'bad',
    fortune: '大凶', color: '#9c27b0',
    shortInterp: '事情难成，可以断念',
    fullInterp: '空亡为大凶象，主事无实迹，所求不得，音信全无。凡事宜止，不宜强求，强求反受其害。',
    meaning: '空亡属土，为勾陈凶神，主事无实迹，所求不得。失物不见，行人无信，病者难愈，求财无得。',
    poem: '空亡事不长，阴人多乖张，求财无利益，行人有灾殃。失物寻不见，官事有刑伤，病人逢暗鬼，禳解保安康。',
    judgment: '大凶。诸事不利，所求难得。失物永不见，行人有灾殃，问病凶险（需祈禳），求财无利，官讼有刑伤。',
    niShiJie: '空亡就是你不用看了，你可以断念了。算过以后不要重复念头去算第二次，反而会害到你自己。',
    yingQi: '不成之象，无应期',
    suitable: '大事不宜、求财不得、寻人不见、出行不利、病难速愈——宜断念放弃',
    advice: '此事难成，音信全无，可以断念。问了就要听，不要重复再观。该放弃时则放弃，另寻他路方为上策。'
  }
];

// ========== 时辰数据 ==========
const SHICHEN_LIST = [
  { zhi: '子', name: '子时', time: '23:00-01:00' },
  { zhi: '丑', name: '丑时', time: '01:00-03:00' },
  { zhi: '寅', name: '寅时', time: '03:00-05:00' },
  { zhi: '卯', name: '卯时', time: '05:00-07:00' },
  { zhi: '辰', name: '辰时', time: '07:00-09:00' },
  { zhi: '巳', name: '巳时', time: '09:00-11:00' },
  { zhi: '午', name: '午时', time: '11:00-13:00' },
  { zhi: '未', name: '未时', time: '13:00-15:00' },
  { zhi: '申', name: '申时', time: '15:00-17:00' },
  { zhi: '酉', name: '酉时', time: '17:00-19:00' },
  { zhi: '戌', name: '戌时', time: '19:00-21:00' },
  { zhi: '亥', name: '亥时', time: '21:00-23:00' }
];

// ========== 象象查询函数 ==========
// 根据六爻数组查找对应象象
// yao: [初爻,二爻,三爻,四爻,五爻,上爻]，1=阳，0=阴
function getGuaByYao(yao) {
  return ALL_GUA.find(g => {
    for (let i = 0; i < 6; i++) {
      if (g.yao[i] !== yao[i]) return false;
    }
    return true;
  }) || ALL_GUA[0];
}

// 获取变象：动爻阴阳互变后查询
function getChangingGua(yao, changingYao) {
  const changedYao = [...yao];
  const hasChangingLines = changingYao.some(c => c);
  if (!hasChangingLines) return null;
  for (let i = 0; i < 6; i++) {
    if (changingYao[i]) changedYao[i] = 1 - changedYao[i];
  }
  return getGuaByYao(changedYao);
}

// ========== 吉凶等级辅助函数 ==========
function getFortuneClass(level) {
  const map = {
    '大吉': 'fortune-daji',
    '吉': 'fortune-ji',
    '平': 'fortune-ping',
    '凶': 'fortune-xiong',
    '大凶': 'fortune-daxiong'
  };
  return map[level] || 'fortune-ping';
}

function getFortuneEmoji(level) {
  const map = { '大吉':'🌟', '吉':'✅', '平':'⚖️', '凶':'⚠️', '大凶':'⛔' };
  return map[level] || '⚖️';
}

function getFortuneDesc(level) {
  const map = {
    '大吉': '诸事顺遂，大吉大利，可积极进取',
    '吉': '事情顺利，谋事可成，量力而行',
    '平': '吉凶参半，守正则吉，妄动则凶',
    '凶': '事有阻碍，宜守不宜进，谨慎行事',
    '大凶': '诸事不利，宜静不宜动，当断则断'
  };
  return map[level] || '';
}

module.exports = { ALL_GUA, LIUREN_DATA, SHICHEN_LIST, getGuaByYao, getChangingGua, getFortuneClass, getFortuneEmoji, getFortuneDesc };

