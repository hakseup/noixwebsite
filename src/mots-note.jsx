// 单词的音标和例句：练习界面和词书页共用。
import React,{useEffect,useState} from 'react';
import {Volume2} from 'lucide-react';
import {noteOf,phraseText} from './mots-core.js';
import {ipaOf} from './lexique.js';

// 站内词自带音标；自己加的词到词典里查，查不到就不显示。
export function useIpa(word,on=true){
 const own=word?noteOf(word).ipa:'',[found,setFound]=useState({fr:'',ipa:''});
 useEffect(()=>{
  if(!on||!word||own)return;
  let live=true;ipaOf(word.fr).then(ipa=>{if(live)setFound({fr:word.fr,ipa});},()=>{});
  return()=>{live=false;};
 },[word?.fr,own,on]);
 return own||(word&&found.fr===word.fr?found.ipa:'');
}
export function Ipa({word,on=true}){
 const ipa=useIpa(word,on);
 return on&&ipa?<span className="mots-ipa">[{ipa}]</span>:null;
}
// hide：还没作答，把这个词挖空；例句里找不到它原样出现时，整句先不显示。
export function Phrase({word,hide=false,zh=true,play}){
 const note=noteOf(word),parts=note.parts;
 if(!parts||(hide&&parts.length<3))return null;
 return <p className="mots-phrase"><span className="serif" lang="fr">{parts.map((t,i)=>i%2===0?t:hide?<i key={i} className="mots-blank" aria-label="空格"/>:<mark key={i}>{t}</mark>)}</span>
  {play&&<button type="button" className="learn-status" tabIndex={-1} aria-label="朗读例句" title="朗读例句（Ctrl + E）" onClick={()=>play(phraseText(parts))}><Volume2 size={15}/></button>}
  {zh&&note.zh&&<small className="muted">{note.zh}</small>}</p>;
}
export const phraseOf=word=>{const p=word&&noteOf(word).parts;return p?phraseText(p):'';};
// 加入生词本时把音标和例句一起带上。
export const withNote=word=>{const n=noteOf(word);return {...word,ipa:n.ipa?`[${n.ipa}]`:'',example:n.parts?phraseText(n.parts):'',exampleZh:n.zh};};
