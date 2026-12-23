// 全站统一的法语发音：先播放 public/voix/ 里预先生成的录音（scripts/ecoute-tts.py），
// 没有录音的文本（例如用户自己加的词）才用设备自带的法语语音。门户、B2、C1 共用。
const VERSION='1'; // 换声音时加一，所有录音会换新地址并重新生成
const PLAIN=text=>String(text||'').replace(/[«»"“”]/g,' ').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
// cyrb53：短小、同步、足够区分几万条文本；不用于安全用途。
function hash(s){
 let a=0xdeadbeef,b=0x41c6ce57;
 for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677);}
 a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);
 b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);
 return (b>>>0).toString(16).padStart(8,'0')+(a>>>0).toString(16).padStart(8,'0');
}
export const clipText=PLAIN;
export function clipPath(text){const h=hash(VERSION+'|'+PLAIN(text).normalize('NFC'));return `/voix/${h.slice(0,2)}/${h.slice(2)}.mp3`;}

const hasSynth=()=>typeof window!=='undefined'&&'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
export const canPlay=()=>typeof Audio!=='undefined'||hasSynth();
// macOS / iOS 自带的卡通音色读法语很难听清，排除；优先高品质音色。
const NOVELTY=/eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley/i;
const GOOD=[/natural|neural|premium|enhanced|améliorée|siri/i,/google/i,/audrey|aurélie|amélie|thomas|marie|denise|hortense/i];
export function pickVoice(voices){
 const fr=voices.filter(v=>/^fr/i.test(v.lang||''));
 const score=v=>(NOVELTY.test(v.name)?-20:0)+(/^fr[-_]FR/i.test(v.lang)?5:0)+(i=>i<0?0:(3-i)*2)(GOOD.findIndex(r=>r.test(v.name)));
 return fr.sort((a,b)=>score(b)-score(a))[0]||null;
}

let player=null,turn=0;
export function stopVoice(){
 turn++;
 if(player){player.onended=player.onerror=null;player.pause();}
 if(hasSynth())window.speechSynthesis.cancel();
}
// 依次播放一组文本。onItem(i) 开始读第 i 条；onDone(ok) 全部读完，ok 为 false 表示有内容没能发声。rate 是语速，1 为原速。
export function playVoice(texts,{onItem,onDone,rate=1}={}){
 stopVoice();
 const mine=turn,list=[].concat(texts);let ok=true;
 const next=i=>{
  if(turn!==mine)return;
  if(i>=list.length){onDone?.(ok);return;}
  const text=PLAIN(list[i]);if(!text){next(i+1);return;}
  onItem?.(i);
  let failed=false;
  const fallback=()=>{
   if(failed||turn!==mine)return;failed=true;
   if(!hasSynth()){ok=false;next(i+1);return;}
   const voices=window.speechSynthesis.getVoices(),voice=pickVoice(voices);
   if(voices.length&&!voice){ok=false;next(i+1);return;}
   const u=new SpeechSynthesisUtterance(text);u.lang='fr-FR';u.rate=.9*rate;if(voice)u.voice=voice;
   u.onend=()=>next(i+1);u.onerror=()=>{if(turn===mine){ok=false;next(i+1);}};
   window.speechSynthesis.speak(u);
  };
  if(typeof Audio==='undefined'){fallback();return;}
  player||=new Audio();
  player.onended=()=>next(i+1);player.onerror=fallback;
  player.defaultPlaybackRate=player.playbackRate=rate; // 换音频时浏览器会恢复成 defaultPlaybackRate
  player.src=clipPath(text);
  // 浏览器拦截自动播放（NotAllowedError）时朗读同样会被拦，直接结束。
  player.play()?.catch(e=>{if(e?.name==='NotAllowedError'){if(turn===mine){turn++;onDone?.(false);}}else if(e?.name!=='AbortError')fallback();});
 };
 next(0);
}
