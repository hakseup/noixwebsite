// 版本 J：左边一张单词大卡，右边三张横卡。
import React from 'react';
import {Head,Next,Photo,Say,WordActions,sections} from './shared.jsx';

export function Colonnes({home}){
 const {words,others}=sections(home);
 return <div className="wrap ap-home ap-j">
  <section className="ap-card main"><Photo s={words} className="framed"/><Say s={words}/><Head s={words} tone="orange"/><p className="ap-desc">{words.desc}</p><WordActions s={words}/></section>
  <div className="ap-j-side">{others.map(s=><section key={s.id} className="ap-card"><div><Head s={s} tone="green"/><Say s={s}/><Next s={s}/></div><Photo s={s}/></section>)}</div>
 </div>;
}
