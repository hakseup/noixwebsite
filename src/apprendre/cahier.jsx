// 版本 D「笔记本」：摊开的本子，左页是进度和入口，右页直接列出这一组要背的词。
import React from 'react';
import {ArrowRight,Play,Volume2} from 'lucide-react';
import {canSpeak,sayWord} from '../speech.js';
import {Next,Title,TrackHead,WordStats,startLabel,unitLabel} from './shared.jsx';

export function Cahier({home}){
 const {book}=home,words=book.words.slice(0,8);
 return <div className="wrap ap-home ap-d">
  <section className="ap-book">
   <div className="ap-page">
    <Title/>
    <WordStats home={home}/>
    <ul className="ap-bars">{home.levels.map(b=><li key={b.id}><a href={b.href} aria-current={b.id===book.id||undefined}><b className="hand">{b.id.toUpperCase()}</b><span>{b.zh.slice(3)}</span><i><u style={{width:b.known/b.items.length*100+'%'}}/></i><small>{b.known} / {b.items.length}</small></a></li>)}</ul>
    <div className="ap-row"><a className="ap-go" href={book.start}><Play size={16} fill="currentColor"/> {startLabel(home)}</a><a className="ap-more" href="#/apprendre/vocabulaire">全部 {home.levels.length+home.themes.length} 本词书 <ArrowRight size={14}/></a></div>
   </div>
   <div className="ap-page ap-ruled">
    <p className="ap-ruled-head"><span>{unitLabel(book)}</span><small>{book.words.length} 个词</small></p>
    <ul>{words.map(w=><li key={w.id}><button type="button" disabled={!canSpeak()} aria-label={'朗读 '+w.fr} onClick={()=>sayWord(w.fr)}><Volume2 size={15}/></button><b lang="fr">{w.fr}</b><span>{w.zh}</span></li>)}</ul>
   </div>
  </section>
  <div className="ap-three">{home.tracks.map(t=><section key={t.id} className="ap-slip"><TrackHead track={t}/>{t.next&&<p lang="fr">{t.next.example}</p>}<Next track={t}/></section>)}</div>
 </div>;
}
