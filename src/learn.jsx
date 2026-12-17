import React,{useEffect,useState} from 'react';
import {ArrowRight,BookOpen,Layers,Mic,Repeat,Search,Volume2} from 'lucide-react';
import {useAccount} from './account.jsx';
import {LEVELS,LEVEL_GUIDE,TRACKS} from './learn-data.js';

const icons={book:BookOpen,layers:Layers,repeat:Repeat,mic:Mic};
const learnHref=(track,group,item)=>'#/apprendre'+(track?'/'+track:'')+(group?'/'+group:'')+(item?'/'+item:'');
const items=track=>track.groups.flatMap(group=>group.items);
const matches=(item,filter,query)=>(!filter||item.level===filter)&&[item.fr,item.zh].some(text=>text.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
const range=entries=>{
 const levels=LEVELS.filter(level=>entries.some(item=>item.level===level));
 return levels.length===1?levels[0]:levels[0]+' – '+levels.at(-1);
};

export function Learn({Hero,segments}){
 const {user}=useAccount();
 return <Learning key={user?.id||'guest'} scope={user?.id||'guest'} Hero={Hero} segments={segments}/>;
}

function Learning({scope,Hero,segments}){
 const key='noix-learning:'+scope;
 const [progress,setProgress]=useState(()=>{
  try{return JSON.parse(localStorage.getItem(key))||{};}catch{return {};}
 });
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(progress));}catch{/* Learning remains usable without storage. */}},[key,progress]);
 const track=TRACKS.find(t=>t.id===segments[1]);
 const done=progress.done||{};
 const finished=(t,entry)=>!!done[t.id+'/'+entry.id];
 const finish=(t,entry)=>setProgress(current=>({...current,done:{...current.done,[t.id+'/'+entry.id]:!finished(t,entry)}}));
 const level=progress.level||'';
 const setLevel=value=>setProgress(current=>({...current,level:value}));

 if(track)return <LearningTrack key={track.id} Hero={Hero} track={track} groupId={segments[2]} itemId={segments[3]}
  level={level} finished={finished} finish={finish}/>;

 const recommendations=TRACKS.flatMap(t=>{
  const group=t.groups.find(g=>g.items.some(entry=>(!level||entry.level===level)&&!finished(t,entry)));
  const entry=group?.items.find(i=>(!level||i.level===level)&&!finished(t,i));
  return entry?[{t,group,entry}]:[];
 });
 return <>
  <Hero kicker="Apprendre · 系统学习" title="Pas à pas." subtitle="先选想学的内容，每个知识点都标了难度。"
   aside={<div className="learn-level-setting"><label>我的水平 <select value={level} onChange={event=>setLevel(event.target.value)}><option value="">未设置</option>{LEVELS.map(l=><option key={l}>{l}</option>)}</select></label><p className="small">用于推荐内容。各分类默认显示全部难度。</p></div>}/>
  <main className="grid-bg"><div className="wrap stack">
   <div className="track-grid">{TRACKS.map(t=>{
    const Icon=icons[t.icon],entries=items(t);
    const count=entries.filter(entry=>finished(t,entry)).length;
    return <a key={t.id} href={learnHref(t.id)} className={'card track learn-tone '+t.tone}>
     <span className={'icon-bubble '+t.tone}><Icon size={20}/></span>
     <p className="hand kicker">{t.fr}</p><h2>{t.zh}</h2><p className="muted small">{t.description}</p>
     <div className="learn-track-meta"><span>{entries.length} {t.unit}</span><b className="hand">{range(entries)}</b></div>
     <progress max={entries.length} value={count} aria-label={t.zh+'学习进度'}/>
     <small className="muted">已学 {count} / {entries.length}</small>
    </a>;
   })}</div>
   <div className="learn-overview">
    <section className="card">
     <p className="hand kicker green">Pour toi · <span>适合你的下一步</span></p>
     <h2>{level?level+' 学习推荐':'从这些内容开始'}</h2>
     {recommendations.length?<ul className="learn-recommendations">{recommendations.map(({t,group,entry})=><li key={t.id}>
      <a href={learnHref(t.id,group.id,entry.id)}><span className="pill">{t.zh}</span><span><b className="serif">{entry.fr}</b> <small>{entry.zh}</small></span><LevelBadge value={entry.level} preferred={level}/><ArrowRight size={16}/></a>
     </li>)}</ul>:<p className="muted">当前水平暂无新的推荐。可以继续浏览各分类中的知识点。</p>}
    </section>
    <aside className="card">
     <p className="hand kicker">Les niveaux · <span>难度标签说明</span></p>
     <ul className="level-guide">{LEVELS.map((l,i)=><li key={l}><LevelBadge value={l} preferred={level}/><div><b>{LEVEL_GUIDE[i][0]}</b><small className="muted">{LEVEL_GUIDE[i][1]}</small></div></li>)}</ul>
    </aside>
   </div>
  </div></main>
 </>;
}

function LevelBadge({value,preferred}){
 return <span className={'hand learn-level-badge'+(value===preferred?' preferred':'')}>{value}</span>;
}

function LearningTrack({Hero,track,groupId,itemId,level,finished,finish}){
 const [filter,setFilter]=useState(''),[query,setQuery]=useState('');
 const vocabulary=track.id==='vocabulaire';
 const entries=items(track);
 const complete=entries.filter(item=>finished(track,item)).length;
 const group=track.groups.find(g=>g.id===groupId)||track.groups[0];
 const activeItem=group.items.find(item=>item.id===itemId);
 const visibleGroups=query.trim()?track.groups:[group];
 const results=visibleGroups.map(g=>({...g,items:g.items.filter(item=>matches(item,filter,query))})).filter(g=>g.items.length);
 const units=vocabulary?'场景':'章节';
 const pronounce=word=>{
  const utterance=new SpeechSynthesisUtterance(word);
  utterance.lang='fr-FR';
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
 };
 return <>
  <Hero kicker={<><a href={learnHref()}>Apprendre</a> › {track.fr}</>} title={track.title} subtitle={track.description}
   aside={<><p className="hand hero-date">{entries.length} {track.unit}</p><p>{track.groups.length} 个{units} · 已学 {complete} / {entries.length}</p></>}/>
  <main className={'grid-bg learn-tone '+track.tone}><div className="wrap learn-layout">
   <aside className="card learn-sidebar">
    <p className="hand kicker">{vocabulary?'Scènes':'Chapitres'} · <span>{units}</span></p>
    <nav aria-label={track.zh+units}>{track.groups.map(g=><a key={g.id} href={learnHref(track.id,g.id)} aria-current={g.id===group.id?'location':undefined} onClick={()=>{setQuery('');setFilter('');}}>
     <b className="serif">{g.fr}</b><span>{g.zh} · {g.items.length} {track.unit}</span>
     {vocabulary&&<progress max={g.items.length} value={g.items.filter(item=>finished(track,item)).length} aria-label={g.zh+'学习进度'}/>}
    </a>)}</nav>
   </aside>
   <section className="card learn-list">
    <div className="learn-toolbar">
     <label className="learn-search"><Search size={16}/><input type="search" value={query} onChange={event=>setQuery(event.target.value)} aria-label={'搜索'+track.zh} placeholder={vocabulary?'搜索主题词汇':'搜索知识点，例如虚拟式'}/></label>
     <div className="learn-filters" role="group" aria-label="按难度筛选">{['',...LEVELS].map(l=><button type="button" className={l?'hand':''} key={l} aria-pressed={filter===l} onClick={()=>setFilter(l)}>{l||'全部'}</button>)}</div>
    </div>
    {results.length?results.map(g=><section key={g.id} className="learn-group">
     <div className="section-head"><div><p className="hand kicker">{g.fr}</p><h2>{g.zh}</h2></div><small className="muted">{g.items.length} {track.unit}</small></div>
     {vocabulary?<table className="learn-words"><thead><tr><th>单词 / 表达</th><th>词性</th><th>释义</th><th>难度</th><th>状态</th>{window.speechSynthesis&&<th><span className="sr-only">发音</span></th>}</tr></thead>
      <tbody>{g.items.map(entry=><tr key={entry.id} className={entry.id===activeItem?.id?'focused':''}>
       <td className="serif" lang="fr">{entry.fr}</td><td>{entry.pos}</td><td>{entry.zh}</td><td><LevelBadge value={entry.level} preferred={level}/></td>
       <td><button className="learn-status" type="button" aria-pressed={finished(track,entry)} aria-label={entry.fr+' 已掌握'} onClick={()=>finish(track,entry)}>{finished(track,entry)?'已掌握':'未掌握'}</button></td>
       {window.speechSynthesis&&<td><button className="learn-status" type="button" aria-label={'朗读 '+entry.fr} onClick={()=>pronounce(entry.fr)}><Volume2 size={16}/></button></td>}
      </tr>)}</tbody>
     </table>:<ul className="learn-lessons">{g.items.map(entry=><li key={entry.id}>
      <a href={learnHref(track.id,g.id,entry.id===itemId?null:entry.id)} aria-current={entry.id===itemId?'location':undefined}><span><b className="serif" lang="fr">{entry.fr}</b> <small>{entry.zh}</small></span><LevelBadge value={entry.level} preferred={level}/><small>{finished(track,entry)?'已学完':'未开始'}</small><ArrowRight size={16}/></a>
      {entry.id===itemId&&<div className="learn-explanation"><p>{entry.detail}</p><p className="serif" lang="fr">{entry.example}</p><button className="btn" type="button" aria-pressed={finished(track,entry)} onClick={()=>finish(track,entry)}>{finished(track,entry)?'已学完':'标记为已学完'}</button></div>}
     </li>)}</ul>}
    </section>):<p className="muted">没有匹配的内容。可以清除搜索或选择其他难度。</p>}
   </section>
  </div></main>
 </>;
}
