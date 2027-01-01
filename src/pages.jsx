import React,{useEffect,useState} from 'react';
import {ArrowRight,Copy,Mail,Trash2,Volume2} from 'lucide-react';
import {useAccount} from './account.jsx';
import {articleById} from './articles.js';
import {useSaved} from './saved.js';
import {BANKS} from './site.js';
import {stateFor} from './progress.js';
import {useWordbook,canSpeak,speak} from './wordbook.js';
import './pages.css';

// 公开联系邮箱：换邮箱时只改这里。
export const CONTACT_EMAIL='meilinheyhey@outlook.com';

// 页脚链接：所有内页共用。
export const FOOTER_LINKS=[
 {id:'a-propos',zh:'关于我们'},
 {id:'contribuer',zh:'投稿与纠错'},
 {id:'sources',zh:'新闻来源说明'},
 {id:'contact',zh:'联系我们'},
];
export const PAGE_TITLES={'a-propos':'关于我们','contribuer':'投稿与纠错','sources':'新闻来源说明','contact':'联系我们','favoris':'我的收藏','recherche':'搜索','horloge':'核桃钟'};

const query=()=>new URLSearchParams(location.hash.split('?')[1]||'');

/* ---------- 关于我们 ---------- */
export function About({Hero}){
 const sections=[
  {href:'#/lire',fr:'Actualités',zh:'法国新闻',text:'把法国的新闻和生活小事整理成中法对照的读物，长文、短讯和音频按难度标注，适合每天读一点。'},
  {href:'#/apprendre',fr:'Apprendre',zh:'系统学习',text:'语法、单词、动词变位和语音发音四条线，每个知识点都标了 A1 到 C2 的难度，可以记录学习进度。'},
  {href:'#/exercer',fr:"S'exercer",zh:'题库练习',text:'DELF B2 和 DALF C1 真题题库，听力、阅读、写作、口语四项都有，做完可以看复盘解析和原文定位。'},
  {href:'#/professeurs',fr:'Professeurs',zh:'找老师',text:'正在招募法语老师，之后会在这里介绍每位老师的教学方向，帮你找到合适的辅导。'},
 ];
 return <>
  <Hero kicker="À propos · 关于我们" title="Un petit pas, chaque jour." subtitle="胡桃法语 Maison Noix：给中文母语者的法语学习小屋。"/>
  <main className="grid-bg"><div className="wrap stack info-page">
   <section className="card">
    <p className="hand kicker">Notre idée · <span>我们想做的事</span></p>
    <h2>每天一小步，慢慢把法语用起来</h2>
    <p>学法语最难的往往不是某一个语法点，而是坚持。胡桃法语希望把备考、阅读和日常积累放在同一个地方：今天读一段新闻，明天练一组真题，顺手把遇到的生词记下来。</p>
    <p className="muted">网站界面和讲解都用中文，法语原文尽量保留原样，并配上中文对照，方便不同水平的学习者使用。</p>
   </section>
   <div className="info-grid">{sections.map(s=><a key={s.href} className="card info-link" href={s.href}>
    <p className="hand kicker">{s.fr}</p><h2>{s.zh}</h2><p className="muted small">{s.text}</p><span className="link">去看看 <ArrowRight size={14}/></span>
   </a>)}</div>
   <section className="card">
    <p className="hand kicker">Nous écrire · <span>联系我们</span></p>
    <p>发现内容有错、想投稿，或者有任何建议，都欢迎告诉我们。</p>
    <div className="row-actions"><a className="btn primary" href="#/contribuer">投稿与纠错 <ArrowRight size={14}/></a><a className="btn" href="#/contact">联系我们</a></div>
   </section>
  </div></main>
 </>;
}

/* ---------- 通用留言表单：生成邮件，交给访客自己的邮箱发送 ---------- */
function MessageForm({topics,defaultTopic,withPage}){
 const params=query();
 const [topic,setTopic]=useState(()=>topics.includes(params.get('type'))?params.get('type'):defaultTopic||topics[0]);
 const [page,setPage]=useState(()=>params.get('page')||'');
 const [text,setText]=useState(''),[name,setName]=useState(''),[copied,setCopied]=useState(false);
 const subject=`【胡桃法语 · ${topic}】`+(text.trim().split('\n')[0].slice(0,30)||'');
 const body=[`类型：${topic}`,withPage&&page.trim()?`相关页面：${page.trim()}`:'',name.trim()?`称呼：${name.trim()}`:'','',text.trim()].filter((l,i)=>l||i>2).join('\n');
 const href=`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
 const ready=text.trim().length>0;
 const copy=async()=>{try{await navigator.clipboard.writeText(`收件人：${CONTACT_EMAIL}\n主题：${subject}\n\n${body}`);setCopied(true);setTimeout(()=>setCopied(false),2500);}catch{setCopied(false);}};
 return <form className="form message-form" onSubmit={e=>{e.preventDefault();if(ready)location.href=href;}}>
  <fieldset className="radio-pills" aria-label="类型"><legend className="sr-only">类型</legend>{topics.map(t=><label key={t} className={topic===t?'on':''}><input type="radio" name="topic" checked={topic===t} onChange={()=>setTopic(t)}/>{t}</label>)}</fieldset>
  {withPage&&<label>相关页面或文章（选填）<input value={page} onChange={e=>setPage(e.target.value)} placeholder="例如：法国新闻 ·《斯特拉斯堡圣诞集市开张》，或粘贴页面链接" maxLength={300}/></label>}
  <label>内容<textarea required value={text} onChange={e=>setText(e.target.value)} rows={5} maxLength={5000} placeholder={topic==='纠错'?'哪里有错？正确的应该是什么？':topic==='投稿'?'写下你的稿件，或简单介绍想投稿的内容':'想对我们说什么'}/></label>
  <label>怎么称呼你（选填）<input value={name} onChange={e=>setName(e.target.value)} maxLength={60}/></label>
  <div className="row-actions">
   <button className="btn primary" disabled={!ready}><Mail size={15}/> 用邮箱发送</button>
   <button type="button" className="btn" disabled={!ready} onClick={copy}><Copy size={15}/> {copied?'已复制':'复制内容'}</button>
  </div>
  <p className="muted small">点「用邮箱发送」会打开你的邮件应用，内容已经填好，确认后发出即可。没有邮件应用的话，复制内容后发到 <a className="link" href={'mailto:'+CONTACT_EMAIL}>{CONTACT_EMAIL}</a>。</p>
 </form>;
}

/* ---------- 投稿与纠错 ---------- */
export function Contribute({Hero}){
 return <>
  <Hero kicker="Contribuer · 投稿与纠错" title="À vous la plume." subtitle="发现错误、想分享在法国的生活，或者有好文章推荐，都可以写给我们。"/>
  <main className="grid-bg"><div className="wrap info-columns">
   <section className="card">
    <p className="hand kicker">Écrire · <span>写给我们</span></p><h2>投稿与纠错</h2>
    <MessageForm topics={['纠错','投稿','建议']} withPage/>
   </section>
   <aside className="card info-aside">
    <p className="hand kicker">Corrections · <span>纠错</span></p>
    <ul className="info-list">
     <li>请写明文章标题或页面，以及有问题的句子。</li>
     <li>法语拼写、语法、翻译、发音标注、题目答案都可以指出。</li>
     <li>确认后我们会尽快修改，较大的更正会在文章末尾注明。</li>
    </ul>
    <p className="hand kicker">Contributions · <span>投稿</span></p>
    <ul className="info-list">
     <li>欢迎在法国学习、工作、生活的小故事，或你读过的好文章。</li>
     <li>中文或法语都可以，篇幅不限，附图请注明是否原创。</li>
     <li>采用的稿件会经过编辑整理成中法对照，发布前与你确认署名方式。</li>
    </ul>
   </aside>
  </div></main>
 </>;
}

/* ---------- 新闻来源说明 ---------- */
export function Sources({Hero}){
 const blocks=[
  ['Nos articles','文章怎么来',['「法国新闻」里的长文和生活小事，由编辑根据法国媒体和机构公开发布的信息撰写成中法对照学习读物，不是原文转载。','每篇长文末尾注明参考的资料来源，方便你去读法语原文。','中文对照为帮助理解的参考翻译，以法语原文为准。']],
  ['Brèves','短讯',['短讯由编辑部根据法国媒体和机构的公开报道，用自己的话写成中法对照短文，每天更新，全文都在本站阅读。','每条短讯末尾标注来源并附链接，想核对原文时可以点开。']],
  ['Écouter','音频',['「听一听」的文稿由编辑部原创，取材来源标在每期文末；音频是合成语音，在本站直接播放，每三天更新。','文章的「朗读全文」和单词发音也是预先生成的合成语音，不同设备听到的声音一样；网站还没有录音的词，才用设备自带的法语语音。','声音模型：女声 Kokoro（Apache 2.0，SIWIS 录音 CC BY 4.0），男声 Supertonic 3（Supertone）。']],
  ['Images','图片与版权',['长文的手绘插画由编辑部绘制；实拍照片来自 Unsplash、Wikimedia Commons 等可免费使用的图库，作者和授权写在图注里。','如果你是权利人并认为某些内容不应在此展示，请通过「联系我们」告诉我们，我们会尽快处理。']],
  ['Dictionnaire','搜索词典',['搜索页的单词释义整理自 CFDICT 法中词典和 Wiktionary（CC BY-SA），部分中文释义未经人工审校，仅供学习参考。']],
  ['Banque d’exercices','题库材料',['DELF / DALF 题库的法语原文整理自历年考试材料。','题库中的中文译文是机器生成的参考译文，未经逐段人工审校，只帮助理解，不用于评分。']],
 ];
 return <>
  <Hero kicker="Sources · 新闻来源说明" title="D’où viennent nos textes." subtitle="网站上的文章、音频和题库材料从哪里来，怎么整理，版权归谁。"/>
  <main className="grid-bg"><div className="wrap stack info-page">
   <div className="info-grid">{blocks.map(([fr,zh,lines])=><section key={fr} className="card">
    <p className="hand kicker">{fr} · <span>{zh}</span></p>
    <ul className="info-list">{lines.map(l=><li key={l}>{l}</li>)}</ul>
   </section>)}</div>
   <section className="card">
    <p>发现内容与来源不符、翻译有误或涉及版权问题，请告诉我们。</p>
    <div className="row-actions"><a className="btn primary" href="#/contribuer?type=纠错">我要纠错 <ArrowRight size={14}/></a><a className="btn" href="#/contact">联系我们</a></div>
   </section>
  </div></main>
 </>;
}

/* ---------- 联系我们 ---------- */
export function Contact({Hero}){
 return <>
  <Hero kicker="Contact · 联系我们" title="Écrivez-nous." mascot={{pose:'wave',mood:'smile'}} subtitle="课程咨询、老师申请、合作或任何问题，都可以发邮件给我们。"
   aside={<p><a className="contact-mail" href={'mailto:'+CONTACT_EMAIL}><Mail size={16}/> {CONTACT_EMAIL}</a></p>}/>
  <main className="grid-bg"><div className="wrap info-columns">
   <section className="card">
    <p className="hand kicker">Message · <span>留言</span></p><h2>给我们写信</h2>
    <MessageForm topics={['课程咨询','老师申请','合作','账号与题库','其他']} defaultTopic="其他"/>
   </section>
   <aside className="card info-aside">
    <p className="hand kicker">E-mail · <span>邮箱</span></p>
    <p><a className="link" href={'mailto:'+CONTACT_EMAIL}>{CONTACT_EMAIL}</a></p>
    <p className="muted small">我们一般会在几个工作日内回复。</p>
    <p className="hand kicker">Raccourcis · <span>常见问题</span></p>
    <ul className="info-list">
     <li>内容有错或想投稿：去 <a className="link" href="#/contribuer">投稿与纠错</a></li>
     <li>开通 DELF B2 题库：登录后在右上角头像菜单「我的学习账号」里输入兑换码</li>
     <li>忘记密码：在登录窗口点「忘记密码」，按邮件提示重设</li>
    </ul>
   </aside>
  </div></main>
 </>;
}

/* ---------- 我的收藏：文章、生词本和两个题库里收藏的练习 ---------- */
// 题库收藏的练习从题库的本机记录里读（只读），题目名称取自公开目录 catalog.json。
const CATS={long:'长听力',short:'短听力',reading:'阅读',reading1:'阅读1',reading2:'阅读2',writing:'写作',speaking:'口语'};
function useBankBookmarks(userId){
 const banks=BANKS.filter(b=>b.storageKey),[titles,setTitles]=useState({});
 const marks=banks.map(b=>({bank:b,ids:stateFor(b.storageKey,userId)?.bookmarks||[]}));
 const need=marks.filter(m=>m.ids.length&&!titles[m.bank.id]).map(m=>m.bank.id).join();
 useEffect(()=>{
  let alive=true;
  for(const id of need.split(',').filter(Boolean)){
   const b=banks.find(x=>x.id===id);
   fetch(b.href+'catalog.json').then(r=>r.ok?r.json():null).then(c=>{if(alive&&c)setTitles(t=>({...t,[id]:Object.fromEntries((c.exercises||[]).map(e=>[e.id,e]))}));}).catch(()=>{});
  }
  return()=>{alive=false;};
 },[need]);
 return marks.flatMap(({bank,ids})=>ids.map(id=>({bank,id,e:titles[bank.id]?.[id]})));
}
export function Favorites({Hero}){
 const {user}=useAccount(),book=useWordbook(user?.id),saved=useSaved(),exos=useBankBookmarks(user?.id);
 const articles=saved.map(articleById).filter(Boolean),speakable=canSpeak();
 return <>
  <Hero kicker="Mes favoris · 我的收藏" title="Mes favoris." mascot={{pose:'read',mood:'smile'}} subtitle="收藏的文章、生词本里的单词和题库里收藏的练习都在这里。" aside={<p>{articles.length} 篇文章 · {book.words.length} 个单词 · {exos.length} 道练习 · {user?'登录后随账号云端同步':'还没登录：先保存在这台设备，登录后会同步到账号'}</p>}/>
  <main className="grid-bg"><div className="wrap favorites">
   <section className="card" id="articles">
    <div className="section-head"><div><p className="hand kicker blue">Articles · <span>收藏的文章</span></p><h2>文章</h2></div><small className="muted">{articles.length} 篇</small></div>
    {articles.length?<ul className="search-results">{articles.map(a=><li key={a.id}><a href={'#/lire/'+a.id}><span><b className="serif">{a.title}</b><small className="muted">{a.zh} · {{recit:'长文',histoire:'生活小事',breve:'短讯',ecoute:'听一听'}[a.kind]} · {a.minutes} 分钟</small></span><ArrowRight size={16}/></a></li>)}</ul>
     :<p className="muted">还没有收藏的文章。在「法国新闻」里打开任意一篇文章，点「收藏」就会出现在这里。</p>}
    <div className="row-actions"><a className="btn" href="#/lire">去法国新闻 <ArrowRight size={14}/></a></div>
   </section>
   <section className="card" id="exercices">
    <div className="section-head"><div><p className="hand kicker green">Exercices · <span>题库收藏</span></p><h2>练习</h2></div><small className="muted">{exos.length} 道</small></div>
    {exos.length?<ul className="search-results">{exos.map(({bank,id,e})=><li key={bank.id+id}><a href={bank.href+'#'+id}><span><b className="serif">{e?.title||id}</b><small className="muted">{bank.exam} {bank.level}{e?' · '+(CATS[e.category]||e.category)+(e.titleZh?' · '+e.titleZh:''):''}</small></span><ArrowRight size={16}/></a></li>)}</ul>
     :<p className="muted">还没有收藏的练习。在 DELF B2 或 DALF C1 题库里点练习卡片右上角的书签，就会出现在这里。</p>}
    <div className="row-actions"><a className="btn" href="#/exercer">去题库练习 <ArrowRight size={14}/></a></div>
   </section>
   <section className="card" id="mots">
    <div className="section-head"><div><p className="hand kicker">Carnet · <span>生词本</span></p><h2>单词</h2></div><small className="muted">{book.words.length} 个</small></div>
    {book.words.length?<ul className="wordbook">{book.words.map(w=><li key={w.fr}>
     <div><b className="serif" lang="fr">{w.fr}</b> <small className="muted">{[w.ipa,w.pos].filter(Boolean).join(' ')}</small><p>{w.zh}</p>{w.example&&<p className="serif muted small" lang="fr">{w.example}</p>}</div>
     {speakable&&<button type="button" className="word-btn" aria-label={'朗读 '+w.fr} onClick={()=>speak(w.fr)}><Volume2 size={16}/></button>}
     <button type="button" className="word-btn" aria-label={'从生词本删除 '+w.fr} onClick={()=>book.remove(w.fr)}><Trash2 size={16}/></button>
    </li>)}</ul>:<p className="muted">还没有加入单词。在首页「今日推送 · 一词」点「加入生词本」，或在题库里高亮单词并写上释义，单词就会出现在这里。</p>}
    <div className="row-actions"><a className="btn" href="#/">回首页看今日一词</a>{book.words.length>0&&<a className="btn primary" href="#/apprendre/vocabulaire/carnet">练习生词本 <ArrowRight size={14}/></a>}<a className="btn" href="#/apprendre/vocabulaire">去背单词</a></div>
   </section>
  </div></main>
 </>;
}
