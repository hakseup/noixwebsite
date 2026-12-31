// 「法语学习」：把系统学习和题库练习放进一页的三个待选版面。动词变位并进语法。
import React,{useMemo,useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {useAccount} from '../account.jsx';
import {BANKS,UPCOMING_BANKS} from '../site.js';
import {overview} from '../progress.js';
import {speak,useSpeaking} from '../speech.js';
import {Listen,Sounds,Title,Words,lessonsOf} from './accueil.jsx';
import {VERBS,formText} from './exemples.js';

// 语法：上面是例句，下面是动词变位，两边各自切换。
function Grammar({home,level,playing}){
 const track=home.tracks.find(t=>t.id==='grammaire'),conj=home.tracks.find(t=>t.id==='conjugaison');
 const all=lessonsOf(track),first=Math.max(0,all.findIndex(l=>l.id===track.next?.id)),[id,setId]=useState(null),[n,setN]=useState(2);
 const order=[...all.slice(first),...all.slice(0,first)],mine=level?order.filter(l=>l.level===level):[];
 const list=[...mine,...order.filter(l=>!mine.includes(l))].slice(0,4),lesson=list.find(l=>l.id===id)||list[0],verb=VERBS[n];
 return <section className="ac-gram fr-gram" aria-labelledby="fr-g">
  <header><Title id="fr-g" href={track.href} text="语法"><small>{track.total+conj.total} 课</small></Title><a className="ac-more" href={lesson.href}>看讲解</a></header>
  <div className="fr-two">
   <div className="fr-ex"><div className="ac-show" key={lesson.id}><p className="serif ac-line" lang="fr">{lesson.example}{'\u00a0'}</p><Listen id="fr-gram" text={lesson.example} label="朗读例句" playing={playing}/></div>
    <ul className="ac-tabs">{list.map(l=><li key={l.id}><button type="button" aria-pressed={l===lesson} onClick={()=>setId(l.id)}>{l.zh.replace(/（.*/,'')}</button></li>)}</ul></div>
   <div className="fr-conj"><h3><a href={conj.href}>动词变位</a></h3>
    <ul className="fr-forms hand" lang="fr" key={verb.fr}>{verb.forms.map(f=><li key={f[0]}><button type="button" className={playing===formText(f)?'on':''} title="听发音" onClick={()=>speak(formText(f),[formText(f)])}><span>{f[0]}</span>{f[1]}</button></li>)}</ul>
    <ul className="ac-tabs" lang="fr">{VERBS.map((v,i)=><li key={v.fr}><button type="button" title={v.zh} aria-pressed={i===n} onClick={()=>setN(i)}>{v.fr}</button></li>)}</ul></div>
  </div>
 </section>;
}

function Exam({bank,practiced}){
 return <div className={'fr-exam is-'+bank.id}>
  <a className="fr-name hand" href={bank.href} lang="fr">{bank.exam} <b>{bank.level}</b></a>
  <p className="fr-count">{bank.total} 组练习{practiced>0&&<>，已练 {practiced} 组</>}</p>
  <ul className="fr-parts">{bank.parts.map(([k,l])=><li key={k}><span>{l}</span><b className="hand">{bank.categories[k]||0}</b></li>)}</ul>
  <p className="fr-act"><a className="ac-go" href={bank.href}>进入题库 <ArrowRight size={18}/></a><a href={bank.href+'?view=mistakes'}>错题回顾</a>{[['bookmarks','我的收藏'],['notes','单词笔记'],['downloads','PDF 下载']].map(([q,l])=><a key={q} className="fr-more" href={bank.href+'?view='+q}>{l}</a>)}</p>
 </div>;
}
function Exams({stats,title=true}){
 return <section className="fr-bank" aria-label="题库练习">
  {title&&<header><Title id="fr-b" href="#/apprendre" text="题库练习"/><p className="ac-more">DELF 和 DALF 真题</p></header>}
  {BANKS.map(b=><Exam key={b.id} bank={b} practiced={stats.per[b.id].practiced}/>)}
  <p className="fr-soon">{UPCOMING_BANKS.map(b=>`${b.exam} ${b.level}`).join('、')} 正在整理</p>
 </section>;
}

export function Francais({v,home,level,part}){
 const playing=useSpeaking(),{user}=useAccount(),stats=useMemo(()=>overview(BANKS,user?.id),[user?.id]);
 const learn=<><Words key={home.book.id+home.book.unit} home={home} playing={playing}/><Grammar key={level} home={home} level={level} playing={playing}/><Sounds track={home.tracks.find(t=>t.id==='phonetique')} playing={playing}/></>;
 if(v==='3')return <div className={'wrap ac fr fr-3 '+part} key={part}>{part==='bank'?<Exams stats={stats} title={false}/>:learn}</div>;
 return <div className={'wrap ac fr fr-'+v}>{learn}<Exams stats={stats}/></div>;
}
export function PartSwitch({part,setPart}){
 return <div className="fr-seg" role="group" aria-label="学习或练题">{[['learn','学习'],['bank','题库练习']].map(([k,l])=><button key={k} type="button" aria-pressed={k===part} onClick={()=>setPart(k)}>{l}</button>)}</div>;
}
