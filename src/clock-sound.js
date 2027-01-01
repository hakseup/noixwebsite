// 提示音和白噪音（雨声）都用 WebAudio 现场合成，不需要音频文件。
let ctx=null,rain=null;
const ac=()=>ctx||(ctx=new (window.AudioContext||window.webkitAudioContext)());
export function chime(up=true){
 try{const c=ac(),notes=up?[660,880,1175]:[880,660,523];
  notes.forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+i*.2;
   o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.18,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+1.1);
   o.connect(g).connect(c.destination);o.start(t);o.stop(t+1.2);});}catch{}
}
export function noise(on){
 try{
  if(!on){if(rain){rain.gain.gain.setTargetAtTime(0,ctx.currentTime,.3);const r=rain;setTimeout(()=>r.src.stop(),1200);rain=null;}return;}
  if(rain)return;
  const c=ac(),len=c.sampleRate*4,buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);
  let last=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=last*3.2;}
  const src=c.createBufferSource(),lp=c.createBiquadFilter(),gain=c.createGain();
  src.buffer=buf;src.loop=true;lp.type='lowpass';lp.frequency.value=1100;gain.gain.value=0;
  src.connect(lp).connect(gain).connect(c.destination);src.start();gain.gain.setTargetAtTime(.35,c.currentTime,.5);
  rain={src,gain};
 }catch{}
}
