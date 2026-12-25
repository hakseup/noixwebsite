// 题库词书去噪：词书是从真题里自动提取的，混进了冠词代词等虚词、太基础的词，
// 还有词形还原出错的假词（dans → dan、les → lea、plus → plaire / pleuvoir 等）。
// 这里把它们去掉，并按在真题里出现的次数排序，常考词先背。
const BASIC=`a à au aux avec ce ces cet cette c'est ceci cela ça dans de des du d' en et elle elles est être avoir il ils je j' tu nous vous on
la le les l' leur leurs lui me moi mon ma mes ne n' ni non oui ou où par pas plus pour qu' que qui quoi se sa son ses si sur ta te toi ton tes
un une y mais donc car comme très bien aussi alors tout tous toute toutes faire aller dire voir venir pouvoir vouloir devoir savoir falloir
prendre mettre donner parler aimer petit grand bon bonne beaucoup peu trop encore déjà toujours jamais rien quelque ici là voilà avant après
même autre autres celui celle ceux celles dont quand comment pourquoi combien chez sous entre vers sans depuis pendant aujourd'hui an année
jour fois homme femme enfant chose temps monsieur madame merci notre nos votre vos sont ont était cet-te puis lorsque quel quelle quels quelles`;
// 词形还原出错的假词（在 B2 词书里成批出现）
const ARTIFACTS='dan lea plaire pleuvoir mai luire deville vostre vôtre nôtre faillir n.-é. neuchâtel vader sète hui san celer jeuner maigre mairesse parce deux trois bonjour fait dit laplace contrer salarier foi soit doit explique';
const STOP=new Set([...BASIC.split(/\s+/),...ARTIFACTS.split(/\s+/)].filter(Boolean));

export function isNoiseWord(fr,book=new Set()){
 const w=String(fr||'').trim().toLocaleLowerCase('fr');
 if(w.length<=2||STOP.has(w)||/-t-|[.\d]/.test(w)||w.includes(' ')||/^[a-zàâçéèêëîïôûù]{1,2}'/.test(w))return true; // qu'il、n'est 这类缩合
 if(/ez$/.test(w)&&!['assez','chez'].includes(w))return true;            // 题目指令里的命令式：écrivez、cochez
 if(/[sx]$/.test(w)&&book.has(w.slice(0,-1)))return true;              // achats → achat
 if(/ée?s?$/.test(w)&&book.has(w.replace(/ée?s?$/,'er')))return true;  // acheté → acheter
 return false;
}
// words: 词书原文；sources: 每个词出现在哪些练习里（用于排序）
export function cleanBook(words,sources={}){
 const book=new Set(words.map(w=>String(w).toLocaleLowerCase('fr')));
 const count=w=>(sources[w]||[]).length;
 return words.filter(w=>!isNoiseWord(w,book)).map((w,i)=>[w,i]).sort((a,b)=>count(b[0])-count(a[0])||a[1]-b[1]).map(([w])=>w);
}
