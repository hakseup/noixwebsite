// 「单词」板块的词库。每个主题就是一本词书；按水平分的词书由每个词的难度自动汇总。
// 每行：法语|词性|中文|难度。名词带冠词，方便连性别一起记。
// 学习记录和搜索链接用「主题-行号」定位，所以新词只往每个主题的末尾追加，不要插在中间。
const THEMES=[
 ['quotidien','La vie quotidienne','日常生活',`
le petit-déjeuner|n.m.|早餐|A1
faire les courses|loc.|买日常用品|A1
une ordonnance|n.f.|处方|A2
le loyer|n.m.|房租|A2
prendre rendez-vous|loc.|预约|A2
se lever|v.|起床|A1
se coucher|v.|上床睡觉|A1
se laver|v.|洗澡；洗漱|A1
le déjeuner|n.m.|午餐|A1
le dîner|n.m.|晚餐|A1
le matin|n.m.|早上|A1
le soir|n.m.|晚上|A1
la semaine|n.f.|星期；周|A1
le week-end|n.m.|周末|A1
aujourd’hui|adv.|今天|A1
demain|adv.|明天|A1
hier|adv.|昨天|A1
faire le ménage|loc.|打扫卫生|A2
faire la vaisselle|loc.|洗碗|A2
la lessive|n.f.|洗衣服；洗衣液|A2
la poubelle|n.f.|垃圾桶|A2
le quotidien|n.m.|日常；日报|B1
une habitude|n.f.|习惯|A2
le courrier|n.m.|邮件；信件|A2
une démarche|n.f.|手续；步骤|B1
le voisinage|n.m.|邻里；附近一带|B2
la corvée|n.f.|苦差事；杂活|B2`],
 ['ville','La ville et les transports','城市与出行',`
le métro|n.m.|地铁|A1
un billet|n.m.|车票|A1
la correspondance|n.f.|换乘|A2
un embouteillage|n.m.|堵车|B1
les heures de pointe|loc.|交通高峰时段|B1
la piste cyclable|n.f.|自行车道|B1
le covoiturage|n.m.|拼车|B1
la voirie|n.f.|市政道路及设施|B2
l’étalement urbain|n.m.|城市蔓延|C1
la rue|n.f.|街道|A1
la gare|n.f.|火车站|A1
le bus|n.m.|公交车|A1
le vélo|n.m.|自行车|A1
la voiture|n.f.|汽车|A1
le train|n.m.|火车|A1
la place|n.f.|广场；座位|A1
à gauche|loc.|在左边|A1
à droite|loc.|在右边|A1
tout droit|loc.|直走|A1
le quai|n.m.|站台；河岸|A2
le trottoir|n.m.|人行道|A2
le carrefour|n.m.|十字路口|A2
le feu rouge|n.m.|红灯|A2
la banlieue|n.f.|郊区|A2
un abonnement|n.m.|订阅；月票、年票|A2
un piéton|n.m.|行人|B1
le stationnement|n.m.|停车|B1
un trajet|n.m.|路程|B1
le périphérique|n.m.|环城公路|B2
la mobilité douce|n.f.|低碳出行（步行、骑行）|B2
désenclaver|v.|改善交通闭塞|C1`],
 ['travail','Le travail','工作与职场',`
un collègue|n.m.|同事|A1
un entretien|n.m.|面试|A2
le télétravail|n.m.|远程办公|B1
une reconversion|n.f.|职业转型|B2
la pénibilité|n.f.|工作条件的艰苦程度|C1
le travail|n.m.|工作|A1
le bureau|n.m.|办公室；书桌|A1
une entreprise|n.f.|企业|A2
un métier|n.m.|职业；手艺|A2
le patron|n.m.|老板|A2
une réunion|n.f.|会议|A2
le salaire|n.m.|工资|A2
un stage|n.m.|实习|A2
embaucher|v.|雇用|B1
une embauche|n.f.|招聘；录用|B1
un CDI|n.m.|长期劳动合同|B1
un CDD|n.m.|固定期限劳动合同|B1
postuler|v.|申请（职位）|B1
démissionner|v.|辞职|B1
licencier|v.|解雇|B1
le chômage|n.m.|失业|B1
une compétence|n.f.|能力；技能|B1
les congés payés|loc.|带薪休假|B1
un cadre|n.m.|管理人员|B2
le savoir-faire|n.m.|专业技能；手艺|B2
la rémunération|n.f.|报酬|B2
une grève|n.f.|罢工|B1
un syndicat|n.m.|工会|B2
l’épuisement professionnel|n.m.|职业倦怠|B2
la précarité|n.f.|（就业、生活）不稳定|C1
la conjoncture|n.f.|形势；行情|C1`],
 ['education','L’éducation','教育',`
un cours|n.m.|一节课|A1
un diplôme|n.m.|文凭|A2
une bourse|n.f.|奖学金|B1
le décrochage scolaire|n.m.|辍学|B2
une école|n.f.|学校|A1
un élève|n.m.|学生（中小学）|A1
un étudiant|n.m.|大学生|A1
un professeur|n.m.|老师|A1
un livre|n.m.|书|A1
un cahier|n.m.|练习本|A1
un stylo|n.m.|笔|A1
apprendre|v.|学习；学会|A1
les devoirs|n.m.pl.|作业|A2
un examen|n.m.|考试|A2
une note|n.f.|分数；笔记|A2
réussir|v.|成功；通过（考试）|A2
échouer|v.|失败；没通过|B1
réviser|v.|复习|A2
une matière|n.f.|科目|A2
la rentrée|n.f.|开学|A2
s’inscrire|v.|注册；报名|A2
une formation|n.f.|培训；专业课程|B1
un enseignant|n.m.|教师|B1
un établissement scolaire|n.m.|教学机构；学校|B2
la pédagogie|n.f.|教学法|B2
un apprentissage|n.m.|学习；学徒制|B1
acquérir|v.|获得；掌握|B2
l’illettrisme|n.m.|（受过教育者的）读写障碍、功能性文盲|C1
l’ascenseur social|n.m.|社会阶层上升通道|C1`],
 ['environnement','L’environnement','环境',`
trier les déchets|loc.|垃圾分类|A2
les énergies renouvelables|loc.|可再生能源|B1
l’empreinte carbone|n.f.|碳足迹|B2
la sobriété énergétique|n.f.|节制能源使用|C1
la nature|n.f.|大自然|A1
un arbre|n.m.|树|A1
la mer|n.f.|海|A1
une fleur|n.f.|花|A1
un animal|n.m.|动物|A1
la forêt|n.f.|森林|A2
la planète|n.f.|星球；地球|A2
la pollution|n.f.|污染|A2
recycler|v.|回收利用|A2
protéger|v.|保护|A2
le réchauffement climatique|n.m.|气候变暖|B1
gaspiller|v.|浪费|B1
le gaspillage alimentaire|n.m.|食物浪费|B1
une espèce menacée|n.f.|濒危物种|B1
la sécheresse|n.f.|干旱|B1
une inondation|n.f.|洪水|B1
durable|adj.|可持续的；持久的|B1
la biodiversité|n.f.|生物多样性|B2
les gaz à effet de serre|loc.|温室气体|B2
une éolienne|n.f.|风力发电机|B2
nuisible|adj.|有害的|B2
l’écoblanchiment|n.m.|漂绿（虚假环保宣传）|C1
l’artificialisation des sols|n.f.|土地硬化、人工化|C1
la raréfaction|n.f.|日益稀缺|C1`],
 ['famille','La famille et les gens','家庭与人物',`
la mère|n.f.|母亲|A1
le père|n.m.|父亲|A1
le frère|n.m.|兄弟|A1
la sœur|n.f.|姐妹|A1
un enfant|n.m.|孩子|A1
le fils|n.m.|儿子|A1
la fille|n.f.|女儿；女孩|A1
le mari|n.m.|丈夫|A1
la femme|n.f.|女人；妻子|A1
un homme|n.m.|男人；人|A1
un ami|n.m.|朋友|A1
les grands-parents|n.m.pl.|祖父母；外祖父母|A1
une tante|n.f.|姑妈；姨妈；婶婶|A2
un oncle|n.m.|叔叔；舅舅|A2
un neveu|n.m.|侄子；外甥|A2
une nièce|n.f.|侄女；外甥女|A2
célibataire|adj.|单身的|A2
le mariage|n.m.|婚姻；婚礼|A2
un anniversaire|n.m.|生日；周年纪念|A1
la naissance|n.f.|出生|A2
élever|v.|抚养；饲养|B1
un adolescent|n.m.|青少年|B1
une famille recomposée|n.f.|重组家庭|B2
une garde alternée|n.f.|（离异父母）轮流抚养|C1
le conjoint|n.m.|配偶|B2
les proches|n.m.pl.|亲友|B1
se disputer|v.|争吵|A2
la parentalité|n.f.|为人父母；亲职|C1`],
 ['nourriture','À table','饮食',`
le pain|n.m.|面包|A1
l’eau|n.f.|水|A1
le lait|n.m.|牛奶|A1
le fromage|n.m.|奶酪|A1
la viande|n.f.|肉|A1
le poisson|n.m.|鱼|A1
un œuf|n.m.|鸡蛋|A1
un fruit|n.m.|水果|A1
les légumes|n.m.pl.|蔬菜|A1
une pomme|n.f.|苹果|A1
le riz|n.m.|米；米饭|A1
le sucre|n.m.|糖|A1
le sel|n.m.|盐|A1
manger|v.|吃|A1
boire|v.|喝|A1
avoir faim|loc.|饿|A1
avoir soif|loc.|渴|A1
l’addition|n.f.|账单；加法|A2
une recette|n.f.|菜谱；收入|A2
un plat|n.m.|一道菜；盘子|A2
une entrée|n.f.|前菜；入口|A2
une fourchette|n.f.|叉子|A2
un couteau|n.m.|刀|A2
une cuillère|n.f.|勺子|A2
goûter|v.|品尝|A2
épicé|adj.|辛辣的|A2
cuire|v.|煮；烤；烧熟|B1
éplucher|v.|削皮；剥皮|B1
une spécialité|n.f.|特色菜；专长|B1
un aliment|n.m.|食物；食品|B1
équilibré|adj.|均衡的|B1
savourer|v.|细细品味|B2
la restauration collective|n.f.|集体餐饮|C1`],
 ['maison','La maison','居住',`
la maison|n.f.|房子；家|A1
un appartement|n.m.|公寓|A1
la chambre|n.f.|卧室|A1
la cuisine|n.f.|厨房；烹饪|A1
la salle de bains|n.f.|浴室|A1
le salon|n.m.|客厅|A1
la porte|n.f.|门|A1
la fenêtre|n.f.|窗户|A1
le lit|n.m.|床|A1
une table|n.f.|桌子|A1
une chaise|n.f.|椅子|A1
la clé|n.f.|钥匙|A1
un escalier|n.m.|楼梯|A2
un étage|n.m.|楼层|A2
un ascenseur|n.m.|电梯|A2
un meuble|n.m.|家具|A2
déménager|v.|搬家|A2
louer|v.|租；出租|A2
un locataire|n.m.|房客|B1
un propriétaire|n.m.|房东；业主|B1
le chauffage|n.m.|暖气|A2
une fuite d’eau|n.f.|漏水|B1
une caution|n.f.|押金；担保|B1
les charges|n.f.pl.|杂费（物业、水电等）|B1
un bail|n.m.|租约|B2
un état des lieux|n.m.|房屋状况登记（入住、退房检查）|B2
un logement social|n.m.|社会福利住房|B2
aménager|v.|布置；整治|B2
la vétusté|n.f.|陈旧；老化|C1
la mixité sociale|n.f.|社会阶层混居|C1`],
 ['sante','Le corps et la santé','身体与健康',`
la tête|n.f.|头|A1
la main|n.f.|手|A1
le pied|n.m.|脚|A1
le bras|n.m.|手臂|A1
la jambe|n.f.|腿|A1
le ventre|n.m.|肚子|A1
le dos|n.m.|背|A1
les yeux|n.m.pl.|眼睛|A1
la bouche|n.f.|嘴|A1
une oreille|n.f.|耳朵|A1
le nez|n.m.|鼻子|A1
une dent|n.f.|牙齿|A1
malade|adj.|生病的|A1
un médecin|n.m.|医生|A1
avoir mal|loc.|疼|A1
un médicament|n.m.|药|A2
la fièvre|n.f.|发烧|A2
un rhume|n.m.|感冒|A2
tousser|v.|咳嗽|A2
la pharmacie|n.f.|药店|A2
la santé|n.f.|健康|A2
guérir|v.|痊愈；治好|B1
une blessure|n.f.|伤；伤口|B1
les urgences|n.f.pl.|急诊|B1
un traitement|n.m.|治疗；待遇|B1
un vaccin|n.m.|疫苗|B1
la carte Vitale|n.f.|法国医保卡|B1
une mutuelle|n.f.|补充医疗保险|B2
le remboursement|n.m.|报销；退款|B2
la prévention|n.f.|预防|B2
un désert médical|n.m.|医疗资源匮乏地区|C1
une addiction|n.f.|成瘾|B2
la sédentarité|n.f.|久坐不动|C1`],
 ['temps','Le temps et la météo','时间与天气',`
le soleil|n.m.|太阳|A1
la pluie|n.f.|雨|A1
la neige|n.f.|雪|A1
le vent|n.m.|风|A1
il fait chaud|loc.|天气热|A1
il fait froid|loc.|天气冷|A1
le printemps|n.m.|春天|A1
l’été|n.m.|夏天|A1
l’automne|n.m.|秋天|A1
l’hiver|n.m.|冬天|A1
une heure|n.f.|小时；点钟|A1
le mois|n.m.|月份|A1
une année|n.f.|年|A1
maintenant|adv.|现在|A1
toujours|adv.|总是；仍然|A1
souvent|adv.|经常|A1
jamais|adv.|从不|A1
un nuage|n.m.|云|A2
un orage|n.m.|雷雨|A2
le brouillard|n.m.|雾|A2
la météo|n.f.|天气预报|A2
en retard|loc.|迟到|A2
en avance|loc.|提前|A2
bientôt|adv.|不久；很快|A2
désormais|adv.|从今以后；如今|B1
un siècle|n.m.|世纪|B1
une canicule|n.f.|酷热；热浪|B1
le verglas|n.m.|（路面）薄冰|B2
une averse|n.f.|阵雨|B1
une échéance|n.f.|到期；期限|B2
éphémère|adj.|短暂的；转瞬即逝的|B2
les intempéries|n.f.pl.|恶劣天气|C1
la pérennité|n.f.|长久；持久性|C1`],
 ['achats','Les achats et les vêtements','购物与服装',`
un magasin|n.m.|商店|A1
acheter|v.|买|A1
un prix|n.m.|价格；奖|A1
cher|adj.|贵的；亲爱的|A1
l’argent|n.m.|钱；银|A1
un pantalon|n.m.|裤子|A1
une robe|n.f.|连衣裙|A1
une chemise|n.f.|衬衫|A1
un manteau|n.m.|大衣|A1
les chaussures|n.f.pl.|鞋子|A1
un sac|n.m.|包；袋子|A1
une jupe|n.f.|半身裙|A1
la taille|n.f.|尺码；身材|A2
la pointure|n.f.|鞋码|A2
essayer|v.|试；试穿|A2
les soldes|n.m.pl.|打折季|A2
la caisse|n.f.|收银台|A2
la monnaie|n.f.|零钱；货币|A2
une écharpe|n.f.|围巾|A2
gratuit|adj.|免费的|A2
une réduction|n.f.|折扣；减少|A2
rembourser|v.|退款；偿还|B1
un échange|n.m.|交换；换货|B1
une livraison|n.f.|送货|B1
d’occasion|loc.|二手的|B1
une friperie|n.f.|二手服装店|B2
dépenser|v.|花费|B1
un consommateur|n.m.|消费者|B1
une contrefaçon|n.f.|假货；仿冒|B2
le pouvoir d’achat|n.m.|购买力|B2
la surconsommation|n.f.|过度消费|C1`],
 ['voyage','Les voyages','旅行',`
un voyage|n.m.|旅行|A1
un avion|n.m.|飞机|A1
un hôtel|n.m.|酒店|A1
une valise|n.f.|行李箱|A1
un passeport|n.m.|护照|A1
les vacances|n.f.pl.|假期|A1
la plage|n.f.|海滩|A1
la montagne|n.f.|山|A1
un pays|n.m.|国家|A1
partir|v.|出发；离开|A1
arriver|v.|到达|A1
une carte|n.f.|地图；卡片|A1
réserver|v.|预订|A2
un aéroport|n.m.|机场|A2
un vol|n.m.|航班；偷窃|A2
la douane|n.f.|海关|A2
un séjour|n.m.|逗留；客厅|A2
visiter|v.|参观|A2
les bagages|n.m.pl.|行李|A2
à l’étranger|loc.|在国外|A2
un aller-retour|n.m.|往返票|A2
une auberge de jeunesse|n.f.|青年旅舍|B1
le dépaysement|n.m.|换环境的新鲜感；身处异乡之感|B2
le décalage horaire|n.m.|时差|B1
un itinéraire|n.m.|路线|B1
faire escale|loc.|中途停靠、转机|B1
le patrimoine|n.m.|遗产；文化遗产|B2
hors des sentiers battus|loc.|避开热门路线；另辟蹊径|C1
le surtourisme|n.m.|过度旅游|C1`],
 ['loisirs','Les loisirs et la culture','休闲与文化',`
la musique|n.f.|音乐|A1
un film|n.m.|电影|A1
le cinéma|n.m.|电影院；电影|A1
le sport|n.m.|运动|A1
jouer|v.|玩；演奏|A1
danser|v.|跳舞|A1
chanter|v.|唱歌|A1
lire|v.|阅读|A1
nager|v.|游泳|A1
une chanson|n.f.|歌曲|A1
un musée|n.m.|博物馆|A1
une photo|n.f.|照片|A1
une exposition|n.f.|展览|A2
un tableau|n.m.|画；黑板；表格|A2
un spectacle|n.m.|演出|A2
une pièce de théâtre|n.f.|戏剧|A2
un roman|n.m.|小说|A2
se détendre|v.|放松|A2
une randonnée|n.f.|远足|A2
un écrivain|n.m.|作家|B1
une œuvre|n.f.|作品|B1
un chef-d’œuvre|n.m.|杰作|B1
le vernissage|n.m.|展览开幕式|B2
bénévole|adj.|志愿的|B1
divertissant|adj.|有趣的；消遣的|B2
une intrigue|n.f.|情节；阴谋|B2
le mécénat|n.m.|（对文化艺术的）赞助|C1
une mise en scène|n.f.|导演；舞台调度|B2
un engouement|n.m.|热衷；狂热|C1`],
 ['sentiments','Les sentiments et le caractère','情感与性格',`
content|adj.|高兴的|A1
triste|adj.|难过的|A1
fatigué|adj.|累的|A1
gentil|adj.|和蔼的；友善的|A1
heureux|adj.|幸福的|A1
aimer|v.|喜欢；爱|A1
avoir peur|loc.|害怕|A1
timide|adj.|害羞的|A2
drôle|adj.|好笑的；奇怪的|A2
en colère|loc.|生气|A2
inquiet|adj.|担心的|A2
fier|adj.|自豪的|A2
paresseux|adj.|懒惰的|A2
sympathique|adj.|讨人喜欢的|A1
la confiance|n.f.|信任；信心|B1
déçu|adj.|失望的|B1
jaloux|adj.|嫉妒的|B1
têtu|adj.|固执的|B1
s’ennuyer|v.|感到无聊|B1
avoir honte|loc.|感到羞愧|B1
soulagé|adj.|松了一口气的|B1
exigeant|adj.|要求高的|B1
bouleversé|adj.|深受震动的|B2
méfiant|adj.|多疑的；警惕的|B2
la bienveillance|n.f.|善意；宽厚|B2
épanoui|adj.|（身心）舒展的；充实快乐的|B2
l’amertume|n.f.|苦涩；怨恨|C1
désabusé|adj.|幻想破灭的|C1
la lassitude|n.f.|厌倦；疲惫|C1
désinvolte|adj.|漫不经心的；随便的|C1`],
 ['medias','Les médias et le numérique','媒体与科技',`
un téléphone|n.m.|电话；手机|A1
un ordinateur|n.m.|电脑|A1
une télévision|n.f.|电视|A1
un journal|n.m.|报纸；日记|A1
regarder|v.|看|A1
écouter|v.|听|A1
un écran|n.m.|屏幕|A2
un logiciel|n.m.|软件|A2
télécharger|v.|下载|A2
un mot de passe|n.m.|密码|A2
les réseaux sociaux|n.m.pl.|社交网络|A2
les actualités|n.f.pl.|新闻；时事|A2
un courriel|n.m.|电子邮件|A2
en ligne|loc.|在线|A2
un clavier|n.m.|键盘|B1
une émission|n.f.|节目；排放|B1
les données|n.f.pl.|数据|B1
un article|n.m.|文章；商品|A2
un abonné|n.m.|订阅者；用户|B1
partager|v.|分享|A2
une rumeur|n.f.|谣言|B1
l’intelligence artificielle|n.f.|人工智能|B1
un titre|n.m.|标题|A2
la désinformation|n.f.|虚假信息|B2
numérique|adj.|数字的；数码的|B1
le harcèlement en ligne|n.m.|网络骚扰、霸凌|B2
la vie privée|n.f.|私生活；隐私|B1
la fracture numérique|n.f.|数字鸿沟|C1
relayer|v.|转发；接替|B2
un algorithme|n.m.|算法|B2`],
 ['societe','La société et la citoyenneté','社会与公民',`
la loi|n.f.|法律|A2
le droit|n.m.|权利；法学|B1
voter|v.|投票|A2
une élection|n.f.|选举|B1
un citoyen|n.m.|公民|B1
la police|n.f.|警察|A1
la mairie|n.f.|市政府|A2
la paix|n.f.|和平|A2
la guerre|n.f.|战争|A2
une association|n.f.|协会；社团|B1
un titre de séjour|n.m.|居留证|B1
l’égalité|n.f.|平等|B1
la liberté|n.f.|自由|A2
un impôt|n.m.|税|B1
une manifestation|n.f.|游行示威；活动|B1
lutter|v.|斗争；抗争|B1
un immigré|n.m.|移民（移入者）|B1
la solidarité|n.f.|团结互助|B2
une réforme|n.f.|改革|B2
la laïcité|n.f.|政教分离|B2
un enjeu|n.m.|利害关系；关键问题|B2
un fléau|n.m.|祸害；灾祸|C1
un sans-abri|n.m.|无家可归者|B2
revendiquer|v.|要求；主张|B2
l’exclusion|n.f.|排斥；社会排斥|B2
un scrutin|n.m.|投票；选举|C1
promulguer|v.|颁布（法律）|C1
le clivage|n.m.|分裂；分化|C1
bafouer|v.|践踏；嘲弄|C1
une dérive|n.f.|偏离；失控|C1`],
 ['economie','L’économie et l’argent','经济与金钱',`
une banque|n.f.|银行|A1
payer|v.|付钱|A1
vendre|v.|卖|A1
un compte|n.m.|账户|A2
un euro|n.m.|欧元|A1
économiser|v.|节省；存钱|A2
une facture|n.f.|账单；发票|A2
la carte bancaire|n.f.|银行卡|A2
un prêt|n.m.|贷款|B1
une dette|n.f.|债务|B1
un virement|n.m.|转账|B1
une hausse|n.f.|上涨|B1
une baisse|n.f.|下降|B1
un marché|n.m.|市场；集市|A2
un budget|n.m.|预算|B1
une assurance|n.f.|保险|B1
l’inflation|n.f.|通货膨胀|B2
la croissance|n.f.|增长|B2
un investissement|n.m.|投资|B2
une subvention|n.f.|补贴|B2
rentable|adj.|盈利的；划算的|B2
la concurrence|n.f.|竞争|B2
la faillite|n.f.|破产|B2
le commerce équitable|n.m.|公平贸易|B2
la délocalisation|n.f.|（企业）外迁|C1
une pénurie|n.f.|短缺|C1
l’austérité|n.f.|紧缩|C1
un levier|n.m.|杠杆；手段|C1
pallier|v.|弥补；缓解|C1
fluctuer|v.|波动|C1`],
 ['verbes','Les verbes de tous les jours','常用动词',`
être|v.|是；在|A1
avoir|v.|有|A1
aller|v.|去|A1
faire|v.|做|A1
venir|v.|来|A1
vouloir|v.|想要|A1
pouvoir|v.|能；可以|A1
devoir|v.|应该；必须；欠|A1
savoir|v.|知道；会|A1
prendre|v.|拿；乘坐；吃喝|A1
mettre|v.|放；穿戴|A1
parler|v.|说话|A1
dire|v.|说；告诉|A1
voir|v.|看见|A1
donner|v.|给|A1
attendre|v.|等待|A1
comprendre|v.|理解|A1
ouvrir|v.|打开|A1
fermer|v.|关闭|A1
chercher|v.|寻找|A1
trouver|v.|找到；觉得|A1
oublier|v.|忘记|A2
se souvenir|v.|记得|A2
choisir|v.|选择|A2
perdre|v.|丢失；输|A2
rencontrer|v.|遇见|A2
croire|v.|相信；认为|A2
essuyer|v.|擦拭|B1
s’habituer|v.|习惯于|B1
améliorer|v.|改善|B1
empêcher|v.|阻止|B1
permettre|v.|允许；使可能|B1
convaincre|v.|说服|B1
se plaindre|v.|抱怨|B1
renoncer|v.|放弃|B2
entraîner|v.|导致；训练|B2
soutenir|v.|支持|B2
souligner|v.|强调|B2
nuire|v.|损害|B2
s’avérer|v.|证明是；结果是|C1
étayer|v.|（用论据）支撑|C1
entraver|v.|妨碍|C1
préconiser|v.|主张；提倡|C1
engendrer|v.|产生；引起|C1
s’atteler|v.|着手；埋头于|C1`],
 ['connecteurs','Les mots pour argumenter','连接词与论证',`
et|conj.|和；而且|A1
mais|conj.|但是|A1
parce que|conj.|因为|A1
avec|prép.|和……一起；用|A1
sans|prép.|没有|A1
aussi|adv.|也|A1
peut-être|adv.|也许|A2
donc|conj.|所以|A2
d’abord|adv.|首先|A2
ensuite|adv.|然后|A2
enfin|adv.|最后；终于|A2
pendant|prép.|在……期间|A2
par exemple|loc.|例如|A2
cependant|adv.|然而|B1
pourtant|adv.|然而；可是|B1
grâce à|loc.|多亏|B1
à cause de|loc.|由于（不好的原因）|B1
malgré|prép.|尽管|B1
en effet|loc.|的确；因为|B1
d’ailleurs|adv.|此外；况且|B1
afin de|loc.|为了|B1
en revanche|loc.|相反；反之|B2
par conséquent|loc.|因此|B2
néanmoins|adv.|然而；不过|B2
bien que|conj.|虽然（接虚拟式）|B2
en outre|loc.|此外|B2
quant à|loc.|至于|B2
à condition que|loc.|只要；条件是（接虚拟式）|B2
certes|adv.|诚然|B2
toutefois|adv.|不过；然而|B2
quoique|conj.|尽管（接虚拟式）|C1
dès lors|loc.|从那时起；因此|C1
en l’occurrence|loc.|在这种情况下；具体来说|C1
a fortiori|loc.|更不用说；更有理由|C1
à l’instar de|loc.|像……一样；仿效|C1
nonobstant|prép.|尽管；不顾|C1`],
];

export const THEME_BOOKS=THEMES.map(([id,fr,zh,lines])=>({
 id,fr,zh,items:lines.trim().split('\n').map((line,index)=>{const [fr,pos,zh,level]=line.split('|');return {id:id+'-'+index,fr,pos,zh,level};}),
}));
