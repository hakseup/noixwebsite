// 长文：Vie chère : trois mois de colère（2026 年 9–12 月法国反“生活太贵”运动）。
// 段落写法：[法语, 中文]。法语里 [[文字|键]] 是可点的词（键对应 glossary），{{?键}} 是小知识圆点（键对应 tips）。
// 其他块：h 小标题、brief 一分钟看懂、compare 两栏对比、timeline 时间线、bars 人数图、cards 数字卡片、art 手绘图、photo/duo 实拍、video 视频。

const COMMONS='https://commons.wikimedia.org/wiki/File:';

export const VIE_CHERE={
 id:'vie-chere-trois-mois',kind:'recit',feature:true,level:'B2',date:'2026-12-21',minutes:12,
 topic:'社会',title:'Vie chère : trois mois de colère',zh:'“生活太贵了”：法国街头的三个月',
 heroArt:'manifHero',heroNote:'插画：编辑部绘制，标语为游行中常见的口号，仅作示意',
 image:'/images/news/manif-brest-17-oct-foule.webp',imageNote:'摄影：Bretagne Debout · CC BY 4.0 · Wikimedia Commons',
 lead:'Depuis la mi-octobre, la France vit au rythme des manifestations contre la « vie chère ». Le samedi, des collectifs citoyens et des lycéens ; en semaine, les syndicats. Le 18 décembre, le gouvernement a pourtant fait adopter son budget 2027. Retour sur un mouvement, de ses causes à ses suites.',
 leadZh:'从十月中旬起，法国一直处在反“生活太贵”的游行节奏里：周六是公民团体和高中生，工作日是工会罢工。12 月 18 日，政府还是让 2027 年预算通过了。这篇文章从起因讲到后续，带你看懂这场运动。',
 summary:'从预算到街头：起因、时间线、人数和结果，一篇看懂。',
 body:[
  {t:'brief',items:[
   ['起因','油价和日常开销上涨，工资跟不上；政府的 2027 年预算又要省下约 540 亿欧元。'],
   ['谁上街','周六是公民团体和学生，工作日是 CGT、CFDT 等工会联合罢工。'],
   ['规模','10 月 17 日最多，内政部统计 55 万人；12 月 19 日降到约 7.3 万人。'],
   ['结果','预算靠宪法 49.3 条于 12 月 18 日通过：冻结住房补助，收紧退休人员税收减免。'],
  ]},

  {t:'h',fr:'Pourquoi maintenant ?',zh:'为什么是现在？'},
  ['Tout commence avec une sensation partagée : tout coûte plus cher. Le carburant, les courses, le loyer… et des salaires qui ne suivent pas. À partir du début du mois d’octobre, syndicats, médias et responsables politiques reprennent la même expression : la « lutte contre la [[vie chère|vie-chere]] ». Le mot n’est pas nouveau : en Outre-mer, il désigne depuis des décennies la colère contre des prix très élevés.',
   '一切都始于一种普遍的感受：什么都变贵了。油价、买菜、房租……工资却没有跟上。从 10 月初开始，工会、媒体和政界人士都用上了同一个说法：“反生活太贵”。这个词并不新：在法国海外省，它几十年来一直用来形容人们对高物价的不满。'],
  ['Au même moment, le gouvernement de Sébastien Lecornu prépare le budget 2027. Le 17 septembre, il annonce un effort d’environ 54 milliards d’euros. Les retraités sont mis à contribution, et les aides au logement (APL) ne seront pas revalorisées en 2027. Pour beaucoup, c’est [[la goutte d’eau qui fait déborder le vase|goutte]].',
   '与此同时，塞巴斯蒂安·勒科尔尼政府正在准备 2027 年预算。9 月 17 日，他宣布要节省约 540 亿欧元：退休人员要多出一份力，住房补助（APL）2027 年不再随物价上调。对很多人来说，这成了“压垮骆驼的最后一根稻草”。'],
  {t:'photo',key:'brest',tall:true},

  {t:'h',fr:'Deux rythmes, un même mot d’ordre',zh:'两种节奏，同一个口号'},
  {t:'compare',mid:['vie chère','同一个口号'],sides:[
   {tone:'orange',days:[5],fr:'Le samedi',zh:'周六 · 街头',items:['公民团体（包括“黄马甲”的协调组织）','高中生、大学生','10 月 17 日起，每个周六都有游行']},
   {tone:'blue',days:[1,3],fr:'En semaine',zh:'工作日 · 罢工',items:['联合工会：CFDT、CGT、FO、Unsa、FSU','公务员工会','11 月 5 日、11 月 17 日、12 月 1 日']},
  ]},
  ['Le mouvement avance sur deux jambes. Le samedi, des collectifs citoyens, dont la coordination des « gilets jaunes », descendent dans la rue avec des lycéens et des étudiants. En semaine, ce sont les syndicats qui appellent à la grève. Leurs revendications se ressemblent : de meilleurs salaires, des services publics qui fonctionnent et un budget moins dur pour les ménages modestes.',
   '这场运动靠“两条腿”走路。周六上街的是公民团体（包括“黄马甲”的协调组织），还有高中生和大学生；工作日则由工会号召罢工。他们的诉求大同小异：涨工资、保住正常运转的公共服务、让预算对普通家庭不那么严苛。'],

  {t:'h',fr:'Chronologie',zh:'时间线：从九月到圣诞前'},
  {t:'timeline',legend:[['rue','街头游行（多为周六）'],['gr','工会罢工（工作日）'],['gov','政府与议会']],items:[
   ['17 sept.','gov','Lecornu présente les grandes lignes du budget 2027 : environ 54 milliards d’euros d’économies.','勒科尔尼公布 2027 年预算大方向：节支约 540 亿欧元，退休人员和住房补助在列。'],
   ['29 sept.','gr','Les syndicats de la fonction publique manifestent contre le gel du point d’indice.','公务员工会上街，反对继续冻结工资指数点。'],
   ['début oct.','rue','L’expression « vie chère » s’impose dans le débat national.','“生活太贵”成为全国舆论的关键词。'],
   ['sam. 17 oct.','rue','Première grande journée : 550 000 manifestants selon l’Intérieur, 800 000 selon les organisateurs. Violences dans plusieurs villes.','第一个大日子：内政部统计 55 万人，组织方称 80 万；多个城市发生冲突。'],
   ['jeu. 5 nov.','gr','Grève intersyndicale : 575 000 manifestants (Intérieur), près de 1,6 million (CGT).','联合工会大罢工：内政部 57.5 万，CGT 称近 160 万。'],
   ['ven. 13 nov.','gov','Lecornu reçoit les syndicats de fonctionnaires et ouvre un mois de discussions sur les bas salaires.','总理接见公务员工会，开启为期一个月的低工资谈判，约定 12 月 11 日再谈。'],
   ['mar. 17 nov.','gr','Grève dans la fonction publique : 146 000 (Intérieur), plus de 500 000 (CGT).','公务员罢工：内政部 14.6 万，CGT 称 50 万以上。'],
   ['sam. 28 nov.','rue','44 500 manifestants : le mouvement s’essouffle.','4.45 万人上街，势头明显减弱。'],
   ['mar. 1er déc.','gr','48 000 manifestants (Intérieur), 100 000 (CGT). Moins de 2 % de grévistes dans la fonction publique d’État.','内政部 4.8 万，CGT 称 10 万；国家公务员罢工率不到 2%。'],
   ['mer. 16 déc.','gov','Le budget est adopté en nouvelle lecture à l’Assemblée, grâce au 49.3.','预算靠宪法 49.3 条在国民议会二读通过。'],
   ['ven. 18 déc.','gov','Adoption définitive du budget 2027 : les dernières motions de censure sont rejetées.','2027 年预算最终通过，最后的不信任动议被否决。'],
   ['sam. 19 déc.','rue','73 000 manifestants selon l’Intérieur, dont 5 500 à Paris. Heurts le soir aux Halles.','内政部统计 7.3 万人，其中巴黎 5500 人；晚上在 Les Halles 发生冲突。'],
  ]},
  {t:'video',yt:'J5L-zCl01Ow',channel:'FRANCE 24',dur:'3:35',title:'17 octobre : le « Ras le bol face à la vie chère, à la répression »',zh:'10 月 17 日第一个全国游行日的现场报道。'},

  {t:'h',fr:'Combien étaient-ils ?',zh:'到底有多少人上街？'},
  {t:'bars',label:'各次游行人数：内政部与组织方统计对比',rows:[
   ['17 oct.','sam.',550,800],['5 nov.','jeu.',575,1600],['17 nov.','mar.',146,500],['28 nov.','sam.',44.5,null],['1er déc.','mar.',48,100],['19 déc.','sam.',73,null],
  ],note:'单位：千人（k）。实色为内政部统计，虚线框为组织方（CGT 或活动发起方）公布；11 月 28 日和 12 月 19 日没有找到组织方的全国数字。'},
  ['Les chiffres varient toujours selon qui compte{{?chiffres}} : le ministère de l’Intérieur donne des estimations prudentes, les syndicats des chiffres beaucoup plus hauts. Mais les deux séries racontent la même histoire : après le pic d’octobre et de début novembre, la mobilisation a nettement baissé en décembre.',
   '人数总是取决于谁来数：内政部的估计偏保守，工会的数字高得多。但两组数字讲的是同一个故事：经过 10 月和 11 月初的高峰后，12 月的人数明显下降。'],
  {t:'photo',key:'marseille'},

  {t:'h',fr:'La réponse du gouvernement',zh:'政府怎么回应'},
  ['Le 13 novembre, Sébastien Lecornu reçoit les syndicats de fonctionnaires à Matignon. Il ouvre une discussion d’un mois, notamment sur la revalorisation des bas salaires, avec un nouveau rendez-vous fixé au 11 décembre. Mais le gouvernement refuse de dégeler le [[point d’indice|point]], la principale demande des syndicats.',
   '11 月 13 日，勒科尔尼在总理府接见公务员工会，开启为期一个月的讨论，重点是提高低工资，并约定 12 月 11 日再谈。但政府拒绝解冻工资指数点——这正是工会最主要的诉求。'],
  ['Côté budget, le gouvernement n’a pas de majorité à l’Assemblée nationale. Il utilise donc l’article 49.3{{?493}} de la Constitution, qui permet d’adopter un texte sans vote, sauf si une [[motion de censure|censure]] renverse le gouvernement. Toutes les motions sont rejetées : le budget 2027 est définitivement adopté le vendredi 18 décembre.',
   '预算方面，政府在国民议会没有多数，于是动用宪法第 49.3 条：法案可以不经表决就通过，除非议会用不信任动议推翻政府。所有不信任动议都被否决，2027 年预算于 12 月 18 日（周五）最终通过。'],
  {t:'art',k:'hemicycle',title:'示意图',zh:'国民议会里没有任何一方过半数（颜色代表不同党团，席位数仅作示意），政府只能动用 49.3 让预算通过。'},
  {t:'duo',items:['hemicycle','bourbon']},

  {t:'h',fr:'Ce qui change en 2027',zh:'2027 年会变的几件事'},
  {t:'cards',items:[
   {tone:'orange',fr:'Abattement des retraités',zh:'退休人员 10% 税收减免',was:'4 439 €',big:'1 000 €',note:'每户减免上限大幅降低；2025 年不用交税的退休家庭有一年过渡期'},
   {tone:'green',fr:'Pensions de base',zh:'基本养老金',big:'+1,8 %',note:'1 月 1 日照常随物价上调，富裕退休人员也一样'},
   {tone:'blue',fr:'APL · prime d’activité',zh:'住房补助 · 就业补贴',big:'gel',note:'2027 年冻结，不再随物价上调'},
   {tone:'red',fr:'Point d’indice',zh:'公务员工资指数点',big:'gel',note:'继续冻结；政府改为讨论提高最低几档工资'},
   {tone:'plum',fr:'Déficit public',zh:'公共赤字目标',big:'5 % du PIB',note:'2026 年为 5.4%，2027 年目标降到 5%'},
  ]},
  ['Le recul le plus commenté concerne l’[[abattement|abattement]] fiscal de 10 % des retraités : son plafond passe de 4 439 euros à 1 000 euros par foyer. Le gouvernement proposait 3 000 euros ; c’est le plafond voté par le Sénat qui a été retenu.',
   '最受关注的是退休人员 10% 的税收减免：每户上限从 4439 欧元降到 1000 欧元。政府原本提议 3000 欧元，最后采用的是参议院投票通过的上限。'],

  {t:'h',fr:'Et maintenant ?',zh:'接下来呢？'},
  ['Le texte doit encore passer devant le Conseil constitutionnel. Dans la rue, le mouvement [[s’est essoufflé|essouffler]] depuis octobre, mais la colère n’a pas disparu : les salaires et le [[pouvoir d’achat|pouvoir]] resteront au cœur du débat en 2027.',
   '预算还要经过宪法委员会审查。街头的人数比十月少了很多，但不满并没有消失：工资和购买力仍会是 2027 年的核心话题。'],
  {t:'photo',key:'dijon'},
  {t:'video',yt:'PLBU2thysDk',channel:'CLPRESS / Agence de presse',title:'19 décembre : aucune manifestation autorisée place de la République à Paris',zh:'12 月 19 日，圣诞前最后一个周六的巴黎现场。'},
 ],

 // 实拍图：均来自 Wikimedia Commons，按各自授权署名。
 photos:{
  brest:{src:'/images/news/manif-brest-17-oct.webp',pos:'center 45%',tag:'实拍 · 10 月 17 日',title:'布雷斯特：沿着坡道走下来的游行队伍',zh:'10 月 17 日第一个全国游行日，布雷斯特约有 1 万人上街（省政府数字）。',author:'Bretagne Debout',license:'CC BY 4.0',url:COMMONS+'Manifestation_du_17_octobre_2026_à_Brest_21.png'},
  marseille:{src:'/images/news/manif-marseille-17-nov.webp',pos:'center 60%',tag:'实拍 · 11 月 17 日',title:'马赛：“Éducation en lutte”（教育在抗争）',zh:'11 月 17 日公务员罢工日，教师和工会的队伍走在马赛街头。',author:'Gabriel from92',license:'CC0',url:COMMONS+'Manifestation_du_17_novembre_2026_à_Marseille_14.jpg'},
  dijon:{src:'/images/news/manif-dijon-1-dec.webp',pos:'center 30%',tag:'实拍 · 12 月 1 日',title:'第戎：高中生举着的双面标语牌',zh:'12 月 1 日第戎的游行。年底的队伍里，高中生占了不少，标语也越来越“网感”。',author:'Haldu',license:'CC0',url:COMMONS+'Pancarte_manifestation_du_1er_décembre_2026_à_Dijon.jpg'},
  hemicycle:{src:'/images/news/assemblee-hemicycle.webp',pos:'center',tag:'实拍',title:'国民议会半圆形会场',zh:'577 名议员在这里辩论预算。今年没有任何一方占多数。',author:'PanierAvide',license:'CC BY-SA 4.0',url:COMMONS+'Assemblée_nationale_(visite_septembre_2024)_41.jpg'},
  bourbon:{src:'/images/news/palais-bourbon.webp',pos:'center',tag:'实拍',title:'波旁宫',zh:'国民议会所在地，位于塞纳河左岸。',author:'Diego Delso',license:'CC BY-SA 4.0',url:COMMONS+'Palacio_Borbón,_París,_Francia,_2026-04-04,_DD_82-84_HDR.jpg'},
 },

 // 文中可点的词：kind 为卡片上的小标题。
 glossary:{
  'vie-chere':{kind:'Mot',fr:'la vie chère',zh:'生活成本高、物价贵',ex:'« Nous manifestons contre la vie chère. »'},
  goutte:{kind:'Expression',fr:'la goutte d’eau qui fait déborder le vase',zh:'压垮骆驼的最后一根稻草（字面：让水杯溢出的那一滴水）',ex:'« Cette hausse, c’est la goutte d’eau qui fait déborder le vase. »'},
  point:{kind:'Mot',fr:'le point d’indice',zh:'公务员工资指数点（决定公务员基本工资的数值）',ex:'« Le point d’indice est gelé depuis 2024. »'},
  censure:{kind:'Mot',fr:'une motion de censure',zh:'不信任动议（议会推翻政府的投票）',ex:'« La motion de censure a été rejetée. »'},
  abattement:{kind:'Mot',fr:'un abattement',zh:'（税收）减免额',ex:'« L’abattement de 10 % est plafonné. »'},
  essouffler:{kind:'Mot',fr:'s’essouffler',zh:'（运动、势头）减弱；本义是喘不过气',ex:'« Le mouvement commence à s’essouffler. »'},
  pouvoir:{kind:'Mot',fr:'le pouvoir d’achat',zh:'购买力',ex:'« Le pouvoir d’achat est la première préoccupation des Français. »'},
 },
 tips:{
  '493':{title:'L’article 49.3',zh:'宪法第 49 条第 3 款：政府可以让一项法案不经国民议会表决直接通过。代价是议员可以提出不信任动议，如果过半数通过，政府就要下台。',more:'2027 年预算靠它在 12 月 16 日、18 日先后通过。'},
  chiffres:{title:'为什么有两个人数？',zh:'内政部和组织方各数各的，方法和立场都不同，差两三倍很常见。媒体通常两个都报。'},
  origine:{title:'“vie chère” 从哪来？',zh:'这个说法在法国海外省用了几十年，指当地物价远高于本土。2026 年秋天被全国借用。'},
 },
 question:{fr:'Selon vous, pourquoi la mobilisation a-t-elle baissé en décembre ?',zh:'你觉得 12 月的人数为什么下降了？',hint:'可以从这些角度想：节日临近、罢工要扣工资、预算已经通过、天气变冷。试着用 parce que、à cause de、depuis que 写两三句。'},
 vocab:[['la vie chère','生活成本高、物价贵'],['une manifestation','游行示威'],['faire grève','罢工'],['l’intersyndicale','工会联盟（多个工会联合）'],['le pouvoir d’achat','购买力'],['le point d’indice','公务员工资指数点'],['geler','冻结（gel 冻结）'],['un abattement','（税收）减免额'],['une motion de censure','不信任动议'],['s’essouffler','（运动）势头减弱']],
 sources:[
  {name:'franceinfo · 10–12 月多篇直播与解读'},
  {name:'Ouest-France · 10 月 17 日、11 月 5 日、12 月 16 日报道'},
  {name:'ICI（France Bleu）· 11 月 5 日联合罢工'},
  {name:'France 24 / AFP · 9 月 17 日预算公布'},
  {name:'Outre-mer La 1ère · 关于“vie chère”的由来'},
  {name:'RTS、La Libre · 12 月 19 日游行'},
  {name:'Moneyvox · 2027 年预算条款'},
  {name:'视频：FRANCE 24（YouTube）',url:'https://www.youtube.com/watch?v=J5L-zCl01Ow'},
  {name:'视频：CLPRESS（YouTube）',url:'https://www.youtube.com/watch?v=PLBU2thysDk'},
  {name:'实拍图：Wikimedia Commons，作者与授权见各图图注',url:'https://commons.wikimedia.org/'},
 ],
};
