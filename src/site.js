// 胡桃法语门户的可编辑内容。
// 题库练习板块的数字来自真实题库（构建时生成 bank-stats.json）。
import stats from './bank-stats.json' with {type:'json'};
import {dailyWord,dailySentence} from './daily.js';

export const NAV=[
 {id:'',zh:'首页',fr:'Accueil'},
 {id:'lire',zh:'法国新闻',fr:'Actualités'},
 {id:'apprendre',zh:'系统学习',fr:'Apprendre'},
 {id:'exercer',zh:'题库练习',fr:"S'exercer"},
 {id:'professeurs',zh:'找老师',fr:'Professeurs'},
];

export const HERO={line1:'Un petit pas,',line2:'chaque jour.'};

// 今日推送：每日一词 / 一句按巴黎日期从 daily.js 的词库轮换；今日新闻取 breves.js 里最新的几条短讯。
export const TODAY={
 get word(){return dailyWord();},
 get sentence(){return dailySentence();},
};

// 题库：DELF B2 与 DALF C1 为真实题库，其余等级预留位置。
export const BANKS=[
 {id:'b2',exam:'DELF',level:'B2',href:'/b2/',image:'/images/card-b2.webp',total:stats.b2.total,categories:stats.b2.categories,storageKey:'noix-delf-b2-v1',note:'兑换码开通 · 账号云端同步',
  parts:[['long','长听力'],['short','短听力'],['reading1','阅读 1'],['reading2','阅读 2'],['writing','写作'],['speaking','口语']]},
 {id:'c1',exam:'DALF',level:'C1',href:'/c1/',image:'/images/card-c1.webp',imagePos:'84% center',total:stats.c1.total,categories:stats.c1.categories,storageKey:'noix-dalf-c1-v1',note:'兑换码开通 · 账号云端同步',
  parts:[['long','长听力'],['short','短听力'],['reading','阅读'],['writing','写作'],['speaking','口语']]},
];
export const UPCOMING_BANKS=[{exam:'DELF',level:'A2'},{exam:'DELF',level:'B1'}];

// 法国新闻：长文和生活小事见 articles.js（中法对照全文），短讯见 breves.js，听一听见 ecoutes-texts.js，更新方法见 docs/contenu.md。
export const NEWS={
 hero:{kicker:'Actualités',kickerZh:'法国新闻',title:'La France, en douceur.',subtitle:'慢慢读懂法国：新闻、生活小事和一点法国人的日常。'},
 filters:[
  {id:'all',zh:'全部'},
  {id:'recits',zh:'长文',fr:'Récits'},
  {id:'breves',zh:'短讯',fr:'Brèves'},
  {id:'histoires',zh:'生活小事',fr:'Petites histoires'},
  {id:'ecouter',zh:'音频',fr:'À écouter'},
 ],
 footerNote:'全部内容为编辑部撰写的中法对照读物，来源标注在每篇文末',
};
