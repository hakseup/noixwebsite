// 「一句话」：Nous aimons les noix. 这一句里就有四门课，点哪几个字母，右边就换成哪门课的内容。
import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {Lessons,Words,calm} from './shared.jsx';

const WHO=[['Nou','ons'],['Vou','ez'],['Il','ent']],DET=['les','ces','nos','vos'],
 NOUN=[['noix','核桃'],['livres','书'],['films','电影'],['fleurs','花'],['romans','小说'],['fruits','水果'],['trains','火车']];

// 换字时宽度平滑过渡，旧词向上离开，新词从下面进来。
function Roll({text}){
 const inner=useRef(null),[width,setWidth]=useState(null);
 useLayoutEffect(()=>{
  const measure=()=>{const el=inner.current;if(el)setWidth(el.offsetWidth/parseFloat(getComputedStyle(el).fontSize)+'em');};
  measure();document.fonts?.ready.then(measure);
 },[text]);
 return <span className="ph-roll" style={{width}}><span ref={inner} key={text}>{text}</span></span>;
}

export function Phrase({home,mots}){
 const [on,setOn]=useState('vocabulaire'),[turn,setTurn]=useState(0),[hold,setHold]=useState(false);
 useEffect(()=>{
  if(hold||calm())return;
  const timer=setInterval(()=>{if(!document.hidden)setTurn(t=>t+1);},2300);
  return()=>clearInterval(timer);
 },[hold]);
 // 每次只换一处：名词、人称和词尾、限定词，再重画一次联诵。
 const nth=k=>Math.floor((turn+3-k)/4),noun=NOUN[nth(0)%NOUN.length],who=WHO[nth(1)%WHO.length],det=DET[nth(2)%DET.length];
 const part=(id,zh,body)=><button type="button" className="ph-part" data-id={id} aria-pressed={on===id} aria-label={zh} onClick={()=>setOn(id)}>{body}<span className="ph-tag" aria-hidden="true">{zh}</span></button>;
 const track=home.tracks.find(t=>t.id===on);
 return <div className="wrap ph">
  <div className="ph-say hand" lang="fr" role="group" aria-label="句子里的四门课" onPointerEnter={()=>setHold(true)} onPointerLeave={()=>setHold(false)}>
   <p><Roll text={who[0]}/>{part('phonetique','语音发音',<>s a<svg key={nth(3)+who[0]} className="ph-arc" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><path d="M4 3Q50 38 96 3" pathLength="1"/></svg></>)}im{part('conjugaison','动词变位',<Roll text={who[1]}/>)}</p>
   <p>{part('grammaire','语法',<Roll text={det}/>)} {part('vocabulaire','单词',<Roll text={noun[0]}/>)}.</p>
  </div>
  <section className="ph-in" key={on} aria-live="polite">
   <h2>{track?track.zh:'单词'}</h2>
   {track?<Lessons track={track}/>:<Words home={home} mots={mots}/>}
  </section>
 </div>;
}
