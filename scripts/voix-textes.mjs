// 列出网站上所有会被朗读的文本和对应的录音路径，供 scripts/ecoute-tts.py 生成、tests/voix.test.js 检查。
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {clipPath,clipText} from '../apps/shared/voice.js';
import {ARTICLES} from '../src/articles.js';
import {articleTexts} from '../src/article-texts.js';
import {ALL_WORDS,ALL_SENTENCES} from '../src/daily.js';
import {TRACKS} from '../src/learn-data.js';
import {VERBS,formText} from '../src/apprendre/exemples.js';
import {NOTE_BY_THEME,phraseText} from '../src/mots-exemples.js';

export function clips(){
 const out=new Map();
 const add=(text,slow)=>{if(!clipText(text))return;const path=clipPath(text);if(!out.has(path))out.set(path,{path,text:clipText(text),slow});};
 // 单词和短语读慢一点。
 for(const w of ALL_WORDS)add(w.fr,true);
 for(const a of ARTICLES){for(const [fr] of a.vocab||[])add(fr,true);for(const g of Object.values(a.glossary||{}))add(g.fr,true);}
 for(const g of TRACKS.find(t=>t.id==='vocabulaire').groups)for(const i of g.items)add(i.fr,true);
 for(const t of TRACKS)if(t.id!=='vocabulaire')for(const g of t.groups)for(const i of g.items)add(i.example,false);
 for(const v of VERBS)for(const f of v.forms)add(formText(f),true);
 for(const s of ALL_SENTENCES)add(s.fr,false);
 for(const notes of Object.values(NOTE_BY_THEME))for(const n of notes)add(phraseText(n.parts),false);
 for(const a of ARTICLES)if(a.kind!=='ecoute')for(const t of articleTexts(a))add(t,false);
 // 题库词书数量最多，放最后生成。
 for(const bank of ['b2','c1']){
  const {lexicon}=JSON.parse(readFileSync(new URL(`../apps/${bank}/public/content.json`,import.meta.url)));
  for(const words of Object.values(lexicon.books))for(const w of words)add(w,true);
 }
 return [...out.values()];
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)process.stdout.write(JSON.stringify(clips()));
