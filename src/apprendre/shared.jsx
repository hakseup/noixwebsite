import React from 'react';
import {ArrowRight} from 'lucide-react';
import {LEVELS,LEVEL_GUIDE} from '../learn-data.js';
import PHOTOS from '../articles/photos.json';

export function LevelPicker({level,setLevel}){
 const i=LEVELS.indexOf(level);
 return <div className="ap-levels">
  <p>{i<0?'选一下我的水平，推荐会更准':`${LEVEL_GUIDE[i][0]}：${LEVEL_GUIDE[i][1]}`}</p>
  <div role="group" aria-label="我的水平">{LEVELS.map((l,n)=><button key={l} type="button" className="hand" title={LEVEL_GUIDE[n].join('：')} aria-pressed={l===level} onClick={()=>setLevel(l===level?'':l)}>{l}</button>)}</div>
 </div>;
}
// 每个板块配一张实拍，照片里的东西正好是这门课的一个例子：[照片, 手写的法语, 中文说明]
const SCENES={
 vocabulaire:['apprendre-cafe','le petit-déjeuner','早餐'],
 grammaire:['apprendre-rue','de + le = du','路牌上的缩合冠词'],
 conjugaison:['apprendre-metro','je prends le métro','我坐地铁'],
 phonetique:['apprendre-terrasse','un café, s’il vous plaît','请来一杯咖啡'],
};
export function sections(home){
 const {book}=home,scene=id=>{const [photo,say,zh]=SCENES[id];return {photo:PHOTOS[photo],say,zhSay:zh};};
 return {
  words:{...scene('vocabulaire'),fr:'Vocabulaire',zh:'单词',href:'#/apprendre/vocabulaire',done:home.known,total:home.total,due:home.due,
   desc:'听写、默写、看词选义，按水平或主题挑一本词书慢慢背。',go:home.resumed||home.known?'接着背':'开始背',next:book.zh+(book.unit?`，第 ${book.unit} 组`:''),start:book.start},
  others:home.tracks.map(t=>({...scene(t.id),id:t.id,fr:t.fr,zh:t.zh,href:t.href,done:t.done,total:t.total,next:t.next?'下一课：'+t.next.zh:'已全部学完',start:t.next?.href||t.href})),
 };
}
export const Photo=({s,className=''})=><a className={'news-photo ap-photo '+className} href={s.href} tabIndex={-1} aria-hidden="true"><img src={s.photo.src} alt="" style={{objectPosition:s.photo.pos}}/></a>;
export const Say=({s})=><p className="ap-say"><b className="hand" lang="fr">{s.say}</b><span>{s.zhSay}</span></p>;
export const Head=({s,tone})=><div className="ap-head"><p className={'hand '+tone}>{s.fr}</p><a href={s.href}><h2>{s.zh}</h2></a><small>{s.done} / {s.total}</small></div>;
export const Next=({s})=><a className="ap-next" href={s.start}><span>{s.next}</span><ArrowRight size={16}/></a>;
export const WordActions=({s})=><div className="ap-actions"><a className="news-btn dark" href={s.start}>{s.go} <ArrowRight size={14}/></a>{s.due>0&&<a className="news-btn" href="#/apprendre/vocabulaire/revision">今天复习 {s.due} 个</a>}<span>{s.next}</span></div>;
