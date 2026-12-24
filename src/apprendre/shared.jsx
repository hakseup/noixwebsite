import React from 'react';
import {LEVELS,LEVEL_GUIDE} from '../learn-data.js';

export function LevelPicker({level,setLevel}){
 return <div className="ap-levels"><span>我的水平</span><div role="group" aria-label="我的水平">{LEVELS.map((l,n)=><button key={l} type="button" className="hand" title={LEVEL_GUIDE[n].join('：')} aria-pressed={l===level} onClick={()=>setLevel(l===level?'':l)}>{l}</button>)}</div></div>;
}
// 每个板块只留名称和一个法语小例子，橙色的几个字母就是这门课要学的地方。
const SAYS={
 vocabulaire:<><em>la</em> noix</>,
 grammaire:<>de + le = <em>du</em></>,
 conjugaison:<>nous parl<em>ons</em></>,
 phonetique:<>le<em>s a</em>mis</>,
};
export const sections=home=>[
 {id:'vocabulaire',zh:'单词',say:SAYS.vocabulaire,href:'#/apprendre/vocabulaire',start:home.book.start,due:home.due},
 ...home.tracks.map(t=>({id:t.id,zh:t.zh,say:SAYS[t.id],href:t.href,start:t.next?.href||t.href})),
];
export const Due=({n})=>n>0&&<a className="ap-due" href="#/apprendre/vocabulaire/revision">今天复习 {n} 个</a>;
