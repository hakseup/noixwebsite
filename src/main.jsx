import React,{useEffect,useMemo,useState,useRef,useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import '@fontsource/nunito/400.css';
import '@fontsource/nunito/500.css';
import '@fontsource/nunito/700.css';
import 'lxgw-wenkai-webfont/lxgwwenkai-regular.css';
import {Search,Volume2,Plus,Layers,FileText,Headphones,Users,ArrowRight,Lock,Menu,X,Check,LogOut,UserRound,Shield,Bookmark,Play,Pause,Square} from 'lucide-react';
import {AccountProvider,useAccount,api} from './account.jsx';
import {THEMES,NIGHT_MODES,useTheme} from './theme.js';
import {NAV,HERO,TODAY,BANKS,UPCOMING_BANKS,NEWS} from './site.js';
import {Learn} from './learn.jsx';
import {NoixPage,NoixPill,NoixIcon,NOIX_BALANCE} from './noix.jsx';
import {Admin} from './admin.jsx';
import {About,Contribute,Sources,Contact,Favorites,SearchPage,FOOTER_LINKS,PAGE_TITLES} from './pages.jsx';
import {useWordbook,canSpeak,speak} from './wordbook.js';
import {overview} from './progress.js';
import {ARTICLES,articleById,frShortDate} from './articles.js';
import {ArticlePage,articleTexts} from './article.jsx';
import {useActualites,useSaved,shortDate} from './news-live.js';
import {speak as readAloud,stopSpeaking,useSpeaking} from './speech.js';
import './portal.css';
import './theme.css';

const readRoute=()=>location.hash.replace(/^#\/?/,'');
function useRoute(){
 const [route,setRoute]=useState(readRoute);
 useEffect(()=>{
  let previous=readRoute();
  const section=path=>path.split('?')[0].split('/').slice(0,2).join('/');
  const update=()=>{
   const next=readRoute();
   setRoute(next);
   if(section(previous)!==section(next))window.scrollTo({top:0,behavior:'instant'});
   previous=next;
  };
  window.addEventListener('hashchange',update);
  return()=>window.removeEventListener('hashchange',update);
 },[]);
 return route;
}
const frDate=()=>new Date().toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'});


function Header({route}){
 const account=useAccount(),[open,setOpen]=useState(false),[q,setQ]=useState('');
 useEffect(()=>setOpen(false),[route]);
 const initial=(account.user?.email||'').slice(0,1).toUpperCase()||'N';
 return <header className={'site-header'+(open?' nav-open':'')}>
  <a className="brand" href="#/" aria-label="胡桃法语首页"><span className="brand-mark"><img src="/images/logo.png" alt="" width="192" height="192"/></span><span><b>胡桃法语</b><small className="hand">Maison Noix</small></span></a>
  <button className="icon-btn nav-toggle" aria-label={open?'关闭导航':'打开导航'} aria-expanded={open} aria-controls="portal-navigation" onClick={()=>setOpen(v=>!v)}>{open?<X size={20}/>:<Menu size={20}/>}</button>
  <nav id="portal-navigation" className={'main-nav'+(open?' open':'')} aria-label="主导航">
   {NAV.map(n=><a key={n.id} href={'#/'+n.id} onClick={()=>setOpen(false)} className={route===n.id?'active':''} aria-current={route===n.id?'page':undefined}>{n.zh}<small className="hand">{n.fr}</small></a>)}
  </nav>
  <form className="search" role="search" onSubmit={e=>{e.preventDefault();location.hash='#/recherche?q='+encodeURIComponent(q.trim());}}>
   <Search size={16} aria-hidden="true"/><input aria-label="搜索" placeholder="搜索语法、词汇、文章" value={q} onChange={e=>setQ(e.target.value)}/>
  </form>
  <AvatarMenu initial={initial} route={route}/>
 </header>;
}

/* ---------- 头像菜单：账号 + 快速换主题色 ---------- */
const Swatch=({t,size})=><span className="swatch" style={{width:size,height:size,background:`linear-gradient(135deg,${t.swatch[0]} 0 50%,${t.swatch[1]} 50% 100%)`}} aria-hidden="true"/>;

function AvatarMenu({initial,route}){
 const account=useAccount(),[pref,setPref,active]=useTheme(),[open,setOpen]=useState(false),[busy,setBusy]=useState(false),box=useRef(null);
 useEffect(()=>setOpen(false),[route]);
 useEffect(()=>{
  if(!open)return;
  const away=e=>{if(box.current&&!box.current.contains(e.target))setOpen(false);};
  const key=e=>{if(e.key==='Escape')setOpen(false);};
  document.addEventListener('mousedown',away);document.addEventListener('keydown',key);
  return()=>{document.removeEventListener('mousedown',away);document.removeEventListener('keydown',key);};
 },[open]);
 const go=mode=>{setOpen(false);account.open(mode);};
 const logout=async()=>{setBusy(true);try{await api('logout',{});await account.refresh();setOpen(false);}catch{go('account');}finally{setBusy(false);}};
 const current=THEMES.find(t=>t.id===pref.theme);
 const u=account.user;
 return <div className="avatar-wrap" ref={box}>
  <NoixPill/>
  <button className={'avatar'+(open?' open':'')} aria-label={u?'我的账号与外观':'登录与外观'} aria-haspopup="true" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{u?initial:<span className="hand">N</span>}</button>
  {open&&<div className="avatar-menu card" role="menu">
   {u?<div className="menu-user"><span className="menu-initial hand">{initial}</span><div><b>{u.email}</b><small>{account.entitled?'DELF B2 已开通':'DALF C1 开放使用'}</small></div></div>
    :<div className="menu-user"><span className="menu-initial hand">N</span><div><b>还没有登录</b><small>登录后学习记录自动云端同步</small></div></div>}
   {u?<>
    <button role="menuitem" onClick={()=>go('account')}><UserRound size={16}/> 我的学习账号</button>
    <a role="menuitem" className="menu-noix" href="#/noix"><NoixIcon size={16}/> 我的核桃 · 小铺<b className="hand">{NOIX_BALANCE}</b></a>
    <a role="menuitem" href="#/favoris"><Bookmark size={16}/> 我的收藏</a>
    {u.admin&&<a role="menuitem" href="#/admin"><Shield size={16}/> 管理后台</a>}
   </>:<>
    <button role="menuitem" onClick={()=>go('login')}><UserRound size={16}/> 登录</button>
    <button role="menuitem" onClick={()=>go('register')}><Plus size={16}/> 注册账号</button>
    <a role="menuitem" className="menu-noix" href="#/noix"><NoixIcon size={16}/> 我的核桃 · 小铺<b className="hand">{NOIX_BALANCE}</b></a>
    <a role="menuitem" href="#/favoris"><Bookmark size={16}/> 我的收藏</a>
   </>}
   <div className="menu-theme">
    <p className="menu-head"><span className="hand">Apparence</span><span>外观 · 主题色</span></p>
    <div className="swatches" role="radiogroup" aria-label="主题色">{THEMES.map(t=><button key={t.id} role="radio" aria-checked={pref.theme===t.id} aria-label={`${t.fr} · ${t.zh}`} title={`${t.fr} · ${t.zh}`} className={pref.theme===t.id?'on':''} onClick={()=>setPref({theme:t.id})}><Swatch t={t} size={28}/></button>)}</div>
    <p className="menu-current">当前：<b>{current.fr} · {current.zh}</b>{active!==pref.theme&&<span>（夜间显示 Nuit）</span>}</p>
    <label className="menu-toggle"><span>晚上自动切换到 Nuit 夜间主题</span><input type="checkbox" checked={pref.night!=='off'} onChange={e=>setPref({night:e.target.checked?'night':'off'})}/><i aria-hidden="true"/></label>
    <a className="menu-more" href="#/reglages">更多外观设置 ›</a>
   </div>
   {u&&<button role="menuitem" className="menu-quiet" disabled={busy} onClick={logout}><LogOut size={16}/> 退出登录</button>}
  </div>}
 </div>;
}

function Hero({title,subtitle,kicker,aside,className=''}){
 return <section className={'hero '+className}><div className="wrap hero-inner">
  <div>{kicker&&<p className="hand hero-kicker">{kicker}</p>}<h1 className="hand">{title}</h1>{subtitle&&<p className="hero-sub">{subtitle}</p>}</div>
  {aside&&<div className="hero-aside">{aside}</div>}
 </div></section>;
}

function BankTile({bank,practiced}){
 return <a className="bank-tile" href={bank.href} style={{'--img':`url(${bank.image})`,'--img-pos':bank.imagePos}}>
  <span className="hand bank-name">{bank.exam} {bank.level}</span>
  <span className="bank-meta"><b className="hand">{bank.total}</b> 组 · 已练 {practiced}</span>
 </a>;
}
const SoonTile=({b})=><div className="bank-tile soon" aria-disabled="true"><span className="hand bank-name">{b.level}</span><small>即将上线</small><span className="bank-meta">{b.exam} {b.level} · 题库整理中</span></div>;

function Home(){
 const account=useAccount(),[tab,setTab]=useState('word'),book=useWordbook(account.user?.id);
 const stats=useMemo(()=>overview(BANKS,account.user?.id),[account.user?.id]);
 const word=TODAY.word,sentence=TODAY.sentence,live=useActualites(),saved=useSaved(),headline=ARTICLES.find(a=>a.feature)||ARTICLES[0];
 const name=account.user?.email?.split('@')[0];
 return <>
  <Hero className="home-hero" title={<>{HERO.line1}<br/>{HERO.line2}</>} subtitle={`你好${name?' '+name:''}，今天想从哪里开始？`}
   aside={<><p className="hand hero-date">{frDate()}</p><p>连续学习 {stats.streak} 天 · 本周学习 {stats.thisWeek} 天 · 已练 {stats.practiced} 组题</p></>}/>
  <HomeDashboard><div className="grid-bg home-tiles"><div className="wrap home-grid">
   <section className="card bank-card">
    <p className="hand kicker">Banque d’exercices</p><h2>题库练习</h2>
    <p className="muted">DELF / DALF 真题，听力、阅读、写作、口语四项都有。做完看复盘解析和原文定位。</p>
    <div className="bank-tiles">{BANKS.map(b=><BankTile key={b.id} bank={b} practiced={stats.per[b.id].practiced}/>)}{UPCOMING_BANKS.map(b=><SoonTile key={b.level} b={b}/>)}</div>
   </section>
   <section className="card today-card">
    <div className="today-main">
     <div className="today-head"><p className="hand kicker green">Aujourd’hui · <span>今日推送</span></p>
      <div className="tabs" role="tablist">{[['word','一词'],['sentence','一句'],['news','新闻']].map(([id,l])=><button key={id} role="tab" aria-selected={tab===id} className={tab===id?'active':''} onClick={()=>setTab(id)}>{l}</button>)}</div></div>
     <div className="today-stack"><div className={'today-body'+(tab==='word'?'':' off')} inert={tab!=='word'} aria-hidden={tab!=='word'}><p className="hand word">{word.fr}</p><p className="muted small">{word.ipa} {word.pos} · {word.theme}</p><p>{word.zh}</p><p className="example" title={word.exampleZh}>{word.example}</p></div>
     <div className={'today-body'+(tab==='sentence'?'':' off')} inert={tab!=='sentence'} aria-hidden={tab!=='sentence'}><p className="quote">{sentence.fr}</p><p>{sentence.zh} <span className="muted small">—— {sentence.source}</span></p><p className="muted small">{sentence.note}</p></div>
     <div className={'today-body'+(tab==='news'?'':' off')} inert={tab!=='news'} aria-hidden={tab!=='news'}><p className="serif today-headline">{headline.title}</p><p>{headline.zh} · {headline.level} · {headline.minutes} 分钟</p><p className="muted small">{headline.lead||headline.summary}</p><a className="link" href={'#/lire/'+headline.id}>中法对照读全文 <ArrowRight size={14}/></a></div></div>
     <div className="today-actions"><button type="button" disabled={!canSpeak()} title={canSpeak()?'朗读'+(tab==='sentence'?'今日一句':'今日一词'):'当前浏览器不支持朗读'} onClick={()=>speak(tab==='sentence'?TODAY.sentence.fr:TODAY.word.fr)}><Volume2 size={16}/> 听发音</button>{book.has(TODAY.word.fr)?<a href="#/favoris"><Check size={16}/> 已在生词本</a>:<button type="button" onClick={()=>book.add(TODAY.word)}><Plus size={16}/> 加入生词本</button>}<a href={'#/apprendre/vocabulaire/'+word.unit[0]}><Layers size={16}/> 「{word.unit[1]}」词汇单元</a></div>
    </div>
    <aside className="today-news"><p className="hand kicker orange">{live.breves.length?'En direct':'À lire'} · <span>今日新闻</span></p>
     {live.breves.length?live.breves.slice(0,3).map(n=><a key={n.link} className="news-line" href={n.link} target="_blank" rel="noopener noreferrer" title={n.title}><span className="serif">{n.title}</span><small>{n.source} · {shortDate(n.date)}</small></a>)
      :ARTICLES.slice(0,3).map(n=><a key={n.id} className="news-line" href={'#/lire/'+n.id}><span className="serif">{n.title}</span><small>{n.level} · {n.minutes} 分钟 · 中法对照</small></a>)}
    </aside>
   </section>
   <SectionCard to="apprendre" icon={FileText} tone="green" fr="Apprendre" zh="系统学习" desc="按语法、词汇、变位和发音选择学习内容。" foot={<>即将开课 · <span className="hand orange">A1 → C2</span></>}/>
   <SectionCard to="lire" icon={Headphones} tone="blue" fr="Actualités" zh="法国新闻" desc="按主题和难度浏览法国新闻。" foot={live.breves.length?<>今日 <b className="hand orange">{live.breves.length}</b> 条短讯 · 实时更新</>:<><b className="hand orange">{ARTICLES.length}</b> 篇中法对照读物</>}/>
   <SectionCard to="professeurs" icon={Users} tone="red" fr="Professeurs" zh="找老师" desc="了解法语辅导方向与教师招募进展。" foot={<>老师招募中 · <span className="hand orange">bientôt</span></>}/>
  </div></div>
  <div className="home-quick-strip"><div className="wrap"><QuickBar saved={book.words.length+saved.length}/></div></div></HomeDashboard>
 </>;
}

function HomeDashboard({children}){
 const frame=useRef(null),content=useRef(null);
 useLayoutEffect(()=>{
  const fit=()=>{
   const page=frame.current,dashboard=content.current;
   const desktop=window.matchMedia('(min-width: 901px)').matches;
   const available=document.documentElement.clientHeight-page.getBoundingClientRect().top+window.scrollY;
   const height=dashboard.offsetHeight;
   const scale=desktop&&height>0?Math.max(0,Math.min(1,available/height)):1;
   page.style.setProperty('--dashboard-scale',scale||1);
   page.style.setProperty('--dashboard-height',desktop?Math.max(0,available)+'px':'auto');
  };
  const observer=new ResizeObserver(fit);
  observer.observe(content.current);
  observer.observe(frame.current.previousElementSibling);
  observer.observe(frame.current.parentElement.querySelector('.site-header'));
  window.addEventListener('resize',fit);
  fit();
  return()=>{observer.disconnect();window.removeEventListener('resize',fit);};
 },[]);
 return <main className="home-dashboard" ref={frame}><div className="home-dashboard-content" ref={content}>{children}</div></main>;
}

const SectionCard=({to,icon:Icon,tone,fr,zh,desc,foot})=><a className="card section-card" href={'#/'+to}>
 <span className={'icon-bubble '+tone}><Icon size={20}/></span><p className={'hand kicker '+tone}>{fr}</p><h2>{zh}</h2><p className="muted">{desc}</p><p className="small foot">{foot}</p>
</a>;

function QuickBar({saved}){
 // 题库只从「题库」入口进入；错题和题目收藏留在各题库里。「我的收藏」是题库以外的全站内容。
 const items=[
  ...BANKS.map(b=>({href:b.href,label:`${b.exam} ${b.level} 题库`,n:b.total})),
  {href:'#/noix/boutique',label:'核桃小铺',n:NOIX_BALANCE},
  {href:'#/favoris',label:'我的收藏',n:saved||null},
  {href:'#/professeurs',label:'我的课程'},
 ];
 return <nav className="quick-bar" aria-label="快速入口"><span className="hand">Accès rapide</span><div>{items.map(i=><a key={i.label} href={i.href}>{i.label}{i.n!=null&&<b className="hand">{i.n}</b>}</a>)}</div></nav>;
}

/* ---------- 题库练习 ---------- */
function Exercises(){
 const account=useAccount(),stats=useMemo(()=>overview(BANKS,account.user?.id),[account.user?.id]);
 return <>
  <Hero kicker="Banque d’exercices" title="S’exercer" subtitle="DELF / DALF 真题题库：听力、阅读、写作、口语，做完看复盘解析和原文定位。"
   aside={<p>共 {BANKS.reduce((n,b)=>n+b.total,0)} 组练习 · 已练 {stats.practiced} 组</p>}/>
  <main className="grid-bg"><div className="wrap stack">
   {BANKS.map(b=><section key={b.id} className="card bank-row">
    <a className="bank-cover" href={b.href} style={{'--img':`url(${b.image})`,'--img-pos':b.imagePos}}><span className="hand">{b.exam} {b.level}</span></a>
    <div className="bank-info">
     <p className="hand kicker orange">{b.exam} {b.level} · Banque complète</p>
     <h2>{b.exam} {b.level} 题库 <small className="muted">{b.total} 组</small></h2>
     <p className="muted small">{b.note}</p>
     <ul className="parts">{b.parts.map(([k,l])=><li key={k}><span>{l}</span><b className="hand">{b.categories[k]||0}</b></li>)}</ul>
     <div className="row-actions">
      <a className="btn primary" href={b.href}>进入题库 <ArrowRight size={16}/></a>
      <a className="btn" href={b.href+'?view=mistakes'}>错题回顾</a>
      <a className="btn" href={b.href+'?view=bookmarks'}>我的收藏</a>
      <a className="btn" href={b.href+'?view=notes'}>单词笔记</a>
      <a className="btn" href={b.href+'?view=downloads'}>PDF 下载</a>
      {!account.entitled&&<button className="btn ghost" onClick={()=>account.open(account.user?'redeem':'login')}><Lock size={14}/> {account.user?'输入兑换码开通':'登录后开通'}</button>}
     </div>
     <p className="small muted">本机已练 {stats.per[b.id].practiced} 组 · 收藏 {stats.per[b.id].bookmarks} 组</p>
    </div>
   </section>)}
   <div className="soon-row">{UPCOMING_BANKS.map(b=><div key={b.level} className="card soon-card"><span className="hand big">{b.level}</span><p>{b.exam} {b.level} 题库</p><small className="muted">题库整理中 · 即将上线</small></div>)}</div>
  </div></main>
 </>;
}

/* ---------- 法国新闻 ---------- */
const match=(q,...fields)=>!q||fields.some(f=>String(f||'').toLowerCase().includes(q));
const SectionTitle=({fr,zh,note,tone='orange',onAll,all='全部'})=><div className="news-section-head">
 <h2 className={'hand '+tone}>{fr} · <span>{zh}</span></h2>{note&&<p className="muted">{note}</p>}
 {onAll&&<button type="button" className="news-all" onClick={onAll}>{all} ›</button>}
</div>;
const NewsPhoto=({src,className=''})=><div className={'news-photo '+className}><img src={src} alt="" loading="lazy"/></div>;

// 桌面端让「长文 + 短讯」这一排刚好落在首屏内：按窗口高度算出这一排的高度。
function useNewsFit(){
 const ref=useRef(null);
 useLayoutEffect(()=>{
  const fit=()=>{
   const el=ref.current;if(!el)return;
   const top=el.getBoundingClientRect().top+window.scrollY;
   el.style.setProperty('--news-fit',Math.max(340,Math.min(440,document.documentElement.clientHeight-top-20))+'px');
  };
  fit();
  window.addEventListener('resize',fit);
  const o=new ResizeObserver(fit);o.observe(document.querySelector('.site-header'));
  return()=>{window.removeEventListener('resize',fit);o.disconnect();};
 });
 return ref;
}

// 音频列表：优先播放 RFI《简易法语新闻》最新几期；新闻源暂时不可用时，改为用浏览器朗读站内文章。
function AudioList({audios,fallback}){
 const [playing,setPlaying]=useState(null),player=useRef(null),speaking=useSpeaking();
 useEffect(()=>()=>player.current?.pause(),[]);
 const toggle=a=>{
  const el=player.current;if(!el)return;
  if(playing===a.audio){el.pause();setPlaying(null);return;}
  el.src=a.audio;el.play().then(()=>setPlaying(a.audio)).catch(()=>setPlaying(null));
 };
 if(audios.length)return <ul className="news-card news-audios">
  <audio ref={player} preload="none" onEnded={()=>setPlaying(null)} onPause={()=>setPlaying(p=>player.current?.ended||player.current?.paused?null:p)}/>
  {audios.map(a=><li key={a.audio}>
   <button type="button" className={'news-play'+(playing===a.audio?' on':'')} aria-label={(playing===a.audio?'暂停 ':'播放 ')+a.title} onClick={()=>toggle(a)}>{playing===a.audio?<Pause size={16} fill="currentColor"/>:<Play size={16} fill="currentColor"/>}</button>
   <div><a href={a.link} target="_blank" rel="noopener noreferrer"><p className="serif">{a.title}</p></a><p className="news-zh">RFI 简易法语新闻 · {shortDate(a.date)}</p></div><small className="muted">{a.minutes?a.minutes+' 分钟':''}</small>
  </li>)}
 </ul>;
 return <ul className="news-card news-audios">{fallback.map(a=><li key={a.id}>
  <button type="button" className={'news-play'+(speaking===a.id?' on':'')} disabled={!canSpeak()} aria-label={(speaking===a.id?'停止朗读 ':'朗读 ')+a.title} onClick={()=>speaking===a.id?stopSpeaking():readAloud(a.id,articleTexts(a))}>{speaking===a.id?<Square size={13} fill="currentColor"/>:<Play size={16} fill="currentColor"/>}</button>
  <div><a href={'#/lire/'+a.id}><p className="serif">{a.title}</p></a><p className="news-zh">{a.zh} · 朗读</p></div><small className="muted">{a.minutes} 分钟</small>
 </li>)}</ul>;
}

function Read({segments=[],Hero}){
 if(segments[1])return <ArticlePage id={segments[1]} Hero={Hero}/>;
 return <NewsHome/>;
}
function NewsHome(){
 const [filter,setFilter]=useState('all');
 const live=useActualites(),saved=useSaved(),speaking=useSpeaking();
 const term='';
 const show=id=>filter==='all'||filter===id;
 const pick=id=>{setFilter(id);window.scrollTo({top:0,behavior:'smooth'});};
 const f=ARTICLES.find(a=>a.feature);
 const feature=f&&match(term,f.title,f.zh,f.lead,f.leadZh)?f:null;
 const breves=live.breves.filter(b=>match(term,b.title,b.summary));
 const histoires=ARTICLES.filter(a=>a.kind==='histoire'&&match(term,a.title,a.zh,...a.body.flat()));
 const recits=ARTICLES.filter(a=>a.kind==='recit'&&!a.feature&&match(term,a.title,a.zh,a.summary,...a.body.flat()));
 const audios=live.audios.filter(a=>match(term,a.title,a.summary));
 const spoken=ARTICLES.filter(a=>a.kind==='histoire'&&match(term,a.title,a.zh)).slice(0,4);
 const savedList=saved.map(articleById).filter(Boolean);
 const brevesBox=show('breves')&&(breves.length>0||!term);
 const audioBox=show('ecouter')&&(audios.length>0||(live.status!=='loading'&&spoken.length>0));
 const top=(show('recits')&&feature)||brevesBox;
 const any=filter==='saved'||top||(show('histoires')&&histoires.length)||(show('recits')&&recits.length)||audioBox;
 const h=NEWS.hero,topRef=useNewsFit();
 return <>
  <Hero kicker={<>{h.kicker} · <span>{h.kickerZh}</span></>} title={h.title} subtitle={h.subtitle} className="news-hero" aside={<div className="news-toolbar">
    <div className="news-tools">
     <button type="button" className="news-saved" aria-pressed={filter==='saved'} onClick={()=>setFilter(filter==='saved'?'all':'saved')}><Bookmark size={16} fill={filter==='saved'?'currentColor':'none'}/> 收藏{saved.length>0&&' '+saved.length}</button>
    </div>
    <div className="news-filters" role="group" aria-label="按栏目筛选">{NEWS.filters.map(x=><button key={x.id} type="button" aria-pressed={filter===x.id} className={filter===x.id?'active':''} onClick={()=>setFilter(x.id)}>{x.zh}{x.fr&&<small className="hand">{x.fr}</small>}</button>)}</div>
   </div>}/>
  <main className="grid-bg news-page"><div className="wrap news-stack">
   {filter==='saved'&&<section>
    <SectionTitle fr="Mes favoris" zh="我的收藏" note="收藏保存在这台设备的浏览器里" onAll={()=>setFilter('all')} all="返回全部"/>
    {savedList.length?<div className="news-histoires">{savedList.map(x=><a key={x.id} href={'#/lire/'+x.id} className="news-card"><p className="serif">{x.title}</p><p className="news-zh">{x.zh}</p><small className="muted">{x.kind==='recit'?'长文':'生活小事'} · {x.minutes} 分钟</small></a>)}</div>
     :<p className="news-card muted">还没有收藏的文章。打开任意一篇文章，点「收藏」就会出现在这里。</p>}
   </section>}

   {filter!=='saved'&&top?<div ref={topRef} className={'news-top'+(feature&&show('recits')&&brevesBox?'':' single')}>
    {show('recits')&&feature&&<article className="card news-feature">
     <NewsPhoto src={feature.image} className="framed"/>
     <div className="news-feature-body">
      <p className="news-meta orange"><span>长文 · <i className="hand">Récit</i> · {feature.level} · {feature.minutes} 分钟</span><span className="muted small">{frShortDate(feature.date)}</span></p>
      <h2 className="serif"><a href={'#/lire/'+feature.id}>{feature.title}</a></h2>
      <p className="news-zh-title">{feature.zh}</p>
      <p className="serif news-lead">{feature.lead}</p>
      <p className="muted news-lead-zh">{feature.leadZh}</p>
      <div className="news-feature-actions">
       <a className="news-btn dark" href={'#/lire/'+feature.id}>开始阅读 <ArrowRight size={14}/></a>
       {canSpeak()&&<button type="button" className="news-btn" onClick={()=>speaking===feature.id?stopSpeaking():readAloud(feature.id,articleTexts(feature))}>{speaking===feature.id?<><Square size={12} fill="currentColor"/> 停止</>:<><Play size={13} fill="currentColor"/> 先听一遍</>}</button>}
       <span className="muted small">可切换中法对照</span>
      </div>
     </div>
    </article>}
    {brevesBox&&<aside className="news-card news-breves">
     <div className="news-section-head"><h2 className="hand blue">Brèves · <span>短讯</span></h2><p className="muted">实时更新 · 点开读法语原文</p></div>
     {live.status==='loading'&&<p className="news-status">正在获取最新短讯…</p>}
     {live.status==='error'||(live.status==='ready'&&!live.breves.length)?<p className="news-status">暂时连不上新闻源，稍后刷新再试，或直接去 <a href="https://www.francetvinfo.fr/" target="_blank" rel="noopener noreferrer">franceinfo</a> 看最新新闻。</p>:null}
     <ul>{(filter==='all'?breves.slice(0,4):breves).map(b=><li key={b.link}><span className="hand orange">{shortDate(b.date)}</span><a href={b.link} target="_blank" rel="noopener noreferrer"><p className="serif">{b.title}</p><p className="news-source">{b.source}</p></a></li>)}</ul>
     {filter==='all'&&breves.length>4&&<button type="button" className="news-all" onClick={()=>pick('breves')}>全部短讯 ›</button>}
    </aside>}
   </div>:null}

   {filter!=='saved'&&show('histoires')&&histoires.length>0&&<section>
    <SectionTitle fr="Petites histoires" zh="生活小事" note="在法国生活的小事和小习惯" onAll={filter==='all'&&(()=>pick('histoires'))}/>
    <div className="news-histoires">{histoires.map(x=><a key={x.id} href={'#/lire/'+x.id} className="news-card"><p className="serif">{x.title}</p><p className="news-zh">{x.zh}</p><small className="muted">{x.level} · {x.minutes} 分钟</small></a>)}</div>
   </section>}

   {filter!=='saved'&&((show('recits')&&recits.length>0)||audioBox)&&<div className={'news-bottom'+(filter==='all'&&recits.length&&audioBox?'':' single')}>
    {show('recits')&&recits.length>0&&<section>
     <SectionTitle fr="Récits" zh="长文" note="慢慢读的故事和报道" onAll={filter==='all'&&(()=>pick('recits'))} all="全部长文"/>
     <div className="news-recits">{recits.map(r=><a key={r.id} href={'#/lire/'+r.id} className="news-card news-recit">
      <NewsPhoto src={r.image} className="framed"/>
      <p className="news-meta orange">长文 · {r.level} · {r.minutes} 分钟</p>
      <p className="serif news-recit-title">{r.title}</p><p className="news-zh">{r.zh}</p><p className="muted small">{r.summary}</p>
     </a>)}</div>
    </section>}
    {audioBox&&<section>
     <SectionTitle fr="À écouter" zh="听一听" note={audios.length?'RFI 简易法语新闻 · 每天更新':'浏览器朗读 · 配全文'} tone="plum" onAll={filter==='all'&&(()=>pick('ecouter'))}/>
     <AudioList audios={filter==='all'?audios.slice(0,3):audios} fallback={spoken}/>
    </section>}
   </div>}

   {!any&&<section className="news-card news-empty"><p>这个栏目暂时还没有内容。</p><button type="button" className="news-all" onClick={()=>setFilter('all')}>看全部 ›</button></section>}
  </div></main>
 </>;
}

/* ---------- 找老师 ---------- */
function Teachers(){
 return <>
  <Hero kicker="Professeurs" title="Trouver son prof." subtitle="为不同学习阶段寻找适合的法语辅导。" aside={<p>教师招募中</p>}/>
  <main className="grid-bg"><div className="wrap">
   <section className="card teacher-intro">
    <span className="icon-bubble red"><Users size={20}/></span>
    <div><p className="hand kicker red">Nos professeurs</p><h2>法语教师招募中</h2>
     <p className="muted">教师名单整理完成后，会在这里展示每位老师的教学方向与授课语言。</p>
     <ul aria-label="辅导方向">{['DELF / DALF 备考','口语表达','写作反馈','零基础入门'].map(topic=><li key={topic} className="pill">{topic}</li>)}</ul>
     <div className="row-actions"><a className="btn primary" href={'#/contact?type='+encodeURIComponent('课程咨询')}>我想找老师 <ArrowRight size={14}/></a><a className="btn" href={'#/contact?type='+encodeURIComponent('老师申请')}>我是法语老师，申请加入</a></div>
     <p className="muted small">留下你的水平和学习目标，老师名单整理好后我们会优先联系你。</p>
    </div>
   </section>
  </div></main>
 </>;
}

/* ---------- 设置 · 外观 ---------- */
function Settings(){
 const [pref,setPref,active]=useTheme();
 return <>
  <Hero kicker="Réglages · 设置" title="À votre goût." subtitle="换一套你喜欢的颜色，整个网站立刻跟着变。" aside={<p>主题保存在这台设备的浏览器里</p>}/>
  <main className="grid-bg"><div className="wrap stack">
   <section className="card">
    <div className="section-head"><div><p className="hand kicker">Apparence · <span>外观</span></p><h2>主题色</h2><p className="muted small">灵感来自巴黎地铁站里的文化海报。选中后立即生效。</p></div><span className="muted small">共 {THEMES.length} 套</span></div>
    <div className="theme-cards" role="radiogroup" aria-label="主题色">{THEMES.map(t=><button key={t.id} role="radio" aria-checked={pref.theme===t.id} className={'theme-card'+(pref.theme===t.id?' on':'')} onClick={()=>setPref({theme:t.id})}>
     <span className="theme-preview" aria-hidden="true">
      <span className="tp-band" style={{background:t.swatch[0]}}><i style={{background:t.swatch[1],width:'46%'}}/><i style={{background:t.swatch[5],width:'28%',height:4,opacity:.55}}/></span>
      <span className="tp-wall" style={{background:t.swatch[2]}}><i className="tp-c" style={{background:t.swatch[3]}}><b style={{background:t.swatch[4]}}/></i><i className="tp-c" style={{background:t.swatch[3]}}><b style={{background:t.swatch[1]}}/></i><i className="tp-q" style={{background:t.swatch[5]}}/></span>
     </span>
     <span className="theme-name"><b className="hand">{t.fr}</b><span>{t.zh}</span></span><small className="muted">{t.desc}</small>
     {pref.theme===t.id&&<span className="theme-check"><Check size={14}/></span>}
    </button>)}</div>
    <div className="setting-row"><div><b>夜间模式</b><p className="muted small">晚上读文章时不刺眼{active!==pref.theme?'，现在显示的是 Nuit':''}</p></div>
     <div className="radio-pills" role="radiogroup" aria-label="夜间模式">{NIGHT_MODES.map(m=><label key={m.id} className={pref.night===m.id?'on':''}><input type="radio" name="night" checked={pref.night===m.id} onChange={()=>setPref({night:m.id})}/>{m.label}</label>)}</div></div>
    <p className="muted small">DELF B2 与 DALF C1 题库保持各自原来的配色，不随主题改变。</p>
   </section>
  </div></main>
 </>;
}

const FooterLinks=({route})=><nav className="footer-links" aria-label="网站信息"><ul>{FOOTER_LINKS.map(l=><li key={l.id}><a href={'#/'+l.id} aria-current={route===l.id?'page':undefined}>{l.zh}</a></li>)}</ul></nav>;
function Footer({route}){
 const note=route==='lire'?NEWS.footerNote:'胡桃法语 · 学习记录由账号云端同步';
 return <footer className="site-footer news-footer"><div className="wrap"><span className="hand">Maison Noix</span><FooterLinks route={route}/><span className="news-footer-note">{note}</span></div></footer>;
}

function App(){
 const segments=useRoute().split('?')[0].split('/');
 const [route]=segments;
 const Page={'':Home,exercer:Exercises,apprendre:Learn,lire:Read,professeurs:Teachers,recherche:SearchPage,admin:Admin,reglages:Settings,'a-propos':About,contribuer:Contribute,sources:Sources,contact:Contact,favoris:Favorites,carnet:Favorites,noix:NoixPage}[route]||Home;
 useEffect(()=>{const n=NAV.find(n=>n.id===route);document.title=route==='admin'?'管理后台 · Maison Noix':route==='reglages'?'外观设置 · Maison Noix':route==='noix'?'我的核桃 · Maison Noix':PAGE_TITLES[route]?`${PAGE_TITLES[route]} · Maison Noix`:n&&n.id?`${n.zh} · Maison Noix`:'Maison Noix · 胡桃法语';},[route]);
 return <><Header route={route}/><Page Hero={Hero} segments={segments}/>{Page!==Home&&<Footer route={route}/>}</>;
}

createRoot(document.getElementById('root')).render(<AccountProvider><App/></AccountProvider>);
