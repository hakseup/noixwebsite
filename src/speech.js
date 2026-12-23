// 门户的朗读状态：同一时间只读一项内容，页面用 useSpeaking 知道正在读哪一项。发音见 apps/shared/voice.js。
import {useEffect,useState} from 'react';
import {canPlay,playVoice,stopVoice} from '../apps/shared/voice.js';

let current=null;
const listeners=new Set();
const set=id=>{current=id;listeners.forEach(f=>f(id));};
export const canSpeak=canPlay;
export function stopSpeaking(){stopVoice();set(null);}
// id 标记正在读的内容；onParagraph(i) 告诉页面读到第几段。
export function speak(id,texts,{onParagraph}={}){
 set(id);
 playVoice(texts,{onItem:onParagraph,onDone:()=>{onParagraph?.(-1);set(null);}});
}
export const sayWord=text=>speak('mot',[text]);
export function useSpeaking(){
 const [id,setId]=useState(current);
 useEffect(()=>{listeners.add(setId);return()=>{listeners.delete(setId);};},[]);
 useEffect(()=>()=>{if(current)stopSpeaking();},[]);
 return id;
}
