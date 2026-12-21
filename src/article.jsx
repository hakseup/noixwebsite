// 文章阅读页：#/lire/<文章id>。中法对照 / 仅法文切换、整篇朗读（逐段高亮）、收藏、生词与出处。
import React,{useCallback,useEffect,useState} from 'react';
import {ArrowLeft,Bookmark,BookmarkCheck,Play,Square,Languages} from 'lucide-react';
import {articleById,ARTICLES,frShortDate} from './articles.js';
import {speak,stopSpeaking,useSpeaking,canSpeak} from './speech.js';
import {useSaved,toggleSaved} from './news-live.js';
import {ArticleBody,QuestionBox,ToolRail,ToolDrawer,plain,isPara} from './longread.jsx';
import {ART} from './longread-art.js';
import './article.css';

export const articleTexts=a=>[a.title,a.lead,...a.body.filter(isPara).map(([fr])=>plain(fr))];
const KIND={recit:['长文','Récit'],histoire:['生活小事','Petite histoire']};

export function ArticlePage({id,Hero}){
 const a=articleById(id),[bilingual,setBilingual]=useState(true),[para,setPara]=useState(-1);
 const speaking=useSpeaking(),saved=useSaved(),[tab,setTab]=useState(null);
 const closeTab=useCallback(()=>setTab(null),[]);
 useEffect(()=>{if(a)document.title=a.zh+' · Maison Noix';},[a]);
 useEffect(()=>{if(speaking!==id)setPara(-1);},[speaking,id]);
 useEffect(()=>{setTab(null);},[id]);
 if(!a)return <>
  <Hero kicker={<>Actualités · <span>法国新闻</span></>} title="Introuvable." subtitle="这篇文章不存在或已下线。"/>
  <main className="grid-bg"><div className="wrap stack"><section className="card"><a className="link" href="#/lire"><ArrowLeft size={14}/> 回到法国新闻</a></section></div></main>
 </>;
 const [kindZh,kindFr]=KIND[a.kind];
 const isSaved=saved.includes(a.id),isSpeaking=speaking===a.id;
 // 朗读顺序：标题、导语、正文各段。正文第 i 段对应朗读序号 i+offset。
 const offset=a.lead?2:1;
 const listen=()=>isSpeaking?stopSpeaking():speak(a.id,articleTexts(a),{onParagraph:i=>setPara(i-offset)});
 const more=ARTICLES.filter(x=>x.id!==a.id&&x.kind===a.kind).slice(0,3);
 return <>
  <Hero className="article-hero" kicker={<>{kindFr} · <span>{kindZh}</span></>} title={a.title} subtitle={a.zh}
   aside={<p>{frShortDate(a.date)} · {a.level} · {a.minutes} 分钟 · {a.topic}</p>}/>
  <main className="grid-bg article-page"><div className="wrap article-layout">
   <article className="card article-card">
    <div className="article-toolbar">
     <a className="news-btn" href="#/lire"><ArrowLeft size={14}/> 法国新闻</a>
     <span className="article-tools">
      <button type="button" className={'news-btn'+(bilingual?' dark':'')} aria-pressed={bilingual} onClick={()=>setBilingual(v=>!v)}><Languages size={14}/> {bilingual?'中法对照':'仅法文'}</button>
      {canSpeak()&&<button type="button" className="news-btn" onClick={listen}>{isSpeaking?<><Square size={12} fill="currentColor"/> 停止朗读</>:<><Play size={13} fill="currentColor"/> 朗读全文</>}</button>}
      <button type="button" className={'news-btn'+(isSaved?' saved':'')} aria-pressed={isSaved} onClick={()=>toggleSaved(a.id)}>{isSaved?<BookmarkCheck size={15}/>:<Bookmark size={15}/>} {isSaved?'已收藏':'收藏'}</button>
     </span>
    </div>
    {a.heroArt?<figure className="article-figure"><div className="lr-hero-art" dangerouslySetInnerHTML={{__html:ART[a.heroArt]}}/>{a.heroNote&&<figcaption>{a.heroNote}</figcaption>}</figure>
     :a.image&&<figure className="article-figure"><div className="news-photo framed article-photo"><img src={a.image} alt=""/></div>{a.imageNote&&<figcaption>{a.imageNote}</figcaption>}</figure>}
    {a.lead&&<div className="article-lead"><p className="serif">{a.lead}</p>{bilingual&&<p className="article-zh">{a.leadZh}</p>}</div>}
    <ArticleBody a={a} bilingual={bilingual} para={para} openTab={setTab}/>
    <QuestionBox a={a}/>
    {more.length>0&&<section className="article-more-box"><h2 className="hand">À lire aussi · <span>继续读</span></h2>
     <ul className="article-more">{more.map(x=><li key={x.id}><a href={'#/lire/'+x.id}><span className="serif">{x.title}</span><small>{x.zh} · {x.minutes} 分钟</small></a></li>)}</ul>
    </section>}
    {a.sources?.length>0&&<footer className="article-end">编辑部综合整理{a.photos?' · 图片与视频的作者和授权见各自图注':''} · <button type="button" onClick={()=>setTab('src')}>查看全部来源</button></footer>}
   </article>
   <ToolRail a={a} tab={tab} openTab={setTab}/>
  </div></main>
  <ToolDrawer a={a} tab={tab} openTab={setTab} close={closeTab}/>
 </>;
}
