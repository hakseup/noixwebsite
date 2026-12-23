// 背单词：词库完整、判分、错词循环、记忆进度和自定义词书导入。
import test from 'node:test';
import assert from 'node:assert/strict';
import {THEME_BOOKS} from '../src/mots.js';
import {NOTE_BY_THEME} from '../src/mots-exemples.js';
import {fold} from '../src/lexique.js';
import {SITE_BOOKS,advance,check,choices,diff,grade,groupsOf,isDue,markPhrase,mastered,noteOf,parseWords,formatWords,startQueue,stepsFor,target,wordKey} from '../src/mots-core.js';

test('every built-in word is complete and appears once',()=>{
 const seen=new Set();
 for(const b of THEME_BOOKS)for(const w of b.items){
  assert.match(w.level,/^(A1|A2|B1|B2|C1)$/,w.fr);assert.match(w.zh,/[\u4e00-\u9fff]/,w.fr);
  assert.match(w.pos,/^(n\.[mf]\.(pl\.)?|v\.|adj\.|adv\.|loc\.|conj\.|prép\.)$/,w.fr);
  assert.ok(!seen.has(wordKey(w.fr)),w.fr);seen.add(wordKey(w.fr));
 }
 const total=kind=>SITE_BOOKS.filter(b=>b.kind===kind).reduce((n,b)=>n+b.items.length,0);
 assert.equal(total('level'),seen.size);assert.equal(total('theme'),seen.size);
});
test('every built-in word has a phonetic form and an example that really uses it',()=>{
 for(const b of THEME_BOOKS){
  const notes=NOTE_BY_THEME[b.id];assert.equal(notes.length,b.items.length,b.id);
  b.items.forEach((w,i)=>{
   const n=notes[i];
   assert.match(n.ipa,/^[\p{L}\p{M} ]+$/u,w.fr);assert.ok(n.parts.length>=3&&n.parts.length%2,w.fr);const used=n.parts.filter((_,k)=>k%2).join(' ');assert.match(n.zh,/[\u4e00-\u9fff].*[。！？]$/,w.fr);
   // 变位后至少开头两个字母一样。
   const stem=s=>fold(s).replace(/^(?:(?:le|la|les|un|une|se|me|avoir|ai|a|cet|cette|son) |[ls]’|aux? )+/,'');
   assert.equal(stem(used).slice(0,2),stem(w.fr).slice(0,2),w.fr+' / '+used);
  });
 }
});
test('examples for words people add themselves',()=>{
 assert.equal(noteOf({fr:'maison'}).parts[1],'La maison');
 assert.deepEqual(markPhrase('L’eau est froide, un seau aussi.','l’eau'),['','L’eau',' est froide, un seau aussi.']);
 assert.deepEqual(markPhrase('Le seau est plein.','l’eau'),['Le seau est plein.']);
 const own=noteOf({fr:'le zigzag',ipa:'[ziɡzaɡ]',example:'« Il fait un zigzag. »'});
 assert.equal(own.ipa,'ziɡzaɡ');assert.deepEqual(own.parts,['Il fait un ','zigzag','.']);
 assert.equal(noteOf({fr:'inconnu'}).parts,null);
});
test('answers: article, accents, apostrophes and ligatures',()=>{
 const ok=(typed,fr,o)=>assert.equal(check(typed,fr,o).ok,true,typed),no=(typed,fr,why,o)=>assert.deepEqual(check(typed,fr,o),{ok:false,why},typed);
 ok('La Maison ','la maison');ok('maison','la maison');ok("l'eau",'l’eau');ok('la soeur','la sœur');ok('e\u0301cole','une école');
 no('le maison','la maison','article');no('maison','la maison','article',{article:true});
 no('ecole','une école','accent');ok('ecole','une école',{accents:false});no('à','a','accent');
 no('maisson','la maison','spelling');no('  ','la maison','empty');
 ok('se réchauffer','se réchauffer (à)');assert.equal(target('le lycéen, la lycéenne'),'le lycéen');
});
test('the correction marks only the letters that were missed',()=>{
 const missed=(t,fr)=>diff(t,fr).filter(x=>!x[1]).map(x=>x[0]).join('');
 assert.equal(missed('la maisn','la maison'),'o');assert.equal(missed('ecole','école'),'é');assert.equal(missed("l'eau",'l’eau'),'');
});
test('a wrong word comes back later and needs two right answers in a row',()=>{
 const words=[1,2,3,4,5].map(n=>({fr:'mot '+n}));
 let q=startQueue(words,{},'dictee'),r=advance(q,false,true);
 assert.equal(r.finished,null);assert.equal(r.queue[3].i,0);
 let right=0;q=[r.queue[3]];
 while(q.length){r=advance(q,true,true);q=r.queue;right++;}
 assert.equal(right,2);assert.equal(r.finished.missed,true);
 r=advance(startQueue(words,{},'dictee'),false,false);assert.equal(r.finished.i,0);assert.equal(r.queue.length,4);
});
test('smart mode walks new words through three steps and ends',()=>{
 assert.deepEqual(stepsFor('smart'),['choix','ecoute','dictee']);assert.deepEqual(stepsFor('smart',{s:4}),['memoire']);
 let q=startQueue([{fr:'a'},{fr:'b'}],{},'smart'),n=0,done=0;
 while(q.length&&n<50){const r=advance(q,true);q=r.queue;n++;if(r.finished)done++;}
 assert.equal(n,6);assert.equal(done,2);
});
test('progress: mastery after three good rounds, mistakes stay until two right answers',()=>{
 const w={fr:'le pain',zh:'面包'},now=1e12;let r;
 for(let i=0;i<3;i++)r=grade(r,true,w,'',now);
 assert.ok(mastered(r));assert.ok(!isDue(r,now));assert.ok(isDue(r,now+5*864e5));
 r=grade(r,false,w,'le pin',now);assert.ok(!mastered(r));assert.equal(r.err,'le pin');assert.equal(r.bad,2);assert.ok(isDue(r,now));
 r=grade(grade(r,true,w),true,w);assert.equal(r.bad,0);
});
test('choices hold the answer once among different meanings',()=>{
 const pool=THEME_BOOKS[0].items,c=choices(pool[0],pool);
 assert.equal(c.length,4);assert.equal(new Set(c).size,4);assert.ok(c.includes(pool[0].zh));
 assert.deepEqual(groupsOf([1,2,3],2),[[1,2],[3]]);
});
test('custom books accept the usual ways of writing a word list',()=>{
 const one=line=>parseWords(line)[0];
 for(const line of ['la maison 房子','la maison, 房子','la maison\t房子','1. la maison = 房子','房子 la maison','"la maison","房子"','la maison：房子'])assert.deepEqual(one(line),{fr:'la maison',zh:'房子',pos:''},line);
 assert.deepEqual(one('la maison n.f. 房子；家'),{fr:'la maison',zh:'房子；家',pos:'n.f.'});
 assert.deepEqual(one('l’eau（饮用）水'),{fr:'l’eau',zh:'（饮用）水',pos:''});
 assert.deepEqual(parseWords('manger, boire\nmanger\n\n123').map(w=>w.fr),['manger','boire']);
 const list=THEME_BOOKS.flatMap(b=>b.items).map(({fr,pos,zh})=>({fr,zh,pos}));
 assert.deepEqual(parseWords(formatWords(list)),list);
});
