// 题库 → 网站生词本：在题库里高亮并写了释义的词，自动加进网站的「生词本」（noix-wordbook:账号）。
// 网站生词本由 src/mots-sync.js 随账号云端同步，也能在「背单词」里练。
// 在网站生词本里删掉的词会留下删除记号，这里不会再把它加回去。
const parse=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||'null')??fallback;}catch{return fallback;}};

export function mirrorToCarnet(userId,words,from){
 if(typeof localStorage==='undefined'||!words?.length)return 0;
 const scope=userId||'guest',key='noix-wordbook:'+scope;
 const list=parse(key,[]),gone=parse('noix-wordbook-gone:'+scope,{});
 if(!Array.isArray(list))return 0;
 const byFr=new Map(words.map(w=>[w.fr,w])),now=Date.now();let edited=false;
 // 在题库里改了释义：同步改掉网站生词本里由这个题库加进去的那一条
 const updated=list.map(e=>{const w=byFr.get(e.fr);if(e.from===from&&w?.zh&&w.zh!==e.zh){edited=true;return {...e,zh:w.zh};}return e;});
 const have=new Set(list.map(w=>w.fr));
 const fresh=words.filter(w=>w.fr&&!have.has(w.fr)&&!gone[w.fr]).map((w,i)=>({fr:w.fr,zh:w.zh||'',ipa:'',pos:'',example:'',exampleZh:'',from,source:w.sources?.[0]?.title||'',added:new Date(now-i).toISOString()}));
 if(!fresh.length&&!edited)return 0;
 try{localStorage.setItem(key,JSON.stringify([...fresh,...updated]));window.dispatchEvent(new Event('noix-wordbook'));}catch{return 0;}
 return fresh.length;
}
