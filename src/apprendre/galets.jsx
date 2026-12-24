// 「踏脚石」：四块慢慢浮动的圆石头，单词是第一块，也是最大的一块。点开一块，它会长大并露出里面的内容。
import React,{useEffect,useRef,useState} from 'react';
import {ArrowRight,X} from 'lucide-react';
import {MODES} from '../mots-core.js';

// 石头上轮流出现的法语小例子，橙色的字母就是这门课要学的地方。
const SAYS={
 vocabulaire:[<><em>la</em> noix</>,<><em>le</em> métro</>,<><em>la</em> pluie</>,<><em>un</em> billet</>,<><em>le</em> pain</>],
 grammaire:[<>de + le = <em>du</em></>,<>je <em>ne</em> sais <em>pas</em></>,<><em>plus</em> grand <em>que</em></>,<>que tu <em>viennes</em></>],
 conjugaison:[<>nous parl<em>ons</em></>,<>vous all<em>ez</em></>,<>je <em>suis</em></>,<>ils viend<em>ront</em></>],
 phonetique:[<>le<em>s a</em>mis</>,<>t<em>u</em> ≠ t<em>ou</em>t</>,<><em>un</em> b<em>on</em> v<em>in</em></>],
};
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
   const isOpen=s.id===open,says=SAYS[s.id],turn=turnOf(n)%says.length;
   return <section key={s.id} className={'ap-stone'+(isOpen?' is-open':'')} data-n={n+1} data-slot={open?isOpen?'open':rest.indexOf(s)+1:undefined}>
    <div className="ap-float"><div className="ap-shape"/>
     <button type="button" className="ap-face" aria-expanded={isOpen} aria-controls={'ap-in-'+s.id} onClick={()=>setOpen(isOpen?null:s.id)}>
      <h2>{s.zh}</h2><span key={turn} className="hand" lang="fr">{says[turn]}</span><small>{s.teaser}</small>
      {isOpen&&<X className="ap-x" size={20} aria-label="收起"/>}
     </button>
     <div className="ap-in" id={'ap-in-'+s.id} hidden={!isOpen}>{isOpen&&(s.track?<Lessons track={s.track}/>:<Words home={home} mots={mots}/>)}</div>
    </div>
   </section>;
  })}
 </div>;
}
