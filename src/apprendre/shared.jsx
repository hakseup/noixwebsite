import React from 'react';
import {LEVELS,LEVEL_GUIDE} from '../learn-data.js';

export function LevelPicker({level,setLevel}){
 return <div className="ap-levels"><span>我的水平</span><div role="group" aria-label="我的水平">{LEVELS.map((l,n)=><button key={l} type="button" className="hand" title={LEVEL_GUIDE[n].join('：')} aria-pressed={l===level} onClick={()=>setLevel(l===level?'':l)}>{l}</button>)}</div></div>;
}
