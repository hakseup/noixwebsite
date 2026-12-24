import React,{useEffect,useState} from 'react';
import {ArrowRight,Search} from 'lucide-react';
import {useAccount} from './account.jsx';
import {LEVELS,TRACKS} from './learn-data.js';
import {Mots} from './mots.jsx';
import {useMots} from './mots-store.js';
import {learnHome,learnHref} from './apprendre/data.js';
import {LevelPicker} from './apprendre/shared.jsx';
import {Galets} from './apprendre/galets.jsx';
import {Phrase} from './apprendre/phrase.jsx';
import './apprendre/apprendre.css';
import {LEARNING_EVENT,learningKey} from './mots-sync.js';

const items=track=>track.groups.flatMap(group=>group.items);
const matches=(item,filter,query)=>(!filter||item.level===filter)&&[item.fr,item.zh].some(text=>text.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));

export function Learn({Hero,segments}){
 const {user}=useAccount();
 if(segments[1]==='vocabulaire')return <Mots Hero={Hero} segments={segments}/>;
 return <Learning key={user?.id||'guest'} scope={user?.id||'guest'} Hero={Hero} segments={segments}/>;
}

function Learning({scope,Hero,segments}){
 const key=learningKey(scope);
 const read=()=>{try{return JSON.parse(localStorage.getItem(key))||{};}catch{return {};}};
 const [progress,setProgress]=useState(read);
 useEffect(()=>{const sync=()=>setProgress(read());window.addEventListener(LEARNING_EVENT,sync);return()=>window.removeEventListener(LEARNING_EVENT,sync);},[key]);
 // 记下修改时间，跨设备同步时以后改的为准。
 const update=change=>{
  const next=change(progress);setProgress(next);
  try{localStorage.setItem(key,JSON.stringify(next));window.dispatchEvent(new Event(LEARNING_EVENT));}catch{/* Learning remains usable without storage. */}
 };
 const track=TRACKS.find(t=>t.id===segments[1]);
 const done=progress.done||{},mots=useMots(scope);
 const finished=(t,entry)=>t.id==='vocabulaire'?mots.isMastered(entry.fr):!!done[t.id+'/'+entry.id];
 const finish=(t,entry)=>update(current=>({...current,done:{...current.done,[t.id+'/'+entry.id]:!finished(t,entry)},at:{...current.at,[t.id+'/'+entry.id]:Date.now()}}));
 const level=progress.level||'';
 const setLevel=value=>update(current=>({...current,level:value,levelAt:Date.now()}));

 if(track)return <LearningTrack key={track.id} Hero={Hero} track={track} groupId={segments[2]} itemId={segments[3]}
  level={level} finished={finished} finish={finish}/>;

 const phrase=new URLSearchParams(location.search).get('v')==='2',View=phrase?Phrase:Galets; // 选定版本前用 ?v=2 切换预览
 return <>
  <Hero className={phrase?'ph-hero':'river-hero'} kicker="Apprendre · 系统学习" title="Pas à pas." subtitle={phrase?'一句话里，就藏着四门课。点亮其中几个字母看看。':'跟着小核桃，一步一步来。'} aside={<LevelPicker level={level} setLevel={setLevel}/>}/>
  <main className={'grid-bg ap-plain '+(phrase?'ph-main':'river-main')}><View home={learnHome({mots,level,finished})} mots={mots}/></main>
 </>;
}

function LevelBadge({value,preferred}){
 return <span className={'hand learn-level-badge'+(value===preferred?' preferred':'')}>{value}</span>;
}

function LearningTrack({Hero,track,groupId,itemId,level,finished,finish}){
 const [filter,setFilter]=useState(''),[query,setQuery]=useState('');
 const entries=items(track);
 const complete=entries.filter(item=>finished(track,item)).length;
 const group=track.groups.find(g=>g.id===groupId)||track.groups[0];
 const activeItem=group.items.find(item=>item.id===itemId);
 const visibleGroups=query.trim()?track.groups:[group];
 const results=visibleGroups.map(g=>({...g,items:g.items.filter(item=>matches(item,filter,query))})).filter(g=>g.items.length);
 return <>
  <Hero kicker={<><a href={learnHref()}>Apprendre</a> › {track.fr}</>} title={track.title} subtitle={track.description}
   aside={<><p className="hand hero-date">{entries.length} {track.unit}</p><p>{track.groups.length} 个章节 · 已学 {complete} / {entries.length}</p></>}/>
  <main className={'grid-bg learn-tone '+track.tone}><div className="wrap learn-layout">
   <aside className="card learn-sidebar">
    <p className="hand kicker">Chapitres · <span>章节</span></p>
    <nav aria-label={track.zh+'章节'}>{track.groups.map(g=><a key={g.id} href={learnHref(track.id,g.id)} aria-current={g.id===group.id?'location':undefined} onClick={()=>{setQuery('');setFilter('');}}>
     <b className="serif">{g.fr}</b><span>{g.zh} · {g.items.length} {track.unit}</span>
    </a>)}</nav>
   </aside>
   <section className="card learn-list">
    <div className="learn-toolbar">
     <label className="learn-search"><Search size={16}/><input type="search" value={query} onChange={event=>setQuery(event.target.value)} aria-label={'搜索'+track.zh} placeholder="搜索知识点，例如虚拟式"/></label>
     <div className="learn-filters" role="group" aria-label="按难度筛选">{['',...LEVELS].map(l=><button type="button" className={l?'hand':''} key={l} aria-pressed={filter===l} onClick={()=>setFilter(l)}>{l||'全部'}</button>)}</div>
    </div>
    {results.length?results.map(g=><section key={g.id} className="learn-group">
     <div className="section-head"><div><p className="hand kicker">{g.fr}</p><h2>{g.zh}</h2></div><small className="muted">{g.items.length} {track.unit}</small></div>
     <ul className="learn-lessons">{g.items.map(entry=><li key={entry.id}>
      <a href={learnHref(track.id,g.id,entry.id===itemId?null:entry.id)} aria-current={entry.id===itemId?'location':undefined}><span><b className="serif" lang="fr">{entry.fr}</b> <small>{entry.zh}</small></span><LevelBadge value={entry.level} preferred={level}/><small>{finished(track,entry)?'已学完':'未开始'}</small><ArrowRight size={16}/></a>
      {entry.id===itemId&&<div className="learn-explanation"><p>{entry.detail}</p><p className="serif" lang="fr">{entry.example}</p><button className="btn" type="button" aria-pressed={finished(track,entry)} onClick={()=>finish(track,entry)}>{finished(track,entry)?'已学完':'标记为已学完'}</button></div>}
     </li>)}</ul>
    </section>):<p className="muted">没有匹配的内容。可以清除搜索或选择其他难度。</p>}
   </section>
  </div></main>
 </>;
}
