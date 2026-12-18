// 法国新闻板块的实时内容：从公开 RSS 拉取最新新闻标题（短讯）和 RFI《简易法语新闻》音频。
// 不需要 API key。结果由 Vercel CDN 缓存 30 分钟，源站暂时不可用时返回空列表，前端会提示并链接到原网站。

export const FEEDS={
 breves:[
  {source:'franceinfo',url:'https://www.francetvinfo.fr/titres.rss'},
  {source:'France 24',url:'https://www.france24.com/fr/france/rss'},
  {source:'RFI',url:'https://www.rfi.fr/fr/france/rss'},
 ],
 audios:[
  {source:'RFI · Journal en français facile',url:'https://apis.fle.rfi.fr/products/get_product/fle_getpodcast_by_nid_author_rfi?token_application=applepodcast_fle&program.entrepriseId=WBMZ39-FLE-FR-20220627'},
 ],
};

const ENTITIES={amp:'&',lt:'<',gt:'>',quot:'"',apos:'\'',nbsp:'\u00a0',rsquo:'’',lsquo:'‘',laquo:'«',raquo:'»',hellip:'…',eacute:'é',egrave:'è',agrave:'à',ccedil:'ç',ecirc:'ê',ocirc:'ô',ucirc:'û',icirc:'î'};
export function decode(text=''){
 return text.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1')
  .replace(/<[^>]+>/g,' ')
  .replace(/&#x([\da-f]+);/gi,(_,h)=>String.fromCodePoint(parseInt(h,16)))
  .replace(/&#(\d+);/g,(_,d)=>String.fromCodePoint(+d))
  .replace(/&([a-z]+);/gi,(m,n)=>ENTITIES[n.toLowerCase()]??m)
  .replace(/\s+/g,' ').trim();
}
const tag=(xml,name)=>{const m=xml.match(new RegExp('<'+name+'(?:\\s[^>]*)?>([\\s\\S]*?)</'+name+'>','i'));return m?m[1]:'';};
const attr=(xml,name,key)=>{const m=xml.match(new RegExp('<'+name+'\\s[^>]*?'+key+'="([^"]*)"','i'));return m?decode(m[1]):'';};
const safeUrl=u=>{try{const x=new URL(u);return x.protocol==='https:'||x.protocol==='http:'?x.href.replace(/^http:/,'https:'):'';}catch{return '';}};
function duration(v){
 if(!v)return 0;
 if(/^\d+$/.test(v))return Math.round(+v/60);
 const p=v.split(':').map(Number);if(p.some(Number.isNaN))return 0;
 const s=p.reduce((n,x)=>n*60+x,0);return Math.round(s/60);
}

export function parseFeed(xml,source){
 return (xml.match(/<item[\s>][\s\S]*?<\/item>/gi)||[]).map(item=>{
  const date=Date.parse(decode(tag(item,'pubDate'))||decode(tag(item,'dc:date')));
  const summary=decode(tag(item,'description'));
  return {
   title:decode(tag(item,'title')),
   link:safeUrl(decode(tag(item,'link'))||decode(tag(item,'guid'))),
   date:Number.isNaN(date)?null:date,
   summary:summary.length>220?summary.slice(0,217).replace(/\s+\S*$/,'')+'…':summary,
   audio:safeUrl(attr(item,'enclosure','url')),
   minutes:duration(decode(tag(item,'itunes:duration'))),
   source,
  };
 }).filter(x=>x.title&&x.link);
}

async function fetchFeed({url,source},fetcher,timeoutMs){
 const res=await fetcher(url,{headers:{'User-Agent':'Mozilla/5.0 (compatible; MaisonNoixReader/1.0)',Accept:'application/rss+xml, application/xml, text/xml, */*'},signal:AbortSignal.timeout(timeoutMs)});
 if(!res.ok)throw new Error(source+' '+res.status);
 return parseFeed(await res.text(),source);
}
// 依次尝试各个源，返回第一个有内容的源的结果。
async function first(list,fetcher,timeoutMs){
 for(const feed of list){try{const items=await fetchFeed(feed,fetcher,timeoutMs);if(items.length)return items;}catch{}}
 return [];
}

export async function actualites({fetcher=globalThis.fetch,timeoutMs=6000}={}){
 const [breves,audios]=await Promise.all([first(FEEDS.breves,fetcher,timeoutMs),first(FEEDS.audios,fetcher,timeoutMs)]);
 return {
  updated:Date.now(),
  breves:breves.slice(0,12).map(({audio,minutes,...b})=>b),
  audios:audios.filter(a=>a.audio).slice(0,6).map(({summary,...a})=>({...a,summary:summary.slice(0,140)})),
 };
}
