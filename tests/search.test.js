// 全站搜索：搜一个词，结果里必须直接出现这个词，不能混进只是拼写里碰巧包含它的内容。
import test,{before} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {buildLexique} from '../scripts/build-lexique.mjs';
import {ipaOf,lookup} from '../src/lexique.js';

let index,search,sentences,isZh;
before(async()=>{
 const dir=mkdtempSync(tmpdir()+'/mots-');
 buildLexique('apps/c1/public/dictionary',dir);
 globalThis.fetch=async url=>({ok:true,json:async()=>JSON.parse(readFileSync(dir+url.replace('/mots','')))});
 const m=await import('../src/search.js');({search,sentences,isZh}=m);index=m.buildIndex();
});
const find=async q=>search(index,q,(await lookup(q)).forms);
const shown=r=>[...r.articles.flatMap(a=>a.found),...r.lines].flatMap(p=>[...p.hits.fr.map(([s,e])=>p.fr.slice(s,e)),...p.hits.zh.map(([s,e])=>p.zh.slice(s,e))].map(x=>x.toLowerCase()));

test('short words only match whole words',async()=>{
 const got=new Set(shown(await find('art')));
 assert.ok(got.size);for(const w of got)assert.match(w,/^arts?$/);
});
test('every article result carries a passage with the word marked',async()=>{
 for(const q of ['loyer','grève','foule','房租','圣诞']){
  const r=await find(q);assert.ok(r.articles.length,q);
  for(const a of r.articles)for(const p of a.found)assert.ok(p.hits.fr.length+p.hits.zh.length>0,q+' '+a.id);
 }
});
test('phonetics for custom words: articles, elisions and phrases',async()=>{
 assert.equal(await ipaOf('la maison'),'mɛzɔ̃');assert.equal(await ipaOf('L’école'),'ekɔl');assert.equal(await ipaOf('le pain d’épices'),'pɛ̃ depis');
 assert.equal(await ipaOf('le verre d’eau'),'vɛʁ do');assert.equal(await ipaOf('zzzz'),'');
});
test('conjugated forms belong to the same word, look-alikes do not',async()=>{
 const got=new Set(shown(await find('manger')));
 assert.ok([...got].some(w=>w!=='manger'),[...got].join());for(const w of got)assert.match(w,/^mang/);
 assert.ok(!shown(await find('marche')).includes('marché'));
});
test('accents are optional and phrases stay together',async()=>{
 assert.ok(shown(await find('greve')).includes('grève'));
 const r=await find('passe compose');assert.ok(r.topics.some(t=>t.href.endsWith('passe-compose')));
});
test('the dictionary answers words the site has not used, both ways',async()=>{
 assert.equal((await lookup('chevaux')).heads[0].fr,'cheval');
 assert.equal((await lookup('est')).heads[0].fr,'être');
 assert.equal((await lookup('草莓')).heads[0].fr,'fraise');
 assert.deepEqual((await lookup('xyzzq')).heads,[]);
});
test('prefix matches appear only when nothing matches exactly',async()=>{
 const r=await find('subjonct');assert.equal(r.level,'prefix');assert.ok(r.topics.length);
 assert.equal((await find('subjonctif')).level,'exact');
});
test('sentences pair up when both languages have the same count',()=>{
 assert.deepEqual(sentences('Il dort. « Viens ! » dit-elle.','他在睡。“来！”她说。').length,2);
 assert.deepEqual(sentences('Un. Deux.','一。二。'),[['Un.','一。'],['Deux.','二。']]);
});
