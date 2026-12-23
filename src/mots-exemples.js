// 「单词」板块每个词的音标和例句，和 src/mots.js 里的词按「主题 + 行号」一一对应，那边末尾加了新词，这里也要在末尾加一行。
// 每行：音标|例句|例句中文。例句里用 [ ] 标出这个词（可以是变位、复数），练习时会高亮，听写时会挖空。
const NOTES={
 quotidien:`
pətideʒøne|Je prends [le petit-déjeuner] à sept heures.|我七点吃早餐。
fɛʁ le kuʁs|Nous [faisons les courses] le samedi matin.|我们周六上午去买日常用品。
ɔʁdɔnɑ̃s|Le médecin m’a donné [une ordonnance].|医生给我开了处方。
lwaje|[Le loyer] est trop cher dans ce quartier.|这个街区的房租太贵了。
pʁɑ̃dʁ ʁɑ̃devu|Je voudrais [prendre rendez-vous] pour lundi.|我想预约星期一。
sə ləve|Mon père [se lève] à six heures.|我爸爸六点起床。
sə kuʃe|Les enfants [se couchent] tôt.|孩子们很早就睡觉。
sə lave|Il [se lave] avant de dormir.|他睡觉前洗澡。
deʒøne|[Le déjeuner] est à midi et demi.|午餐在十二点半。
dine|Ce soir, je prépare [le dîner].|今晚我来做晚餐。
matɛ̃|[Le matin], je bois un café.|早上我喝一杯咖啡。
swaʁ|[Le soir], elle lit dans son lit.|晚上她在床上看书。
səmɛn|Je travaille cinq jours dans [la semaine].|我一周工作五天。
wikɛnd|Que fais-tu [le week-end] ?|你周末做什么？
oʒuʁdɥi|[Aujourd’hui], il fait beau.|今天天气很好。
dəmɛ̃|[Demain], nous allons à la mer.|明天我们去海边。
jɛʁ|[Hier], j’ai vu un bon film.|昨天我看了一部好电影。
fɛʁ lə menaʒ|On [fait le ménage] tous les dimanches.|我们每个星期天打扫卫生。
fɛʁ la vɛsɛl|C’est ton tour de [faire la vaisselle].|轮到你洗碗了。
lɛsiv|Je fais [la lessive] deux fois par semaine.|我每周洗两次衣服。
pubɛl|Tu peux sortir [la poubelle], s’il te plaît ?|你能把垃圾拿出去吗？
kɔtidjɛ̃|Le vélo a changé [le quotidien] des habitants.|自行车改变了居民的日常生活。
abityd|Lire avant de dormir est [une] bonne [habitude].|睡前阅读是个好习惯。
kuʁje|Le facteur apporte [le courrier] vers dix heures.|邮递员十点左右送信来。
demaʁʃ|J’ai fait [une démarche] à la mairie pour ma carte.|为了办证，我去市政府办了手续。
vwazinaʒ|Le bruit du bar dérange tout [le voisinage].|酒吧的噪音打扰了整个街坊。
kɔʁve|Repasser les chemises, c’est [la corvée] du dimanche.|熨衬衫是星期天的苦差事。`,
 ville:`
metʁo|Je prends [le métro] pour aller au travail.|我坐地铁去上班。
bijɛ|[Un billet] pour Lyon, s’il vous plaît.|请给我一张去里昂的票。
kɔʁɛspɔ̃dɑ̃s|[La correspondance] est à Châtelet.|在夏特雷站换乘。
ɑ̃butɛjaʒ|Je suis arrivé en retard à cause d’[un embouteillage].|因为堵车，我迟到了。
œʁ də pwɛ̃t|Évitez le centre-ville pendant [les heures de pointe].|高峰时段请避开市中心。
pist siklabl|Elle roule toujours sur [la piste cyclable].|她总是在自行车道上骑车。
kɔvwatyʁaʒ|[Le covoiturage] coûte moins cher que le train.|拼车比坐火车便宜。
vwaʁi|La mairie a augmenté le budget de [la voirie].|市政府增加了道路设施的预算。
etalmɑ̃ yʁbɛ̃|[L’étalement urbain] fait disparaître des terres agricoles.|城市蔓延使农田不断消失。
ʁy|Il y a un marché dans [la rue].|街上有个集市。
ɡaʁ|[La gare] est à dix minutes à pied.|火车站步行十分钟就到。
bys|[Le bus] arrive dans cinq minutes.|公交车五分钟后到。
velo|Elle va à l’école à [vélo].|她骑自行车上学。
vwatyʁ|[La voiture] est devant la maison.|汽车在房子前面。
tʁɛ̃|[Le train] part à huit heures.|火车八点出发。
plas|Il y a une fontaine sur [la place].|广场上有一座喷泉。
a ɡoʃ|Tournez [à gauche] après la banque.|过了银行向左转。
a dʁwat|La boulangerie est [à droite].|面包店在右边。
tu dʁwa|Allez [tout droit] jusqu’au pont.|一直走到桥那里。
ke|Le train pour Lille est sur [le quai] numéro 3.|去里尔的火车在三号站台。
tʁɔtwaʁ|Ne roulez pas sur [le trottoir].|不要在人行道上骑车。
kaʁfuʁ|Au [carrefour], prenez la deuxième rue.|在十字路口走第二条街。
fø ʁuʒ|Il faut s’arrêter au [feu rouge].|红灯时必须停下。
bɑ̃ljø|Ils habitent dans [la banlieue] de Paris.|他们住在巴黎郊区。
abɔnmɑ̃|J’ai [un abonnement] de métro pour l’année.|我有地铁年票。
pjetɔ̃|La voiture a laissé passer [un piéton].|汽车让一位行人先过。
stasjɔnmɑ̃|[Le stationnement] est interdit dans cette rue.|这条街禁止停车。
tʁaʒɛ|C’est [un trajet] de vingt minutes en bus.|坐公交车是二十分钟的路程。
peʁifeʁik|[Le périphérique] est bloqué par un accident.|环城公路因事故堵住了。
mɔbilite dus|La ville encourage [la mobilité douce].|市里鼓励步行、骑行等低碳出行。
dezɑ̃klave|Cette ligne de tram va [désenclaver] le quartier.|这条电车线将改善该街区的交通闭塞。`,
 travail:`
kɔlɛɡ|Je déjeune avec [un collègue].|我和一位同事吃午饭。
ɑ̃tʁətjɛ̃|Demain, j’ai [un entretien] d’embauche.|明天我有一场求职面试。
teletʁavaj|[Le télétravail] permet d’éviter les transports.|远程办公可以省去通勤。
ʁəkɔ̃vɛʁsjɔ̃|À quarante ans, elle a réussi [une reconversion].|四十岁时，她成功转行。
penibilite|[La pénibilité] du métier use la santé des ouvriers.|这份工作的艰苦损害工人的健康。
tʁavaj|J’aime [le travail] en équipe.|我喜欢团队工作。
byʁo|Elle arrive au [bureau] à neuf heures.|她九点到办公室。
ɑ̃tʁəpʁiz|Il travaille dans [une] petite [entreprise].|他在一家小企业工作。
metje|Boulanger, c’est [un] beau [métier].|面包师是个好职业。
patʁɔ̃|[Le patron] est en vacances.|老板在度假。
ʁeynjɔ̃|J’ai [une réunion] à dix heures.|我十点有个会议。
salɛʁ|[Le salaire] est versé à la fin du mois.|工资在月底发放。
staʒ|Elle fait [un stage] de trois mois.|她在做三个月的实习。
ɑ̃boʃe|L’usine va [embaucher] vingt personnes.|工厂将招二十个人。
ɑ̃boʃ|Il a signé son contrat d’[embauche] hier.|他昨天签了录用合同。
sedei|Après deux ans, il a enfin obtenu [un CDI].|两年后，他终于拿到了长期合同。
sedede|Je commence par [un CDD] de six mois.|我先签六个月的固定期限合同。
pɔstyle|Elle a [postulé] à un poste de comptable.|她申请了一个会计职位。
demisjɔne|Il a décidé de [démissionner] pour changer de vie.|他决定辞职，换一种生活。
lisɑ̃sje|L’entreprise a dû [licencier] dix salariés.|公司不得不解雇十名员工。
ʃomaʒ|[Le chômage] a baissé cette année.|今年失业率下降了。
kɔ̃petɑ̃s|Parler chinois est [une compétence] recherchée.|会说中文是一项抢手的技能。
kɔ̃ʒe peje|En France, on a cinq semaines de [congés payés].|在法国，人们有五周带薪休假。
kadʁ|Son père est [un cadre] dans une banque.|他父亲是银行的管理人员。
savwaʁfɛʁ|[Le savoir-faire] de cet artisan est unique.|这位手艺人的技艺独一无二。
ʁemyneʁasjɔ̃|[La rémunération] dépend de l’expérience.|报酬取决于经验。
ɡʁɛv|Les conducteurs de train ont commencé [une grève].|火车司机开始罢工了。
sɛ̃dika|Elle a rejoint [un syndicat] pour défendre ses droits.|她加入了工会来维护自己的权利。
epɥizmɑ̃ pʁɔfɛsjɔnɛl|Il a été arrêté trois mois pour [épuisement professionnel].|他因职业倦怠病休了三个月。
pʁekaʁite|Beaucoup de jeunes vivent dans [la précarité].|许多年轻人生活不稳定。
kɔ̃ʒɔ̃ktyʁ|[La conjoncture] n’est pas favorable aux petites entreprises.|目前的经济形势对小企业不利。`,
 education:`
kuʁ|J’ai [un cours] de français à neuf heures.|我九点有一节法语课。
diplom|Elle a [un diplôme] d’infirmière.|她有护士文凭。
buʁs|Il a obtenu [une bourse] pour étudier à Lyon.|他获得了去里昂学习的奖学金。
dekʁɔʃaʒ skɔlɛʁ|Le tutorat aide à lutter contre [le décrochage scolaire].|课业辅导有助于减少辍学。
ekɔl|Il y a [une école] près de chez moi.|我家附近有一所学校。
elɛv|[Un élève] pose une question.|一个学生提出问题。
etydjɑ̃|Paul est [un étudiant] en médecine.|保罗是医学专业的大学生。
pʁɔfɛsœʁ|[Un professeur] explique la leçon.|一位老师在讲解课文。
livʁ|Je lis [un livre] en français.|我在读一本法语书。
kaje|Écrivez les mots dans [un cahier].|把单词写在练习本上。
stilo|Tu as [un stylo] bleu ?|你有蓝色的笔吗？
apʁɑ̃dʁ|Je veux [apprendre] le français.|我想学法语。
dəvwaʁ|Elle fait [les devoirs] avec son fils.|她和儿子一起做作业。
ɛɡzamɛ̃|Nous avons [un examen] vendredi.|我们星期五有考试。
nɔt|J’ai eu [une] bonne [note] en maths.|我数学得了好分数。
ʁeysiʁ|Elle a [réussi] son examen.|她考试通过了。
eʃwe|Il a peur d’[échouer] au permis.|他怕驾照考试通不过。
ʁevize|Je dois [réviser] avant le test.|测验前我得复习。
matjɛʁ|L’histoire est [une matière] intéressante.|历史是一门有意思的科目。
ʁɑ̃tʁe|[La rentrée] a lieu en septembre.|九月开学。
sɛ̃skʁiʁ|Il faut [s’inscrire] avant le 30 juin.|必须在六月三十日前注册。
fɔʁmasjɔ̃|Elle suit [une formation] en informatique.|她在上计算机培训课程。
ɑ̃sɛɲɑ̃|[Un enseignant] a organisé la sortie au musée.|一位教师组织了参观博物馆的活动。
etablismɑ̃ skɔlɛʁ|Son fils a changé d’[établissement scolaire].|他儿子转学了。
pedaɡɔʒi|[La pédagogie] par le jeu motive les enfants.|游戏式教学法能调动孩子的积极性。
apʁɑ̃tisaʒ|Il prépare son diplôme de cuisinier en [apprentissage].|他以学徒制的方式攻读厨师文凭。
akeʁiʁ|Ce stage permet d’[acquérir] de l’expérience.|这次实习可以积累经验。
ilɛtʁism|[L’illettrisme] touche aussi des adultes qui travaillent.|有工作的成年人中也有人存在读写障碍。
asɑ̃sœʁ sɔsjal|Pour beaucoup, [l’ascenseur social] est en panne.|在许多人看来，社会上升通道已经失灵。`,
 environnement:`
tʁie le deʃɛ|Dans notre immeuble, tout le monde [trie les déchets].|我们楼里每个人都做垃圾分类。
enɛʁʒi ʁənuvlabl|Le pays investit dans [les énergies renouvelables].|该国投资可再生能源。
ɑ̃pʁɛ̃t kaʁbɔn|Prendre le train réduit [l’empreinte carbone].|坐火车能减少碳足迹。
sɔbʁiete enɛʁʒetik|[La sobriété énergétique] commence par baisser le chauffage.|节制用能从调低暖气开始。
natyʁ|J’aime marcher dans [la nature].|我喜欢在大自然中散步。
aʁbʁ|Il y a [un] grand [arbre] dans le jardin.|花园里有一棵大树。
mɛʁ|Les enfants jouent au bord de [la mer].|孩子们在海边玩耍。
flœʁ|Il m’offre [une fleur].|他送我一朵花。
animal|Le chat est [un animal].|猫是一种动物。
fɔʁɛ|Nous nous promenons dans [la forêt].|我们在森林里散步。
planɛt|Il faut prendre soin de [la planète].|要爱护地球。
pɔlysjɔ̃|[La pollution] de l’air est dangereuse.|空气污染很危险。
ʁəsikle|On peut [recycler] le verre et le papier.|玻璃和纸可以回收利用。
pʁɔteʒe|Cette loi [protège] les oiseaux.|这项法律保护鸟类。
ʁeʃofmɑ̃ klimatik|[Le réchauffement climatique] fait fondre les glaciers.|气候变暖使冰川融化。
ɡaspije|Ferme le robinet, ne [gaspille] pas l’eau !|关上水龙头，别浪费水！
ɡaspijaʒ alimɑ̃tɛʁ|Cette application aide à réduire [le gaspillage alimentaire].|这款应用有助于减少食物浪费。
ɛspɛs mənase|Le panda n’est plus [une espèce menacée].|大熊猫不再是濒危物种。
seʃʁɛs|[La sécheresse] a détruit les récoltes.|干旱毁掉了收成。
inɔ̃dasjɔ̃|Après les pluies, [une inondation] a touché le village.|大雨过后，村子遭了洪水。
dyʁabl|Nous cherchons une solution [durable].|我们在寻找可持续的解决办法。
bjɔdivɛʁsite|Les haies favorisent [la biodiversité] à la campagne.|树篱有利于乡村的生物多样性。
ɡaz a efɛ də sɛʁ|Les voitures émettent des [gaz à effet de serre].|汽车排放温室气体。
eɔljɛn|On construit [une éolienne] près de la côte.|海岸附近正在建一台风力发电机。
nɥizibl|Ce produit est [nuisible] aux abeilles.|这种产品对蜜蜂有害。
ekɔblɑ̃ʃimɑ̃|Cette publicité relève de [l’écoblanchiment].|这则广告属于漂绿。
aʁtifisjalizasjɔ̃ de sɔl|[L’artificialisation des sols] aggrave les inondations.|土地硬化会加重洪灾。
ʁaʁefaksjɔ̃|[La raréfaction] de l’eau inquiète les agriculteurs.|水资源日益稀缺，令农民担忧。`,
 famille:`
mɛʁ|[La mère] de Léa est française.|莱娅的母亲是法国人。
pɛʁ|[Le père] de Hugo est cuisinier.|雨果的父亲是厨师。
fʁɛʁ|[Le frère] de Marie a dix ans.|玛丽的弟弟十岁。
sœʁ|[La sœur] de Paul habite à Nice.|保罗的姐姐住在尼斯。
ɑ̃fɑ̃|Ils ont [un enfant].|他们有一个孩子。
fis|C’est [le fils] de ma voisine.|这是我邻居的儿子。
fij|[La fille] de Sophie s’appelle Emma.|索菲的女儿叫艾玛。
maʁi|[Le mari] d’Anne est médecin.|安娜的丈夫是医生。
fam|[La femme] de Marc est professeure.|马克的妻子是老师。
ɔm|C’est [un homme] très gentil.|他是个很和善的人。
ami|Je dîne avec [un ami].|我和一个朋友吃晚饭。
ɡʁɑ̃paʁɑ̃|[Les grands-parents] gardent les enfants le mercredi.|祖父母星期三照看孩子。
tɑ̃t|J’ai [une tante] à Marseille.|我有个姑妈在马赛。
ɔ̃kl|[Un oncle] de Julie vit au Canada.|朱莉的一个叔叔住在加拿大。
nəvø|Il a [un neveu] de cinq ans.|他有个五岁的侄子。
njɛs|Elle emmène [une nièce] au cinéma.|她带一个侄女去看电影。
selibatɛʁ|Mon frère est encore [célibataire].|我哥哥还单身。
maʁjaʒ|[Le mariage] aura lieu en juin.|婚礼将在六月举行。
anivɛʁsɛʁ|On fête [un anniversaire] ce soir.|今晚我们庆祝生日。
nɛsɑ̃s|Ils ont annoncé [la naissance] de leur fille.|他们宣布了女儿出生的消息。
elve|Elle a [élevé] trois enfants toute seule.|她独自抚养了三个孩子。
adɔlesɑ̃|[Un adolescent] a besoin de dormir longtemps.|青少年需要睡很久。
famij ʁəkɔ̃poze|Il a grandi dans [une famille recomposée].|他在一个重组家庭长大。
ɡaʁd altɛʁne|Après le divorce, ils ont choisi [une garde alternée].|离婚后，他们选择轮流抚养孩子。
kɔ̃ʒwɛ̃|[Le conjoint] doit aussi signer le document.|配偶也必须在文件上签字。
pʁɔʃ|Il a invité [les proches] de la mariée.|他邀请了新娘的亲友。
sə dispyte|Les deux frères [se disputent] souvent.|两兄弟经常争吵。
paʁɑ̃talite|Ce livre parle de [la parentalité] aujourd’hui.|这本书讲的是当今如何为人父母。`,
 nourriture:`
pɛ̃|J’achète [le pain] à la boulangerie.|我在面包店买面包。
o|Je bois de [l’eau].|我喝水。
lɛ|[Le lait] est dans le frigo.|牛奶在冰箱里。
fʁɔmaʒ|Les Français adorent [le fromage].|法国人非常喜欢奶酪。
vjɑ̃d|Je ne mange pas de [viande].|我不吃肉。
pwasɔ̃|[Le poisson] est très frais.|鱼很新鲜。
œf|Le matin, je mange [un œuf].|早上我吃一个鸡蛋。
fʁɥi|Prends [un fruit] pour le dessert.|甜点就吃个水果吧。
leɡym|[Les légumes] sont bons pour la santé.|蔬菜有益健康。
pɔm|Elle mange [une pomme].|她在吃一个苹果。
ʁi|En Chine, on mange souvent du [riz].|在中国，人们经常吃米饭。
sykʁ|Tu veux du [sucre] dans ton café ?|你的咖啡要加糖吗？
sɛl|Passe-moi [le sel], s’il te plaît.|请把盐递给我。
mɑ̃ʒe|On [mange] à midi.|我们中午吃饭。
bwaʁ|Qu’est-ce que tu veux [boire] ?|你想喝什么？
avwaʁ fɛ̃|J’[ai faim], on mange ?|我饿了，吃饭吧？
avwaʁ swaf|Il [a soif] après le match.|比赛后他口渴了。
adisjɔ̃|[L’addition], s’il vous plaît !|请结账！
ʁəsɛt|C’est [une recette] de ma grand-mère.|这是我奶奶的菜谱。
pla|Le couscous est [un plat] délicieux.|古斯古斯是一道美味的菜。
ɑ̃tʁe|Je prends la soupe comme [entrée].|前菜我要汤。
fuʁʃɛt|Il manque [une fourchette] sur la table.|桌上少了一把叉子。
kuto|Attention, c’est [un couteau] très coupant.|小心，这把刀很锋利。
kɥijɛʁ|Ajoutez [une cuillère] de miel.|加一勺蜂蜜。
ɡute|Tu veux [goûter] ma tarte ?|你想尝尝我的派吗？
epise|Ce plat est trop [épicé] pour moi.|这道菜对我来说太辣了。
kɥiʁ|Faites [cuire] les pâtes dix minutes.|把面煮十分钟。
eplyʃe|Il faut [éplucher] les pommes de terre.|要给土豆削皮。
spesjalite|La bouillabaisse est [une spécialité] de Marseille.|马赛鱼汤是马赛的特色菜。
alimɑ̃|Le riz est [un aliment] de base en Asie.|大米是亚洲的主食。
ekilibʁe|Essayez d’avoir une alimentation [équilibrée].|尽量做到饮食均衡。
savuʁe|Prenez le temps de [savourer] ce chocolat.|慢慢品味这块巧克力。
ʁɛstɔʁasjɔ̃ kɔlɛktiv|[La restauration collective] utilise plus de produits bio.|集体餐饮使用更多有机产品。`,
 maison:`
mɛzɔ̃|[La maison] a un petit jardin.|这栋房子有个小花园。
apaʁtəmɑ̃|Ils cherchent [un appartement] à Paris.|他们在巴黎找公寓。
ʃɑ̃bʁ|[La chambre] est au premier étage.|卧室在二楼。
kɥizin|Mon père est dans [la cuisine].|我爸爸在厨房里。
sal də bɛ̃|[La salle de bains] est au fond du couloir.|浴室在走廊尽头。
salɔ̃|On regarde la télé dans [le salon].|我们在客厅看电视。
pɔʁt|Ferme [la porte], s’il te plaît.|请关上门。
fənɛtʁ|J’ouvre [la fenêtre].|我打开窗户。
li|Le chat dort sur [le lit].|猫睡在床上。
tabl|Il y a [une table] et quatre chaises.|有一张桌子和四把椅子。
ʃɛz|Prends [une chaise] et assieds-toi.|拿把椅子坐下吧。
kle|J’ai perdu [la clé] de la voiture.|我把车钥匙弄丢了。
ɛskalje|Il y a [un escalier] derrière la porte.|门后面有楼梯。
etaʒ|Ils habitent [un étage] plus haut.|他们住在高一层。
asɑ̃sœʁ|Il n’y a pas d’[ascenseur] dans l’immeuble.|楼里没有电梯。
møbl|J’ai acheté [un meuble] pour la salle de bains.|我给浴室买了一件家具。
demenaʒe|Nous [déménageons] à la fin du mois.|我们月底搬家。
lwe|Ils veulent [louer] un studio près de la fac.|他们想在大学附近租一间单身公寓。
lɔkatɛʁ|Elle a trouvé [un locataire] pour son studio.|她给自己的单间找到了一位房客。
pʁɔpʁietɛʁ|C’est [un propriétaire] très arrangeant.|这是一位很好说话的房东。
ʃofaʒ|[Le chauffage] ne marche plus depuis hier.|暖气从昨天起就不工作了。
fɥit do|Le plombier a réparé [une fuite d’eau].|水管工修好了一处漏水。
kosjɔ̃|Il faut verser [une caution] d’un mois de loyer.|需要付一个月房租作押金。
ʃaʁʒ|Le loyer est de 700 euros, [charges] comprises.|房租七百欧元，包含杂费。
baj|Lisez bien [le bail] avant de signer.|签字前请仔细阅读租约。
eta de ljø|On fait [un état des lieux] le jour de l’arrivée.|入住当天要做房屋状况登记。
lɔʒmɑ̃ sɔsjal|Elle attend [un logement social] depuis trois ans.|她等社会福利住房等了三年。
amenaʒe|Ils ont [aménagé] le grenier en bureau.|他们把阁楼改成了书房。
vetyste|Le propriétaire ne peut pas facturer [la vétusté] des murs.|房东不能让房客为墙面的自然老化付费。
miksite sɔsjal|Ce programme de logements favorise [la mixité sociale].|这个住房项目有利于社会混居。`,
 sante:`
tɛt|J’ai mal à [la tête].|我头疼。
mɛ̃|Elle lève [la main].|她举起手。
pje|Il s’est fait mal au [pied].|他把脚弄伤了。
bʁa|Il porte son fils dans [les bras].|他把儿子抱在怀里。
ʒɑ̃b|Elle s’est cassé [la jambe] au ski.|她滑雪时摔断了腿。
vɑ̃tʁ|Il a mal au [ventre].|他肚子疼。
do|Je dors sur [le dos].|我仰着睡。
jø|Elle a [les yeux] verts.|她的眼睛是绿色的。
buʃ|Ouvrez [la bouche], s’il vous plaît.|请张开嘴。
ɔʁɛj|J’ai mal à [une oreille].|我一只耳朵疼。
ne|J’ai [le nez] bouché.|我鼻子堵了。
dɑ̃|Le bébé a déjà [une dent].|宝宝已经长了一颗牙。
malad|Il est [malade], il reste au lit.|他生病了，卧床休息。
medsɛ̃|Vous devriez voir [un médecin].|您应该去看医生。
avwaʁ mal|J’[ai mal] au dos.|我背疼。
medikamɑ̃|Prenez [un médicament] contre la toux.|吃点止咳药吧。
fjɛvʁ|Le petit a de [la fièvre].|小家伙发烧了。
ʁym|J’ai attrapé [un rhume].|我感冒了。
tuse|Elle [tousse] depuis trois jours.|她咳嗽三天了。
faʁmasi|[La pharmacie] ferme à vingt heures.|药店晚上八点关门。
sɑ̃te|Le sport est bon pour [la santé].|运动有益健康。
ɡeʁiʁ|Il a mis deux semaines à [guérir].|他花了两周才痊愈。
blesyʁ|C’est [une blessure] légère au genou.|这是膝盖上的轻伤。
yʁʒɑ̃s|On l’a emmené aux [urgences].|人们把他送去了急诊。
tʁɛtmɑ̃|Le médecin propose [un] nouveau [traitement].|医生建议一种新的治疗。
vaksɛ̃|Il existe [un vaccin] contre la grippe.|有预防流感的疫苗。
kaʁt vital|Présentez [la carte Vitale] à la pharmacie.|在药店请出示医保卡。
mytɥɛl|[Une mutuelle] rembourse une partie des frais.|补充医疗保险会报销一部分费用。
ʁɑ̃buʁsəmɑ̃|[Le remboursement] arrive en une semaine.|报销款一周内到账。
pʁevɑ̃sjɔ̃|[La prévention] coûte moins cher que les soins.|预防比治疗便宜。
dezɛʁ medikal|Cette région est devenue [un désert médical].|这个地区成了医疗资源匮乏地区。
adiksjɔ̃|Le jeu peut devenir [une addiction].|游戏可能会成瘾。
sedɑ̃taʁite|[La sédentarité] augmente le risque de maladie.|久坐会增加患病风险。`,
 temps:`
sɔlɛj|[Le soleil] brille ce matin.|今天早上阳光灿烂。
plɥi|[La pluie] tombe depuis hier.|雨从昨天下到现在。
nɛʒ|Les enfants jouent dans [la neige].|孩子们在雪里玩。
vɑ̃|[Le vent] souffle fort.|风刮得很大。
il fɛ ʃo|En août, [il fait chaud].|八月天气很热。
il fɛ fʁwa|Mets ton manteau, [il fait froid].|穿上大衣，天气冷。
pʁɛ̃tɑ̃|[Le printemps] commence en mars.|春天从三月开始。
ete|[L’été], nous allons à la plage.|夏天我们去海滩。
otɔn|[L’automne], les feuilles tombent.|秋天树叶飘落。
ivɛʁ|[L’hiver], il neige en montagne.|冬天山里下雪。
œʁ|Le film dure [une heure].|这部电影时长一小时。
mwa|[Le mois] de mai a trente et un jours.|五月有三十一天。
ane|J’ai passé [une année] à Bordeaux.|我在波尔多待了一年。
mɛ̃tnɑ̃|On part [maintenant] !|我们现在就走！
tuʒuʁ|Elle est [toujours] souriante.|她总是面带微笑。
suvɑ̃|Je vais [souvent] au marché.|我经常去集市。
ʒamɛ|Il ne mange [jamais] de viande.|他从不吃肉。
nɥaʒ|Il n’y a pas [un nuage] dans le ciel.|天空中一朵云也没有。
ɔʁaʒ|[Un orage] a éclaté cette nuit.|昨夜下了一场雷雨。
bʁujaʁ|On ne voit rien dans [le brouillard].|雾里什么也看不见。
meteo|Regarde [la météo] avant de partir.|出发前看看天气预报。
ɑ̃ ʁətaʁ|Le train est [en retard] de dix minutes.|火车晚点十分钟。
ɑ̃n avɑ̃s|Je suis arrivé [en avance].|我提前到了。
bjɛ̃to|Les vacances arrivent [bientôt].|假期很快就到了。
dezɔʁmɛ|[Désormais], le musée est gratuit le dimanche.|从今以后，博物馆星期天免费。
sjɛkl|Cette église a plus d’[un siècle].|这座教堂有一百多年历史。
kanikyl|Pendant [une canicule], il faut boire beaucoup d’eau.|热浪期间要多喝水。
vɛʁɡla|Roulez doucement, il y a du [verglas].|慢点开，路上有薄冰。
avɛʁs|[Une averse] nous a surpris dans le parc.|我们在公园里遇上了一场阵雨。
eʃeɑ̃s|Le dossier doit être prêt avant [l’échéance].|材料必须在期限前准备好。
efemɛʁ|Le succès de cette chanson a été [éphémère].|这首歌只红了一阵子。
ɛ̃tɑ̃peʁi|Le concert est annulé en raison des [intempéries].|由于恶劣天气，音乐会取消了。
peʁɛnite|Ces dons assurent [la pérennité] de l’association.|这些捐款保障了协会的长期存续。`,
 achats:`
maɡazɛ̃|Il y a [un magasin] au coin de la rue.|街角有一家商店。
aʃte|Je vais [acheter] du pain.|我去买面包。
pʁi|C’est [un prix] intéressant.|这个价格很划算。
ʃɛʁ|Ce sac est trop [cher].|这个包太贵了。
aʁʒɑ̃|Je n’ai pas d’[argent] sur moi.|我身上没有钱。
pɑ̃talɔ̃|Il porte [un pantalon] noir.|他穿一条黑裤子。
ʁɔb|Elle a mis [une robe] rouge.|她穿了一条红裙子。
ʃəmiz|Il repasse [une chemise] blanche.|他在熨一件白衬衫。
mɑ̃to|J’ai besoin d’[un manteau] pour l’hiver.|我需要一件过冬的大衣。
ʃosyʁ|Enlevez [les chaussures] à l’entrée.|请在门口脱鞋。
sak|Elle a [un] grand [sac] de voyage.|她有一个大旅行包。
ʒyp|Je cherche [une jupe] longue.|我在找一条长裙。
taj|Vous avez [la taille] au-dessus ?|您有大一号的吗？
pwɛ̃tyʁ|Quelle est votre [pointure] ? Du 38.|您穿多大码的鞋？三十八码。
eseje|Je peux [essayer] cette veste ?|我可以试试这件外套吗？
sɔld|J’attends [les soldes] pour acheter un manteau.|我等打折季再买大衣。
kɛs|Payez à [la caisse], s’il vous plaît.|请到收银台付款。
mɔnɛ|Vous avez de [la monnaie] ?|您有零钱吗？
eʃaʁp|Mets [une écharpe], il fait froid.|戴条围巾，天冷。
ɡʁatɥi|L’entrée du musée est [gratuite] ce soir.|今晚博物馆免费入场。
ʁedyksjɔ̃|Les étudiants ont [une réduction] de 20 %.|学生可以打八折。
ʁɑ̃buʁse|Le magasin m’a [remboursé] les chaussures.|商店把鞋钱退给了我。
eʃɑ̃ʒ|Je voudrais faire [un échange], c’est trop petit.|我想换货，这件太小了。
livʁɛzɔ̃|[La livraison] est gratuite dès 50 euros.|满五十欧元免费送货。
dɔkazjɔ̃|Il a acheté une voiture [d’occasion].|他买了一辆二手车。
fʁipʁi|J’ai trouvé cette veste dans [une friperie].|我在一家二手服装店淘到了这件外套。
depɑ̃se|Il [dépense] trop pour ses sorties.|他在外出玩乐上花费太多。
kɔ̃sɔmatœʁ|[Un consommateur] averti compare les prix.|精明的消费者会比较价格。
kɔ̃tʁəfasɔ̃|Ce sac de luxe est [une contrefaçon].|这个奢侈品包是假货。
puvwaʁ daʃa|L’inflation réduit [le pouvoir d’achat] des familles.|通货膨胀降低了家庭的购买力。
syʁkɔ̃sɔmasjɔ̃|[La surconsommation] épuise les ressources naturelles.|过度消费耗尽自然资源。`,
 voyage:`
vwajaʒ|Bon courage pour [un] si long [voyage] !|这么长的旅行，祝你顺利！
avjɔ̃|Nous prenons [un avion] pour Pékin.|我们坐飞机去北京。
otɛl|Ils dorment dans [un] petit [hôtel].|他们住在一家小酒店。
valiz|Elle prépare [une valise] pour le week-end.|她在收拾周末用的行李箱。
paspɔʁ|Il faut [un passeport] pour ce pays.|去这个国家需要护照。
vakɑ̃s|[Les vacances] commencent demain.|假期明天开始。
plaʒ|On passe la journée à [la plage].|我们在海滩待一整天。
mɔ̃taɲ|Ils font du ski à [la montagne].|他们在山里滑雪。
pei|Le Maroc est [un] beau [pays].|摩洛哥是个美丽的国家。
paʁtiʁ|Nous [partons] à six heures.|我们六点出发。
aʁive|Le train [arrive] à midi.|火车中午到达。
kaʁt|Regarde sur [une carte], c’est ici.|看地图，就在这里。
ʁezɛʁve|J’ai [réservé] une chambre pour deux nuits.|我预订了一个房间，住两晚。
aeʁɔpɔʁ|Il y a [un aéroport] au nord de la ville.|城市北边有一个机场。
vɔl|C’est [un vol] direct pour Montréal.|这是直飞蒙特利尔的航班。
dwan|On a attendu une heure à [la douane].|我们在海关等了一个小时。
seʒuʁ|J’ai passé [un] excellent [séjour] en Bretagne.|我在布列塔尼度过了一段美好的时光。
vizite|Nous allons [visiter] le château.|我们要去参观城堡。
baɡaʒ|Où sont [les bagages] ?|行李在哪儿？
a letʁɑ̃ʒe|Elle a travaillé deux ans [à l’étranger].|她在国外工作了两年。
aleʁətuʁ|Je voudrais [un aller-retour] pour Dijon.|我想要一张去第戎的往返票。
obɛʁʒ də ʒønɛs|Ils ont dormi dans [une auberge de jeunesse].|他们住在一家青年旅舍。
depeizmɑ̃|Pour [le dépaysement], rien ne vaut un voyage à pied.|想换换环境，没有什么比徒步旅行更好。
dekalaʒ ɔʁɛʁ|Je dors mal à cause du [décalage horaire].|因为时差，我睡不好。
itineʁɛʁ|L’application propose [un itinéraire] plus court.|应用推荐了一条更短的路线。
fɛʁ ɛskal|L’avion [fait escale] à Dubaï.|飞机在迪拜中转。
patʁimwan|Ce village fait partie du [patrimoine] mondial.|这个村庄属于世界遗产。
ɔʁ de sɑ̃tje baty|Ce guide emmène les voyageurs [hors des sentiers battus].|这本指南带旅行者避开热门路线。
syʁtuʁism|Venise tente de limiter [le surtourisme].|威尼斯试图限制过度旅游。`,
 loisirs:`
myzik|J’écoute de [la musique].|我在听音乐。
film|On regarde [un film] ce soir ?|今晚看部电影吧？
sinema|Elle va au [cinéma] le vendredi.|她星期五去电影院。
spɔʁ|[Le sport] me détend.|运动让我放松。
ʒwe|Les enfants [jouent] dans le parc.|孩子们在公园里玩。
dɑ̃se|Elle aime [danser] la salsa.|她喜欢跳萨尔萨舞。
ʃɑ̃te|Il [chante] sous la douche.|他一边洗澡一边唱歌。
liʁ|J’aime [lire] avant de dormir.|我喜欢睡前看书。
naʒe|Mon fils apprend à [nager].|我儿子在学游泳。
ʃɑ̃sɔ̃|C’est [une chanson] d’Édith Piaf.|这是伊迪丝·琵雅芙的一首歌。
myze|Le Louvre est [un musée] célèbre.|卢浮宫是一座著名的博物馆。
fɔto|Tu peux prendre [une photo] ?|你能拍张照片吗？
ɛkspozisjɔ̃|Il y a [une exposition] sur Monet.|有一个莫奈展览。
tablo|Il a acheté [un tableau] au marché.|他在集市上买了一幅画。
spɛktakl|Nous avons vu [un spectacle] de danse.|我们看了一场舞蹈演出。
pjɛs də teatʁ|Molière a écrit [cette pièce de théâtre].|莫里哀写了这部戏剧。
ʁɔmɑ̃|Elle lit [un roman] policier.|她在看一本侦探小说。
sə detɑ̃dʁ|Le yoga m’aide à [me détendre].|瑜伽帮我放松。
ʁɑ̃dɔne|On a fait [une randonnée] de quinze kilomètres.|我们徒步走了十五公里。
ekʁivɛ̃|Victor Hugo est [un écrivain] français.|维克多·雨果是法国作家。
œvʁ|C’est [une œuvre] peu connue de Picasso.|这是毕加索一件鲜为人知的作品。
ʃɛdœvʁ|Ce film est [un chef-d’œuvre].|这部电影是一部杰作。
vɛʁnisaʒ|L’artiste était présente au [vernissage].|这位艺术家出席了展览开幕式。
benevɔl|Elle est [bénévole] dans une association.|她在一家协会做志愿者。
divɛʁtisɑ̃|C’est une comédie légère et [divertissante].|这是一部轻松有趣的喜剧。
ɛ̃tʁiɡ|[L’intrigue] de ce roman est compliquée.|这部小说的情节很复杂。
mesena|Le musée vit en partie grâce au [mécénat].|博物馆部分靠赞助维持。
miz ɑ̃ sɛn|[La mise en scène] de cet opéra est très moderne.|这部歌剧的舞台调度非常现代。
ɑ̃ɡumɑ̃|Ce sport connaît [un] véritable [engouement].|这项运动正掀起一股热潮。`,
 sentiments:`
kɔ̃tɑ̃|Je suis [content] de te voir.|我很高兴见到你。
tʁist|Pourquoi es-tu [triste] ?|你为什么难过？
fatiɡe|Il est [fatigué] ce soir.|他今晚很累。
ʒɑ̃ti|Ton voisin est très [gentil].|你的邻居很和善。
øʁø|Ils sont [heureux] ensemble.|他们在一起很幸福。
ɛme|J’[aime] le chocolat.|我喜欢巧克力。
avwaʁ pœʁ|Elle [a peur] des chiens.|她怕狗。
timid|Il est trop [timide] pour parler.|他太害羞，不敢说话。
dʁol|Ce film est très [drôle].|这部电影很好笑。
ɑ̃ kɔlɛʁ|Mon père est [en colère].|我爸爸生气了。
ɛ̃kjɛ|Je suis [inquiet] pour toi.|我为你担心。
fjɛʁ|Il est [fier] de sa fille.|他为女儿感到自豪。
paʁɛsø|Mon chat est très [paresseux].|我的猫很懒。
sɛ̃patik|Tes amis sont [sympathiques].|你的朋友们很讨人喜欢。
kɔ̃fjɑ̃s|J’ai [confiance] en toi.|我信任你。
desy|Elle est [déçue] par le résultat.|她对结果很失望。
ʒalu|Il est [jaloux] de son frère.|他嫉妒他的兄弟。
tɛty|Il est [têtu] comme une mule.|他像骡子一样固执。
sɑ̃nɥije|On [s’ennuie] le dimanche dans ce village.|星期天在这个村子里很无聊。
avwaʁ ɔ̃t|J’[ai honte] de mon erreur.|我为自己的错误感到羞愧。
sulaʒe|Je suis [soulagé] d’avoir fini.|做完了，我松了一口气。
ɛɡziʒɑ̃|Notre professeur est [exigeant] mais juste.|我们的老师要求高，但很公正。
bulvɛʁse|Il a été [bouleversé] par cette nouvelle.|这个消息让他深受震动。
mefjɑ̃|Elle reste [méfiante] envers les inconnus.|她对陌生人保持警惕。
bjɛ̃vɛjɑ̃s|Il nous a accueillis avec [bienveillance].|他和善地接待了我们。
epanwi|Depuis qu’il a changé de métier, il est [épanoui].|换了职业以后，他过得充实而快乐。
amɛʁtym|Il parle de son échec sans [amertume].|他谈起自己的失败，毫无怨恨。
dezabyze|Les électeurs [désabusés] ne votent plus.|幻想破灭的选民不再投票。
lasityd|Après des mois de conflit, [la lassitude] s’installe.|经过数月的冲突，厌倦情绪开始蔓延。
dezɛ̃vɔlt|Il a répondu d’un ton [désinvolte].|他用漫不经心的语气回答。`,
 medias:`
telefɔn|J’ai [un] nouveau [téléphone].|我有一部新手机。
ɔʁdinatœʁ|Elle travaille sur [un ordinateur].|她用电脑工作。
televizjɔ̃|Il y a [une télévision] dans la chambre.|房间里有一台电视。
ʒuʁnal|Mon grand-père lit [un journal] tous les matins.|我爷爷每天早上看报纸。
ʁəɡaʁde|Nous [regardons] un match.|我们在看比赛。
ekute|J’[écoute] la radio en voiture.|我开车时听广播。
ekʁɑ̃|Passer des heures devant [un écran] fatigue les yeux.|对着屏幕好几个小时会让眼睛疲劳。
lɔʒisjɛl|Il faut installer [un logiciel] gratuit.|需要安装一个免费软件。
teleʃaʁʒe|Tu peux [télécharger] ce fichier.|你可以下载这个文件。
mo də pas|Choisissez [un mot de passe] difficile.|请选一个难猜的密码。
ʁezo sɔsjo|Il passe trop de temps sur [les réseaux sociaux].|他花太多时间在社交网络上。
aktɥalite|Je regarde [les actualités] à vingt heures.|我晚上八点看新闻。
kuʁjɛl|Je vous envoie [un courriel] demain.|我明天给您发电子邮件。
ɑ̃ liɲ|Elle achète ses livres [en ligne].|她在网上买书。
klavje|J’ai renversé du café sur [le clavier].|我把咖啡洒在键盘上了。
emisjɔ̃|C’est [une émission] sur la cuisine.|这是一档美食节目。
dɔne|[Les données] sont protégées par la loi.|数据受法律保护。
aʁtikl|J’ai lu [un article] sur le climat.|我读了一篇关于气候的文章。
abɔne|[Un abonné] peut lire tous les articles.|订阅者可以阅读所有文章。
paʁtaʒe|Elle [partage] ses photos avec ses amis.|她和朋友们分享照片。
ʁymœʁ|Ce n’est qu’[une rumeur], ne la crois pas.|这只是谣言，别信。
ɛ̃teliʒɑ̃s aʁtifisjɛl|[L’intelligence artificielle] change notre façon de travailler.|人工智能正在改变我们的工作方式。
titʁ|L’article a [un titre] accrocheur.|这篇文章有个吸引人的标题。
dezɛ̃fɔʁmasjɔ̃|Vérifier ses sources aide à lutter contre [la désinformation].|核实信息来源有助于抵制虚假信息。
nymeʁik|Elle travaille dans le secteur [numérique].|她在数字行业工作。
aʁsɛlmɑ̃ ɑ̃ liɲ|[Le harcèlement en ligne] est puni par la loi.|网络骚扰会受到法律惩处。
vi pʁive|Les stars protègent [la vie privée] de leurs enfants.|明星们保护孩子的隐私。
fʁaktyʁ nymeʁik|[La fracture numérique] isole certaines personnes âgées.|数字鸿沟使一些老年人与社会隔绝。
ʁəlɛje|Tous les médias ont [relayé] l’information.|所有媒体都转发了这条消息。
alɡɔʁitm|[Un algorithme] choisit les vidéos proposées.|推荐的视频是由算法选出的。`,
 societe:`
lwa|Tout le monde doit respecter [la loi].|人人都必须遵守法律。
dʁwa|Vous avez [le droit] de refuser.|您有权拒绝。
vɔte|En France, on peut [voter] à dix-huit ans.|在法国，十八岁就可以投票。
elɛksjɔ̃|Il a gagné [une élection] locale.|他赢得了一场地方选举。
sitwajɛ̃|Voter est un devoir pour [un citoyen].|投票是公民的义务。
pɔlis|Appelez [la police] !|快叫警察！
mɛʁi|Le mariage a lieu à [la mairie].|婚礼在市政府举行。
pɛ|Ils ont signé [la paix].|他们签订了和约。
ɡɛʁ|Mon arrière-grand-père a connu [la guerre].|我的曾祖父经历过战争。
asɔsjasjɔ̃|Elle a créé [une association] de quartier.|她创办了一个街区协会。
titʁ də seʒuʁ|Il doit renouveler [son titre de séjour].|他必须续办居留证。
eɡalite|[L’égalité] entre les femmes et les hommes progresse.|男女平等在不断进步。
libɛʁte|[La liberté] de la presse est essentielle.|新闻自由至关重要。
ɛ̃po|Tout le monde ne paie pas [cet impôt].|不是每个人都要交这种税。
manifɛstasjɔ̃|Il y a [une manifestation] devant la mairie.|市政府门前有游行示威。
lyte|Ils [luttent] contre la pauvreté.|他们与贫困作斗争。
imiɡʁe|[Un immigré] apporte aussi sa culture.|移民也带来自己的文化。
sɔlidaʁite|Les voisins ont montré une grande [solidarité].|邻居们表现得非常团结互助。
ʁefɔʁm|Le gouvernement prépare [une réforme] des retraites.|政府正在筹备退休制度改革。
laisite|[La laïcité] garantit la liberté de croire ou non.|政教分离保障信教与不信教的自由。
ɑ̃ʒø|L’eau est devenue [un enjeu] majeur.|水已成为一个关键问题。
fleo|La corruption est [un fléau] pour ce pays.|腐败是这个国家的祸害。
sɑ̃zabʁi|L’association a aidé [un sans-abri] à trouver un toit.|协会帮助一位无家可归者找到了住处。
ʁəvɑ̃dike|Les salariés [revendiquent] une hausse des salaires.|员工们要求涨工资。
ɛksklyzjɔ̃|Le chômage peut mener à [l’exclusion].|失业可能导致社会排斥。
skʁytɛ̃|Les résultats du [scrutin] seront connus ce soir.|投票结果今晚揭晓。
pʁɔmylɡe|Le président a [promulgué] la loi hier.|总统昨天颁布了这项法律。
klivaʒ|[Le clivage] entre villes et campagnes s’accentue.|城乡之间的分化日益加剧。
bafwe|Ce régime [bafoue] les droits humains.|这个政权践踏人权。
deʁiv|Les juges dénoncent [une dérive] autoritaire.|法官们谴责这种走向专制的偏离。`,
 economie:`
bɑ̃k|Il y a [une banque] en face de la poste.|邮局对面有一家银行。
peje|Je peux [payer] par carte ?|我可以刷卡付款吗？
vɑ̃dʁ|Ils veulent [vendre] leur maison.|他们想卖掉房子。
kɔ̃t|J’ai ouvert [un compte] à la banque.|我在银行开了一个账户。
øʁo|Le café coûte [un euro].|咖啡一欧元。
ekɔnɔmize|Elle [économise] pour partir en voyage.|她在存钱去旅行。
faktyʁ|J’ai reçu [une facture] d’électricité.|我收到了一张电费账单。
kaʁt bɑ̃kɛʁ|Je paie avec [la carte bancaire].|我用银行卡付款。
pʁɛ|Ils ont demandé [un prêt] pour acheter la maison.|他们为买房申请了贷款。
dɛt|Il a enfin remboursé [une] vieille [dette].|他终于还清了一笔旧债。
viʁmɑ̃|J’ai fait [un virement] à mon propriétaire.|我给房东转了账。
os|On observe [une hausse] des prix.|物价出现上涨。
bɛs|Les magasins annoncent [une baisse] des ventes.|商店宣布销售额下降。
maʁʃe|Le samedi, il y a [un marché] sur la place.|星期六广场上有集市。
bydʒɛ|Nous avons [un] petit [budget] pour les vacances.|我们的度假预算很少。
asyʁɑ̃s|Il faut [une assurance] pour la voiture.|汽车需要上保险。
ɛ̃flasjɔ̃|[L’inflation] a ralenti cet été.|今年夏天通货膨胀有所放缓。
kʁwasɑ̃s|[La croissance] reste faible cette année.|今年经济增长依然疲弱。
ɛ̃vɛstismɑ̃|Cette machine est [un] bon [investissement].|这台机器是一笔不错的投资。
sybvɑ̃sjɔ̃|Le théâtre reçoit [une subvention] de la ville.|剧院获得市里的补贴。
ʁɑ̃tabl|Ce restaurant n’est pas encore [rentable].|这家餐馆还没有盈利。
kɔ̃kyʁɑ̃s|[La concurrence] fait baisser les prix.|竞争使价格下降。
fajit|L’usine est au bord de [la faillite].|工厂濒临破产。
kɔmɛʁs ekitabl|[Le commerce équitable] garantit un juste prix aux producteurs.|公平贸易保证生产者得到合理的价格。
delɔkalizasjɔ̃|[La délocalisation] de l’usine a supprimé cent emplois.|工厂外迁导致一百个岗位消失。
penyʁi|Il y a [une pénurie] de médicaments.|药品出现短缺。
osteʁite|Les syndicats refusent [l’austérité].|工会反对紧缩政策。
ləvje|La formation est [un levier] contre le chômage.|培训是应对失业的一种手段。
palje|Ces mesures visent à [pallier] le manque de médecins.|这些措施旨在缓解医生短缺。
flyktɥe|Le prix du pétrole [fluctue] sans cesse.|石油价格不断波动。`,
 verbes:`
ɛtʁ|Je veux [être] médecin.|我想当医生。
avwaʁ|Elle va [avoir] un bébé.|她要生宝宝了。
ale|Je dois [aller] à la poste.|我得去邮局。
fɛʁ|Qu’est-ce qu’on va [faire] ce soir ?|今晚我们做什么？
vəniʁ|Tu peux [venir] chez moi ?|你能来我家吗？
vulwaʁ|Il ne faut pas tout [vouloir] tout de suite.|不能什么都马上想要。
puvwaʁ|J’espère [pouvoir] venir demain.|我希望明天能来。
dəvwaʁ|Il va [devoir] attendre un peu.|他得等一会儿。
savwaʁ|Je voudrais [savoir] où est la gare.|我想知道火车站在哪儿。
pʁɑ̃dʁ|On peut [prendre] le bus.|我们可以坐公交车。
mɛtʁ|Où est-ce que je peux [mettre] mon sac ?|我可以把包放在哪儿？
paʁle|Elle sait [parler] trois langues.|她会说三种语言。
diʁ|Je n’ai rien à [dire].|我没什么可说的。
vwaʁ|On peut [voir] la mer d’ici.|从这里能看见大海。
dɔne|Je veux [donner] ce livre à Marie.|我想把这本书给玛丽。
atɑ̃dʁ|Tu peux m’[attendre] cinq minutes ?|你能等我五分钟吗？
kɔ̃pʁɑ̃dʁ|C’est facile à [comprendre].|这很容易理解。
uvʁiʁ|Tu peux [ouvrir] la fenêtre ?|你能打开窗户吗？
fɛʁme|N’oublie pas de [fermer] la porte.|别忘了关门。
ʃɛʁʃe|Je vais [chercher] mes clés.|我去找钥匙。
tʁuve|Il est difficile de [trouver] un logement.|找住处很难。
ublie|Je ne veux pas [oublier] ton anniversaire.|我不想忘记你的生日。
sə suvniʁ|Il [se souvient] de son premier jour d’école.|他记得自己上学的第一天。
ʃwaziʁ|Il faut [choisir] une couleur.|得选一种颜色。
pɛʁdʁ|Je ne veux pas [perdre] mon temps.|我不想浪费时间。
ʁɑ̃kɔ̃tʁe|J’aimerais [rencontrer] tes parents.|我想见见你的父母。
kʁwaʁ|Je n’arrive pas à le [croire].|我简直不敢相信。
esɥije|Tu peux [essuyer] la table ?|你能擦一下桌子吗？
sabitɥe|Elle [s’habitue] à sa nouvelle vie.|她在适应新生活。
ameljɔʁe|Je voudrais [améliorer] mon accent.|我想改善我的口音。
ɑ̃pɛʃe|Le bruit m’[empêche] de dormir.|噪音让我睡不着。
pɛʁmɛtʁ|Ce pass [permet] de visiter dix musées.|这张通票可以参观十家博物馆。
kɔ̃vɛ̃kʁ|Elle a réussi à [convaincre] ses parents.|她成功说服了父母。
sə plɛ̃dʁ|Les clients [se plaignent] du service.|顾客抱怨服务。
ʁənɔ̃se|Il a dû [renoncer] à son voyage.|他不得不放弃旅行。
ɑ̃tʁɛne|La crise a [entraîné] de nombreux licenciements.|危机导致了大量裁员。
sutniʁ|Je [soutiens] ce projet depuis le début.|我从一开始就支持这个项目。
suliɲe|Le rapport [souligne] l’importance du sommeil.|报告强调了睡眠的重要性。
nɥiʁ|Le tabac [nuit] à la santé.|吸烟有害健康。
saveʁe|Cette solution [s’avère] plus coûteuse que prévu.|事实证明，这个办法比预想的更贵。
eteje|Il [étaye] sa thèse par des chiffres récents.|他用最新数据支撑自己的论点。
ɑ̃tʁave|La bureaucratie [entrave] le développement du projet.|官僚作风妨碍了项目的发展。
pʁekɔnize|Les experts [préconisent] une baisse de la vitesse.|专家主张降低车速。
ɑ̃ʒɑ̃dʁe|La crise [engendre] de nouvelles inégalités.|危机产生了新的不平等。
satle|Le gouvernement [s’attelle] à la réforme de l’hôpital.|政府着手进行医院改革。`,
 connecteurs:`
e|J’ai un frère [et] une sœur.|我有一个兄弟和一个姐妹。
mɛ|Il est petit, [mais] très fort.|他个子小，但是很强壮。
paʁskə|Je reste [parce que] je suis fatigué.|我留下来，因为我累了。
avɛk|Elle habite [avec] une amie.|她和一个朋友一起住。
sɑ̃|Un café [sans] sucre, s’il vous plaît.|请来一杯不加糖的咖啡。
osi|Moi [aussi], j’aime ce film.|我也喜欢这部电影。
pøtɛtʁ|Il va [peut-être] pleuvoir.|也许要下雨了。
dɔ̃k|Il est malade, [donc] il ne vient pas.|他病了，所以不来。
dabɔʁ|[D’abord], lavez les légumes.|首先，把蔬菜洗干净。
ɑ̃sɥit|On mange, [ensuite] on part.|我们先吃饭，然后出发。
ɑ̃fɛ̃|Te voilà [enfin] !|你终于来了！
pɑ̃dɑ̃|Il a dormi [pendant] le film.|看电影的时候他睡着了。
paʁ ɛɡzɑ̃pl|J’aime les fruits, [par exemple] les pêches.|我喜欢水果，例如桃子。
səpɑ̃dɑ̃|Le projet est utile ; [cependant], il coûte cher.|这个项目有用，然而花费很高。
puʁtɑ̃|Il a échoué, [pourtant] il avait bien révisé.|他没通过，可是他复习得很好。
ɡʁas a|J’ai trouvé ce travail [grâce à] un ami.|多亏一个朋友，我找到了这份工作。
a koz də|Le match est annulé [à cause de] la pluie.|由于下雨，比赛取消了。
malɡʁe|Il est sorti [malgré] le froid.|尽管天冷，他还是出门了。
ɑ̃n efɛ|Il est absent ; [en effet], il est malade.|他缺席了，因为他病了。
dajœʁ|Je n’ai pas le temps ; [d’ailleurs], je n’en ai pas envie.|我没时间，况且我也不想去。
afɛ̃ də|Elle économise [afin d’]acheter un vélo.|她存钱是为了买一辆自行车。
ɑ̃ ʁəvɑ̃ʃ|Il n’aime pas la ville ; [en revanche], il adore la campagne.|他不喜欢城市，相反，他很喜欢乡下。
paʁ kɔ̃sekɑ̃|Les prix montent ; [par conséquent], on achète moins.|物价上涨，因此人们买得更少。
neɑ̃mwɛ̃|C’est risqué ; [néanmoins], il faut essayer.|这有风险，不过还是得试试。
bjɛ̃ kə|[Bien qu’]il soit tard, elle travaille encore.|虽然已经很晚了，她还在工作。
ɑ̃n utʁ|L’hôtel est calme ; [en outre], il est près de la gare.|这家酒店很安静，此外离火车站也近。
kɑ̃t a|[Quant à] moi, je préfère rester ici.|至于我，我更愿意留在这里。
a kɔ̃disjɔ̃ kə|Tu peux sortir [à condition que] tu finisses tes devoirs.|只要你做完作业，就可以出去。
sɛʁt|C’est [certes] plus long, mais beaucoup plus sûr.|这诚然更费时间，但安全得多。
tutfwa|Le bilan est positif ; [toutefois], des progrès restent à faire.|总体结果是好的，不过仍有改进空间。
kwak|[Quoique] fatigué, il a terminé la course.|他虽然疲惫，还是跑完了比赛。
dɛ lɔʁ|L’usine a fermé ; [dès lors], la ville s’est vidée.|工厂关了门，从那时起，城市就空了。
ɑ̃ lɔkyʁɑ̃s|Il faut un responsable, [en l’occurrence] le maire.|需要有人负责，具体来说就是市长。
a fɔʁtjɔʁi|C’est difficile pour un adulte, [a fortiori] pour un enfant.|这对成年人都很难，对孩子就更不用说了。
a lɛ̃staʁ də|[À l’instar de] ses voisins, le pays a fermé ses frontières.|像邻国一样，这个国家关闭了边境。
nɔnɔbstɑ̃|[Nonobstant] ces critiques, le projet a été adopté.|尽管有这些批评，项目还是获得了通过。`,
};
// 音标不含冠词；例句按 [ ] 拆开，第 1、3… 段是这个词。
export const NOTE_BY_THEME=Object.fromEntries(Object.entries(NOTES).map(([id,text])=>[id,text.trim().split('\n').map(line=>{
 const [ipa,phrase,zh]=line.split('|');
 return {ipa,parts:phrase.split(/[[\]]/),zh};
})]));
export const phraseText=parts=>parts.join('');
