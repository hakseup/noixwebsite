// 「系统学习」首页的三个版面：左右两半、杂志内页、四栏展开。内容相同，都是真实的单词和课程。
import React,{useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {target} from '../mots-core.js';
import {speak,useSpeaking} from '../speech.js';
import {Listen,NAMES,Words,lessonsOf} from './accueil.jsx';
import {SOUNDS,VERBS,formText} from './exemples.js';

const Marked=({text})=>text.split(/[{}]/).map((t,i)=>i%2?<em key={i}>{t}</em>:t);
const COURSES=[['grammaire','语法','Grammaire'],['conjugaison','动词变位','Conjugaison'],['phonetique','语音发音','Phonétique']];

// 一课的例句和讲解，下面按章节换。
function Grammar({track,level,playing}){
 const all=lessonsOf(track),start=all.find(l=>l.id===track.next?.id)||all[0],[id,setId]=useState(start.id),lesson=all.find(l=>l.id===id);
 const pick=g=>{const its=g.items;setId((its.find(i=>i.level===level)||its[0]).id);};
 return <div className="tr-body tr-gram">
  <div className="tr-lesson" key={id}><p className="tr-line serif" lang="fr">{lesson.example}<Listen id="tr-g" text={lesson.example} label="朗读例句" playing={playing}/></p>
   <p className="tr-tip"><b>{lesson.zh}</b>{lesson.detail}</p><a className="tr-go" href={lesson.href}>看这一课 <ArrowRight size={16}/></a></div>
  <ul className="tr-list">{track.groups.map(g=><li key={g.id}><button type="button" aria-pressed={g.items.some(i=>i.id===id)} onClick={()=>pick(g)}>{g.zh}<small>{g.items.length}</small></button></li>)}</ul>
 </div>;
}
function Verbs({track,playing}){
 const [n,setN]=useState(2),verb=VERBS[n],lesson=lessonsOf(track).find(l=>l.id===verb.id);
 return <div className="tr-body tr-verb">
  <div className="tr-lesson" key={n}><p className="tr-name"><b className="hand" lang="fr">{verb.fr}</b>{verb.zh}</p>
   <ul className="tr-forms hand" lang="fr">{verb.forms.map(f=><li key={f[0]}><button type="button" title="听发音" className={playing===formText(f)?'on':''} onClick={()=>speak(formText(f),[formText(f)])}><span>{f[0]}</span>{f[1]}</button></li>)}</ul>
   <a className="tr-go" href={lesson.href}>看这一课 <ArrowRight size={16}/></a></div>
  <ul className="tr-list" lang="fr">{VERBS.map((v,i)=><li key={v.fr}><button type="button" aria-pressed={i===n} onClick={()=>setN(i)}>{v.fr}</button></li>)}</ul>
 </div>;
}
function Sounds({track,playing}){
 return <ul className="tr-body tr-son">{lessonsOf(track).filter(l=>SOUNDS[l.id]).map(l=><li key={l.id}>
  <p className="hand tr-line" lang="fr"><Marked text={SOUNDS[l.id]}/><Listen id={'tr-'+l.id} text={l.example} label={'听：'+NAMES[l.id]} playing={playing}/></p>
  <a href={l.href}>{l.zh} <small>{l.level}</small></a></li>)}</ul>;
}
const Course=({id,home,level,playing})=>{const track=home.tracks.find(t=>t.id===id),View={grammaire:Grammar,conjugaison:Verbs,phonetique:Sounds}[id];return <View key={id+level} track={track} level={level} playing={playing}/>;};
const wordsKey=home=>home.book.id+home.book.unit;

// 1 左右：左半页翻单词，右半页一次看一门课。
export function Moities({home,level}){
 const playing=useSpeaking(),[on,setOn]=useState('grammaire');
 return <div className="ac tr-half">
  <div className="tr-left"><Words key={wordsKey(home)} home={home} playing={playing}/></div>
  <section className="tr-right" aria-label="课程"><nav className="tr-tabs">{COURSES.map(([id,zh])=><button key={id} type="button" aria-pressed={on===id} onClick={()=>setOn(id)}>{zh}</button>)}</nav>
   <Course id={on} home={home} level={level} playing={playing}/></section>
 </div>;
}
// 2 内页：没有色块，靠字的大小和分栏。
export function Page({home,level}){
 const playing=useSpeaking();
 return <div className="wrap ac tr-page"><Words key={wordsKey(home)} home={home} playing={playing}/>
  <div className="tr-cols">{COURSES.map(([id,zh,fr])=><section key={id} data-id={id}><h2><a href={'#/apprendre/'+id}><span className="hand" lang="fr">{fr}</span>{zh}</a></h2><Course id={id} home={home} level={level} playing={playing}/></section>)}</div>
 </div>;
}
// 3 展开：四栏并排，点哪一栏哪一栏展开，收起的栏也露出里面的内容。
const PEEK={grammaire:['du','je le vois','j’y vais','ne… pas','plus que','dont'],conjugaison:VERBS.map(v=>v.fr),phonetique:['u, ou','un, on, an','les amis','ce soir ?']};
export function Volets({home,level}){
 const playing=useSpeaking(),[on,setOn]=useState('vocabulaire');
 const peek={...PEEK,vocabulaire:home.book.words.map(w=>target(w.fr)).filter(w=>w.length<13).slice(0,6)};
 return <div className="ac tr-volets">{[['vocabulaire','单词'],...COURSES].map(([id,zh])=><section key={id} data-id={id} className={on===id?'is-on':''}>
  {on===id?<div className="tr-in">{id==='vocabulaire'?<Words key={wordsKey(home)} home={home} playing={playing}/>:<><h2><a href={'#/apprendre/'+id}>{zh}</a></h2><Course id={id} home={home} level={level} playing={playing}/></>}</div>
   :<button type="button" className="tr-peek" aria-expanded="false" onClick={()=>setOn(id)}><b>{zh}</b><span className="hand" lang="fr">{peek[id].map(p=><i key={p}>{p}</i>)}</span></button>}
 </section>)}</div>;
}
