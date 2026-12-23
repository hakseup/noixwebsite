// 版本 C「线路图」：单词是横贯页面的主线，五个水平是大站；语法、变位、发音从主线换乘往下走。
import React from 'react';
import {ArrowRight,Play} from 'lucide-react';
import {WordStats,startLabel} from './shared.jsx';

export function Metro({home}){
 const {book}=home,here=home.levels.some(b=>b.id===book.id)?book.id:'';
 return <div className="wrap ap-home ap-c">
  <section className="ap-m1">
   <div className="ap-m1-head">
    <div className="ap-plate"><h2>背单词</h2><span className="hand">Vocabulaire</span></div>
    <div className="ap-m1-info"><p>下一站：{book.zh}{book.unit?`，第 ${book.unit} 组`:''}</p><WordStats home={home}/></div>
    <a className="ap-go" href={book.start}><Play size={18} fill="currentColor"/> {startLabel(home)}</a>
   </div>
   <ol className="ap-line">{home.levels.map(b=><li key={b.id} className={(b.id===here?'here ':'')+(b.known===b.items.length?'done':'')}><a href={b.href}><i/><b className="hand">{b.id.toUpperCase()}</b><span>{b.zh.slice(3)}</span><small>{b.known} / {b.items.length} 词</small></a></li>)}</ol>
   <p className="ap-themes"><span>按主题学</span>{home.themes.slice(0,8).map(b=><a key={b.id} href={b.href}>{b.zh}</a>)}<a href="#/apprendre/vocabulaire">全部 {home.levels.length+home.themes.length} 本 <ArrowRight size={14}/></a></p>
  </section>
  <div className="ap-branches">{home.tracks.map(t=><section key={t.id} className={'ap-branch '+t.tone}>
   <a className="ap-branch-head" href={t.href}><i className="hand">{t.fr[0]}</i><h2>{t.zh}</h2><span className="hand">{t.fr}</span><small>{t.done} / {t.total}</small></a>
   <ol>{t.groups.map(g=><li key={g.id} className={g.done===g.items.length?'done':''}><a href={g.href}><i/>{g.zh}<span lang="fr">{g.fr}</span></a></li>)}</ol>
  </section>)}</div>
 </div>;
}
