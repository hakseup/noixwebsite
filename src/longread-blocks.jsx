// 长文里的互动与图文块：每篇文章挑一两种做“招牌”，写法见 docs/contenu.md。
import React,{useState} from 'react';
import {Check,X,RotateCcw} from 'lucide-react';

const euro=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:0})+' €';

// 猜一猜：先选答案，再看解释。
function Quiz({b}){
 const [pick,setPick]=useState(null);
 return <div className="lb-quiz"><p className="hand lb-k">Devinez ! · <span>先猜一猜</span></p>
  <p className="serif lb-q">{b.fr}</p><p className="article-zh">{b.zh}</p>
  <div className="lb-opts">{b.opts.map((o,i)=><button key={o} type="button" disabled={pick!==null} className={pick===null?'':i===b.ok?'ok':i===pick?'no':''} onClick={()=>setPick(i)}>{pick!==null&&i===b.ok&&<Check size={14}/>}{pick===i&&i!==b.ok&&<X size={14}/>} {o}</button>)}</div>
  {pick!==null&&<p className="lb-why" role="status"><b>{pick===b.ok?'答对了！':'差一点。'}</b>{b.why}</p>}
 </div>;
}
// 对话气泡
const Chat=({b,bilingual})=><div className="lb-chat"><p className="hand lb-chat-t">{b.title}</p>{b.items.map(([side,who,fr,zh],i)=><div key={i} className={'lb-msg '+side}><small>{who}</small><p className="serif">{fr}</p>{bilingual&&<p className="lb-msg-zh">{zh}</p>}</div>)}{b.note&&<p className="lr-note">{b.note}</p>}</div>;
// 真的假的：点开翻面
function Myths({b,bilingual}){
 const [open,setOpen]=useState({});
 return <div className="lb-myths">{b.items.map(([fr,zh,ok,why],i)=><button key={fr} type="button" aria-expanded={!!open[i]} className={open[i]?(ok?'vrai':'faux'):''} onClick={()=>setOpen(o=>({...o,[i]:!o[i]}))}>
  <span className="hand lb-myth-n">{open[i]?(ok?'Vrai':'Faux'):'Vrai ou faux ?'}</span><span className="serif">{fr}</span>{bilingual&&<span className="lb-myth-zh">{zh}</span>}
  {open[i]?<span className="lb-myth-why">{why}</span>:<small>点一下看答案</small>}</button>)}</div>;
}
// 菜单
const MenuCard=({b})=><div className="lb-menu"><p className="hand lb-menu-t">{b.fr}</p><p className="lb-menu-z">{b.zh}</p><ul>{b.items.map(([n,zh,p])=><li key={n}><span><b className="serif">{n}</b><small>{zh}</small></span><i/><strong className="hand">{p}</strong></li>)}</ul>{b.note&&<p className="lr-note">{b.note}</p>}</div>;
// 闯关步骤
const Steps=({b,bilingual})=><ol className="lb-steps">{b.items.map(([big,fr,zh],i)=><li key={i}><span className="hand">{big}</span><p className="serif">{fr}</p>{bilingual&&<p className="article-zh">{zh}</p>}</li>)}</ol>;
// 收银小票
const Receipt=({b})=><div className="lb-receipt"><p className="hand">{b.fr}</p><small>{b.zh}</small><ul>{b.items.map(([l,z,p])=><li key={l}><span>{l}<small>{z}</small></span><b>{p}</b></li>)}</ul><p className="lb-total"><span>{b.total[0]}<small>{b.total[1]}</small></span><b>{b.total[2]}</b></p>{b.note&&<p className="lb-rnote">{b.note}</p>}</div>;
// 明信片
const Letters=({b,bilingual})=><div className="lb-letters">{b.items.map(([who,fr,zh])=><blockquote key={who}><p className="serif">{fr}</p>{bilingual&&<p className="article-zh">{zh}</p>}<cite className="hand">{who}</cite></blockquote>)}</div>;
// 大数字
const Big=({b,bilingual})=><div className="lb-big" data-tone={b.tone||'orange'}><b className="hand">{b.n}</b><div><p className="serif">{b.fr}</p>{bilingual&&<p className="article-zh">{b.zh}</p>}</div></div>;
// 单组数据柱状图：从 0 起，数值直接标在柱子上。rows: [标签, 数值, 是否强调]
function Chart({b}){
 const W=760,H=270,top=34,base=H-34,max=Math.max(...b.rows.map(r=>r[1])),gap=W/b.rows.length,w=Math.min(64,gap*.56);
 const show=v=>v.toLocaleString('fr-FR')+(b.unit||'');
 return <figure className="lr-panel lb-chart"><figcaption><b>{b.fr}</b>{b.zh}</figcaption>
  <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={b.zh+'：'+b.rows.map(r=>r[0]+' '+show(r[1])).join('，')}>
   <line x1="0" x2={W} y1={base} y2={base} stroke="#cfc8ba" strokeWidth="1.5"/>
   {b.rows.map(([l,v,hi],i)=>{const h=(base-top)*v/max,x=i*gap+(gap-w)/2,y=base-h;return <g key={l}><title>{l} · {show(v)}</title>
    <rect x={i*gap} y={0} width={gap} height={base} fill="transparent"/>
    <path d={`M${x} ${base}V${y+4}q0 -4 4 -4H${x+w-4}q4 0 4 4V${base}Z`} className={hi?'hi':'lo'}/>
    <text x={x+w/2} y={y-9} textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--ink)">{show(v)}</text>
    <text x={x+w/2} y={base+23} textAnchor="middle" fontSize="15" fill="var(--ink-soft)">{l}</text></g>;})}
  </svg>{b.note&&<p className="lr-note">{b.note}</p>}</figure>;
}
// 房租自查：面积 × 每平米上限
function Rent({b}){
 const [m2,setM2]=useState(b.m2),[rent,setRent]=useState(b.rent),[cap,setCap]=useState(0);
 const max=m2*b.caps[cap][1],over=rent-max;
 return <div className="lb-rent"><p className="hand lb-k">Faites le calcul · <span>自己算一算</span></p>
  <div className="lb-opts">{b.caps.map(([l,v],i)=><button key={l} type="button" aria-pressed={cap===i} className={cap===i?'on':''} onClick={()=>setCap(i)}>{l} · {String(v).replace('.',',')} €/m²</button>)}</div>
  <label><span>面积 <b>{m2} m²</b></span><input type="range" min="9" max="80" value={m2} onChange={e=>setM2(+e.target.value)}/></label>
  <label><span>月租（不含杂费） <b>{euro(rent)}</b></span><input type="range" min="300" max="3000" step="10" value={rent} onChange={e=>setRent(+e.target.value)}/></label>
  <p className="lb-rent-r" role="status">这一档的上限约 <b>{euro(max)}</b>，{over>0?<>你填的房租高出 <b className="red">{euro(over)}</b></>:<>你填的房租<b className="green">没有超过上限</b></>}</p>
  <p className="lr-note">{b.note}</p><button type="button" className="lr-btn" onClick={()=>{setM2(b.m2);setRent(b.rent);setCap(0);}}><RotateCcw size={13}/> 重来</button></div>;
}
// 拆礼物：点开包装，看嘴上怎么说、心里怎么想。items: [图案, 法语名, 中文名, 嘴上说, 中文, 心里想, 中文]
const GIFTS={
 pull:<><path d="M36 24Q50 32 64 24L88 38L80 58L70 52V82Q50 87 30 82V52L20 58L12 38Z" fill="#c4543f"/><path d="M50 74V60M50 60L40 48M50 60L60 48M44 53V44M56 53V44" fill="none" stroke="#fffdf8"/><circle cx="50" cy="70" r="4" fill="#f2c14e"/></>,
 bougie:<><path d="M30 46H70V84H30Z" fill="#f7d7bf"/><path d="M36 58H64V72H36Z" fill="#fffdf8"/><path d="M50 46V36" fill="none"/><path d="M50 36Q40 26 50 12Q60 26 50 36Z" fill="#f2c14e"/></>,
 livre:<><path d="M20 24Q36 18 50 28Q64 18 80 24V76Q64 70 50 80Q36 70 20 76Z" fill="#fffdf8"/><path d="M50 28V80M28 36Q36 34 43 38M28 48Q36 46 43 50M57 38Q64 34 72 36M57 50Q64 46 72 48" fill="none"/></>,
 tasse:<><path d="M70 42Q90 42 86 58Q83 70 68 68" fill="none" strokeWidth="6"/><path d="M24 32H72V72Q72 82 62 82H34Q24 82 24 72Z" fill="#c9e2d6"/><text x="48" y="62" textAnchor="middle" fontSize="16" stroke="none" fill="#262a3d" className="hs">Mari?</text></>,
};
function Unwrap({b,bilingual}){
 const [open,setOpen]=useState({});
 return <div className="lb-gifts-w"><p className="hand lb-k">Déballez ! · <span>点一下，拆开包裹</span></p>
  <div className="lb-gifts">{b.items.map(([k,fr,zh,dit,ditZh,pense,penseZh],i)=>open[i]
   ?<div key={k} className="lb-gift"><svg viewBox="0 0 100 96" aria-hidden="true" stroke="#262a3d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">{GIFTS[k]}</svg>
     <p className="lb-gift-n"><b className="serif">{fr}</b><small>{zh}</small></p>
     <div className="lb-dit"><span className="hand">On dit</span><p className="serif">{dit}</p>{bilingual&&<small>{ditZh}</small>}</div>
     <div className="lb-pense"><span className="hand">On pense</span><p className="serif">{pense}</p>{bilingual&&<small>{penseZh}</small>}</div></div>
   :<button key={k} type="button" className="lb-gift wrap" data-n={i} onClick={()=>setOpen(o=>({...o,[i]:true}))} aria-label={`拆开第 ${i+1} 个包裹`}>
     <svg viewBox="0 0 100 34" aria-hidden="true" fill="var(--bow)" stroke="#262a3d" strokeWidth="2.5" strokeLinejoin="round"><path d="M50 26Q14 -6 12 16Q12 32 50 26Q86 -6 88 16Q88 32 50 26Z"/><circle cx="50" cy="25" r="6"/></svg>
     <span className="hand">Pour vous</span></button>)}</div>
  {b.note&&<p className="lr-note">{b.note}</p>}</div>;
}
// 老电梯：按楼层按钮，门打开，看那一层的故事。items: [楼层, 图案, 法语名, 中文名, 法语, 中文]
const FLOORS={
 vis:<><path d="M34 14H66L62 28H38Z" fill="#f2c14e"/><path d="M43 28H57V70L50 86L43 70Z" fill="#cfd6de"/><path d="M43 38L57 33M43 48L57 43M43 58L57 53M43 68L57 63M44 21H56" fill="none"/></>,
 parfum:<><path d="M28 42H72V84H28Z" fill="#f7d7bf"/><path d="M42 28H58V42H42Z" fill="#fffdf8"/><path d="M46 16H60V28H46Z" fill="#c4543f"/><path d="M38 54H62V70H38Z" fill="#fffdf8"/><path d="M68 18H78M67 24L76 30M67 13L76 7" fill="none"/></>,
 cintre:<><path d="M50 34V28Q60 26 58 18Q50 10 43 19" fill="none"/><path d="M50 34L86 62Q88 70 80 70H20Q12 70 14 62Z" fill="#c9e2d6"/><path d="M50 45L70 60H30Z" fill="#fffdf8"/></>,
 casque:<><path d="M14 38Q50 10 86 38" fill="none" strokeWidth="5"/><path d="M18 36H82Q88 36 88 44V62Q88 70 80 70H62L50 60L38 70H20Q12 70 12 62V44Q12 36 18 36Z" fill="#3c6797"/><path d="M22 46H44V56H22ZM56 46H78V56H56Z" fill="#f2c14e"/></>,
 robe:<><path d="M38 12V22M60 12V22" fill="none"/><path d="M34 22Q49 34 64 22L62 46L80 86H18L36 46Z" fill="#c4543f"/><path d="M36 46H62" fill="none" stroke="#fffdf8"/><path d="M58 56L96 50L98 68L60 74Z" fill="#f2c14e"/><text x="78" y="67" textAnchor="middle" fontSize="13" stroke="none" fill="#262a3d" className="hs" transform="rotate(-8 78 62)">−40%</text></>,
 lit:<><path d="M12 28V80M12 68H88M88 50V80" fill="none" strokeWidth="4"/><path d="M12 52H74Q88 52 88 68H12Z" fill="#72557e"/><path d="M18 40H40V52H18Z" fill="#fffdf8"/><path d="M64 12L67 20L75 20L69 25L71 33L64 28L57 33L59 25L53 20L61 20Z" fill="#f2c14e"/></>,
};
function Lift({b,bilingual}){
 const [at,setAt]=useState(1),[n,,fr,zh,text,textZh]=b.items[at];
 return <div className="lb-lift-w"><p className="hand lb-k">Quel étage ? · <span>按一下，去那一层</span></p>
  <div className="lb-lift">
   <div className="lb-lift-btns" role="group" aria-label="选择楼层">{b.items.map((x,i)=>({x,i})).reverse().map(({x,i})=><button key={x[0]} type="button" className={'hand'+(i===at?' on':'')} aria-pressed={i===at} aria-label={x[3]} onClick={()=>setAt(i)}>{x[0]}</button>)}</div>
   <div className="lb-lift-cab"><p className="lb-lift-n hand" aria-hidden="true">{n}</p>
    <div className="lb-lift-in" role="status" key={at}>
     <div className="lb-lift-txt"><svg viewBox="0 0 100 96" aria-hidden="true" stroke="#262a3d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">{FLOORS[b.items[at][1]]}</svg>
      <p className="lb-lift-t"><b className="hand">{fr}</b><small>{zh}</small></p><p className="serif">{text}</p>{bilingual&&<p className="article-zh">{textZh}</p>}</div>
     <i className="lb-door l"/><i className="lb-door r"/></div></div>
  </div>{b.note&&<p className="lr-note">{b.note}</p>}</div>;
}
// 切国王饼：点一块，揭晓归谁；瓷偶随机藏在其中一块。items: [法语名, 中文名, 当上国王后的法语句子, 中文]
const SLICE_TONES=['#d9552c','#3c6797','#2f7a4e','#72557e','#e59db0','#b98a5e','#59658c'];
function Galette({b,bilingual}){
 const N=b.items.length,deal=()=>Math.floor(Math.random()*N);
 const [at,setAt]=useState(deal),[order,setOrder]=useState([]),[peek,setPeek]=useState(false);
 const turn=order.length,king=order.indexOf(at),over=king>=0,next=b.items[turn];
 const pt=(r,a)=>[150+r*Math.cos(a),150+r*Math.sin(a)].map(v=>v.toFixed(1)).join(' ');
 const cut=i=>{if(!over&&!order.includes(i))setOrder(o=>[...o,i]);};
 const reset=()=>{setAt(deal());setOrder([]);setPeek(false);};
 return <div className="lb-gal-w"><p className="hand lb-k">C’est pour qui ? · <span>你就是桌子底下的孩子，点一块，分给下一位</span></p>
  <div className="lb-gal">
   <svg viewBox="0 0 300 300" role="group" aria-label={`一只切成 ${N} 块的国王饼`} strokeLinejoin="round" strokeLinecap="round">
    <circle cx="150" cy="150" r="146" fill="#fffdf8" stroke="#262a3d" strokeWidth="2.5"/><circle cx="150" cy="150" r="132" fill="#c9e2d6" stroke="#262a3d" strokeWidth="1.5"/>
    {b.items.map((_,i)=>{const w=2*Math.PI/N,a=i*w-Math.PI/2,m=a+w/2,got=order.indexOf(i),done=got>=0,fx=150+72*Math.cos(m),fy=150+72*Math.sin(m);
     return <g key={i} className={'lb-gal-s'+(done?' done':'')} role="button" tabIndex={done||over?-1:0} aria-disabled={done||over} aria-label={done?`第 ${i+1} 块，给了${b.items[got][1]}`:`第 ${i+1} 块`} onClick={()=>cut(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();cut(i);}}}>
      <path d={`M150 150L${pt(122,a)}A122 122 0 0 1 ${pt(122,a+w)}Z`} fill={done?'#fffdf8':'#e9ab4c'} stroke="#262a3d" strokeWidth="2.5"/>
      {done?i!==at&&<circle cx={150+100*Math.cos(m)} cy={150+100*Math.sin(m)} r="8" fill={SLICE_TONES[got%7]} stroke="#262a3d" strokeWidth="2"/>
       :<path d={[-.3,-.1,.1,.3].map(k=>`M${pt(34,m+k*w*.8)}Q${pt(76,m+k*w+.1)} ${pt(112,m+k*w)}`).join('')} fill="none" stroke="#b9722a" strokeWidth="2.5"/>}
      {i===at&&(done||peek)&&<g transform={`translate(${fx.toFixed(1)} ${fy.toFixed(1)})`}><path d="M-13 4Q-15 -13 1 -13Q16 -12 13 3Q10 17 0 15Q-11 16 -13 4Z" fill="#fffdf8" stroke="#262a3d" strokeWidth="2.5"/><path d="M-11 -12L-13 -25L-5 -18L0 -28L6 -18L13 -25L11 -12Z" fill="#f2c14e" stroke="#262a3d" strokeWidth="2.5"/><circle cx="-4" cy="0" r="1.6" fill="#262a3d"/><circle cx="5" cy="0" r="1.6" fill="#262a3d"/><path d="M-4 6Q1 10 5 6" fill="none" stroke="#262a3d" strokeWidth="2"/></g>}
     </g>;})}
   </svg>
   <div className="lb-gal-r">
    <ul>{b.items.map(([fr,zh],i)=><li key={fr} className={i===king?'king':i<turn?'got':i===turn&&!over?'now':''}><i style={{background:i<turn?SLICE_TONES[i%7]:'transparent'}}/><b className="serif">{fr}</b><small>{zh}</small></li>)}</ul>
    <div className="lb-gal-t" role="status">{over
     ?<><p className="hand">{king===N-1?'Pas de roi !':king===0?'Vous avez la fève !':b.items[king][0]+' a la fève !'}</p><p className="serif">{b.items[king][2]}</p>{bilingual&&<p className="article-zh">{b.items[king][3]}</p>}</>
     :<><p className="hand">{next[0]}</p><p className="article-zh">{turn?`上一块什么都没有。下一块给：${next[1]}`:`第一块给：${next[1]}。选哪一块？`}</p></>}</div>
    <p className="lb-gal-b"><button type="button" className="lr-btn" onClick={reset}><RotateCcw size={13}/> 换一只饼</button> {!over&&<button type="button" className="lr-btn" aria-pressed={peek} onClick={()=>setPeek(v=>!v)}>{peek?'假装没看见':'作弊'}</button>}</p>
   </div>
  </div>{b.note&&<p className="lr-note">{b.note}</p>}</div>;
}
export const EXTRA={galette:Galette,ascenseur:Lift,deballe:Unwrap,quiz:Quiz,chat:Chat,myths:Myths,menu:MenuCard,steps:Steps,receipt:Receipt,letters:Letters,big:Big,chart:Chart,rent:Rent};
