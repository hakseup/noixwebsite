// 站内法中词典的查词部分：构建时由 scripts/build-lexique.mjs 按词切成小文件放进 /mots/，搜索时只下载用到的那一片。
// 这个文件在浏览器和构建脚本里共用，改了 lexKey / shardOf 要重新构建。
export const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/œ/g,'oe').replace(/æ/g,'ae');
const ARTICLE=/^(?:(?:le|la|les|un|une|des|du|se) |[ldscjnmt] )(?=.)/;
// 查词用的键：不分大小写、重音、连字符和撇号，去掉开头的冠词。
export const lexKey=s=>fold(s).replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(ARTICLE,'');
export const SHARDS=256;
export function shardOf(key){let h=2166136261;for(const c of key){h^=c.codePointAt(0);h=Math.imul(h,16777619);}return ((h>>>0)%SHARDS).toString(16).padStart(2,'0');}

const cache=new Map();
function shard(id){
 if(!cache.has(id))cache.set(id,fetch(`/mots/${id}.json`).then(r=>{if(!r.ok)throw Error('mots '+r.status);return r.json();}).catch(()=>{cache.delete(id);return null;}));
 return cache.get(id);
}
const entriesFor=async key=>(await shard(shardOf(key)))?.[key]||[];
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[’‘]/g,"'").trim();
// être、avoir 这类词的变位形式（est、a、suis）本身也是别的词，要把原形排在前面。
const CORE=new Set(['être','avoir','aller','faire']);

// 返回 {heads:[{fr,zh,pos,form?}], forms:[同一个词的各种形式]|null, near:[重音不同的词]}
export async function lookup(query){
 if(/[\u3400-\u9fff]/.test(query)){
  const word=query.trim(),found=(await entriesFor(word)).filter(e=>e.z);
  return {heads:found.flatMap(e=>e.z.map(([fr,zh,pos])=>({fr,zh,pos}))),forms:null,near:[]};
 }
 const key=lexKey(query);if(!key)return {heads:[],forms:null,near:[]};
 const all=(await entriesFor(key)).filter(e=>e.w),typed=norm(query);
 const literal=all.filter(e=>typed===e.w||typed.endsWith(' '+e.w)||typed.endsWith("'"+e.w));
 const picked=literal.length?literal:all;
 const near=literal.length?all.filter(e=>!literal.includes(e)&&e.g&&!/^(?:[ldsjcn]'|les |des )/.test(e.w)).map(e=>e.w):[];
 const heads=picked.filter(e=>e.g).map(e=>({fr:e.w,zh:e.g,pos:e.p||''}));
 const lemmas=[...new Set(picked.flatMap(e=>(e.l||[]).map(l=>JSON.stringify([l,e.w]))))].map(x=>JSON.parse(x));
 const roots=(await Promise.all(lemmas.map(async([l,form])=>{const e=(await entriesFor(lexKey(l))).find(x=>x.w===l&&x.g);return e&&{...e,form};}))).filter(Boolean);
 const core=roots.filter(r=>CORE.has(r.w));
 // 查到的是词典里的词本身时，只补充常见的原形；查到的只是变位形式时，直接给原形。
 const extra=heads.length?roots.filter(r=>r.n||CORE.has(r.w)):roots;
 const asHead=r=>({fr:r.w,zh:r.g,pos:r.p||'',form:r.form});
 const own=heads.length?picked.filter(e=>e.g):roots;
 const forms=core.length?[...new Set(picked.map(e=>e.w))]:[...new Set([...picked.map(e=>e.w),...own.flatMap(e=>[e.w,...(e.f||[])])])];
 return {heads:[...core.map(asHead),...heads,...extra.filter(r=>!core.includes(r)).map(asHead)].filter((h,i,a)=>a.findIndex(x=>x.fr===h.fr)===i),forms:forms.length?forms:null,near:near.filter(w=>!forms.includes(w))};
}
