// React 外壳：把 noix-mascot.js 生成的 SVG 放进页面。
import React from 'react';
import {mascotSVG,mascotHeadSVG} from './noix-mascot.js';
export const Mascot=({className='',...p})=><span className={'mascot '+className} aria-hidden="true" dangerouslySetInnerHTML={{__html:mascotSVG(p)}}/>;
export const MascotHead=({size=40,className=''})=><span className={'mascot-head '+className} aria-hidden="true" dangerouslySetInnerHTML={{__html:mascotHeadSVG(size)}}/>;
