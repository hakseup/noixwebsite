// 站内音频播放器：逐段高亮、点段落跳播、变速。音频文件在 public/ecouter/，由 scripts/ecoute-tts.py 生成。
import React,{useEffect,useRef,useState} from 'react';
import {Play,Pause,RotateCcw} from 'lucide-react';

const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const RATES=[.75,1,1.25];
export function AudioPlayer({audio,title,onParagraph,seekRef}){
 const el=useRef(null),[on,setOn]=useState(false),[t,setT]=useState(0),[rate,setRate]=useState(1),[error,setError]=useState(false);
 const play=()=>el.current.play().catch(()=>setError(true));
 useEffect(()=>{seekRef.current=i=>{el.current.currentTime=audio.starts[i]||0;play();};},[audio]);
 const update=()=>{const now=el.current.currentTime;setT(now);let i=-1;while(i+1<audio.starts.length&&audio.starts[i+1]<=now+.05)i++;onParagraph(i);};
 const setSpeed=r=>{setRate(r);el.current.playbackRate=r;};
 return <div className="ap"><audio ref={el} src={audio.src} preload="metadata" onPlay={()=>{setOn(true);setError(false);el.current.playbackRate=rate;}} onPause={()=>setOn(false)} onTimeUpdate={update} onEnded={()=>{setOn(false);onParagraph(-1);}} onError={()=>setError(true)}/>
  <button type="button" className="news-play on" aria-label={(on?'暂停 ':'播放 ')+title} onClick={()=>on?el.current.pause():play()}>{on?<Pause size={18} fill="currentColor"/>:<Play size={18} fill="currentColor"/>}</button>
  <input type="range" aria-label="播放进度" min="0" max={audio.seconds} step="0.1" value={Math.min(t,audio.seconds)} onChange={e=>{el.current.currentTime=+e.target.value;setT(+e.target.value);}}/>
  <span className="ap-t">{clock(t)} / {clock(audio.seconds)}</span>
  <button type="button" className="news-btn" aria-label="后退 5 秒" onClick={()=>{el.current.currentTime=Math.max(0,el.current.currentTime-5);}}><RotateCcw size={13}/> 5 秒</button>
  <span className="ap-r" role="group" aria-label="播放速度">{RATES.map(r=><button key={r} type="button" aria-pressed={rate===r} className={rate===r?'on':''} onClick={()=>setSpeed(r)}>{r}×</button>)}</span>
  {error&&<p className="news-status">音频暂时打不开，刷新页面再试一次。</p>}
 </div>;
}
