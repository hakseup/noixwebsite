// 版本 I「邮票」：四枚小邮票，面值是内容数量；学过的板块会盖上邮戳。
import React from 'react';
import {ArrowRight} from 'lucide-react';
import {Due,sections} from './shared.jsx';

const DRAWINGS={
 // 梨和它的名牌
 vocabulaire:<><path className="fill" d="M70 38c11 0 13 12 16 22 4 12 15 18 15 34 0 19-14 30-31 30S39 113 39 94c0-16 11-22 15-34 3-10 5-22 16-22Z"/><path d="M70 38c0-9 2-15 7-20M72 27c8-9 19-9 25-5-6 8-16 10-25 5M50 92c0 8 4 14 10 17"/><path className="paper" d="m92 66 11-9h38v22h-38l-11-11Z"/><circle cx="103" cy="68" r="1.8"/><text x="123" y="73">poire</text></>,
 // 天平：le 和 la
 grammaire:<><path d="M80 30v86M56 118h48M36 48l88-10"/><circle className="fill" cx="80" cy="30" r="6"/><path d="M36 48 22 82M36 48l14 34M124 38l-14 34M124 38l14 34"/><path className="fill" d="M18 82h36c-2 11-9 16-18 16s-16-5-18-16ZM106 72h36c-2 11-9 16-18 16s-16-5-18-16Z"/><text x="36" y="77">le</text><text x="124" y="67">la</text></>,
 // 钟面：人称代替钟点
 conjugaison:<><circle className="fill" cx="80" cy="74" r="47"/><circle className="paper" cx="80" cy="74" r="38"/><path d="M80 74V55M80 74l15 9M62 118l-7 9M98 118l7 9"/><circle cx="80" cy="74" r="2.5"/><text x="80" y="50">je</text><text x="105" y="67">tu</text><text x="99" y="100">il</text><text x="69" y="100">nous</text><text x="59" y="75">vous</text></>,
 // 会说 cocorico 的嘴
 phonetique:<><path className="fill" d="M30 78c14-18 28-27 39-27 5 0 8 4 11 4s6-4 11-4c11 0 25 9 39 27-14 22-31 33-50 33S44 100 30 78Z"/><path className="paper" d="M42 78c13-7 25-10 38-10s25 3 38 10c-12 9-24 13-38 13s-26-4-38-13Z"/><path d="M118 44c5-3 8-7 9-13M128 53c9-4 14-11 16-20"/><text x="66" y="38">oh là là</text></>,
};
export function Timbres({home}){
 const date=new Date(),day=date.toLocaleDateString('fr-FR',{day:'numeric',month:'short'}).toUpperCase();
 return <div className="wrap ap-home ap-i">{sections(home).map(s=><section key={s.id}>
  <a className="ap-stamp" href={s.href} aria-label={s.zh}>
   <span className="ap-stamp-in">
    <span className="ap-stamp-top"><b>{s.total}</b><span className="hand">{s.fr}</span></span>
    <svg viewBox="0 0 160 136" aria-hidden="true">{DRAWINGS[s.id]}</svg>
   </span>
   {s.done>0&&<svg className="ap-mark" viewBox="0 0 150 84" aria-hidden="true"><circle cx="42" cy="42" r="38"/><circle cx="42" cy="42" r="27"/><text x="42" y="39">{day}</text><text x="42" y="52">NOIX</text><path d="M80 24q9-7 17 0t17 0 17 0 17 0M82 42q9-7 17 0t17 0 17 0 15 0M80 60q9-7 17 0t17 0 17 0 17 0"/></svg>}
  </a>
  <div className="ap-i-head"><h2>{s.zh}</h2><small>{s.done?`已学 ${s.done}`:'还没开始'}</small></div>
  <a className="ap-next" href={s.next.href}><span>{s.next.label}：{s.next.text}</span><ArrowRight size={16}/></a>
  <Due n={s.due}/>
 </section>)}</div>;
}
