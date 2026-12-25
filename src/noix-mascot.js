// 胡桃法语的 IP「诺诺 · Noix」：一颗戴贝雷帽、穿薄荷绿球鞋的小核桃。
// 画风参考丹麦杂货店 Normal 门头的线稿小人：粗黑描边、简单五官、手写对话气泡、薄荷绿点缀。
// 纯函数输出 SVG 字符串，门户和两个题库共用；React 里用 <Mascot/>（见 mascot.jsx）。

const INK='#1d1d1f',SHELL='#d6a063',SHELL_DEEP='#8c5a2b',MINT='#5ccdbb',PINK='#f39bb2',PAPER='#fffdf8';
const S=`stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"`;

const BODY='M0,-124 C16,-122 26,-112 34,-104 C80,-94 106,-48 106,8 C106,78 60,122 0,122 C-60,122 -106,78 -106,8 C-106,-48 -80,-94 -34,-104 C-26,-112 -16,-122 0,-124 Z';
// 核桃壳的沟纹：沿着壳从上往下弯弯曲曲，偶尔分叉（真核桃的纹路就是纵向的）
const WRINKLES=[
 'M-62,-84 C-80,-52 -72,-26 -88,6 C-96,26 -84,48 -76,70','M-84,-6 c10,4 14,14 10,24',
 'M-36,-98 C-48,-78 -40,-62 -52,-44','M-96,34 C-90,58 -72,80 -52,98',
 'M62,-84 C80,-52 72,-26 88,6 C96,26 84,48 76,70','M84,-6 c-10,4 -14,14 -10,24',
 'M36,-98 C48,-78 40,-62 52,-44','M96,34 C90,58 72,80 52,98',
 'M-26,84 C-20,96 -24,108 -16,118','M24,86 C18,98 26,108 18,118','M-46,70 c6,10 4,18 10,26','M46,70 c-6,10 -4,18 -10,26',
];

// 五官
function face(mood){
 const eye=(x,look=[3,3])=>`<ellipse cx="${x}" cy="-14" rx="14" ry="17" fill="#fff" ${S} stroke-width="5"/><circle cx="${x+look[0]}" cy="${-14+look[1]}" r="6.5" fill="${INK}"/><circle cx="${x+look[0]+2.5}" cy="${-14+look[1]-3}" r="2" fill="#fff"/>`;
 const arcEyes=`<path d="M-44,-12 Q-31,-30 -18,-12 M18,-12 Q31,-30 44,-12" fill="none" ${S} stroke-width="5.5"/>`;
 const cheeks=`<ellipse cx="-56" cy="14" rx="13" ry="7.5" fill="${PINK}" opacity=".85"/><ellipse cx="56" cy="14" rx="13" ry="7.5" fill="${PINK}" opacity=".85"/>`;
 const brows=(l,r)=>`<path d="${l} ${r}" fill="none" ${S} stroke-width="4.5"/>`;
 switch(mood){
  case 'joy':return arcEyes+cheeks+`<path d="M-20,16 Q0,44 20,16 Z" fill="${INK}" ${S} stroke-width="4"/><path d="M-9,30 Q0,25 9,30 Q4,37 0,37 Q-4,37 -9,30Z" fill="${PINK}"/>`;
  case 'think':return eye(-30,[-4,-4])+eye(30,[-4,-4])+cheeks+brows('M-44,-42 Q-32,-48 -20,-44','M20,-40 Q32,-50 44,-46')+`<path d="M-8,26 q8,-6 16,0" fill="none" ${S} stroke-width="5"/>`;
  case 'sleep':return `<path d="M-44,-14 Q-31,-4 -18,-14 M18,-14 Q31,-4 44,-14" fill="none" ${S} stroke-width="5.5"/>`+cheeks+`<ellipse cx="0" cy="24" rx="7" ry="5" fill="${INK}"/>`;
  case 'wow':return eye(-30,[0,0])+eye(30,[0,0])+cheeks+brows('M-44,-44 Q-32,-52 -20,-44','M20,-44 Q32,-52 44,-44')+`<ellipse cx="0" cy="26" rx="10" ry="12" fill="${INK}"/>`;
  case 'wink':return eye(-30)+`<path d="M18,-12 Q31,-24 44,-12" fill="none" ${S} stroke-width="5.5"/>`+cheeks+`<path d="M-18,18 Q0,36 18,18" fill="none" ${S} stroke-width="5"/>`;
  default:return eye(-30)+eye(30)+cheeks+`<path d="M-18,18 Q0,36 18,18" fill="none" ${S} stroke-width="5"/>`;
 }
}

// 手脚：每个动作只改两只手臂和手里的东西
const hand=(x,y)=>`<circle cx="${x}" cy="${y}" r="11" fill="${SHELL}" ${S} stroke-width="5"/>`;
const arm=d=>`<path d="${d}" fill="none" ${S}/>`;
function pose(name){
 const down=[arm('M-102,34 Q-128,62 -118,90')+hand(-117,95),arm('M102,34 Q128,62 118,90')+hand(117,95)];
 switch(name){
  case 'wave':return {back:'',front:down[0]+arm('M102,30 Q140,8 140,-42')+hand(140,-50)+`<path d="M160,-78 q10,6 8,18 M170,-52 q10,2 12,12" fill="none" ${S} stroke-width="4"/>`};
  case 'cheer':return {back:'',front:arm('M-102,30 Q-140,8 -138,-42')+hand(-138,-50)+arm('M102,30 Q140,8 138,-42')+hand(138,-50)};
  case 'read':return {back:'',front:arm('M-102,34 Q-98,74 -60,78')+arm('M102,34 Q98,74 60,78')+
   `<g transform="rotate(-4)"><path d="M0,58 L-66,48 L-66,112 L0,122 Z" fill="${PAPER}" ${S} stroke-width="5"/><path d="M0,58 L66,48 L66,112 L0,122 Z" fill="${PAPER}" ${S} stroke-width="5"/><path d="M-52,66 L-14,72 M-52,82 L-14,88 M14,72 L52,66 M14,88 L52,82" ${S} stroke-width="3.5"/><path d="M-70,50 L-70,116 L0,126 L70,116 L70,50" fill="none" stroke="${MINT}" stroke-width="5" stroke-linejoin="round"/></g>`+hand(-62,80)+hand(62,80)};
  case 'think':return {back:'',front:down[0]+arm('M102,34 Q120,74 54,50')+hand(48,48)};
  case 'point':return {back:'',front:down[0]+arm('M102,30 Q140,26 166,8')+hand(170,6)};
  case 'pen':return {back:'',front:down[0]+arm('M102,34 Q136,40 140,0')+`<g transform="translate(142,-6) rotate(28)"><rect x="-7" y="-52" width="14" height="60" rx="3" fill="${MINT}" ${S} stroke-width="4.5"/><path d="M-7,8 L0,24 L7,8" fill="${PAPER}" ${S} stroke-width="4.5"/></g>`+hand(140,0)};
  default:return {back:'',front:down.join('')};
 }
}

// 贝雷帽（黑色，法式）和薄荷绿球鞋
// 薄荷绿小围巾，结打在一侧，两条尾巴垂下来
const SCARF=`<path d="M-62,46 C-30,64 30,64 64,44 L70,62 C34,84 -34,84 -68,62 Z" fill="${MINT}" ${S} stroke-width="5"/><path d="M-36,62 l6,14 M-6,68 l4,14 M26,64 l-2,14" stroke="#2f9e8f" stroke-width="3.5" stroke-linecap="round"/><path d="M44,62 C52,84 50,100 60,114 L76,104 C66,92 70,78 62,58 Z" fill="${MINT}" ${S} stroke-width="5"/><circle cx="56" cy="58" r="11" fill="${MINT}" ${S} stroke-width="5"/>`;
const BERET=`<g transform="rotate(-12) translate(4,-112)"><path d="M-66,6 C-70,-26 -20,-40 18,-36 C58,-32 76,-14 66,6 C40,16 -40,16 -66,6 Z" fill="${INK}" ${S}/><path d="M6,-38 q2,-12 10,-14" fill="none" ${S} stroke-width="5"/><path d="M-56,2 C-30,10 30,10 58,2" fill="none" stroke="#3a3a3e" stroke-width="3"/></g>`;
const FEET=`<path d="M-38,118 L-42,146 M38,118 L42,146" ${S}/><ellipse cx="-50" cy="152" rx="26" ry="13" fill="${MINT}" ${S} stroke-width="5"/><ellipse cx="50" cy="152" rx="26" ry="13" fill="${MINT}" ${S} stroke-width="5"/><path d="M-62,150 h16 M38,150 h16" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`;

// 对话气泡（Normal 风：黑底白字，外套薄荷绿描边），文字用 Journal 手写体
export function bubbleSVG(text,{x=0,y=0,w=null,tail='left',dark=true}={}){
 const width=w||Math.max(110,text.length*21+50),h=72,r=28;
 const tx=tail==='left'?x+26:x+width-26;
 const path=`M${x+r},${y} H${x+width-r} Q${x+width},${y} ${x+width},${y+r} V${y+h-r} Q${x+width},${y+h} ${x+width-r},${y+h} H${tx+14} L${tx+(tail==='left'?-10:10)},${y+h+20} L${tx-6},${y+h} H${x+r} Q${x},${y+h} ${x},${y+h-r} V${y+r} Q${x},${y} ${x+r},${y} Z`;
 return `<path d="${path}" fill="none" stroke="${MINT}" stroke-width="16" stroke-linejoin="round" transform="translate(5,6)"/><path d="${path}" fill="${dark?INK:PAPER}" ${S} stroke-width="4"/><text x="${x+width/2}" y="${y+47}" text-anchor="middle" font-family="Journal, 'WenKai UI', cursive" font-weight="700" font-size="34" fill="${dark?'#fff':INK}">${text}</text>`;
}

/** pose: stand | wave | cheer | read | think | point | pen；mood: smile | joy | think | sleep | wow | wink */
export function mascotSVG({pose:p='stand',mood='smile',say='',size=180,flip=false,extra=''}={}){
 const {front}=pose(p);
 const wrinkles=WRINKLES.map(d=>`<path d="${d}" fill="none" stroke="${SHELL_DEEP}" stroke-width="4.5" stroke-linecap="round"/>`).join('');
 const zz=mood==='sleep'?`<text x="96" y="-96" font-family="Journal,cursive" font-weight="700" font-size="34" fill="${INK}">z</text><text x="122" y="-124" font-family="Journal,cursive" font-weight="700" font-size="26" fill="${INK}">z</text>`:'';
 const thought=p==='think'?`<circle cx="104" cy="-98" r="7" fill="#fff" ${S} stroke-width="4"/><circle cx="122" cy="-122" r="10" fill="#fff" ${S} stroke-width="4"/>`:'';
 const speech=say?bubbleSVG(say,{x:70,y:-230,tail:'left'}):'';
 const vbW=say?Math.max(420,70+say.length*21+60+190):360;
 const g=`<g transform="${flip?'scale(-1,1)':''}">${FEET}<path d="${BODY}" fill="${SHELL}" ${S}/>${wrinkles}<path d="M-72,-44 C-80,-10 -74,26 -54,56" fill="none" stroke="#ecc58f" stroke-width="10" stroke-linecap="round" opacity=".75"/>${SCARF}${BERET}${face(mood)}${front}</g>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${say?'-180 -250 '+vbW+' 430':'-180 -190 360 360'}" width="${say?Math.round(size*vbW/360):size}" height="${say?Math.round(size*430/360):size}" role="img" aria-label="诺诺">${g}${zz}${thought}${speech}${extra}</svg>`;
}

// 只要脑袋的小图标（头像、收藏角标）
export function mascotHeadSVG(size=48){
 const wrinkles=WRINKLES.slice(0,8).map(d=>`<path d="${d}" fill="none" stroke="${SHELL_DEEP}" stroke-width="4.5" stroke-linecap="round"/>`).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-128 -176 256 256" width="${size}" height="${size}" aria-hidden="true"><path d="${BODY}" fill="${SHELL}" ${S}/>${wrinkles}${BERET}${face('smile')}</svg>`;
}
