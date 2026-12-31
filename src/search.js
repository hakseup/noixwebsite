// 全站搜索的取材和匹配（不含界面）。规则：
// · 法语按“整个词”匹配，搜 art 不会出现 partir；同一个词的单复数、变位算同一个词。
// · 中文按连续的字匹配。
// · 完全没有结果时，才依次放宽到“不计重音”和“以这几个字母开头”。
import {NAV,BANKS} from './site.js';
import {ARTICLES} from './articles.js';
import {ALL_WORDS,ALL_SENTENCES} from './daily.js';
import {TRACKS} from './learn-data.js';
import {fold,lexKey} from './lexique.js';
import {noteOf,phraseText} from './mots-core.js';

const CJK=/[\u3400-\u9fff]/;
export const isZh=s=>CJK.test(s);
const plain=s=>String(s||'').replace(/\[\[(.+?)\|.+?\]\]|\{\{\?.+?\}\}/g,(m,t)=>t||'');
export const tokenize=s=>[...String(s||'').normalize('NFC').matchAll(/[\p{L}\p{N}]+/gu)].map(m=>({t:m[0].toLowerCase(),i:m.index,e:m.index+m[0].length}));
const words=s=>tokenize(s).map(x=>x.t);

/* ---------- 取材 ---------- */
// 一句一句地切：两种语言句数一样时逐句对应，不一样时另一种语言配整段。by 是按哪种语言切。
const pieces=(s,re)=>(s.match(re)||[]).map(x=>x.trim()).filter(Boolean);
export function sentences(fr,zh,by='fr'){
 const a=pieces(fr,/.+?(?:[.!?…]+(?:[\s\u00a0\u202f]*[»”])?(?=\s|$)|$)/gs)
  .reduce((out,s)=>{if(out.length&&(/^[^\p{Lu}\p{N}«“—–]/u.test(s)||/(?:^|\s)(?:M|MM|Mme|Dr|St)\.$/.test(out.at(-1))))out[out.length-1]+=' '+s;else out.push(s);return out;},[]);
 const b=pieces(zh,/.+?(?:[。！？…]+[”’」』）]*|$)/gs);
 if(a.length===b.length)return a.map((s,i)=>[s,b[i]]);
 return by==='fr'?a.map(s=>[s,zh]):b.map(s=>[fr,s]);
}
const SKIP=new Set(['t','key','k','tone','yt','channel','dur','days','ok','sources','photos','hero','audio','legend','opts','n','m2','rent']);
// 从正文块里收集 [法语, 中文]；没有法语对照的说明文字只收中文。
function collect(node,out){
 if(typeof node==='string'){if(isZh(node))out.push(['',node]);return;}
 if(Array.isArray(node)){
  for(let i=0;i<node.length;i++){
   const x=node[i],next=node[i+1];
   if(typeof x==='string'&&!isZh(x)&&/[a-zà-ÿ]{2}/i.test(x)&&typeof next==='string'&&isZh(next)){out.push([x,next]);i++;}
   else collect(x,out);
  }
  return;
 }
 if(!node||typeof node!=='object')return;
 const fr=node.fr||node.title;
 const paired=typeof fr==='string'&&typeof node.zh==='string';
 if(paired)out.push([fr,node.zh]);
 for(const [k,v] of Object.entries(node))if(!SKIP.has(k)&&!(paired&&(k==='fr'||k==='zh'||k==='title')))collect(v,out);
}
const passage=(fr,zh)=>{const f=plain(fr),z=plain(zh);return {fr:f,zh:z,tokens:tokenize(f)};};
function articlePassages(a,by){
 const raw=[[a.title,a.zh]];
 if(a.lead)raw.push(...sentences(plain(a.lead),a.leadZh||'',by));
 for(const b of a.body){
  if(Array.isArray(b))raw.push(...sentences(plain(b[0]),b[1],by));
  else collect(b,raw);
 }
 for(const t of Object.values(a.tips||{}))collect(t,raw);
 if(a.question)raw.push([a.question.fr,a.question.zh]);
 raw.push(['','主题：'+a.topic]);
 return raw.map(([f,z])=>passage(f,z));
}
const headOf=fr=>fr.split(',')[0].replace(/\s*[（(].*?[)）]/g,'').trim();
export function buildIndex(){
 const vocab=[];
 const add=(fr,zh,more)=>vocab.push({fr,zh,head:lexKey(headOf(fr)),tokens:tokenize(fr),...more});
 for(const w of ALL_WORDS)add(w.fr,w.zh,{ipa:w.ipa,pos:w.pos,example:w.example,exampleZh:w.exampleZh});
 const topics=[];
 for(const t of TRACKS)for(const g of t.groups)for(const i of g.items){
  const href=`#/apprendre/${t.id}/${g.id}/${i.id}`;
  if(t.id==='vocabulaire'){const n=noteOf(i);add(i.fr,i.zh,{ipa:n.ipa&&`[${n.ipa}]`,example:n.parts&&phraseText(n.parts),exampleZh:n.zh,pos:i.pos,level:i.level,from:'单词 · '+g.zh,href});}
  else topics.push({href,track:t.zh,level:i.level,passages:[passage(i.fr,i.zh),passage(i.detail,''),passage(i.example,'')],fr:i.fr,zh:i.zh,detail:i.detail,example:i.example});
 }
 const articles=ARTICLES.map(a=>{
  for(const [fr,zh] of [...(a.vocab||[]),...Object.values(a.glossary||{}).map(g=>[g.fr,g.zh])])add(fr,zh,{from:a.zh,href:'#/lire/'+a.id});
  return {id:a.id,title:a.title,zh:a.zh,kind:a.kind,level:a.level,date:a.date,passages:articlePassages(a,'fr'),zhPassages:articlePassages(a,'zh')};
 });
 const lines=[...ALL_SENTENCES.map(s=>({...passage(s.fr,s.zh),source:s.source})),...ALL_WORDS.map(w=>({...passage(w.example,w.exampleZh),source:'例句 · '+w.fr}))];
 const pages=[...NAV.filter(n=>n.id).map(n=>({zh:n.zh,fr:n.fr,href:'#/'+n.id})),
  {zh:'我的收藏',fr:'Mes favoris',href:'#/favoris',also:'生词本 收藏'},{zh:'外观设置',fr:'Réglages',href:'#/reglages',also:'主题 夜间模式'},
  {zh:'关于我们',fr:'À propos',href:'#/a-propos'},{zh:'投稿与纠错',fr:'Contribuer',href:'#/contribuer'},{zh:'新闻来源说明',fr:'Sources',href:'#/sources'},{zh:'联系我们',fr:'Contact',href:'#/contact'},
  ...BANKS.map(b=>({zh:`${b.exam} ${b.level} 题库`,fr:`${b.exam} ${b.level}`,href:'#/apprendre',also:b.parts.map(p=>p[1]).join(' ')}))];
 return {vocab,topics,articles,lines,pages};
}

/* ---------- 匹配 ---------- */
// 匹配器 (text,tokens) => [[起,止],…]，没有匹配时为空数组。
const zhRanges=(text,needle)=>{const out=[];for(let i=text.indexOf(needle);i>=0;i=text.indexOf(needle,i+needle.length))out.push([i,i+needle.length]);return out;};
function phraseRanges(tokens,seqs,same){
 const out=[];
 for(let i=0;i<tokens.length;i++)for(const seq of seqs){
  if(i+seq.length<=tokens.length&&seq.every((w,j)=>same(tokens[i+j].t,w,j===seq.length-1))){out.push([tokens[i].i,tokens[i+seq.length-1].e]);i+=seq.length-1;break;}
 }
 return out;
}
const plural=w=>/[sxz]$/.test(w)||w.length<3?[w]:[w,w+'s'];
export function matchers(query,forms){
 const parts=query.trim().normalize('NFC').split(/\s+/).filter(Boolean),zh=parts.filter(isZh);
 let fr=words(parts.filter(p=>!isZh(p)).join(' '));
 while(fr.length>1&&/^(?:le|la|les|un|une|des|du|[ldscjnmt])$/.test(fr[0]))fr=fr.slice(1);
 if(!zh.length&&!fr.length)return [];
 const combine=find=>(p)=>{
  const z=[],f=fr.length?find(p.tokens):[];
  for(const n of zh){const r=zhRanges(p.zh,n);if(!r.length)return null;z.push(...r);}
  if(fr.length&&!f.length)return null;
  return {fr:f,zh:z.sort((a,b)=>a[0]-b[0])};
 };
 if(!fr.length)return [{level:'exact',match:combine(()=>[])}];
 const literal=fr.length===1?plural(fr[0]).map(w=>[w]):[fr,[...fr.slice(0,-1),fr.at(-1)+'s']];
 const seqs=[...literal,...(forms||[]).map(words)].filter((s,i,a)=>s.length&&a.findIndex(x=>x.join(' ')===s.join(' '))===i).sort((a,b)=>b.length-a.length);
 const folded=seqs.map(s=>s.map(fold));
 const every=same=>tokens=>{const hit=fr.map(w=>tokens.filter(t=>same(t.t,w)));return hit.every(h=>h.length)?hit.flat().map(t=>[t.i,t.e]).sort((a,b)=>a[0]-b[0]).filter((r,i,a)=>!i||r[0]!==a[i-1][0]):[];};
 const first=fold(fr.at(-1));
 return [
  {level:'exact',match:combine(t=>phraseRanges(t,seqs,(a,b)=>a===b))},
  {level:'accent',match:combine(t=>phraseRanges(t,folded,(a,b)=>fold(a)===b))},
  ...(fr.length>1?[{level:'words',match:combine(every((a,b)=>fold(a)===fold(b)))}]:[]),
  ...(first.length>2?[{level:'prefix',match:combine(t=>phraseRanges(t,[fr.map(fold)],(a,b,last)=>last?fold(a).startsWith(b):fold(a)===b))}]:[]),
 ];
}

const glossParts=zh=>zh.replace(/[（(].*?[)）]/g,'').split(/[；;，,、。：:]/).map(s=>s.trim());
function run(index,query,match){
 const zhQuery=isZh(query)&&!/[a-zà-ÿ]/i.test(query);
 const heads=new Map(),related=[];
 for(const v of index.vocab){
  const m=match(v);if(!m)continue;
  // 整个词条就是要找的词，放进单词卡；只是包含它的词组放到“相关词组”。
  const whole=zhQuery?glossParts(v.zh).includes(query.trim()):!!v.head&&m.fr.some(([s,e])=>lexKey(v.fr.slice(s,e))===v.head);
  if(!whole){if(!related.some(r=>r.head===v.head))related.push({...v,hits:m});continue;}
  const old=heads.get(v.head);
  if(!old)heads.set(v.head,{...v,hits:m});
  else for(const k of ['ipa','pos','level','example','exampleZh'])old[k]??=v[k];
 }
 const topics=index.topics.flatMap(t=>{const hits=t.passages.map(match);return hits.some(Boolean)?[{...t,hits}]:[];});
 const lines=index.lines.flatMap(p=>{const m=match(p);return m?[{...p,hits:m}]:[];});
 const articles=index.articles.flatMap(a=>{
  const found=(zhQuery?a.zhPassages:a.passages).flatMap(p=>{const m=match(p);return m?[{...p,hits:m}]:[];});
  return found.length?[{...a,found,count:found.reduce((n,p)=>n+Math.max(p.hits.fr.length,p.hits.zh.length),0)}]:[];
 });
 return {words:[...heads.values()],related:related.filter(r=>!heads.has(r.head)),topics,lines,articles};
}
const size=r=>r.words.length+r.related.length+r.topics.length+r.lines.length+r.articles.length;
export function search(index,query,forms=null){
 const q=query.trim(),needle=fold(q);
 const pages=q?index.pages.filter(p=>isZh(q)?(p.zh+' '+(p.also||'')).includes(q):needle.length>2&&(' '+fold(p.fr)).includes(' '+needle)):[];
 let result={words:[],related:[],topics:[],lines:[],articles:[]},level='exact';
 for(const m of matchers(q,forms)){result=run(index,q,m.match);level=m.level;if(size(result))break;}
 return {...result,pages,level,total:size(result)+pages.length};
}
