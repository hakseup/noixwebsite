// 版本 P「一次一个」：左边四个名字，右边只显示当前这一个的例子和入口。
import React,{useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {Due,sections} from './shared.jsx';

export function UnSeul({home}){
 const list=sections(home),[id,setId]=useState(list[0].id),s=list.find(x=>x.id===id);
 return <div className="wrap ap-p">
  <nav aria-label="学习内容">{list.map(x=><a key={x.id} href={x.href} aria-current={x.id===id||undefined} onPointerEnter={e=>{if(e.pointerType==='mouse')setId(x.id);}} onFocus={()=>setId(x.id)}
   onClick={e=>{if(x.id!==id){e.preventDefault();setId(x.id);}}}>{x.zh}</a>)}</nav>
  <div className="ap-p-one"><p key={id} className="hand" lang="fr">{s.say}</p><div><a className="ap-go" href={s.start}>开始 <ArrowRight size={17}/></a><Due n={s.due}/></div></div>
 </div>;
}
