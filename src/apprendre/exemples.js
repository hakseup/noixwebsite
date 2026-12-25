// 「系统学习」首页上的动词变位表和发音例子。文字也用来生成录音（scripts/voix-textes.mjs）。
const verb=(id,fr,zh,text)=>({id,fr,zh,forms:text.split('|').map(f=>{const at=Math.max(f.lastIndexOf(' '),f.lastIndexOf('’'));return [f.slice(0,at+1),f.slice(at+1)];})});
// id 对应 learn-data.js 里动词变位的课；每行是 [人称, 变位]。
export const VERBS=[
 verb('etre','être','是','je suis|tu es|il est|nous sommes|vous êtes|ils sont'),
 verb('etre','avoir','有','j’ai|tu as|il a|nous avons|vous avez|ils ont'),
 verb('aller','aller','去','je vais|tu vas|il va|nous allons|vous allez|ils vont'),
 verb('parler','parler','说','je parle|tu parles|il parle|nous parlons|vous parlez|ils parlent'),
 verb('finir','finir','完成','je finis|tu finis|il finit|nous finissons|vous finissez|ils finissent'),
 verb('prendre','prendre','拿；乘坐','je prends|tu prends|il prend|nous prenons|vous prenez|ils prennent'),
];
export const formText=form=>form.join('');
// id 对应发音课，例句用 learn-data.js 里的，{} 里是这一课要听的地方。
export const SOUNDS={
 'u-ou':'T{u} as t{ou}t l{u} ?',
 nasales:'{un} b{on} v{in} bl{an}c',
 liaison:'Le{s a}mis arrivent.',
 intonation:'Tu viens ce {soir ?}',
};
