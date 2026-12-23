// 长文排版：正文块（小标题、时间线、人数图、实拍、视频……）、文中可点的词和小知识，以及右侧“Outils”工具条和抽屉。
// 文章数据写法见 src/articles/vie-chere.js 顶部说明。普通文章（body 只有 [法语, 中文] 段落）也走这里。
import React,{useEffect,useRef,useState} from 'react';
import {BookOpen,Lightbulb,MessageSquare,Link2,X,Volume2,Plus,Check,Play,ExternalLink} from 'lucide-react';
import {useWordbook,canSpeak as canSay,speak as say} from './wordbook.js';
import {useAccount} from './account.jsx';
import {ART} from './longread-art.js';
import {EXTRA} from './longread-blocks.jsx';

const MARK=/\[\[(.+?)\|(.+?)\]\]|\{\{\?(.+?)\}\}/g;
export const plain=text=>String(text||'').replace(MARK,(m,t)=>t||'');
export const isPara=b=>Array.isArray(b);

// ---------- 文中可点的词 / 小知识圆点 ----------
// 弹出卡片放在所在段落里，按被点的词算位置，保证不超出正文栏。
function place(el){
 const para=el.closest('.article-para'),pr=para.getBoundingClientRect(),rs=el.getClientRects(),r=rs[rs.length-1];
 const w=Math.min(330,pr.width),ax=r.left+Math.min(r.width,24)/2-pr.left;
 const x=Math.max(0,Math.min(ax-36,pr.width-w));
 return {x,y:r.bottom-pr.top+12,ax:Math.max(18,Math.min(ax-x,w-18))};
}
function Inline({text,pi,pop,setPop}){
 const out=[];let last=0,m;MARK.lastIndex=0;
 while((m=MARK.exec(text))){
  if(m.index>last)out.push(text.slice(last,m.index));
  const key=m[2]||m[3],kind=m[2]?'w':'t',id=kind+':'+key,open=pop?.id===id;
  const toggle=e=>{e.stopPropagation();setPop(open?null:{id,kind,key,pi,...place(e.currentTarget)});};
  out.push(kind==='w'
   ?<span key={m.index} role="button" tabIndex={0} className={'lr-w'+(open?' on':'')} aria-expanded={open} onClick={toggle} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle(e);}}}>{m[1]}</span>
   :<button key={m.index} type="button" className="lr-tipdot" aria-label="小知识" aria-expanded={open} onClick={toggle}>?</button>);
  last=m.index+m[0].length;
 }
 if(last<text.length)out.push(text.slice(last));
 return out;
}
function Pop({pop,a,onClose,onTips}){
 const {user}=useAccount(),book=useWordbook(user?.id);
 const style={left:pop.x,top:pop.y,'--ax':pop.ax+'px'};
 if(pop.kind==='t'){
  const tip=a.tips?.[pop.key];if(!tip)return null;
  return <div className="lr-pop tip" style={style} role="dialog" onClick={e=>e.stopPropagation()}>
   <span className="hand lr-pk">Le saviez-vous ?</span><b className="lr-ph">{tip.title}</b><span className="lr-pz">{tip.zh}</span>
   {tip.more&&<span className="lr-pe">{tip.more}</span>}
   <span className="lr-pa"><button type="button" className="lr-chip" onClick={()=>{onClose();onTips();}}>在侧栏查看更多小知识</button></span>
  </div>;
 }
 const entry=a.glossary?.[pop.key];if(!entry)return null;
 const has=book.has(entry.fr);
 return <div className="lr-pop" style={style} role="dialog" onClick={e=>e.stopPropagation()}>
  <span className="hand lr-pk">{entry.kind}</span><b className="lr-ph">{entry.fr}</b><span className="lr-pz">{entry.zh}</span>
  {entry.ex&&<span className="lr-pe">{entry.ex}</span>}
  <span className="lr-pa">
   {has?<a className="lr-chip pri" href="#/favoris"><Check size={13}/> 已在生词本</a>:<button type="button" className="lr-chip pri" onClick={()=>book.add({fr:entry.fr,zh:entry.zh,example:entry.ex?plain(entry.ex):''})}><Plus size={13}/> 生词本</button>}
   {canSay()&&<button type="button" className="lr-chip" onClick={()=>say(entry.fr)}><Volume2 size={13}/> 听</button>}
   <button type="button" className="lr-chip ghost" onClick={onClose}>收起</button>
  </span>
 </div>;
}

// ---------- 正文块 ----------
const DAYS=['L','M','M','J','V','S','D'];
export function Photo({p}){
 if(!p)return null;
 const credit=[p.author&&'摄影：'+p.author,p.license,p.site??'Wikimedia Commons'].filter(Boolean).join(' · ');
 return <figure className="lr-photo">
  <div className="lr-photo-box"><img src={p.src} alt={p.title} loading="lazy" style={{objectPosition:p.pos||'center'}}/>
   {p.tag&&<span className="lr-ptag">{p.tag}</span>}
   <a className="lr-credit" href={p.url} target="_blank" rel="noopener noreferrer">{credit}</a></div>
  <figcaption><b>{p.title}</b>{p.zh}</figcaption>
 </figure>;
}
function Video({v}){
 const [on,setOn]=useState(false);
 const url='https://www.youtube.com/watch?v='+v.yt;
 return <figure className="lr-video">
  <div className="lr-vbox">{on
   ?<iframe src={`https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=fr&hl=fr`} title={v.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>
   :<button type="button" className="lr-vcover" onClick={()=>setOn(true)} aria-label={'播放视频：'+v.title}>
     <img src={`https://i.ytimg.com/vi/${v.yt}/maxresdefault.jpg`} alt="" loading="lazy" onError={e=>{const i=e.currentTarget;if(!i.src.includes('hqdefault'))i.src=`https://i.ytimg.com/vi/${v.yt}/hqdefault.jpg`;}}/>
     <span className="lr-play"><Play size={28} fill="currentColor"/></span>
     {v.dur&&<span className="lr-dur">{v.dur}</span>}
     <span className="lr-vsrc">YouTube · {v.channel}</span>
    </button>}</div>
  <figcaption><b>视频 · {v.title}</b>{v.zh&&<span>{v.zh}</span>}<small>来源：<a href={url} target="_blank" rel="noopener noreferrer">YouTube · {v.channel} <ExternalLink size={11}/></a> · 点击后在本页播放，可在播放器里开法语字幕</small></figcaption>
 </figure>;
}
function Bars({b}){
 const W=760,L=110,MAX=Math.max(...b.rows.map(r=>Math.max(r[2],r[3]||0))),sc=(W-L-140)/MAX,H=20+b.rows.length*58;
 return <div className="lr-panel lr-bars">
  <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={b.label}>{b.rows.map(([d,j,x,y],i)=>{const t=20+i*58;return <g key={d}>
   <text x="0" y={t+16} className="hs" fontSize="19" fill="var(--ink)">{d}</text><text x="0" y={t+36} fontSize="12.5" fill="var(--muted)">{j}</text>
   {y&&<><rect x={L} y={t} width={y*sc} height="20" rx="5" className="org"/><text x={L+y*sc+8} y={t+15} fontSize="13" className="org-t">{y} k · 组织方</text></>}
   <rect x={L} y={t+24} width={x*sc} height="20" rx="5" className="gov"/><text x={L+x*sc+8} y={t+39} fontSize="13.5" fontWeight="700" fill="var(--ink)">{x} k · 内政部</text>
  </g>;})}</svg>
  {b.note&&<p className="lr-note">{b.note}</p>}
 </div>;
}
function Block({b,a,n,pi,ctx}){
 const {bilingual,para,pop,setPop,openTab,onPara}=ctx;
 if(isPara(b))return <div className={'article-para'+(para===pi?' reading':'')+(onPara?' seek':'')} onClick={onPara?()=>onPara(pi):undefined}>
  <p className="serif"><Inline text={b[0]} pi={pi} pop={pop} setPop={setPop}/></p>{bilingual&&<p className="article-zh">{b[1]}</p>}
  {pop?.pi===pi&&<Pop pop={pop} a={a} onClose={()=>setPop(null)} onTips={()=>openTab('tip')}/>}
 </div>;
 switch(b.t){
  case 'h':return <h2 className="lr-h"><span className="lr-num hand">{n}</span><span className="hand lr-hfr">{b.fr}</span><span className="lr-hzh">{b.zh}</span></h2>;
  case 'brief':return <div className="lr-brief"><p className="hand lr-brief-h">En bref · <span>一分钟看懂</span></p>
   {b.items.map(([k,v],i)=><p key={k}><b className="hand">{i+1}</b><span><i>{k}：</i>{v}</span></p>)}</div>;
  case 'compare':return <div className="lr-compare">{b.sides.map(s=><div key={s.fr} className="lr-side" data-tone={s.tone}>
    {s.days.length>0&&<div className="lr-cal">{DAYS.map((d,i)=>s.days.includes(i)?<b key={i}>{d}</b>:<span key={i}>{d}</span>)}</div>}
    <p className="hand lr-side-t">{s.fr}</p><p className="lr-side-zh">{s.zh}</p><ul>{s.items.map(x=><li key={x}>{x}</li>)}</ul></div>)}
   <div className="lr-mid"><span className="hand">{b.mid[0]}</span><small>{b.mid[1]}</small></div></div>;
  case 'timeline':return <div className="lr-tlwrap"><div className="lr-legend">{b.legend.map(([k,z])=><span key={k} className={k}>{z}</span>)}</div>
   <ol className="lr-tl">{b.items.map(([d,k,fr,zh])=><li key={d} className={k}><span className="lr-tl-d hand">{d}</span><span className="lr-tl-dot"/><div><p className="serif">{fr}</p>{bilingual&&<p className="article-zh">{zh}</p>}</div></li>)}</ol></div>;
  case 'bars':return <Bars b={b}/>;
  case 'cards':return <div className="lr-cards">{b.items.map(c=><div key={c.fr} className="lr-card" data-tone={c.tone}>
    <p className="hand lr-card-fr">{c.fr}</p><p className="lr-card-zh">{c.zh}</p>
    <p className="hand lr-card-big">{c.was&&<><s>{c.was}</s> → </>}{c.big}</p><p className="lr-card-note">{c.note}</p></div>)}</div>;
  case 'art':return <figure className="lr-panel lr-art"><div className="lr-art-svg" dangerouslySetInnerHTML={{__html:ART[b.k]}}/><figcaption><b>{b.title}</b>{b.zh}</figcaption></figure>;
  case 'photo':return <Photo p={a.photos?.[b.key]}/>;
  case 'duo':return <div className="lr-duo">{b.items.map(k=><Photo key={k} p={a.photos?.[k]}/>)}</div>;
  case 'video':return <Video v={b}/>;
  default:{const X=EXTRA[b.t];return X?<X b={b} bilingual={bilingual}/>:null;}
 }
}
export function ArticleBody({a,bilingual,para,openTab,onPara}){
 const [pop,setPop]=useState(null);
 useEffect(()=>{
  if(!pop)return;
  const close=()=>setPop(null),esc=e=>{if(e.key==='Escape')close();};
  document.addEventListener('click',close);document.addEventListener('keydown',esc);
  return()=>{document.removeEventListener('click',close);document.removeEventListener('keydown',esc);};
 },[pop]);
 const ctx={bilingual,para,pop,setPop,openTab,onPara};
 let h=0,pi=-1;
 return <div className="article-body">{a.body.map((b,i)=>{
  if(isPara(b))pi++;else if(b.t==='h')h++;
  return <Block key={i} b={b} a={a} n={h} pi={pi} ctx={ctx}/>;
 })}</div>;
}

// ---------- 读后一问 ----------
function Question({a}){
 const key='noix-answer:'+a.id,[text,setText]=useState(()=>{try{return localStorage.getItem(key)||'';}catch{return '';}}),[hint,setHint]=useState(false);
 const save=v=>{setText(v);try{localStorage.setItem(key,v);}catch{/* 存不了就只留在本页 */}};
 return <div className="lr-q">
  <p className="serif lr-q-fr">{a.question.fr}</p><p className="lr-q-zh">{a.question.zh}</p>
  <textarea value={text} onChange={e=>save(e.target.value)} placeholder="用法语写两三句……（只保存在这台设备上）" rows={4}/>
  {a.question.hint&&<button type="button" className="lr-btn" onClick={()=>setHint(v=>!v)}>{hint?'收起参考思路':'看参考思路'}</button>}
  {hint&&<p className="lr-hint">{a.question.hint}</p>}
 </div>;
}
export function QuestionBox({a}){
 if(!a.question)return null;
 return <details className="lr-ask"><summary><span className="hand">À vous</span> · 读后一问 <small>点开作答</small></summary><Question a={a}/></details>;
}

// ---------- 右侧工具条 + 抽屉 ----------
export function toolTabs(a){
 return [
  {id:'voc',zh:'本文表达',icon:BookOpen,count:a.vocab?.length},
  a.tips&&{id:'tip',zh:'小知识',icon:Lightbulb,count:Object.keys(a.tips).length},
  a.question&&{id:'q',zh:'读后一问',icon:MessageSquare},
  a.sources?.length&&{id:'src',zh:'来源',icon:Link2,count:a.sources.length},
 ].filter(Boolean);
}
export function ToolRail({a,tab,openTab}){
 return <nav className={'lr-rail'+(tab?' hidden':'')} aria-label="学习工具"><span className="hand lr-rail-h">Outils</span>
  {toolTabs(a).map(t=><button key={t.id} type="button" className="lr-rb" onClick={()=>openTab(t.id)}><t.icon size={21}/><span>{t.zh}</span>{t.count>0&&<b>{t.count}</b>}</button>)}
  <span className="lr-rail-tip">点开看<br/>不用就收起</span>
 </nav>;
}
// docked：宽屏时常驻在正文右侧（占五分之二），不遮挡正文，也不能关闭，只切换标签。
export function ToolDrawer({a,tab,openTab,close,docked=false}){
 const {user}=useAccount(),book=useWordbook(user?.id),ref=useRef(null);
 useEffect(()=>{
  if(!tab||docked)return;
  const esc=e=>{if(e.key==='Escape')close();};
  document.addEventListener('keydown',esc);ref.current?.focus();
  return()=>document.removeEventListener('keydown',esc);
 },[tab,close,docked]);
 const tabs=toolTabs(a),words=a.vocab||[];
 return <aside ref={ref} tabIndex={-1} className={docked?'lr-dock':'lr-drawer'+(tab?' open':'')} aria-label="学习工具面板" aria-hidden={docked?undefined:!tab}>
  {docked&&<p className="hand lr-dock-h">Outils · <span>学习工具</span></p>}
  <div className="lr-dr-head"><div className="lr-dr-tabs" role="tablist">{tabs.map(t=><button key={t.id} type="button" role="tab" aria-selected={tab===t.id} className={tab===t.id?'on':''} onClick={()=>openTab(t.id)}>{t.zh}{docked&&t.count>0&&<b>{t.count}</b>}</button>)}</div>
   {!docked&&<button type="button" className="lr-dr-x" onClick={close} aria-label="收起"><X size={16}/></button>}</div>
  {tab==='voc'&&<section><p className="hand lr-dr-t orange">Vocabulaire · <span>本文表达</span></p>{a.glossary&&<p className="lr-dr-note">点文中带虚线的词，也能单独查看</p>}
   <ul className="lr-voc">{words.map(([fr,zh])=><li key={fr}><div><b className="serif">{fr}</b><small>{zh}</small></div>
    <span>{canSay()&&<button type="button" aria-label={'朗读 '+fr} onClick={()=>say(fr)}><Volume2 size={15}/></button>}
     {book.has(fr)?<Check size={15} className="ok" aria-label="已在生词本"/>:<button type="button" aria-label={'加入生词本 '+fr} onClick={()=>book.add({fr,zh})}><Plus size={15}/></button>}</span></li>)}</ul>
   <button type="button" className="lr-btn" onClick={()=>words.forEach(([fr,zh])=>book.add({fr,zh}))}>全部加入生词本</button></section>}
  {tab==='tip'&&a.tips&&<section><p className="hand lr-dr-t blue">Le saviez-vous ? · <span>小知识</span></p>
   {Object.entries(a.tips).map(([k,t])=><div key={k} className="lr-tipc"><b>{t.title}</b><p>{t.zh}</p>{t.more&&<p>{t.more}</p>}</div>)}</section>}
  {tab==='q'&&a.question&&<section><p className="hand lr-dr-t green">À vous · <span>读后一问</span></p><Question a={a}/></section>}
  {tab==='src'&&<section><p className="hand lr-dr-t plum">Sources · <span>来源</span></p>
   <ul className="lr-src">{(a.sources||[]).map(s=><li key={s.name}>{s.url?<a href={s.url} target="_blank" rel="noopener noreferrer">{s.name} <ExternalLink size={11}/></a>:s.name}</li>)}</ul></section>}
 </aside>;
}
