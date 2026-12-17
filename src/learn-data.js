export const LEVELS=['A1','A2','B1','B2','C1','C2'];

export const LEVEL_GUIDE=[
 ['入门','能使用简单的问候和日常表达。'],
 ['基础','能应对购物、问路等常见场景。'],
 ['进阶','能讲述经历、表达看法和计划。'],
 ['中高级','能理解报道并清晰地阐述观点。'],
 ['高级','能理解长文并灵活使用正式表达。'],
 ['精通','能理解细微语义并准确表达。'],
];

const chapters=(groups)=>groups.map(([id,fr,zh,items])=>({
 id,fr,zh,items:items.map(([key,fr,zh,level,detail,example])=>({id:key,fr,zh,level,detail,example})),
}));
const scenes=(groups)=>groups.map(([id,fr,zh,items])=>({
 id,fr,zh,items:items.map(([fr,pos,zh,level],index)=>({id:id+'-'+index,fr,pos,zh,level})),
}));

export const TRACKS=[
 {id:'grammaire',fr:'Grammaire',zh:'语法',tone:'green',icon:'book',title:'La grammaire.',description:'从冠词到虚拟式，按语法体系学习。',unit:'个知识点',groups:chapters([
  ['noms','Noms et articles','名词与冠词',[
   ['articles','Les articles définis et indéfinis','定冠词与不定冠词','A1','首次提到一个事物常用 un、une 或 des。对话双方都知道所指时，用 le、la 或 les。','J’ai acheté un livre. Le livre est sur la table.'],
   ['partitif','Les articles partitifs','部分冠词','A2','使用 du、de la、de l’ 表示未具体计量的事物。数量短语后通常用 de。','Elle boit du café. Elle boit beaucoup de café.'],
  ]],
  ['pronoms','Pronoms','代词',[
   ['cod','Les pronoms compléments directs','直接宾语代词','A2','用 le、la、les 等代替直接宾语，一般放在所修饰的动词前。','Tu connais Marie ? Oui, je la connais.'],
   ['y-en','Les pronoms y et en','代词 y 和 en','B1','y 常代替地点或 à 引出的事物。en 常代替 de 引出的内容或与数量有关的名词。','Tu vas à Lyon ? Oui, j’y vais. Tu veux des pommes ? Oui, j’en veux deux.'],
   ['dont','Le pronom relatif dont','关系代词 dont','B1','dont 替代从句中由 de 引出的成分。留意和名词、形容词或动词搭配的 de。','Voici le livre dont je t’ai parlé.'],
  ]],
  ['temps','Les temps de l’indicatif','直陈式时态',[
   ['present','Le présent','现在时','A1','现在时可表达此刻发生的动作、习惯和普遍事实。','Tous les matins, je prends le métro.'],
   ['passe-compose','Le passé composé','复合过去时','A2','用 avoir 或 être 的现在时加过去分词构成，常用来叙述已完成的过去事件。','Nous sommes arrivés à huit heures.'],
   ['imparfait','L’imparfait','未完成过去时','A2','描写过去的背景、持续状态或习惯。','Quand j’étais petit, je lisais tous les soirs.'],
   ['contraste','Imparfait ou passé composé ?','两种常用过去时的区别','B1','常用未完成过去时设置背景，用复合过去时叙述打破背景或推动情节的事件。','Je dormais quand le téléphone a sonné.'],
   ['plus-que-parfait','Le plus-que-parfait','愈过去时','B1','用助动词的未完成过去时加过去分词，表示先于另一个过去事件的动作。','Quand je suis arrivé, le train était déjà parti.'],
   ['futur','Le futur simple et le futur proche','简单将来时与最近将来时','A2','aller 的现在时加动词原形常表示近期计划，简单将来时常用于预测或叙述未来安排。','On va partir dans dix minutes. Demain, il fera beau.'],
   ['futur-anterieur','Le futur antérieur','先将来时','B2','用助动词的简单将来时加过去分词，表示在未来参照时点之前已完成的动作。','Dès que tu auras fini, nous sortirons.'],
   ['passe-simple','Le passé simple','简单过去时（阅读）','C1','在文学和历史叙述中，简单过去时常用来推进过去的事件。','Il ouvrit la porte et entra sans bruit.'],
  ]],
  ['modes','Les modes','语式',[
   ['conditionnel','Le conditionnel présent','条件式现在时','B1','用将来时词干加未完成过去时词尾，可用于假设的结果或礼貌请求。','Si j’avais le temps, je voyagerais davantage.'],
   ['conditionnel-passe','Le conditionnel passé','条件式过去时','B2','用助动词的条件式现在时加过去分词，可表达未实现的过去假设。','Si tu m’avais appelé, je serais venu.'],
   ['subjonctif','Le subjonctif présent','虚拟式现在时','B1','在表达必要性、愿望或情绪的某些结构后，从句动词用虚拟式。','Il faut que tu sois à l’heure.'],
   ['conjonctions','Le subjonctif après les conjonctions','连词后的虚拟式','B2','bien que、pour que 和 avant que 后通常使用虚拟式。','Bien qu’il pleuve, nous sortons.'],
   ['imperatif','L’impératif','命令式','A2','命令式省略主语，常用于指示、建议或邀请。','Prenez la première rue à gauche.'],
  ]],
  ['adjectifs','Adjectifs et adverbes','形容词与副词',[
   ['accord','L’accord de l’adjectif','形容词配合','A1','形容词通常要与所修饰的名词在性和数上保持一致。','Un sac vert, une jupe verte, des chaussures vertes.'],
   ['comparatif','Le comparatif','比较级','A2','用 plus、aussi 或 moins 加形容词构成比较。bon 的比较级是 meilleur。','Ce trajet est plus rapide que l’autre.'],
  ]],
  ['negation','Négation et interrogation','否定与疑问',[
   ['ne-pas','La négation ne… pas','基本否定','A1','在简单时态里，ne 和 pas 分置变位动词两侧。','Je ne comprends pas.'],
   ['inversion','L’inversion du sujet','疑问句中的主谓倒装','B1','较正式的问句可以把代词主语移到动词后，并用连字符连接。','À quelle heure arrivez-vous ?'],
  ]],
  ['phrase','La phrase complexe','复合句',[
   ['rapporte','Le discours rapporté','间接引语','B1','转述时要根据叙述者调整人称。主句使用过去时，常需调整从句时态。','Elle a dit qu’elle viendrait le lendemain.'],
   ['concession','La concession','让步结构','B2','bien que 引出虚拟式从句，malgré 后接名词或名词短语。','Malgré la pluie, le match a continué.'],
  ]],
  ['connecteurs','Prépositions et connecteurs','介词与连接词',[
   ['lieu','Les prépositions de lieu','地点介词','A1','城市前常用 à，阴性国家前常用 en，阳性国家前常用 au。','J’habite à Paris, en France.'],
   ['argument','Articuler une argumentation','论证中的衔接','C1','选择连接语时先判断逻辑关系。en revanche 引出对照，par conséquent 引出结果。','Les loyers ont augmenté. Par conséquent, certains habitants ont déménagé.'],
  ]],
 ])},
 {id:'vocabulaire',fr:'Vocabulaire',zh:'主题词汇',tone:'blue',icon:'layers',title:'Les mots, par scène.',description:'按生活场景积累词汇，每个词都标注难度。',unit:'个词',groups:scenes([
  ['quotidien','La vie quotidienne','日常生活',[
   ['le petit-déjeuner','n.m.','早餐','A1'],['faire les courses','loc.','买日常用品','A1'],['une ordonnance','n.f.','处方','A2'],['le loyer','n.m.','房租','A2'],['prendre rendez-vous','loc.','预约','A2'],
  ]],
  ['ville','La ville et les transports','城市与出行',[
   ['le métro','n.m.','地铁','A1'],['un billet','n.m.','车票','A1'],['la correspondance','n.f.','换乘','A2'],['un embouteillage','n.m.','堵车','B1'],['les heures de pointe','loc.','交通高峰时段','B1'],['la piste cyclable','n.f.','自行车道','B1'],['le covoiturage','n.m.','拼车','B1'],['la voirie','n.f.','市政道路及设施','B2'],['l’étalement urbain','n.m.','城市蔓延','C1'],
  ]],
  ['travail','Le travail','工作与职场',[
   ['un collègue','n.m.','同事','A1'],['un entretien','n.m.','面试','A2'],['le télétravail','n.m.','远程办公','B1'],['une reconversion','n.f.','职业转型','B2'],['la pénibilité','n.f.','工作条件的艰苦程度','C1'],
  ]],
  ['education','L’éducation','教育',[
   ['un cours','n.m.','一节课','A1'],['un diplôme','n.m.','文凭','A2'],['une bourse','n.f.','奖学金','B1'],['le décrochage scolaire','n.m.','辍学','B2'],
  ]],
  ['environnement','L’environnement','环境',[
   ['trier les déchets','loc.','垃圾分类','A2'],['les énergies renouvelables','loc.','可再生能源','B1'],['l’empreinte carbone','n.f.','碳足迹','B2'],['la sobriété énergétique','n.f.','节制能源使用','C1'],
  ]],
 ])},
 {id:'conjugaison',fr:'Conjugaison',zh:'动词变位',tone:'purple',icon:'repeat',title:'Les verbes en pratique.',description:'按动词类型练习常用变位。',unit:'个练习',groups:chapters([
  ['essentiels','Verbes essentiels','基础动词',[
   ['etre','Être et avoir','être 和 avoir 的现在时','A1','être：je suis, tu es, il est, nous sommes, vous êtes, ils sont。avoir：j’ai, tu as, il a, nous avons, vous avez, ils ont。','Nous sommes prêts et nous avons le temps.'],
   ['aller','Aller','aller 的现在时','A1','je vais, tu vas, il va, nous allons, vous allez, ils vont。','Vous allez à la gare ?'],
  ]],
  ['reguliers','Verbes réguliers','规则动词',[
   ['parler','Parler','第一组动词的现在时','A1','parler 的词干 parl- 后接 -e、-es、-e、-ons、-ez、-ent。','Nous parlons français.'],
   ['finir','Finir','第二组动词的现在时','A2','finir 变作 je finis、tu finis、il finit、nous finissons、vous finissez、ils finissent。','Nous finissons à dix-sept heures.'],
  ]],
  ['irreguliers','Verbes irréguliers','不规则动词',[
   ['prendre','Prendre','prendre 的现在时','A2','je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent。','Ils prennent le train.'],
   ['venir','Venir au futur et au conditionnel','venir 的将来时和条件式','B1','两种语式都使用 viendr- 词干，再分别加简单将来时和条件式的词尾。','Je viendrai demain. Je viendrais si j’étais libre.'],
  ]],
 ])},
 {id:'phonetique',fr:'Phonétique',zh:'语音发音',tone:'red',icon:'mic',title:'Les sons du français.',description:'从音素入手，练习连读与语调。',unit:'个练习',groups:chapters([
  ['voyelles','Les voyelles','元音',[
   ['u-ou','U ou OU ?','区分 /y/ 和 /u/','A1','两个音都要圆唇。发 /y/ 时舌位靠前，发 /u/ 时舌位靠后。','Tu as tout lu ?'],
   ['nasales','Les voyelles nasales','鼻化元音','A2','比较 an、on、in 的发音。元音鼻化时，末尾通常没有独立的 /n/ 音。','un bon vin blanc'],
  ]],
  ['liaisons','Liaisons et rythme','连读与节奏',[
   ['liaison','La liaison obligatoire','必读联诵','A2','限定词与后面的元音开头名词之间常有联诵。例如 les amis 中读出 /z/。','Les amis arrivent.'],
   ['intonation','L’intonation interrogative','疑问语调','B1','原语序的封闭式问句通常用句尾升调标示提问。','Tu viens ce soir ?'],
  ]],
 ])},
];
