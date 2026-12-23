// 版本 G「小例子」：四张一样大的卡，每张用一个法语小例子把这门课讲明白，关键处用橙色笔标出来。
import React,{useEffect,useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {Due,sections} from './shared.jsx';

const FORMS=[['je','e'],['tu','es'],['elle','e'],['nous','ons'],['vous','ez'],['ils','ent']];
function Parler(){
 const [i,setI]=useState(0);
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const timer=setInterval(()=>setI(n=>(n+1)%FORMS.length),1800);return()=>clearInterval(timer);
 },[]);
 return <><small>{FORMS[i][0]}</small> parl<em className="ap-end" key={i}>{FORMS[i][1]}</em></>;
}
const EXAMPLES={
 vocabulaire:<span className="ap-noun"><em>la</em> noix<span lang="zh">胡桃</span></span>,
 grammaire:<>petit<em className="ap-add">e<svg viewBox="0 0 30 14" aria-hidden="true"><path d="M3 12 15 3l12 9"/></svg></em></>,
 conjugaison:<Parler/>,
 phonetique:<span className="ap-liaison">les<i> </i>amis<svg viewBox="0 0 60 20" aria-hidden="true"><path d="M4 4c12 15 40 16 52 0"/></svg><em>z</em></span>,
};
export function Exemples({home}){
 return <div className="wrap ap-home ap-g">{sections(home).map(s=><section key={s.id}>
  <a className="ap-g-main" href={s.href}>
   <span className="ap-g-head"><h2>{s.zh}</h2><small>{s.done} / {s.total}</small></span>
   <span className="ap-g-word" lang="fr" aria-hidden="true">{EXAMPLES[s.id]}</span>
  </a>
  <p><a className="ap-next" href={s.next.href}><span>{s.next.label}：{s.next.text}</span><ArrowRight size={16}/></a><Due n={s.due}/></p>
 </section>)}</div>;
}
