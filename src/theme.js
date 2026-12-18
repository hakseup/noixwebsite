import {useEffect,useState} from 'react';

// 主题色：灵感来自巴黎地铁站里 RATP「On aime, on partage」文化海报。
// 每套主题只改 CSS 颜色变量（见 theme.css），版式和字体不变。
// swatch = [抬头, 标题, 背景, 卡片, 点缀, 快捷栏]，用于菜单色点和设置页预览。
export const THEMES=[
 {id:'peche',fr:'Pêche',zh:'蜜桃',desc:'默认主题，温柔的蜜桃和墨绿',swatch:['#f3c6a8','#2f7a4e','#dcede5','#fffdf8','#d9552c','#262a3d']},
 {id:'agrume',fr:'Agrume',zh:'橙与柠檬',desc:'活力的橙色和柠檬黄',swatch:['#ec7a35','#f4ec8f','#fbf3c9','#fffdf3','#a32e1d','#3a1d10']},
 {id:'ciel',fr:'Ciel',zh:'天蓝与群青',desc:'清爽的天蓝和群青',swatch:['#9ccaee','#2b3a9b','#eef2f7','#ffffff','#e8541e','#2b3a9b']},
 {id:'citron',fr:'Citron',zh:'柠檬与覆盆子',desc:'柔和的柠檬黄和覆盆子红',swatch:['#f3df7c','#c8346f','#f7f4ec','#fffdf8','#c8346f','#2a2440']},
 {id:'brique',fr:'Brique',zh:'砖红与奶油',desc:'复古的砖红和奶油色',swatch:['#c7342c','#f8eadb','#f6ede1','#fffaf3','#c7342c','#3a2421']},
 {id:'mosaique',fr:'Mosaïque',zh:'马赛克与孔雀绿',desc:'巴黎地铁站的橙色马赛克墙',swatch:['#1b8576','#fde8c4','#e5a452','#fffaf1','#1b8576','#2a221c']},
 {id:'nuit',fr:'Nuit',zh:'夜场炭灰与橘',desc:'深色，适合晚上阅读',swatch:['#2a2826','#f09a5b','#3a3734','#f6f1e8','#d0692f','#f09a5b']},
];
export const NIGHT_MODES=[
 {id:'off',label:'始终使用所选主题'},
 {id:'night',label:'晚上 19:00 – 早上 7:00 自动切到 Nuit'},
 {id:'system',label:'跟随手机 / 电脑的深色模式'},
];

const KEY='noix-theme';
const DEFAULT={theme:'peche',night:'off'};
const valid=p=>({theme:THEMES.some(t=>t.id===p?.theme)?p.theme:DEFAULT.theme,night:NIGHT_MODES.some(m=>m.id===p?.night)?p.night:DEFAULT.night});

export function readPref(){try{return valid(JSON.parse(localStorage.getItem(KEY)||'null'));}catch{return {...DEFAULT};}}

const isNightHour=(d=new Date())=>d.getHours()>=19||d.getHours()<7;
const systemDark=()=>typeof matchMedia==='function'&&matchMedia('(prefers-color-scheme: dark)').matches;
export function effectiveTheme(pref){
 if(pref.night==='night'&&isNightHour())return 'nuit';
 if(pref.night==='system'&&systemDark())return 'nuit';
 return pref.theme;
}

function apply(pref){
 const id=effectiveTheme(pref),root=document.documentElement;
 root.dataset.theme=id;
 const meta=document.querySelector('meta[name="theme-color"]');
 if(meta)meta.setAttribute('content',THEMES.find(t=>t.id===id).swatch[0]);
}

let pref=typeof window==='undefined'?{...DEFAULT}:readPref();
const listeners=new Set();
export function setPref(patch){
 pref=valid({...pref,...patch});
 try{localStorage.setItem(KEY,JSON.stringify(pref));}catch{/* 隐私模式下只在本次打开时生效 */}
 apply(pref);listeners.forEach(l=>l(pref));
}

if(typeof window!=='undefined'){
 apply(pref);
 // 夜间模式需要随时间和系统设置变化重新计算。
 setInterval(()=>apply(pref),60000);
 if(typeof matchMedia==='function')matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>apply(pref));
 // 另一个标签页改了主题，这里也跟着变。
 window.addEventListener('storage',e=>{if(e.key===KEY){pref=readPref();apply(pref);listeners.forEach(l=>l(pref));}});
}

export function useTheme(){
 const [state,setState]=useState(pref);
 useEffect(()=>{listeners.add(setState);return()=>listeners.delete(setState);},[]);
 return [state,setPref,effectiveTheme(state)];
}
