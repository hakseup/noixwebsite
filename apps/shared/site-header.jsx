// 两个题库共用的网站导航条：和门户首页同一套导航、搜索、头像菜单和主题色，让题库看起来就是网站的一部分。
// 题库自己的功能（学习设置、账号、消息）通过 menu 和 notices 传进来，放进头像菜单。
import React,{useEffect,useRef,useState} from 'react';
import {Bell,Bookmark,Menu,Search,Settings,UserRound,X} from 'lucide-react';
import {NAV} from '../../src/site.js';
import {THEMES,useTheme} from '../../src/theme.js';
import {mascotHeadSVG} from '../../src/noix-mascot.js';
import '@fontsource/nunito/400.css';
import '@fontsource/nunito/700.css';
import 'lxgw-wenkai-webfont/lxgwwenkai-regular.css';
import './site-header.css';

// 公共消息（C1 用；B2 的消息由 platform.jsx 自己轮询，传 notices 进来）。
export function useNotices(userId){
 const key='noix-news-seen:'+(userId||'guest');
 const [list,setList]=useState([]),[seen,setSeen]=useState(()=>{try{return JSON.parse(localStorage.getItem(key)||'[]');}catch{return [];}});
 useEffect(()=>{
  let alive=true;
  try{setSeen(JSON.parse(localStorage.getItem(key)||'[]'));}catch{setSeen([]);}
  const poll=()=>fetch('/api/news',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(n=>{if(alive&&n)setList(n.notices||[]);}).catch(()=>{});
  poll();const t=setInterval(poll,5*60000);
  return()=>{alive=false;clearInterval(t);};
 },[key]);
 const unread=list.filter(n=>!seen.includes(n.id)).length;
 const markRead=()=>{const ids=list.map(n=>n.id);setSeen(ids);try{localStorage.setItem(key,JSON.stringify(ids));}catch{/* 只在本页记住 */}};
 return {list,unread,markRead};
}

function NoticeDialog({list,onClose}){
 return <div className="nx-shade" onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}}>
  <section className="nx-dialog" role="dialog" aria-modal="true" aria-label="消息通知">
   <h2><span className="nx-hand">Messages</span> 来自胡桃的消息</h2>
   {list.length?list.map(n=><article key={n.id}><h3>{n.title}</h3><p>{n.body}</p><small>{new Date(n.published||n.published_at).toLocaleString()}</small></article>):<p className="nx-empty">暂时没有新消息。</p>}
   <button className="nx-primary" onClick={onClose}>我知道了</button>
  </section>
 </div>;
}

/**
 * level   'DELF B2' | 'DALF C1'
 * user    当前账号（{email,admin}）或 null
 * menu    头像菜单里的题库功能：[{label,icon,onClick,badge}]
 * notices {unread,open} 由题库自己管理消息时传入；不传则在这里读取公共消息
 * onMenu  手机上打开题库侧边栏
 */
export function SiteHeader({level,user,menu=[],notices,onMenu}){
 const [pref,setPref]=useTheme(),[open,setOpen]=useState(false),[showNews,setShowNews]=useState(false),[q,setQ]=useState(''),box=useRef(null);
 const own=useNotices(notices?null:user?.id);
 const unread=notices?notices.unread:own.unread;
 const openNews=()=>{setOpen(false);if(notices)notices.open();else setShowNews(true);};
 useEffect(()=>{
  if(!open)return;
  const away=e=>{if(box.current&&!box.current.contains(e.target))setOpen(false);};
  const key=e=>{if(e.key==='Escape')setOpen(false);};
  document.addEventListener('mousedown',away);document.addEventListener('keydown',key);
  return()=>{document.removeEventListener('mousedown',away);document.removeEventListener('keydown',key);};
 },[open]);
 const initial=(user?.email||'').slice(0,1).toUpperCase();
 return <header className="nx-header">
  {onMenu&&<button className="nx-icon nx-burger" aria-label="打开题库目录" onClick={onMenu}><Menu size={20}/></button>}
  <a className="nx-brand" href="/#/" aria-label="胡桃法语首页"><span className="nx-brand-mark" aria-hidden="true" dangerouslySetInnerHTML={{__html:mascotHeadSVG(42)}}/><span><b>胡桃法语</b><small className="nx-hand">{level}</small></span></a>
  <nav className="nx-nav" aria-label="网站导航">
   {NAV.map(n=><a key={n.id} href={'/#/'+n.id} className={n.id==='exercer'?'on':''} aria-current={n.id==='exercer'?'page':undefined}>{n.zh}<small className="nx-hand">{n.fr}</small></a>)}
  </nav>
  <form className="nx-search" role="search" onSubmit={e=>{e.preventDefault();location.assign('/#/recherche?q='+encodeURIComponent(q.trim()));}}>
   <Search size={16} aria-hidden="true"/><input aria-label="搜索" placeholder="搜单词或中文意思" value={q} onChange={e=>setQ(e.target.value)}/>
  </form>
  <button className="nx-icon nx-bell" aria-label={unread?`消息（${unread} 条未读）`:'消息'} onClick={openNews}><Bell size={19}/>{unread>0&&<b>{unread}</b>}</button>
  <div className="nx-avatar-wrap" ref={box}>
   <button className={'nx-avatar'+(open?' open':'')} aria-label="我的账号、学习设置与外观" aria-haspopup="true" aria-expanded={open} onClick={()=>setOpen(v=>!v)}><span className="nx-hand">{initial||'N'}</span></button>
   {open&&<div className="nx-menu" role="menu">
    <div className="nx-menu-user"><span className="nx-hand">{initial||'N'}</span><div><b>{user?.email||'还没有登录'}</b><small>{user?'题库记录随账号云端同步':'登录后学习记录自动云端同步'}</small></div></div>
    <nav className="nx-menu-nav" aria-label="网站导航">{NAV.map(n=><a key={n.id} href={'/#/'+n.id} className={n.id==='exercer'?'on':''}>{n.zh}</a>)}</nav>
    {menu.filter(Boolean).map(m=><button key={m.label} role="menuitem" onClick={()=>{setOpen(false);m.onClick();}}>{m.icon||<UserRound size={16}/>} {m.label}{m.badge?<b className="nx-badge">{m.badge}</b>:null}</button>)}
    <button role="menuitem" onClick={openNews}><Bell size={16}/> 消息{unread>0&&<b className="nx-badge">{unread}</b>}</button>
    <a role="menuitem" href="/#/favoris"><Bookmark size={16}/> 我的收藏与生词本</a>
    <div className="nx-menu-theme">
     <p><span className="nx-hand">Apparence</span> 外观 · 主题色</p>
     <div role="radiogroup" aria-label="主题色">{THEMES.map(t=><button key={t.id} role="radio" aria-checked={pref.theme===t.id} title={`${t.fr} · ${t.zh}`} aria-label={`${t.fr} · ${t.zh}`} className={pref.theme===t.id?'on':''} onClick={()=>setPref({theme:t.id})}><span style={{background:`linear-gradient(135deg,${t.swatch[0]} 0 50%,${t.swatch[1]} 50% 100%)`}}/></button>)}</div>
    </div>
   </div>}
  </div>
  {showNews&&<NoticeDialog list={own.list} onClose={()=>{own.markRead();setShowNews(false);}}/>}
 </header>;
}
