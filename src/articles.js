// 法国新闻板块的中法对照文章（编辑部原创撰写，事实部分在 sources 里注明出处）。
// 每篇文章：body 为 [法语段落, 中文段落]；vocab 为 [法语, 中文]。
// 新增文章：在 ARTICLES 里加一项，kind 选 recit（长文）或 histoire（生活小事）；最新的一篇长文自动成为新闻页头条。短讯在 breves.js，听一听在 ecoutes-texts.js。
// 图文长文（小标题、时间线、实拍、视频、可点的词）写法见 src/articles/vie-chere.js。

import {VIE_CHERE} from './articles/vie-chere.js';
import {RESEAUX} from './articles/reseaux-sociaux.js';
import {CLIMAT} from './articles/climat-2026.js';
import {ETUDIANTS} from './articles/etudiants-etrangers.js';
import {LOYERS} from './articles/loyers.js';
import {SHEIN} from './articles/ultra-fast-fashion.js';
import {BUCHE} from './articles/buche.js';
import {NATALITE} from './articles/natalite.js';
import {LOUVRE} from './articles/louvre.js';
import {SIGNATURES} from './articles/500-signatures.js';
import {NOEL_SEUL} from './articles/noel-seul.js';
import {BREVES_LIST} from './breves.js';
import {ECOUTES_LIST} from './ecoutes.js';

// 估算阅读时间：只数正文段落；长文里有图表、时间线的，可以在文章里直接写 minutes。
const minutes=body=>Math.max(1,Math.round(body.filter(Array.isArray).reduce((n,[fr])=>n+fr.split(/\s+/).length,0)/130));

// 长文按发布时间从新到旧排；最上面那篇就是新闻页的头条。
const LIST=[
 RESEAUX,CLIMAT,ETUDIANTS,LOYERS,SHEIN,NATALITE,LOUVRE,BUCHE,SIGNATURES,NOEL_SEUL,
 VIE_CHERE,
 {
  id:'strasbourg-noel-2026',kind:'recit',level:'B1',date:'2026-12-18',image:'/images/news-feature.webp',imageNote:'配图为冬日巴黎街景，仅作氛围示意',
  topic:'节日',title:'À Strasbourg, le marché de Noël ouvre ses chalets',zh:'斯特拉斯堡圣诞集市开张',
  lead:'Près de trois cents chalets s’installent au pied de la cathédrale, entre vin chaud et bredele. Le soir, la place sent la cannelle.',
  leadZh:'近三百个木屋摊位在大教堂脚下摆开，热红酒与 bredele 小饼干之间，傍晚的广场满是肉桂香。',
  summary:'法国最古老的圣诞集市，今年开到 12 月 24 日。',
  body:[
   ['Il est quatorze heures, ce vendredi 27 novembre, quand les volets des premiers chalets se lèvent place Broglie. Il fait froid, le ciel est blanc, mais une petite foule attend déjà, les mains autour d’un gobelet de vin chaud. Pour Strasbourg, c’est le vrai début de l’hiver : le Christkindelsmärik, le « marché de l’Enfant Jésus », vient d’ouvrir.',
    '11 月 27 日，周五下午两点，布罗伊广场上第一批木屋的挡板缓缓升起。天很冷，天空发白，但已经有一小群人等在那里，双手捧着一杯热红酒。对斯特拉斯堡来说，这才是冬天真正的开始：Christkindelsmärik，“圣婴集市”，开张了。'],
   ['Ce marché est le plus ancien de France. Les archives de la ville en parlent dès 1570. À l’époque, on y achetait des jouets, des bougies et des gâteaux pour les enfants. Quatre siècles et demi plus tard, l’esprit n’a pas tellement changé : on vient toujours ici pour faire ses cadeaux, mais surtout pour se promener, goûter et regarder.',
    '这是法国最古老的圣诞集市，城市档案早在 1570 年就有记载。那时人们在这里给孩子买玩具、蜡烛和点心。四个半世纪过去了，集市的精神并没有太大变化：人们依旧来这里买礼物，但更多是为了逛一逛、尝一尝、看一看。'],
   ['Cette année, 299 chalets sont répartis entre huit marchés, de la place de la Cathédrale à la place Saint-Thomas, en passant par la rue des Hallebardes et la place du Marché-aux-Poissons. Chaque lieu a son ambiance. Autour de la cathédrale, on trouve surtout de l’artisanat : santons, boules de verre, nappes brodées. Sur la place Kléber, le « Village du Partage » réunit plus de cent associations qui présentent leurs actions de solidarité.',
    '今年共有 299 个木屋，分布在八个集市里：从大教堂广场到圣托马斯广场，途经长戟街和鱼市广场。每个地方都有自己的气氛。大教堂周围多是手工艺品：圣诞马槽小人、玻璃球、绣花桌布。克莱贝尔广场上的“分享村”聚集了一百多个公益组织，介绍他们的互助项目。'],
   ['Au centre de la place Kléber se dresse le Grand Sapin. Il mesure trente mètres et pèse environ onze tonnes. Il vient de la forêt domaniale de Walscheid, en Moselle, où il a poussé pendant plus de quatre-vingt-dix ans. Chaque soir, de seize heures à vingt et une heures, un spectacle de lumière et de musique l’anime toutes les heures. Les enfants lèvent la tête ; les adultes sortent leur téléphone.',
    '克莱贝尔广场中央矗立着“大冷杉”。它高三十米，重约十一吨，来自摩泽尔省瓦尔沙伊德国有林，在那里生长了九十多年。每天傍晚四点到晚上九点，每个整点都有一场灯光音乐表演。孩子们仰起头，大人们拿出手机。'],
   ['Mais le marché de Noël, c’est d’abord une affaire de goût. On commence souvent par un vin chaud, rouge ou blanc — en Alsace, le blanc est très apprécié. Puis on achète un sachet de bredele, ces petits biscuits de Noël à l’anis, à la cannelle ou aux amandes. Chaque famille alsacienne a ses recettes, et beaucoup en préparent une dizaine de sortes au mois de décembre.',
    '不过圣诞集市首先是一件关于味道的事。人们往往从一杯热红酒开始，红的或白的都有——在阿尔萨斯，白葡萄酒做的热酒很受欢迎。接着买一袋 bredele，这种圣诞小饼干有茴香、肉桂或杏仁味。每个阿尔萨斯家庭都有自己的配方，很多人家十二月要做上十来种。'],
   ['Il y a aussi le pain d’épices, les bretzels, les marrons chauds et, pour les plus courageux, une part de tarte flambée mangée debout, dans le vent. Beaucoup d’Alsaciens ont leur petit rituel : un tour des chalets en fin d’après-midi, quelques dégustations, et le retour à la maison avant la foule du samedi soir.',
    '还有香料蜂蜜面包、碱水结、热栗子；胆子大的，会站在风里吃一块火焰薄饼。很多阿尔萨斯人都有自己的小习惯：傍晚把木屋逛一圈，这儿尝一点那儿尝一点，赶在周六晚上人潮之前回家。'],
   ['Car la foule est l’autre visage du marché. Le week-end, les rues du centre sont très chargées, et des contrôles sont organisés aux entrées de la Grande-Île. La ville conseille de venir en semaine, de préférence en fin de matinée, et de laisser la voiture au parking relais pour prendre le tram. Les chalets sont ouverts de 11 h 30 à 21 h, avec des nocturnes jusqu’à 22 h les vendredis et samedis avant Noël.',
    '人潮是集市的另一面。周末市中心的街道非常拥挤，大岛（老城区）入口处还设有安检。市政府建议工作日来，最好是上午晚些时候，把车停在换乘停车场，改乘有轨电车。木屋营业时间为 11:30 到 21:00，圣诞前的周五、周六延长到 22:00。'],
   ['Le marché a aussi une dimension écologique. Depuis plusieurs années, les gobelets sont consignés : on paie un euro de plus, que l’on récupère en rendant le gobelet, à moins de le garder en souvenir. Chaque année, le dessin change, et certains visiteurs en font la collection. Les exposants doivent aussi respecter une charte qui limite les produits sans lien avec Noël ou avec la région.',
    '集市也有环保的一面。几年来，杯子都实行押金制：多付一欧元，还杯时退回，除非你想留作纪念。杯子图案每年都换，有些游客专门收集。摊主还要遵守一份章程，限制出售与圣诞或本地无关的商品。'],
   ['Pour les commerçants, ces quatre semaines comptent beaucoup. Certains artisans réalisent ici une grande partie de leur chiffre d’affaires de l’année. Mais le rythme est épuisant : près de dix heures par jour dans un chalet à peine chauffé, sept jours sur sept. Et pourtant, beaucoup d’exposants reviennent d’une année sur l’autre, fidèles à leur emplacement.',
    '对商贩来说，这四周非常重要。有些手艺人一年中很大一部分营业额都在这里完成。但节奏很累人：每天近十小时待在几乎没有暖气的木屋里，一周七天无休。尽管如此，很多摊主年年都回来，守着自己的老位置。'],
   ['Le marché fermera ses chalets le jeudi 24 décembre à dix-huit heures, juste avant le réveillon. Le Grand Sapin, lui, restera illuminé jusqu’au 3 janvier, tout comme la patinoire installée dans la cour du palais Rohan. Il reste donc quelques jours pour aller y faire un tour — et, peut-être, apprendre à dire « joyeux Noël » en alsacien : « E gueti Wihnachte ! »',
    '集市将在 12 月 24 日周四晚六点、平安夜大餐之前关门。大冷杉的灯会一直亮到 1 月 3 日，罗昂宫庭院里的溜冰场也开到那天。所以还有几天时间可以去逛一逛——说不定还能学会用阿尔萨斯话说“圣诞快乐”：« E gueti Wihnachte ! »'],
  ],
  vocab:[['le chalet','木屋（集市摊位）'],['les bredele','阿尔萨斯圣诞小饼干'],['le gobelet consigné','押金杯'],['une nocturne','夜间延长营业'],['le parking relais','换乘停车场'],['le chiffre d’affaires','营业额']],
  sources:[{name:'Strasbourg, capitale de Noël（市政府官网）',url:'https://noel.strasbourg.eu/'},{name:'The Wom Travel：2026 年集市日期与木屋数量',url:'https://www.thewomtravel.fr/france/marche-noel-strasbourg-2026-dates-nouveautes-chalets.html'}],
 },
 {
  id:'cafe-de-quartier',kind:'recit',level:'B1',date:'2026-12-16',image:'/images/news-cafe.webp',
  topic:'生活',title:'Une journée dans un café de quartier',zh:'街角咖啡馆的一天',
  summary:'从早上七点第一杯浓缩，到深夜最后一杯红酒。',
  body:[
   ['Sept heures du matin. Le patron lève le rideau de fer, allume la machine à café et pose sur le comptoir une corbeille de croissants livrés par la boulangerie d’à côté. Les premiers clients arrivent presque aussitôt : un livreur, une infirmière qui sort de sa garde de nuit, un retraité qui lit le journal en entier, page après page.',
    '早上七点。老板拉起卷帘门，打开咖啡机，把隔壁面包店送来的一篮羊角面包放到吧台上。第一批客人几乎同时到来：一个送货员，一位刚下夜班的护士，一位会把报纸从头到尾一页页读完的退休老人。'],
   ['Le matin, tout se passe au comptoir. On commande « un petit noir » ou « un crème », on échange trois mots sur la météo, et on repart. Ici, personne ne s’assoit : c’est plus rapide, et c’est moins cher. Le prix d’un expresso debout est souvent inférieur de quelques dizaines de centimes à celui servi en salle.',
    '早上，一切都在吧台完成。点一杯“小黑咖啡”（浓缩）或一杯“奶油咖啡”（咖啡加热奶），聊两句天气，然后离开。这时没人坐下：站着更快，也更便宜。站着喝的浓缩，价格常常比坐在店里便宜几十欧分。'],
   ['Vers dix heures, l’ambiance change. Des étudiants s’installent avec leur ordinateur, une mère de famille donne rendez-vous à une amie, deux collègues préparent une réunion. Le café devient un bureau, un salon, parfois une salle d’attente. Le patron connaît la plupart des habitués par leur prénom et sait déjà ce qu’ils vont commander.',
    '十点左右，气氛变了。学生们带着电脑坐下，一位妈妈约了朋友，两个同事在准备会议。咖啡馆变成了办公室、客厅，有时还是候车室。老板叫得出大多数熟客的名字，也知道他们要点什么。'],
   ['À midi, c’est le coup de feu. Le café sert un plat du jour — aujourd’hui, une blanquette de veau — et les tables se remplissent en dix minutes. Les serveurs passent entre les chaises avec trois assiettes sur le bras. En une heure et demie, il faut servir tout le monde : les clients ont rarement plus d’une heure de pause.',
    '中午是最忙的时候。咖啡馆供应每日套餐——今天是白汁炖小牛肉——十分钟之内桌子就坐满了。服务员胳膊上托着三个盘子在椅子间穿梭。一个半小时内要招呼完所有人：客人很少有超过一小时的午休。'],
   ['L’après-midi est plus calme. C’est le moment des cafés allongés, des chocolats chauds et des longues conversations. Puis, à partir de dix-huit heures, arrive l’heure de l’apéro. On commande un verre de vin, une bière, une planche de charcuterie à partager. La terrasse, même en hiver, est pleine grâce aux chauffages.',
    '下午比较安静，是喝美式、热巧克力和长谈的时间。到了傍晚六点，开始了餐前小酌。人们点一杯葡萄酒、一杯啤酒，或者一份拼盘冷肉一起分着吃。就算是冬天，有了取暖器，露台照样坐满。'],
   ['En France, le nombre de cafés a beaucoup diminué depuis les années 1960. Mais dans les quartiers, ils restent des lieux essentiels : on y croise ses voisins, on y laisse un double de ses clés, on y apprend les nouvelles du quartier. Le soir, quand le dernier client est parti, le patron remonte les chaises sur les tables. Demain, à sept heures, tout recommencera.',
    '自 1960 年代以来，法国咖啡馆的数量大幅减少。但在各个街区，它们仍是不可缺少的地方：在这里碰见邻居，把备用钥匙寄放在这里，打听街坊的新鲜事。晚上最后一位客人走后，老板把椅子倒扣到桌上。明天早上七点，一切又重新开始。'],
  ],
  vocab:[['le rideau de fer','卷帘门'],['un petit noir','一杯浓缩咖啡（口语）'],['un habitué','熟客'],['le coup de feu','（餐馆）最忙的时段'],['le plat du jour','每日特餐']],
  sources:[{name:'编辑部根据巴黎街区咖啡馆的日常整理',url:''}],
 },
 {
  id:'montmartre-loin-des-touristes',kind:'recit',level:'B2',date:'2026-12-12',image:'/images/news-tour.webp',imageNote:'配图为巴黎街景，仅作氛围示意',
  topic:'城市',title:'Montmartre, loin des touristes',zh:'远离游客的蒙马特',
  summary:'绕过人群，山坡另一边是葡萄园和安静的小巷。',
  body:[
   ['Sur la place du Tertre, il est difficile de faire un pas sans croiser un portraitiste ou un groupe de touristes. Pourtant, il suffit de descendre quelques marches, côté nord, pour découvrir un autre Montmartre : celui des escaliers vides, des jardins cachés et des chats qui dorment sur les murets.',
    '在小丘广场，几乎每走一步都会碰到画肖像的画家或旅行团。可只要从北边走下几级台阶，就能发现另一个蒙马特：空荡荡的台阶、隐蔽的花园，还有睡在矮墙上的猫。'],
   ['Rue des Saules, on tombe sur une curiosité : une vigne en pleine ville. Le Clos Montmartre a été planté en 1933 par des habitants qui voulaient rappeler le passé agricole de la butte. Aujourd’hui, près de deux mille pieds de vigne y poussent sur la pente, et les bouteilles sont vendues au profit des œuvres sociales du quartier.',
    '在柳树街，会遇到一件稀奇事：城市中间有一片葡萄园。蒙马特葡萄园由当地居民于 1933 年种下，为的是纪念这座山丘的农业往昔。如今近两千株葡萄藤长在斜坡上，酿出的酒售卖所得用于本区的公益事业。'],
   ['Chaque année, en octobre, la Fête des Vendanges attire des milliers de visiteurs. Mais le reste du temps, la vigne est presque invisible, cachée derrière une grille. Juste à côté, le cabaret du Lapin Agile, avec sa façade rose et ses volets verts, rappelle l’époque où Picasso et Apollinaire fréquentaient le quartier.',
    '每年十月的葡萄收获节会吸引成千上万的游客。但在其余时间，葡萄园几乎看不见，藏在一道铁栅栏后面。紧挨着的“狡兔酒馆”，粉色外墙配绿色百叶窗，让人想起毕加索和阿波利奈尔常来这一带的年代。'],
   ['Plus loin, l’avenue Junot est l’une des rues les plus calmes de Paris. On y trouve des maisons d’artistes des années 1920 et, au bout d’un petit passage, la villa Léandre, une impasse bordée de maisons en brique qui ressemble à un coin de Londres. Les habitants y vivent comme dans un village, et demandent seulement aux promeneurs de parler à voix basse.',
    '再往前，朱诺大道是巴黎最安静的街道之一。这里有 1920 年代的艺术家住宅，一条小通道的尽头是莱昂德尔别墅巷，两旁都是砖房，像是伦敦的一角。居民们在这里过着村庄般的日子，只请散步的人说话小声一点。'],
   ['Le meilleur moment pour cette promenade, c’est le matin en semaine, avant dix heures. La lumière est douce, les cafés ouvrent à peine, et l’on entend encore les oiseaux. On peut terminer la balade au square Suzanne-Buisson, un jardin discret où, selon la légende, saint Denis aurait lavé sa tête après avoir été décapité.',
    '散步的最佳时间是工作日早上十点以前。光线柔和，咖啡馆刚开门，还听得见鸟叫。可以在苏珊娜·比松街心花园结束这次漫步。这是个不起眼的小花园，传说圣但尼被斩首后曾在这里清洗自己的头颅。'],
   ['Montmartre est souvent présenté comme un décor de carte postale. En s’éloignant de quelques rues, on découvre pourtant un quartier bien vivant, avec ses écoles, ses commerces et ses habitants qui montent les escaliers chaque jour avec leurs courses. C’est peut-être ce Montmartre-là qui mérite le plus le détour.',
    '蒙马特常被当作明信片里的布景。可是只要走远几条街，就会发现一个充满生活气息的街区：有学校、有小店，居民们每天提着买好的东西爬台阶回家。也许，这个蒙马特才最值得绕路去看。'],
  ],
  vocab:[['la butte','小山丘（特指蒙马特高地）'],['un pied de vigne','一株葡萄藤'],['les vendanges','葡萄采摘、收获季'],['une impasse','死胡同'],['valoir le détour','值得绕道一去']],
  sources:[{name:'巴黎市政府：Clos Montmartre 葡萄园',url:'https://www.paris.fr/pages/la-vigne-de-montmartre-symbolise-une-ancestrale-tradition-viticole-9518'}],
 },
 {
  id:'jardins-partages-paris',kind:'recit',level:'B1',date:'2026-12-09',image:'/images/news-jardins.webp',
  topic:'环境',title:'Les jardins partagés de Paris',zh:'巴黎的共享菜园',
  summary:'楼顶、铁路边、学校后院，巴黎人在城市缝隙里种菜。',
  body:[
   ['Entre deux immeubles du 20e arrondissement, derrière une petite porte en bois, poussent des tomates, des courges et des fraises. Ce n’est pas une ferme, mais un jardin partagé : un terrain cultivé ensemble par les habitants du quartier.',
    '在巴黎二十区两栋楼之间，一扇小木门后面长着番茄、南瓜和草莓。这不是农场，而是一座共享菜园：由街区居民共同耕种的一块地。'],
   ['Paris compte aujourd’hui plus d’une centaine de jardins partagés. Le principe est simple : la Ville prête un terrain inutilisé à une association, qui s’engage à l’ouvrir au public plusieurs fois par semaine et à jardiner sans pesticides. En échange, les membres peuvent cultiver une parcelle ou participer aux plantations collectives.',
    '如今巴黎有一百多座共享菜园。原则很简单：市政府把闲置的地块借给一个协会，协会承诺每周向公众开放几次，并且不使用农药。作为交换，会员可以耕种一小块地，或者参加集体种植。'],
   ['Ces jardins se cachent parfois dans des endroits surprenants : sur le toit d’un gymnase, le long d’une ancienne voie ferrée, dans la cour d’une école. Sur la Petite Ceinture, l’ancienne ligne de chemin de fer qui fait le tour de Paris, plusieurs associations ont transformé les talus en potagers.',
    '这些菜园有时藏在意想不到的地方：体育馆的楼顶、废弃铁路的旁边、学校的院子里。在环绕巴黎的旧铁路“小环线”上，好几个协会把路基斜坡改成了菜地。'],
   ['Pour beaucoup de membres, le jardin n’est pas seulement un lieu pour faire pousser des légumes. C’est un endroit où l’on rencontre ses voisins, où les enfants découvrent que les carottes poussent sous la terre, où les retraités transmettent leurs savoir-faire. On y parle avec des gens qu’on ne croiserait peut-être jamais ailleurs.',
    '对很多会员来说，菜园不只是种菜的地方。在这里能认识邻居，孩子们发现胡萝卜长在土里，退休的人把手艺传下去。在这里，人们会和平时也许根本碰不到的人聊天。'],
   ['Les jardins partagés ont aussi un rôle écologique. Ils accueillent des insectes pollinisateurs, gardent la fraîcheur en été et permettent de composter les déchets du quartier. Certains installent des récupérateurs d’eau de pluie ou des hôtels à insectes.',
    '共享菜园还有生态作用。它们为授粉昆虫提供栖息地，夏天能保持凉爽，还能把街区的厨余垃圾做成堆肥。有些菜园安装了雨水收集桶和昆虫旅馆。'],
   ['En hiver, le jardin se repose. Mais les membres continuent à venir : il faut pailler la terre, tailler les arbustes, préparer les semis du printemps. Et le samedi, autour d’un thé chaud, on fait déjà la liste de ce qu’on plantera en mars.',
    '冬天，菜园休息了。但会员们还是会来：要给土地铺草覆盖，要修剪灌木，要准备春天的播种。周六围着一壶热茶，大家已经开始列三月要种的东西了。'],
  ],
  vocab:[['un jardin partagé','共享菜园'],['une parcelle','一小块地'],['les pesticides','农药'],['le compost','堆肥'],['pailler','（给土地）铺草覆盖']],
  sources:[{name:'巴黎市政府：共享菜园（jardins partagés）',url:'https://www.paris.fr/pages/les-jardins-partages-203'}],
 },
 {
  id:'la-bise',kind:'histoire',level:'A2',date:'2026-12-17',
  topic:'礼仪',title:'La bise : combien, et où ?',zh:'贴面礼：亲几下？各地不一样',
  body:[
   ['En France, entre amis ou en famille, on se dit bonjour en se faisant la bise : on pose sa joue contre celle de l’autre et on fait un petit bruit de baiser. Mais combien de bises faut-il faire ? Cela dépend de la région.',
    '在法国，朋友或家人之间打招呼要行贴面礼：脸颊贴着对方的脸颊，嘴里发出一声轻轻的“啵”。可是要亲几下呢？这取决于地区。'],
   ['À Paris et dans une grande partie du pays, on en fait deux. Dans le Sud, autour de Montpellier ou d’Avignon, on en fait souvent trois. Dans certaines parties de l’Ouest, on peut même aller jusqu’à quatre ! Et on commence par quelle joue ? Là encore, les habitudes varient.',
    '在巴黎和全国大部分地区是两下。在南部，蒙彼利埃或阿维尼翁一带常常是三下。西部有些地方甚至要四下！先亲哪一边？这一点各地习惯也不一样。'],
   ['Le plus simple, quand on ne sait pas, c’est de suivre l’autre personne. Et au travail, avec quelqu’un qu’on ne connaît pas encore, une poignée de main suffit très bien.',
    '不知道怎么做时，最简单的办法就是跟着对方来。在工作场合，和还不熟的人握个手就完全可以了。'],
  ],
  vocab:[['faire la bise','行贴面礼'],['la joue','脸颊'],['une poignée de main','握手']],
 },
 {
  id:'bon-appetit',kind:'histoire',level:'B1',date:'2026-12-15',
  topic:'礼仪',title:'On ne dit pas « bon appétit » partout',zh:'“祝你胃口好”不是哪里都能说',
  body:[
   ['En France, avant de commencer à manger, on dit très souvent « bon appétit ! ». À la cantine, au bureau ou en famille, c’est une formule naturelle et sympathique.',
    '在法国，开饭前人们常说“祝你胃口好！”。在食堂、在办公室或在家里，这都是一句自然又亲切的话。'],
   ['Pourtant, selon les règles de l’étiquette traditionnelle, il vaut mieux éviter cette expression dans un dîner très formel : elle attirerait l’attention sur la digestion, ce qui n’est pas considéré comme élégant. Dans ces milieux, on préfère commencer le repas en silence, quand la maîtresse de maison prend sa fourchette.',
    '但按照传统礼仪，在非常正式的晚宴上最好不要说这句话：它会让人联想到消化，被认为不够优雅。在这样的场合，人们更习惯安静地开始用餐，等女主人拿起叉子就开动。'],
   ['Dans la vie de tous les jours, rassurez-vous : « bon appétit » est toujours bien accepté. On vous répondra simplement : « Merci, à vous aussi ! »',
    '在日常生活中，请放心：说“祝你胃口好”总是受欢迎的。对方会简单地回答：“谢谢，你也是！”'],
  ],
  vocab:[['une formule','（固定）说法、客套话'],['l’étiquette','礼仪规范'],['la maîtresse de maison','女主人']],
 },
 {
  id:'dimanche-ferme',kind:'histoire',level:'A2',date:'2026-12-13',
  topic:'生活',title:'Le dimanche, presque tout est fermé',zh:'周日，几乎所有店都关门',
  body:[
   ['Si vous arrivez en France un dimanche, vous serez peut-être surpris : beaucoup de magasins sont fermés. C’est lié au « repos dominical » : en principe, les salariés ne travaillent pas le dimanche, même s’il existe de nombreuses exceptions.',
    '如果你在周日到法国，可能会吃一惊：很多商店都关着门。这和“周日休息制度”有关：原则上雇员周日不上班，不过例外情况也很多。'],
   ['Les boulangeries ouvrent souvent le dimanche matin, et c’est même le moment où il y a le plus de monde : on achète le pain et les croissants pour le petit-déjeuner en famille. Les marchés de plein air, les musées, les cinémas et les restaurants sont ouverts aussi. Dans les zones touristiques, comme certains quartiers de Paris, les magasins peuvent ouvrir toute la journée.',
    '面包店周日上午通常营业，甚至是人最多的时候：大家去买面包和羊角面包，回家吃全家早餐。露天集市、博物馆、电影院和餐馆也开门。在旅游区，比如巴黎的某些街区，商店可以全天营业。'],
   ['Pour beaucoup de Français, le dimanche reste un jour pour la famille, les promenades et les longs déjeuners. Un conseil : faites vos courses le samedi !',
    '对很多法国人来说，周日依然是陪家人、散步和吃一顿长午餐的日子。一个建议：周六就把东西买好！'],
  ],
  vocab:[['le repos dominical','周日休息制度'],['un marché de plein air','露天集市'],['faire ses courses','购物、买日用品']],
 },
 {
  id:'cafe-au-comptoir',kind:'histoire',level:'A2',date:'2026-12-11',
  topic:'咖啡馆',title:'Pourquoi le café est moins cher au comptoir',zh:'为什么在吧台喝咖啡更便宜',
  body:[
   ['Dans un café français, le même expresso peut avoir trois prix différents : au comptoir, en salle ou en terrasse. Ce n’est pas une arnaque : c’est une tradition, et les prix doivent être affichés.',
    '在法国咖啡馆，同一杯浓缩咖啡可能有三个价格：在吧台、在店内座位，还是在露台。这不是宰客，而是一种传统，而且价格必须公示。'],
   ['Au comptoir, on boit debout et on reste peu de temps : le serveur n’a pas besoin de se déplacer. En salle ou en terrasse, on occupe une table, parfois pendant une heure, et le service coûte plus cher. La terrasse, surtout à Paris, est souvent la place la plus chère : on paie aussi la vue sur la rue.',
    '在吧台，人们站着喝，待得不久，服务员不需要来回走动。坐在店里或露台上，要占一张桌子，有时一坐就是一个小时，服务成本更高。露台，尤其在巴黎，往往是最贵的位置：你还在为街景买单。'],
   ['Alors, si vous êtes pressé, faites comme les habitués : un petit noir au comptoir, deux minutes de conversation avec le patron, et c’est reparti !',
    '所以，赶时间的话，就像熟客那样：在吧台来一杯浓缩，和老板聊两分钟，然后继续上路！'],
  ],
  vocab:[['une arnaque','（口语）骗局、宰客'],['afficher','张贴、公示'],['être pressé','赶时间']],
 },
 ...BREVES_LIST,
 ...ECOUTES_LIST,
];

export const ARTICLES=LIST.map(a=>({...a,minutes:a.minutes||minutes(a.body)}));
export const articleById=id=>ARTICLES.find(a=>a.id===id);
export const frShortDate=iso=>new Date(iso+'T12:00:00Z').toLocaleDateString('fr-FR',{day:'numeric',month:'short',timeZone:'Europe/Paris'});
