import React,{useState} from 'react';
import {ArrowRight,RotateCw,Volume2} from 'lucide-react';
import {canSpeak,sayWord} from '../speech.js';
import {LEVELS,LEVEL_GUIDE} from '../learn-data.js';
import {Ipa,Phrase} from '../mots-note.jsx';

export function LevelPicker({level,setLevel}){
 const i=LEVELS.indexOf(level);
 return <div className="ap-levels">
  <p>{i<0?'选一下我的水平，推荐会更准':`${LEVEL_GUIDE[i][0]}：${LEVEL_GUIDE[i][1]}`}</p>
  <div role="group" aria-label="我的水平">{LEVELS.map((l,n)=><button key={l} type="button" className="hand" title={LEVEL_GUIDE[n].join('：')} aria-pressed={l===level} onClick={()=>setLevel(l===level?'':l)}>{l}</button>)}</div>
 </div>;
}
// 三条线各用一句手写的法语说明在学什么，关键处像老师批改那样用笔标一下。
const CIRCLE='M52 4C24 2 4 9 4 20c0 12 20 17 48 16 27-1 44-7 44-17C96 8 76 3 44 6',LINE='M2 9c18-5 34 3 50-1 16-3 30 2 46-2',ARC='M4 3c14 13 76 14 92 0';
const Pen=({d,className,children})=><span className={'ap-pen '+className}>{children}<svg viewBox={d===CIRCLE?'0 0 100 40':'0 0 100 14'} preserveAspectRatio="none" aria-hidden="true"><path d={d}/></svg></span>;
const NOTES={
 grammaire:[<>de + le = <Pen d={CIRCLE} className="circle">du</Pen></>,'介词和冠词缩成一个词'],
 conjugaison:[<>je prends, nous <Pen d={LINE} className="line">prenons</Pen></>,'人称变了，词干也跟着变'],
 phonetique:[<>le<Pen d={ARC} className="arc">s a</Pen>mis</>,'两个词连起来读，中间多出一个 [z]'],
};
export function sections(home){
 const {book}=home;
 return {
  words:{fr:'Vocabulaire',zh:'单词',href:'#/apprendre/vocabulaire',done:home.known,total:home.total,due:home.due,
   desc:'听写、默写、看词选义，按水平或主题挑一本词书慢慢背。',go:home.resumed||home.known?'接着背':'开始背',next:book.zh+(book.unit?`，第 ${book.unit} 组`:''),start:book.start,list:book.words},
  others:home.tracks.map(t=>({say:NOTES[t.id][0],note:NOTES[t.id][1],groups:t.groups,id:t.id,fr:t.fr,zh:t.zh,href:t.href,done:t.done,total:t.total,next:t.next?'下一课：'+t.next.zh:'已全部学完',start:t.next?.href||t.href})),
 };
}
export const Say=({s})=><div className="ap-say"><p className="hand" lang="fr">{s.say}</p><small>{s.note}</small></div>;
// 正在背的这一组里的一个词，和首页「今日一词」同样的写法，可以听、可以换。
export function Word({words}){
 const [i,setI]=useState(0),word=words[i%words.length];
 return <div className="ap-word">
  <p className="hand" lang="fr">{word.fr}</p>
  <p className="ap-word-sound"><Ipa word={word}/> {word.pos}</p>
  <p className="ap-word-zh">{word.zh}</p>
  <Phrase word={word}/>
  <div>{canSpeak()&&<button type="button" onClick={()=>sayWord(word.fr)}><Volume2 size={16}/> 听发音</button>}<button type="button" onClick={()=>setI(n=>n+1)}><RotateCw size={15}/> 换一个</button></div>
 </div>;
}
export const Head=({s,tone})=><div className="ap-head"><p className={'hand '+tone}>{s.fr}</p><a href={s.href}><h2>{s.zh}</h2></a><small>{s.done} / {s.total}</small></div>;
export const Next=({s})=><a className="ap-next" href={s.start}><span>{s.next}</span><ArrowRight size={16}/></a>;
export const WordActions=({s})=><div className="ap-actions"><a className="news-btn dark" href={s.start}>{s.go} <ArrowRight size={14}/></a>{s.due>0&&<a className="news-btn" href="#/apprendre/vocabulaire/revision">今天复习 {s.due} 个</a>}<span>{s.next}</span></div>;
