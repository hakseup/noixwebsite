// 版本 K：上面一张单词横卡，下面三张照片小卡。
import React from 'react';
import {Head,Next,Photo,Say,WordActions,sections} from './shared.jsx';

export function Rangees({home}){
 const {words,others}=sections(home);
 return <div className="wrap ap-home ap-k">
  <section className="ap-card main"><div><Head s={words} tone="orange"/><p className="ap-desc">{words.desc}</p><Say s={words}/><WordActions s={words}/></div><Photo s={words} className="framed"/></section>
  <div className="ap-k-row">{others.map(s=><section key={s.id} className="ap-card"><Photo s={s}/><Head s={s} tone="green"/><Say s={s}/><Next s={s}/></section>)}</div>
 </div>;
}
