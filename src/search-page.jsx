// 搜索页：先给单词本身（释义、发音、加入生词本），再列出站内用到它的原句，词都标出来。
import React,{useDeferredValue,useEffect,useMemo,useState} from 'react';
import {ArrowRight,Check,Plus,Search,Volume2} from 'lucide-react';
import {useAccount} from './account.jsx';
import {useWordbook,canSpeak,speak} from './wordbook.js';
import {buildIndex,search} from './search.js';
import {lookup,lexKey} from './lexique.js';
import './search-page.css';

const KIND={recit:'长文',histoire:'生活小事',breve:'短讯',ecoute:'听一听'};
const FIRST=8,EMPTY={heads:[],forms:null,near:[]};
const readQuery=()=>new URLSearchParams(location.hash.split('?')[1]||'').get('q')||'';
const searchHref=q=>'#/recherche?q='+encodeURIComponent(q);

function Marked({text,ranges}){
 const out=[];let last=0;
 for(const [s,e] of ranges){if(s<last)continue;out.push(text.slice(last,s),<mark key={s}>{text.slice(s,e)}</mark>);last=e;}
 out.push(text.slice(last));
 return <>{out}</>;
}
// 没有标记的那一侧只是对照，太长时收成两行。
const Pair=({p})=><>
 {p.fr&&<span className={'serif sr-fr'+(p.hits.fr.length?'':' sr-clip')} lang="fr"><Marked text={p.fr} ranges={p.hits.fr}/></span>}
 {p.zh&&<span className={'sr-zh'+(p.hits.zh.length||!p.fr?'':' sr-clip')}><Marked text={p.zh} ranges={p.hits.zh}/></span>}
</>;
// 打开文章后直接跳到这一句，并标出同样的词。
function passageHref(id,p){
 const zh=!p.hits.fr.length,text=zh?p.zh:p.fr,marks=[...new Set(p.hits[zh?'zh':'fr'].map(([s,e])=>text.slice(s,e)))];
 return `#/lire/${id}?${new URLSearchParams({mot:marks.join('|'),phrase:text.slice(0,60)})}`;
}

function useLexique(q){
 const [state,setState]=useState({q:'',data:EMPTY});
 useEffect(()=>{
  if(!q.trim())return;
  let live=true;
  lookup(q).catch(()=>EMPTY).then(data=>{if(live)setState({q,data});});
  return()=>{live=false;};
 },[q]);
 return state.q===q?state.data:null;
}

function WordCard({w,book}){
 const saved=book.has(w.fr);
 return <li className="sr-word">
  <div className="sr-word-main">
   <p className="sr-word-head"><b className="serif" lang="fr">{w.fr}</b>{[w.ipa,w.pos,w.level].filter(Boolean).map(x=><small key={x} className="muted">{x}</small>)}</p>
   {w.form&&w.form!==w.fr&&<p className="muted small">你搜的 {w.form} 是它的一种形式</p>}
   <p className="sr-gloss">{w.zh}</p>
   {w.example&&<p className="sr-example"><span className="serif" lang="fr">{w.example}</span><span className="muted small">{w.exampleZh}</span></p>}
   {w.href&&<p className="small"><a className="link" href={w.href}>{w.from}</a></p>}
  </div>
  <div className="sr-word-tools">
   {canSpeak()&&<button type="button" className="word-btn" aria-label={'朗读 '+w.fr} onClick={()=>speak(w.fr)}><Volume2 size={16}/></button>}
   <button type="button" className="word-btn" disabled={saved} aria-label={(saved?'已在生词本：':'加入生词本：')+w.fr} title={saved?'已在生词本':'加入生词本'} onClick={()=>book.add({fr:w.fr,zh:w.zh,ipa:w.ipa,pos:w.pos,example:w.example})}>{saved?<Check size={16}/>:<Plus size={16}/>}</button>
  </div>
 </li>;
}

const Section=({title,count,children})=><section className="card"><div className="section-head"><h2>{title}</h2>{count&&<small className="muted">{count}</small>}</div>{children}</section>;

function Article({a}){
 const shown=a.found.slice(0,2),rest=a.found.length-shown.length;
 return <li className="sr-article">
  <p className="sr-source"><a href={'#/lire/'+a.id}>{a.zh}</a><small className="muted">{KIND[a.kind]} · {a.level}</small></p>
  {shown.map((p,i)=><a key={i} className="sr-line" href={passageHref(a.id,p)}><span className="sr-pair"><Pair p={p}/></span><ArrowRight size={15}/></a>)}
  {rest>0&&<details className="sr-more"><summary>这篇里还有 {rest} 处</summary>{a.found.slice(2).map((p,i)=><a key={i} className="sr-line" href={passageHref(a.id,p)}><span className="sr-pair"><Pair p={p}/></span><ArrowRight size={15}/></a>)}</details>}
 </li>;
}

export function SearchPage({Hero}){
 const initial=readQuery();
 const [q,setQ]=useState(initial),[seen,setSeen]=useState(initial),[all,setAll]=useState('');
 if(initial!==seen){setSeen(initial);setQ(initial);}
 const {user}=useAccount(),book=useWordbook(user?.id);
 const index=useMemo(buildIndex,[]);
 const term=useDeferredValue(q).trim(),lex=useLexique(term);
 const r=useMemo(()=>search(index,term,lex?.forms),[index,term,lex]);
 // 站内写好的词条优先，词典补上站内没有的词。
 const words=useMemo(()=>{
  const heads=lex?.heads||[],own=r.words.map(w=>({...w,form:undefined}));
  return [...own,...heads.filter(h=>!own.some(w=>w.head===lexKey(h.fr)))].slice(0,6);
 },[r,lex]);
 const nothing=!r.total&&!words.length,open=all===term,count=r.articles.reduce((n,a)=>n+a.count,0);
 const subtitle=!term?'搜单词、中文意思、语法点或文章里的话':!lex&&nothing?'正在查找…':nothing?`没有找到“${term}”`
  :[words.length&&`${words.length} 个单词`,r.articles.length&&`${r.articles.length} 篇文章里出现 ${count} 次`,r.lines.length&&`${r.lines.length} 个例句`,r.topics.length&&`${r.topics.length} 个知识点`,r.related.length&&`${r.related.length} 个词组`].filter(Boolean).join(' · ')||`“${term}”`;
 return <>
  <Hero kicker="Recherche · 搜索" title="Chercher." subtitle={subtitle}
   aside={<form className="search page-search" role="search" onSubmit={e=>{e.preventDefault();location.hash=searchHref(q.trim());}}>
    <Search size={16} aria-hidden="true"/><input aria-label="搜索全站" placeholder="例如：grève、房租、虚拟式" value={q} onChange={e=>setQ(e.target.value)}/>
   </form>}/>
  <main className="grid-bg"><div className="wrap stack sr">
   {!term?<section className="card"><p className="muted">输入一个法语单词或中文意思，这里会直接给出单词释义，再列出站内用到它的句子。法语可以不打重音符号。</p>
     <div className="row-actions">{['loyer','grève','房租','passé composé','虚拟式'].map(w=><a key={w} className="btn" href={searchHref(w)}>{w}</a>)}</div></section>
   :nothing?lex&&<section className="card"><p>没有找到“{term}”。检查一下拼写，或者换成中文意思再搜。</p></section>
   :<>
    {r.level==='prefix'&&r.total>r.pages.length&&<p className="sr-note">站内没有刚好是“{term}”的内容，下面是以它开头的词。</p>}
    {(words.length>0||lex?.near.length>0)&&<Section title="单词">
     {words.length>0&&<ul className="sr-words">{words.map(w=><WordCard key={w.fr} w={w} book={book}/>)}</ul>}
     {lex?.near.length>0&&<p className="sr-near muted small">拼写相近：{lex.near.slice(0,4).map(w=><a key={w} className="link" href={searchHref(w)}>{w}</a>)}</p>}
    </Section>}
    {r.related.length>0&&<Section title="相关词组" count={r.related.length+' 个'}>
     <ul className="sr-related">{r.related.slice(0,12).map(w=><li key={w.fr}><Pair p={w}/></li>)}</ul></Section>}
    {r.articles.length>0&&<Section title="文章里的原句" count={r.articles.length+' 篇'}>
     <ul className="sr-list">{r.articles.slice(0,open?undefined:FIRST).map(a=><Article key={a.id} a={a}/>)}</ul>
     {!open&&r.articles.length>FIRST&&<button type="button" className="btn" onClick={()=>setAll(term)}>再看 {r.articles.length-FIRST} 篇</button>}</Section>}
    {r.lines.length>0&&<Section title="例句" count={r.lines.length+' 句'}>
     <ul className="sr-list">{r.lines.slice(0,open?undefined:FIRST).map(p=><li key={p.fr} className="sr-pair"><Pair p={p}/><small className="muted">{p.source}</small></li>)}</ul>
     {!open&&r.lines.length>FIRST&&<button type="button" className="btn" onClick={()=>setAll(term)}>再看 {r.lines.length-FIRST} 句</button>}</Section>}
    {r.topics.length>0&&<Section title="语法、变位和发音" count={r.topics.length+' 个'}>
     <ul className="sr-list">{r.topics.slice(0,open?undefined:FIRST).map(t=><li key={t.href}><a className="sr-line" href={t.href}><span className="sr-pair">
      <span><b className="serif"><Marked text={t.fr} ranges={t.hits[0]?.fr||[]}/></b> <small className="muted"><Marked text={t.zh} ranges={t.hits[0]?.zh||[]}/> · {t.track} · {t.level}</small></span>
      {t.hits[1]&&<span className="sr-zh"><Marked text={t.detail} ranges={t.hits[1].fr}/></span>}
      {t.hits[2]&&<span className="serif sr-fr" lang="fr"><Marked text={t.example} ranges={t.hits[2].fr}/></span>}
     </span><ArrowRight size={15}/></a></li>)}</ul>
     {!open&&r.topics.length>FIRST&&<button type="button" className="btn" onClick={()=>setAll(term)}>再看 {r.topics.length-FIRST} 个</button>}</Section>}
    {r.pages.length>0&&<Section title="页面"><div className="row-actions">{r.pages.map(p=><a key={p.zh} className="btn" href={p.href}>{p.zh}</a>)}</div></Section>}
   </>}
   {term&&!nothing&&<p className="muted small sr-foot">搜索范围：法中词典、今日推送的词句、系统学习和法国新闻全文，不含题库里的题目。词典释义来自 <a className="link" href="/mots/NOTICE.txt" target="_blank" rel="noopener noreferrer">CFDICT 与 Wiktionary（CC BY-SA）</a>，仅供参考。</p>}
  </div></main>
 </>;
}
