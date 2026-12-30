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
import {CADEAUX} from './articles/cadeaux-revendus.js';
import {BHV} from './articles/bhv.js';
import {GALETTE} from './articles/galette.js';
import {BREVES_LIST} from './breves.js';
import {ECOUTES_LIST} from './ecoutes.js';

// 估算阅读时间：只数正文段落；长文里有图表、时间线的，可以在文章里直接写 minutes。
const minutes=body=>Math.max(1,Math.round(body.filter(Array.isArray).reduce((n,[fr])=>n+fr.split(/\s+/).length,0)/130));

// 长文按发布时间从新到旧排；最上面那篇就是新闻页的头条。
const LIST=[
 GALETTE,
 BHV,
 CADEAUX,
 RESEAUX,CLIMAT,ETUDIANTS,LOYERS,SHEIN,NATALITE,LOUVRE,BUCHE,SIGNATURES,NOEL_SEUL,
 VIE_CHERE,
 {
  id:'bonne-annee-jusqu-au-31',kind:'histoire',level:'A2',date:'2026-12-21',
  topic:'礼仪',title:'« Bonne année ! » … jusqu’à la fin janvier',zh:'“新年好！”可以一直说到一月底',
  body:[
   ['Le 1er janvier à minuit, on s’embrasse et on se dit « Bonne année ! ». Mais en France, la fête ne s’arrête pas là : on peut présenter ses vœux pendant tout le mois de janvier.',
    '1 月 1 日零点，大家互相亲吻，说一句“新年好！”。但在法国，拜年不止这一天：整个一月都可以送上新年祝福。'],
   ['Au bureau, à la boulangerie, chez le médecin : la première fois qu’on revoit quelqu’un en janvier, on lui souhaite une bonne année, souvent avec une petite formule en plus : « Meilleurs vœux ! » ou « Et surtout, la santé ! ».',
    '在办公室、在面包店、在医生那里：一月里第一次再见到某个人，就要祝对方新年快乐，常常还会多加一句：“致以最美好的祝愿！”或者“最重要的是身体健康！”'],
   ['Après le 31 janvier, en revanche, c’est un peu tard. Si vous oubliez quelqu’un, vous pouvez toujours dire en riant : « Je suis en retard, mais bonne année quand même ! »',
    '不过过了 1 月 31 日，就有点晚了。要是忘了谁，你也可以笑着说：“我晚了，不过还是新年快乐！”'],
  ],
  vocab:[['présenter ses vœux','送上（新年）祝福'],['meilleurs vœux','最美好的祝愿（贺年用语）'],['quand même','还是、照样']],
 },
 {
  id:'calendrier-des-pompiers',kind:'histoire',level:'B1',date:'2026-12-20',
  topic:'生活',title:'Ding-dong : c’est le calendrier des pompiers',zh:'叮咚：消防员来卖挂历了',
  body:[
   ['En novembre et en décembre, on entend parfois sonner à la porte : ce sont des pompiers en uniforme, avec une pile de calendriers pour l’année suivante. Le facteur et les éboueurs passent aussi, chacun avec son calendrier.',
    '每到十一、十二月，有时会听到门铃响：门外是穿着制服的消防员，手里捧着一摞来年的挂历。邮递员和环卫工人也会上门，各自带着自己的挂历。'],
   ['Il n’y a pas de prix fixe : chacun donne ce qu’il veut, souvent entre cinq et vingt euros. Cette petite somme s’appelle les « étrennes ». C’est une façon de dire merci pour le travail de toute l’année.',
    '挂历没有固定价格：给多少随意，通常在五到二十欧元之间。这笔小钱叫作“étrennes”（年礼）。这是对他们一年辛苦工作的一种感谢。'],
   ['Un conseil : les vrais pompiers portent leur uniforme et une carte. En cas de doute, vous pouvez demander à la voir, ou simplement dire « Non merci, bonne journée ! ».',
    '一个建议：真正的消防员会穿制服、带证件。如果有疑虑，可以请对方出示证件，或者干脆说一句：“不用了，谢谢，祝您愉快！”'],
  ],
  vocab:[['les étrennes','年终小费、年礼'],['un éboueur','环卫工人'],['en cas de doute','如有疑虑']],
 },
 {
  id:'bon-courage',kind:'histoire',level:'A2',date:'2026-12-19',
  topic:'口语',title:'« Bon courage ! » : la formule à tout faire',zh:'“Bon courage！”：一句万能的话',
  body:[
   ['Vous dites à un collègue que vous avez trois réunions cet après-midi. Il vous répond : « Bon courage ! ». Vous partez faire vos courses un samedi : « Bon courage ! ». En France, on l’entend partout.',
    '你跟同事说今天下午要开三个会，他回你一句：“Bon courage！”周六你要去超市采购：“Bon courage！”在法国，这句话到处都能听到。'],
   ['Ce n’est pas toujours très sérieux. « Bon courage » veut dire : « Je sais que ce n’est pas agréable, et je pense à toi. » C’est une petite marque de sympathie, un peu comme « 加油 » en chinois.',
    '这话不一定很郑重。“Bon courage”的意思是：“我知道这事不太好受，我心里想着你。”这是一个小小的善意表示，有点像中文里的“加油”。'],
   ['Pour répondre, c’est simple : « Merci ! » ou, avec un sourire, « Merci, j’en aurai besoin ! ». Et quand la personne a fini sa journée difficile, on peut lui demander : « Alors, ça s’est bien passé ? »',
    '回答很简单：“谢谢！”或者笑着说：“谢谢，我正需要！”等对方熬过了这一天，还可以问一句：“怎么样，还顺利吗？”'],
  ],
  vocab:[['bon courage','加油、辛苦了'],['une marque de sympathie','表示关心的举动'],['ça s’est bien passé ?','（事情）进展顺利吗？']],
 },
 {
  id:'galette-des-rois',kind:'histoire',level:'B1',date:'2026-12-18',
  topic:'节日',title:'En janvier, qui aura la fève ?',zh:'一月里，谁会吃到小瓷人？',
  body:[
   ['Les fêtes de fin d’année à peine finies, les boulangeries remplissent leurs vitrines de galettes des rois. On les mange pour l’Épiphanie, début janvier, mais en réalité pendant presque tout le mois : en famille, entre amis, au bureau.',
    '年底的节日刚过，面包店的橱窗里就摆满了国王饼。人们在一月初的主显节吃它，但其实几乎整个一月都在吃：在家里、和朋友一起、在办公室。'],
   ['Dans la galette, il y a une petite figurine cachée : la fève. Celui ou celle qui la trouve devient le roi ou la reine et porte la couronne en papier vendue avec la galette.',
    '饼里藏着一个小瓷人，叫 fève。谁吃到它，谁就当上国王或王后，戴上和饼一起卖的纸王冠。'],
   ['Pour que ce soit juste, le plus jeune se cache sous la table et dit à qui donner chaque part. Attention en croquant : la fève est dure ! Le plus souvent, la galette est fourrée à la frangipane, une crème aux amandes.',
    '为了公平，最小的孩子会钻到桌子底下，指定每一块分给谁。咬的时候要小心：小瓷人可是硬的！国王饼最常见的是杏仁奶油馅（frangipane）。'],
  ],
  vocab:[['la galette des rois','国王饼'],['la fève','（藏在饼里的）小瓷人'],['la frangipane','杏仁奶油馅']],
 },
 ...BREVES_LIST,
 ...ECOUTES_LIST,
];

export const ARTICLES=LIST.map(a=>({...a,minutes:a.minutes||minutes(a.body)}));
export const articleById=id=>ARTICLES.find(a=>a.id===id);
export const frShortDate=iso=>new Date(iso+'T12:00:00Z').toLocaleDateString('fr-FR',{day:'numeric',month:'short',timeZone:'Europe/Paris'});
