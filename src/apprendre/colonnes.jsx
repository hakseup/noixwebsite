// 版本 L：左边一张单词大卡，右边三张小卡。
import React from 'react';
import {Head,Next,Say,Word,WordActions,sections} from './shared.jsx';

export function Colonnes({home}){
 const {words,others}=sections(home);
 return <div className="wrap ap-home ap-l">
  <section className="ap-card main"><Head s={words} tone="orange"/><Word key={words.start} words={words.list}/>
   <ul className="ap-list">{words.list.slice(1,4).map(w=><li key={w.id}><span lang="fr">{w.fr}</span><span>{w.zh}</span></li>)}</ul>
   <WordActions s={words}/></section>
  <div className="ap-l-side">{others.map(s=><section key={s.id} className="ap-card"><Head s={s} tone="green"/><Say s={s}/><Next s={s}/></section>)}</div>
 </div>;
}
