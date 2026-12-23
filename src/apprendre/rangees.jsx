// 版本 M：上面一张单词横卡，下面三张小卡，每张列出前几章。
import React from 'react';
import {Head,Next,Say,Word,WordActions,sections} from './shared.jsx';

export function Rangees({home}){
 const {words,others}=sections(home);
 return <div className="wrap ap-home ap-m">
  <section className="ap-card main"><div><Head s={words} tone="orange"/><p className="ap-desc">{words.desc}</p><WordActions s={words}/></div><Word key={words.start} words={words.list}/></section>
  <div className="ap-m-row">{others.map(s=><section key={s.id} className="ap-card"><Head s={s} tone="green"/><Say s={s}/>
   <ul className="ap-chapters">{s.groups.slice(0,2).map(g=><li key={g.id}><a href={g.href}>{g.zh}<small>{g.done} / {g.items.length}</small></a></li>)}</ul>
   <Next s={s}/></section>)}</div>
 </div>;
}
