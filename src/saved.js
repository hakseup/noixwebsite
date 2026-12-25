// 收藏的文章：本机存一份（noix-news-saved），登录后由 mots-sync.js 随账号同步。
// 每篇记下收藏时间（-at）和取消时间（-gone），两台设备各自收藏、取消也能正确合并。
import {useEffect,useState} from 'react';
export const SAVED='noix-news-saved',SAVED_AT='noix-news-saved-at',SAVED_GONE='noix-news-saved-gone',SAVED_EVENT='noix-news-saved';
const savedListeners=new Set();
const parse=(key,fallback)=>{try{const v=JSON.parse(localStorage.getItem(key)||'null');return v??fallback;}catch{return fallback;}};
export const readSaved=()=>{const v=parse(SAVED,[]);return Array.isArray(v)?v:[];};
export function toggleSaved(id){
 const list=readSaved(),on=list.includes(id),next=on?list.filter(x=>x!==id):[id,...list];
 const stamp=key=>({...parse(key,{}),[id]:Date.now()});
 try{localStorage.setItem(SAVED,JSON.stringify(next));localStorage.setItem(on?SAVED_GONE:SAVED_AT,JSON.stringify(stamp(on?SAVED_GONE:SAVED_AT)));}catch{}
 savedListeners.forEach(f=>f(next));
 window.dispatchEvent(new Event(SAVED_EVENT));
}
export function useSaved(){
 const [list,setList]=useState(readSaved);
 useEffect(()=>{
  savedListeners.add(setList);
  const s=e=>{if(!e.key||e.key===SAVED)setList(readSaved());};
  window.addEventListener('storage',s);window.addEventListener(SAVED_EVENT,s);
  return()=>{savedListeners.delete(setList);window.removeEventListener('storage',s);window.removeEventListener(SAVED_EVENT,s);};
 },[]);
 return list;
}
