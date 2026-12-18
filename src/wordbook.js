// 门户生词本：保存在本机浏览器（按账号分开），与题库内的「单词与笔记」相互独立。
import {useCallback,useEffect,useState} from 'react';

const keyFor=scope=>'noix-wordbook:'+(scope||'guest');
const read=key=>{try{const v=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(v)?v:[];}catch{return [];}};
const EVENT='noix-wordbook';

export function useWordbook(scope){
 const key=keyFor(scope),[words,setWords]=useState(()=>read(key));
 useEffect(()=>{
  setWords(read(key));
  const sync=()=>setWords(read(key));
  window.addEventListener(EVENT,sync);window.addEventListener('storage',sync);
  return()=>{window.removeEventListener(EVENT,sync);window.removeEventListener('storage',sync);};
 },[key]);
 const save=useCallback(next=>{
  try{localStorage.setItem(key,JSON.stringify(next));}catch{/* 存储不可用时只保留在本页 */}
  setWords(next);window.dispatchEvent(new Event(EVENT));
 },[key]);
 const has=fr=>words.some(w=>w.fr===fr);
 const add=entry=>{if(!entry?.fr||has(entry.fr))return;save([{fr:entry.fr,zh:entry.zh||'',ipa:entry.ipa||'',pos:entry.pos||'',example:entry.example||'',added:new Date().toISOString()},...words]);};
 const remove=fr=>save(words.filter(w=>w.fr!==fr));
 return {words,has,add,remove};
}

export const canSpeak=()=>typeof window!=='undefined'&&'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
export function speak(text){
 if(!canSpeak()||!text)return;
 const u=new SpeechSynthesisUtterance(String(text).replace(/[«»"“”]/g,''));
 u.lang='fr-FR';u.rate=.9;
 window.speechSynthesis.cancel();window.speechSynthesis.speak(u);
}
