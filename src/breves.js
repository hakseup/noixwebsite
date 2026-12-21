// 短讯：编辑部根据来源用自己的话写的短新闻，新的放最上面。站内阅读，来源在文末标注。
// 每条：date 发布日，body 为 [法语, 中文] 2–4 段，vocab 3–5 个词，sources 至少一条带链接。
export const BREVES_LIST=[
 {id:'breve-2026-12-21-trains-noel',kind:'breve',date:'2026-12-21',level:'A2-B1',topic:'交通',
  title:'Trains de Noël : vérifiez avant de partir',zh:'圣诞火车：出门前先查一下',
  body:[
   ['Pas de grève nationale des TGV annoncée pour les 24 et 25 décembre. En revanche, autour de Paris, la semaine s’annonce compliquée.','目前没有 12 月 24 日、25 日全国高铁罢工的消息。但在巴黎周边，这一周会比较麻烦。'],
   ['Sur la ligne L, un mouvement social commencé le 13 décembre continue : un train sur deux environ était prévu lundi 21. Du 21 au 24 décembre, après 22 h 45, le RER B ne circule plus entre Châtelet–Les Halles et l’aéroport Charles-de-Gaulle ; des bus partent de la gare du Nord.','L 线从 12 月 13 日开始的罢工仍在继续，21 日周一预计约一半车次。12 月 21 日至 24 日，晚上 10:45 以后，RER B 在 Châtelet–Les Halles 和戴高乐机场之间停运，替代巴士从巴黎北站出发。'],
   ['Le bon réflexe : regarder les horaires la veille, après 17 heures. C’est à ce moment-là qu’ils sont mis à jour.','好习惯：前一天下午五点以后查时刻表，更新一般在那时发布。'],
  ],
  vocab:[['un mouvement social','（委婉说法）罢工'],['un train sur deux','每两班开一班'],['circuler','（车辆）运行'],['la veille','前一天'],['un réflexe','反应、习惯']],
  sources:[{name:'InfosTourisme',url:'https://infostourisme.com/a-la-une/greve-sncf-noel-2026-21-decembre-3-janvier-2027/2026/'},{name:'Économie Matin',url:'https://www.economiematin.fr/ratp-sncf-perturbations-ile-de-france-noel-21-27-decembre-2026'}]},
 {id:'breve-2026-12-21-timbre-gaz',kind:'breve',date:'2026-12-21',level:'B1',topic:'生活',
  title:'Timbre, gaz, retraites : ce qui change le 1er janvier',zh:'邮票、燃气、养老金：1 月 1 日起的变化',
  body:[
   ['Envoyer une lettre verte coûtera 1,67 euro, contre 1,52 aujourd’hui. Bonne nouvelle : les timbres déjà achetés restent valables.','寄一封绿色平信将从 1.52 欧涨到 1.67 欧。好消息是：已经买好的邮票继续有效。'],
   ['Le prix de référence du gaz augmente de 3,9 %. Les contrats à prix fixe ne sont pas directement concernés. Les pensions de base, elles, progressent de 1,8 %.','燃气参考价上涨 3.9%，固定价格合同不直接受影响。基本养老金则上调 1.8%。'],
   ['Le Smic ne bouge pas en janvier : il a déjà augmenté le 1er décembre, à 12,51 euros brut de l’heure.','最低工资一月不变：12 月 1 日已经涨过，税前每小时 12.51 欧。'],
  ],
  vocab:[['un timbre','邮票'],['une pension','养老金'],['brut / net','税前 / 税后'],['à prix fixe','固定价格的']],
  sources:[{name:'12actu',url:'https://www.12actu.com/2026/12/21/timbre-malus-gaz-loyers-impayes-ce-qui-change-pour-les-menages-au-1er-janvier-2027'}]},
 {id:'breve-2026-12-20-grippe',kind:'breve',date:'2026-12-20',level:'B1',topic:'健康',
  title:'La grippe s’invite à Noël',zh:'流感也来过圣诞',
  body:[
   ['Toutes les régions de France métropolitaine sont en épidémie de grippe, sauf la Corse, selon Santé publique France. Les autorités attendent encore plus de malades dans les deux à trois prochaines semaines.','法国公共卫生局表示，除科西嘉外，法国本土所有大区都已进入流感流行期。预计未来两到三周，病人还会更多。'],
   ['Dans l’Aveyron, le masque est redevenu obligatoire dans six établissements de santé depuis le 17 décembre.','在阿韦龙省，从 12 月 17 日起，六家医疗机构重新要求佩戴口罩。'],
   ['Avant le repas de famille, trois gestes simples : se laver les mains, aérer la pièce et mettre un masque si l’on tousse, surtout près des personnes fragiles.','家庭聚餐之前，三个简单动作：洗手、通风，咳嗽时戴口罩，尤其是在体弱的人身边。'],
  ],
  vocab:[['la grippe','流感'],['une épidémie','流行病'],['obligatoire','强制的、必须的'],['aérer','通风'],['tousser','咳嗽']],
  sources:[{name:'12actu / Santé publique France',url:'https://www.12actu.com/2026/12/20/grippe-le-masque-redevient-obligatoire-a-lhopital-de-rodez-et-dans-cinq-autres-etablissements-aveyronnais'}]},
 {id:'breve-2026-12-19-ski',kind:'breve',date:'2026-12-19',level:'A2-B1',topic:'出游',
  title:'Ski : les stations ouvrent, la neige hésite',zh:'滑雪场开门了，雪还在犹豫',
  body:[
   ['Megève, Morillon ou encore Pralognan-la-Vanoise : plusieurs stations des Alpes ont fixé leur ouverture au samedi 19 décembre, premier jour des vacances de Noël.','梅杰夫、莫里永、普拉洛尼昂……好几家阿尔卑斯滑雪场都把开放日定在 12 月 19 日周六，圣诞假期的第一天。'],
   ['Côté prix, une journée coûte 65 euros au guichet à Megève, mais 32 euros en ligne si l’on réserve au moins trois jours avant. À Pralognan, le forfait est à 44 euros.','价格方面，梅杰夫窗口买一日票 65 欧，提前至少三天网上订只要 32 欧。普拉洛尼昂的一日票是 44 欧。'],
   ['Attention toutefois : l’ouverture dépend de la neige. Dans les Pyrénées, certaines stations ont déjà dû attendre.','不过要注意：能不能开要看雪。比利牛斯山有些滑雪场已经推迟过。'],
  ],
  vocab:[['une station de ski','滑雪场'],['un forfait','（滑雪）通票；套餐'],['au guichet','在售票窗口'],['réserver','预订'],['dépendre de','取决于']],
  sources:[{name:'Bulletin des communes',url:'https://bulletindescommunes.net/stations-de-ski-19-decembre-2026/'}]},
 {id:'breve-2026-12-18-william-sheller',kind:'breve',date:'2026-12-18',level:'B1',topic:'音乐',
  title:'William Sheller, l’homme heureux, est mort',zh:'《一个幸福的人》的歌手威廉·谢勒去世',
  body:[
   ['Le chanteur et pianiste William Sheller est mort jeudi 17 décembre, à 80 ans. Sa fille a annoncé la nouvelle le lendemain.','歌手、钢琴家威廉·谢勒 12 月 17 日周四去世，享年 80 岁。他的女儿在第二天公布了消息。'],
   ['Il mélangeait la chanson, le rock et la musique classique. Son titre le plus connu, « Un homme heureux », a été élu chanson de l’année aux Victoires de la musique en 1992.','他把香颂、摇滚和古典音乐融在一起。最有名的作品《一个幸福的人》1992 年在“音乐胜利奖”上获评年度歌曲。'],
   ['Emmanuel Macron a salué un « monument de la chanson française ». À écouter aussi : notre petit audio sur l’histoire de son piano.','马克龙称他是“法国香颂的一座丰碑”。你也可以听听我们关于他那架钢琴的小音频。'],
  ],
  vocab:[['le lendemain','第二天'],['mélanger','混合'],['un titre','（一首）歌、标题'],['saluer','致敬；打招呼']],
  sources:[{name:'12actu / AFP',url:'https://www.12actu.com/2026/12/18/mort-de-william-sheller-la-voix-d-un-homme-heureux-a-lage-de-80-ans'}]},
];
