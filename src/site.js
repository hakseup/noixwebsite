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

// 法国新闻：按设计稿排版的示例内容（sample: true）。正式文章上线后替换这里即可。
export const NEWS={
 hero:{kicker:'Actualités',kickerZh:'法国新闻',title:'La France, en douceur.',subtitle:'慢慢读懂法国：新闻、生活小事和一点法国人的日常。'},
 filters:[
  {id:'all',zh:'全部'},
  {id:'recits',zh:'长文',fr:'Récits'},
  {id:'breves',zh:'短讯',fr:'Brèves'},
  {id:'histoires',zh:'生活小事',fr:'Petites histoires'},
  {id:'ecouter',zh:'音频',fr:'À écouter'},
 ],
 feature:{sample:true,kind:'长文',fr:'Récit',minutes:4,image:'/images/news-feature.webp',
  title:'À Strasbourg, le marché de Noël ouvre ses chalets',zh:'斯特拉斯堡圣诞集市开张',
  lead:'Plus de trois cents chalets s’installent au pied de la cathédrale, entre vin chaud et bredele. Le soir, la place sent la cannelle.',
  leadZh:'三百多个木屋摊位在大教堂脚下摆开，傍晚的广场满是肉桂的香味。'},
 breves:[
  {sample:true,date:'17 déc.',title:'Paris : les patinoires d’hiver ouvrent leurs portes',zh:'巴黎冬季溜冰场陆续开放'},
  {sample:true,date:'17 déc.',title:'La galette des rois arrive déjà en boulangerie',zh:'国王饼已经悄悄上架'},
  {sample:true,date:'16 déc.',title:'Vacances de Noël : les gares s’attendent à une forte affluence',zh:'圣诞假期，火车站预计客流高峰'},
  {sample:true,date:'15 déc.',title:'Météo : un froid sec attendu ce week-end',zh:'周末将迎来干冷天气'},
  {sample:true,date:'12 déc.',title:'Lyon : les illuminations attirent les promeneurs',zh:'里昂灯光吸引了散步的人们'},
 ],
 histoires:[
  {sample:true,title:'La bise : combien, et où ?',zh:'贴面礼：亲几下？各地不一样',minutes:1},
  {sample:true,title:'On ne dit pas « bon appétit » partout',zh:'“祝你胃口好”不是哪里都能说',minutes:1},
  {sample:true,title:'Le dimanche, presque tout est fermé',zh:'周日，几乎所有店都关门',minutes:1},
  {sample:true,title:'Pourquoi le café est moins cher au comptoir',zh:'为什么在吧台喝咖啡更便宜',minutes:1},
 ],
 recits:[
  {sample:true,image:'/images/news-cafe.webp',minutes:9,title:'Une journée dans un café de quartier',zh:'街角咖啡馆的一天',summary:'从早上七点第一杯浓缩，到深夜最后一杯红酒。'},
  {sample:true,image:'/images/news-tour.webp',minutes:8,title:'Montmartre, loin des touristes',zh:'远离游客的蒙马特',summary:'绕过人群，山坡另一边是葡萄园和安静的小巷。'},
  {sample:true,image:'/images/news-jardins.webp',minutes:7,title:'Les jardins partagés de Paris',zh:'巴黎的共享菜园',summary:'楼顶、铁路边、学校后院，巴黎人在城市缝隙里种菜。'},
 ],
 audios:[
  {sample:true,title:'Une rue, une histoire : la rue Mouffetard',zh:'一条街，一段故事',minutes:8},
  {sample:true,title:'Ce que disent les cloches de Notre-Dame',zh:'圣母院的钟声',minutes:6},
  {sample:true,title:'Le marché d’Aligre, un samedi matin',zh:'阿里格尔集市的周六早晨',minutes:5},
 ],
 footer:['关于我们','投稿与纠错','新闻来源说明','联系我们'],
 footerNote:'文章为编辑整理的中法对照读物，图片与内容版权归原作者',
};
