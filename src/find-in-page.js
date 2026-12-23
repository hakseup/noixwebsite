// 从搜索结果打开文章时（#/lire/<id>?mot=词|词&phrase=那一句的开头），滚动到那一句并标出这些词。
import {useEffect} from 'react';

const squash=s=>s.replace(/[\s\u00a0\u202f]+/g,' ').trim();
export function useFindInPage(selector,id){
 useEffect(()=>{
  const run=()=>{
   globalThis.CSS?.highlights?.delete('noix-find');
   const params=new URLSearchParams(location.hash.split('?')[1]||''),marks=(params.get('mot')||'').split('|').filter(Boolean),phrase=squash(params.get('phrase')||'');
   const root=document.querySelector(selector);
   if(!marks.length||!root)return;
   const blocks=[...document.querySelectorAll('.article-hero h1,.article-hero p'),...root.querySelectorAll('p,h2,li,span,button,b,figcaption')];
   const target=phrase&&blocks.filter(el=>squash(el.textContent).includes(phrase)).at(-1);
   const esc=marks.map(m=>m.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).sort((a,b)=>b.length-a.length).join('|');
   const re=/[\u3400-\u9fff]/.test(marks[0])?new RegExp(esc,'g'):new RegExp(`(?<![\\p{L}\\p{N}])(?:${esc})(?![\\p{L}\\p{N}])`,'giu');
   const ranges=[],walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
   for(let n=walker.nextNode();n;n=walker.nextNode())for(const m of n.data.matchAll(re)){const r=new Range();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);ranges.push(r);}
   if(globalThis.CSS?.highlights&&typeof Highlight!=='undefined'&&ranges.length)CSS.highlights.set('noix-find',new Highlight(...ranges));
   (target||ranges[0]?.startContainer.parentElement)?.scrollIntoView({block:'center',behavior:'instant'});
  };
  // 等页面自己的“回到顶部”和首屏图片布局完成后再定位。
  const timer=setTimeout(run,150);
  window.addEventListener('hashchange',run);
  return()=>{clearTimeout(timer);window.removeEventListener('hashchange',run);globalThis.CSS?.highlights?.delete('noix-find');};
 },[selector,id]);
}
