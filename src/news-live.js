// 从 /api/actualites 读取实时新闻标题和音频；同一次访问只请求一次。
import {useEffect,useState} from 'react';

let cache=null,pending=null;
function load(){
 if(cache)return Promise.resolve(cache);
 pending??=fetch('/api/actualites',{headers:{Accept:'application/json'}})
  .then(r=>r.ok?r.json():Promise.reject(new Error(r.status)))
  .then(d=>(cache={status:'ready',breves:d.breves||[],audios:d.audios||[],updated:d.updated}))
  .catch(()=>({status:'error',breves:[],audios:[]}))
  .finally(()=>{pending=null;});
 return pending;
}
export function useActualites(){
 const [state,setState]=useState(cache||{status:'loading',breves:[],audios:[]});
 useEffect(()=>{let live=true;load().then(d=>{if(live)setState(d);});return()=>{live=false;};},[]);
 return state;
}
const PARIS={timeZone:'Europe/Paris'};
export function shortDate(ts){
 if(!ts)return '';
 const d=new Date(ts),day=x=>x.toLocaleDateString('en-CA',PARIS);
 if(day(d)===day(new Date()))return d.toLocaleTimeString('fr-FR',{...PARIS,hour:'2-digit',minute:'2-digit'});
 return d.toLocaleDateString('fr-FR',{...PARIS,day:'numeric',month:'short'});
}
// 收藏的文章（存在本机浏览器）。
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
