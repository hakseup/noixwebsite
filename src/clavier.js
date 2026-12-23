// 打字音效：全部在浏览器里现场合成，不用任何音频文件。
export const KEY_SOUNDS=[{id:'meca',zh:'机械键盘'},{id:'machine',zh:'打字机'},{id:'doux',zh:'轻柔'},{id:'off',zh:'关闭'}];
// 每打一个字母响一下，总长不到 0.08 秒。click 触底前的清脆声，body 按键落底的声音：[频率, 时长(秒), 音量]
const TONES={
 meca:{click:[4200,.014,.6],body:[230,.05,.5]},
 machine:{click:[2600,.022,.85],body:[130,.06,.55]},
 doux:{click:[1700,.014,.24],body:[170,.04,.34]},
};
let ctx=null,noise=null;
function audio(){
 const Context=globalThis.AudioContext||globalThis.webkitAudioContext;if(!Context)return null;
 if(!ctx){
  ctx=new Context();
  noise=ctx.createBuffer(1,ctx.sampleRate*.1,ctx.sampleRate);
  const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 }
 if(ctx.state==='suspended')ctx.resume();
 return ctx;
}
function envelope(at,length,peak){
 const g=ctx.createGain();g.gain.setValueAtTime(peak,at);g.gain.exponentialRampToValueAtTime(.0001,at+length);g.connect(ctx.destination);return g;
}
function burst(at,[freq,length,peak],volume){
 const src=ctx.createBufferSource(),f=ctx.createBiquadFilter();
 src.buffer=noise;f.type='bandpass';f.frequency.value=freq;f.Q.value=.9;
 src.connect(f).connect(envelope(at,length,peak*volume));src.start(at,Math.random()*.05,length+.01);
}
function tone(at,freq,length,peak,volume,type='sine',end=freq){
 const o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(freq,at);o.frequency.exponentialRampToValueAtTime(end,at+length);
 o.connect(envelope(at,length,peak*volume));o.start(at);o.stop(at+length+.01);
}
// 每次按键音高略有不同，连续打字时才自然。
export function keySound(style,volume=.8){
 const t=TONES[style];if(!t||!volume||!audio())return;
 const at=ctx.currentTime,v=.94+Math.random()*.12,[freq,length,peak]=t.body;
 burst(at,[t.click[0]*v,t.click[1],t.click[2]],volume);
 tone(at+.002,freq*v,length,peak,volume,'triangle',freq*v*.55);
}
const CHIMES={right:[[784,0,.14],[1175,.09,.24]],wrong:[[220,0,.16],[165,.13,.22]],done:[[523,0,.16],[659,.12,.16],[784,.24,.16],[1047,.36,.4]]};
export function chime(kind,volume=.8){
 if(!volume||!audio())return;
 for(const [freq,wait,length] of CHIMES[kind])tone(ctx.currentTime+wait,freq,length,.24,volume,kind==='wrong'?'triangle':'sine');
}
