// 核桃钟的纯逻辑（不碰 DOM / localStorage，方便测试）。
// 一次专注 = 一颗核桃。任务的「今天收获几颗」从专注记录里按日期算，第二天自动清零。
export const DEFAULTS={focus:25,short:5,long:15,every:4,autoBreak:true,sound:true,noise:false};
export const MODES={focus:{zh:'专注',fr:'Focus'},short:{zh:'短休',fr:'Pause'},long:{zh:'长休',fr:'Grande pause'}};
export const SUGGESTIONS=[
 {title:'背 20 个单词',tag:'词汇',plan:1,href:'#/apprendre'},
 {title:'DELF B2 听力一组',tag:'听力',plan:2,href:'/b2/'},
 {title:'DALF C1 阅读一篇',tag:'阅读',plan:2,href:'/c1/'},
 {title:'写作练习 250 字',tag:'写作',plan:2},
 {title:'读一篇法国新闻',tag:'阅读',plan:1,href:'#/lire'},
 {title:'口语跟读 10 分钟',tag:'口语',plan:1},
];
const seed=()=>SUGGESTIONS.slice(0,3).map((s,i)=>({...s,id:'s'+i}));

export const dayKey=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
export const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

export function normalize(s={}){
 const timer={mode:'focus',status:'idle',cycle:0,taskId:null,endsAt:null,remaining:null,...(s.timer||{})};
 if(!MODES[timer.mode])timer.mode='focus';
 return {settings:{...DEFAULTS,...(s.settings||{})},tasks:Array.isArray(s.tasks)?s.tasks:seed(),log:Array.isArray(s.log)?s.log:[],timer};
}

export const duration=(st,mode=st.timer.mode)=>st.settings[mode]*60000;
export function remaining(st,now=Date.now()){
 const t=st.timer;
 if(t.status==='running')return Math.max(0,t.endsAt-now);
 if(t.status==='paused')return t.remaining;
 return duration(st);
}
export const progress=(st,now)=>1-remaining(st,now)/duration(st);
export const fmt=ms=>{const s=Math.ceil(ms/1000);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');};

export function start(st,taskId=st.timer.taskId,now=Date.now()){
 return {...st,timer:{...st.timer,taskId,status:'running',endsAt:now+duration(st),remaining:null,startedAt:now}};
}
export const pause=(st,now=Date.now())=>({...st,timer:{...st.timer,status:'paused',remaining:remaining(st,now),endsAt:null}});
export const resume=(st,now=Date.now())=>({...st,timer:{...st.timer,status:'running',endsAt:now+st.timer.remaining,remaining:null}});
export const stop=st=>({...st,timer:{...st.timer,status:'idle',endsAt:null,remaining:null}});
export const setMode=(st,mode)=>({...st,timer:{...st.timer,mode,status:'idle',endsAt:null,remaining:null}});

// 时间到：专注结束记一颗核桃，进入短休或长休（每 every 颗一次长休）；休息结束回到专注。
export function complete(st,now=Date.now()){
 const t=st.timer,at=t.endsAt||now;
 if(t.mode!=='focus')return {...st,timer:{...t,mode:'focus',status:'idle',endsAt:null,remaining:null}};
 const cycle=t.cycle+1,mode=cycle%st.settings.every===0?'long':'short',auto=st.settings.autoBreak;
 return {...st,log:[...st.log,{at,min:st.settings.focus,task:t.taskId}].slice(-3000),
  timer:{...t,cycle,mode,status:auto?'running':'idle',endsAt:auto?at+st.settings[mode]*60000:null,remaining:null}};
}

export const todayLog=(log,now=Date.now())=>{const k=dayKey(now);return log.filter(l=>dayKey(l.at)===k);};
export const taskToday=(log,id,now)=>todayLog(log,now).filter(l=>l.task===id).length;
export const isChecked=(task,now=Date.now())=>task.doneDay===dayKey(now);
export function week(log,now=Date.now(),days=7){
 const out=[];
 for(let i=days-1;i>=0;i--){const t=now-i*86400000,k=dayKey(t),l=log.filter(x=>dayKey(x.at)===k);
  out.push({key:k,label:i===0?'今天':'周'+'日一二三四五六'[new Date(t).getDay()],count:l.length,min:l.reduce((n,x)=>n+x.min,0)});}
 return out;
}
