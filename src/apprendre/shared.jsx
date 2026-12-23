import React from 'react';
import {LEVELS,LEVEL_GUIDE} from '../learn-data.js';
import {bookHref} from '../mots.jsx';

export function LevelPicker({level,setLevel}){
 const i=LEVELS.indexOf(level);
 return <div className="ap-levels">
  <p>{i<0?'选一下我的水平，推荐会更准':`${LEVEL_GUIDE[i][0]}：${LEVEL_GUIDE[i][1]}`}</p>
  <div role="group" aria-label="我的水平">{LEVELS.map((l,n)=><button key={l} type="button" className="hand" title={LEVEL_GUIDE[n].join('：')} aria-pressed={l===level} onClick={()=>setLevel(l===level?'':l)}>{l}</button>)}</div>
 </div>;
}
export const startLabel=home=>home.resumed?'接着上次练':'开始背单词';
export const WordStats=({home})=><p className="ap-stats">
 <a href={bookHref('revision')}><b>{home.due}</b> 今日复习</a><a href={bookHref('erreurs')}><b>{home.errors}</b> 错词</a><a href="#/apprendre/vocabulaire"><b>{home.known}</b> 已掌握</a>
</p>;
