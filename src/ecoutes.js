// 听一听：文稿在 ecoutes-texts.js，音频时长和分段时间由 scripts/ecoute-tts.py 写入 ecoutes-audio.json。
import {ECOUTES_TEXTS} from './ecoutes-texts.js';
import AUDIO from './ecoutes-audio.json' with {type:'json'};
export const ECOUTES_LIST=ECOUTES_TEXTS.filter(e=>AUDIO[e.id]).map(e=>{
 const {seconds,starts,key}=AUDIO[e.id];
 return {...e,kind:'ecoute',minutes:Math.max(1,Math.round(seconds/60)),audio:{src:`/ecouter/${e.id}.mp3?v=${key}`,seconds,starts}};
});
