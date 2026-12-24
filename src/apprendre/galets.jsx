// 「踏脚石」：四块慢慢浮动的圆石头，单词是第一块，也是最大的一块。点开一块，它会长大并露出里面的内容。
import React,{useEffect,useMemo,useRef,useState} from 'react';
import {ArrowRight,X} from 'lucide-react';
import {MODES} from '../mots-core.js';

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
// 单词石头里飘过的真实单词：位置固定，每飘完一次换一个词。
const SPOTS=[[27,13],[55,8],[76,20],[9,35],[83,43],[10,62],[79,68],[27,80],[55,86]];
function Drift({words}){
 const [shown,setShown]=useState(()=>SPOTS.map((_,i)=>i+3));
 return <div className="ap-drift" aria-hidden="true">{SPOTS.map(([x,y],i)=><span key={i} className="hand" lang="fr" style={{left:x+'%',top:y+'%',animationDelay:-i*2.3+'s'}}
  onAnimationIteration={()=>setShown(list=>list.map((w,k)=>k===i?w+SPOTS.length:w))}>{words[shown[i]%words.length].fr}</span>)}</div>;
}
const TEASERS={grammaire:'从冠词到虚拟式',conjugaison:'从 être 到 venir',phonetique:'从元音到联诵'};
const calm=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 每隔一会儿只换一块石头上的例子，点开或系统要求减少动态时停下。
function useTurns(count,paused){
 const [turn,setTurn]=useState(0);
 useEffect(()=>{
  if(paused||calm())return;
  const timer=setInterval(()=>{if(!document.hidden)setTurn(t=>t+1);},2200);
  return()=>clearInterval(timer);
 },[paused]);
 return n=>Math.floor((turn+count-1-n)/count);
}

function Words({home,mots}){
 const {book}=home;
 return <>
  <p>每个词都有音标、例句和发音</p>
  <ul className="ap-in-modes">{MODES.map(m=><li key={m.id}><a href={book.start} title={m.desc} onClick={()=>mots.set({mode:m.id})}>{m.zh}</a></li>)}</ul>
  <ul className="ap-in-levels">{home.levels.map(b=><li key={b.id}><a href={b.href}><b className="hand">{b.id.toUpperCase()}</b><small>{b.items.length} 词</small></a></li>)}</ul>
  <div className="ap-in-go"><a className="ap-go" href={book.start}>{home.resumed?'接着练':'开始'} <ArrowRight size={17}/></a>
   {home.due>0&&<a href="#/apprendre/vocabulaire/revision">今天复习 {home.due} 个</a>}
   <a href="#/apprendre/vocabulaire">{home.themes.length} 个主题词书</a></div>
 </>;
}
function Lessons({track}){
 // 章节多的列章节，内容少的直接列出每一课。
 const chapters=track.total>8;
 const list=chapters?track.groups.map(g=>({key:g.id,zh:g.zh,note:g.items.length+' 课',href:g.href}))
  :track.groups.flatMap(g=>g.items.map(i=>({key:i.id,zh:i.zh,note:i.level,href:g.href+'/'+i.id})));
 return <>
  <p>每一课都有讲解和例句</p>
  <ul className="ap-in-list">{list.map(x=><li key={x.key}><a href={x.href}>{x.zh}<small>{x.note}</small></a></li>)}</ul>
  <div className="ap-in-go"><a className="ap-go" href={track.next?.href||track.href}>{track.done?'接着学':'开始'} <ArrowRight size={17}/></a><a href={track.href}>查看全部</a></div>
 </>;
}

export function Galets({home,mots}){
 const [open,setOpen]=useState(null),stage=useRef(null);
 // 从每本主题词书里取几个短词，第一个是我们的「核桃」。
 const words=useMemo(()=>[{fr:'la noix',zh:'核桃'},...[0,1,2].flatMap(n=>home.themes.map(b=>b.items.filter(w=>/^(les?|la|une?) \S{3,7}$/.test(w.fr))[n]).filter(Boolean))],[]);
 const stones=[{id:'vocabulaire',zh:'单词',teaser:`${home.total} 个词，${MODES.length} 种练法`},...home.tracks.map(t=>({id:t.id,zh:t.zh,teaser:TEASERS[t.id],track:t}))];
 const turnOf=useTurns(stones.length,open!==null);
 useEffect(()=>{
  if(!open)return;
  const key=e=>e.key==='Escape'&&setOpen(null);window.addEventListener('keydown',key);
  // 手机上石头是竖着排的，等它长大后再保证整块都看得到。
  const timer=setTimeout(()=>stage.current?.querySelector('.is-open')?.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'}),520);
  return()=>{window.removeEventListener('keydown',key);clearTimeout(timer);};
 },[open]);
 const lean=e=>{
  if(e.pointerType!=='mouse'||calm())return;
  const r=stage.current.getBoundingClientRect();
  stage.current.style.setProperty('--px',((e.clientX-r.left)/r.width-.5).toFixed(3));
  stage.current.style.setProperty('--py',((e.clientY-r.top)/r.height-.5).toFixed(3));
 };
 const rest=stones.filter(s=>s.id!==open);
 return <div className={'wrap ap-o'+(open?' has-open':'')} ref={stage} onPointerMove={lean} onClick={e=>{if(e.target===e.currentTarget)setOpen(null);}}>
  {stones.map((s,n)=>{
   const isOpen=s.id===open,turn=turnOf(n);
   return <section key={s.id} className={'ap-stone'+(isOpen?' is-open':'')} data-n={n+1} data-slot={open?isOpen?'open':rest.indexOf(s)+1:undefined}>
    <div className="ap-float"><div className="ap-shape"/>{!s.track&&!open&&<Drift words={words}/>}
     <button type="button" className="ap-face" aria-expanded={isOpen} aria-controls={'ap-in-'+s.id} onClick={()=>setOpen(isOpen?null:s.id)}>
      <h2>{s.zh}</h2><span className="hand ap-say" lang="fr">{SAYS[s.id](turn,words)}</span>{!s.track&&!open&&<span className="ap-zh" key={turn}>{words[turn%words.length].zh.split(/[；，]/)[0]}</span>}<small>{s.teaser}</small>
      {isOpen&&<X className="ap-x" size={20} aria-label="收起"/>}
     </button>
     <div className="ap-in" id={'ap-in-'+s.id} hidden={!isOpen}>{isOpen&&(s.track?<Lessons track={s.track}/>:<Words home={home} mots={mots}/>)}</div>
    </div>
   </section>;
  })}
 </div>;
}
