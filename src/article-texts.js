// 文章的纯文本：朗读、录音生成（scripts/ecoute-tts.py）和页面用同一份。
export const MARK=/\[\[(.+?)\|(.+?)\]\]|\{\{\?(.+?)\}\}/g;
export const plain=text=>String(text||'').replace(MARK,(m,t)=>t||'');
export const isPara=b=>Array.isArray(b);
export const articleTexts=a=>[a.title,a.lead,...a.body.filter(isPara).map(([fr])=>plain(fr))].filter(Boolean);
