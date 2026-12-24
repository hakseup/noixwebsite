// 版本 O「踏脚石」：四块大小不一的圆石头，单词是第一块，也是最大的一块。
import React from 'react';
import {Due,sections} from './shared.jsx';

export const Galets=({home})=><div className="wrap ap-o">{sections(home).map(s=><div key={s.id}>
 <a href={s.href}><h2>{s.zh}</h2><span className="hand" lang="fr">{s.say}</span></a><Due n={s.due}/>
</div>)}</div>;
