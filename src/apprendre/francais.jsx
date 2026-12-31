// 「法语学习」：单词、语法、真题练习三块的四个待选版面。变位和发音都收进语法；真题练习保留线条框。
import React,{useMemo,useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {useAccount} from '../account.jsx';
import {BANKS} from '../site.js';
import {overview} from '../progress.js';
import {speak,useSpeaking} from '../speech.js';
import {Listen,NAMES,Title,Words,lessonsOf} from './accueil.jsx';
import {SOUNDS,VERBS,formText} from './exemples.js';

const Tabs=({list,on,pick,...rest})=><ul className="ac-tabs" {...rest}>{list.map(([id,name])=><li key={id}><button type="button" aria-pressed={id===on} onClick={()=>pick(id)}>{name}</button></li>)}</ul>;

function Rules({track,level,playing}){
 const all=lessonsOf(track),first=Math.max(0,all.findIndex(l=>l.id===track.next?.id)),[id,setId]=useState(null);
 const order=[...all.slice(first),...all.slice(0,first)],mine=level?order.filter(l=>l.level===level):[];
 const list=[...mine,...order.filter(l=>!mine.includes(l))].slice(0,4),lesson=list.find(l=>l.id===id)||list[0];
 return <><div className="ac-show" key={lesson.id}><p className="serif ac-line" lang="fr">{lesson.example}{'\u00a0'}</p><Listen id="fr-gram" text={lesson.example} label="朗读例句" playing={playing}/><p className="ac-tip">{lesson.detail}</p></div>
  <Tabs list={list.map(l=>[l.id,l.zh.replace(/（.*/,'')])} on={lesson.id} pick={setId}/></>;
}
function Conj({playing}){
 const [n,setN]=useState(2),verb=VERBS[n];
 return <><ul className="fr-forms hand" lang="fr" key={verb.fr}>{verb.forms.map(f=><li key={f[0]}><button type="button" className={playing===formText(f)?'on':''} title="听发音" onClick={()=>speak(formText(f),[formText(f)])}><span>{f[0]}</span>{f[1]}</button></li>)}</ul>
  <Tabs lang="fr" list={VERBS.map((v,i)=>[i,v.fr])} on={n} pick={setN}/></>;
}
function Son({track,playing}){
 const list=lessonsOf(track).filter(l=>SOUNDS[l.id]),[id,setId]=useState('liaison'),lesson=list.find(l=>l.id===id)||list[0];
 return <><div className="ac-show" key={lesson.id}><p className="hand ac-line" lang="fr">{SOUNDS[lesson.id].split(/[{}]/).map((t,i)=>i%2?<em key={i}>{t}</em>:t)}{'\u00a0'}</p><Listen id="ac-son" text={lesson.example} label="听这一句" playing={playing}/><p className="ac-tip">{lesson.detail}</p></div>
  <Tabs list={list.map(l=>[l.id,NAMES[l.id]])} on={lesson.id} pick={setId}/></>;
}

// 语法：tabs 时三类内容切换着看，否则三类同时摆出来。
function Grammar({home,level,playing,tabs}){
 const [g,c,s]=['grammaire','conjugaison','phonetique'].map(id=>home.tracks.find(t=>t.id===id)),[at,setAt]=useState('rules');
 const parts=[['rules','语法点',g,<Rules track={g} level={level} playing={playing}/>],['conj','动词变位',c,<Conj playing={playing}/>],['son','语音发音',s,<Son track={s} playing={playing}/>]];
 const head=<Title id="fr-g" href={g.href} text="语法"><small>{g.total+c.total+s.total} 课</small></Title>;
 if(tabs){const cur=parts.find(p=>p[0]===at);return <section className="ac-gram fr-gram is-tabs" aria-labelledby="fr-g"><header>{head}<div className="fr-kinds" role="group" aria-label="语法内容">{parts.map(([k,l])=><button key={k} type="button" aria-pressed={k===at} onClick={()=>setAt(k)}>{l}</button>)}</div></header><div className="fr-part" key={at}>{cur[3]}</div></section>;}
 return <section className="ac-gram fr-gram" aria-labelledby="fr-g"><header>{head}<a className="ac-more" href={g.href}>看讲解</a></header>
  <div className="fr-three">{parts.map(([k,l,t,body])=><div className={'fr-part is-'+k} key={k}><h3><a href={t.href}>{l}</a></h3>{body}</div>)}</div></section>;
}

function Exam({bank,photo,practiced}){
 return <article className={'fr-exam'+(photo?' has-photo':'')}>
  {photo&&<a className="fr-cover" href={bank.href} tabIndex={-1} aria-hidden="true" style={{'--img':`url(${bank.image})`,'--img-pos':bank.imagePos}}/>}
  <p className="fr-top"><a className="fr-name hand" href={bank.href} lang="fr">{bank.exam} <b>{bank.level}</b></a><span>{bank.total} 组{practiced>0&&`，已练 ${practiced} 组`}</span></p>
  <ul className="fr-parts">{bank.parts.map(([k,l])=><li key={k}><span>{l}</span><b className="hand">{bank.categories[k]||0}</b></li>)}</ul>
  <p className="fr-act"><a className="btn primary" href={bank.href}>进入题库 <ArrowRight size={16}/></a><a className="btn" href={bank.href+'?view=mistakes'}>错题回顾</a>{[['bookmarks','我的收藏'],['notes','单词笔记']].map(([q,l])=><a key={q} className="btn fr-extra" href={bank.href+'?view='+q}>{l}</a>)}</p>
 </article>;
}

export function Francais({v,home,level}){
 const playing=useSpeaking(),{user}=useAccount(),stats=useMemo(()=>overview(BANKS,user?.id),[user?.id]);
 return <div className={'wrap ac fr fr-'+v}>
  <Words key={home.book.id+home.book.unit} home={home} playing={playing}/>
  <Grammar key={level} home={home} level={level} playing={playing} tabs={v==='3'||v==='4'}/>
  <section className="fr-bank" aria-labelledby="fr-b"><header><Title id="fr-b" href="#/apprendre" text="真题练习"/></header>
   {BANKS.map(b=><Exam key={b.id} bank={b} photo={v!=='3'} practiced={stats.per[b.id].practiced}/>)}</section>
 </div>;
}
