// 用浏览器自带的法语语音朗读文本（不需要音频文件）。一次只读一段，读完自动接下一段。
import {useEffect,useState} from 'react';

let current=null;
const listeners=new Set();
const emit=()=>listeners.forEach(f=>f(current));
export const canSpeak=()=>typeof window!=='undefined'&&'speechSynthesis' in window;
function voice(){
 const voices=window.speechSynthesis.getVoices();
 return voices.find(v=>v.lang==='fr-FR'&&/Google|Amélie|Thomas|Audrey|Marie/i.test(v.name))||voices.find(v=>v.lang?.startsWith('fr'));
}
export function stopSpeaking(){if(!canSpeak())return;current=null;window.speechSynthesis.cancel();emit();}
// id 标记正在读的内容；onParagraph(i) 告诉页面读到第几段。
export function speak(id,texts,{rate=.92,onParagraph}={}){
 if(!canSpeak())return;
 window.speechSynthesis.cancel();
 current=id;emit();
 const list=texts.filter(Boolean);
 const next=i=>{
  if(current!==id)return;
  if(i>=list.length){current=null;onParagraph?.(-1);emit();return;}
  const u=new SpeechSynthesisUtterance(list[i]);
  u.lang='fr-FR';u.rate=rate;const v=voice();if(v)u.voice=v;
  u.onstart=()=>onParagraph?.(i);
  u.onend=()=>next(i+1);
  u.onerror=e=>{if(e.error!=='interrupted'&&e.error!=='canceled')next(i+1);};
  window.speechSynthesis.speak(u);
 };
 next(0);
}
export function useSpeaking(){
 const [id,setId]=useState(current);
 useEffect(()=>{listeners.add(setId);return()=>{listeners.delete(setId);};},[]);
 useEffect(()=>()=>{if(current)stopSpeaking();},[]);
 return id;
}
