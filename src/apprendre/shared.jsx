import React from 'react';
import {LEVELS,LEVEL_GUIDE} from '../learn-data.js';

export function LevelPicker({level,setLevel}){
 const i=LEVELS.indexOf(level);
 return <div className="ap-levels">
  <p>{i<0?'选一下我的水平，推荐会更准':`${LEVEL_GUIDE[i][0]}：${LEVEL_GUIDE[i][1]}`}</p>
  <div role="group" aria-label="我的水平">{LEVELS.map((l,n)=><button key={l} type="button" className="hand" title={LEVEL_GUIDE[n].join('：')} aria-pressed={l===level} onClick={()=>setLevel(l===level?'':l)}>{l}</button>)}</div>
 </div>;
}
// 四个板块用同一种写法，单词排第一。
export function sections(home){
 const {book}=home;
 return [
  {id:'vocabulaire',fr:'Vocabulaire',zh:'单词',href:'#/apprendre/vocabulaire',done:home.known,total:home.total,unit:'个词',
   next:{label:home.resumed?'接着练':'接着背',text:book.zh+(book.unit?`，第 ${book.unit} 组`:''),href:book.start},due:home.due},
  ...home.tracks.map(t=>({id:t.id,fr:t.fr,zh:t.zh,href:t.href,done:t.done,total:t.total,unit:t.unit,next:t.next?{label:'下一课',text:t.next.zh,href:t.next.href}:{label:'已学完',text:'回头看看',href:t.href}})),
 ];
}
export const Due=({n})=>n>0&&<a className="ap-due" href="#/apprendre/vocabulaire/revision">今天复习 {n} 个</a>;
