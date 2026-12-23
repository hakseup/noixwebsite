// 每日一词 / 每日一句：按巴黎日期从词库里轮换，每天零点（巴黎时间）自动换新。
// 想加新词新句，直接往数组末尾追加即可；轮换会自动覆盖新条目。

// [法语, 音标, 词性, 主题, 中文释义, 例句, 例句中文]
const WORDS=[
 ['la flânerie','[flɑnʁi]','n.f.','城市生活','闲逛、漫步；带着好奇心在城里随意走走。','Paris se découvre par la flânerie.','巴黎要靠闲逛去发现。'],
 ['le marché de Noël','[maʁʃe də nɔɛl]','n.m.','节日','圣诞集市：十二月在广场上摆开的木屋集市。','Le marché de Noël de Strasbourg ouvre fin novembre.','斯特拉斯堡圣诞集市在十一月底开张。'],
 ['le vin chaud','[vɛ̃ ʃo]','n.m.','饮食','热红酒：加了香料和糖、加热后喝的葡萄酒。','On boit un vin chaud pour se réchauffer.','喝一杯热红酒暖暖身子。'],
 ['la bise','[biz]','n.f.','社交礼仪','贴面礼；也指北风、寒风。','En France, on se fait la bise pour dire bonjour.','在法国，人们用贴面礼打招呼。'],
 ['le comptoir','[kɔ̃twaʁ]','n.m.','咖啡馆','吧台、柜台。','Un café au comptoir coûte moins cher qu’en terrasse.','在吧台喝咖啡比坐露台便宜。'],
 ['la terrasse','[tɛʁas]','n.f.','咖啡馆','（咖啡馆的）露天座位、露台。','Dès qu’il fait beau, les terrasses sont pleines.','天气一好，露天座位就坐满了。'],
 ['le quartier','[kaʁtje]','n.m.','城市生活','街区、社区。','Je connais tous les commerçants du quartier.','街区里的店主我都认识。'],
 ['la boulangerie','[bulɑ̃ʒʁi]','n.f.','饮食','面包店。','La boulangerie ouvre à sept heures, même le dimanche.','面包店七点开门，周日也开。'],
 ['la baguette','[baɡɛt]','n.f.','饮食','法棍面包；也指小棍、筷子。','Une baguette bien cuite, s’il vous plaît.','请给我一根烤得焦一点的法棍。'],
 ['le terroir','[tɛʁwaʁ]','n.m.','饮食','风土：一个地方的土壤、气候和手艺赋予物产的独特味道。','Ce fromage a le goût de son terroir.','这块奶酪有它产地的风土味。'],
 ['la grève','[ɡʁɛv]','n.f.','社会','罢工。','Les trains sont perturbés à cause d’une grève.','因为罢工，火车运行受到影响。'],
 ['la manifestation','[manifɛstasjɔ̃]','n.f.','社会','游行、示威；也指活动、展会。','Une manifestation traverse le centre-ville samedi.','周六有一场游行穿过市中心。'],
 ['le télétravail','[teletʁavaj]','n.m.','工作','远程办公。','Elle fait du télétravail deux jours par semaine.','她每周远程办公两天。'],
 ['les congés payés','[kɔ̃ʒe peje]','n.m.pl.','工作','带薪假期。','Les salariés ont cinq semaines de congés payés.','雇员每年有五周带薪假。'],
 ['le pont','[pɔ̃]','n.m.','工作','桥；（口语）把节假日和周末连起来的“搭桥”休假。','Le 1er mai tombe un jeudi : on fait le pont !','五一是周四，我们请一天连休！'],
 ['la rentrée','[ʁɑ̃tʁe]','n.f.','教育','开学；九月假期结束后一切重新开始的时节。','À la rentrée, tout le monde reprend ses habitudes.','开学季一到，大家都回到原来的节奏。'],
 ['le bac','[bak]','n.m.','教育','高中毕业会考（le baccalauréat 的简称）。','Il a eu son bac avec mention.','他以优秀成绩通过了高中会考。'],
 ['la fac','[fak]','n.f.','教育','（口语）大学（la faculté 的简称）。','Elle est en deuxième année de fac.','她在读大学二年级。'],
 ['le covoiturage','[kovwatyʁaʒ]','n.m.','出行','拼车。','Pour aller à Lyon, j’ai trouvé un covoiturage.','去里昂我找到了拼车。'],
 ['le quai','[ke]','n.m.','出行','站台；河岸、码头。','Le train part du quai numéro 7.','火车从 7 号站台发车。'],
 ['la correspondance','[kɔʁɛspɔ̃dɑ̃s]','n.f.','出行','（地铁、火车的）换乘；通信。','Prenez la correspondance à Châtelet.','在夏特莱站换乘。'],
 ['le trottoir','[tʁɔtwaʁ]','n.m.','城市生活','人行道。','Les vélos ne doivent pas rouler sur le trottoir.','自行车不能骑上人行道。'],
 ['la mairie','[mɛʁi]','n.f.','城市生活','市政府、区政府。','Il faut aller à la mairie pour ce document.','这份材料要去区政府办。'],
 ['le loyer','[lwaje]','n.m.','住房','房租。','Les loyers ont beaucoup augmenté à Paris.','巴黎的房租涨了很多。'],
 ['la colocation','[kɔlɔkasjɔ̃]','n.f.','住房','合租。','Beaucoup d’étudiants vivent en colocation.','很多学生合租住。'],
 ['le voisinage','[vwazinaʒ]','n.m.','住房','邻里、附近一带。','La fête des voisins rapproche le voisinage.','邻居节让邻里关系更近。'],
 ['la potée','[pɔte]','n.f.','饮食','炖菜：猪肉、卷心菜和土豆同锅慢炖的冬季家常菜。','En hiver, rien ne vaut une bonne potée.','冬天，什么都比不上一锅好炖菜。'],
 ['la galette des rois','[ɡalɛt de ʁwa]','n.f.','节日','国王饼：一月主显节吃的杏仁酥饼，吃到小瓷偶的人当“国王”。','Qui a trouvé la fève dans la galette des rois ?','谁在国王饼里吃到了小瓷偶？'],
 ['le réveillon','[ʁevɛjɔ̃]','n.m.','节日','圣诞夜或跨年夜的晚宴。','Nous fêtons le réveillon chez mes grands-parents.','我们在祖父母家吃平安夜大餐。'],
 ['les étrennes','[etʁɛn]','n.f.pl.','节日','新年礼物、年终赏钱。','Le facteur passe vendre son calendrier pour les étrennes.','邮递员来卖年历，顺便讨个年终红包。'],
 ['le sapin','[sapɛ̃]','n.m.','节日','冷杉；圣诞树。','On décore le sapin le premier week-end de décembre.','我们在十二月第一个周末装饰圣诞树。'],
 ['la grisaille','[ɡʁizaj]','n.f.','天气','阴沉灰暗的天色；沉闷的气氛。','Après une semaine de grisaille, le soleil revient.','阴了一周之后，太阳回来了。'],
 ['le verglas','[vɛʁɡla]','n.m.','天气','（路面上的）薄冰、冻雨结冰。','Attention au verglas sur la route ce matin.','今早路面有薄冰，当心。'],
 ['la canicule','[kanikyl]','n.f.','天气','酷暑、热浪。','Pendant la canicule, les parcs restent ouverts la nuit.','热浪期间，公园夜间也开放。'],
 ['un apéro','[apeʁo]','n.m.','社交礼仪','（口语）餐前小酌，常配些小食。','On se fait un apéro ce soir ?','今晚一起小酌一杯？'],
 ['la convivialité','[kɔ̃vivjalite]','n.f.','社交礼仪','亲切融洽的气氛，大家相处愉快。','Ce petit restaurant est plein de convivialité.','这家小餐馆气氛很温馨。'],
 ['tutoyer','[tytwaje]','v.t.','社交礼仪','以 tu 相称（表示亲近）。','On peut se tutoyer, si tu veux.','如果你愿意，我们可以用 tu 相称。'],
 ['vouvoyer','[vuvwaje]','v.t.','社交礼仪','以 vous 相称（表示礼貌或距离）。','On vouvoie toujours un client.','对顾客总是用 vous 称呼。'],
 ['se débrouiller','[sə debʁuje]','v.pr.','日常生活','设法应付、自己想办法解决。','Je me débrouille bien en français maintenant.','我现在法语还算应付得来。'],
 ['râler','[ʁɑle]','v.i.','日常生活','（口语）发牢骚、抱怨。','Les Français aiment bien râler, mais ils rient aussi.','法国人爱发牢骚，但也爱笑。'],
 ['flâner','[flɑne]','v.i.','城市生活','闲逛、溜达。','Le dimanche, on flâne au bord de la Seine.','周日我们在塞纳河边溜达。'],
 ['bouquiner','[bukine]','v.i.','文化','（口语）看书、读闲书。','J’aime bouquiner dans un café.','我喜欢在咖啡馆里看书。'],
 ['un bouquiniste','[bukinist]','n.m.','文化','旧书商，尤指塞纳河畔绿色书箱的书摊主。','Les bouquinistes des quais vendent des livres anciens.','河岸的旧书商卖旧书。'],
 ['un vernissage','[vɛʁnisaʒ]','n.m.','文化','（画展的）开幕式、预展。','Nous sommes invités au vernissage de l’exposition.','我们受邀参加画展开幕。'],
 ['la séance','[seɑ̃s]','n.f.','文化','（电影的）场次；会议、一次课。','La séance de 20 h est complète.','晚上八点那场满座了。'],
 ['le patrimoine','[patʁimwan]','n.m.','文化','遗产、文化遗产。','Les Journées du patrimoine ouvrent des lieux rarement visibles.','文化遗产日开放许多平时难得一见的地方。'],
 ['une randonnée','[ʁɑ̃dɔne]','n.f.','休闲','徒步远足。','Nous partons en randonnée dans les Vosges.','我们去孚日山徒步。'],
 ['la grasse matinée','[ɡʁas matine]','n.f.','日常生活','睡懒觉。','Dimanche, je fais la grasse matinée.','周日我睡个懒觉。'],
 ['le goûter','[ɡute]','n.m.','饮食','下午点心（尤指孩子四点左右吃的）。','Les enfants prennent leur goûter à 16 h 30.','孩子们下午四点半吃点心。'],
 ['la dégustation','[deɡystasjɔ̃]','n.f.','饮食','品尝、品鉴。','Le caviste propose une dégustation gratuite.','酒铺提供免费品酒。'],
 ['un caviste','[kavist]','n.m.','饮食','酒窖管理人；葡萄酒零售商。','Demande conseil au caviste pour le vin.','选酒可以问问酒铺老板。'],
 ['le circuit court','[siʁkɥi kuʁ]','n.m.','环境','短链销售：农户直接或经一个中间环节卖给消费者。','Ce marché privilégie les circuits courts.','这个集市优先短链直销。'],
 ['le tri','[tʁi]','n.m.','环境','（垃圾）分类。','Le verre va dans le bac de tri.','玻璃放进分类回收箱。'],
 ['durable','[dyʁabl]','adj.','环境','持久的；可持续的。','Elle choisit une mode plus durable.','她选择更可持续的时尚。'],
 ['le potager','[pɔtaʒe]','n.m.','环境','菜园。','Les voisins partagent un petit potager.','邻居们共用一小块菜园。'],
 ['un entretien','[ɑ̃tʁətjɛ̃]','n.m.','工作','面试；访谈；保养。','J’ai un entretien d’embauche demain.','我明天有个求职面试。'],
 ['un stage','[staʒ]','n.m.','工作','实习；短期培训。','Il cherche un stage de six mois.','他在找一份六个月的实习。'],
 ['la mutuelle','[mytɥɛl]','n.f.','日常生活','补充医疗保险。','La mutuelle rembourse le reste des soins.','补充保险报销剩下的医疗费。'],
 ['la carte Vitale','[kaʁt vital]','n.f.','日常生活','法国医保卡。','N’oubliez pas votre carte Vitale chez le médecin.','看医生别忘带医保卡。'],
 ['le rendez-vous','[ʁɑ̃devu]','n.m.','日常生活','约会；预约。','J’ai pris rendez-vous chez le dentiste.','我约了牙医。'],
 ['épuisé, e','[epɥize]','adj.','日常生活','精疲力竭的；（商品）售罄的。','Après le déménagement, je suis épuisé.','搬完家我累坏了。'],
 ['chaleureux, se','[ʃaløʁø, øz]','adj.','社交礼仪','热情的、温暖的。','Merci pour cet accueil si chaleureux.','谢谢如此热情的招待。'],
];

// [法语, 中文, 出处或说明, 学习提示]
const SENTENCES=[
 ['Petit à petit, l’oiseau fait son nid.','一点一点，鸟儿筑起了巢。','法国谚语','petit à petit：一点一点地。比喻坚持积累终能成事。'],
 ['Rien ne sert de courir ; il faut partir à point.','跑得快没用，要及时出发。','拉封丹《龟兔赛跑》','rien ne sert de + inf.：做……没有用。'],
 ['Au milieu de l’hiver, j’apprenais enfin qu’il y avait en moi un été invincible.','在隆冬，我终于明白，我身上有一个不可战胜的夏天。','加缪《重返蒂帕萨》','au milieu de：在……中间。il y avait：未完成过去时的“有”。'],
 ['On ne voit bien qu’avec le cœur. L’essentiel est invisible pour les yeux.','只有用心才能看清。真正重要的东西，眼睛是看不见的。','圣埃克苏佩里《小王子》','ne… que：只。l’essentiel：最重要的东西。'],
 ['Il faut cultiver notre jardin.','我们应当耕种自己的园地。','伏尔泰《老实人》','il faut + inf.：必须、应当。'],
 ['Je pense, donc je suis.','我思故我在。','笛卡尔《谈谈方法》','donc：所以，表示推论。'],
 ['Le cœur a ses raisons que la raison ne connaît point.','心有其理，非理性所能知。','帕斯卡《思想录》','ne… point：书面语的否定，相当于 ne… pas。'],
 ['L’homme n’est qu’un roseau, le plus faible de la nature ; mais c’est un roseau pensant.','人只是一根芦苇，是自然界最脆弱的东西；但他是一根会思考的芦苇。','帕斯卡《思想录》','le plus + adj. + de：……中最……的。'],
 ['On ne naît pas femme : on le devient.','女人不是生来的，而是后天形成的。','波伏瓦《第二性》','le 在这里是中性代词，代替前面的 femme。'],
 ['Il faut imaginer Sisyphe heureux.','应该想象西西弗是幸福的。','加缪《西西弗神话》','imaginer qn + adj.：想象某人是……的。'],
 ['Ce qui se conçoit bien s’énonce clairement.','想得清楚，就能说得明白。','布瓦洛《诗的艺术》','ce qui：……的事物（作主语）。代动词表被动。'],
 ['Patience et longueur de temps font plus que force ni que rage.','耐心与时间，胜过蛮力与狂怒。','拉封丹《狮子与老鼠》','faire plus que：比……更有用。'],
 ['On a souvent besoin d’un plus petit que soi.','我们常常需要比自己弱小的人帮忙。','拉封丹《狮子与老鼠》','avoir besoin de：需要。soi：泛指的“自己”。'],
 ['Aide-toi, le ciel t’aidera.','自助者天助。','拉封丹《陷在泥潭里的车夫》','命令式 aide-toi，代词放在动词后并加连字符。'],
 ['Ceux qui vivent, ce sont ceux qui luttent.','真正活着的人，是那些奋斗的人。','雨果《惩罚集》','ceux qui：……的那些人。ce sont 用于复数强调。'],
 ['Rome ne s’est pas faite en un jour.','罗马不是一天建成的。','法国谚语','代动词复合过去时用 être，过去分词与主语配合（faite）。'],
 ['Après la pluie, le beau temps.','雨过天晴。','法国谚语','省略动词的谚语句式，非常常见。'],
 ['Mieux vaut tard que jamais.','迟做总比不做好。','法国谚语','mieux vaut A que B：A 胜过 B。'],
 ['L’habit ne fait pas le moine.','穿上僧袍不一定就是僧人；人不可貌相。','法国谚语','faire 在这里是“造就、成为”。'],
 ['C’est en forgeant qu’on devient forgeron.','打铁才能成为铁匠；熟能生巧。','法国谚语','c’est en + 现在分词 + que：正是通过……才……'],
 ['Qui ne risque rien n’a rien.','不冒险就一无所获。','法国谚语','qui = celui qui，泛指“……的人”。'],
 ['Il faut battre le fer pendant qu’il est chaud.','趁热打铁。','法国谚语','pendant que：在……的时候。'],
 ['La nuit porte conseil.','睡一觉再说，夜晚会给出主意。','法国谚语','porter conseil：带来好主意。'],
 ['Tout vient à point à qui sait attendre.','懂得等待的人，一切都会适时而来。','法国谚语','à point：恰好、适时。'],
 ['Les petits ruisseaux font les grandes rivières.','小溪汇成大河；积少成多。','法国谚语','形容词 petit、grand 一般放在名词前。'],
 ['Loin des yeux, loin du cœur.','眼不见，心渐远。','法国谚语','loin de：远离。'],
 ['Quand on veut, on peut.','有志者事竟成。','法国谚语','on 泛指“人们”，动词用第三人称单数。'],
 ['Chacun voit midi à sa porte.','每个人都只从自己的角度看问题。','法国谚语','chacun 后动词用单数。'],
 ['Pierre qui roule n’amasse pas mousse.','滚石不生苔。','法国谚语','省略冠词的谚语风格：Pierre = une pierre。'],
 ['Il ne faut pas vendre la peau de l’ours avant de l’avoir tué.','没打死熊之前，别忙着卖熊皮。','法国谚语','avant de + 不定式过去时（avoir tué）：在做完……之前。'],
 ['Ce n’est pas la mer à boire.','这又不是要喝干大海；没那么难。','日常口语','à + inf. 修饰名词，表示“要去做的”。'],
 ['Il pleut des cordes.','下着倾盆大雨。','日常口语','字面意思是“下绳子”，形容雨大。'],
 ['J’ai la pêche aujourd’hui !','我今天精神特别好！','日常口语','avoir la pêche：精力充沛。'],
 ['Je ne suis pas dans mon assiette.','我今天不太舒服 / 状态不好。','日常口语','être dans son assiette：状态好。否定形式更常用。'],
 ['Il m’a posé un lapin.','他放了我鸽子。','日常口语','poser un lapin à qn：约好了却不出现。'],
 ['Ça coûte les yeux de la tête.','这贵得要命。','日常口语','coûter les yeux de la tête：价格极高。'],
 ['Revenons à nos moutons.','言归正传。','日常口语','revenir à ses moutons：回到正题。命令式第一人称复数。'],
 ['Je l’ai fait les doigts dans le nez.','我轻轻松松就做完了。','日常口语','les doigts dans le nez：毫不费力。'],
 ['J’ai d’autres chats à fouetter.','我有更要紧的事要做。','日常口语','avoir d’autres chats à fouetter：有别的事要忙。'],
 ['Ça vaut le coup d’essayer.','值得一试。','日常口语','ça vaut le coup de + inf.：做……是值得的。'],
 ['Elle est toujours dans la lune.','她总是心不在焉。','日常口语','être dans la lune：走神、发呆。'],
 ['On a eu un coup de foudre pour ce quartier.','我们一眼就爱上了这个街区。','日常口语','avoir un coup de foudre pour：对……一见钟情。'],
 ['Il ne faut pas mettre la charrue avant les bœufs.','不要本末倒置。','法国谚语','字面意思是“别把犁放在牛前面”。'],
 ['Il y a anguille sous roche.','这里面有蹊跷。','日常口语','字面意思是“石头下藏着鳗鱼”。'],
 ['Les bons comptes font les bons amis.','亲兄弟，明算账。','法国谚语','账算清楚，朋友才做得长。'],
 ['Il ne faut jamais remettre au lendemain ce qu’on peut faire le jour même.','今日事今日毕。','法国谚语','remettre à：推迟到。ce que：……的事（作宾语）。'],
 ['Qui va à la chasse perd sa place.','离开了座位，位子就被别人占了。','法国谚语','孩子们抢座位时常说的话。'],
 ['À cœur vaillant rien d’impossible.','对勇敢的心来说，没有什么不可能。','雅克·科尔的箴言','rien de + adj.：没有什么……的。'],
 ['Le temps perdu ne se rattrape jamais.','失去的时间永远追不回来。','法国谚语','代动词表被动：ne se rattrape = 不能被追回。'],
 ['Il n’est jamais trop tard pour apprendre.','学习永远不嫌晚。','法国谚语','il n’est jamais trop tard pour + inf.：做某事永远不晚。'],
 ['La critique est aisée, et l’art est difficile.','批评容易，创作难。','德图什《自夸者》','aisé：容易的（书面语）。'],
 ['Paris est tout petit pour ceux qui s’aiment d’un aussi grand amour.','对于深爱彼此的人，巴黎太小了。','电影《天堂的孩子》台词','aussi + adj.：如此……'],
 ['Qui sème le vent récolte la tempête.','种下风的人，收获风暴；自食其果。','法国谚语','qui = celui qui。semer：播种，récolter：收获。'],
 ['On n’est pas sérieux, quand on a dix-sept ans.','人到十七岁，不会一本正经。','兰波《小说》','quand：当……的时候。'],
 ['Sous le pont Mirabeau coule la Seine.','米拉波桥下塞纳河流淌。','阿波利奈尔《米拉波桥》','诗歌常见主谓倒装：La Seine coule → coule la Seine。'],
 ['Il pleure dans mon cœur comme il pleut sur la ville.','泪洒我心，如雨落城中。','魏尔伦《被遗忘的小咏叹调》','il pleure 是诗人仿照 il pleut 造出的无人称句。'],
 ['Les grandes personnes ne comprennent jamais rien toutes seules.','大人们自己什么也弄不懂。','圣埃克苏佩里《小王子》','ne… jamais rien：从来什么都不。'],
 ['C’est le temps que tu as perdu pour ta rose qui fait ta rose si importante.','正是你为玫瑰花费的时间，才使你的玫瑰变得如此重要。','圣埃克苏佩里《小王子》','c’est… qui：强调句型。'],
 ['Il y a toujours quelque chose à apprendre.','总有东西可以学。','日常表达','quelque chose à + inf.：可以去做的事。'],
 ['On se voit demain ? — Ça marche !','明天见？——好的，没问题！','日常口语','ça marche：行、可以（口语）。'],
 ['Bonne continuation !','祝一切顺利！','日常口语','告别时常用，祝对方接下来的事情顺利。'],
];

// 词的主题对应到「系统学习 · 单词」里最接近的单元。
const UNITS={'城市生活':['ville','城市与出行'],'出行':['ville','城市与出行'],'住房':['maison','居住'],'饮食':['nourriture','饮食'],'咖啡馆':['nourriture','饮食'],'天气':['temps','时间与天气'],'文化':['loisirs','休闲与文化'],'休闲':['loisirs','休闲与文化'],'社会':['societe','社会与公民'],'工作':['travail','工作与职场'],'教育':['education','教育'],'环境':['environnement','环境']};
// 以巴黎日历日计算天数，确保所有访客在同一天看到同一条内容。
export function parisDay(date=new Date()){
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date).map(x=>[x.type,x.value]));
 return Math.floor(Date.UTC(+p.year,+p.month-1,+p.day)/864e5);
}
export function dailyWord(date){
 const day=date?parisDay(date):parisDay();
 const [fr,ipa,pos,theme,zh,example,exampleZh]=WORDS[day%WORDS.length];
 return {fr,ipa,pos,theme,zh,example:'« '+example+' »',exampleZh,unit:UNITS[theme]||['quotidien','日常生活']};
}
export function dailySentence(date){
 const day=date?parisDay(date):parisDay();
 const [fr,zh,source,note]=SENTENCES[(day*7)%SENTENCES.length];
 return {fr:'« '+fr+' »',zh,source,note};
}
// 全站搜索用的完整词库和句库。
export const ALL_WORDS=WORDS.map(([fr,ipa,pos,theme,zh,example,exampleZh])=>({fr,ipa,pos,theme,zh,example,exampleZh}));
export const ALL_SENTENCES=SENTENCES.map(([fr,zh,source,note])=>({fr,zh,source,note}));
export const COUNTS={words:WORDS.length,sentences:SENTENCES.length};
