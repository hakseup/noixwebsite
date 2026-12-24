// 「踏脚石」：小核桃沿着溪里的石头一步一步跳。它落到哪块，哪块就微微下沉、荡开水波，并换一个例子；点开一块看里面的内容。
import React,{useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {X} from 'lucide-react';
import {Lessons,Words,calm} from './shared.jsx';
import {PEBBLES,SMALL} from './pebbles.js';

// 每块石头上轮流演示一点真实内容，橙色的字母就是这门课要学的地方。
const FORMULAS=[['de + le =','du'],['à + le =','au'],['de + les =','des'],['si + il =','s’il']];
const VERB=[['je','e'],['tu','es'],['nous','ons'],['vous','ez'],['ils','ent']];
const LINKS=[['le','s a','mis'],['vou','s a','vez'],['u','n a','mi']];
const Word=({fr})=>{const [,article,noun]=/^(les? |la |une? |des |l’)?(.*)$/.exec(fr);return <>{article&&<em>{article}</em>}{noun}</>;};
const SAYS={
 vocabulaire:(n,words)=><span className="ap-word" key={n}><Word fr={words[n%words.length].fr}/></span>,
 grammaire:n=>{const [sum,result]=FORMULAS[n%FORMULAS.length];return <span className="ap-sum" key={n}>{sum} <em>{result}</em></span>;},
 conjugaison:n=>{const [who,end]=VERB[n%VERB.length];return <span className="ap-verb"><i key={'q'+n}>{who}</i> parl<em key={'e'+n}>{end}</em></span>;},
 phonetique:n=>{const [a,b,c]=LINKS[n%LINKS.length];return <span className="ap-link" key={n}>{a}<em>{b}<svg viewBox="0 0 40 12" preserveAspectRatio="none" aria-hidden="true"><path d="M3 2Q20 16 37 2" pathLength="1"/></svg></em>{c}</span>;},
};
const ROUTE=[0,1,2,3,2,1];
// 小石子的位置（百分比）和宽度，每颗上面是一本主题词书里的词。
const GRAVEL=[[1.5,19,8.6],[13,8,9.6],[26.5,14,8.2],[38.5,20,8.8],[37.5,84,8.2],[70,82,9.2],[81,76,8.2],[91.5,83,7.4],[91,10,7.8]];

function Pebble({d,specks=[],depth=20}){
 return <svg className="ap-rock" viewBox="0 0 400 260" preserveAspectRatio="none" aria-hidden="true">
  <path className="r-shade" d={d} transform={`translate(6 ${depth+12})`}/>
  <path className="r-wet" d={d} transform={`translate(-6 ${depth-6}) scale(1.03 1.05)`}/>
  <path className="r-side" d={d} transform={`translate(0 ${depth})`}/>
  <path className="r-top" d={d}/><path className="r-light" d={d}/>
  {specks.map(([x,y,r],i)=><ellipse key={i} className="r-speck" cx={x} cy={y} rx={r*1.3} ry={r}/>)}
 </svg>;
}
const Rings=({n})=><i className="ap-rings" key={n} aria-hidden="true"><b/><b/><b/></i>;
const Walnut=()=><svg viewBox="0 0 64 70" aria-hidden="true">
 <g className="w-feet" fill="none" stroke="#4a2f22" strokeWidth="3" strokeLinecap="round"><path d="M25 56v9h-5"/><path d="M39 56v9h5"/></g>
 <path d="M32 5C44 3 58 14 58 32C58 49 46 59 32 59S6 49 6 32C6 14 20 3 32 5Z" fill="#c98f5c" stroke="#4a2f22" strokeWidth="2.6"/>
 <path d="M32 5C44 3 58 14 58 32C58 49 46 59 32 59C44 50 46 20 32 5Z" fill="#a9703f" opacity=".5"/>
 <g fill="none" stroke="#7a4c2b" strokeWidth="2" strokeLinecap="round"><path d="M32 6Q29 12 32 17"/><path d="M17 15Q22 19 18 25"/><path d="M45 14Q41 19 46 24"/><path d="M12 38Q17 42 15 47"/><path d="M50 37Q46 42 49 46"/><path d="M27 54Q32 51 37 54"/></g>
 <circle cx="25" cy="33" r="2.8" fill="#2b1b13"/><circle cx="39" cy="33" r="2.8" fill="#2b1b13"/><path d="M28 40Q32 44 36 40" fill="none" stroke="#2b1b13" strokeWidth="2.2" strokeLinecap="round"/>
 <path d="M33 5Q34 -1 41 1Q40 7 33 5Z" fill="#4f9a6d" stroke="#2f6b49" strokeWidth="1.4"/>
</svg>;

export function Galets({home,mots}){
 const [open,setOpen]=useState(null),[at,setAt]=useState(0),[counts,setCounts]=useState([0,0,0,0]),[seat,setSeat]=useState(null),[hold,setHold]=useState(false);
 const stage=useRef(null),step=useRef(0);
 // 从每本主题词书里取几个短词，第一个是我们的「核桃」。
 const words=useMemo(()=>[{fr:'la noix',zh:'核桃'},...[0,1,2].flatMap(n=>home.themes.map(b=>b.items.filter(w=>/^(les?|la|une?) \S{3,7}$/.test(w.fr))[n]).filter(Boolean))],[]);
 const stones=[{id:'vocabulaire',zh:'单词'},...home.tracks.map(t=>({id:t.id,zh:t.zh,track:t}))];
 const hop=n=>{setAt(n);setTimeout(()=>setCounts(c=>c.map((v,i)=>i===n?v+1:v)),calm()?0:560);};
 useEffect(()=>{
  if(open||hold||calm())return;
  const timer=setInterval(()=>{if(document.hidden)return;step.current=(step.current+1)%ROUTE.length;hop(ROUTE[step.current]);},2700);
  return()=>clearInterval(timer);
 },[open,hold]);
 // 小核桃站在当前石头的上沿。
 useLayoutEffect(()=>{
  const place=()=>{const el=stage.current?.querySelector(`[data-n="${at+1}"]`);if(!el)return;
   // 沿轮廓找到偏右一点的最高处。
   const line=el.querySelector('.r-top'),all=line.getTotalLength(),x0=open?318:300;let y=260;
   for(let i=0;i<160;i++){const p=line.getPointAtLength(all*i/160);if(Math.abs(p.x-x0)<9)y=Math.min(y,p.y);}
   setSeat({left:el.offsetLeft+el.offsetWidth*x0/400,top:el.offsetTop+el.offsetHeight*y/260+7});};
  place();const later=setTimeout(place,620);window.addEventListener('resize',place);
  return()=>{clearTimeout(later);window.removeEventListener('resize',place);};
 },[at,open]);
 useEffect(()=>{
  if(!open)return;
  const key=e=>e.key==='Escape'&&setOpen(null);window.addEventListener('keydown',key);
  const timer=setTimeout(()=>stage.current?.querySelector('.is-open')?.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'}),620);
  return()=>{window.removeEventListener('keydown',key);clearTimeout(timer);};
 },[open]);
 const visit=n=>{if(!open&&at!==n){step.current=ROUTE.indexOf(n);hop(n);}};
 const toggle=(s,n)=>{setOpen(open===s.id?null:s.id);if(at!==n)hop(n);};
 const rest=stones.filter(s=>s.id!==open);
 return <div className="ap-river">
  <svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true"><defs><radialGradient id="ap-light" cx=".32" cy=".18" r=".95"><stop offset="0" stopColor="#fff" stopOpacity=".62"/><stop offset=".45" stopColor="#fff" stopOpacity=".12"/><stop offset=".72" stopColor="#6d4a3a" stopOpacity="0"/><stop offset="1" stopColor="#6d4a3a" stopOpacity=".2"/></radialGradient></defs></svg>
  <svg className="ap-shore" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path className="s-foam" d="M0 0H1440V34C1330 62 1240 30 1120 40C980 52 900 66 760 46C640 30 560 34 430 50C300 66 190 28 0 48Z"/><path className="s-bank" d="M0 0H1440V22C1330 50 1240 18 1120 28C980 40 900 54 760 34C640 18 560 22 430 38C300 54 190 16 0 36Z"/></svg>
  <div className="ap-glints" aria-hidden="true">{[[8,30],[33,40],[62,22],[88,44],[47,88],[17,94],[76,66],[95,70],[60,50]].map(([x,y],i)=><i key={i} style={{left:x+'%',top:y+'%',animationDelay:-i*1.7+'s',width:40+i%4*22}}/>)}</div>
  <div className={'wrap ap-o'+(open?' has-open':'')} ref={stage} onClick={e=>{if(e.target===e.currentTarget)setOpen(null);}}>
   {GRAVEL.map(([x,y,w],i)=>{const b=home.themes[i*2%home.themes.length],word=words.find(v=>b.items.includes(v))||b.items[0];
    return <a key={b.id} className="ap-gravel" href={b.href} title={'主题词书：'+b.zh} tabIndex={open?-1:undefined} style={{left:x+'%',top:y+'%',width:w+'%'}}><Pebble d={SMALL[i%3]} depth={16}/><span className="hand" lang="fr">{word.fr}</span></a>;})}
   {stones.map((s,n)=>{const isOpen=s.id===open;
    return <section key={s.id} className={'ap-stone'+(isOpen?' is-open':'')} data-n={n+1} data-slot={open?isOpen?'open':rest.indexOf(s)+1:undefined} onPointerEnter={e=>{if(e.pointerType==='mouse'){setHold(true);visit(n);}}} onPointerLeave={()=>setHold(false)}>
     {counts[n]>0&&<Rings key={counts[n]} n={counts[n]}/>}
     <div className={'ap-dip'+(counts[n]?' dip-'+counts[n]%2:'')}><Pebble {...PEBBLES[n]} depth={isOpen?9:20}/>
      <button type="button" className="ap-face" aria-expanded={isOpen} aria-controls={'ap-in-'+s.id} onClick={()=>toggle(s,n)}>
       <h2>{s.zh}</h2><span className="hand ap-say" lang="fr">{SAYS[s.id](counts[n],words)}</span>{!s.track&&!open&&<span className="ap-zh" key={counts[n]}>{words[counts[n]%words.length].zh.split(/[；，]/)[0]}</span>}
       {isOpen&&<X className="ap-x" size={20} aria-label="收起"/>}
      </button>
      <div className="ap-in" id={'ap-in-'+s.id} hidden={!isOpen}>{isOpen&&(s.track?<Lessons track={s.track}/>:<Words home={home} mots={mots}/>)}</div>
     </div>
    </section>;})}
   {seat&&<div className="ap-walnut" style={seat}><div key={at} className="ap-hop"><Walnut/></div></div>}
  </div>
 </div>;
}
