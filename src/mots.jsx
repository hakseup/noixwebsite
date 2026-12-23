// 「系统学习 · 单词」：词书列表、词书页、自定义词书。练习界面在 mots-practice.jsx，规则在 mots-core.js。
import React,{useEffect,useMemo,useState} from 'react';
import {ArrowRight,Check,Cloud,CloudOff,FileUp,Pencil,Play,Plus,Search,Settings2,Trash2,Volume2} from 'lucide-react';
import {canSpeak,sayWord} from './speech.js';
import {useAccount} from './account.jsx';
import {useWordbook} from './wordbook.js';
import {LEVELS} from './learn-data.js';
import {articleById} from './articles.js';
import {lookup} from './lexique.js';
import {MAX_WORDS,MODES,SITE_BOOKS,formatWords,groupsOf,isDue,mastered,parseWords,target,wordKey} from './mots-core.js';
import {useMots} from './mots-store.js';
import {ModePills,Practice,SettingsDialog} from './mots-practice.jsx';
import {Ipa,Phrase,withNote} from './mots-note.jsx';
import {retrySync,useSyncStatus} from './mots-sync.js';
import './mots.css';

const BASE='#/apprendre/vocabulaire';
export const bookHref=(id,...rest)=>[BASE,id,...rest].filter(x=>x!==undefined&&x!=='').join('/');
const KIND_TITLES=[['mine','Mes livres','我的词书'],['level','Par niveau','按水平'],['theme','Par thème','按主题']];

function useBooks(mots,notebook){
 return useMemo(()=>{
  const seen=Object.values(mots.words).filter(r=>r.w);
  const auto=(id,fr,zh,words,empty)=>({id,kind:'mine',auto:true,fr,zh,empty,items:words.map(w=>({...w,id:wordKey(w.fr)}))});
  return [
   auto('revision','À revoir','今日复习',seen.filter(r=>isDue(r)).map(r=>r.w),'现在没有到期的单词。练过的词会按记忆规律，隔 1、2、4、7、15 天回到这里。'),
   auto('erreurs','Mes erreurs','错词本',seen.filter(r=>r.bad>0).map(r=>({...r.w,err:r.err})),'还没有错词。练习时答错的词会自动放进来，之后答对两次就会移走。'),
   auto('carnet','Mon carnet','生词本',notebook.words,'生词本还是空的。在首页、文章、搜索页或词书里点「加入生词本」，单词就会出现在这里。'),
   ...mots.books.map(b=>({...b,kind:'mine',fr:'Mon livre',zh:b.name,items:b.items.map(w=>({...w,id:wordKey(w.fr)}))})),
   ...SITE_BOOKS,
  ];
 },[mots.words,mots.books,notebook.words]);
}
// 文章里的「本文表达」也能当词书练，只从文章页进入，不占列表位置。
function articleBook(id){
 const a=id?.startsWith('lire-')&&articleById(id.slice(5));
 return a?{id,kind:'article',fr:'Dans l’article',zh:a.zh,back:'#/lire/'+a.id,items:(a.vocab||[]).map(([fr,zh])=>({id:wordKey(fr),fr,zh,pos:''}))}:null;
}

export function Mots({Hero,segments}){
 const {user}=useAccount(),scope=user?.id||'guest';
 return <Books key={scope} scope={scope} Hero={Hero} segments={segments}/>;
}
function Books({scope,Hero,segments}){
 const mots=useMots(scope),notebook=useWordbook(scope),books=useBooks(mots,notebook);
 const [,,id,action,unit]=segments,book=books.find(b=>b.id===id)||articleBook(id);
 const practising=action==='pratiquer';
 useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});},[id,practising]);
 if(id==='nouveau'||(book&&action==='modifier'&&!book.auto&&mots.books.some(b=>b.id===id)))return <BookEditor key={id} Hero={Hero} mots={mots} book={id==='nouveau'?null:mots.books.find(b=>b.id===id)}/>;
 if(book&&practising)return <Practice key={book.id+'/'+(unit||'')} Hero={Hero} mots={mots} notebook={notebook} book={book} unit={Number(unit)||0}/>;
 if(book)return <BookPage key={book.id} Hero={Hero} mots={mots} notebook={notebook} books={books} book={book} focus={action?decodeURIComponent(action):''}/>;
 return <Library Hero={Hero} mots={mots} books={books}/>;
}

// 学习记录保存在哪里，一眼能看到。
function SyncState(){
 const status=useSyncStatus(),account=useAccount();
 if(!account.ready)return null;
 if(!account.user)return <button type="button" className="mots-sync" onClick={()=>account.open('login')}><CloudOff size={15}/> 登录后，学习记录和词书会跟着账号走</button>;
 if(status==='error')return <button type="button" className="mots-sync" onClick={retrySync}><CloudOff size={15}/> 暂时没同步上，已存在本机，点这里重试</button>;
 return <span className="mots-sync" role="status">{status==='off'?<><CloudOff size={15}/> 云端同步还没开通，记录先存在本机</>:<><Cloud size={15}/> {status==='saving'?'正在同步…':'已同步到账号'}</>}</span>;
}
const countMastered=(mots,items)=>items.filter(w=>mots.isMastered(w.fr)).length;

/* ---------- 词书列表 ---------- */
function Library({Hero,mots,books}){
 const [kind,setKind]=useState('');
 const known=Object.values(mots.words).filter(mastered).length;
 return <>
  <Hero kicker={<><a href="#/apprendre">Apprendre</a> › Vocabulaire · <span>单词</span></>} title="Les mots." subtitle="挑一本词书，用听写、默写、选义把单词记牢。"
   aside={<div className="mots-hero">
    <p>已掌握 {known} 个词 · 错词 {books.find(b=>b.id==='erreurs').items.length} 个</p>
    <SyncState/>
    <div className="mots-pills" role="group" aria-label="词书分类">{[['','全部'],['level','按水平'],['theme','按主题'],['mine','我的词书']].map(([k,zh])=><button key={k} type="button" aria-pressed={kind===k} onClick={()=>setKind(k)}>{zh}</button>)}<a href={bookHref('nouveau')}><Plus size={15}/> 新建词书</a></div>
   </div>}/>
  <main className="grid-bg"><div className="wrap stack mots-library">
   {KIND_TITLES.filter(([k])=>!kind||k===kind).map(([k,fr,zh])=>{
    const list=books.filter(b=>b.kind===k);
    return <section key={k} className="card learn-tone mots-tone">
     <div className="section-head"><h2><span className="hand blue">{fr}</span> · {zh}</h2><small className="muted">{list.length} 本</small></div>
     <div className="mots-books">
      {list.map(b=>{const done=countMastered(mots,b.items);return <a key={b.id} href={bookHref(b.id)} className="mots-book">
       <b>{b.zh}</b><small className="hand">{b.fr}</small>
       <span className="muted small">{b.items.length} 词{b.items.length>0&&!['revision','erreurs'].includes(b.id)&&` · 已掌握 ${done}`}</span>
       {!['revision','erreurs'].includes(b.id)&&<progress max={b.items.length||1} value={done} aria-label={b.zh+'学习进度'}/>}
      </a>;})}
      {k==='mine'&&<a href={bookHref('nouveau')} className="mots-book new"><Plus size={20}/><b>自定义词书</b><span className="muted small">粘贴或导入自己的单词</span></a>}
     </div>
    </section>;
   })}
  </div></main>
 </>;
}

/* ---------- 一本词书 ---------- */
function BookPage({Hero,mots,notebook,books,book,focus}){
 const {settings}=mots,groups=groupsOf(book.items,settings.size);
 const focusIndex=focus?book.items.findIndex(w=>w.id===focus):-1;
 const [unit,setUnit]=useState(focusIndex<0?1:Math.floor(focusIndex/settings.size)+1),[query,setQuery]=useState(''),[level,setLevel]=useState(''),[dialog,setDialog]=useState(false);
 const current=unit>groups.length?1:unit; // 0 是整本
 const editable=mots.books.some(b=>b.id===book.id),levels=LEVELS.filter(l=>book.items.some(w=>w.level===l));
 const q=query.trim().toLocaleLowerCase(),filtering=q||level;
 const shown=(filtering||!current?book.items:groups[current-1]||[]).filter(w=>(!level||w.level===level)&&(!q||[w.fr,w.zh].some(t=>t.toLocaleLowerCase().includes(q))));
 useEffect(()=>{if(focus)document.querySelector('.learn-words .focused')?.scrollIntoView({block:'center'});},[focus]);
 const start=bookHref(book.id,'pratiquer',current||'tout');
 const title=current?`第 ${current} 组`:'整本词书';
 return <>
  <Hero kicker={<><a href={BASE}>Vocabulaire</a> › {book.fr}</>} title={book.fr+'.'} subtitle={`${book.zh} · ${book.items.length} 词 · 已掌握 ${countMastered(mots,book.items)}`}
   aside={book.items.length>0&&<div className="mots-hero">
    <ModePills value={settings.mode} onChange={mode=>mots.set({mode})}/>
    <div className="mots-hero-row"><button type="button" className="btn" onClick={()=>setDialog(true)}><Settings2 size={16}/> 练习设置</button><a className="btn primary" href={start}><Play size={14} fill="currentColor"/> 开始练{title}</a></div>
   </div>}/>
  <main className="grid-bg learn-tone mots-tone"><div className="wrap learn-layout">
   <aside className="card learn-sidebar mots-sidebar">
    <a className="link" href={book.back||BASE}>‹ {book.back?'回到文章':'全部词书'}</a>
    <nav aria-label="词书">{KIND_TITLES.map(([k,,zh])=><React.Fragment key={k}><p className="muted small">{zh}</p>{books.filter(b=>b.kind===k).map(b=><a key={b.id} href={bookHref(b.id)} aria-current={b.id===book.id?'location':undefined}><span>{b.zh}</span><small className="muted">{b.items.length}</small></a>)}</React.Fragment>)}</nav>
   </aside>
   <section className="card learn-list">
    {book.items.length===0?<div><h2>{book.zh}</h2><p className="muted">{book.empty||'这本词书里还没有单词。'}</p><div className="row-actions">{editable?<a className="btn primary" href={bookHref(book.id,'modifier')}><Pencil size={14}/> 添加单词</a>:<a className="btn" href={BASE}>去挑一本词书 <ArrowRight size={14}/></a>}</div></div>:<>
     <div className="mots-units" role="group" aria-label="选择练习的分组">
      {groups.length>1&&<button type="button" aria-pressed={!current} onClick={()=>setUnit(0)}><b>整本</b><small>{book.items.length} 词</small></button>}
      {groups.map((g,i)=>{const r=g.map(w=>mots.words[wordKey(w.fr)]).filter(Boolean),ok=r.reduce((n,x)=>n+x.ok,0),all=ok+r.reduce((n,x)=>n+x.ko,0),done=countMastered(mots,g);
       return <button key={i} type="button" aria-pressed={current===i+1} className={done===g.length?'done':''} onClick={()=>{setUnit(i+1);setQuery('');setLevel('');}}><b>第 {i+1} 组</b><small>{all?`正确率 ${Math.round(ok/all*100)}%`:`${g.length} 词`}{done===g.length&&' ✓'}</small></button>;})}
     </div>
     <div className="learn-toolbar">
      <label className="learn-search"><Search size={16}/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} aria-label="在这本词书里搜索" placeholder="搜索这本词书"/></label>
      {levels.length>1&&<div className="learn-filters" role="group" aria-label="按难度筛选">{['',...levels].map(l=><button type="button" className={l?'hand':''} key={l} aria-pressed={level===l} onClick={()=>setLevel(l)}>{l||'全部'}</button>)}</div>}
      <div className="learn-filters mots-show" role="group" aria-label="显示内容">{[['ipa','音标'],['phrase','例句']].map(([k,zh])=><button key={k} type="button" aria-pressed={settings[k]} onClick={()=>mots.set({[k]:!settings[k]})}>{zh}</button>)}</div>
      {editable&&<a className="btn" href={bookHref(book.id,'modifier')}><Pencil size={14}/> 编辑词书</a>}
     </div>
     {shown.length?<table className="learn-words mots-table"><thead><tr><th>单词 / 表达</th><th>词性</th><th>释义</th>{levels.length>0&&<th>难度</th>}<th>状态</th><th><span className="sr-only">发音和生词本</span></th></tr></thead>
      <tbody>{shown.map(w=>{const known=mots.isMastered(w.fr),saved=notebook.has(w.fr);return <tr key={w.id} className={w.id===focus?'focused':''}>
       <td className="serif" lang="fr">{w.fr}{w.err&&<small className="mots-err" title="上次写成">{w.err}</small>}<Ipa word={w} on={settings.ipa}/></td><td>{w.pos}</td><td>{w.zh||<span className="muted">没有释义</span>}{settings.phrase&&<Phrase word={w} play={sayWord}/>}</td>
       {levels.length>0&&<td><span className="hand learn-level-badge">{w.level}</span></td>}
       <td><button className="learn-status" type="button" aria-pressed={known} aria-label={w.fr+' 已掌握'} onClick={()=>mots.toggle(w)}>{known?'已掌握':'未掌握'}</button></td>
       <td className="mots-tools">{canSpeak()&&<button className="learn-status" type="button" aria-label={'朗读 '+w.fr} onClick={()=>sayWord(w.fr)}><Volume2 size={16}/></button>}
        {book.id==='carnet'?<button className="learn-status" type="button" aria-label={'从生词本删除 '+w.fr} onClick={()=>notebook.remove(w.fr)}><Trash2 size={16}/></button>
         :<button className="learn-status" type="button" disabled={saved} aria-label={(saved?'已在生词本：':'加入生词本：')+w.fr} title={saved?'已在生词本':'加入生词本'} onClick={()=>notebook.add(withNote(w))}>{saved?<Check size={16}/>:<Plus size={16}/>}</button>}</td>
      </tr>;})}</tbody></table>:<p className="muted">没有匹配的单词。</p>}
    </>}
   </section>
  </div></main>
  {dialog&&<SettingsDialog mots={mots} close={()=>setDialog(false)}/>}
 </>;
}

/* ---------- 自定义词书：新建和编辑 ---------- */
async function fillMeanings(items){
 const out=[...items];let missing=0;
 // 每次查 8 个，几百个词也不会同时发出太多请求。
 for(let i=0;i<out.length;i+=8)await Promise.all(out.slice(i,i+8).map(async(w,j)=>{
  if(w.zh)return;
  const head=(await lookup(target(w.fr)).catch(()=>null))?.heads[0];
  if(head)out[i+j]={...w,zh:head.zh,pos:w.pos||head.pos};else missing++;
 }));
 return {items:out,missing};
}
function BookEditor({Hero,mots,book}){
 const [name,setName]=useState(book?.name||''),[text,setText]=useState(()=>book?formatWords(book.items):''),[busy,setBusy]=useState(false),[note,setNote]=useState(''),[confirm,setConfirm]=useState(false);
 const items=useMemo(()=>parseWords(text),[text]),blank=items.filter(w=>!w.zh).length;
 const load=async file=>{
  if(!file)return;
  if(file.size>2e6){setNote('文件太大，请分成几份导入。');return;}
  const bytes=await file.arrayBuffer();let content;
  // Windows 上的 Excel 常把 CSV 存成 GBK。
  try{content=new TextDecoder('utf-8',{fatal:true}).decode(bytes);}catch{content=new TextDecoder('gbk').decode(bytes);}
  if(content.includes('\0')){setNote('读不了这种文件。请在 Excel 里另存为 CSV，或直接复制两列粘贴到下面。');return;}
  setText(t=>(t.trim()?t.trimEnd()+'\n':'')+content);if(!name)setName(file.name.replace(/\.[^.]+$/,'').slice(0,40));setNote('');
 };
 const fill=async()=>{setBusy(true);const r=await fillMeanings(items);setText(formatWords(r.items));setNote(r.missing?`还有 ${r.missing} 个词在词典里没找到，可以自己补上释义。`:'释义已补全，可以直接修改。');setBusy(false);};
 const save=async()=>{
  setBusy(true);
  const filled=blank?(await fillMeanings(items)).items:items,id=book?.id||'m-'+Date.now().toString(36);
  mots.saveBook({id,name:name.trim(),items:filled});
  location.hash=bookHref(id);
 };
 return <>
  <Hero kicker={<><a href={BASE}>Vocabulaire</a> › Mon livre</>} title={book?'Modifier.':'Mon livre.'} subtitle={book?'修改这本词书里的单词。':'把自己的单词做成一本词书。'} aside={<p>{items.length} 个词{blank>0&&` · ${blank} 个没有释义`}</p>}/>
  <main className="grid-bg"><div className="wrap mots-editor">
   <form className="card form" onSubmit={e=>{e.preventDefault();if(name.trim()&&items.length&&!busy)save();}}>
    <label>词书名称<input value={name} onChange={e=>setName(e.target.value)} maxLength={40} placeholder="例如：第三课生词" required/></label>
    <label>单词，一行一个<textarea value={text} onChange={e=>setText(e.target.value)} rows={11} spellCheck={false} placeholder={'la maison 房子\nle loyer, 房租\nprendre rendez-vous\t预约\nmanger'}/></label>
    <div className="row-actions">
     <button className="btn primary" disabled={!name.trim()||!items.length||busy}>{busy?'正在处理…':'保存词书'}</button>
     <label className="btn mots-file"><FileUp size={15}/> 导入 txt / csv<input type="file" accept=".txt,.csv,.tsv,text/plain,text/csv" onChange={e=>{load(e.target.files[0]);e.target.value='';}}/></label>
     {blank>0&&<button type="button" className="btn" disabled={busy} onClick={fill}>自动补全 {blank} 个释义</button>}
     {book&&(confirm?<button type="button" className="btn mots-danger" onClick={()=>{mots.removeBook(book.id);location.hash=BASE;}}>确定删除，不能恢复</button>:<button type="button" className="btn" onClick={()=>setConfirm(true)}><Trash2 size={14}/> 删除词书</button>)}
    </div>
    {note&&<p className="small" role="status">{note}</p>}
    <p className="muted small">中文释义可以不写，保存时会从站内词典自动补上。也可以直接从 Excel 复制两列粘贴。一本最多 {MAX_WORDS} 个词。登录后会同步到账号，换设备也能用。</p>
   </form>
   <aside className="card"><p className="hand kicker">Aperçu · <span>预览</span></p>
    {items.length?<ul className="mots-preview">{items.slice(0,200).map(w=><li key={w.fr}><b className="serif" lang="fr">{w.fr}</b><small className="muted">{w.pos}</small><span>{w.zh||<i className="muted">待补全</i>}</span></li>)}{items.length>200&&<li className="muted">还有 {items.length-200} 个词</li>}</ul>:<p className="muted">左边写下单词，这里会显示识别结果。</p>}
   </aside>
  </div></main>
 </>;
}
