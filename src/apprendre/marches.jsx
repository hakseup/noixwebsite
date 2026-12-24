// 版本 N「台阶」：四级由浅到深的台阶，正好是标题 Pas à pas（一步一步）。
import React from 'react';
import {Due,sections} from './shared.jsx';

export const Marches=({home})=><div className="ap-n">{sections(home).map(s=><div key={s.id}><div className="wrap">
 <a href={s.href}><h2>{s.zh}</h2><span className="hand" lang="fr">{s.say}</span></a><Due n={s.due}/>
</div></div>)}</div>;
