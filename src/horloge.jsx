// 核桃钟：番茄钟 + 待办。专注一次收获一颗核桃。
import React,{useEffect,useMemo,useState} from 'react';
import {Play,Pause,Square,SkipForward,Settings2,Maximize2,X,Plus,Minus,Check,Trash2,ArrowUpRight,CloudRain,BellRing,Timer} from 'lucide-react';
import {mascotSVG,mascotHeadSVG} from './noix-mascot.js';
import {MODES,SUGGESTIONS,fmt,remaining,progress,start,pause,resume,stop,setMode,todayLog,taskToday,isChecked,week,dayKey,newId} from './clock-core.js';
import {useClock,setClock} from './clock-store.js';
import './horloge.css';

const QUOTES=[
 ['Petit à petit, l’oiseau fait son nid.','一点一点，鸟儿也就筑好了巢。'],
 ['Qui va doucement va loin.','慢慢走的人，走得远。'],
 ['Rome ne s’est pas faite en un jour.','罗马不是一天建成的。'],
 ['Chaque jour est une petite victoire.','每一天都是一个小小的胜利。'],
];
const Svg=({html,className=''})=><span className={className} aria-hidden="true" dangerouslySetInnerHTML={{__html:html}}/>;
const Nut=({size=22})=><Svg className="nut" html={mascotHeadSVG(size)}/>;

function mascotFor(t,done){
 if(done)return {pose:'cheer',mood:'joy',say:'Bravo !'};
 if(t.mode!=='focus')return t.status==='idle'?{pose:'stand',mood:'smile',say:'On souffle ?'}:{pose:'stand',mood:'sleep'};
 if(t.status==='running')return {pose:'read',mood:'smile'};
 if(t.status==='paused')return {pose:'think',mood:'think',say:'Une pause ?'};
 return {pose:'wave',mood:'smile',say:'Prêt ?'};
}

function Ring({st,big}){
 const r=148,c=2*Math.PI*r,p=Math.min(1,Math.max(0,progress(st)));
 return <svg className="ring" viewBox="0 0 340 340" aria-hidden="true">
  <circle cx="170" cy="170" r="166" className="ring-face"/>
  {Array.from({length:60},(_,i)=><line key={i} x1="170" y1={i%5?14:10} x2="170" y2={i%5?20:24} transform={`rotate(${i*6} 170 170)`} className="ring-tick"/>)}
  <circle cx="170" cy="170" r={r} className="ring-track"/>
  <circle cx="170" cy="170" r={r} className="ring-bar" strokeDasharray={c} strokeDashoffset={c*(1-p)} transform="rotate(-90 170 170)"/>
 </svg>;
}

function Controls({st,onFull}){
 const t=st.timer,focus=t.mode==='focus';
 const giveUp=()=>{const spent=Date.now()-(t.startedAt||Date.now());if(!focus||spent<60000||confirm('放弃这颗核桃？这次专注不会记录。'))setClock(stop);};
 return <div className="clock-controls">
  {t.status==='idle'&&<button className="btn primary big" onClick={()=>setClock(s=>start(s))}><Play size={18}/> {focus?'开始专注':'开始休息'}</button>}
  {t.status==='running'&&<button className="btn big" onClick={()=>setClock(s=>pause(s))}><Pause size={18}/> 暂停</button>}
  {t.status==='paused'&&<button className="btn primary big" onClick={()=>setClock(s=>resume(s))}><Play size={18}/> 继续</button>}
  {t.status!=='idle'&&(focus?<button className="btn ghost" onClick={giveUp}><Square size={15}/> 放弃</button>:<button className="btn ghost" onClick={()=>setClock(s=>setMode(s,'focus'))}><SkipForward size={15}/> 跳过休息</button>)}
  {!focus&&t.status==='idle'&&<button className="btn ghost" onClick={()=>setClock(s=>setMode(s,'focus'))}><SkipForward size={15}/> 跳过</button>}
  {onFull&&<button className="clock-icon" title="沉浸模式" aria-label="沉浸模式" onClick={onFull}><Maximize2 size={17}/></button>}
 </div>;
}

function Dial({st,done,big}){
 const t=st.timer,task=st.tasks.find(x=>x.id===t.taskId),ms=remaining(st);
 const m=mascotFor(t,done);
 return <div className={'dial mode-'+t.mode+' is-'+t.status+(big?' big':'')}>
  <Ring st={st}/>
  <div className="dial-center">
   <p className="hand dial-mode">{MODES[t.mode].fr} · <span>{MODES[t.mode].zh}</span></p>
   <p className="hand dial-time">{fmt(ms)}</p>
   <p className="dial-task">{t.mode==='focus'?(task?task.title:'不选任务，随便专注一下'):'伸个懒腰，喝口水'}</p>
  </div>
  <Svg className={'dial-mascot'+(m.say?' talk':'')} html={mascotSVG(m)}/>
 </div>;
}

function Settings({st,close}){
 const s=st.settings,set=(k,v)=>setClock(x=>({...x,settings:{...x.settings,[k]:v}}));
 const Row=({k,label,opts})=><div className="set-row"><span>{label}</span><div className="chips">{opts.map(o=><button key={o} className={s[k]===o?'on':''} onClick={()=>set(k,o)}>{o} 分</button>)}</div></div>;
 const Tog=({k,label,Icon})=><label className="set-tog"><Icon size={16}/><span>{label}</span><input type="checkbox" checked={s[k]} onChange={e=>set(k,e.target.checked)}/><i/></label>;
 return <div className="clock-settings">
  <div className="set-head"><b className="hand">Réglages</b><span>计时设置</span><button className="clock-icon" aria-label="关闭设置" onClick={close}><X size={16}/></button></div>
  <Row k="focus" label="专注" opts={[15,20,25,30,45,60]}/>
  <Row k="short" label="短休" opts={[3,5,10]}/>
  <Row k="long" label="长休" opts={[10,15,20,30]}/>
  <p className="set-note">每收获 {s.every} 颗核桃，来一次长休。</p>
  <Tog k="autoBreak" label="专注结束自动开始休息" Icon={Timer}/>
  <Tog k="sound" label="结束时提示音" Icon={BellRing}/>
  <Tog k="noise" label="专注时播放雨声" Icon={CloudRain}/>
 </div>;
}

function TodoList({st}){
 const [title,setTitle]=useState(''),[plan,setPlan]=useState(1),t=st.timer,busy=t.status!=='idle'&&t.mode==='focus';
 const add=(x)=>setClock(s=>({...s,tasks:[...s.tasks,{id:newId(),tag:'',plan:1,...x}]}));
 const submit=e=>{e.preventDefault();if(!title.trim())return;add({title:title.trim(),plan});setTitle('');setPlan(1);};
 const upd=(id,f)=>setClock(s=>({...s,tasks:s.tasks.map(x=>x.id===id?f(x):x)}));
 const del=id=>setClock(s=>({...s,tasks:s.tasks.filter(x=>x.id!==id),timer:s.timer.taskId===id?{...s.timer,taskId:null}:s.timer}));
 const go=id=>setClock(s=>start(setMode({...s,timer:{...s.timer,taskId:id}},'focus'),id));
 const tasks=[...st.tasks].sort((a,b)=>isChecked(a)-isChecked(b));
 const left=SUGGESTIONS.filter(x=>!st.tasks.some(y=>y.title===x.title)).slice(0,4);
 return <section className="card todo-card">
  <div className="card-head"><p className="hand kicker orange">À faire · <span>今日待办</span></p><span className="muted small">{st.tasks.filter(x=>isChecked(x)).length}/{st.tasks.length} 完成</span></div>
  <ul className="todo-list">{tasks.map(x=>{const n=taskToday(st.log,x.id),on=t.taskId===x.id&&t.mode==='focus'&&t.status!=='idle',ck=isChecked(x);
   return <li key={x.id} className={(ck?'checked ':'')+(on?'current':'')}>
    <button className="todo-check" aria-label={ck?'标为未完成':'标为完成'} onClick={()=>upd(x.id,y=>({...y,doneDay:ck?null:dayKey()}))}>{ck&&<Check size={15}/>}</button>
    <div className="todo-body">
     <p className="todo-title">{x.title}{x.href&&<a className="todo-link" href={x.href} title="去练习"><ArrowUpRight size={14}/></a>}</p>
     <p className="todo-meta">{x.tag&&<span className="tag">{x.tag}</span>}<span className="nuts" title={`今天 ${n} / 计划 ${x.plan} 颗`}>{Array.from({length:Math.max(x.plan,n)},(_,i)=>i<n?<Nut key={i} size={20}/>:<i key={i} className="nut-empty"/>)}</span></p>
    </div>
    {on?<span className="hand now">en cours</span>:!ck&&<button className="todo-go" aria-label={'开始专注：'+x.title} disabled={busy} onClick={()=>go(x.id)}><Play size={15}/></button>}
    <button className="todo-del" aria-label="删除" onClick={()=>del(x.id)}><Trash2 size={14}/></button>
   </li>;})}
  </ul>
  <form className="todo-add" onSubmit={submit}>
   <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="添加一件事，比如：复习错题" aria-label="新的待办"/>
   <span className="stepper" title="计划几颗核桃"><button type="button" aria-label="少一颗" onClick={()=>setPlan(p=>Math.max(1,p-1))}><Minus size={13}/></button><b>{plan}</b><Nut size={18}/><button type="button" aria-label="多一颗" onClick={()=>setPlan(p=>Math.min(8,p+1))}><Plus size={13}/></button></span>
   <button className="btn primary" type="submit"><Plus size={15}/> 添加</button>
  </form>
  {left.length>0&&<div className="todo-suggest"><span className="muted small">常用：</span>{left.map(x=><button key={x.title} onClick={()=>add(x)}>+ {x.title}</button>)}</div>}
 </section>;
}

function Stats({st}){
 const w=useMemo(()=>week(st.log),[st.log]),today=w[w.length-1],max=Math.max(4,...w.map(d=>d.count));
 return <section className="card stats-card">
  <div className="card-head"><p className="hand kicker green">Mes noix · <span>我的核桃</span></p><span className="muted small">专注一次 = 一颗核桃</span></div>
  <div className="stats-grid">
   <div className="stat-nums">
    <div><b className="hand">{today.count}</b><span>今天收获</span></div>
    <div><b className="hand">{today.min}</b><span>今天专注（分钟）</span></div>
    <div><b className="hand">{w.reduce((n,d)=>n+d.count,0)}</b><span>最近 7 天</span></div>
    <div><b className="hand">{st.log.length}</b><span>核桃罐里一共</span></div>
   </div>
   <div className="week" role="img" aria-label={'最近 7 天：'+w.map(d=>d.label+' '+d.count+' 颗').join('，')}>
    {w.map(d=><div key={d.key} className={'day'+(d.label==='今天'?' today':'')}>
     <span className="day-n hand">{d.count||''}</span>
     <span className="bar" style={{height:`${Math.max(6,d.count/max*100)}%`}}>{d.count>0&&<Nut size={24}/>}</span>
     <span className="day-l">{d.label}</span>
    </div>)}
   </div>
  </div>
 </section>;
}

export function Horloge({Hero}){
 const st=useClock(),[done,setDone]=useState(false),[showSet,setShowSet]=useState(false),[full,setFull]=useState(false);
 const t=st.timer,quote=useMemo(()=>QUOTES[Math.floor(Date.now()/86400000)%QUOTES.length],[]);
 const today=todayLog(st.log).length;
 useEffect(()=>{let id;const f=e=>{if(e.detail.focus){setDone(true);clearTimeout(id);id=setTimeout(()=>setDone(false),6000);}};window.addEventListener('noix-clock-done',f);return()=>{window.removeEventListener('noix-clock-done',f);clearTimeout(id);};},[]);
 useEffect(()=>{if(t.status!=='idle')setDone(false);},[t.status]);
 useEffect(()=>{if(!full)return;const k=e=>{if(e.key==='Escape')setFull(false);};document.addEventListener('keydown',k);document.body.style.overflow='hidden';return()=>{document.removeEventListener('keydown',k);document.body.style.overflow='';};},[full]);
 const selectable=t.status==='idle'||t.mode!=='focus';
 return <>
  <Hero kicker="Horloge Noix · 核桃钟" title="Une noix à la fois." subtitle="专注一段时间，收获一颗核桃。做完一件事，再做下一件。"
   aside={<p className="clock-aside">今天已收获 <b className="hand">{today}</b> 颗核桃</p>}/>
  <main className="grid-bg clock-page"><div className="wrap">
   <div className="clock-grid">
    <section className="card clock-card">
     <div className="mode-tabs" role="tablist" aria-label="计时类型">{Object.entries(MODES).map(([k,m])=><button key={k} role="tab" aria-selected={t.mode===k} className={t.mode===k?'on':''} disabled={t.status!=='idle'} onClick={()=>setClock(s=>setMode(s,k))}>{m.zh}<small>{st.settings[k]} 分</small></button>)}
      <button className="clock-icon set-btn" aria-label="计时设置" aria-expanded={showSet} onClick={()=>setShowSet(v=>!v)}><Settings2 size={17}/></button></div>
     {showSet?<Settings st={st} close={()=>setShowSet(false)}/>:<>
      <Dial st={st} done={done}/>
      {done&&<p className="done-note hand">+1 颗核桃，放进核桃罐啦</p>}
      <div className="cycle" title={`每 ${st.settings.every} 颗一次长休`}>{Array.from({length:st.settings.every},(_,i)=>i<t.cycle%st.settings.every?<Nut key={i} size={22}/>:<i key={i} className="nut-empty"/>)}<span className="muted small">离长休还有 {st.settings.every-t.cycle%st.settings.every} 颗</span></div>
      <label className="task-pick"><span>正在做</span><select value={t.taskId||''} disabled={!selectable} onChange={e=>setClock(s=>({...s,timer:{...s.timer,taskId:e.target.value||null}}))}>
       <option value="">不选任务</option>{st.tasks.filter(x=>!isChecked(x)||x.id===t.taskId).map(x=><option key={x.id} value={x.id}>{x.title}</option>)}</select></label>
      <Controls st={st} onFull={()=>setFull(true)}/>
     </>}
    </section>
    <TodoList st={st}/>
   </div>
   <Stats st={st}/>
  </div></main>
  {full&&<div className="clock-full" role="dialog" aria-label="沉浸模式">
   <button className="clock-icon full-close" aria-label="退出沉浸模式" onClick={()=>setFull(false)}><X size={20}/></button>
   <Dial st={st} done={done} big/>
   <Controls st={st}/>
   <p className="full-quote"><span className="hand">{quote[0]}</span><small>{quote[1]}</small></p>
  </div>}
 </>;
}

// 导航条上的小计时胶囊：计时中、不在核桃钟页面时显示。
export function ClockPill({route}){
 const st=useClock(),t=st.timer;
 if(t.status==='idle'||route==='horloge')return null;
 return <a className={'clock-pill mode-'+t.mode+(t.status==='paused'?' paused':'')} href="#/horloge" title="回到核桃钟"><Nut size={24}/><span className="hand">{fmt(remaining(st))}</span></a>;
}
