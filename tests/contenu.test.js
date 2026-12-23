// 新闻内容检查：每天自动更新时，先跑这个文件就能发现写漏、写错的地方。
import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {ARTICLES} from '../src/articles.js';
import {clips} from '../scripts/voix-textes.mjs';
import {ART} from '../src/longread-art.js';

const file=src=>new URL('../public'+src.split('?')[0],import.meta.url);
const paras=a=>a.body.filter(Array.isArray);
const of=kind=>ARTICLES.filter(a=>a.kind===kind);

test('ids are unique and every item has its bilingual basics',()=>{
 assert.equal(new Set(ARTICLES.map(a=>a.id)).size,ARTICLES.length);
 for(const a of ARTICLES){
  assert.match(a.id,/^[a-z0-9-]+$/,a.id);assert.match(a.date,/^\d{4}-\d\d-\d\d$/,a.id);
  assert.ok(a.title&&a.zh&&a.level&&a.topic,a.id);assert.ok(a.vocab?.length||a.glossary,a.id+' vocab');
  for(const p of paras(a)){assert.equal(p.length,2,a.id);assert.ok(/[a-zà-ÿ]/i.test(p[0])&&/[\u4e00-\u9fff]/.test(p[1]),a.id+' : '+p[0].slice(0,40));}
 }
});
test('news items cite a source with a link',()=>{
 for(const a of [...of('breve'),...of('recit').filter(a=>a.hero)])assert.ok(a.sources?.some(s=>/^https:\/\//.test(s.url)),a.id);
 for(const a of of('ecoute'))assert.ok(a.sources?.length,a.id);
});
test('each kind is sorted from newest to oldest',()=>{
 for(const kind of ['recit','breve','ecoute']){const d=of(kind).map(a=>a.date);assert.deepEqual(d,[...d].sort().reverse(),kind);}
});
test('clickable words, tips and drawings in long reads resolve',()=>{
 for(const a of of('recit')){
  for(const [fr] of paras(a)){
   for(const [,key] of fr.matchAll(/\[\[.+?\|(.+?)\]\]/g))assert.ok(a.glossary?.[key],`${a.id}: [[${key}]]`);
  }
  if(a.hero)assert.ok(ART[a.hero.art],a.id+' art '+a.hero.art);
  for(const b of a.body)if(b.t==='art')assert.ok(ART[b.k],a.id+' art '+b.k);
 }
});
test('photos and audio exist and carry credits',()=>{
 for(const a of ARTICLES){
  for(const [key,p] of Object.entries(a.photos||{})){assert.ok(p.author&&p.license&&/^https:/.test(p.url),key);assert.ok(existsSync(file(p.src)),p.src);}
  if(a.kind==='ecoute'){assert.ok(existsSync(file(a.audio.src)),a.audio.src);assert.equal(a.audio.starts.length,paras(a).length,a.id+' : 文稿改了，重新运行 scripts/ecoute-tts.py');}
 }
});
test('every word and paragraph that can be read aloud has a recording',()=>{
 const missing=clips().filter(c=>!c.bank&&!existsSync(file(c.path)));
 assert.equal(missing.length,0,'运行 python3 scripts/ecoute-tts.py，缺少录音：'+missing.slice(0,5).map(c=>c.text).join(' | '));
});
