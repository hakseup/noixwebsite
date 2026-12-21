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
export const EXTRA={quiz:Quiz,chat:Chat,myths:Myths,menu:MenuCard,steps:Steps,receipt:Receipt,letters:Letters,big:Big,chart:Chart,rent:Rent};
