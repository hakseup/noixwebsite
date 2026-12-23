// 版本 H「目录」：像书的目录一样只有四行，中间那排小圆点同时就是学习进度。
import React from 'react';
import {ArrowRight} from 'lucide-react';
import {sections} from './shared.jsx';

const DOTS=30;
export function Sommaire({home}){
 return <div className="wrap ap-home"><section className="ap-h">
  {home.due>0&&<a className="ap-ribbon" href="#/apprendre/vocabulaire/revision"><b>{home.due}</b>今天<br/>复习</a>}
  <ol>{sections(home).map(s=>{const on=s.done?Math.max(1,Math.round(s.done/s.total*DOTS)):0;return <li key={s.id}>
   <a className="ap-h-line" href={s.href}><b className="hand">{s.fr}</b><h2>{s.zh}</h2>
    <span className="ap-dots" aria-hidden="true">{Array.from({length:DOTS},(_,i)=><i key={i} className={i<on?'on':''}/>)}</span>
    <small>{s.done} / {s.total}</small></a>
   <a className="ap-next" href={s.next.href}><span>{s.next.label}：{s.next.text}</span><ArrowRight size={16}/></a>
  </li>;})}</ol>
 </section></div>;
}
