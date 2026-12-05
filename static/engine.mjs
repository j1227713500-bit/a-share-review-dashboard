export const SORTS = [
  ['firstLimit', '首次涨停'], ['lastLimit', '最后涨停'], ['amount', '成交额'],
  ['floatCap', '自由流通市值'], ['floatRatio', '自由流通股占比'], ['price', '收盘价'], ['sealRatio', '封成比'], ['name', '名称'],
];
export const THEME_SORTS = [['manual','手动顺序'],['total','全天总数'],['early','早盘数量'],['late','午盘数量'],['balance','午－早']];
export const PALETTE = ['#5168c9', '#b66586', '#43948d', '#b18039', '#8b6ec0', '#467da6', '#af6854', '#6d8b43'];
export const normalizeName = name => String(name).normalize('NFKC').replace(/\s+/g,'');
export const normalizeTheme = theme => String(theme || '').normalize('NFKC').replace(/[\u00ad\u200b\u2060\ufeff]/g,'').trim().replace(/\s+/g,' ');
export const themeKey = theme => normalizeTheme(theme).replace(/\s+/g,'').replace(/[‐‑‒–—―−]/g,'-').toLowerCase();
const THEME_FAMILIES = [
  ['无人驾驶','无人驾驶汽车类','无人驾驶汽车产业链','智能驾驶','智驾'],
  ['消费','新型消费','内需消费','内循环消费','消费品'],
  ['低价超跌','低价,超跌','低价-超跌','超跌低价'],
  ['低价','低价股'],
  ['PCB','PCB概念','电路板','印刷电路板'], ['人工智能','人工智能相关','人工智能产业链','AI','AI相关','AI产业链'],
  ['AI应用','人工智能应用','应用'], ['AI算力','AI算力相关','人工智能算力相关'],
  ['算力','算力相关','算力-其他','科技-算力产业链'], ['5G','5G通讯','通信5G'], ['6G'],
  ['芯片','芯片产业链','芯片相关','芯片类','芯片半导体','半导体产业链','科技-芯片半导体'],
  ['光刻机','光刻机,光刻胶','光刻机光刻胶','光刻机芯片','芯片光刻机'],
  ['光刻胶','光刻胶芯片'],
  ['农业','农业产业链','农业产业链-农业','农业产业链-畜牧','畜牧','畜牧业','农牧','猪肉'],
  ['农机','农业产业链-农机'],
  ['化工','化工-组合类','化工组合类','化工组合','化工类'],
  ['算力芯片','算力-芯片'],
  ['算力电源','算力-电源'], ['算力发电机','算力-发电机'],
  ['机器人概念','机器人','机器人产业链','智能(机器人)经济','汽车人'],
  ['低空经济','低空','低空飞行','低空飞行器','江苏低空'], ['商业航天','航天商业'],
  ['车路云','车路云相关'], ['锂电池','锂电'], ['固态电池','固态'],
  ['光伏','光伏相关'], ['绿电','绿色电力'], ['电力','电力相关'],
  ['电网','电网设备','电网电气','智能电网','电网装备','智能电网设备'],
  ['天然气','天燃气','燃气'],
  ['家电','消费家电','消费-家电'], ['食品消费','消费食品','消费-食品','国内消费-食品','内需消费食品'],
  ['零售','零售消费','消费-零售','消费零售','国内消费-零售','内需消费零售'], ['食品饮料','食品饮料类'],
  ['传媒','文化传媒','内需消费传媒'], ['传媒游戏','游戏传媒'],
  ['金融','金融概念','金融相关','泛金融','类金融'], ['证券','券商','证券类'], ['参股证券','参股券商'],
  ['化债概念','化债'], ['地产链','房地产','房地产相关','房地产方向','地产','地产类','内需-房地产相关'],
  ['基础建设','基建','基建类','基建相关'],
  ['医药','医药类','药业'], ['体育','体育产业'], ['金刚石概念','金刚石','培育钻石'],
  ['华为概念','华为','华为相关','华为产业链'], ['鸿蒙','华为鸿蒙概念','华为鸿蒙','鸿蒙系统'],
  ['字节概念','字节','字节跳动'], ['阿里AI','阿里系AI'],
  ['阿里巴巴','阿里巴巴相关'], ['智谱AI','智谱'], ['Kimi','Kimi概念'],
  ['华为海思','华为海思芯片'], ['华为算力','算力-华为'],
  ['英伟达算力硬件','算力-英伟达派系硬件'], ['摩尔线程','芯片-摩尔线程'], ['GPU','芯片gpu'],
  ['玻璃基板封装','玻璃基板封装芯片'],
  ['海洋经济','海洋','海洋题材'], ['消费电子','科技-消费电子'],
  ['端侧AI','端测AI'], ['深地科技','深地'], ['AI智能体','智能体'],
  ['国产算力','算力-国产算力'], ['卫星通信','卫星通讯'],
  ['工业母机','工业母鸡'], ['汽车零部件','汽配'], ['民爆','民用爆破','西部民爆'],
  ['汽车产业链','汽车类'], ['充电桩','汽车充电'], ['换电','汽车换电','换电站'],
  ['互联网金融','互金'], ['股权转让','股转'], ['造纸','纸业'], ['铝','铝业','金属铝'],
  ['虚拟现实','虚拟现实VR','VR'], ['钠离子电池','钠电池'],
  ['电算协同','算电协同','算电'], ['首发经济','首发消费'], ['财税信息化','财税数字化','财税软件'],
  ['DeepSeek','DS','DS软件','DS软件_大模型','DeepSeek合作'], ['海峡两岸','海峡','海峡气氛组'],
  ['AI传媒','传媒AI','传媒人工智能','传媒AI应用'],
  ['稀土','稀土有色','有色稀土','稀土金属','金属稀土'],
  ['三胎','消费-三胎','内需消费三胎','多胎','生育概念'],
  ['外贸','外销','外贸跨境','跨境外销','外销跨境','跨境'],
  ['电商','电商平台','电子商务','互联网电商','在线电商','消费-电商'],
  ['酿酒','消费-酒业'], ['乳业','消费-乳业'], ['冰雪产业','消费-冰雪'],
  ['家装','装修'], ['文创','文创产品'], ['犒赏经济','稿赏经济','犒赏消费'],
  ['水产品','鱼'], ['有色金属','金属','有色资源'], ['铜','金属铜'],
  ['油气','油','石油','石油天然气','油气延伸'], ['航运','海运'], ['线缆','电缆电线'], ['仪器仪表','仪表仪器'], ['电气设备','电气'],
  ['算力租赁','国产算力租赁'], ['英伟达产业链','英伟达科技类'],
  ['猴痘','猴痘病毒防治','猴痘病毒治疗'], ['干细胞再生医学','再生医学'],
  ['三季报增长','三季报业绩增长'], ['摘帽','ST摘帽'],
  ['达字辈','达'], ['华字辈','华'], ['统一','统一题材'],
  ['产业转移','四川产业转移','外围事件-经济发展转移'],
  ['军工','外围事件-军工'], ['化妆品','内需消费化妆品'], ['旅游','内需旅游'],
  ['跨境物流','物流跨境'],
  ['国资委','上海国资','上海国资委','湖北国资委'],
  ['铁路','新疆铁路'], ['水电站','西藏水电站'],
  ['足球','江苏足球'], ['纺织','浙江纺织'],
  ['AI+'], ['AIPC'], ['CPO'], ['RWA'], ['eSIM'],
];
const THEME_ALIASES = new Map(THEME_FAMILIES.flatMap(([main,...aliases]) => [main,...aliases].map(theme => [themeKey(theme),main])));
export const canonicalTheme = theme => THEME_ALIASES.get(themeKey(theme)) || theme;
export const isSoloGroup = theme => /^(?:(?:其余|其他|剩余)(?:形式)?独苗(?:形式)?|独苗形式)$/.test(themeKey(theme));

const THEME_COMBINATIONS = new Map(Object.entries({
  '芯片以及电路板': ['芯片', 'PCB'],
  '汽配以及机器人': ['汽车零部件', '机器人概念'],
  '油气以及延伸化工': ['油气', '化工'],
  '算力租赁以及应用': ['算力租赁', '算力应用'],
  '新型工业化以及工业母机减速器机器人': ['新型工业化', '工业母机', '减速器', '机器人概念'],
  '智谱AI与传媒游戏': ['智谱AI', '传媒游戏'],
  '医药和脑机': ['医药', '脑机接口'],
  '英伟达算力与配套核电': ['英伟达算力', '核电'],
  '电力及电网设备': ['电力', '电网设备'],
  '电力电网': ['电力', '电网'],
  '电网电力': ['电力', '电网'],
  '新能源电力': ['新能源', '电力'],
  '绿电光伏': ['绿电', '光伏'],
  '光伏绿电': ['光伏', '绿电'],
  '绿电碳中和': ['绿电', '碳中和'],
  '碳中和新能源': ['碳中和', '新能源'],
  '煤炭地热': ['煤炭', '地热'],
  '光伏风电': ['光伏', '风电'],
  '风光储': ['风电', '光伏', '储能'],
  '风光储相关绿电': ['风电', '光伏', '储能', '绿电'],
  '风光储锂': ['风电', '光伏', '储能', '锂电池'],
  '新能源风光锂': ['新能源', '风电', '光伏', '锂电池'],
  '风光新能源': ['风电', '光伏', '新能源'],
  '光储': ['光伏', '储能'],
  '光伏储能': ['光伏', '储能'],
  '储能光伏': ['光伏', '储能'],
  '锂电光伏': ['锂电池', '光伏'],
  '锂电储能': ['锂电池', '储能'],
  '锂电池固态电池': ['锂电池', '固态电池'],
  '算力电网': ['算力', '电网'],
  '电网充电桩': ['电网', '充电桩'],
  '充电桩智能电网': ['充电桩', '智能电网'],
  '算力-液冷': ['算力', '液冷'],
  '算力-液冷服务器': ['算力', '液冷服务器'],
  '算力-芯片PCB': ['算力', '芯片', 'PCB'],
  '算力-电子布铜箔PCB': ['算力', '电子布', '铜箔', 'PCB'],
  '算力-pcbcpo交换机': ['算力', 'PCB', 'CPO', '交换机'],
  '数字政务财税软件': ['数字政务', '财税信息化'],
  'DS算力': ['DeepSeek', '算力'],
  'DS应用': ['DeepSeek', 'AI应用'],
  '科技-国产软件,华为鸿蒙,华为鲲鹏': ['国产软件', '鸿蒙', '华为鲲鹏'],
  '纺织外销': ['纺织', '外贸'],
  '传媒,文生视频': ['传媒', '文生视频'],
  '医药,生物科技': ['医药', '生物科技'],
  '华为鸿蒙,鲲鹏': ['华为鸿蒙', '华为鲲鹏'],
  '家电,家装': ['家电', '家装'],
  '干细胞再升医学,医药': ['干细胞再生医学', '医药'],
  '新冠治疗,医药': ['新冠治疗', '医药'],
  '智能交通,无人驾驶': ['智能交通', '无人驾驶'],
  '统一,军工': ['统一', '军工'],
  '维生素,医药': ['维生素', '医药'],
  '重组,股转': ['并购重组', '股权转让'],
  '鸿蒙,国产操作系统': ['鸿蒙', '国产操作系统'],
  '房地产基建': ['地产链', '基础建设'],
  '基建房地产': ['地产链', '基础建设'],
  '地产基建': ['地产链', '基础建设'],
  '地产基建类': ['地产链', '基础建设'],
  '房地产基建类': ['地产链', '基础建设'],
  '房地产基建化债': ['地产链', '基础建设', '化债概念'],
  '房地产化债': ['地产链', '化债概念'],
  '基建化债': ['基础建设', '化债概念'],
  '化债基建': ['化债概念', '基础建设'],
  '国企改革,重组': ['国企改革', '并购重组'],
  '国企改革重组': ['国企改革', '并购重组'],
  '股转重组': ['股权转让', '并购重组'],
  '股转重组预期': ['股权转让', '并购重组'],
  '军工低空经济': ['军工', '低空经济'],
  '军工低空': ['军工', '低空经济'],
  '金融稳定币': ['金融', '稳定币'],
  '港口航运': ['港口', '航运'],
  '航运物流': ['航运', '物流'],
  '大飞机军工': ['大飞机', '军工'],
  '商业航天低空飞行': ['商业航天', '低空经济'],
  '苹果概念消费电子': ['苹果概念', '消费电子'],
  '黄金白银': ['黄金', '白银'],
  '金银': ['黄金', '白银'],
  '黄金白银有色': ['黄金', '白银', '有色金属'],
  '黄金有色': ['黄金', '有色金属'],
  '化工-锂电': ['化工', '锂电池'],
  '化工-锂电池类': ['化工', '锂电池'],
  '化工锂电': ['化工', '锂电池'],
  '内需-化工民爆': ['化工', '民爆'],
  '化工纺织': ['化工', '纺织'],
  '化纤化工': ['化工', '化纤'],
  '有色化工': ['有色金属', '化工'],
  '油气化工': ['油气', '化工'],
  '汽车产业链化工类': ['汽车产业链', '化工'],
  '科技类化工': ['化工'],
  '深圳本地股科技股': ['科技'],
  // Computing, communications, and sectors joined with a catalyst.
  '无人驾驶车路云': ['无人驾驶', '车路云'],
  '无人驾驶物流': ['无人驾驶', '物流'],
  '无人驾驶网约车': ['无人驾驶', '网约车'],
  '汽车产业链(包含车路云)': ['汽车产业链', '车路云'],
  '华为汽车智能驾驶': ['华为汽车', '无人驾驶'],
  '汽车机器人': ['汽车产业链', '机器人概念'],
  '机器人神经元': ['机器人概念', '神经元'],
  '数控机器人': ['数控', '机器人概念'],
  '信创人工智能': ['信创', '人工智能'],
  '网络安全信创国产软件': ['网络安全', '信创', '国产软件'],
  '通信网络安全': ['通信', '网络安全'],
  '通信光纤': ['通信', '光纤'],
  '通信算力': ['通信', '算力'],
  '通信算力类': ['通信', '算力'],
  '算力-通信': ['算力', '通信'],
  '航天卫星': ['航天', '卫星'],
  '卫星航天': ['卫星', '航天'],
  '航天通信': ['航天', '通信'],
  '航天星链': ['航天', '星链'],
  '消费电子VR': ['消费电子', '虚拟现实'],
  '消费电子眼镜': ['消费电子', 'AI眼镜'],
  '消费电子(空中成像)': ['消费电子', '空中成像'],
  'VR元宇宙': ['虚拟现实', '元宇宙'],
  '算力-数据中心': ['算力', '数据中心'],
  '算力-燃气轮机': ['算力', '燃气轮机'],
  '算力-SOFC': ['算力', 'SOFC电池'],
  '算力-发电机电源': ['算力发电机', '算力电源'],
  '华为算力相关重组类': ['华为算力', '并购重组'],
  '科技-重组芯片': ['芯片', '并购重组'],
  '芯片半导体重组类': ['芯片', '并购重组'],
  '芯片重组': ['芯片', '并购重组'],
  '芯片先进封装铜箔': ['芯片', '先进封装', '铜箔'],
  '光刻胶反制': ['光刻胶', '反制'],
  '重组芯片预期': ['芯片', '重组预期'],
  '十五五规划(量子深地航天)': ['十五五规划', '量子科技', '深地科技', '航天'],
  '稳定币RWA': ['稳定币', 'RWA'],
  'RWA稳定币': ['RWA', '稳定币'],
  '算力RWA': ['算力', 'RWA'],
  'RWA光储': ['RWA', '光伏', '储能'],
  // Energy, industrial supply chains, infrastructure, and upgrade policy.
  '石油石化': ['石油', '石油化工'],
  '电光储': ['电力', '光伏', '储能'],
  '光储电': ['光伏', '储能', '电力'],
  '中国能源转型(风光储氢电网)': ['风电', '光伏', '储能', '氢能源', '电网'],
  '充换电': ['充电桩', '换电'],
  '农药化肥': ['农药', '化肥'],
  '化肥农业': ['化肥', '农业'],
  '锂电氟化工': ['锂电池', '氟化工'],
  '充电桩电气': ['充电桩', '电气设备'],
  '电阻电容': ['电阻', '电容'],
  '有色出口': ['有色金属', '外贸'],
  '水务环保': ['水务', '环保'],
  '水利基建': ['水利', '基础建设'],
  '高铁建筑工程': ['高铁', '基础建设'],
  '轨道交通物流': ['轨道交通', '物流'],
  '港口物流': ['港口', '物流'],
  '兵企汽配': ['军工', '汽车零部件'],
  '设备更新-家电': ['设备更新', '家电'],
  '设备更新-农机': ['设备更新', '农机'],
  '设备更新-汽车固废拆解': ['设备更新', '汽车拆解', '固废处理'],
  '设备更新-新型工业化': ['设备更新', '新型工业化'],
  '设备更新-整车重卡': ['设备更新', '汽车整车', '重卡'],
  // Consumer segments, external trade, and market context.
  '基建家居': ['基础建设', '家居'],
  '基建装修': ['基础建设', '家装'],
  '房地产装修': ['地产链', '家装'],
  '装修家居': ['家装', '家居'],
  '家居纺织': ['家居', '纺织'],
  '家居外销': ['家居', '外贸'],
  '互联网营销电商': ['互联网营销', '电商'],
  '广告电商': ['广告营销', '电商'],
  '零售电商': ['零售', '电商'],
  '零售免税': ['零售', '免税'],
  '电商外贸': ['电商', '外贸'],
  '外贸电商': ['外贸', '电商'],
  '外贸-跨境电商': ['外贸', '跨境电商'],
  '外销-跨境电商': ['外贸', '跨境电商'],
  '外贸-物流港口': ['外贸', '物流', '港口'],
  '外贸物流': ['外贸', '物流'],
  '外贸支付': ['外贸', '跨境支付'],
  '外销-客车': ['外贸', '客车'],
  '跨境电商平台经济': ['跨境电商', '平台经济'],
  '微店电商': ['微店', '电商'],
  '纺织电商': ['纺织', '电商'],
  '消费-纺织电商': ['纺织', '电商'],
  '酿酒饮料': ['酿酒', '饮料'],
  '文创谷子': ['文创', '谷子经济'],
  '犒赏纺织': ['犒赏经济', '纺织'],
  '传媒小红书': ['传媒', '小红书'],
  '小红书传媒营销': ['小红书', '传媒', '广告营销'],
  '小红书家居': ['小红书', '家居'],
  '小红书旅游': ['小红书', '旅游'],
  '小红书食品': ['小红书', '食品'],
  '小红书营销': ['小红书', '广告营销'],
  '一带一路基建': ['一带一路', '基础建设'],
  '一带一路外贸': ['一带一路', '外贸'],
  '一带一路物流': ['一带一路', '物流'],
  '带路物流': ['一带一路', '物流'],
  '贸易战外贸': ['贸易战', '外贸'],
  '贸易战物流': ['贸易战', '物流'],
  '贸易战农业': ['贸易战', '农业'],
  '贸易战跨境支付': ['贸易战', '跨境支付'],
  '贸易战之国产软件': ['贸易战', '国产软件'],
  '贸易战之机器人': ['贸易战', '机器人概念'],
  '贸易战之芯片半导体': ['贸易战', '芯片'],
  '贸易战之新能源无人驾驶': ['贸易战', '新能源', '无人驾驶'],
  '贸易战之一带一路高铁': ['贸易战', '一带一路', '高铁'],
  '流感医药避险': ['流感', '医药', '避险'],
  '医药零售': ['医药', '零售'],
  '化妆品抗衰老': ['化妆品', '抗衰老'],
  '牙齿骨科': ['口腔医疗', '骨科'],
  '区块链比特币': ['区块链', '比特币'],
  '国企重组': ['国有企业', '并购重组'],
  '金融重组类': ['金融', '并购重组'],
  '国资金融市值管理': ['国资', '金融', '市值管理'],
  '国资委重组预期': ['国资委', '重组预期'],
  '低价房地产': ['低价', '地产链'],
  '低价光伏': ['低价', '光伏'],
  '低价亏损超跌': ['低价超跌', '亏损'],
  '低价亏损微盘': ['低价微盘', '亏损'],
  '超跌微盘': ['超跌', '微盘'],
  '抱团反包': ['抱团', '反包'],
  '重组反抽': ['并购重组', '反抽'],
  '老龙二波': ['老龙', '二波'],
  '白酒借壳': ['白酒', '借壳'],
  '房地产反抽': ['地产链'],
  '证券复牌': ['证券'],
  '兵器国资重组': ['军工','国资'],
  '兵工厂重组': ['军工'],
  'PCB电子布': ['PCB','电子布'],
  '电子布PCB': ['电子布','PCB'],
  'AI老油条': ['人工智能'],
}).map(([name,parts]) => [themeKey(name),parts]));
const KNOWN_THEME_PARTS = new Set([...THEME_ALIASES.keys(), ...[...THEME_COMBINATIONS.values()].flat().map(themeKey)]);
const LIST_SEPARATORS = /^(?:以及|\s+(?:及|与|和)\s+|[、+,;|&])$/;
const COMPACT_SEPARATORS = /^[-‐‑‒–—―−/:及与和]$/;
const OPEN_BRACKETS = new Set(['(', '[', '【', '{', '《', '「', '『']);
const CLOSE_BRACKETS = new Set([')', ']', '】', '}', '》', '」', '』']);
const splitThemeCache = new Map();
const titleResolvers = new WeakMap();
const ANALYSIS_TITLES = new Set([
  '前期辨识度反包','前期超跌抱团趋势多波','曾穿越','曾反包','老登股','今年老龙',
  '利好板','锋龙护卫队','华远派系气氛组','集团补涨','共创补涨','圣阳气氛组','四板气氛组',
  '双成属性跟风','科技气氛组','科技指引','科技指引标','国中水务跟随类(低价,饮料,环保)',
  '大众派系','河流系名称','东方玄学','中国玄学','玄学','打击华字辈',
  '美好愿景','美好寓意','赞美','号召力','妖股二人组','日谐音梗',
  '华','达','林','马','美','木','新','雪','一','B','D','反包结构',
  '并购重组','重组并购','并购','重组','重组题材','深圳重组','其余形式题材重组','重组预期','借壳','股权转让','股转',
  '业绩','业绩增长','中报业绩','中报增长','一季报业绩','一季报增长','三季报增长','三季报业绩增长',
].map(themeKey));
const MARKET_PHASE = /前期|辨识度|曾|今年|结构|趋势|低价股?|超跌|亏损|微盘|混子|老龙|反包|反抽|反核|抱团|二波|多波|一字板|气氛组|避险/g;

export function isAnalysisTheme(theme) {
  const key = themeKey(theme);
  return ANALYSIS_TITLES.has(key) || /^[\p{Script=Han}]{1,2}字辈$/u.test(key)
    || (Boolean(key) && !key.replace(MARKET_PHASE,'').replace(/[-,、]/g,'')) || /^\d+板$/.test(key);
}

export function isPlaceholderTheme(theme) {
  const key = themeKey(theme);
  return /^(?:[-._/]+|其他|其它|未分类|未归类|未标注|无题材|暂无题材)$/.test(key);
}

function splitTopLevel(name, tokens, separator) {
  const parts = [''];
  const chunks = name.split(tokens);
  let depth = 0;
  for(const [index,token] of chunks.entries()){
    const namedPlus = token==='+' && !chunks[index+1]?.trim()
      && THEME_ALIASES.has(themeKey(parts.at(-1)+token));
    if (!depth && !namedPlus && separator.test(token)) {
      parts.push('');
      continue;
    }
    if (OPEN_BRACKETS.has(token)) depth++;
    if (CLOSE_BRACKETS.has(token)) depth=Math.max(0,depth-1);
    parts[parts.length-1]+=token;
  }
  return parts.length>1 && parts.every(part=>part.trim()) ? parts : null;
}

function themeTitleParts(name, resolve, isKnown) {
  if (isRegionTheme(name) || isPlaceholderTheme(name) || isAnalysisTheme(name)) return [];
  const key = themeKey(name), fullAlias = THEME_ALIASES.get(key);
  let parts = THEME_COMBINATIONS.get(key);
  if (!parts && !fullAlias) {
    parts = splitTopLevel(name,/([()[\]【】{}《》「」『』]|以及|\s+(?:及|与|和)\s+|[、+,;|&])/,LIST_SEPARATORS);
    if (!parts) {
      // Dashes are a common title delimiter. Acronym-only spellings such as
      // Wi-Fi and slash labels such as VR/AR/MR retain their original name.
      const dash = splitTopLevel(name,/([()[\]【】{}《》「」『』]|[-‐‑‒–—―−])/,/^[‐‑‒–—―−-]$/);
      if (dash?.every(part=>isKnown(part) || /\p{Script=Han}/u.test(part))) parts=dash;
    }
    if (!parts) {
      const compact = splitTopLevel(name,/([()[\]【】{}《》「」『』]|[/:及与和])/,COMPACT_SEPARATORS);
      if (compact?.every(isKnown)) parts=compact;
    }
    if (!parts) {
      const context = name.match(/^(.+?)(?:反包(?:结构)?|反抽|二波|多波|老龙)$/)
        || name.match(/^(?:老龙|低价股?)(.+)$/);
      if (context) parts=isKnown(context[1]) ? [context[1]] : [];
      else if (/(?:反包|二波|老龙|反抽|抱团|反核|重组|并购)/.test(name) && !fullAlias) return [];
    }
  }
  if (parts) return parts.flatMap(resolve);
  if (/补涨|业绩/.test(name)) return [];
  return fullAlias && themeKey(fullAlias)!==key ? resolve(fullAlias) : [fullAlias || name];
}

function uniqueThemeLabels(labels) {
  const unique = new Map();
  for (const label of labels) if (!unique.has(themeKey(label))) unique.set(themeKey(label),label);
  return Object.freeze([...unique.values()]);
}

function builtInThemeLabels(theme) {
  if (splitThemeCache.has(theme)) return splitThemeCache.get(theme);
  const raw = normalizeTheme(theme);
  if (!raw) return [];
  const result = uniqueThemeLabels(themeTitleParts(raw,builtInThemeLabels,isKnownThemePart));
  splitThemeCache.set(theme,result);
  return result;
}

function isKnownThemePart(name) {
  return KNOWN_THEME_PARTS.has(themeKey(name)) || isRegionTheme(name) || isAnalysisTheme(name) || isPlaceholderTheme(name);
}

export function splitThemes(theme, prefs) {
  const rules = prefs?.merges?.$themeTitles;
  if (!rules || !Object.keys(rules).length) return builtInThemeLabels(theme);
  if (!titleResolvers.has(rules)) {
    const cache = new Map();
    const active = new Set();
    const resolve = input => {
      const name=normalizeTheme(input), key=themeKey(name);
      if (!name || active.has(key)) return [];
      if (cache.has(name)) return cache.get(name);
      active.add(key);
      const targets = Object.hasOwn(rules,key) && rules[key]?.targets;
      const labels = Array.isArray(targets) ? targets.flatMap(resolve)
        : themeTitleParts(name,resolve,value=>isKnownThemePart(value) || Object.hasOwn(rules,themeKey(value)));
      active.delete(key);
      const result = uniqueThemeLabels(labels.filter(label=>!/补涨|业绩/.test(label)));
      cache.set(name,result);
      return result;
    };
    titleResolvers.set(rules,resolve);
  }
  return titleResolvers.get(rules)(theme);
}

export function readThemeOverrides(prefs) {
  return Object.values(prefs?.merges?.$themeTitles || {})
    .filter(rule=>typeof rule?.source==='string' && Array.isArray(rule.targets))
    .map(rule=>({source:rule.source,targets:[...rule.targets]}));
}

export function setThemeOverride(prefs, raw, targets) {
  const source=normalizeTheme(raw), key=themeKey(source);
  if (!source || source.length>100 || isRegionTheme(source) || isSoloGroup(source) || isPlaceholderTheme(source)) {
    throw new Error('请选择有效题材标题。省份和首板独苗使用各自的归类规则。');
  }
  if (!Array.isArray(targets) || targets.length>12) throw new Error('一次最多设置 12 个目标题材。');
  const replacements=[...uniqueThemeLabels(targets.map(normalizeTheme).filter(Boolean))];
  if ((targets.length && !replacements.length) || replacements.some(t=>t.length>40 || !builtInThemeLabels(t).length || builtInThemeLabels(t).some(isSoloGroup))) {
    throw new Error('目标须为 1–40 字的有效题材名称。');
  }
  const next={...prefs,merges:{...prefs.merges,$themeTitles:{...prefs.merges?.$themeTitles,[key]:{source,targets:replacements}}}};
  const existing={...next.merges.$themeTitles};
  delete existing[key];
  const withoutSource={...next,merges:{...next.merges,$themeTitles:existing}};
  if (replacements.some(value=>themeKey(value)===key || splitThemes(value,withoutSource).some(t=>themeKey(t)===key)
    || !splitThemes(value,next).length)) {
    throw new Error('目标会循环指向原题材或已被隐藏。请选用其他目标。');
  }
  return next;
}

export function clearThemeOverride(prefs, raw) {
  const key=themeKey(raw), titles={...prefs.merges?.$themeTitles};
  if (!Object.hasOwn(titles,key)) return prefs;
  delete titles[key];
  return {...prefs,merges:{...prefs.merges,$themeTitles:titles}};
}

export function themeManagementEntries(state, limit=Infinity) {
  const prefs=state.preferences, titles=new Map();
  const add=(raw, count=0)=>{
    const name=normalizeTheme(raw);
    if (!name || isRegionTheme(name) || isPlaceholderTheme(name) || isSoloGroup(name)) return;
    const key=themeKey(name), row=titles.get(key) || {name,count:0};
    row.count+=count;
    titles.set(key,row);
  };
  for (const day of state.days) {
    for (const stock of day.stocks) for (const raw of new Map(stock.themes.map(t=>[themeKey(t),t])).values()) add(raw,1);
    for (const name of day.themeOrder || []) add(name);
    for (const name of Object.keys(prefs.themeNotes?.[day.date] || {})) add(name);
    for (const name of Object.keys(prefs.themeNotes?.$rich?.theme?.[day.date] || {})) add(name);
    for (const labels of Object.values(prefs.merges?.$stockThemes?.[day.date] || {})) for (const name of labels) add(name);
  }
  for (const labels of Object.values(state.permanentThemesByStock || {})) for (const name of labels) add(name);
  for (const entry of prefs.themeOrders?.$catalog || []) add(entry.name);
  for (const {source,targets} of readThemeOverrides(prefs)) {
    add(source);
    targets.forEach(name=>add(name));
  }
  for (const row of [...titles.values()]) splitThemes(row.name,prefs).forEach(name=>add(name));
  return [...titles.values()].map(row=>{
    const {name}=row, labels=splitThemes(name,prefs);
    const explicit = prefs.merges?.$themeTitles?.[themeKey(name)];
    const mode = !labels.length ? (!explicit && !builtInThemeLabels(name).length ? 'analysis' : 'hidden') :
      labels.length>1 ? 'split' : labels[0]!==name ? 'alias' : 'theme';
    return {...row,labels,mode};
  }).sort((a,b)=>b.count-a.count || a.name.localeCompare(b.name,'zh-CN')).slice(0,limit);
}

const STREAK_OVERLAPS = new Map([
  ['汽车产业链', [['无人驾驶']]],
  ['医疗', [['医药']]],
  ['人工智能', [['AI应用'], ['AI智能体']]],
  ['航天', [['商业航天']]],
  ['卫星', [['商业航天']]],
  ['天然气', [['油气']]],
  ['石油化工', [['油气','化工']]],
  ['铜缆', [['高速铜缆']]],
  ['电源', [['数据中心电源'], ['算力电源']]],
  ['AI算力', [['算力']]],
  ['算力硬件', [['英伟达算力硬件']]],
  ['算力芯片', [['算力','芯片']]],
  ['算力', [['国产算力']]],
  ['液冷', [['液冷服务器']]],
  ['水电站', [['墨脱水电站']]],
  ['金融', [['互联网金融']]],
  ['电池', [['锂电池'],['固态电池'],['钠离子电池']]],
  ['DeepSeek算力(云计算+华为昇腾)', [['DeepSeek','算力']]],
]);
// A compact stock chip can point back to an older, more granular first-board title.
const FIRST_BOARD_TAG_LINKS = new Map([
  ['天然气',['油气']],
  ['天燃气',['油气']],
  ['燃气',['油气']],
  ['航天卫星',['商业航天']],
  ['卫星航天',['商业航天']],
]);
function visibleStreakThemes(themes) {
  const labels = new Set(themes);
  return themes.filter(theme=>!STREAK_OVERLAPS.get(theme)?.some(cover=>cover.every(label=>labels.has(label))));
}
function highlightedStreakTags(themes, eligible, sources) {
  const visible = new Set(themes);
  const highlighted = new Set();
  const visited = new Set();
  function mark(theme) {
    if(!eligible.has(theme) || visited.has(theme))return;
    visited.add(theme);
    if(visible.has(theme))highlighted.add(theme);
    else {
      // Use the existing deduplication rules so an origin hidden by a
      // more specific tag still has a highlight without a second chip.
      for(const cover of STREAK_OVERLAPS.get(theme) || []){
        if(cover.every(label=>eligible.has(label)))for(const label of cover)mark(label);
      }
    }
  }
  for(const theme of sources)mark(theme);
  return themes.filter(theme=>highlighted.has(theme));
}
const normalizeCode = code => String(code || '').trim().toUpperCase();
export function normalizeProvince(value) {
  const province=String(value || '').normalize('NFKC').replace(/\s+/g,'');
  if(!province || /^(?:--|—|未知|暂无数据|省份待补|省份待补充|待补)$/.test(province))return '';
  return province.replace(/(?:壮族自治区|回族自治区|维吾尔自治区|特别行政区|自治区|省|市)$/,'');
}
const REGION_LABELS = new Set('北京 天津 河北 山西 内蒙古 辽宁 吉林 黑龙江 上海 江苏 浙江 安徽 福建 江西 山东 河南 湖北 湖南 广东 广西 海南 重庆 四川 贵州 云南 西藏 陕西 甘肃 青海 宁夏 新疆 香港 澳门 台湾 深圳'.split(' '));
function regionForTheme(theme) {
  const label = themeKey(theme).replace(/-?(?:本地(?:股)?|概念(?:股)?|题材|股补涨|股|补涨|气氛组|外援|反包)$/,'');
  const region = normalizeProvince(label);
  return REGION_LABELS.has(region) ? region : '';
}
export const isRegionTheme = theme => Boolean(regionForTheme(theme));

// These reserved entries live inside existing persisted preference containers,
// so an already-running local server can save the new feature without a restart.
export function buildThemeCatalog(state, limit=200, displayNames) {
  const entries=new Map(),prefs=state.preferences;
  const add=(raw,seenAt)=>{
    for(const label of splitThemes(raw,prefs)){
      if(isSoloGroup(label))continue;
      const key=themeKey(label),old=entries.get(key),name=displayNames?.get(key) || old?.name || label;
      if(!old || seenAt>old.seenAt)entries.set(key,{name,seenAt});
    }
  };
  for(const entry of prefs.themeOrders?.$catalog || [])if(entry?.name && typeof entry.seenAt==='string')add(entry.name,entry.seenAt);
  for(const day of state.days){
    const seenAt=`${day.date}T00:00:00.000Z`;
    for(const theme of new Set([...(day.themeOrder || []),...day.stocks.flatMap(s=>s.themes)]))add(theme,seenAt);
    for(const theme of [...Object.values(prefs.merges?.[day.date] || {}),...Object.values(prefs.merges?.$stockTagMerges?.[day.date] || {})])add(theme,seenAt);
    for(const themes of Object.values(prefs.merges?.$stockThemes?.[day.date] || {}))for(const theme of themes)add(theme,seenAt);
  }
  return [...entries.values()].sort((a,b)=>b.seenAt.localeCompare(a.seenAt) || a.name.localeCompare(b.name,'zh-CN')).slice(0,limit);
}
export function assignStockTheme(state,date,name,rawTheme) {
  const theme=normalizeTheme(rawTheme);
  if(!theme || theme.length>40)throw new Error('题材名称需要为 1–40 个字。');
  const labels=splitThemes(theme,state.preferences);
  if (!labels.length)throw new Error(isRegionTheme(theme) ? '省份请使用省份标签。' :
    isPlaceholderTheme(theme) ? '请输入具体题材名称。' : '这个标题不用于个股题材标签。');
  if(labels.some(isSoloGroup))throw new Error('其余形式独苗仅用于首板分组。');
  const model=derive(state),stock=model.days.find(d=>d.date===date)?.stocks.find(s=>normalizeName(s.name)===normalizeName(name));
  if(!stock)throw new Error('未找到这只股票，请重新打开详情。');
  const catalog=buildThemeCatalog(state,Infinity,model.displayNames);
  const current=new Set(stock.themeSources.flatMap(t=>splitThemes(resolveTheme(t,date,state.preferences),state.preferences)).map(themeKey));
  const added=labels.map(label=>catalog.find(t=>themeKey(t.name)===themeKey(label))?.name || label)
    .filter(label=>!current.has(themeKey(resolveTheme(label,date,state.preferences))));
  if(!added.length)return state.preferences;
  const next=structuredClone(state.preferences);next.merges ||= {};next.merges.$stockThemes ||= {};next.merges.$stockThemes[date] ||= {};
  const episode=model.episodes.find(ep=>ep.id===stock.episode);
  // Adding a previously removed theme also clears its exclusion across this
  // episode, including original classifications behind a merged label.
  const resolved = new Set(added.map(label=>themeKey(resolveTheme(label,date,next))));
  const restored=[...added,...[...episode.sourceThemes,...episode.registeredThemes].filter(t=>resolved.has(themeKey(resolveTheme(t,date,next))))];
  for(const entry of episode.identities){
    const removals=next.merges.$stockThemeRemovals?.[entry.date]?.[entry.name];
    if(removals)next.merges.$stockThemeRemovals[entry.date][entry.name]=removals.flatMap(raw=>{
      const parts=splitThemes(raw,next);
      const retained=parts.filter(t=>!restored.some(source=>themeRemoved(source,entry.date,[t],next)));
      return retained.length===parts.length ? [raw] : retained;
    });
  }
  const key=normalizeName(stock.name),themes=next.merges.$stockThemes[date][key] ||= [];
  const saved=new Set(themes.flatMap(t=>splitThemes(t,next)).map(themeKey));
  const unsaved=added.filter(label=>!saved.has(themeKey(label)));
  if (unsaved.length) themes.push(...(labels.length>1 ? [theme] : unsaved));
  return next;
}

function themeRemoved(source,date,removals,prefs) {
  const original=themeKey(source),resolved=themeKey(resolveTheme(source,date,prefs));
  return removals.some(t=>splitThemes(t,prefs).some(part=>themeKey(part)===original || themeKey(resolveTheme(part,date,prefs))===resolved));
}
export function removeStockTheme(state,date,name,theme) {
  const model=derive(state),stock=model.days.find(d=>d.date===date)?.stocks.find(s=>normalizeName(s.name)===normalizeName(name));
  if(!stock)throw new Error('未找到这只股票，请重新打开详情。');
  const target=stock.themes.find(t=>themeKey(t)===themeKey(resolveTheme(theme,date,state.preferences)));
  if(!target)return state.preferences;
  const next=structuredClone(state.preferences);
  next.merges ||= {};next.merges.$stockThemeRemovals ||= {};next.merges.$stockThemeRemovals[date] ||= {};
  const key=normalizeName(stock.name),removed=next.merges.$stockThemeRemovals[date][key] ||= [];
  const sources=[target,...stock.themeSources.filter(t=>themeKey(resolveTheme(t,date,next))===themeKey(target))];
  for(const source of sources)if(!removed.some(t=>themeKey(t)===themeKey(source)))removed.push(source);
  return next;
}

export function resolveTheme(theme, date, prefs) {
  const normalized = value => {
    const parts = splitThemes(value,prefs);
    return parts.length > 1 ? canonicalTheme(value) : parts[0] || '';
  };
  const legacy = prefs.merges?.[date], tagMerges=prefs.merges?.$stockTagMerges?.[date];
  const map = legacy && tagMerges ? {...legacy,...tagMerges} : tagMerges || legacy;
  if (!map) return normalized(theme);
  const seen = new Set();
  while (!seen.has(theme)) {
    seen.add(theme);
    const canonical = normalized(theme);
    if (!canonical) return '';
    const key = Object.hasOwn(map,theme) ? theme : Object.hasOwn(map,canonical) ? canonical :
      Object.keys(map).find(alias => themeKey(normalized(alias)) === themeKey(canonical));
    const next = key === undefined ? null : map[key];
    if (!next || !splitThemes(next,prefs).length) return canonical;
    theme = next;
  }
  return normalized(theme);
}
function resolveFirstBoardTheme(theme,date,prefs) {
  const local=prefs.merges?.$firstBoard?.[date] || {};
  const legacy=prefs.merges?.[date] || {};
  const visited=new Set();
  while(!visited.has(theme)){
    visited.add(theme);
    const next=(Object.hasOwn(local,theme) && local[theme]) || (Object.hasOwn(legacy,theme) && legacy[theme]);
    if(!next)return theme;
    theme=next;
  }
  return theme;
}

export function mergeFirstBoardThemes(prefs,date,source,target) {
  source=resolveFirstBoardTheme(source,date,prefs);
  target=resolveFirstBoardTheme(target,date,prefs);
  if(!source || !target || source===target)return prefs;
  const groups=prefs.merges?.$firstBoard || {};
  return {...prefs,merges:{...prefs.merges,$firstBoard:{...groups,[date]:{...groups[date],[source]:target}}}};
}
export function themeColorSetting(theme, prefs) {
  const colors = prefs.colors || {};
  const key=themeKey(theme);
  return colors[theme] || Object.entries(colors).find(([alias]) => splitThemes(alias,prefs).some(part=>themeKey(part)===key))?.[1];
}
export function colorFor(theme, prefs) {
  let hash = 0;
  for (const c of theme) hash = (hash * 31 + c.charCodeAt(0)) >>> 0;
  const color = themeColorSetting(theme, prefs)?.color;
  return /^#[0-9a-f]{6}$/i.test(color || '') ? color : PALETTE[hash % PALETTE.length];
}
function nextDay(s) { return new Date(Date.parse(s + 'T12:00:00Z') + 86400000).toISOString().slice(0, 10); }
export function nextTradingDate(date, calendar) {
  let day = date;
  for (let i = 0; i < 30; i++) {
    day = nextDay(day); const year = calendar?.years?.[day.slice(0, 4)];
    if (!year) return null;
    const weekday = new Date(day + 'T12:00:00Z').getUTCDay();
    if (weekday !== 0 && weekday !== 6 && !year.closed_weekdays.includes(day)) return day;
  }
  return null;
}
function tradingDistance(a, b, calendar) {
  let d = a; let n = 0;
  while (d && d < b && n < 300) { d = nextTradingDate(d, calendar); n++; }
  return d === b ? n : null;
}
function firstBoardDate(date, board, calendar) {
  let day=date, remaining=board-1;
  // An import may begin halfway through a streak. Its board number places the
  // first board on the corresponding previous trading day, not the import day.
  for(let i=0;remaining>0 && i<1000;i++){
    day=new Date(Date.parse(day+'T12:00:00Z')-86400000).toISOString().slice(0,10);
    const year=calendar?.years?.[day.slice(0,4)];if(!year)return null;
    const weekday=new Date(day+'T12:00:00Z').getUTCDay();
    if(weekday!==0 && weekday!==6 && !year.closed_weekdays.includes(day))remaining--;
  }
  return remaining===0?day:null;
}

function cohortHistory(episodes, themeFor=t=>t, asOf=null, groupsFor=ep=>ep.themes) {
  const cohorts=new Map();
  // Include one-board and unfinished members: a lower stock dropping out must
  // not create a record while another member of its first-board batch survives.
  for(const ep of episodes)for(const theme of new Set([...groupsFor(ep)].map(themeFor))){
    const key=JSON.stringify([theme,ep.firstDate || ep.id]);
    if(!cohorts.has(key))cohorts.set(key,{theme,members:new Map()});
    cohorts.get(key).members.set(ep.id,ep);
  }
  const entries=[];
  for(const [key,cohort] of cohorts){
    const members=[...cohort.members.values()];
    if(members.some(ep=>ep.status!=='ended' || !ep.endDate))continue;
    const board=Math.max(...members.map(ep=>ep.max));if(board<2)continue;
    const leaders=members.filter(ep=>ep.max===board).sort((a,b)=>a.name.localeCompare(b.name,'zh-CN'));
    const date=members.map(ep=>ep.endDate).sort().at(-1);
    const startDate=leaders[0].firstDate;
    const lastDate=leaders.map(ep=>ep.last).sort().at(-1);
    const name=leaders.map(ep=>ep.name).join('、');
    entries.push({id:`cohort:${key}`,theme:cohort.theme,date,startDate,lastDate,name,names:leaders.map(ep=>ep.name),board,
      members:members.map(ep=>ep.id),text:`${name} ${board}板`,manual:false,order:`${date}T00:00:00-${key}`});
  }
  // An earlier batch can still be running when a later, shorter batch ends.
  // Only use streak dates already visible at the review date as evidence of
  // containment. Never hide a past record merely because of a later extension.
  const intervals=episodes.filter(ep=>ep.firstDate).map(ep=>({
    start:ep.firstDate,last:asOf ? ep.dates.filter(d=>d<=asOf).at(-1) : ep.last,
    themes:new Set([...groupsFor(ep)].map(themeFor)),
  })).filter(interval=>interval.last).sort((a,b)=>a.start.localeCompare(b.start));
  const latestEnd = new Map(), contained = new Set();
  const datedEntries = entries.filter(entry => entry.startDate).sort((a,b)=>a.startDate.localeCompare(b.startDate));
  let intervalIndex = 0;
  for (const entry of datedEntries) {
    while (intervalIndex < intervals.length && intervals[intervalIndex].start < entry.startDate) {
      const {last, themes} = intervals[intervalIndex++];
      for (const theme of themes) if ((latestEnd.get(theme) || '') < last) latestEnd.set(theme, last);
    }
    if (latestEnd.get(entry.theme) >= entry.lastDate) contained.add(entry.id);
  }
  return entries.filter(entry => !contained.has(entry.id));
}

export function derive(state) {
  const days = [...state.days].sort((a, b) => a.date.localeCompare(b.date));
  const prefs = state.preferences; const episodes = []; const active = new Map(); const memberships = new Map();
  const codes = new Map(), registry = state.permanentThemesByStock || {};
  const displayNames = new Map();
  const rememberName = theme => {
    const key = themeKey(theme);
    if (!displayNames.has(key)) displayNames.set(key, theme);
    return displayNames.get(key);
  };
  const sourceThemes = raw => splitThemes(raw,prefs).map(rememberName);
  const metricFor = (day, stock) => day.metrics?.[normalizeName(stock.name)] || {};
  const explicitCode = (day, stock) => normalizeCode(stock.code || metricFor(day, stock).code);
  const rememberCode = (name, code) => {
    if (!name || !code) return;
    const normalized = normalizeName(name);
    if (!codes.has(normalized)) codes.set(normalized, new Set());
    codes.get(normalized).add(code);
  };
  for (const day of days) {
    for (const metric of Object.values(day.metrics || {})) rememberCode(metric.name, normalizeCode(metric.code));
    for (const stock of day.stocks) rememberCode(stock.name, explicitCode(day, stock));
  }
  const codeFor = (day, stock) => {
    const found = codes.get(normalizeName(stock.name));
    return explicitCode(day, stock) || (found?.size === 1 ? [...found][0] : '');
  };
  for (const day of days) {
    const present = new Set(day.stocks.map(stock => codeFor(day, stock) || normalizeName(stock.name)));
    for (const [key, ep] of active) {
      if (present.has(key)) continue;
      if (day.complete && nextTradingDate(ep.last, state.calendar) === day.date) {
        ep.endDate = day.date; ep.status = 'ended'; active.delete(key);
      } else ep.status = 'waiting';
    }
    for (const stock of day.stocks) {
      const name = normalizeName(stock.name), code = codeFor(day, stock), key = code || name;
      let ep = active.get(key);
      const distance = ep ? tradingDistance(ep.last, day.date, state.calendar) : null;
      const continuous = ep && distance !== null && stock.board - ep.lastBoard === distance;
      if (!continuous) {
        if (ep) {
          if (day.complete && distance === 1) { ep.endDate = day.date; ep.status = 'ended'; }
          else ep.status = 'waiting';
        }
        ep = { id: `${key}@${day.date}`, key, name: stock.name, start: day.date, last: day.date, firstDate: firstBoardDate(day.date,stock.board,state.calendar),
          lastBoard: stock.board, max: stock.board, themes: new Set(), registeredThemes: new Set(), firstBoardThemes:new Set(),
          provinces: new Set(), status: 'active', endDate: null, dates: [], identities: [] };
        episodes.push(ep); active.set(key, ep);
      }
      ep.last = day.date; ep.lastBoard = stock.board; ep.max = Math.max(ep.max, stock.board); ep.status = 'active'; ep.dates.push(day.date);
      ep.identities.push({date:day.date,name});
      const province=normalizeProvince(metricFor(day, stock).province);
      if(province)ep.provinces.add(province);
      // Source classification changes accumulate across an episode. Manual daily merges
      // are a presentation override and must not leak into any other date.
      for (const theme of [...stock.themes,...(prefs.merges?.$stockThemes?.[day.date]?.[name] || [])].flatMap(sourceThemes)) {
        if (!isSoloGroup(theme)) ep.themes.add(theme);
      }
      const registered = [...(registry[code] || []),...((codes.get(name)?.size || 0) <= 1 ? registry[name] || [] : [])];
      for (const theme of registered.flatMap(sourceThemes)) if (!isSoloGroup(theme)) ep.registeredThemes.add(theme);
      memberships.set(`${day.date}:${stock.name}`, ep);
    }
  }
  for(const ep of episodes){
    ep.sourceThemes=new Set(ep.themes);
    const retained = theme => !ep.identities.some(entry =>
      themeRemoved(theme, entry.date, prefs.merges?.$stockThemeRemovals?.[entry.date]?.[entry.name] || [], prefs));
    ep.themes = new Set([...ep.themes].filter(retained));
    ep.visibleRegisteredThemes = [...ep.registeredThemes].filter(retained);
  }
  const displayThemes = (sources, date) => {
    return [...new Set(sources.flatMap(source=>sourceThemes(resolveTheme(source,date,prefs))))];
  };
  const firstBoardTitles=(raw,date)=>[...new Set(raw.filter(Boolean).map(t=>resolveFirstBoardTheme(t,date,prefs)))];
  const highlightsByEpisode=new Map();
  const latestRecordedThemes=new Map();
  const limitUpCounts=new Map();
  const limitUpKey=stock=>{
    if(stock.code)return stock.code;
    const name=normalizeName(stock.name);
    return codes.get(name)?.size>1 ? stock.episode : name;
  };
  const views = days.map(day => {
    const linkedFirstBoard = new Map();
    const firstBoardSources = new Map();
    const dailyLimitUpThemes = new Map();
    const originalTitleOrder=prefs.themeOrders?.[day.date] || [];
    const stocks = day.stocks.map(s => {
      const ep = memberships.get(`${day.date}:${s.name}`);
      const name = normalizeName(s.name), metrics = metricFor(day, s), fromMarkdown = day.sourceFormat === 'markdown';
      const firstBoardThemes=s.board===1 ? firstBoardTitles(s.themes,day.date) : [];
      for(const title of firstBoardThemes)ep.firstBoardThemes.add(title);
      const dailySources = [...s.themes, ...(prefs.merges?.$stockThemes?.[day.date]?.[name] || [])];
      if(!highlightsByEpisode.has(ep.id)){
        highlightsByEpisode.set(ep.id,{
          opening:s.board===1 ? s.themes.flatMap(sourceThemes) : [],
          observed:new Set(ep.visibleRegisteredThemes),
          matched:new Set(),
          matchedSources:new Set(),
        });
      }
      const {observed}=highlightsByEpisode.get(ep.id);
      for(const tag of dailySources.flatMap(sourceThemes))observed.add(tag);
      let classified = [...ep.themes];
      if (s.board === 1) {
        // There is an explicit first-board assignment for this day in the source.
        const removed = prefs.merges?.$stockThemeRemovals?.[day.date]?.[name] || [];
        const sources = fromMarkdown ? dailySources : [...classified, ...s.themes.filter(isSoloGroup)];
        classified = [...new Set(sources.flatMap(sourceThemes))]
          .filter(theme => !themeRemoved(theme, day.date, removed, prefs));
        for (const source of s.themes) {
          if(!source)continue;
          const title=resolveFirstBoardTheme(source,day.date,prefs);
          if (!firstBoardThemes.includes(title)) continue;
          if (!linkedFirstBoard.has(title)) linkedFirstBoard.set(title,new Set());
          if (!firstBoardSources.has(title)) firstBoardSources.set(title,new Set());
          firstBoardSources.get(title).add(source);
          const linked=linkedFirstBoard.get(title);
          const links=FIRST_BOARD_TAG_LINKS.get(themeKey(source)) || [];
          for (const tag of displayThemes([...sourceThemes(source),...sourceThemes(title),...links],day.date)) {
            if (!isSoloGroup(tag))linked.add(tag);
          }
        }
      }
      const themeSources = s.board >= 2 ? [...new Set([...classified, ...ep.visibleRegisteredThemes])] : classified;
      const labels = displayThemes(themeSources, day.date);
      const dailyMerges = classified.filter(source=>!isSoloGroup(source)).flatMap(source=>
        displayThemes([source],day.date).filter(target=>target!==source).map(target=>({source,target})));
      const code=codeFor(day,s);
      const key=limitUpKey({name,code,episode:ep.id});
      // Historical high-board rows may omit a title. Carry only the last
      // recorded attribution in that streak, independently of display tags.
      if(s.themes.length)latestRecordedThemes.set(ep.id,s.themes.flatMap(sourceThemes));
      if(!dailyLimitUpThemes.has(key))dailyLimitUpThemes.set(key,new Set());
      for(const theme of displayThemes(latestRecordedThemes.get(ep.id) || [],day.date)){
        if(!isSoloGroup(theme))dailyLimitUpThemes.get(key).add(theme);
      }
      return { ...s, episode: ep.id, episodeMax: ep.max,
        code,
        province: normalizeProvince(metrics.province) || (ep.provinces.size===1 ? [...ep.provinces][0] : ''),
        classificationThemes: displayThemes(classified, day.date),
        themes: visibleStreakThemes(labels.filter(theme=>!isSoloGroup(theme))),
        highlightedThemes:[],
        openingHighlightedThemes:[],
        firstBoardThemes,
        themeSources,
        mergedThemes: dailyMerges,
        metrics };
    });
    for(const [key,themes] of dailyLimitUpThemes){
      if(!limitUpCounts.has(key))limitUpCounts.set(key,new Map());
      const counts=limitUpCounts.get(key);
      for(const theme of themes)counts.set(theme,(counts.get(theme) || 0)+1);
    }
    const shownThemes = new Set(stocks.flatMap(s => [...s.classificationThemes, ...s.themes]));
    const order = [...originalTitleOrder, ...day.themeOrder].flatMap(sourceThemes);
    const themeOrder = [...new Set([...displayThemes(order, day.date), ...shownThemes])]
      .filter(t => shownThemes.has(t));
    const position = new Map(themeOrder.map((theme, index) => [theme, index]));
    const todaysFirstBoardTags=new Set([...linkedFirstBoard.values()].flatMap(tags=>[...tags]));
    for (const stock of stocks){
      const counts=limitUpCounts.get(limitUpKey(stock));
      stock.themeLimitUpCounts=Object.fromEntries(stock.themes.map(theme=>[theme,counts.get(theme) || 0]));
      stock.themes.sort((a,b) => stock.themeLimitUpCounts[b] - stock.themeLimitUpCounts[a] || position.get(a) - position.get(b));
      if (stock.board<2)continue;
      const {opening,observed,matched,matchedSources}=highlightsByEpisode.get(stock.episode);
      const eligible=new Set();
      for(const source of stock.themeSources){
        if(!observed.has(source))continue;
        const tags=displayThemes([source],day.date);
        for(const tag of tags)eligible.add(tag);
        for(const tag of tags){
          if(!todaysFirstBoardTags.has(tag))continue;
          matched.add(tag);
          if(tags.length===1)matchedSources.add(source);
        }
      }
      stock.openingHighlightedThemes=highlightedStreakTags(stock.themes,eligible,displayThemes(opening,day.date));
      stock.highlightedThemes=highlightedStreakTags(stock.themes,eligible,[
        ...stock.openingHighlightedThemes,...matched,...displayThemes([...matchedSources],day.date),
      ]);
    }
    const byBoard = new Map();
    for (const stock of stocks) {
      if (!byBoard.has(stock.board)) byBoard.set(stock.board, []);
      byBoard.get(stock.board).push(stock);
    }
    const groups = [...byBoard].sort(([a], [b]) => b - a).map(([board, members]) => {
      const sorted = sortStocks(members, prefs.sorts?.global), byTheme = new Map();
      const groupTitles=stock=>board===1 ? stock.firstBoardThemes : stock.classificationThemes;
      for (const stock of sorted) for (const theme of groupTitles(stock)) {
        if (!byTheme.has(theme)) byTheme.set(theme, []);
        byTheme.get(theme).push(stock);
      }
      const order=board===1 ? firstBoardTitles([...originalTitleOrder,...day.themeOrder,...byTheme.keys()],day.date) : themeOrder;
      const themes = order.filter(theme => byTheme.has(theme)).map(theme => {
        const stocks = byTheme.get(theme);
        return {theme, stocks, times:countFirstLimitTimes(stocks),
          ...(board===1 ? {linkedThemes:[...(linkedFirstBoard.get(theme) || [])],
            sourceTitles:[...(firstBoardSources.get(theme) || [])]} : {})};
      });
      return {board, count:sorted.length, stocks:sorted, themes,
        unclassified:sorted.filter(stock => !groupTitles(stock).length)};
    });
    const firstBoard=groups.find(group=>group.board===1);
    const firstBoardOrder=firstBoard?.themes.map(group=>group.theme) || [];
    if(firstBoard)firstBoard.themes=sortFirstBoardThemes(firstBoard.themes,prefs.sorts?.firstBoard?.[day.date]);
    return { ...day, stocks, groups, themeOrder, firstBoardOrder };
  });
  const originalByEpisode=new Map(episodes.map(ep=>[ep.id,ep.firstBoardThemes]));
  for (const day of views) for (const stock of day.stocks) {
    if (stock.board>=2)stock.firstBoardThemes=[...originalByEpisode.get(stock.episode)];
  }
  const history = cohortHistory(episodes);
  for (const entry of prefs.manual || []) if(entry.scope!=='province' && entry.scope!=='firstBoard' && splitThemes(entry.theme,prefs).length)history.push({ ...entry, manual: true, order: `${entry.date}T${entry.createdAt || '23:59:59'}-${entry.id}` });
  return { days: views, episodes, history, displayNames, preferences:prefs, themes: [...new Set(views.flatMap(d => d.themeOrder))].filter(theme=>!isSoloGroup(theme)) };
}

export function historyFor(model, theme, date, prefs, original=false) {
  if(original){
    const cohorts=cohortHistory(model.episodes,t=>t,date,ep=>ep.firstBoardThemes);
    const entries=(prefs.manual || []).filter(e=>e.scope!=='province' && e.theme===theme)
      .map(e=>({...e,manual:true,order:`${e.date}T${e.createdAt || '23:59:59'}-${e.id}`}));
    return [...cohorts,...entries].filter(e=>e.theme===theme && e.date<=date)
      .sort((a,b)=>b.order.localeCompare(a.order,'zh-CN')).slice(0,6);
  }
  theme = resolveTheme(theme,date,prefs);
  if (!theme) return [];
  const key=themeKey(theme);
  const seen = new Set();
  // Resolve daily theme merges before grouping, so merged batches also wait
  // for every member and produce just one highest record for that first date.
  const groupsFor=ep=>[...ep.themes].flatMap(t=>splitThemes(resolveTheme(t,date,prefs),prefs))
    .map(t=>model.displayNames?.get(themeKey(t)) || t);
  const entries=[...cohortHistory(model.episodes,t=>t,date,groupsFor),...model.history.filter(e=>e.manual)];
  return entries.filter(e => e.date <= date && (e.manual
    ? splitThemes(resolveTheme(e.theme,date,prefs),prefs).some(t=>themeKey(t)===key) : themeKey(e.theme)===key))
    .sort((a, b) => a.order.localeCompare(b.order, 'zh-CN')).filter(e => {
      if (seen.has(e.id)) return false; seen.add(e.id); return true;
    }).slice(-6).reverse();
}

export function provinceHistoryFor(model, province, date, prefs) {
  province=normalizeProvince(province);if(!province)return [];
  const seen=new Set(),entries=cohortHistory(model.episodes,t=>t,date,ep=>ep.provinces || new Set())
    .map(e=>({...e,id:`province:${e.id}`,scope:'province',province:e.theme}));
  for(const e of prefs.manual || []){
    const region = e.scope==='province' ? normalizeProvince(e.province) : e.scope==='firstBoard' ? '' : regionForTheme(e.theme);
    if(region===province)entries.push({...e,scope:'province',province:region,manual:true,order:`${e.date}T${e.createdAt || '23:59:59'}-${e.id}`});
  }
  return entries.filter(e=>e.date<=date && e.province===province)
    .sort((a,b)=>a.order.localeCompare(b.order,'zh-CN')).filter(e=>{
      if(seen.has(e.id))return false;seen.add(e.id);return true;
    }).slice(-6).reverse();
}

export function themeLadderFor(model, rawTheme, date, limit=15, original=false) {
  const prefs=model.preferences || {};
  const label=original ? rawTheme : resolveTheme(normalizeTheme(rawTheme),date,{merges:{$themeTitles:prefs.merges?.$themeTitles}}),key=themeKey(label);
  const theme=original ? rawTheme : (model.displayNames?.get(key) || label);
  const end=model.days.findLastIndex(day=>day.date<=date);
  if(!theme || end<0)return {theme,date,days:[],maxBoard:1,activeDays:0,highest:0};
  const size=Math.max(1,Math.min(60,Number(limit)||15));
  const days=model.days.slice(Math.max(0,end-size+1),end+1).map(day=>{
    const members=day.stocks.filter(stock=>original ? stock.firstBoardThemes?.includes(rawTheme) :
      (stock.classificationThemes || stock.themes).some(value=>splitThemes(value,prefs).some(part=>themeKey(part)===key)));
    const byBoard=new Map();
    for(const stock of members){
      if(!byBoard.has(stock.board))byBoard.set(stock.board,new Set());
      byBoard.get(stock.board).add(stock.name);
    }
    const boards=[...byBoard].map(([board,names])=>({board,names:[...names].sort((a,b)=>a.localeCompare(b,'zh-CN')),count:names.size})).sort((a,b)=>a.board-b.board);
    return {date:day.date,maxBoard:boards.at(-1)?.board || 0,total:members.length,boards};
  });
  const highest=Math.max(0,...days.map(day=>day.maxBoard));
  return {theme,date:days.at(-1)?.date || date,days,maxBoard:Math.max(1,highest),activeDays:days.filter(day=>day.maxBoard>0).length,highest};
}

export function sortStocks(stocks, sort = { field: 'firstLimit', direction: 'asc' }) {
  const field = sort.field || 'firstLimit'; const sign = sort.direction === 'desc' ? -1 : 1;
  const val = s => field === 'name' ? s.name : s.metrics?.[field];
  return [...stocks].sort((a, b) => {
    const av = val(a), bv = val(b);
    const missingA = av == null || av === '' || av === '--'; const missingB = bv == null || bv === '' || bv === '--';
    if (missingA !== missingB) return missingA ? 1 : -1;
    if (!missingA) {
      const compare = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv), 'zh-CN', { numeric: true });
      if (compare) return compare * sign;
    }
    return a.name.localeCompare(b.name, 'zh-CN');
  });
}

export function sortFirstBoardThemes(groups, sort) {
  if(!sort || !['total','early','late','balance'].includes(sort.field))return [...groups];
  const value=g=>sort.field==='total'?g.stocks.length:sort.field==='balance'?g.times.late-g.times.early:g.times[sort.field];
  const sign=sort.direction==='asc'?1:-1;
  return [...groups].sort((a,b)=>{
    // Unknown first-limit times are not zeros. Keep incomplete time-based
    // rankings at the end in either direction; total counts remain usable.
    if(sort.field!=='total'){
      const aMissing=a.times.unknown>0,bMissing=b.times.unknown>0;
      if(aMissing!==bMissing)return aMissing?1:-1;
      if(aMissing)return 0;
    }
    return (value(a)-value(b))*sign;
  });
}

export function mergeThemes(prefs, date, source, target) {
  source = resolveTheme(source, date, prefs); target = resolveTheme(target, date, prefs);
  if (!source || !target || source === target) return prefs;
  const tags=prefs.merges?.$stockTagMerges || {};
  return {...prefs,merges:{...prefs.merges,$stockTagMerges:{...tags,[date]:{...tags[date],[source]:target}}}};
}

export function countFirstLimitTimes(stocks) {
  const result={early:0, late:0, unknown:0};
  for(const stock of stocks){
    const value=stock.metrics?.firstLimit;
    const m=typeof value==='string' && /^(\d{2}):(\d{2}):(\d{2})$/.exec(value);
    if(!m || +m[1]>23 || +m[2]>59 || +m[3]>59){result.unknown++;continue;}
    // Up to 12:59:59 is the morning bucket; the afternoon bucket starts at 13:00.
    result[+m[1]*3600 + +m[2]*60 + +m[3]<13*3600?'early':'late']++;
  }
  return result;
}

export function reorderThemes(order, source, target, after=false) {
  if(source===target || !order.includes(source) || !order.includes(target))return [...order];
  const next=order.filter(t=>t!==source);next.splice(next.indexOf(target)+(after?1:0),0,source);return next;
}

export function columnWeights(days,prefs) {
  return days.map((d,i)=>{
    const stored=Number(prefs.columnWidths?.[d.date]);
    return Number.isFinite(stored) && stored>=0.05 && stored<=7 ? stored : (days.length===3 ? (i===2 ? 1.5 : .75) : 1);
  });
}

export function resizeColumns(widths,index,delta,minimum=120) {
  const next=[...widths];if(index<0 || index>=widths.length-1)return next;
  const min=Math.min(minimum,(widths[index]+widths[index+1])/2);
  const dx=Math.max(min-widths[index],Math.min(delta,widths[index+1]-min));
  next[index]+=dx;next[index+1]-=dx;return next;
}
