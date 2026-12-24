import React from 'react';
import {ArrowRight} from 'lucide-react';
import {MODES} from '../mots-core.js';
import {LEVELS,LEVEL_GUIDE} from '../learn-data.js';

export function LevelPicker({level,setLevel}){
 return <div className="ap-levels"><span>我的水平</span><div role="group" aria-label="我的水平">{LEVELS.map((l,n)=><button key={l} type="button" className="hand" title={LEVEL_GUIDE[n].join('：')} aria-pressed={l===level} onClick={()=>setLevel(l===level?'':l)}>{l}</button>)}</div></div>;
}
export function Words({home,mots}){
 const {book}=home;
 return <>
  <p>每个词都有音标、例句和发音</p>
  <ul className="ap-in-modes">{MODES.map(m=><li key={m.id}><a href={book.start} title={m.desc} onClick={()=>mots.set({mode:m.id})}>{m.zh}</a></li>)}</ul>
  <ul className="ap-in-levels">{home.levels.map(b=><li key={b.id}><a href={b.href}><b className="hand">{b.id.toUpperCase()}</b><small>{b.items.length} 词</small></a></li>)}</ul>
  <div className="ap-in-go"><a className="ap-go" href={book.start}>{home.resumed?'接着练':'开始'} <ArrowRight size={17}/></a>
   {home.due>0&&<a href="#/apprendre/vocabulaire/revision">今天复习 {home.due} 个</a>}
   <a href="#/apprendre/vocabulaire">{home.themes.length} 个主题词书</a></div>
 </>;
}
export function Lessons({track}){
 // 章节多的列章节，内容少的直接列出每一课。
 const chapters=track.total>8;
 const list=chapters?track.groups.map(g=>({key:g.id,zh:g.zh,note:g.items.length+' 课',href:g.href}))
  :track.groups.flatMap(g=>g.items.map(i=>({key:i.id,zh:i.zh,note:i.level,href:g.href+'/'+i.id})));
 return <>
  <p>每一课都有讲解和例句</p>
  <ul className="ap-in-list">{list.map(x=><li key={x.key}><a href={x.href}>{x.zh}<small>{x.note}</small></a></li>)}</ul>
  <div className="ap-in-go"><a className="ap-go" href={track.next?.href||track.href}>{track.done?'接着学':'开始'} <ArrowRight size={17}/></a><a href={track.href}>查看全部</a></div>
 </>;
}
export const calm=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
