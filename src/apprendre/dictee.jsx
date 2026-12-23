// 版本 E「听写」：页面正中就是一道听写题，打开就能练；其他三条线收在下面一张纸上。
import React,{useRef,useState} from 'react';
import {ArrowRight,Volume2} from 'lucide-react';
import {sayWord} from '../speech.js';
import {check,target} from '../mots-core.js';
import {Next,Title,TrackHead,WordStats,startLabel,unitLabel} from './shared.jsx';

export function Dictee({home,mots}){
 const {book}=home;
 return <div className="wrap ap-home ap-e">
  <section className="ap-desk">
   <header><Title/><WordStats home={home}/></header>
   <Try key={book.id} words={book.words} mots={mots}/>
   <footer>
    <ol>{home.levels.map(b=><li key={b.id} aria-current={b.id===book.id||undefined}><a href={b.href}><b className="hand">{b.id.toUpperCase()}</b> {b.zh.slice(3)}<i><u style={{width:b.known/b.items.length*100+'%'}}/></i></a></li>)}</ol>
    <a className="ap-go" href={book.start}>{startLabel(home)}<small>{unitLabel(book)}</small><ArrowRight size={18}/></a>
   </footer>
  </section>
  <div className="ap-sheet">{home.tracks.map(t=><section key={t.id}><TrackHead track={t}/><p>{t.groups.slice(0,4).map(g=><a key={g.id} href={g.href}>{g.zh}</a>)}</p><Next track={t}/></section>)}</div>
 </div>;
}

function Try({words:initial,mots}){
 const [words]=useState(initial),[i,setI]=useState(0),[typed,setTyped]=useState(''),[state,setState]=useState(''),recorded=useRef(false),input=useRef(null);
 const word=words[i%words.length];
 const next=()=>{const n=i+1;setI(n);setTyped('');setState('');recorded.current=false;sayWord(words[n%words.length].fr);input.current?.focus();};
 const submit=event=>{
  event.preventDefault();
  if(state==='right'){next();return;}
  if(!typed.trim()){sayWord(word.fr);return;}
  const {ok}=check(typed,word.fr,mots.settings);
  // 和练习页一样记进度，每个词只记第一次的对错。
  if(!recorded.current){recorded.current=true;mots.record(word,ok,typed);}
  setState(ok?'right':'wrong');sayWord(word.fr);
 };
 return <form className={'ap-try '+state} onSubmit={submit}>
  <button type="button" className="ap-say" onClick={()=>{sayWord(word.fr);input.current?.focus();}} aria-label="播放发音"><Volume2 size={30}/></button>
  <div>
   <label htmlFor="ap-try-input">{word.zh}<small>{word.pos}</small></label>
   <input id="ap-try-input" ref={input} value={typed} onChange={e=>{setTyped(e.target.value);if(state)setState('');}} readOnly={state==='right'} lang="fr" autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} placeholder="听发音，写出这个词"/>
   <p role="status">{state==='right'?'写对了，按回车听下一个':state==='wrong'?<>正确写法：<b lang="fr">{target(word.fr)}</b></>:'按回车检查'}</p>
  </div>
  <button type={state==='right'?'submit':'button'} className="ap-more" onClick={state==='right'?undefined:next}>{state==='right'?'下一个':'换一个'} <ArrowRight size={14}/></button>
 </form>;
}
