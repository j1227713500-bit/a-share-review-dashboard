import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import {derive, historyFor, provinceHistoryFor, themeLadderFor, normalizeProvince, mergeThemes, mergeFirstBoardThemes, sortStocks, sortFirstBoardThemes, countFirstLimitTimes, reorderThemes, columnWeights, resizeColumns, buildThemeCatalog, assignStockTheme, removeStockTheme, splitThemes, themeKey, themeManagementEntries, setThemeOverride, clearThemeOverride, readThemeOverrides} from './static/engine.mjs';
const calendar={years:{2026:{closed_weekdays:[]}}};
const configuredReviewFixture=process.env.REVIEW_BOARD_STATE_FIXTURE;
const reviewFixture=configuredReviewFixture || new URL('./snapshot/state.json',import.meta.url);
const reviewFixtureOptions={
 skip:!configuredReviewFixture && !existsSync(reviewFixture) && 'Historical review snapshot not bundled',
};

function readReviewFixture() {
 const state=JSON.parse(readFileSync(reviewFixture,'utf8'));
 state.calendar=JSON.parse(readFileSync(new URL('./calendar.json',import.meta.url),'utf8'));
 state.preferences={merges:{},colors:{},sorts:{},manual:[]};
 return state;
}
const stock=(board,themes=['游戏'],name='甲股')=>({name,board,themes});
const day=(date,stocks,complete=true)=>({date,stocks,complete,themeOrder:[...new Set(stocks.flatMap(s=>s.themes))],metrics:{}});
const base=days=>({days,calendar,preferences:{days:3,merges:{},colors:{},sorts:{},manual:[]}});
const located=(date,stocks,provinces,complete=true)=>({...day(date,stocks,complete),metrics:Object.fromEntries(Object.entries(provinces).map(([name,province])=>[name,{name,province}]))});

test('题材近15交易日天梯按日、板数和唯一股票汇总，并以悬浮日为截止日',()=>{
 const days=Array.from({length:18},(_,i)=>({date:`2026-10-${String(i+1).padStart(2,'0')}`,stocks:[]}));
 days[1].stocks=[{name:'过期股',board:5,themes:['芯片']}];
 days[2].stocks=[{name:'首板乙',board:1,themes:['芯片']},{name:'首板甲',board:1,themes:['芯片']},{name:'其他',board:6,themes:['游戏']}];
 days[9].stocks=[{name:'二板乙',board:2,themes:['芯片','AI']},{name:'二板甲',board:2,themes:['芯片']}];
 days[14].stocks=[{name:'三板股',board:3,themes:['芯片']},{name:'首板股',board:1,themes:['芯片']}];
 days[16].stocks=[{name:'未来股',board:8,themes:['芯片']}];
 const ladder=themeLadderFor({days},' 芯片 ','2026-10-16');
 assert.equal(ladder.days.length,15);assert.equal(ladder.days[0].date,'2026-10-02');assert.equal(ladder.days.at(-1).date,'2026-10-16');
 assert.equal(ladder.highest,5);assert.equal(ladder.maxBoard,5);assert.equal(ladder.activeDays,4);
 assert.deepEqual(ladder.days[1].boards,[{board:1,names:['首板甲','首板乙'],count:2}]);
 assert.deepEqual(ladder.days[8].boards,[{board:2,names:['二板甲','二板乙'],count:2}]);
 assert.deepEqual(ladder.days[13].boards,[{board:1,names:['首板股'],count:1},{board:3,names:['三板股'],count:1}]);
 assert.equal(ladder.days.some(d=>d.boards.some(b=>b.names.includes('未来股'))),false);
});
test('题材天梯规范化名称、限制窗口，保留无题材日期并安全处理空结果',()=>{
 const days=[{date:'2026-11-02',stocks:[{name:'甲',board:1,themes:['ＡＩ应用']}]},{date:'2026-11-03',stocks:[]},{date:'2026-11-04',stocks:[{name:'乙',board:2,themes:['AI应用']}]}];
 const ladder=themeLadderFor({days},'AI应用','2026-11-04',2);
 assert.deepEqual(ladder.days.map(d=>[d.date,d.maxBoard]),[['2026-11-03',0],['2026-11-04',2]]);assert.equal(ladder.activeDays,1);assert.equal(ladder.highest,2);
 assert.deepEqual(themeLadderFor({days},'不存在','2026-11-01'),{theme:'不存在',date:'2026-11-01',days:[],maxBoard:1,activeDays:0,highest:0});
});

test('同义标签合并历史，首板标题按原样保留，独苗分组不随连板继承',()=>{
 const state=base([
  {...day('2026-11-02',[stock(1,['其余形式独苗'],'甲'),stock(1,['无人驾驶汽车类','无人驾驶'],'乙'),stock(1,['汽车产业链'],'丙')]),sourceFormat:'markdown'},
  {...day('2026-11-03',[stock(2,['消费','新型消费'],'甲'),stock(2,['汽车产业链','无人驾驶'],'乙')]),sourceFormat:'markdown'},
  day('2026-11-04',[]),
 ]);
 state.permanentThemesByStock={甲:['其余形式独苗','低价,超跌','低价微盘','超跌']};
 const model=derive(state);
 assert.deepEqual(model.days[0].groups[0].themes.map(g=>[g.theme,g.stocks.length]),
  [['其余形式独苗',1],['无人驾驶汽车类',1],['无人驾驶',1],['汽车产业链',1]]);
 assert.deepEqual(model.days[0].stocks[1].firstBoardThemes,['无人驾驶汽车类','无人驾驶']);
 assert.deepEqual(model.days[0].stocks[1].themes,['无人驾驶']);
 const [first,second]=model.days[1].stocks;
 assert.deepEqual(first.themes,['消费']);
 assert.deepEqual(second.themes,['无人驾驶']);
 assert.equal(buildThemeCatalog(state).some(t=>t.name==='其余形式独苗'),false);
 assert.equal(historyFor(model,'其余形式独苗','2026-11-04',state.preferences).length,0);
 assert.equal(historyFor(model,'无人驾驶汽车类','2026-11-04',state.preferences)[0].board,2);
 assert.equal(themeLadderFor(model,'无人驾驶汽车类','2026-11-04').highest,2);
});

test('旧别名的手工合并和去除仍作用于规范题材',()=>{
 const state=base([day('2026-11-02',[stock(1,['PCB','PCB概念'])])]);
 state.preferences.merges['2026-11-02']={'PCB概念':'芯片'};
 assert.deepEqual(derive(state).days[0].stocks[0].themes,['芯片']);
 delete state.preferences.merges['2026-11-02'];
 state.preferences.merges.$stockThemeRemovals={'2026-11-02':{甲股:['PCB概念']}};
 assert.deepEqual(derive(state).days[0].stocks[0].themes,[]);
});
test('组合标题保留首板原分组，个股标签拆分去重，固定名称按原义保留',()=>{
 const compound='传媒以及AI应用';
 const state=base([
  {...day('2026-11-02',[stock(1,[compound,'文化传媒'])]),sourceFormat:'markdown'},
  day('2026-11-03',[stock(2,['AI应用'])]),
  day('2026-11-04',[]),
 ]);
 state.permanentThemesByStock={甲股:[compound,'AI应用']};
 const model=derive(state);
 assert.deepEqual(model.days[0].groups[0].themes.map(g=>[g.theme,g.stocks.length]),[[compound,1],['文化传媒',1]]);
 assert.equal(model.days[0].groups[0].count,1);
 assert.deepEqual(model.days[1].stocks[0].themes,['AI应用','传媒']);
 assert.equal(historyFor(model,'传媒','2026-11-04',state.preferences)[0].board,2);
 assert.equal(themeLadderFor(model,'AI应用','2026-11-04').highest,2);
 assert.equal(buildThemeCatalog(state).some(t=>t.name===compound),false);
 state.preferences=removeStockTheme(state,'2026-11-03','甲股','AI应用');
 assert.deepEqual(derive(state).days[1].stocks[0].themes,['传媒']);
 state.preferences=assignStockTheme(state,'2026-11-03','甲股','教育以及旅游以及传媒');
 assert.deepEqual(new Set(derive(state).days[1].stocks[0].themes),new Set(['传媒','教育','旅游']));
 assert.deepEqual(splitThemes('芯片以及PCB＋PCB概念'),['芯片','PCB']);
 assert.deepEqual(splitThemes('电力电网+绿电光伏、PCB概念'),['电力','电网','绿电','光伏','PCB']);
 assert.deepEqual(splitThemes('DeepSeek算力(云计算+华为昇腾)'),['DeepSeek算力(云计算+华为昇腾)']);
 assert.deepEqual(splitThemes('AI+'),['AI+']);
 assert.deepEqual(splitThemes('AI+、芯片'),['AI+','芯片']);
 assert.deepEqual(splitThemes('AI+以及芯片'),['AI+','芯片']);
 assert.deepEqual(splitThemes('5G/6G'),['5G','6G']);
 assert.deepEqual(splitThemes('光伏—绿电与储能'),['光伏','绿电','储能']);
 assert.deepEqual(splitThemes('低价,超跌'),[]);
 assert.deepEqual(splitThemes('VR/AR/MR'),['VR/AR/MR']);
});

test('个股标签过滤占位标题，首板仍保留其原始分组',()=>{
 const first='2026-11-02',second='2026-11-03',ended='2026-11-04';
 const state=base([
  {...day(first,[stock(1,['——','NeoCloud','外贸-物流港口'],'甲'),stock(1,['NEOCLOUD','电子商务','电商平台'],'乙'),stock(1,['其他'],'丙'),stock(1,[],'未分类个股')]),sourceFormat:'markdown'},
  day(second,[stock(2,['neocloud','外贸物流'],'甲')]),
  day(ended,[]),
 ]);
 state.permanentThemesByStock={甲:['NeoCloud','其他','外销','物流']};
 state.preferences.themeOrders={$catalog:[{name:'NEOCLOUD',seenAt:'2026-11-04'}]};
 const model=derive(state),firstBoard=model.days[0].groups[0];
 assert.deepEqual(firstBoard.themes.filter(g=>g.theme.toLowerCase()==='neocloud')
  .map(g=>[g.theme,g.stocks.map(stock=>stock.name)]),[['NeoCloud',['甲']],['NEOCLOUD',['乙']]]);
 assert.deepEqual(firstBoard.themes.filter(g=>['——','其他'].includes(g.theme))
  .map(g=>[g.theme,g.stocks.map(stock=>stock.name),g.linkedThemes]),[['——',['甲'],[]],['其他',['丙'],[]]]);
 assert.deepEqual(firstBoard.unclassified.map(stock=>stock.name),['未分类个股']);
 assert.deepEqual(model.days[0].stocks.find(stock=>stock.name==='丙').themes,[]);
 assert.deepEqual(new Set(model.days[1].stocks[0].themes),new Set(['NeoCloud','外贸','物流','港口']));
 assert.equal(historyFor(model,'NEOCLOUD',ended,state.preferences)[0].name,'甲');
 assert.equal(themeLadderFor(model,'neocloud',second).theme,'NeoCloud');
 assert.deepEqual(buildThemeCatalog(state,Infinity,model.displayNames).filter(item=>/neocloud/i.test(item.name)).map(item=>item.name),['NeoCloud']);
 assert.ok(!buildThemeCatalog(state).some(item=>['——','其他','外销','电子商务','电商平台'].includes(item.name)));
 assert.equal(assignStockTheme(state,second,'甲','NEOCLOUD'),state.preferences);
 assert.throws(()=>assignStockTheme(state,second,'甲','——'),/具体题材/);
});

test('行业组合向独立分组归类，固定名称和保留的用途可区分',()=>{
 assert.deepEqual(splitThemes('贸易战之芯片半导体'),['贸易战','芯片']);
 assert.deepEqual(splitThemes('水利基建、算力—数据中心'),['水利','基础建设','算力','数据中心']);
 assert.deepEqual(splitThemes('电商平台、在线\u200b电商、互联网电商、电子商务、跨境电商'),['电商','跨境电商']);
 assert.deepEqual(splitThemes('通信算力、通信光纤'),['通信','算力','光纤']);
 assert.deepEqual(splitThemes('Mini/Micro'),['Mini/Micro']);
 assert.deepEqual(splitThemes('光储充一体化、光伏铜箔、太空光伏'),['光储充一体化','光伏铜箔','太空光伏']);
});

test('电网统一归类，走势和事件词不贴个股标签，混合标题保留实际行业',()=>{
 const s=base([day('2026-11-02',[stock(1,['老龙二波','电网设备','电力-电网设备','智能电网','低价亏损微盘','低价光伏','电网-反包','光伏二波'])])]);
 const derived=derive(s);
 assert.deepEqual(new Set(derived.days[0].stocks[0].themes),new Set(['电网','电力','光伏']));
 assert.deepEqual(splitThemes('新题材-另一题材'),['新题材','另一题材']);
 assert.deepEqual(splitThemes('Wi-Fi'),['Wi-Fi']);
 assert.deepEqual(splitThemes('房地产反抽'),['地产链']);
 assert.deepEqual(splitThemes('重组反抽'),[]);
 for(const title of ['反包','反包结构','抱团反包','二波','老龙','老龙二波','前期辨识度反包','曾穿越,曾反包','低价超跌','老龙周五分歧','前期龙头反包','并购重组','重组预期','华为补涨','中报业绩'])assert.deepEqual(splitThemes(title),[]);
 assert.deepEqual(splitThemes('脑机接口二波'),['脑机接口']);
 for(const title of ['抗衰老','养老','龙头企业'])assert.deepEqual(splitThemes(title),[title]);
 assert.throws(()=>assignStockTheme(s,'2026-11-02','甲股','二波'),/不用于个股/);
});

test('全局标题规则改变个股标签、关联和历史，保留首板原名、名单和顺序',()=>{
 const first='2026-11-02',second='2026-11-03',ended='2026-11-04';
 const s=base([
  {...day(first,[stock(1,['算力—数据中心','电网设备','复盘用标题'],'甲股'),stock(1,['算力','并购重组'],'乙股')]),sourceFormat:'markdown'},
  day(second,[stock(2,['电网'],'甲股'),stock(2,['算力'],'乙股')]),
  day(ended,[]),
 ]);
 s.permanentThemesByStock={甲股:['算力-数据中心','电网电气','复盘用标题']};
 s.preferences.themeOrders={$catalog:[{name:'复盘用标题',seenAt:ended}]};
 const original=structuredClone(s.days);
 const baseline=derive(s);
 const originalGroups=model=>model.days[0].groups[0].themes.map(group=>[group.theme,group.stocks.map(stock=>stock.name)]);
 const builtin=splitThemes('算力-数据中心');
 s.preferences=setThemeOverride(s.preferences,'算力-数据中心',['技术甲','技术乙','技术甲']);
 s.preferences=setThemeOverride(s.preferences,'电网',['输配电']);
 s.preferences=setThemeOverride(s.preferences,'复盘用标题',[]);
 assert.deepEqual(readThemeOverrides(s.preferences).at(0),{source:'算力-数据中心',targets:['技术甲','技术乙']});
 assert.deepEqual(splitThemes('算力—数据中心',s.preferences),['技术甲','技术乙']);
 assert.deepEqual(splitThemes('智能电网',s.preferences),['输配电']);
 assert.deepEqual(splitThemes('算力-数据中心'),builtin);
 const model=derive(s), entries=themeManagementEntries(s);
 assert.deepEqual(s.days,original);
 assert.deepEqual(new Set(model.days[0].stocks[0].themes),new Set(['技术甲','技术乙','输配电']));
 assert.deepEqual(model.days[0].stocks[1].themes,['算力']);
 assert.deepEqual(model.days[0].firstBoardOrder,s.days[0].themeOrder);
 assert.deepEqual(originalGroups(model),originalGroups(baseline));
 const firstBoard=model.days[0].groups[0];
 assert.deepEqual(firstBoard.themes.find(g=>g.theme==='算力—数据中心').linkedThemes,['技术甲','技术乙']);
 assert.deepEqual(firstBoard.themes.find(g=>g.theme==='电网设备').linkedThemes,['输配电']);
 assert.deepEqual(firstBoard.themes.find(g=>g.theme==='并购重组').linkedThemes,[]);
 assert.equal(historyFor(model,'技术甲',ended,s.preferences)[0].name,'甲股');
 assert.deepEqual(historyFor(model,'算力—数据中心',ended,s.preferences,true)[0].names,['甲股']);
 assert.deepEqual(historyFor(model,'并购重组',ended,s.preferences,true)[0].names,['乙股']);
 assert.deepEqual(historyFor(model,'并购重组',ended,s.preferences),[]);
 assert.equal(themeLadderFor(model,'电网设备',second).highest,2);
 assert.deepEqual(themeLadderFor(model,'算力—数据中心',second,15,true).days.at(-1).boards,
  [{board:2,names:['甲股'],count:1}]);
 assert.deepEqual(themeLadderFor(model,'并购重组',first,15,true).days.at(-1).boards,
  [{board:1,names:['乙股'],count:1}]);
 assert.ok(!buildThemeCatalog(s).some(item=>item.name==='复盘用标题'));
 assert.deepEqual(entries.find(item=>item.name==='复盘用标题')?.labels,[]);
 assert.equal(entries.find(item=>item.name==='复盘用标题')?.mode,'hidden');
 assert.throws(()=>setThemeOverride(s.preferences,'技术甲',['算力-数据中心']),/循环/);
 s.preferences=clearThemeOverride(s.preferences,'电网');
 assert.deepEqual(splitThemes('电网设备',s.preferences),['电网']);
 s.preferences=clearThemeOverride(s.preferences,'算力-数据中心');
 assert.deepEqual(splitThemes('算力-数据中心',s.preferences),builtin);
});

test('光伏绿电和电力电网分别归入独立题材，已有标签去重',()=>{
 const first='2026-11-02',second='2026-11-03';
 const s=base([
  {...day(first,[stock(1,['光伏绿电','绿电光伏','光伏','绿电','电力电网','电力','电网'])]),sourceFormat:'markdown'},
  day(second,[stock(2,['光伏绿电','电力电网'])]),
 ]);
 const model=derive(s),expected=['光伏','绿电','电力','电网'];
 assert.deepEqual(splitThemes('光伏绿电'),['光伏','绿电']);
 assert.deepEqual(new Set(splitThemes('绿电光伏')),new Set(['光伏','绿电']));
 assert.deepEqual(splitThemes('电力电网'),['电力','电网']);
 assert.deepEqual(model.days[0].groups[0].themes.map(group=>[group.theme,group.stocks.length]),
  s.days[0].themeOrder.map(theme=>[theme,1]));
 assert.deepEqual(new Set(model.days[0].stocks[0].themes),new Set(expected));
 assert.deepEqual(new Set(model.days[1].stocks[0].themes),new Set(expected));
 assert.deepEqual(new Set(buildThemeCatalog(s).map(entry=>entry.name)),new Set(expected));
 assert.equal(themeLadderFor(model,'电网',second).days.at(-1).total,1);
});

test('首板原组合关联拆分后的标签，独立原组不因同股标签关联',()=>{
 const s=base([
  {...day('2026-11-02',[stock(1,['光伏绿电','电力电网','教育','旅游'])]),sourceFormat:'markdown'},
  {...day('2026-11-03',[stock(1,['光伏','绿电'],'乙股')]),sourceFormat:'markdown'},
 ]);
 const linked=(day,groupName)=>{
  const group=day.groups[0].themes.find(group=>group.theme===groupName);
  return group.linkedThemes;
 };
 const model=derive(s),first=model.days[0],second=model.days[1];
 assert.deepEqual(linked(first,'光伏绿电'),['光伏','绿电']);
 assert.deepEqual(linked(first,'电力电网'),['电力','电网']);
 assert.deepEqual(linked(first,'教育'),['教育']);
 assert.deepEqual(linked(first,'旅游'),['旅游']);
 assert.deepEqual(linked(second,'光伏'),['光伏']);
 assert.deepEqual(linked(second,'绿电'),['绿电']);
});

test('二板起高亮本轮首板题材和随后匹配的首板题材，断板后重新计算',()=>{
 const first='2026-11-03',second='2026-11-04',third='2026-11-05',fourth='2026-11-06';
 const nextFirst='2026-11-10',nextSecond='2026-11-11';
 const state=base([
  day('2026-11-02',[stock(1,['化工'],'前轮化工股')]),
  {...day(first,[stock(1,['传媒以及AI应用','江苏','并购重组'])]),sourceFormat:'markdown'},
  day(second,[stock(2,[]),stock(1,['PCB概念'],'当日PCB股')]),
  day(third,[stock(3,[])]),
  day(fourth,[stock(4,[]),stock(1,['芯片以及PCB'],'当日芯片股')]),
  day('2026-11-09',[]),
  {...day(nextFirst,[stock(1,['新型消费'])]),sourceFormat:'markdown'},
  day(nextSecond,[stock(2,[])]),
 ]);
 state.permanentThemesByStock={甲股:['PCB','芯片','化工','数据中心','江苏','并购重组']};
 const model=derive(state);
 const at=date=>model.days.find(day=>day.date===date).stocks.find(stock=>stock.name==='甲股');
 const highlighted=date=>new Set(at(date).highlightedThemes);

 assert.deepEqual(at(first).highlightedThemes,[]);
 assert.ok(at(second).themes.includes('芯片'));
 assert.ok(at(second).themes.includes('化工'));
 assert.deepEqual(highlighted(second),new Set(['传媒','AI应用','PCB']));
 assert.deepEqual(new Set(at(second).openingHighlightedThemes),new Set(['传媒','AI应用']));
 assert.deepEqual(highlighted(third),highlighted(second));
 assert.deepEqual(highlighted(fourth),new Set(['传媒','AI应用','PCB','芯片']));
 assert.deepEqual(new Set(at(fourth).openingHighlightedThemes),new Set(['传媒','AI应用']));
 assert.deepEqual(at(nextFirst).highlightedThemes,[]);
 assert.ok(at(nextSecond).themes.includes('PCB'));
 assert.deepEqual(highlighted(nextSecond),new Set(['消费']));
 assert.deepEqual(at(nextSecond).openingHighlightedThemes,['消费']);
});

test('缺失和不完整交易日不清空同一轮个股的首板题材高亮',()=>{
 const state=base([
  day('2026-11-02',[stock(1,['电力及电网设备'])]),
  day('2026-11-03',[stock(2,[]),stock(1,['石油'],'匹配油气股')]),
  day('2026-11-04',[],false),
  day('2026-11-06',[stock(5,[])]),
 ]);
 state.permanentThemesByStock={甲股:['油气','储能']};
 const model=derive(state), before=model.days[1].stocks[0], after=model.days.at(-1).stocks[0];
 assert.equal(before.episode,after.episode);
 assert.deepEqual(new Set(before.highlightedThemes),new Set(['电力','电网','油气']));
 assert.deepEqual(new Set(after.highlightedThemes),new Set(before.highlightedThemes));
 assert.ok(after.highlightedThemes.every(theme=>after.themes.includes(theme)));
});

test('缺少个股首板记录时只高亮实际看见的同题材首板',()=>{
 const state=base([
  day('2026-11-02',[stock(1,['教育'],'此前首板股')]),
  day('2026-11-03',[stock(2,['芯片','低空经济','教育']),stock(1,['低空飞行'],'当日低空股')]),
  day('2026-11-04',[stock(3,[])]),
 ]);
 const model=derive(state), second=model.days[1].stocks[0], third=model.days[2].stocks[0];
 assert.equal(second.firstBoardThemes.length,0);
 assert.deepEqual(second.openingHighlightedThemes,[]);
 assert.deepEqual(second.highlightedThemes,['低空经济']);
 assert.deepEqual(third.highlightedThemes,['低空经济']);
});

test('首板题材被去重时，将高亮落在保留的具体标签上',()=>{
 const state=base([
  day('2026-11-02',[stock(1,['算力硬件','AI算力'])]),
  day('2026-11-03',[stock(2,[])]),
 ]);
 state.permanentThemesByStock={甲股:['英伟达算力硬件','机器人概念','算力','国产算力']};
 const model=derive(state),second=model.days[1].stocks[0];
 assert.deepEqual(model.days[0].stocks[0].firstBoardThemes,['算力硬件','AI算力']);
 assert.ok(!second.themes.includes('算力硬件'));
 assert.ok(!second.themes.includes('AI算力'));
 assert.ok(!second.themes.includes('算力'));
 assert.deepEqual(new Set(second.openingHighlightedThemes),new Set(['英伟达算力硬件','国产算力']));
 assert.deepEqual(second.highlightedThemes,second.openingHighlightedThemes);
});

test('个股标签按当日及以前的题材涨停次数排序，缺标签时只沿用本轮归属',()=>{
 const security=(name,board,themes,code='600001.SH')=>({...stock(board,themes,name),code});
 const state=base([
  day('2026-11-02',[security('旧简称',1,['机器人','机器人概念','PCB电子布'])]),
  day('2026-11-03',[security('新简称',2,[])]),
  day('2026-11-04',[security('新简称',3,['芯片','光伏'])]),
  day('2026-11-05',[security('新简称',4,[])]),
  day('2026-11-09',[security('新简称',6,['芯片'])]),
  day('2026-11-10',[]),
  day('2026-11-11',[security('新简称',1,[])]),
  day('2026-11-12',[security('新简称',2,[])]),
  day('2026-11-13',[security('新简称',1,['光伏'],'600002.SH')]),
 ]);
 state.permanentThemesByStock={'600001.SH':['机器人概念','储能','芯片']};
 state.days[1].themeOrder=['储能','芯片','机器人概念','PCB','电子布'];
 const model=derive(state);
 const [first,second,third,fourth,sixth,,newFirst,newSecond,otherSecurity]=model.days.map(d=>d.stocks[0]);

 assert.deepEqual(model.days[0].groups[0].themes.map(group=>group.theme),['机器人','机器人概念','PCB电子布']);
 assert.equal(first.themeLimitUpCounts.机器人概念,1);
 assert.deepEqual(second.themes.slice(0,3),['机器人概念','PCB','电子布']);
 assert.equal(second.themeLimitUpCounts.机器人概念,2);
 assert.equal(second.themeLimitUpCounts.芯片,0);
 assert.equal(second.themeLimitUpCounts.储能,0);
 assert.equal(third.themeLimitUpCounts.机器人概念,2);
 assert.equal(third.themeLimitUpCounts.光伏,1);
 assert.equal(fourth.themeLimitUpCounts.光伏,2);
 assert.equal(sixth.themes[0],'芯片');
 assert.equal(sixth.themeLimitUpCounts.芯片,3);
 assert.notEqual(newFirst.episode,sixth.episode);
 assert.equal(newSecond.themeLimitUpCounts.芯片,3);
 assert.equal(newSecond.themeLimitUpCounts.机器人概念,2);
 assert.deepEqual(otherSecurity.themeLimitUpCounts,{光伏:1});
});

test('农业、化工和光刻机同义标签合并，地域原组保留但个股省份单独显示',()=>{
 const first='2026-11-02',second='2026-11-03',ended='2026-11-04';
 const s=base([
  {...located(first,[
   stock(1,['农业','农业产业链-畜牧','化工','化工-组合类','光刻机','光刻机芯片','江苏以及房地产','广东省']),
   stock(1,['广东省'],'仅地域股'),
  ],{甲股:'广东省',仅地域股:'广东省'}),sourceFormat:'markdown'},
  located(second,[stock(2,['芯片光刻机','农业产业链-畜牧','化工-组合类'])],{甲股:'广东省'}),
  day(ended,[]),
 ]);
 s.permanentThemesByStock={甲股:['上海','光刻机芯片','存储芯片','甲醇']};
 const original=structuredClone(s.days),model=derive(s);
 const expected=['农业','化工','光刻机','地产链'];
 assert.deepEqual(model.days[0].groups[0].themes.map(group=>[group.theme,group.stocks.length]),
  s.days[0].themeOrder.map(theme=>[theme,theme==='广东省'?2:1]));
 assert.equal(model.days[0].groups[0].count,2);
 assert.deepEqual(model.days[0].groups[0].unclassified,[]);
 assert.deepEqual(model.days[0].stocks.find(item=>item.name==='仅地域股').themes,[]);
 assert.deepEqual(new Set(model.days[1].stocks[0].themes),new Set([...expected,'存储芯片','甲醇']));
 assert.deepEqual(new Set(model.themes),new Set([...expected,'存储芯片','甲醇']));
 assert.deepEqual(buildThemeCatalog(s).map(entry=>entry.name).filter(theme=>!['存储芯片','甲醇'].includes(theme)).sort(),[...expected].sort());
 assert.equal(themeLadderFor(model,'光刻机芯片',second).days.at(-1).total,1);
 assert.equal(themeLadderFor(model,'上海',second).activeDays,0);
 assert.equal(historyFor(model,'农业产业链-畜牧',ended,s.preferences)[0].text,'甲股 2板');
 assert.deepEqual(historyFor(model,'广东省',ended,s.preferences),[]);
 assert.equal(provinceHistoryFor(model,'广东',ended,s.preferences)[0].text,'甲股 2板');
 assert.equal(model.days[1].stocks[0].province,'广东');
 assert.deepEqual(s.days,original);
 assert.equal(assignStockTheme(s,second,'甲股','光刻机芯片'),s.preferences);
 assert.throws(()=>assignStockTheme(s,second,'甲股','广西壮族自治区'),/地域|省份/);
 s.preferences=assignStockTheme(s,second,'甲股','广西壮族自治区以及旅游');
 assert.deepEqual(s.preferences.merges.$stockThemes[second].甲股,['旅游']);
});

test('截图中的算力、地产、DS、消费电子等组合题材拆分后不再堆叠重复标签',()=>{
 const s=base([day('2026-11-02',[
  stock(2,['液冷','算力','算力-液冷'],'集泰'),
  stock(2,['地产链','化债概念','房地产基建化债'],'信达'),
  stock(2,['AI应用','人工智能','AI智能体','DS','DS软件','DS应用','财税信息化','数字政务财税软件'],'竞业达'),
  stock(2,['医药','疫苗概念','医疗'],'中关村'),
  stock(2,['消费电子','科技-消费电子'],'哈森'),
 ])]);
 const stocks=Object.fromEntries(derive(s).days[0].stocks.map(item=>[item.name,new Set(item.themes)]));
 assert.deepEqual(stocks.集泰,new Set(['液冷','算力']));
 assert.deepEqual(stocks.信达,new Set(['地产链','化债概念','基础建设']));
 assert.deepEqual(stocks.竞业达,new Set(['AI应用','AI智能体','DeepSeek','财税信息化','数字政务']));
 assert.deepEqual(stocks.中关村,new Set(['医药','疫苗概念']));
 assert.deepEqual(stocks.哈森,new Set(['消费电子']));
});

test('省份规范化覆盖直辖市、自治区、空值，省份历史按独立维度分批并记录并列最高',()=>{
 assert.deepEqual(['广东省','北京市','广西壮族自治区','宁夏回族自治区','新疆维吾尔自治区','内蒙古自治区','香港特别行政区',' -- ',null].map(normalizeProvince),['广东','北京','广西','宁夏','新疆','内蒙古','香港','','']);
 const s=base([
  located('2026-11-02',[stock(1,['游戏','芯片'],'甲'),stock(1,['农业'],'乙'),stock(1,['农业'],'丙'),stock(1,['游戏'],'丁'),stock(1,['游戏'],'未知股')],{'甲':'广东省','乙':'广东','丙':'广东省','丁':'北京市'}),
  located('2026-11-03',[stock(2,['游戏','芯片'],'甲'),stock(2,['农业'],'乙'),stock(2,['游戏'],'丁')],{'甲':'广东','乙':'广东省','丁':'北京'}),
  located('2026-11-04',[stock(3,['游戏','芯片'],'甲'),stock(3,['农业'],'乙')],{'甲':'广东省','乙':'广东省'}),day('2026-11-05',[])]);
 const m=derive(s),h=provinceHistoryFor(m,'广东省','2026-11-05',s.preferences);
 assert.equal(h.length,1);assert.equal(h[0].board,3);assert.deepEqual(new Set(h[0].names),new Set(['甲','乙']));assert.equal(h[0].members.length,3);
 assert.equal(h[0].startDate,'2026-11-02');assert.equal(h[0].lastDate,'2026-11-04');assert.equal(h[0].date,'2026-11-05');
 assert.equal(provinceHistoryFor(m,'广东','2026-11-04',s.preferences).length,0);assert.equal(provinceHistoryFor(m,'北京','2026-11-04',s.preferences)[0].name,'丁');
 assert.equal(provinceHistoryFor(m,'省份待补','2026-11-05',s.preferences).length,0);assert.equal(m.days[0].stocks.at(-1).province,'');
});
test('省份批次包含筛选按查看日期，未结束与不完整名单不会提前形成高度记录',()=>{
 const s=base([
  located('2026-11-02',[stock(1,['甲'],'外层')],{'外层':'广东省'}),
  located('2026-11-03',[stock(2,['甲'],'外层'),stock(1,['乙'],'内层')],{'外层':'广东','内层':'广东省'}),
  located('2026-11-04',[stock(3,['甲'],'外层'),stock(2,['乙'],'内层')],{'外层':'广东','内层':'广东'}),
  located('2026-11-05',[stock(4,['甲'],'外层')],{'外层':'广东'}),day('2026-11-06',[])]);
 const m=derive(s);assert.deepEqual(provinceHistoryFor(m,'广东','2026-11-05',s.preferences),[]);
 const h=provinceHistoryFor(m,'广东','2026-11-06',s.preferences);assert.equal(h.length,1);assert.equal(h[0].text,'外层 4板');
 s.days.at(-1).complete=false;assert.deepEqual(provinceHistoryFor(derive(s),'广东','2026-11-06',s.preferences),[]);
});
test('题材操作与省份高度独立，旧省份题材手动记录在省份历史里共用六条上限',()=>{
 const first='2026-11-02',second='2026-11-03',ended='2026-11-04';
 const s=base([located(first,[stock(1,['广东','农业'])],{甲股:'广东省'}),located(second,[stock(2,['广东','农业'])],{甲股:'广东省'}),day(ended,[])]);
 const original=provinceHistoryFor(derive(s),'广东',ended,s.preferences);
 s.preferences=mergeThemes(s.preferences,second,'农业','游戏');s.preferences=removeStockTheme(s,second,'甲股','游戏');
 assert.deepEqual(provinceHistoryFor(derive(s),'广东',ended,s.preferences),original);
 const legacy={id:'theme',theme:'广东',date:ended,text:'旧地域手动记录',createdAt:'11:00:00'};
 s.preferences.manual=[legacy];
 let m=derive(s);
 assert.equal(provinceHistoryFor(m,'广东',ended,s.preferences).find(entry=>entry.id==='theme')?.text,legacy.text);
 assert.deepEqual(historyFor(m,'广东',ended,s.preferences),[]);
 s.preferences.manual.push(...Array.from({length:7},(_,i)=>({id:'province'+i,scope:'province',province:'广东省',date:ended,text:`省份手动${i}`,createdAt:`12:00:0${i}`})),{id:'future',scope:'province',province:'广东',date:'2026-11-05',text:'未来记录'});
 m=derive(s);
 const h=provinceHistoryFor(m,'广东',ended,s.preferences);
 assert.equal(h.length,6);assert.equal(h[0].text,'省份手动6');assert.equal(h.at(-1).text,'省份手动1');
 assert.deepEqual(historyFor(m,'广东',ended,s.preferences),[]);
 assert.equal(m.history.filter(e=>e.scope==='province').length,0);
});

test('移除原始题材同步整轮标签与历史，保留首板原分组和导入数据',()=>{
 const s=base([day('2026-11-02',[stock(1,['芯片','农业']),stock(1,['芯片'],'乙股')]),day('2026-11-03',[stock(2,['芯片']),stock(2,['芯片'],'乙股')]),day('2026-11-04',[]),day('2026-11-05',[stock(1,['芯片'])])]);
 const before=structuredClone(s.days);s.preferences=removeStockTheme(s,'2026-11-03','甲股','芯片');const m=derive(s);
 assert.deepEqual(s.days,before);assert.deepEqual(m.days[0].stocks[0].themes,['农业']);assert.deepEqual(m.days[1].stocks[0].themes,['农业']);
 assert.deepEqual(m.days[0].stocks[1].themes,['芯片']);assert.deepEqual(m.days[3].stocks[0].themes,['芯片']);
 assert.deepEqual(new Set(m.days[0].groups[0].themes.find(g=>g.theme==='芯片').stocks.map(s=>s.name)),new Set(['甲股','乙股']));
 assert.equal(historyFor(m,'芯片','2026-11-04',s.preferences)[0].name,'乙股');assert.equal(historyFor(m,'农业','2026-11-04',s.preferences)[0].name,'甲股');
 assert.deepEqual(m.days.map(d=>d.stocks.length),[2,2,0,1]);assert.ok(buildThemeCatalog(s).some(t=>t.name==='芯片'));
 s.days=structuredClone(before);s.days[0].metrics={'甲股':{name:'甲股',code:'000001.SZ'}};
 assert.deepEqual(derive(s).days[0].stocks[0].themes,['农业']);assert.equal(removeStockTheme(s,'2026-11-03','甲股','不存在'),s.preferences);
});
test('移除最后一个标签保留首板原组，不创建伪标签和历史，重新添加恢复整轮',()=>{
 const s=base([day('2026-11-02',[stock(1)]),day('2026-11-03',[stock(2)]),day('2026-11-04',[])]);
 s.preferences=removeStockTheme(s,'2026-11-03','甲股','游戏');let m=derive(s);
 assert.deepEqual(m.days[0].stocks[0].themes,[]);assert.equal(m.days[0].groups[0].count,1);
 assert.deepEqual(m.days[0].groups[0].unclassified,[]);assert.deepEqual(m.days[0].groups[0].themes.map(g=>[g.theme,g.stocks[0].name]),[['游戏','甲股']]);assert.deepEqual(m.history,[]);
 s.preferences=assignStockTheme(s,'2026-11-02','甲股','游戏');m=derive(s);
 assert.deepEqual(m.days[0].stocks[0].themes,['游戏']);assert.deepEqual(m.days[0].groups[0].unclassified,[]);assert.equal(m.history[0].name,'甲股');
});
test('移除后重新添加手动题材可跨本轮日期恢复，合并目标移除不会从源题材回流',()=>{
 const s=base([day('2026-11-02',[stock(1,['芯片','算力'])]),day('2026-11-03',[stock(2,['芯片'])])]);
 s.preferences=assignStockTheme(s,'2026-11-02','甲股','机器人');s.preferences=removeStockTheme(s,'2026-11-03','甲股','机器人');
 assert.ok(derive(s).days.every(d=>!d.stocks[0].themes.includes('机器人概念')));
 s.preferences=assignStockTheme(s,'2026-11-02','甲股','机器人');assert.ok(derive(s).days.every(d=>d.stocks[0].themes.includes('机器人概念')));
 s.preferences=mergeThemes(s.preferences,'2026-11-03','芯片','科技');s.preferences=mergeThemes(s.preferences,'2026-11-03','算力','科技');
 s.preferences=removeStockTheme(s,'2026-11-03','甲股','科技');let m=derive(s);
 assert.deepEqual(m.days[0].stocks[0].themes,['机器人概念']);assert.deepEqual(m.days[1].stocks[0].themes,['机器人概念']);assert.deepEqual(m.days[1].stocks[0].mergedThemes,[]);
 s.preferences=assignStockTheme(s,'2026-11-03','甲股','科技');m=derive(s);
 assert.deepEqual(new Set(m.days[0].stocks[0].themes),new Set(['芯片','算力','机器人概念','科技']));assert.deepEqual(new Set(m.days[1].stocks[0].themes),new Set(['科技','机器人概念']));
});

test('最近题材库去重、按最后出现排序、上限200且历史精确名称仍可复用',()=>{
 const s=base(Array.from({length:205},(_,i)=>day(new Date(Date.UTC(2026,0,1+i)).toISOString().slice(0,10),[stock(1,[`题材${i}`])])));
 const catalog=buildThemeCatalog(s);assert.equal(catalog.length,200);assert.equal(catalog[0].name,'题材204');assert.equal(catalog.at(-1).name,'题材5');
 s.preferences.themeOrders={$catalog:catalog};
 s.days.push(day('2026-11-02',[stock(1,['ＡＩ应用','AI应用',' AI应用 '])]));
 const next=buildThemeCatalog(s);assert.equal(next.length,200);assert.equal(next.filter(t=>t.name==='AI应用').length,1);assert.equal(next[0].name,'AI应用');
 s.preferences=assignStockTheme(s,'2026-11-02','甲股',' 题材0 ');assert.ok(derive(s).days.at(-1).stocks[0].themes.includes('题材0'));
});
test('题材库保留已缓存题材，手动新建优先，同日重复不会无限扩张',()=>{
 const s=base([day('2026-11-02',[stock(1,['芯片'])])]);
 s.preferences.themeOrders={$catalog:[{name:'历史题材',seenAt:'2026-10-01T00:00:00.000Z'},{name:'自建题材',seenAt:'2026-11-16T01:00:00.000Z'}]};
 const catalog=buildThemeCatalog(s);assert.deepEqual(catalog.map(t=>t.name),['自建题材','芯片','历史题材']);
 s.preferences.themeOrders.$catalog=catalog;assert.deepEqual(buildThemeCatalog(s),catalog);
});
test('为个股添加题材回补本轮标签和历史，同股下一轮不继承且不改变首板原组',()=>{
 const s=base([day('2026-11-02',[stock(1,['芯片']),stock(1,['农业'],'乙股')]),day('2026-11-03',[stock(2,['芯片'])]),day('2026-11-04',[]),day('2026-11-05',[stock(1,['算力'])])]);
 const original=structuredClone(s.days);s.preferences=assignStockTheme(s,'2026-11-03','甲股','机器人概念');const m=derive(s);
 assert.deepEqual(s.days,original);
 assert.deepEqual(m.days[0].groups[0].themes.map(g=>g.theme),['芯片','农业']);
 assert.ok(m.days[0].stocks[0].themes.includes('机器人概念'));
 assert.ok(m.days[1].stocks[0].themes.includes('机器人概念'));assert.deepEqual(m.days[3].stocks[0].themes,['算力']);
 assert.equal(historyFor(m,'机器人概念','2026-11-04',s.preferences)[0].text,'甲股 2板');
 assert.deepEqual(m.days[0].stocks.find(x=>x.name==='乙股').themes,['农业']);assert.equal(m.days[0].stocks.length,2);
});
test('添加题材复用已有规范名称、防止已合并题材重复，重新导入与补全代码后仍有效',()=>{
 const s=base([day('2026-11-02',[stock(1,['芯片']),stock(1,['AI应用'],'乙股')])]);
 s.preferences=assignStockTheme(s,'2026-11-02','甲股',' ＡＩ应用 ');assert.deepEqual(s.preferences.merges.$stockThemes['2026-11-02']['甲股'],['AI应用']);
 assert.equal(assignStockTheme(s,'2026-11-02','甲股','ai应用'),s.preferences);
 s.preferences=mergeThemes(s.preferences,'2026-11-02','AI应用','芯片');assert.equal(assignStockTheme(s,'2026-11-02','甲股','AI应用'),s.preferences);
 s.days[0]=day('2026-11-02',[stock(1,['芯片']),stock(1,['AI应用'],'乙股')]);
 s.days[0].metrics={'甲股':{name:'甲股',code:'000001.SZ'}};
 assert.deepEqual(derive(s).days[0].stocks[0].mergedThemes,[{source:'AI应用',target:'芯片'}]);
 assert.throws(()=>assignStockTheme(s,'2026-11-02','甲股',' '),/1–40/);
 assert.throws(()=>assignStockTheme(s,'2026-11-02','缺失股票','芯片'),/未找到/);
});

test('同轮换题材回补所有日期，最高板数共享，日板数不改变',()=>{
 const s=base([day('2026-11-02',[stock(1)]),day('2026-11-03',[stock(2,['文化传媒'])]),day('2026-11-04',[stock(3,['文化传媒'])]),day('2026-11-05',[])]);
 const m=derive(s);
 assert.deepEqual(m.days[0].stocks[0].themes,['游戏','传媒']);
 assert.equal(m.days[0].stocks[0].board,1);
 assert.equal(m.days[2].stocks[0].episodeMax,3);
 for(const theme of ['游戏','文化传媒'])assert.equal(historyFor(m,theme,'2026-11-05',s.preferences)[0].text,'甲股 3板');
 assert.equal(historyFor(m,'游戏','2026-11-04',s.preferences).length,0);
});
test('合集首板按当日题材归类，二板起显示永久题材且跨简称和来源保留',()=>{
 const markdown=(date,stocks)=>({...day(date,stocks),sourceFormat:'markdown'});
 const apple=(board,themes,name='甲股')=>({...stock(board,themes,name),code:'000001.SZ'});
 const s=base([
  markdown('2026-11-02',[apple(1,['游戏']),stock(1,['农业'],'乙股')]),
  markdown('2026-11-03',[apple(2,['AI应用'])]),
  day('2026-11-04',[]),
  markdown('2026-11-05',[apple(1,['芯片'],'甲新名')]),
  day('2026-11-06',[apple(2,['芯片'],'甲新名')]),
  day('2026-11-09',[stock(2,['零售'],'乙股')]),
 ]);
 s.permanentThemesByStock={'000001.SZ':['游戏','芯片','ＡＩ应用'],'甲股':['文化传媒'],'乙股':['农业']};
 const m=derive(s);
 assert.deepEqual(m.days[0].groups[0].themes.map(g=>g.theme),['游戏','农业']);
 assert.deepEqual(m.days[0].stocks[0].themes,['游戏']);
 assert.equal(m.days[0].groups[0].themes[0].stocks.length,1);
 assert.deepEqual(new Set(m.days[1].stocks[0].themes),new Set(['游戏','AI应用','芯片','传媒']));
 assert.deepEqual(m.days[3].stocks[0].themes,['芯片']);
 assert.deepEqual(new Set(m.days[4].stocks[0].themes),new Set(['游戏','芯片','AI应用']));
 assert.deepEqual(m.days[5].stocks[0].themes,['零售','农业']);
 assert.equal(themeLadderFor(m,'文化传媒','2026-11-06').activeDays,0);
 assert.equal(themeLadderFor(m,'AI应用','2026-11-02').activeDays,0);
});
test('股票简称对应多证券时永久归类依据代码，手动移除只调整该轮显示',()=>{
 const marked=(date,board,code,themes)=>({...day(date,[{...stock(board,themes),code}]),sourceFormat:'markdown'});
 const s=base([marked('2026-11-02',1,'000001.SZ',['芯片']),marked('2026-11-03',2,'000001.SZ',[]),
  day('2026-11-04',[]),marked('2026-11-05',2,'000002.SZ',['机器人'])]);
 s.permanentThemesByStock={'000001.SZ':['芯片','算力'],'000002.SZ':['机器人'],'甲股':['游戏']};
 let m=derive(s);
 assert.deepEqual(m.days[1].stocks[0].themes,['芯片','算力']);
 assert.deepEqual(m.days[3].stocks[0].themes,['机器人概念']);
 s.preferences=removeStockTheme(s,'2026-11-03','甲股','芯片');
 m=derive(s);
 assert.deepEqual(m.days[0].stocks[0].themes,['芯片']);
 assert.deepEqual(m.days[1].stocks[0].themes,['算力']);
 assert.deepEqual(s.permanentThemesByStock['000001.SZ'],['芯片','算力']);
});
test('只达到首板的股票不进历史',()=>{
 const s=base([day('2026-11-02',[stock(1)]),day('2026-11-03',[])]);assert.equal(derive(s).history.length,0);
});
test('缺失交易日不能被误判为结束，补齐后重新计算',()=>{
 const s=base([day('2026-11-02',[stock(2)]),day('2026-11-04',[])]);assert.equal(derive(s).history.length,0);
 s.days.push(day('2026-11-03',[]));assert.equal(derive(s).history[0].board,2);
});
test('不完整名单不终止追踪',()=>{
 const s=base([day('2026-11-02',[stock(2)]),day('2026-11-03',[],false),day('2026-11-04',[])]);assert.equal(derive(s).history.length,0);
});
test('周末连续、同股新一轮不继承旧题材',()=>{
 const s=base([day('2026-11-06',[stock(2)]),day('2026-11-09',[stock(3)]),day('2026-11-10',[]),day('2026-11-11',[stock(1,['芯片'])])]);
 const m=derive(s);assert.equal(m.episodes.length,2);assert.equal(m.history[0].board,3);assert.deepEqual(m.days[3].stocks[0].themes,['芯片']);
});
test('每日合并覆盖所有板数但不改变其他日期，历史回补不复活已合并题材',()=>{
 const s=base([day('2026-11-02',[stock(1),stock(2,['文化传媒'],'乙股')]),day('2026-11-03',[stock(2),stock(3,['游戏'],'乙股')])]);
 s.preferences=mergeThemes(s.preferences,'2026-11-03','游戏','文化传媒');const m=derive(s);
 assert.equal(m.days[0].stocks[0].themes.includes('游戏'),true);
 assert.equal(m.days[1].groups.some(b=>b.themes.some(t=>t.theme==='游戏')),false);
 assert.equal(m.days[1].stocks.length,2);
 assert.deepEqual(m.days[1].stocks[0].mergedThemes,[{source:'游戏',target:'传媒'}]);
 assert.deepEqual(m.days[0].stocks[0].mergedThemes,[]);
 s.preferences=mergeThemes(s.preferences,'2026-11-03','文化传媒','芯片');
 assert.deepEqual(derive(s).days[1].stocks[0].mergedThemes,[{source:'游戏',target:'芯片'}]);
});
test('同股板数重置开启新轮次',()=>{
 const s=base([day('2026-11-02',[stock(3)]),day('2026-11-03',[stock(1,['算力'])])]);const m=derive(s);
 assert.equal(m.episodes.length,2);assert.equal(m.history[0].board,3);assert.deepEqual(m.days[1].stocks[0].themes,['算力']);
});
test('单日手工合并不能通过累计题材回补到其他日期',()=>{
 const s=base([day('2026-11-02',[stock(1)]),day('2026-11-03',[stock(2)])]);
 s.preferences=mergeThemes(s.preferences,'2026-11-03','游戏','文化传媒');const m=derive(s);
 assert.deepEqual(m.days[0].stocks[0].themes,['游戏']);assert.deepEqual(m.days[1].stocks[0].themes,['传媒']);
});
test('自动与手动共享六条，最早记录被替换',()=>{
 const s=base([day('2026-11-02',[stock(2)]),day('2026-11-03',[])]);
 s.preferences.manual=Array.from({length:7},(_,i)=>({id:'m'+i,theme:'游戏',date:'2026-11-03',text:'手动'+i,createdAt:`12:00:0${i}`}));
 const h=historyFor(derive(s),'游戏','2026-11-03',s.preferences);assert.equal(h.length,6);assert.equal(h[0].text,'手动6');assert.equal(h.at(-1).text,'手动1');
});
test('缺失值始终置后，时间与数字排序正确',()=>{
 const stocks=[{name:'甲',metrics:{amount:100,firstLimit:'09:30:00'}},{name:'乙',metrics:{}},{name:'丙',metrics:{amount:2,firstLimit:'10:00:00'}}];
 assert.deepEqual(sortStocks(stocks,{field:'amount',direction:'desc'}).map(s=>s.name),['甲','丙','乙']);
 assert.deepEqual(sortStocks(stocks,{field:'amount',direction:'asc'}).map(s=>s.name),['丙','甲','乙']);
 assert.deepEqual(sortStocks(stocks).map(s=>s.name),['甲','丙','乙']);
});
test('统一排序覆盖全部日期并忽略旧的逐日排序设置',()=>{
 const s=base([day('2026-11-02',[stock(1,['游戏'],'甲'),stock(1,['游戏'],'乙')]),day('2026-11-03',[stock(2,['游戏'],'甲'),stock(2,['游戏'],'乙')])]);
 s.days[0].metrics={甲:{amount:200},乙:{amount:10}};s.days[1].metrics={甲:{amount:30},乙:{amount:500}};
 s.preferences.sorts={'2026-11-02':{field:'amount',direction:'asc'},global:{field:'amount',direction:'desc'}};
 let m=derive(s);assert.deepEqual(m.days.map(d=>d.groups[0].themes[0].stocks.map(x=>x.name)),[['甲','乙'],['乙','甲']]);
 s.preferences.sorts.global.direction='asc';m=derive(s);assert.deepEqual(m.days.map(d=>d.groups[0].themes[0].stocks.map(x=>x.name)),[['乙','甲'],['甲','乙']]);
});

test('早午以 13:00 为边界，12:59 计早，零值保留，缺失不混入午',()=>{
 const members=['09:25:00','11:00:00','12:59:00','12:59:59','13:00:00','14:50:00',null,'25:00:00'].map(firstLimit=>({metrics:{firstLimit}}));
 assert.deepEqual(countFirstLimitTimes(members),{early:4,late:2,unknown:2});
 assert.deepEqual(countFirstLimitTimes([]),{early:0,late:0,unknown:0});
});
test('二板多题材仍是一只股票，自定题材顺序只影响当日并保留合并规则',()=>{
 const s=base([day('2026-11-12',[stock(2,['文化传媒','芯片'])]),day('2026-11-13',[stock(3,['文化传媒','芯片'])])]);
 s.preferences.themeOrders={'2026-11-13':reorderThemes(['文化传媒','芯片'],'芯片','文化传媒')};
 let m=derive(s);assert.equal(m.days[1].groups[0].stocks.length,1);
 assert.deepEqual(m.days.map(d=>d.themeOrder),[['传媒','芯片'],['芯片','传媒']]);
 s.preferences=mergeThemes(s.preferences,'2026-11-13','芯片','文化传媒');m=derive(s);
 assert.deepEqual(m.days[1].themeOrder,['传媒']);assert.equal(m.days[1].groups[0].stocks.length,1);
});
test('列宽只调整相邻两列，保留总宽和最小宽，自定义宽度按日恢复',()=>{
 assert.deepEqual(resizeColumns([250,250,500],1,100),[250,350,400]);
 assert.deepEqual(resizeColumns([250,250,500],1,999),[250,630,120]);
 assert.deepEqual(resizeColumns([250,250,500],0,-999),[120,380,500]);
 const days=[{date:'a'},{date:'b'},{date:'c'}];assert.deepEqual(columnWeights(days,{}),[.75,.75,1.5]);
 assert.deepEqual(columnWeights(days,{columnWidths:{b:1.2,c:1.05}}),[.75,1.2,1.05]);
});

test('同日首板批次等待全部断板，只留最高纪录，时间为首板至末板',()=>{
 const s=base([day('2026-11-02',[stock(1,['芯片'],'甲'),stock(1,['芯片'],'乙'),stock(1,['芯片'],'丙')]),
   day('2026-11-03',[stock(2,['芯片'],'甲'),stock(2,['芯片'],'乙')]),day('2026-11-04',[stock(3,['芯片'],'甲')])]);
 assert.equal(historyFor(derive(s),'芯片','2026-11-04',s.preferences).length,0);
 s.days.push(day('2026-11-05',[]));const m=derive(s),h=historyFor(m,'芯片','2026-11-05',s.preferences);
 assert.equal(h.length,1);assert.equal(h[0].text,'甲 3板');assert.equal(h[0].members.length,3);
 assert.equal(h[0].startDate,'2026-11-02');assert.equal(h[0].lastDate,'2026-11-04');
 assert.equal(historyFor(m,'芯片','2026-11-04',s.preferences).length,0);
});
test('同批并列最高合成一条，不同首板日分别成批',()=>{
 const s=base([day('2026-11-02',[stock(1,['芯片'],'甲'),stock(1,['芯片'],'乙')]),
  day('2026-11-03',[stock(2,['芯片'],'甲'),stock(2,['芯片'],'乙'),stock(1,['芯片'],'丙')]),
  day('2026-11-04',[stock(2,['芯片'],'丙')]),day('2026-11-05',[])]);
 const h=historyFor(derive(s),'芯片','2026-11-05',s.preferences);assert.equal(h.length,2);
 assert.deepEqual(new Set(h[1].names),new Set(['甲','乙']));assert.equal(h[1].board,2);assert.equal(h[0].text,'丙 2板');
 assert.deepEqual(h.map(e=>e.startDate),['2026-11-03','2026-11-02']);
});
test('同批成员断板日期仍待确认时，不提前形成最高纪录',()=>{
 const s=base([day('2026-11-02',[stock(1,['芯片'],'甲'),stock(1,['芯片'],'乙')]),
 day('2026-11-03',[stock(2,['芯片'],'甲')],false),day('2026-11-04',[])]);
 assert.equal(historyFor(derive(s),'芯片','2026-11-04',s.preferences).length,0);
 s.days[1].complete=true;assert.equal(historyFor(derive(s),'芯片','2026-11-04',s.preferences)[0].text,'甲 2板');
});
test('当日合并题材后，同首板日先合批，再等待最高纪录完成',()=>{
 const s=base([day('2026-11-02',[stock(1,['游戏'],'甲'),stock(1,['文化传媒'],'乙')]),
 day('2026-11-03',[stock(2,['游戏'],'甲'),stock(2,['文化传媒'],'乙')]),day('2026-11-04',[stock(3,['文化传媒'],'乙')])]);
 s.preferences=mergeThemes(s.preferences,'2026-11-04','游戏','文化传媒');
 assert.equal(historyFor(derive(s),'文化传媒','2026-11-04',s.preferences).length,0);
 s.days.push(day('2026-11-05',[]));s.preferences=mergeThemes(s.preferences,'2026-11-05','游戏','文化传媒');
 const h=historyFor(derive(s),'文化传媒','2026-11-05',s.preferences);assert.equal(h.length,1);assert.equal(h[0].text,'乙 3板');
 assert.equal(historyFor(derive(s),'游戏','2026-11-05',{...s.preferences,merges:{}})[0].text,'甲 2板');
});
test('实际芯片样本：新亚制程替代同批四只二板，区间 11/04–11/06',reviewFixtureOptions,()=>{
 const s=readReviewFixture();
 const m=derive(s),h=historyFor(m,'芯片','2026-11-13',s.preferences),record=h.find(e=>e.startDate==='2026-11-04');
 assert.equal(record.text,'新亚制程 3板');assert.equal(record.lastDate,'2026-11-06');assert.equal(record.date,'2026-11-09');
 assert.equal(h.filter(e=>e.startDate==='2026-11-04').length,1);
 assert.equal(historyFor(m,'芯片','2026-11-06',s.preferences).some(e=>e.startDate==='2026-11-04'),false);
 const marketContext=/反包|二波|老龙|补涨|业绩|并购|重组|中报增长|三季报增长/;
 for(const [index,source] of s.days.entries()){
  const members=new Map();
  const unclassified=new Set();
  for(const item of source.stocks.filter(stock=>stock.board===1)){
   const titles=item.themes.filter(Boolean);
   if(!titles.length)unclassified.add(item.name);
   for(const title of titles){
    if(!members.has(title))members.set(title,new Set());
    members.get(title).add(item.name);
   }
  }
  const actual=m.days[index].groups.find(group=>group.board===1);
  assert.equal(m.days[index].date,source.date);
  for(const stock of m.days[index].stocks){
   assert.equal(stock.themes.length,new Set(stock.themes.map(themeKey)).size,source.date+' '+stock.name);
   assert.ok(stock.themes.every(label=>!marketContext.test(label)),source.date+' '+stock.name);
   const counts=stock.themes.map(theme=>stock.themeLimitUpCounts[theme]);
   assert.ok(counts.every((count,i)=>i===0 || count<=counts[i-1]),source.date+' '+stock.name);
  }
  assert.deepEqual(actual?.themes.map(group=>group.theme) || [],source.themeOrder.filter(title=>members.has(title)),source.date);
  for(const group of actual?.themes || [])assert.deepEqual(new Set(group.stocks.map(item=>item.name)),members.get(group.theme),source.date+' '+group.theme);
  assert.deepEqual(new Set(actual?.unclassified.map(item=>item.name)),unclassified,source.date);
 }
 const labelsFor=(date,name)=>m.days.find(day=>day.date===date).stocks.find(stock=>stock.name===name).themes;
 assert.deepEqual(labelsFor('2026-03-03','和顺石油'),['油气','充电桩']);
 assert.deepEqual(new Set(labelsFor('2026-03-19','奥瑞德')),new Set(['算力','算力租赁','RWA','稳定币','国产AI']));
 assert.deepEqual(labelsFor('2026-03-19','深华发A'),['消费电子','机器人概念']);
 const screenshot=m.days.find(day=>day.date==='2026-03-06').stocks.find(stock=>stock.name==='卓郎智能');
 assert.deepEqual(screenshot.themes.map(theme=>[theme,screenshot.themeLimitUpCounts[theme]]),[
  ['机器人概念',10],['算力',4],['电子布',3],['纺织',2],['PCB',1],['算力硬件',0],
 ]);
});

test('同题材首板更晚且末板更早的批次不入历史，外层仍在连板也生效',()=>{
 const s=base([day('2026-11-02',[stock(1,['农业'],'外层')]),
  day('2026-11-03',[stock(2,['农业'],'外层'),stock(1,['农业'],'内层')]),
  day('2026-11-04',[stock(3,['农业'],'外层'),stock(2,['农业'],'内层')]),
  day('2026-11-05',[stock(4,['农业'],'外层')])]);
 assert.deepEqual(historyFor(derive(s),'农业','2026-11-05',s.preferences),[]);
 s.days.push(day('2026-11-06',[]));const h=historyFor(derive(s),'农业','2026-11-06',s.preferences);
 assert.equal(h.length,1);assert.equal(h[0].text,'外层 4板');
});
test('同日结束的晚启动批次不单列，晚启动且晚结束的交叠批次仍保留',()=>{
 const s=base([day('2026-11-02',[stock(1,['农业'],'早批')]),
  day('2026-11-03',[stock(2,['农业'],'早批'),stock(1,['农业'],'晚批')]),
  day('2026-11-04',[stock(3,['农业'],'早批'),stock(2,['农业'],'晚批')]),day('2026-11-05',[])]);
 const endedTogether=historyFor(derive(s),'农业','2026-11-05',s.preferences);
 assert.equal(endedTogether.length,1);assert.equal(endedTogether[0].text,'早批 3板');
 s.days[3]=day('2026-11-05',[stock(3,['农业'],'晚批')]);s.days.push(day('2026-11-06',[]));
 assert.equal(historyFor(derive(s),'农业','2026-11-06',s.preferences).length,2);
});
test('包含筛选遵循当日题材合并，保留手动记录且不跨题材删除',()=>{
 const s=base([day('2026-11-02',[stock(1,['农业'],'外层')]),
  day('2026-11-03',[stock(2,['农业'],'外层'),stock(1,['水产品'],'内层')]),
  day('2026-11-04',[stock(3,['农业'],'外层'),stock(2,['水产品'],'内层')]),
  day('2026-11-05',[stock(4,['农业'],'外层')]),day('2026-11-06',[])]);
 assert.equal(historyFor(derive(s),'水产品','2026-11-06',s.preferences)[0].text,'内层 2板');
 s.preferences=mergeThemes(s.preferences,'2026-11-06','水产品','农业');
 s.preferences.manual=[{id:'keep',theme:'农业',date:'2026-11-06',text:'内层 2板（手工备注）'}];
 const h=historyFor(derive(s),'农业','2026-11-06',s.preferences);
 assert.equal(h.length,2);assert.equal(h[0].manual,true);assert.equal(h[1].text,'外层 4板');
});
test('实际农业样本：仅去除10/30至11/02红太阳，保留后续独立轮次',reviewFixtureOptions,()=>{
 const s=readReviewFixture();
 const h=historyFor(derive(s),'农业','2026-11-13',s.preferences);
 assert.equal(h.some(e=>e.name==='红太阳' && e.startDate==='2026-10-30'),false);
 assert.ok(h.some(e=>e.name==='东方海洋' && e.startDate==='2026-10-29' && e.lastDate==='2026-11-03' && e.board===4));
 assert.ok(h.some(e=>e.name==='红太阳' && e.startDate==='2026-11-06' && e.lastDate==='2026-11-09'));
});

test('实际机器人样本：同日结束保留锋龙、光洋三板，去除晚一天启动的二板批次',reviewFixtureOptions,()=>{
 const s=readReviewFixture();
 const h=historyFor(derive(s),'机器人概念','2026-11-13',s.preferences);
 assert.equal(h.some(e=>e.startDate==='2026-11-10' && e.lastDate==='2026-11-11'),false);
 const leader=h.find(e=>e.startDate==='2026-11-09' && e.lastDate==='2026-11-11');
 assert.equal(leader.board,3);assert.deepEqual(new Set(leader.names),new Set(['锋龙股份','光洋股份']));
 assert.ok(h.some(e=>e.name==='中重科技' && e.startDate==='2026-11-11' && e.lastDate==='2026-11-12'));
});

test('首板题材四种排序、差值正负、同值稳定、时间缺失置后',()=>{
 const groups=[['甲',4,3,1,0],['乙',3,0,3,0],['丙',2,1,1,0],['丁',4,1,3,0],['缺时',5,0,0,5]].map(([theme,n,early,late,unknown])=>({theme,stocks:Array(n).fill({}),times:{early,late,unknown}}));
 const names=(field,direction='desc')=>sortFirstBoardThemes(groups,{field,direction}).map(g=>g.theme);
 assert.deepEqual(names('total'),['缺时','甲','丁','乙','丙']);
 assert.deepEqual(names('early'),['甲','丙','丁','乙','缺时']);
 assert.deepEqual(names('late'),['乙','丁','甲','丙','缺时']);
 assert.deepEqual(names('balance'),['乙','丁','丙','甲','缺时']);
 assert.deepEqual(names('balance','asc'),['甲','丙','丁','乙','缺时']);
 assert.deepEqual(names('manual'),['甲','乙','丙','丁','缺时']);
});
test('题材排序与显式合并只作用于所选日期首板，合并后人数去重',()=>{
 const a=day('2026-11-02',[stock(1,['甲'],'一'),stock(1,['乙'],'二'),stock(1,['乙','丙'],'三'),stock(2,['甲'],'高板一'),stock(2,['甲'],'高板二')]);
 const b=day('2026-11-03',[stock(1,['甲'],'四'),stock(1,['乙'],'五'),stock(1,['乙'],'六')]);
 const s=base([a,b]);s.preferences.sorts.firstBoard={'2026-11-02':{field:'total',direction:'desc'}};
 const before=derive(base([a,b])),m=derive(s);
 assert.deepEqual(m.days[0].groups.find(g=>g.board===1).themes.map(g=>g.theme),['乙','甲','丙']);
 assert.deepEqual(m.days[1].groups.find(g=>g.board===1).themes.map(g=>g.theme),['甲','乙']);
 assert.deepEqual(m.days[0].groups.find(g=>g.board===2),before.days[0].groups.find(g=>g.board===2));
 s.preferences=mergeFirstBoardThemes(s.preferences,'2026-11-02','丙','乙');
 const merged=derive(s);
 const firstBoard=merged.days[0].groups.find(g=>g.board===1);
 assert.deepEqual(firstBoard.themes.map(g=>[g.theme,g.stocks.length]),[['乙',2],['甲',1]]);
 assert.deepEqual(merged.days[0].stocks.find(stock=>stock.name==='三').themes,['乙','丙']);
 assert.deepEqual(merged.days[1].firstBoardOrder,['甲','乙']);
});

test('同日个股标签合并保留同名首板分组和各组原始名单',()=>{
 const date='2026-11-02', nextDate='2026-11-03';
 const s=base([
  day(date,[stock(1,['油气'],'甲股'),stock(1,['航运'],'乙股'),stock(2,['油气'],'高板股')]),
  day(nextDate,[stock(2,['油气'],'甲股'),stock(2,['航运'],'乙股'),stock(3,['油气'],'高板股')]),
 ]);
 const firstGroups=model=>model.days[0].groups.find(g=>g.board===1).themes
  .map(g=>[g.theme,g.stocks.map(stock=>stock.name)]);
 const before=derive(s);
 s.preferences=mergeThemes(s.preferences,date,'油气','航运');
 assert.deepEqual(s.preferences.merges.$stockTagMerges[date],{'油气':'航运'});
 assert.equal(s.preferences.merges[date],undefined);
 const after=derive(s);
 assert.deepEqual(after.days[0].firstBoardOrder,['油气','航运']);
 assert.deepEqual(firstGroups(after),firstGroups(before));
 assert.deepEqual(after.days[0].stocks.find(stock=>stock.name==='高板股').themes,['航运']);
 assert.deepEqual(after.days[1].stocks.find(stock=>stock.name==='高板股').themes,['油气']);
});
