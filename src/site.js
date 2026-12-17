// 胡桃法语门户的可编辑内容。
// 题库练习板块的数字来自真实题库（构建时生成 bank-stats.json）；
// 带 sample: true 的内容用于展示版式。
import stats from './bank-stats.json';

export const NAV=[
 {id:'',zh:'首页',fr:'Accueil'},
 {id:'lire',zh:'法国新闻',fr:'Actualités'},
 {id:'apprendre',zh:'系统学习',fr:'Apprendre'},
 {id:'exercer',zh:'题库练习',fr:"S'exercer"},
 {id:'professeurs',zh:'找老师',fr:'Professeurs'},
];

export const HERO={line1:'Un petit pas,',line2:'chaque jour.'};

// 今日推送（一词 / 一句 / 新闻）
export const TODAY={
 word:{sample:true,fr:'la flânerie',ipa:'[flɑnʁi]',pos:'n.f.',theme:'城市生活',zh:'闲逛、漫步；带着好奇心在城里随意走走。',example:'« Paris se découvre par la flânerie. »'},
 sentence:{sample:true,fr:'« Il n’est jamais trop tard pour apprendre. »',zh:'学习永远不嫌晚。',note:'il n’est jamais trop tard pour + inf.：做某事永远不晚'},
 news:[
  {id:'terrasses',sample:true,title:'Les cafés gardent leurs terrasses l’hiver',zh:'咖啡馆在冬天保留露天座位',topic:'生活',level:'B1',minutes:3,audio:true},
  {id:'teletravail',sample:true,title:'Le télétravail redessine les villes moyennes',zh:'远程办公如何改变中等城市',topic:'社会',level:'B2',minutes:6,audio:false},
  {id:'sommeil',sample:true,title:'Sommeil : ce que la recherche a vraiment prouvé',zh:'关于睡眠，研究证实了什么',topic:'科技',level:'C1',minutes:8,audio:true},
 ],
};

// 题库：DELF B2 与 DALF C1 为真实题库，其余等级预留位置。
export const BANKS=[
 {id:'b2',exam:'DELF',level:'B2',href:'/b2/',image:'/images/card-b2.webp',total:stats.b2.total,categories:stats.b2.categories,storageKey:'noix-delf-b2-v1',note:'兑换码开通 · 账号云端同步',
  parts:[['long','长听力'],['short','短听力'],['reading1','阅读 1'],['reading2','阅读 2'],['writing','写作'],['speaking','口语']]},
 {id:'c1',exam:'DALF',level:'C1',href:'/c1/',image:'/images/card-c1.webp',total:stats.c1.total,categories:stats.c1.categories,storageKey:'noix-dalf-c1-v1',note:'兑换码开通 · 账号云端同步',
  parts:[['long','长听力'],['short','短听力'],['reading','阅读'],['writing','写作'],['speaking','口语']]},
];
export const UPCOMING_BANKS=[{exam:'DELF',level:'A2'},{exam:'DELF',level:'B1'}];

// 法国新闻（版式占位）
export const READ={
 filters:['全部',...new Set(TODAY.news.map(article=>article.topic))],
 articles:TODAY.news,
 dictations:Array.from({length:4},(_,i)=>({sample:true,id:i,title:'Dictée '+(i+1),segments:0})),
};
