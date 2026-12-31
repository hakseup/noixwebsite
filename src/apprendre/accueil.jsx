// 「系统学习」首页：单词占一半，直接翻看这一组的真词；语法、变位、发音各摆一点真实课程内容。
import React,{useState} from 'react';
import {ArrowRight,ChevronLeft,ChevronRight,Volume2} from 'lucide-react';
import {MODES,noteOf,phraseText,target} from '../mots-core.js';
import {useIpa} from '../mots-note.jsx';
import {canSpeak,speak,useSpeaking} from '../speech.js';
import {SOUNDS,VERBS,formText} from './exemples.js';
import {learnHref} from './data.js';

const lessonsOf=track=>track.groups.flatMap(g=>g.items.map(i=>({...i,href:learnHref(track.id,g.id,i.id)})));
function Listen({id,text,label,playing,big}){
 return canSpeak()&&<button type="button" className={'ac-play'+(big?' big':'')+(playing===id?' on':'')} aria-label={label} title={label} onClick={()=>speak(id,[text])}><Volume2 size={big?24:18}/></button>;
}

// 板块标题：每个字单独成一格，后面垫几颗圆点，动效都在 CSS 里。
export function Title({id,href,text,children}){
 return <h2 id={id}><a href={href} aria-label={text}><span className={'ac-t n'+text.length} aria-hidden="true">{[0,1,2,3,4].map(i=><i key={i}/>)}{[...text].map((c,i)=><b key={i} style={{'--i':i}}>{c}</b>)}</span>{children}</a></h2>;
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
   {home.due>0&&<a href="#/apprendre/vocabulaire/revision">今天复习 {home.due} 个</a>}
   <a href="#/apprendre/vocabulaire">{home.total} 个词，{MODES.length} 种练法</a></footer>
 </section>;
}

function Grammar({track,level,playing}){
 const all=lessonsOf(track),first=Math.max(0,all.findIndex(l=>l.id===track.next?.id)),[id,setId]=useState(null);
 // 从下一课开始，优先列自己水平的课。
 const order=[...all.slice(first),...all.slice(0,first)],mine=level?order.filter(l=>l.level===level):[];
 const list=[...mine,...order.filter(l=>!mine.includes(l))].slice(0,5),lesson=list.find(l=>l.id===id)||list[0];
 return <section className="ac-gram" aria-labelledby="ac-g">
  <header><Title id="ac-g" href={track.href} text="语法"><small>{track.total} 课</small></Title><a className="ac-more" href={lesson.href}>看讲解</a></header>
  <div className="ac-show" key={lesson.id}><p className="serif ac-line" lang="fr">{lesson.example}{'\u00a0'}</p><Listen id="ac-gram" text={lesson.example} label="朗读例句" playing={playing}/></div>
  <ul className="ac-tabs">{list.map(l=><li key={l.id}><button type="button" aria-pressed={l===lesson} onClick={()=>setId(l.id)}>{l.zh.replace(/（.*/,'')}</button></li>)}</ul>
 </section>;
}

function Verbs({track,playing}){
 const [n,setN]=useState(2),verb=VERBS[n],lesson=lessonsOf(track).find(l=>l.id===verb.id);
 return <section className="ac-verb" aria-labelledby="ac-v">
  <header><Title id="ac-v" href={track.href} text="动词变位"/><a className="ac-more" href={lesson.href}>看讲解</a></header>
  <ul className="ac-forms hand" lang="fr" key={verb.fr}>{verb.forms.map(f=><li key={f[0]}><button type="button" className={playing===formText(f)?'on':''} title="听发音" onClick={()=>speak(formText(f),[formText(f)])}><span>{f[0]}</span>{f[1]}</button></li>)}</ul>
  <ul className="ac-tabs" lang="fr">{VERBS.map((v,i)=><li key={v.fr}><button type="button" title={v.zh} aria-pressed={i===n} onClick={()=>setN(i)}>{v.fr}</button></li>)}</ul>
 </section>;
}

const NAMES={'u-ou':'u 和 ou',nasales:'鼻化元音',liaison:'联诵',intonation:'疑问语调'};
function Sounds({track,playing}){
 const list=lessonsOf(track).filter(l=>SOUNDS[l.id]),[id,setId]=useState('liaison'),lesson=list.find(l=>l.id===id)||list[0];
 return <section className="ac-son" aria-labelledby="ac-s">
  <header><Title id="ac-s" href={track.href} text="语音发音"/><a className="ac-more" href={lesson.href}>看讲解</a></header>
  <div className="ac-show" key={lesson.id}><p className="hand ac-line" lang="fr">{SOUNDS[lesson.id].split(/[{}]/).map((t,i)=>i%2?<em key={i}>{t}</em>:t)}{'\u00a0'}</p><Listen id="ac-son" text={lesson.example} label="听这一句" playing={playing}/><p className="ac-tip">{lesson.detail}</p></div>
  <ul className="ac-tabs">{list.map(l=><li key={l.id}><button type="button" aria-pressed={l===lesson} onClick={()=>setId(l.id)}>{NAMES[l.id]}</button></li>)}</ul>
 </section>;
}

export function Accueil({home,level}){
 const playing=useSpeaking(),track=id=>home.tracks.find(t=>t.id===id);
 return <div className="wrap ac ac-grid">
  <Words key={home.book.id+home.book.unit} home={home} playing={playing}/>
  <Grammar key={level} track={track('grammaire')} level={level} playing={playing}/>
  <Verbs track={track('conjugaison')} playing={playing}/>
  <Sounds track={track('phonetique')} playing={playing}/>
 </div>;
}
