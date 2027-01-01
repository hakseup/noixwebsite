// 核桃钟的全站状态：存在本机 noix-clock:<账号|guest>。计时在 App 里跑，离开核桃钟页面也会按时结束。
import {useEffect,useState} from 'react';
import {normalize,complete,remaining} from './clock-core.js';
import {chime,noise} from './clock-sound.js';

let uid=null,state=normalize(),timer=null;
const subs=new Set(),key=()=>'noix-clock:'+(uid||'guest');
const emit=()=>subs.forEach(f=>f());
const read=()=>{try{return normalize(JSON.parse(localStorage.getItem(key())||'{}'));}catch{return normalize();}};

export const getClock=()=>state;
export function setClock(fn){state=typeof fn==='function'?fn(state):fn;try{localStorage.setItem(key(),JSON.stringify(state));}catch{}tick(false);emit();}

function tick(notify=true){
 const t=state.timer;
 if(t.status==='running'&&remaining(state)<=0){
  const wasFocus=t.mode==='focus';
  state=complete(state);try{localStorage.setItem(key(),JSON.stringify(state));}catch{}
  if(notify&&state.settings.sound)chime(wasFocus);
  window.dispatchEvent(new CustomEvent('noix-clock-done',{detail:{focus:wasFocus}}));
 }
 noise(state.settings.noise&&state.timer.status==='running'&&state.timer.mode==='focus');
 clearInterval(timer);timer=state.timer.status==='running'?setInterval(()=>{tick();emit();},500):null;
}

export function bindClock(id){
 uid=id||null;state=read();tick(false);emit();
}
if(typeof window!=='undefined')window.addEventListener('storage',e=>{if(e.key===key()){state=read();tick(false);emit();}});

export function useClock(){
 const [,force]=useState(0);
 useEffect(()=>{const f=()=>force(x=>x+1);subs.add(f);return()=>subs.delete(f);},[]);
 return state;
}
