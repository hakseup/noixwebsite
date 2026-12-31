// 「法语学习」首页，三列：单词直接翻看这一组的真词；语法收着语法点、动词变位和语音发音；真题练习用线条框，通向两套题库。
import React,{useMemo,useState} from 'react';
import {ArrowRight,ChevronLeft,ChevronRight,Lock,Volume2} from 'lucide-react';
import {useAccount} from '../account.jsx';
import {BANKS} from '../site.js';
import {overview} from '../progress.js';
import {noteOf,phraseText,target} from '../mots-core.js';
import {useIpa} from '../mots-note.jsx';
import {canSpeak,speak,useSpeaking} from '../speech.js';
import {SOUNDS,VERBS,formText} from './exemples.js';
import {learnHref} from './data.js';

const lessonsOf=track=>track.groups.flatMap(g=>g.items.map(i=>({...i,href:learnHref(track.id,g.id,i.id)})));
function Listen({id,text,label,playing,big}){
 return canSpeak()&&<button type="button" className={'ac-play'+(big?' big':'')+(playing===id?' on':'')} aria-label={label} title={label} onClick={()=>speak(id,[text])}><Volume2 size={big?24:18}/></button>;
}

// 板块标题：每个字下面垫一颗圆点，动效在 CSS 里。
function Title({id,href,text,children}){
 const Box=href?'a':'span';
 return <h2 id={id}><Box href={href} aria-label={text}><span className="ac-hop" aria-hidden="true">{[...text].map((c,i)=><span key={i} style={{'--i':i}}><i/><b>{c}</b></span>)}</span>{children}</Box></h2>;
}

function Words({home,playing}){
 const {book}=home,words=book.words,[n,setN]=useState(0),at=Math.min(n,words.length-1),word=words[at];
 const ipa=useIpa(word),note=noteOf(word);
 const go=i=>setN((i+words.length)%words.length);
 // 只露出当前词附近的十几个，翻到后面时跟着换一页。
 const page=Math.floor(at/12)*12,near=words.slice(page,page+12);
 return <section className="ac-words" aria-labelledby="ac-w">
  <header><Title id="ac-w" href="#/apprendre/vocabulaire" text="单词"/><a className="ac-more" href={book.href}>{book.zh}{book.unit?` · 第 ${book.unit} 组`:''}</a></header>
  <div className="ac-word" key={word.fr}>
   <p className="hand ac-big" lang="fr" style={{'--len':Math.max(9,target(word.fr).length)}}>{target(word.fr)}</p>
   <p className="ac-mean"><Listen id="ac-word" text={word.fr} label="听发音" playing={playing} big/>{ipa&&<span>[{ipa}]</span>}<b>{word.zh}</b></p>
   {note.parts&&<p className="ac-phrase"><span className="serif" lang="fr">{note.parts.map((t,i)=>i%2?<em key={i}>{t}</em>:t)}</span><Listen id="ac-phrase" text={phraseText(note.parts)} label="朗读例句" playing={playing}/><small>{note.zh}</small></p>}
  </div>
  <div className="ac-row"><ul className="ac-strip" aria-label="这一组的单词">{near.map((w,i)=><li key={w.fr}><button type="button" lang="fr" aria-pressed={page+i===at} onClick={()=>setN(page+i)}>{target(w.fr)}</button></li>)}</ul>
   <div className="ac-turn"><button type="button" aria-label="上一个词" onClick={()=>go(at-1)}><ChevronLeft size={24}/></button><button type="button" aria-label="下一个词" onClick={()=>go(at+1)}><ChevronRight size={24}/></button></div></div>
  <footer><a className="ac-go" href={book.start}>{home.resumed?'接着练这一组':'练这一组'} <ArrowRight size={18}/></a>
   {home.due>0&&<a href="#/apprendre/vocabulaire/revision">今天复习 {home.due} 个</a>}</footer>
 </section>;
}

const NAMES={'u-ou':'u 和 ou',nasales:'鼻化元音',liaison:'联诵',intonation:'疑问语调'};
const Tabs=({list,on,pick,...rest})=><ul className="ac-tabs" {...rest}>{list.map(([id,name])=><li key={id}><button type="button" aria-pressed={id===on} onClick={()=>pick(id)}>{name}</button></li>)}</ul>;

function Rules({track,level,playing}){
 const all=lessonsOf(track),first=Math.max(0,all.findIndex(l=>l.id===track.next?.id)),[id,setId]=useState(null);
 const order=[...all.slice(first),...all.slice(0,first)],mine=level?order.filter(l=>l.level===level):[];
 const list=[...mine,...order.filter(l=>!mine.includes(l))].slice(0,4),lesson=list.find(l=>l.id===id)||list[0];
 return <><div className="ac-show" key={lesson.id}><p className="serif ac-line" lang="fr">{lesson.example}{'\u00a0'}</p><Listen id="ac-gram" text={lesson.example} label="朗读例句" playing={playing}/></div>
  <Tabs list={list.map(l=>[l.id,l.zh.replace(/（.*/,'')])} on={lesson.id} pick={setId}/></>;
}
function Conj({playing}){
 const [n,setN]=useState(2),verb=VERBS[n];
 return <><ul className="ac-forms hand" lang="fr" key={verb.fr}>{verb.forms.map(f=><li key={f[0]}><button type="button" className={playing===formText(f)?'on':''} title="听发音" onClick={()=>speak(formText(f),[formText(f)])}><span>{f[0]}</span>{f[1]}</button></li>)}</ul>
  <Tabs lang="fr" list={VERBS.map((v,i)=>[i,v.fr])} on={n} pick={setN}/></>;
}
function Son({track,playing}){
 const list=lessonsOf(track).filter(l=>SOUNDS[l.id]),[id,setId]=useState('liaison'),lesson=list.find(l=>l.id===id)||list[0];
 return <><div className="ac-show" key={lesson.id}><p className="hand ac-line" lang="fr">{SOUNDS[lesson.id].split(/[{}]/).map((t,i)=>i%2?<em key={i}>{t}</em>:t)}{'\u00a0'}</p><Listen id="ac-son" text={lesson.example} label="听这一句" playing={playing}/></div>
  <Tabs list={list.map(l=>[l.id,NAMES[l.id]])} on={lesson.id} pick={setId}/></>;
}

function Grammar({home,level,playing}){
 const [g,c,s]=['grammaire','conjugaison','phonetique'].map(id=>home.tracks.find(t=>t.id===id));
 return <section className="ac-gram" aria-labelledby="ac-g"><header><Title id="ac-g" href={g.href} text="语法"><small>{g.total+c.total+s.total} 课</small></Title><a className="ac-more" href={g.href}>看讲解</a></header>
  <div className="ac-kinds">
   <div><h3><a href={g.href}>语法点</a></h3><Rules track={g} level={level} playing={playing}/></div>
   <div><h3><a href={c.href}>动词变位</a></h3><Conj playing={playing}/></div>
   <div><h3><a href={s.href}>语音发音</a></h3><Son track={s} playing={playing}/></div>
  </div></section>;
}

function Exam({bank,practiced,account}){
 return <article className="ac-exam">
  <a className="ac-cover" href={bank.href} tabIndex={-1} aria-hidden="true" style={{'--img':`url(${bank.image})`,'--img-pos':bank.imagePos}}/>
  <div className="ac-top"><h3><a className="hand" href={bank.href} lang="fr">{bank.exam} <b>{bank.level}</b></a></h3>
   <p>{bank.total} 组{practiced>0&&`，已练 ${practiced} 组`}{!account.entitled&&<button type="button" onClick={()=>account.open(account.user?'redeem':'login')}><Lock size={13}/> {account.user?'输入兑换码开通':'登录后开通'}</button>}</p></div>
  <ul className="ac-parts">{bank.parts.map(([k,l])=><li key={k}><span>{l}</span><b className="hand">{bank.categories[k]||0}</b></li>)}</ul>
  <p className="ac-act"><a className="btn primary" href={bank.href}>进入题库 <ArrowRight size={16}/></a><a className="btn" href={bank.href+'?view=mistakes'}>错题回顾</a></p>
 </article>;
}

export function Accueil({home,level}){
 const playing=useSpeaking(),account=useAccount(),stats=useMemo(()=>overview(BANKS,account.user?.id),[account.user?.id]);
 return <div className="wrap ac ac-grid">
  <Words key={home.book.id+home.book.unit} home={home} playing={playing}/>
  <Grammar key={level} home={home} level={level} playing={playing}/>
  <section className="ac-bank" aria-labelledby="ac-b"><header><Title id="ac-b" text="真题练习"/></header>
   {BANKS.map(b=><Exam key={b.id} bank={b} account={account} practiced={stats.per[b.id].practiced}/>)}</section>
 </div>;
}
