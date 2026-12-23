// 版本 A「词卡」：一叠能直接翻的单词卡占据首屏，其他三条线是三块彩色样张。
import React,{useState} from 'react';
import {ArrowRight,Play,RotateCcw,Volume2} from 'lucide-react';
import {canSpeak,sayWord} from '../speech.js';
import {MODES} from '../mots-core.js';
import {WordStats,startLabel} from './shared.jsx';

// 每条线用一小段真实的内容当样张。
const SPECIMENS={
 grammaire:<><span>le livre</span><span>la table</span><span>les amis</span></>,
 conjugaison:<><span>je vais</span><span>tu vas</span><span>nous allons</span></>,
 phonetique:<><span>tu ≠ tout</span><span>vin ≠ vent</span></>,
};

export function Cartes({home,mots}){
 const {book}=home;
 return <div className="wrap ap-home ap-a">
  <section className="ap-a-words">
   <div className="ap-a-copy">
    <p className="hand ap-fr">Vocabulaire</p>
    <h2>背单词</h2>
    <p className="ap-lead">{home.total} 个词，按水平和主题分成 {home.levels.length+home.themes.length} 本词书。</p>
    <a className="ap-go" href={book.start}><Play size={18} fill="currentColor"/> {startLabel(home)}<small>{book.zh} · {book.unit?`第 ${book.unit} 组`:'整本'}</small></a>
    <WordStats home={home}/>
   </div>
   <Deck key={book.id+book.unit} words={book.words}/>
   <nav className="ap-a-modes" aria-label="练习模式">{MODES.map(m=><a key={m.id} href={book.start} title={m.desc} aria-current={mots.settings.mode===m.id||undefined} onClick={()=>mots.set({mode:m.id})}>{m.zh}</a>)}<a className="ap-all" href="#/apprendre/vocabulaire">全部词书 <ArrowRight size={16}/></a></nav>
  </section>
  <div className="ap-a-tracks">{home.tracks.map(t=><section key={t.id} className={'ap-a-track '+t.tone}>
   <a className="ap-a-head" href={t.href}><h2>{t.zh}</h2><span className="hand">{t.fr}</span><small>{t.done} / {t.total}</small></a>
   <p className="hand ap-a-specimen" lang="fr" aria-hidden="true">{SPECIMENS[t.id]}</p>
   {t.next?<a className="ap-next" href={t.next.href}><span>下一课：{t.next.zh}</span><b className="hand">{t.next.level}</b><ArrowRight size={16}/></a>:<a className="ap-next" href={t.href}><span>已全部学完</span><ArrowRight size={16}/></a>}
  </section>)}</div>
 </div>;
}

function Deck({words}){
 const [i,setI]=useState(0),[shown,setShown]=useState(false),word=words[i%words.length];
 const next=()=>{setI(n=>n+1);setShown(false);};
 return <div className="ap-deck"><div className="ap-stack">
  <div className="ap-card">
   <div className="ap-card-top"><span>{word.pos}</span><span className="hand">{word.level}</span></div>
   <button type="button" className="ap-card-word" onClick={()=>setShown(s=>!s)} aria-expanded={shown}>
    <b lang="fr">{word.fr}</b><span>{shown?word.zh:'点一下看意思'}</span>
   </button>
   <div className="ap-card-tools">
    {canSpeak()?<button type="button" onClick={()=>sayWord(word.fr)}><Volume2 size={18}/> 听发音</button>:<span/>}
    <button type="button" onClick={next}><RotateCcw size={16}/> 换一张</button>
   </div>
  </div>
 </div></div>;
}
