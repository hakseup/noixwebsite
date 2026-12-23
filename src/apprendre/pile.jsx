// 版本 F「书堆」：五个水平是桌上叠起来的五本书，点哪本背哪本；右边一栏放其他三条线。
import React from 'react';
import {ArrowRight,Play} from 'lucide-react';
import {Next,Title,TrackHead,WordStats,startLabel,unitLabel} from './shared.jsx';

export function Pile({home}){
 const {book}=home;
 return <div className="wrap ap-home ap-f">
  <section className="ap-table">
   <div className="ap-side">
    <Title/>
    <p>{unitLabel(book)}</p>
    <a className="ap-go" href={book.start}><Play size={16} fill="currentColor"/> {startLabel(home)}</a>
    <WordStats home={home}/>
   </div>
   <div className="ap-pile">{[...home.levels].reverse().map(b=><a key={b.id} href={b.href} aria-current={b.id===book.id||undefined}><b className="hand">{b.id.toUpperCase()}</b><span>{b.zh.slice(3)}</span><small>{b.known} / {b.items.length}</small></a>)}</div>
   <p className="ap-topics"><span>按主题</span>{home.themes.slice(0,9).map(b=><a key={b.id} href={b.href}>{b.zh}</a>)}<a href="#/apprendre/vocabulaire">全部词书 <ArrowRight size={14}/></a></p>
  </section>
  <aside className="ap-column">{home.tracks.map(t=><section key={t.id}><TrackHead track={t}/><p>{t.groups.slice(0,5).map(g=><a key={g.id} href={g.href}>{g.zh}</a>)}</p><Next track={t}/></section>)}</aside>
 </div>;
}
