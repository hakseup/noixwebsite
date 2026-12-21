// 核桃（站内货币）设计稿：吉祥物、我的核桃（获得）、核桃小铺（兑换）。
// 数据全部是示意用的假数据，尚未接入账号与后台。
import React,{useState} from 'react';
import {Check,Copy,Gift,BookOpen,PenLine,Palette,Ticket,Share2,UserPlus,CalendarCheck,Flame,GraduationCap,MessageSquare,Flag,Feather,Library,KeyRound,ClipboardCheck,ArrowRight,X,Truck,Sparkles,Mic,Clock} from 'lucide-react';
import './noix.css';

export const NOIX_BALANCE=760;

/* ---------- 吉祥物 Nono：戴贝雷帽的小核桃 ---------- */
export function Nono({size=96,mood='happy',beret=true,className='',coin=false}){
 const eyes=mood==='wink'?<><path d="M41 69 q5 -5 10 0" className="nn-line"/><path d="M69 69 q5 -5 10 0" className="nn-line"/></>
  :mood==='sleep'?<><path d="M41 70 q5 4 10 0" className="nn-line"/><path d="M69 70 q5 4 10 0" className="nn-line"/></>
  :mood==='wow'?<><circle cx="46" cy="69" r="4.6" className="nn-ink"/><circle cx="74" cy="69" r="4.6" className="nn-ink"/><circle cx="47.6" cy="67.4" r="1.5" fill="#fff"/><circle cx="75.6" cy="67.4" r="1.5" fill="#fff"/></>
  :<><circle cx="46" cy="69" r="3.8" className="nn-ink"/><circle cx="74" cy="69" r="3.8" className="nn-ink"/><circle cx="47.3" cy="67.7" r="1.2" fill="#fff"/><circle cx="75.3" cy="67.7" r="1.2" fill="#fff"/></>;
 const mouth=mood==='wow'?<ellipse cx="60" cy="82" rx="3.6" ry="4.2" className="nn-ink"/>
  :mood==='sleep'?<path d="M56 81 q4 2 8 0" className="nn-line"/>
  :<path d="M54 79 q6 7 12 0" className="nn-line"/>;
 return <svg className={'nono '+className} width={size} height={size} viewBox="-4 0 128 124" role="img" aria-label="核桃吉祥物 Nono">
  <defs><radialGradient id="nn-shell" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#e2b382"/><stop offset=".55" stopColor="#c98f5b"/><stop offset="1" stopColor="#a96f42"/></radialGradient></defs>
  <ellipse cx="60" cy="118" rx="30" ry="4" fill="#262a3d" opacity=".12"/>
  <path d="M60 14 C86 13 103 36 102 63 C101 92 82 113 60 114 C38 113 19 92 18 63 C17 36 34 13 60 14 Z" fill="url(#nn-shell)" className="nn-out"/>
  <path d="M60 16 C56 40 63 62 59 88 C58 98 60 106 60 113" fill="none" stroke="#8a5530" strokeWidth="2.4" strokeLinecap="round" opacity=".75"/>
  <g fill="none" stroke="#8a5530" strokeWidth="2" strokeLinecap="round" opacity=".55">
   <path d="M32 44 q7 -4 12 2 q4 5 10 1"/><path d="M27 60 q6 3 9 -2"/><path d="M30 92 q6 -5 11 0"/><path d="M38 102 q5 3 9 -1"/>
   <path d="M88 44 q-7 -4 -12 2 q-4 5 -10 1"/><path d="M93 60 q-6 3 -9 -2"/><path d="M90 92 q-6 -5 -11 0"/><path d="M82 102 q-5 3 -9 -1"/>
  </g>
  <ellipse cx="37" cy="79" rx="6.5" ry="4" fill="#f08f74" opacity=".75"/><ellipse cx="83" cy="79" rx="6.5" ry="4" fill="#f08f74" opacity=".75"/>
  {eyes}{mouth}
  {beret&&<g transform="rotate(-12 60 22)"><path d="M28 27 C30 9 86 4 96 20 C99 27 90 31 62 31 C44 31 27 34 28 27 Z" className="nn-beret"/><path d="M63 8 q1 -6 5 -7" fill="none" stroke="#262a3d" strokeWidth="3" strokeLinecap="round"/></g>}
  {mood==='sleep'&&<g fill="#3c6797"><text x="92" y="44" fontSize="22">z</text><text x="104" y="26" fontSize="16">z</text></g>}
  {coin&&<g transform="translate(100 98)"><circle r="15" fill="#f6c453" stroke="#262a3d" strokeWidth="2.6"/><circle r="10" fill="none" stroke="#c9952a" strokeWidth="1.6"/><NoixGlyph s={.55}/></g>}
 </svg>;
}
const NoixGlyph=({s=1})=><g transform={`scale(${s}) translate(-12 -13)`}><path d="M12 2 C19 2 22 8 22 13.5 C22 20 17.5 24 12 24 C6.5 24 2 20 2 13.5 C2 8 5 2 12 2 Z" fill="#c98f5b" stroke="#262a3d" strokeWidth="2.2"/><path d="M12 3 C11 9 13 15 12 23" stroke="#7d4b28" strokeWidth="1.6" fill="none"/></g>;

/* 计数用的小核桃图标 */
export const NoixIcon=({size=18,className=''})=><svg className={'noix-icon '+className} width={size} height={size} viewBox="0 0 24 26" aria-hidden="true">
 <path d="M12 2 C19 2 22.5 8 22.5 13.8 C22.5 20.5 17.6 24.6 12 24.6 C6.4 24.6 1.5 20.5 1.5 13.8 C1.5 8 5 2 12 2 Z" fill="#c98f5b" stroke="currentColor" strokeWidth="2"/>
 <path d="M12 3 C10.8 9 13.2 15 12 23.6" stroke="#7d4b28" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
 <path d="M5.5 10 q2.5 -1.5 4 .8 M18.5 10 q-2.5 -1.5 -4 .8 M5 16.5 q2 1.6 3.6 -.4 M19 16.5 q-2 1.6 -3.6 -.4" stroke="#7d4b28" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
</svg>;

export const NoixAmount=({n,sign='',className=''})=><span className={'noix-amount '+className}><NoixIcon size={16}/><b className="hand">{sign}{n}</b></span>;

/* 顶栏入口（放在头像旁边） */
export const NoixPill=()=><a className="noix-pill" href="#/noix" title="我的核桃"><NoixIcon size={20}/><b className="hand">{NOIX_BALANCE}</b></a>;

/* ---------- 获得方式 ---------- */
const EARN=[
 {group:'Apprendre',zh:'学习',tone:'green',items:[
  {icon:CalendarCheck,t:'每日签到',d:'每天 +2，连续第 7 天额外 +10',n:'2',state:'today'},
  {icon:Flame,t:'连续学习里程碑',d:'连续 7 / 30 / 100 天，分别得 15 / 50 / 200',n:'15–200',state:'progress',p:'已连续 5 天'},
  {icon:BookOpen,t:'学完一个知识点单元',d:'系统学习里每完成一个单元',n:'5',state:'go',href:'#/apprendre'},
  {icon:Feather,t:'读完一篇长文',d:'法国新闻 Récit 读完并答完读后一问',n:'3',state:'go',href:'#/lire'},
 ]},
 {group:'S’exercer',zh:'题库',tone:'orange',items:[
  {icon:KeyRound,t:'兑换开通题库',d:'用兑换码开通 DELF B2 / DALF C1 题库',n:'100',state:'done',p:'DALF C1 已领'},
  {icon:ClipboardCheck,t:'完成一整套模拟题',d:'听说读写四项全部提交',n:'10',state:'go',href:'#/exercer'},
 ]},
 {group:'Partager',zh:'分享',tone:'blue',items:[
  {icon:UserPlus,t:'邀请新朋友',d:'朋友注册并开通任意题库，你得 60，朋友得 30',n:'60',state:'invite'},
  {icon:Share2,t:'发小红书 / 朋友圈安利',d:'带 #胡桃法语 发笔记，审核通过到账，每周最多 2 次',n:'20',state:'xhs'},
 ]},
 {group:'Professeurs',zh:'课程',tone:'red',items:[
  {icon:GraduationCap,t:'上完找老师课程',d:'每门课程结课后自动到账',n:'50',state:'go',href:'#/professeurs'},
  {icon:MessageSquare,t:'写一条课后评价',d:'50 字以上的真实评价',n:'10',state:'locked',p:'上完课后开放'},
 ]},
 {group:'Contribuer',zh:'一起建设',tone:'purple',items:[
  {icon:Flag,t:'报告题目错误',d:'纠错被采纳后到账',n:'15',state:'go',href:'#/contribuer'},
  {icon:PenLine,t:'投稿「生活小事」',d:'你在法国的小故事被采用',n:'40',state:'go',href:'#/contribuer'},
  {icon:Gift,t:'生日礼物',d:'在账号里填写生日，当天自动送',n:'20',state:'go'},
 ]},
];

const HISTORY=[
 ['今天','每日签到','+2'],['12 月 20 日','邀请 @lucie 注册成功','+60'],['12 月 19 日','兑换 AI 作文批改 × 1','-60'],
 ['12 月 18 日','小红书笔记审核通过','+20'],['12 月 15 日','开通 DALF C1 题库','+100'],
];

function EarnAction({it,onXhs}){
 if(it.state==='today')return <button type="button" className="btn primary sm">签到 +2</button>;
 if(it.state==='done')return <span className="earn-done"><Check size={14}/> {it.p}</span>;
 if(it.state==='progress')return <span className="earn-note">{it.p}</span>;
 if(it.state==='locked')return <span className="earn-note">{it.p}</span>;
 if(it.state==='invite')return <a className="btn sm" href="#invite">去邀请</a>;
 if(it.state==='xhs')return <button type="button" className="btn sm" onClick={onXhs}>提交笔记</button>;
 return <a className="btn sm" href={it.href||'#/noix'}>去完成</a>;
}

const WEEK=[['lun.',1],['mar.',1],['mer.',1],['jeu.',1],['ven.',0],['sam.',0],['dim.',0]];

function Balance({shop}){
 return <div className="noix-balance">
  <Nono size={84} mood="happy" coin/>
  <div><p className="noix-balance-n"><b className="hand">{NOIX_BALANCE}</b><span>枚核桃</span></p>
   {shop?<a className="link" href="#/noix">怎么攒更多核桃 <ArrowRight size={14}/></a>:<a className="link" href="#/noix/boutique">去核桃小铺兑换 <ArrowRight size={14}/></a>}</div>
 </div>;
}

export function NoixPage({Hero,segments}){
 const sub=segments[1];
 if(sub==='boutique')return <Boutique Hero={Hero}/>;
 if(sub==='nono')return <Mascot Hero={Hero}/>;
 return <Earn Hero={Hero}/>;
}

function Earn({Hero}){
 const q=new URLSearchParams(location.hash.split('?')[1]||'');
 const [xhs,setXhs]=useState(q.get('modal')==='xhs');
 return <>
  <Hero className="noix-hero" kicker={<>Mes noix · <span>我的核桃</span></>} title="Une noix à la fois." subtitle="学习、分享、上课都能攒核桃，攒够了去小铺换周边和站内好物。" aside={<Balance/>}/>
  <main className="grid-bg"><div className="wrap noix-layout">
   <div className="stack">
    <section className="card checkin">
     <div className="checkin-head"><div><p className="hand kicker green">Pointage · <span>每日签到</span></p><h2>本周已签到 4 天</h2><p className="muted small">每天 +2 枚，连续签满 7 天的那天再多送 10 枚。</p></div>
      <button type="button" className="btn primary"><CalendarCheck size={16}/> 今天签到 +2</button></div>
     <ol className="week" aria-label="本周签到">{WEEK.map(([d,on],i)=><li key={d} className={(on?'on':'')+(i===4?' today':'')+(i===6?' bonus':'')}>
      <span className="week-nut">{on?<NoixIcon size={26}/>:i===6?<Gift size={20}/>:<span className="hand">+2</span>}</span><small>{i===4?'今天':d}</small>{i===6&&<b className="hand">+12</b>}</li>)}</ol>
    </section>
    <section className="card">
     <div className="section-head"><div><p className="hand kicker">Gagner des noix · <span>攒核桃的方法</span></p><h2>做这些事都能得核桃</h2></div><span className="muted small">核桃长期有效，不会过期</span></div>
     <div className="earn-groups">{EARN.map(g=><div key={g.group} className="earn-group">
      <p className={'earn-group-head '+g.tone}><span className="hand">{g.group}</span>{g.zh}</p>
      <ul className="earn-list">{g.items.map(it=><li key={it.t}>
       <span className={'icon-bubble sm '+g.tone}><it.icon size={18}/></span>
       <div><b>{it.t}</b><p className="muted small">{it.d}</p></div>
       <NoixAmount n={it.n} sign="+"/>
       <EarnAction it={it} onXhs={()=>setXhs(true)}/>
      </li>)}</ul></div>)}</div>
    </section>
   </div>
   <aside className="stack noix-side">
    <section className="card invite" id="invite">
     <p className="hand kicker blue">Parrainage · <span>邀请朋友</span></p><h3>一起学，各得核桃</h3>
     <p className="muted small">朋友用你的链接注册并开通题库：你 <b className="orange">+60</b>，朋友 <b className="orange">+30</b>。</p>
     <div className="invite-code"><span className="hand">NOIX-M8K2</span><button type="button" className="btn sm"><Copy size={14}/> 复制邀请链接</button></div>
     <p className="invite-stat"><span>已邀请 <b>2</b> 位</span><span>累计得到 <b>120</b> 枚</span></p>
    </section>
    <section className="card xhs-card">
     <p className="hand kicker red">Partager · <span>分享安利</span></p><h3>发小红书得 20 枚</h3>
     <ol className="steps"><li>发一篇和胡桃法语有关的笔记，带上 <b>#胡桃法语</b></li><li>把笔记链接或截图交给我们</li><li>1–2 天内审核，通过后到账</li></ol>
     <button type="button" className="btn primary" onClick={()=>setXhs(true)}><Share2 size={15}/> 提交我的笔记</button>
     <p className="muted small">本周还可以提交 1 次</p>
    </section>
    <section className="card goal">
     <p className="hand kicker">Prochain cadeau · <span>下一个目标</span></p>
     <div className="goal-row"><Tote small/><div><b>Maison Noix 帆布包</b><p className="muted small">680 枚 · 你已经够了！</p></div></div>
     <div className="bar"><i style={{width:'100%'}}/></div>
     <a className="btn" href="#/noix/boutique">去小铺看看 <ArrowRight size={14}/></a>
    </section>
    <section className="card">
     <div className="section-head tight"><p className="hand kicker">Historique · <span>核桃明细</span></p><a className="link small" href="#/noix">全部 ›</a></div>
     <ul className="history">{HISTORY.map(([d,t,n])=><li key={t}><div><b>{t}</b><small className="muted">{d}</small></div><span className={'hand '+(n[0]==='+'?'plus':'minus')}>{n}</span></li>)}</ul>
    </section>
   </aside>
  </div></main>
  {xhs&&<XhsModal onClose={()=>setXhs(false)}/>}
 </>;
}

function XhsModal({onClose}){
 return <div className="noix-modal" role="dialog" aria-modal="true" aria-label="提交小红书笔记"><div className="card modal-card xhs-modal">
  <button type="button" className="modal-x" aria-label="关闭" onClick={onClose}><X size={18}/></button>
  <p className="hand kicker red">Partager · <span>提交分享</span></p><h2>提交你的笔记</h2>
  <p className="muted small">审核通过后 <b className="orange">+20</b> 枚核桃。每周最多 2 次，同一篇笔记只算一次。</p>
  <form className="message-form xhs-form" onSubmit={e=>e.preventDefault()}>
   <fieldset className="radio-pills" aria-label="平台">{['小红书','朋友圈','微博','豆瓣','其他'].map((p,i)=><label key={p} className={i===0?'on':''}><input type="radio" name="pf" defaultChecked={i===0}/>{p}</label>)}</fieldset>
   <label><span>笔记链接</span><input placeholder="粘贴小红书笔记链接，例如 xhslink.com/…"/></label>
   <div className="upload"><span className="upload-box"><Sparkles size={18}/> 上传截图（朋友圈请截图，可选）</span><span className="upload-thumb"/></div>
   <ul className="checklist"><li><Check size={14}/> 笔记公开可见，带 #胡桃法语</li><li><Check size={14}/> 内容是自己真实的学习体验</li></ul>
   <div className="row-actions"><button className="btn primary" type="submit">提交审核</button><button className="btn" type="button" onClick={onClose}>取消</button></div>
  </form>
 </div></div>;
}

/* ---------- 小铺 ---------- */
const GOODS=[
 {id:'tote',kind:'objet',t:'Maison Noix 帆布包',d:'加厚帆布，正面是戴贝雷帽的 Nono。米白 / 墨蓝两色。',n:680,stock:'剩 32 个',art:<Tote/>,bg:'peach'},
 {id:'mug',kind:'objet',t:'早安法语马克杯',d:'350ml 陶瓷杯，杯身印「Un petit pas, chaque jour.」',n:520,stock:'剩 18 个',art:<Mug/>,bg:'mint'},
 {id:'cartes',kind:'objet',t:'巴黎明信片 · 5 张',d:'新闻配图做成的明信片，背面附一句法语。',n:240,stock:'充足',art:<Cards/>,bg:'blue'},
 {id:'stickers',kind:'objet',t:'Nono 贴纸一套',d:'8 个表情的防水贴纸，贴电脑和水杯。',n:120,stock:'充足',art:<Stickers/>,bg:'lemon'},
 {id:'carnet',kind:'objet',t:'法语单词本（实体）',d:'A5 牛皮封面，左法右中分栏内页。',n:360,stock:'剩 40 本',art:<Notebook/>,bg:'rose'},
 {id:'signets',kind:'objet',t:'Nono 书签 · 3 枚',d:'硬卡纸书签，正面一句法语谚语，背面是 Nono。',n:80,stock:'充足',art:<Bookmarks/>,bg:'mint'},
 {id:'wordbook',kind:'ligne',t:'自定义单词本',d:'新建自己的词表，可导入贝松单词，配朗读和复习卡片。',n:200,stock:'永久有效',art:<WordbookArt/>,bg:'mint',hot:true},
 {id:'ai1',kind:'ligne',t:'AI 作文批改 · 1 次',d:'按 DELF / DALF 评分标准逐句批改，给出分项分数。',n:60,stock:'30 天内使用',art:<EssayArt/>,bg:'peach'},
 {id:'ai5',kind:'ligne',t:'AI 作文批改 · 5 次',d:'5 次装，比单次便宜 40 枚。',n:260,stock:'90 天内使用',art:<EssayArt five/>,bg:'peach'},
 {id:'oral',kind:'ligne',t:'AI 口语模拟 · 1 次',d:'模拟 DELF 口语考官，录音后给出反馈。',n:80,stock:'30 天内使用',art:<OralArt/>,bg:'blue'},
 {id:'theme',kind:'ligne',t:'限定主题「Noyer 胡桃木」',d:'核桃木色的网站主题，只能用核桃换。',n:150,stock:'永久有效',art:<ThemeArt/>,bg:'lemon'},
 {id:'coupon',kind:'ligne',t:'找老师课程 50 元抵扣券',d:'报名找老师课程时直接抵扣。',n:400,stock:'60 天内使用',art:<CouponArt/>,bg:'rose'},
];

function Boutique({Hero}){
 const q=new URLSearchParams(location.hash.split('?')[1]||'');
 const [tab,setTab]=useState(q.get('tab')||'all'),[item,setItem]=useState(GOODS.find(g=>g.id===q.get('item'))||null);
 const groups=[['objet','Objets','实物周边','包邮寄到家，兑换后 7 个工作日内发出'],['ligne','En ligne','站内好物','兑换后立刻到账，在「我的学习账号」里使用']];
 return <>
  <Hero className="noix-hero" kicker={<>La boutique · <span>核桃小铺</span></>} title="Petits cadeaux." subtitle="用攒下的核桃换周边和站内好物，实物包邮。" aside={<Balance shop/>}/>
  <main className="grid-bg"><div className="wrap stack">
   <div className="shop-bar"><div className="news-filters shop-filters" role="group" aria-label="筛选">{[['all','全部'],['objet','实物周边','Objets'],['ligne','站内好物','En ligne'],['afford','我现在能换的']].map(([id,zh,fr])=><button key={id} type="button" aria-pressed={tab===id} className={tab===id?'active':''} onClick={()=>setTab(id)}>{zh}{fr&&<small className="hand">{fr}</small>}</button>)}</div>
    <a className="link small" href="#/noix/boutique">我的兑换记录 ›</a></div>
   {groups.filter(([k])=>tab==='all'||tab==='afford'||tab===k).map(([k,fr,zh,note])=><section key={k}>
    <div className="news-section-head shop-head"><h2><span className="hand">{fr}</span> · <span>{zh}</span></h2><small className="muted">{note}</small></div>
    <div className="goods">{GOODS.filter(g=>g.kind===k&&(tab!=='afford'||g.n<=NOIX_BALANCE)).map(g=><Good key={g.id} g={g} onPick={()=>setItem(g)}/>)}</div>
   </section>)}
   <section className="card shop-rules"><div><p className="hand kicker">À savoir · <span>兑换说明</span></p>
    <ul className="info-list"><li>核桃长期有效，不会过期；兑换后不退回核桃。</li><li>实物包邮（港澳台及海外除外），兑换后 7 个工作日内发货，可在兑换记录里查看快递。</li><li>站内好物兑换后立刻到账，AI 批改次数在有效期内使用。</li><li>周边数量有限，换完会在每月 1 日补货。</li></ul></div>
    <Nono size={110} mood="wink"/></section>
  </div></main>
  {item&&<RedeemModal g={item} onClose={()=>setItem(null)}/>}
 </>;
}

function Good({g,onPick}){
 const ok=g.n<=NOIX_BALANCE;
 return <article className="card good">
  <div className={'good-art '+g.bg}>{g.art}{g.hot&&<span className="good-tag hand">Nouveau</span>}</div>
  <div className="good-body"><h3>{g.t}</h3><p className="muted small">{g.d}</p>
   <div className="good-foot"><NoixAmount n={g.n}/><small className="muted">{g.stock}</small></div>
   {ok?<button type="button" className="btn primary" onClick={onPick}>兑换</button>
    :<div className="good-short"><div className="bar"><i style={{width:Math.round(NOIX_BALANCE/g.n*100)+'%'}}/></div><small>还差 {g.n-NOIX_BALANCE} 枚</small></div>}
  </div>
 </article>;
}

function RedeemModal({g,onClose}){
 const objet=g.kind==='objet';
 return <div className="noix-modal" role="dialog" aria-modal="true" aria-label={'兑换 '+g.t}><div className="card modal-card redeem">
  <button type="button" className="modal-x" aria-label="关闭" onClick={onClose}><X size={18}/></button>
  <div className={'good-art big '+g.bg}>{g.art}</div>
  <div className="redeem-body">
   <p className="hand kicker">Échanger · <span>确认兑换</span></p><h2>{g.t}</h2><p className="muted small">{g.d}</p>
   {g.id==='tote'&&<div className="opt-row"><span>颜色</span><div className="radio-pills"><label className="on"><input type="radio" name="c" defaultChecked/>米白</label><label><input type="radio" name="c"/>墨蓝</label></div></div>}
   {objet?<form className="message-form addr" onSubmit={e=>e.preventDefault()}>
    <div className="addr-grid"><label><span>收件人</span><input defaultValue="黄同学"/></label><label><span>手机号</span><input defaultValue="138 **** 2046"/></label></div>
    <label><span>收货地址</span><input defaultValue="上海市 徐汇区 ……"/></label>
    <p className="muted small"><Truck size={14}/> 包邮 · 7 个工作日内发出</p></form>
   :<p className="redeem-note"><Clock size={14}/> 兑换后立刻到账，{g.stock}。</p>}
   <div className="redeem-sum"><div><small className="muted">当前</small><NoixAmount n={NOIX_BALANCE}/></div><span>−</span><div><small className="muted">本次</small><NoixAmount n={g.n}/></div><span>=</span><div><small className="muted">兑换后剩</small><NoixAmount n={NOIX_BALANCE-g.n}/></div></div>
   <div className="row-actions"><button type="button" className="btn primary">确认用 {g.n} 枚兑换</button><button type="button" className="btn" onClick={onClose}>再想想</button></div>
  </div>
 </div></div>;
}

/* ---------- 吉祥物设定页 ---------- */
function Mascot({Hero}){
 return <>
  <Hero className="noix-hero" kicker={<>La mascotte · <span>核桃形象</span></>} title="Voici Nono." subtitle="一颗戴贝雷帽的小核桃，胡桃法语的核桃币和吉祥物。" aside={<Nono size={96} mood="wink"/>}/>
  <main className="grid-bg"><div className="wrap stack">
   <section className="card mascot-sheet">
    <div className="mascot-main"><Nono size={260}/><div><p className="hand kicker">Nono · <span>诺诺</span></p><h2>核桃 = 站内货币</h2>
     <ul className="info-list"><li>名字取自 Maison <b>Noix</b>，法语里 noix 就是核桃。</li><li>造型：核桃壳的纹路 + 中间一道缝，头顶歪戴一顶深蓝贝雷帽。</li><li>描边和网站卡片一样用深墨色粗线，颜色取自核桃壳的暖棕色，和桃色抬头、薄荷格纹搭配。</li><li>一颗核桃 = 一枚，数字一律用 Journal 手写字体。</li></ul></div></div>
    <div className="moods">{[['happy','平时','Coucou !'],['wow','得到核桃','Oh là là !'],['wink','兑换成功','C’est parti !'],['sleep','今天还没签到','Zzz…']].map(([m,zh,fr])=><figure key={m}><Nono size={120} mood={m} coin={m==='wow'}/><figcaption><b className="hand">{fr}</b><span>{zh}</span></figcaption></figure>)}</div>
   </section>
   <section className="card">
    <p className="hand kicker">Pièces · <span>计数图标</span></p><h2>在页面里的样子</h2>
    <div className="icon-demo">
     <div><NoixIcon size={48}/><NoixIcon size={32}/><NoixIcon size={20}/><NoixIcon size={16}/><small className="muted">图标尺寸 48 / 32 / 20 / 16</small></div>
     <div><NoixPill/><small className="muted">顶栏余额</small></div>
     <div><NoixAmount n={680}/><NoixAmount n={2} sign="+"/><small className="muted">价格 / 获得</small></div>
     <div className="toast-demo"><Nono size={46} mood="wow" beret/><div><b>签到成功 <span className="hand orange">+2</span></b><small className="muted">连续 5 天，再坚持 2 天多送 10 枚</small></div></div>
    </div>
   </section>
  </div></main>
 </>;
}

/* ---------- 商品插画 ---------- */
function Tote({small}){
 const s=small?64:150;
 return <svg width={s} height={s} viewBox="0 0 150 150" aria-hidden="true" className="art">
  <path d="M52 52 C50 20 100 20 98 52" fill="none" stroke="#d8c7a6" strokeWidth="9" strokeLinecap="round"/>
  <path d="M52 52 C50 20 100 20 98 52" fill="none" stroke="#262a3d" strokeWidth="2.5" strokeLinecap="round" opacity=".5"/>
  <path d="M30 50 H120 L114 136 H36 Z" fill="#f3ead8" stroke="#262a3d" strokeWidth="3" strokeLinejoin="round"/>
  <g transform="translate(48 60) scale(.46)"><Nono size={120}/></g>
  <text x="75" y="126" textAnchor="middle" className="art-hand" fontSize="13" fill="#2f7a4e">Maison Noix</text>
 </svg>;
}
function Mug(){
 return <svg width="150" height="150" viewBox="0 0 150 150" aria-hidden="true" className="art">
  <path d="M60 22 q-6 -8 0 -14 M76 22 q-6 -8 0 -14 M92 22 q-6 -8 0 -14" fill="none" stroke="#7a7d8a" strokeWidth="2.4" strokeLinecap="round" opacity=".6"/>
  <path d="M108 58 c26 -2 26 44 -2 44" fill="none" stroke="#262a3d" strokeWidth="9"/><path d="M108 58 c26 -2 26 44 -2 44" fill="none" stroke="#fffdf8" strokeWidth="4"/>
  <path d="M32 32 H112 V118 q0 14 -14 14 H46 q-14 0 -14 -14 Z" fill="#fffdf8" stroke="#262a3d" strokeWidth="3"/>
  <rect x="33.5" y="33.5" width="77" height="14" fill="#f3c6a8"/>
  <text x="72" y="74" textAnchor="middle" className="art-hand" fontSize="13" fill="#2f7a4e">Un petit pas,</text>
  <text x="72" y="90" textAnchor="middle" className="art-hand" fontSize="13" fill="#2f7a4e">chaque jour.</text>
  <g transform="translate(60 94) scale(.22)"><Nono size={120} beret={false}/></g>
 </svg>;
}
function Cards(){
 return <div className="art cards-art"><img src="/images/news-cafe.webp" alt=""/><img src="/images/news-tour.webp" alt=""/><img src="/images/news-jardins.webp" alt=""/></div>;
}
function Stickers(){
 return <div className="art stickers-art">{['happy','wow','wink','sleep','happy','wink'].map((m,i)=><span key={i} style={{transform:`rotate(${[-8,6,-3,9,-6,4][i]}deg)`}}><Nono size={50} mood={m} beret={i%3!==2}/></span>)}</div>;
}
function Bookmarks(){
 const c=[['#f3c6a8','Petit à petit'],['#c9e2d6','Pas à pas'],['#dbe6f2','Bonne route']];
 return <svg width="150" height="150" viewBox="0 0 150 150" aria-hidden="true" className="art">{c.map(([f,t],i)=><g key={t} transform={`translate(${28+i*34} ${16+i*6}) rotate(${[-8,0,7][i]} 15 60)`}>
  <path d="M15 0 q-4 -12 4 -16" fill="none" stroke="#d9552c" strokeWidth="2.2"/>
  <rect width="30" height="112" rx="5" fill={f} stroke="#262a3d" strokeWidth="2.6"/><circle cx="15" cy="10" r="3.4" fill="#fffdf8" stroke="#262a3d" strokeWidth="1.8"/>
  <text x="15" y="30" transform="rotate(90 15 30)" className="art-hand" fontSize="11" fill="#262a3d">{t}</text></g>)}</svg>;
}
function Notebook(){
 return <svg width="150" height="150" viewBox="0 0 150 150" aria-hidden="true" className="art">
  <rect x="34" y="18" width="84" height="116" rx="8" fill="#c9a77c" stroke="#262a3d" strokeWidth="3"/>
  <rect x="104" y="18" width="7" height="116" fill="#262a3d" opacity=".75"/>
  <rect x="40" y="40" width="62" height="30" rx="4" fill="#fffdf8" stroke="#262a3d" strokeWidth="2"/>
  <text x="71" y="59" textAnchor="middle" className="art-hand" fontSize="10.5" fill="#d9552c">Mon carnet</text>
  <g transform="translate(54 84) scale(.3)"><Nono size={120} mood="wink"/></g>
 </svg>;
}
const ArtPanel=({icon:Icon,children,tone})=><div className={'art art-panel '+tone}><span className="art-ic"><Icon size={26}/></span>{children}</div>;
function WordbookArt(){
 return <ArtPanel icon={Library} tone="green"><ul className="mini-words"><li><b>la noix</b><span>核桃</span></li><li><b>flâner</b><span>闲逛</span></li><li><b>un chalet</b><span>木屋</span></li><li className="add">+ 导入贝松单词</li></ul></ArtPanel>;
}
function EssayArt({five}){
 return <ArtPanel icon={PenLine} tone="orange"><div className="mini-essay"><p>Je pense que <s>les réseaux</s> <ins>les réseaux sociaux</ins> ont…</p><p><mark>17 / 25</mark> 结构清晰，衔接词可以更丰富</p></div>{five&&<span className="times hand">× 5</span>}</ArtPanel>;
}
function OralArt(){
 return <ArtPanel icon={Mic} tone="blue"><div className="mini-wave">{[8,18,12,26,16,30,14,22,10,18,8].map((h,i)=><i key={i} style={{height:h}}/>)}</div><p className="mini-cap">Monologue suivi · 3 min</p></ArtPanel>;
}
function ThemeArt(){
 return <ArtPanel icon={Palette} tone="brown"><div className="mini-theme"><span style={{background:'#c9a77c'}}/><span style={{background:'#6b4a33'}}/><span style={{background:'#efe4d2'}}/><span style={{background:'#2f5a46'}}/></div><p className="mini-cap hand">Noyer</p></ArtPanel>;
}
function CouponArt(){
 return <ArtPanel icon={Ticket} tone="red"><div className="mini-coupon"><b className="hand">¥50</b><span>找老师课程抵扣</span></div></ArtPanel>;
}
