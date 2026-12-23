// 把 C1 公开词典（CFDICT + Wiktionary，CC BY-SA）整理成搜索用的小文件：/mots/00.json … ff.json。
// 只取词、词性、释义和词形，不含任何题库内容；署名见 /mots/NOTICE.txt。
// 音标在 /mots/api/00.json … 3f.json：{单词:音标}，来自 scripts/phonetique.tsv。
// 每片：{查词键:[{w 词, g 释义, p 词性, f 词形, l 原形, n 常见度} | {z:[[法语,释义,词性]]}（中文查法语）]}
import {readFileSync,readdirSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs';
import {IPA_SHARDS,ipaShardOf,lexKey,shardOf} from '../src/lexique.js';

const POS={n:'n.',v:'v.',adj:'adj.',adv:'adv.',pron:'pron.',prep:'prép.',conj:'conj.',det:'dét.',article:'art.',intj:'interj.',num:'num.',phrase:'loc.',prep_phrase:'loc.',proverb:'prov.'};
const CROSS=/[節國學說語廳]|屈折|参看|人称|另一种|替代拼|拼写|替代型|专有名称|过去分词|的复数|的阴性/;
const FRENCH=/^[a-zà-ÿœæ0-9][a-zà-ÿœæ0-9'’ -]*[a-zà-ÿœæ0-9]$|^[a-zà-ÿ]$/i;
// 词典里个别常用词的机器释义不好用，这里手工给出。
const FIX={'être':'是；在；存在','avoir':'有；拥有','prendre':'拿；取；吃，喝；乘坐','mettre':'放；穿上；戴上','passé composé':'复合过去时','subjonctif':'虚拟式','petit-déjeuner':'早餐','petit déjeuner':'早餐','convaincre':'说服；使信服','loyer':'房租；租金','suivre':'跟随；听（课）；关注','porter':'穿；戴；带；承载','jouer':'玩；演奏；扮演','main':'手','jour':'天；日子；白天','grand':'大的；高的；伟大的','bon':'好的；好吃的','temps':'时间；天气；时态'};
const CLEAN=s=>s&&s.length<=16&&/[\u3400-\u9fff]/.test(s)&&!/[a-zà-ÿ▁\s。:：]/i.test(s)&&!CROSS.test(s);
const split=(zh,re)=>[...new Set(String(zh||'').replace(/（[^）]*）|\([^)]*\)/g,'').split(re).map(s=>s.replace(/^(?:ph|n|v|adj|adv|loc)\.(?:[mf]\.)?\s*/,'').trim()).filter(CLEAN))];
// 两处来源都有的意思排最前；单个字的义项太含糊，只有排在最前面时才留。
function gloss(fr,e){
 if(FIX[fr])return FIX[fr].split('；');
 const main=split(e.zh,/[；;，,]/),senses=new Set((e.senses||[]).flatMap(s=>split(s.zh,/[；;，,、]/)));
 const both=main.filter(s=>senses.has(s));
 return [...both,...main.filter((s,i)=>!both.includes(s)&&(s.length>1||(!both.length&&i<3)))].slice(0,4);
}
export function buildLexique(from,out){
 const entries={},lemmas={};
 for(const f of readdirSync(from).filter(f=>f.endsWith('.json')).sort()){
  const part=JSON.parse(readFileSync(from+'/'+f,'utf8'));
  Object.assign(entries,part.entries);Object.assign(lemmas,part.formLemmas);
 }
 const words=new Map(),byZh=new Map();
 const word=w=>{if(!words.has(w))words.set(w,{w});return words.get(w);};
 for(const [fr,e] of Object.entries(entries)){
  if(fr.length>40||!FRENCH.test(fr)||(!FIX[fr]&&CROSS.test(e.zh||'')))continue;
  const zh=gloss(fr,e);if(!zh.length)continue;
  const x=word(fr),pos=[...new Set((e.senses||[]).map(s=>POS[s.pos]).filter(Boolean))].slice(0,3).join(' / ');
  x.g=zh.join('；');if(pos)x.p=pos;if(e.sources?.length)x.n=e.sources.length;
  if(fr.split(/\s+/).length<=3)zh.forEach((z,rank)=>{if(!byZh.has(z))byZh.set(z,[]);byZh.get(z).push([fr,x.g,x.p||'',x.n||0,rank+(/[a-z]/i.test(e.zh)?2:0)]);});
 }
 for(const [form,list] of Object.entries(lemmas)){
  if(!FRENCH.test(form)||/ |^(?:l|d|j|m|t|s|c|n|qu)'/.test(form))continue;
  const roots=list.filter(l=>words.get(l)?.g);if(!roots.length)continue;
  const x=word(form);x.l=roots;
  // marché 是“市场”，不算 marcher 的词形；été 是“夏天”，不算 être 的。
  if(x.g&&(x.n||form==='été'))continue;
  for(const l of roots)(words.get(l).f??=[]).push(form);
 }
 const shards={};
 // 中文查法语：这个意思排得越靠前、词越常见，越先显示。
 const score=x=>Math.log2(x[3]+1)-x[4];
 const put=(key,value)=>{if(!key)return;const s=shards[shardOf(key)]??={};(s[key]??=[]).push(value);};
 for(const x of words.values())if(x.g||x.l)put(lexKey(x.w),x);
 for(const [zh,list] of byZh)put(zh,{z:list.sort((a,b)=>score(b)-score(a)||a[0].length-b[0].length).slice(0,5).map(x=>x.slice(0,3))});
 mkdirSync(out,{recursive:true});
 for(const [id,data] of Object.entries(shards))writeFileSync(`${out}/${id}.json`,JSON.stringify(data));
 const api=Array.from({length:IPA_SHARDS},()=>({}));
 for(const line of readFileSync(new URL('phonetique.tsv',import.meta.url),'utf8').trim().split('\n')){const [w,ipa]=line.split('\t');api[parseInt(ipaShardOf(w),16)][w]=ipa;}
 mkdirSync(out+'/api',{recursive:true});
 api.forEach((data,i)=>writeFileSync(`${out}/api/${i.toString(16).padStart(2,'0')}.json`,JSON.stringify(data)));
 for(const f of ['NOTICE.txt','CC-BY-SA-4.0.txt'])copyFileSync(from+'/'+f,out+'/'+f);
 return words.size;
}
