// 背单词的本机存储（按账号分开）：练习进度、设置和自定义词书。登录后由 mots-sync.js 在后台同步到账号。
import {useCallback,useEffect,useMemo,useState} from 'react';
import {MASTERED,grade,legacyWords,mastered,wordKey} from './mots-core.js';
import {MOTS_EVENT as EVENT,learningKey,motsKey as keyFor} from './mots-sync.js';

export const DEFAULTS={
 mode:'smart',size:20,
 loop:true,retype:true,rate:1,times:1,flow:false,gap:5,random:false,autoSubmit:false,skip:false,accents:true,article:false,
 readAfter:true,keys:'meca',fx:true,volume:.8,done:true,
 show:false,meaning:false,ipa:true,phrase:true,phraseRead:false,
};
const parse=key=>{try{return JSON.parse(localStorage.getItem(key)||'null');}catch{return null;}};
function read(scope){
 const v=parse(keyFor(scope));
 return v&&typeof v==='object'?{...v,words:v.words||{},books:Array.isArray(v.books)?v.books:[],settings:{...DEFAULTS,...v.settings},session:v.session||null}:{words:legacyWords(parse(learningKey(scope))),books:[],settings:DEFAULTS,session:null};
}
export function useMots(scope){
 const [state,setState]=useState(()=>read(scope)),[saved,setSaved]=useState(true);
 useEffect(()=>{
  const sync=()=>setState(read(scope));sync();
  window.addEventListener(EVENT,sync);window.addEventListener('storage',sync);
  return()=>{window.removeEventListener(EVENT,sync);window.removeEventListener('storage',sync);};
 },[scope]);
 // 每次都从存储里读最新的再改，两个标签页同时练也不会互相覆盖。
 const update=useCallback(change=>{
  const next=change(read(scope));
  try{localStorage.setItem(keyFor(scope),JSON.stringify(next));setSaved(true);window.dispatchEvent(new Event(EVENT));}
  catch{setSaved(false);setState(s=>change(s));}
 },[scope]);
 const actions=useMemo(()=>({
  set:patch=>update(s=>({...s,settings:{...s.settings,...patch},settingsAt:Date.now()})),
  record:(word,ok,typed)=>update(s=>({...s,words:{...s.words,[wordKey(word.fr)]:{...grade(s.words[wordKey(word.fr)],ok,word,typed),u:Date.now()}}})),
  toggle:word=>update(s=>{const k=wordKey(word.fr),r=s.words[k],on=mastered(r);return {...s,words:{...s.words,[k]:{ok:0,ko:0,...r,s:on?0:MASTERED,bad:0,at:undefined,due:undefined,u:Date.now(),w:{fr:word.fr,zh:word.zh,pos:word.pos||''}}}};}),
  saveSession:session=>update(s=>({...s,session})),
  saveBook:b=>update(s=>{const book={...b,u:Date.now()};return {...s,books:s.books.some(b=>b.id===book.id)?s.books.map(b=>b.id===book.id?book:b):[book,...s.books]};}),
  removeBook:id=>update(s=>({...s,books:s.books.filter(b=>b.id!==id),gone:{...s.gone,[id]:Date.now()}})),
 }),[update]);
 return {...state,...actions,saved,isMastered:fr=>mastered(state.words[wordKey(fr)])};
}
