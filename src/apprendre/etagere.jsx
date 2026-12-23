// 版本 B「书架」：每本词书都是书架上的一本书，点书脊就抽出来；其他三条线是桌上摊开的练习本。
import React,{useState} from 'react';
import {ArrowRight,Play,Plus} from 'lucide-react';
import {bookHref} from '../mots.jsx';
import {WordStats} from './shared.jsx';

export function Etagere({home}){
 const [picked,setPicked]=useState(''),books=[...home.levels,...home.themes];
 const book=picked&&picked!==home.book.id?books.find(b=>b.id===picked):home.book;
 const resumed=home.resumed&&book===home.book;
 const spine=(b,i)=><button key={b.id} type="button" className={'ap-spine '+b.kind} data-c={i%6} data-h={i*5%4} aria-pressed={b.id===book.id} aria-label={`${b.zh}，${b.items.length} 词`} onClick={()=>setPicked(b.id)}>
  {b.kind==='level'?<><b className="hand">{b.id.toUpperCase()}</b><span>{b.zh.slice(3)}</span></>:<span>{b.zh}</span>}<i style={{height:b.known/b.items.length*100+'%'}}/>
 </button>;
 return <div className="wrap ap-home ap-b">
  <section className="ap-case">
   <header><h2>背单词</h2><span className="hand">Vocabulaire</span><p>点书脊挑一本词书</p><WordStats home={home}/></header>
   <div className="ap-case-body">
    <div className="ap-cover" data-c={books.findIndex(b=>b.id===book.id)%6}>
     <p className="hand">{book.fr}</p><h3>{book.zh}</h3>
     <p>{book.items.length} 词，已掌握 {book.known}</p>
     <a className="ap-go" href={book.start}><Play size={16} fill="currentColor"/> {resumed?'接着上次练':book.unit?`开始第 ${book.unit} 组`:'开始练'}</a>
     <a className="ap-peek" href={book.href}>翻开看看 <ArrowRight size={14}/></a>
    </div>
    <div className="ap-shelf"><div className="ap-row">
     {home.levels.map(spine)}<span className="ap-gap"/>{home.themes.map((b,i)=>spine(b,i+5))}
     <a className="ap-spine mine" href={bookHref('nouveau')}><Plus size={18}/><span>自己的词书</span></a>
    </div></div>
   </div>
  </section>
  <div className="ap-b-notes">{home.tracks.map(t=><section key={t.id} className={'ap-note '+t.tone}>
   <a className="ap-note-tab" href={t.href}><h2>{t.zh}</h2><span className="hand">{t.fr}</span></a>
   <ul>{t.groups.slice(0,t.id==='grammaire'?6:3).map(g=><li key={g.id}><a href={g.href}>{g.zh}<small>{g.done}/{g.items.length}</small></a></li>)}</ul>
   <a className="ap-next" href={t.next?.href||t.href}><span>{t.next?'下一课：'+t.next.zh:'已全部学完'}</span><ArrowRight size={16}/></a>
  </section>)}</div>
 </div>;
}
