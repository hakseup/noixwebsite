// 收藏的文章（存在本机浏览器）。
import {useEffect,useState} from 'react';
const SAVED='noix-news-saved';
const savedListeners=new Set();
export const readSaved=()=>{try{const v=JSON.parse(localStorage.getItem(SAVED)||'[]');return Array.isArray(v)?v:[];}catch{return [];}};
export function toggleSaved(id){
 const list=readSaved(),next=list.includes(id)?list.filter(x=>x!==id):[id,...list];
 try{localStorage.setItem(SAVED,JSON.stringify(next));}catch{}
 savedListeners.forEach(f=>f(next));
}
export function useSaved(){
 const [list,setList]=useState(readSaved);
 useEffect(()=>{savedListeners.add(setList);const s=e=>{if(e.key===SAVED)setList(readSaved());};window.addEventListener('storage',s);return()=>{savedListeners.delete(setList);window.removeEventListener('storage',s);};},[]);
 return list;
}
