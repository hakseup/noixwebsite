// 背单词的规则（不含界面，tests/mots.test.js 直接测这里）：词书、判分、出题顺序、记忆进度、自定义词书的导入。
import {THEME_BOOKS} from './mots.js';
import {NOTE_BY_THEME,phraseText} from './mots-exemples.js';
import {ALL_WORDS} from './daily.js';
import {fold} from './lexique.js';

/* ---------- 词书 ---------- */
export const BOOK_LEVELS=[['A1','Les premiers mots','入门词汇'],['A2','Les bases','基础词汇'],['B1','Pour se débrouiller','进阶词汇'],['B2','Pour argumenter','中高级词汇'],['C1','Pour nuancer','高级词汇']];
const themeBooks=THEME_BOOKS.map(b=>({...b,kind:'theme'}));
const levelBooks=BOOK_LEVELS.map(([level,fr,zh])=>({id:level.toLowerCase(),kind:'level',fr,zh:level+' '+zh,items:THEME_BOOKS.flatMap(b=>b.items.filter(w=>w.level===level))}));
export const SITE_BOOKS=[...themeBooks,...levelBooks];
export const wordKey=fr=>String(fr||'').normalize('NFC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim().toLowerCase();
// 真正要写的部分：去掉括号里的说明，「阳性, 阴性」只写前一个。
export const target=fr=>String(fr||'').replace(/\s*[（(].*?[)）]/g,'').split(/\s*[,，]\s*|\s+\/\s+/)[0].trim()||String(fr||'').trim();

/* ---------- 音标和例句 ---------- */
const plainIpa=s=>String(s||'').replace(/[[\]/]/g,'').trim();
const unquote=s=>String(s||'').replace(/^«\s*|\s*»$/g,'').trim();
const letter=c=>!!c&&/[\p{L}\p{N}]/u.test(c);
// 在例句里找这个词，拆成 [前, 词, 后]；没有原样出现（比如变位了）就只有一段。
export function markPhrase(text,fr){
 const plain=s=>s.normalize('NFC').replace(/[’‘]/g,"'").toLowerCase(),t=text.normalize('NFC'),low=plain(t);
 for(const w of [plain(target(fr)),plain(target(fr)).replace(/^(?:(?:le|la|les|un|une|des) |l')(?=.)/,'')])
  for(let i=low.indexOf(w);w&&i>=0;i=low.indexOf(w,i+1))if(!letter(t[i-1])&&!letter(t[i+w.length]))return [t.slice(0,i),t.slice(i,i+w.length),t.slice(i+w.length)];
 return [t];
}
const NOTES=new Map(),BARE=new Map();
const addNote=(fr,note)=>{const k=wordKey(fr),b=k.replace(/^(?:(?:le|la|les|un|une) |l')(?=.)/,'');if(!NOTES.has(k))NOTES.set(k,note);if(!BARE.has(b))BARE.set(b,note);};
for(const b of THEME_BOOKS)b.items.forEach((w,i)=>{const n=NOTE_BY_THEME[b.id]?.[i];if(n)addNote(w.fr,n);});
for(const w of ALL_WORDS)addNote(w.fr,{ipa:plainIpa(w.ipa),parts:markPhrase(w.example,w.fr),zh:w.exampleZh});
// 站内词用写好的音标和例句；生词本和自定义词书里的词，写法一样（可以不带冠词）就共用，否则用它自己带的例句。
export function noteOf(word){
 const key=wordKey(word.fr),site=NOTES.get(key)||BARE.get(key);
 if(site)return site;
 const own=unquote(word.example);
 return {ipa:plainIpa(word.ipa),parts:own?markPhrase(own,word.fr):null,zh:word.exampleZh||''};
}
export {phraseText};

/* ---------- 判分 ---------- */
const ARTICLE=/^(?:(?:le|la|les|un|une|des) |l')(?=.)/;
const clean=s=>wordKey(s).replace(/œ/g,'oe').replace(/æ/g,'ae').replace(/\s*([-'])\s*/g,'$1').replace(/[\s.!?…]+$/,'');
const bare=s=>s.replace(ARTICLE,'');
// 返回 {ok,why}。why：accent 只差重音符号，article 冠词漏写或写错，spelling 拼写不对。
export function check(typed,fr,{accents=true,article=false}={}){
 const t=clean(typed),w=clean(target(fr));
 const same=(a,b)=>a===b||(!accents&&fold(a)===fold(b));
 if(!t)return {ok:false,why:'empty'};
 if(same(t,w)||(!article&&same(t,bare(w))))return {ok:true,why:''};
 if(fold(t)===fold(w)||(!article&&fold(t)===fold(bare(w))))return {ok:false,why:'accent'};
 if(fold(bare(t))===fold(bare(w)))return {ok:false,why:'article'};
 return {ok:false,why:'spelling'};
}
// 正确答案里哪些字母写对了：[[字母,对不对],…]，按最长公共子序列对齐。
export function diff(typed,fr){
 const a=[...wordKey(typed)],shown=[...target(fr).normalize('NFC')],b=shown.map(c=>c.replace(/[’‘]/g,"'").toLowerCase());
 const n=a.length,m=b.length,L=Array.from({length:n+1},()=>new Uint16Array(m+1));
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=a[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 const hit=new Set();
 for(let i=0,j=0;i<n&&j<m;){if(a[i]===b[j]){hit.add(j);i++;j++;}else if(L[i+1][j]>=L[i][j+1])i++;else j++;}
 return shown.map((c,j)=>[c,hit.has(j)||c===' ']);
}

/* ---------- 记忆进度 ---------- */
// 每个词一条：s 熟练度 0–5（到 3 算掌握），ok / ko 对错次数，bad 还要答对几次才离开错词本，due 下次复习时间，err 最近一次写错的样子。
export const MASTERED=3;
const DAY=864e5,GAPS=[0,1,2,4,7,15];
export function grade(record,ok,word,typed='',now=Date.now()){
 const r={s:0,ok:0,ko:0,bad:0,...record};
 const s=ok?Math.min(5,r.s+1):Math.max(0,r.s-2);
 return {...r,s,ok:r.ok+(ok?1:0),ko:r.ko+(ok?0:1),bad:ok?Math.max(0,r.bad-1):2,at:now,due:ok?now+GAPS[s]*DAY:now,err:ok?r.err:typed||r.err,w:{fr:word.fr,zh:word.zh||'',pos:word.pos||''}};
}
// 旧版「主题词汇」里标过「已掌握」的词带过来；learning 是那时的学习进度。
export function legacyWords(learning){
 const done=learning?.done||{},words={};
 for(const b of THEME_BOOKS)for(const w of b.items)if(done['vocabulaire/'+w.id])words[wordKey(w.fr)]={s:MASTERED,ok:0,ko:0,bad:0,w:{fr:w.fr,zh:w.zh,pos:w.pos}};
 return words;
}
export const mastered=r=>(r?.s||0)>=MASTERED;
export const isDue=(r,now=Date.now())=>!!r?.at&&r.due<=now;

/* ---------- 一组练习 ---------- */
export function shuffle(list,random=Math.random){
 const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;
}
// 一本词书按每组词数切成几组，像课本的单元一样一组一组练。
export const groupsOf=(items,size)=>Array.from({length:Math.ceil(items.length/size)},(_,i)=>items.slice(i*size,(i+1)*size));
export const MODES=[
 {id:'smart',zh:'智能模式',title:'À votre rythme.',ask:'',desc:'新词先看词选义、再听音选义、最后听写；学过的词直接听写或默写'},
 {id:'dictee',zh:'听写模式',title:'La dictée.',ask:'根据发音写出单词',desc:'只听发音，把单词写出来'},
 {id:'ecoute',zh:'听音选义',title:'À l’oreille.',ask:'听发音，选择对应的释义',desc:'听发音，选出中文意思'},
 {id:'choix',zh:'看词选义',title:'Le bon sens.',ask:'选择单词对应的释义',desc:'看单词，选出中文意思'},
 {id:'memoire',zh:'默写模式',title:'De mémoire.',ask:'根据释义写出单词',desc:'看中文意思，写出法语'},
 {id:'balade',zh:'随身听',title:'En balade.',ask:'',desc:'自动循环播放，不用动手'},
];
export const isWriting=step=>step==='dictee'||step==='memoire';
export function stepsFor(mode,record){
 if(mode!=='smart')return [mode];
 const s=record?.s||0;
 return s===0?['choix','ecoute','dictee']:s===1?['ecoute','dictee']:s===2?['dictee']:['memoire'];
}
const LATER=3; // 答完一步后隔几个词再出现
export const startQueue=(words,records,mode)=>words.map((w,i)=>({i,n:0,need:0,missed:false,steps:stepsFor(mode,records[wordKey(w.fr)])}));
// 当前词答完一步。loop（错词循环）：答错的词隔几个词再出现，连续答对两次才算过。finished 是本组里练完的那个词。
export function advance(queue,ok,loop=true){
 const [head,...rest]=queue;if(!head)return {queue,finished:null};
 const next={...head,missed:head.missed||!ok};
 if(!ok&&loop)next.need=2;
 else if(ok&&head.need>1)next.need=head.need-1;
 else{next.need=0;next.n=head.n+1;}
 if(next.n>=head.steps.length)return {queue:rest,finished:next};
 return {queue:[...rest.slice(0,LATER),next,...rest.slice(LATER)],finished:null};
}
export function choices(word,pool,random=Math.random){
 const wrong=[],seen=new Set([word.zh]);
 for(const w of shuffle(pool,random)){if(!w.zh||seen.has(w.zh))continue;seen.add(w.zh);wrong.push(w.zh);if(wrong.length===3)break;}
 return shuffle([word.zh,...wrong],random);
}

/* ---------- 自定义词书 ---------- */
export const MAX_WORDS=2000;
const CJK=/[\u3400-\u9fff]/;
const POS=/(?:^|[\s,;|，；]+)((?:n|v|adj|adv|prép|prep|conj|loc|pron|interj|dét|art)\.(?:\s?[mf]\.)?(?:\s?pl\.)?)[\s,;|，；]*$/i;
const trimSep=s=>s.replace(/^[\s"“”:：=|,，;；–—-]+|[\s"“”:：=|,，;；–—-]+$/g,'').replace(/\s+/g,' ');
// 一行一个词：「maison 房子」「maison, 房子」「maison<Tab>n.f.<Tab>房子」「房子 maison」都认；没有中文的行可以用逗号隔开多个词。
export function parseWords(text){
 const out=[],seen=new Set();
 const add=(fr,zh='',pos='')=>{fr=trimSep(fr);const k=wordKey(fr);if(!k||fr.length>80||!/\p{Script=Latin}/u.test(fr)||seen.has(k)||out.length>=MAX_WORDS)return;seen.add(k);out.push({fr,zh:trimSep(zh).slice(0,120),pos});};
 for(const raw of String(text||'').replace(/^\ufeff/,'').split(/\r?\n/)){
  const line=raw.trim().replace(/^\d+\s*[.)、．]\s*/,'');if(!line)continue;
  const at=line.search(CJK);
  if(at<0){
   const p=line.match(POS);
   if(p)add(line.slice(0,p.index),'',p[1]);else for(const w of line.split(/[,，;；\t|]/))add(w);
   continue;
  }
  if(!/\p{Script=Latin}/u.test(line.slice(0,at))){
   const tail=line.match(/[\p{Script=Latin}][\p{Script=Latin}\p{M}\s'’-]*$/u);
   if(tail)add(tail[0],line.slice(0,tail.index));
   continue;
  }
  // 释义以括号开头时（例如「（现在）还」），括号也算释义。
  const start=/[（(【［]\s*$/.test(line.slice(0,at))?line.slice(0,at).search(/[（(【［]\s*$/):at;
  const left=line.slice(0,start),p=left.match(POS);
  add(p?left.slice(0,p.index):left,line.slice(start),p?p[1]:'');
 }
 return out;
}
export const formatWords=items=>items.map(w=>[w.fr,w.pos,w.zh].filter(Boolean).join('\t')).join('\n');
