// 「系统学习」首页的数据：单词进度、推荐词书和其他三条线的下一步。版式在 accueil.jsx。
import {LEVELS,TRACKS} from '../learn-data.js';
import {SITE_BOOKS,groupsOf,isDue,mastered,wordKey} from '../mots-core.js';
import {bookHref} from '../mots.jsx';

export const learnHref=(track,group,item)=>['#/apprendre',track,group,item].filter(Boolean).join('/');
export const LEVEL_BOOKS=SITE_BOOKS.filter(b=>b.kind==='level'),THEME_LIST=SITE_BOOKS.filter(b=>b.kind==='theme');
const itemsOf=track=>track.groups.flatMap(g=>g.items);

export function learnHome({mots,level,finished}){
 const records=Object.values(mots.words),isKnown=w=>mastered(mots.words[wordKey(w.fr)]);
 const describe=b=>{
  const known=b.items.filter(isKnown).length,groups=groupsOf(b.items,mots.settings.size);
  const unit=Math.max(0,groups.findIndex(g=>!g.every(isKnown)))+1;
  return {...b,known,unit,groups:groups.length,words:groups[unit-1]||[],href:bookHref(b.id),start:bookHref(b.id,'pratiquer',unit)};
 };
 const levels=LEVEL_BOOKS.map(describe),themes=THEME_LIST.map(describe);
 // 有没练完的一组就接着练；否则按水平推荐，没设水平时从第一本没背完的开始。
 const session=mots.session,resumed=session&&session.done?.length>0&&[...levels,...themes].find(b=>b.id===session.book);
 const wanted=level==='C2'?'c1':level.toLowerCase();
 const next=levels.find(b=>b.id===wanted)||levels.find(b=>b.known<b.items.length)||levels[0];
 const book=resumed?{...resumed,unit:session.unit||0,start:bookHref(resumed.id,'pratiquer',session.unit||'tout')}:next;
 const tracks=TRACKS.filter(t=>t.id!=='vocabulaire').map(t=>{
  const all=itemsOf(t),open=t.groups.flatMap(group=>group.items.map(entry=>({group,entry}))).filter(x=>!finished(t,x.entry));
  const step=open.find(x=>!level||x.entry.level===level)||open[0];
  const levels=LEVELS.filter(l=>all.some(i=>i.level===l));
  return {...t,href:learnHref(t.id),total:all.length,done:all.length-open.length,range:levels[0]+' – '+levels.at(-1),
   groups:t.groups.map(g=>({...g,href:learnHref(t.id,g.id),done:g.items.filter(i=>finished(t,i)).length})),
   next:step&&{...step.entry,href:learnHref(t.id,step.group.id,step.entry.id)}};
 });
 return {levels,themes,book,resumed:!!resumed,tracks,
  total:themes.reduce((n,b)=>n+b.items.length,0),
  known:records.filter(mastered).length,due:records.filter(r=>r.w&&isDue(r)).length,errors:records.filter(r=>r.w&&r.bad>0).length};
}
