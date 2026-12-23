// 文章阅读页：#/lire/<文章id>。中法对照 / 仅法文切换、整篇朗读（逐段高亮）、收藏、生词与出处。
import React,{useCallback,useEffect,useRef,useState} from 'react';
import {ArrowLeft,Bookmark,BookmarkCheck,Play,Square,Languages} from 'lucide-react';
import {articleById,ARTICLES,frShortDate} from './articles.js';
import {speak,stopSpeaking,useSpeaking,canSpeak} from './speech.js';
import {useSaved,toggleSaved} from './saved.js';
import {ArticleBody,QuestionBox,ToolRail,ToolDrawer,plain,isPara} from './longread.jsx';
import {ART} from './longread-art.js';
import {AudioPlayer} from './audio-player.jsx';
import {useFindInPage} from './find-in-page.js';
import './article.css';

export const articleTexts=a=>[a.title,a.lead,...a.body.filter(isPara).map(([fr])=>plain(fr))];
const KIND={recit:['长文','Récit'],histoire:['生活小事','Petite histoire'],breve:['短讯','Brève'],ecoute:['听一听','À écouter']};

// 长文头图：手绘 + 实拍拼在一起。style：polaroid（手绘上压一张照片）、split（左右对半）、sketch（照片上叠手绘线条）。
function HeroMix({a}){
 const {art,photo,style='polaroid',note}=a.hero,p=a.photos?.[photo];
 return <figure className="article-figure"><div className={'hm hm-'+(p?style:'solo')}>
  {p&&<div className="hm-photo"><img src={p.src} alt={p.title} style={{objectPosition:p.pos||'center'}}/></div>}
  <div className="hm-art" dangerouslySetInnerHTML={{__html:ART[art]}}/></div>
  <figcaption>{note||'插画：编辑部绘制'}{p&&<> · 实拍：<a href={p.url} target="_blank" rel="noopener noreferrer">{[p.author,p.license,p.site??'Wikimedia Commons'].filter(Boolean).join(' · ')}</a></>}</figcaption></figure>;
}

// 宽屏（>1100px）正文和学习工具左右并排；窄屏工具收进按钮和抽屉。
const WIDE='(min-width:1101px)';
function useWide(){
 const [wide,setWide]=useState(()=>typeof matchMedia==='function'&&matchMedia(WIDE).matches);
 useEffect(()=>{if(typeof matchMedia!=='function')return;const m=matchMedia(WIDE),f=()=>setWide(m.matches);f();m.addEventListener('change',f);return()=>m.removeEventListener('change',f);},[]);
 return wide;
}

export function ArticlePage({id,Hero}){
 const a=articleById(id),[bilingual,setBilingual]=useState(true),[para,setPara]=useState(-1);
 const speaking=useSpeaking(),saved=useSaved(),[tab,setTab]=useState(null),seek=useRef(null),wide=useWide();
 const closeTab=useCallback(()=>setTab(null),[]);
 useEffect(()=>{if(a)document.title=a.zh+' · Maison Noix';},[a]);
 useEffect(()=>{if(speaking!==id)setPara(-1);},[speaking,id]);
 useEffect(()=>{setTab(null);},[id]);
 useFindInPage('.article-card',id);
 if(!a)return <>
  <Hero kicker={<>Actualités · <span>法国新闻</span></>} title="Introuvable." subtitle="这篇文章不存在或已下线。"/>
  <main className="grid-bg"><div className="wrap stack"><section className="card"><a className="link" href="#/lire"><ArrowLeft size={14}/> 回到法国新闻</a></section></div></main>
 </>;
 const [kindZh,kindFr]=KIND[a.kind];
 const short=a.kind==='breve'||a.kind==='ecoute';
 const isSaved=saved.includes(a.id),isSpeaking=speaking===a.id;
 // 朗读顺序：标题、导语、正文各段。正文第 i 段对应朗读序号 i+offset。
 const offset=a.lead?2:1;
 const listen=()=>isSpeaking?stopSpeaking():speak(a.id,articleTexts(a),{onParagraph:i=>setPara(i-offset)});
 const more=ARTICLES.filter(x=>x.id!==a.id&&x.kind===a.kind).slice(0,3);
 return <>
  <Hero className="article-hero" kicker={<>{kindFr} · <span>{kindZh}</span></>} title={a.title} subtitle={a.zh}
   aside={<p>{frShortDate(a.date)} · {a.level} · {a.minutes} 分钟 · {a.topic}</p>}/>
  <main className="grid-bg article-page"><div className={"wrap article-layout"+(wide?" two":"")}>
   <article className="card article-card">
    <div className="article-toolbar">
     <a className="news-btn" href="#/lire"><ArrowLeft size={14}/> 法国新闻</a>
     <span className="article-tools">
      <button type="button" className={'news-btn'+(bilingual?' dark':'')} aria-pressed={bilingual} onClick={()=>setBilingual(v=>!v)}><Languages size={14}/> {bilingual?'中法对照':'仅法文'}</button>
      {!a.audio&&canSpeak()&&<button type="button" className="news-btn" onClick={listen}>{isSpeaking?<><Square size={12} fill="currentColor"/> 停止朗读</>:<><Play size={13} fill="currentColor"/> 朗读全文</>}</button>}
      <button type="button" className={'news-btn'+(isSaved?' saved':'')} aria-pressed={isSaved} onClick={()=>toggleSaved(a.id)}>{isSaved?<BookmarkCheck size={15}/>:<Bookmark size={15}/>} {isSaved?'已收藏':'收藏'}</button>
     </span>
    </div>
    {a.hero?<HeroMix a={a}/>:a.heroArt?<figure className="article-figure"><div className="lr-hero-art" dangerouslySetInnerHTML={{__html:ART[a.heroArt]}}/>{a.heroNote&&<figcaption>{a.heroNote}</figcaption>}</figure>
     :a.image&&<figure className="article-figure"><div className="news-photo framed article-photo"><img src={a.image} alt=""/></div>{a.imageNote&&<figcaption>{a.imageNote}</figcaption>}</figure>}
    {a.lead&&<div className="article-lead"><p className="serif">{a.lead}</p>{bilingual&&<p className="article-zh">{a.leadZh}</p>}</div>}
    {a.audio&&<><AudioPlayer key={a.id} audio={a.audio} title={a.title} onParagraph={setPara} seekRef={seek}/><p className="lr-note">点任意一段可以从那里开始听。文稿由编辑部根据下方来源撰写，合成语音朗读。</p></>}
    <ArticleBody a={a} bilingual={bilingual} para={para} openTab={setTab} onPara={a.audio?i=>seek.current?.(i):null}/>
    {short&&<aside className="lb-src"><b>来源</b>{a.sources.map(s=>s.url?<a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>:<span key={s.name}>{s.name}</span>)}<small>内容由编辑部用自己的话改写，想核对原文可以点来源。</small></aside>}
    <QuestionBox a={a}/>
    {more.length>0&&<section className="article-more-box"><h2 className="hand">À lire aussi · <span>继续读</span></h2>
     <ul className="article-more">{more.map(x=><li key={x.id}><a href={'#/lire/'+x.id}><span className="serif">{x.title}</span><small>{x.zh} · {x.minutes} 分钟</small></a></li>)}</ul>
    </section>}
    {!short&&a.sources?.length>0&&<footer className="article-end">编辑部综合整理{a.photos?' · 图片与视频的作者和授权见各自图注':''} · <button type="button" onClick={()=>setTab('src')}>查看全部来源</button></footer>}
   </article>
   {wide?<ToolDrawer docked a={a} tab={tab||(a.tips?'tip':'voc')} openTab={setTab} close={closeTab}/>:<ToolRail a={a} tab={tab} openTab={setTab}/>}
  </div></main>
  {!wide&&<ToolDrawer a={a} tab={tab} openTab={setTab} close={closeTab}/>}
 </>;
}
