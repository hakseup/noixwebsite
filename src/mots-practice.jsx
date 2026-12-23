// 背单词的练习界面：智能、听写、听音选义、看词选义、默写、随身听，以及练习设置。
import React,{useCallback,useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,Bookmark,BookmarkCheck,Check,Eye,Pause,Play,Settings2,SkipBack,SkipForward,Volume2,X} from 'lucide-react';
import {playVoice,stopVoice} from '../apps/shared/voice.js';
import {KEY_SOUNDS,chime,keySound} from './clavier.js';
import {Ipa,Phrase,phraseOf,withNote} from './mots-note.jsx';
import {MODES,SITE_BOOKS,advance,check,choices,diff,groupsOf,isWriting,shuffle,startQueue,target,wordKey} from './mots-core.js';

const bookPage=book=>'#/apprendre/vocabulaire/'+book.id;
const modeOf=id=>MODES.find(m=>m.id===id)||MODES[0];

export const ModePills=({value,onChange})=><div className="mots-pills" role="group" aria-label="练习模式">{MODES.map(m=><button key={m.id} type="button" title={m.desc} aria-pressed={value===m.id} onClick={()=>onChange(m.id)}>{m.zh}</button>)}</div>;

/* ---------- 设置 ---------- */
const Row=({zh,note,children})=><div className="mots-set"><div><b>{zh}</b>{note&&<small className="muted">{note}</small>}</div>{children}</div>;
export function SettingsDialog({mots,close}){
 const {settings:s,set}=mots,[tab,setTab]=useState('answer'),box=useRef(null);
 useEffect(()=>{
  const before=document.activeElement;box.current?.focus();
  const key=e=>{
   if(e.key==='Escape')close();
   if(e.key!=='Tab')return;
   const all=[...box.current.querySelectorAll('button,input,select')],first=all[0],last=all.at(-1);
   if(e.shiftKey&&(document.activeElement===first||document.activeElement===box.current)){e.preventDefault();last.focus();}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  };
  document.addEventListener('keydown',key);
  return()=>{document.removeEventListener('keydown',key);before?.focus?.();};
 },[close]);
 const toggle=(id,zh,note)=><Row zh={zh} note={note}><label className="menu-toggle"><span className="sr-only">{zh}</span><input type="checkbox" checked={s[id]} onChange={e=>set({[id]:e.target.checked})}/><i aria-hidden="true"/></label></Row>;
 const select=(id,zh,options,note)=><Row zh={zh} note={note}><select aria-label={zh} value={s[id]} onChange={e=>set({[id]:Number(e.target.value)})}>{options.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></Row>;
 return <div className="modal-shade" onMouseDown={e=>{if(e.target===e.currentTarget)close();}}>
  <div className="card modal mots-dialog" role="dialog" aria-modal="true" aria-label="练习设置" tabIndex={-1} ref={box}>
   <button type="button" className="modal-close" aria-label="关闭" onClick={close}><X size={20}/></button>
   <h2>练习设置</h2>
   <div className="mots-pills" role="group" aria-label="设置分类">{[['answer','答题'],['sound','声音'],['view','显示'],['keys','快捷键']].map(([id,zh])=><button key={id} type="button" aria-pressed={tab===id} onClick={()=>setTab(id)}>{zh}</button>)}</div>
   <div className="mots-sets">
    {tab==='answer'&&<>
     {toggle('loop','错词循环','答错的词会再次出现，连续答对两次才算通过')}
     {toggle('retype','错了显示答案，写对才到下一个')}
     {select('rate','播放速度',[[.6,'0.6 倍'],[.8,'0.8 倍'],[1,'1.0 倍'],[1.2,'1.2 倍'],[1.5,'1.5 倍']])}
     {select('times','播放遍数',[1,2,3,5].map(n=>[n,n+' 遍']))}
     {toggle('flow','连续听写','读完后等一会儿，自动提交并换下一个词')}
     {select('gap','播放间隔',[2,3,5,8,10,15].map(n=>[n,n+' 秒']),'用于连续听写和随身听')}
     {toggle('random','乱序播放')}
     {toggle('autoSubmit','拼写正确自动提交')}
     {toggle('skip','跳过已掌握的词')}
     {select('size','每组词数',[10,20,30,50].map(n=>[n,n+' 词']))}
     {toggle('accents','重音符号要写对','关掉后，é 写成 e 也算对')}
     {toggle('article','名词要带冠词','关掉后，只写 maison 也算对；写错冠词仍然算错')}
    </>}
    {tab==='sound'&&<>
     <Row zh="输入按键音效"><select aria-label="输入按键音效" value={s.keys} onChange={e=>{set({keys:e.target.value});[0,110,230].forEach(t=>setTimeout(()=>keySound(e.target.value,s.volume),t));}}>{KEY_SOUNDS.map(k=><option key={k.id} value={k.id}>{k.zh}</option>)}</select></Row>
     {toggle('fx','正确 / 错误提示音')}
     {toggle('done','练习完成音效')}
     <Row zh="音效音量"><input type="range" aria-label="音效音量" min="0" max="1" step=".1" value={s.volume} onChange={e=>{const volume=Number(e.target.value);set({volume});keySound(s.keys==='off'?'meca':s.keys,volume);}}/></Row>
     {toggle('readAfter','默写正确后自动读一遍')}
     {toggle('phraseRead','读完单词接着读例句','用于答完以后和随身听')}
    </>}
    {tab==='view'&&<>
     {toggle('ipa','显示音标','听写和默写时，写完才显示')}
     {toggle('phrase','显示例句','听写和默写时，例句里的这个词先挖空')}
     {toggle('show','显示正确单词','看着单词跟打，适合第一次学；这样练不计入掌握')}
     {toggle('meaning','听写时显示中文释义')}
    </>}
    {tab==='keys'&&<ul className="mots-keys">{[['提交 / 下一个','Enter'],['再读一遍','Tab'],['重听上一个词','↑'],['显示答案','↓'],['标为已掌握','Ctrl + →'],['显示 / 隐藏例句','Ctrl + I'],['显示 / 隐藏音标','Ctrl + Y'],['朗读例句','Ctrl + E'],['选择释义','1 – 4'],['不知道','5'],['随身听：上一个 / 下一个','↑ / ↓'],['随身听：暂停 / 继续','空格']].map(([zh,k])=><li key={zh}><span>{zh}</span><kbd>{k}</kbd></li>)}</ul>}
   </div>
  </div>
 </div>;
}

/* ---------- 发音 ---------- */
// say(单词,{遍数,接着读的例句,读完后做什么})；换词或离开页面时自动停下。
function useVoice(rate){
 const timer=useRef(0);
 const stop=useCallback(()=>{clearTimeout(timer.current);stopVoice();},[]);
 const say=useCallback((fr,{times=1,after,then}={})=>{
  stop();
  const end=()=>{if(after)timer.current=setTimeout(()=>playVoice([after],{rate,onDone:()=>then?.()}),350);else then?.();};
  const once=left=>playVoice([fr],{rate,onDone:()=>{if(left>1)timer.current=setTimeout(()=>once(left-1),500);else end();}});
  once(times);
 },[rate,stop]);
 useEffect(()=>stop,[stop]);
 return {say,stop};
}

/* ---------- 一次练习 ---------- */
export function Practice({Hero,mots,notebook,book,unit}){
 const {settings:s}=mots,[dialog,setDialog]=useState(false);
 const all=unit?groupsOf(book.items,s.size)[unit-1]||[]:book.items;
 const pick=(list,skip=s.skip)=>{const l=skip?list.filter(w=>!mots.isMastered(w.fr)):list;return s.random?shuffle(l):l;};
 // 单词表在开始时定下来：练习中错词本、复习列表会变，不能影响正在练的这一组。
 const [run,setRun]=useState(()=>({n:0,words:pick(all),before:[]}));
 const saved=mots.session,[ask,setAsk]=useState(()=>saved&&saved.book===book.id&&saved.unit===unit&&saved.mode!=='balade'&&s.mode!=='balade'&&saved.done.length>0&&run.words.some(w=>!saved.done.some(d=>d.k===wordKey(w.fr)))?saved.done:null);
 const restart=words=>{setAsk(null);setRun(r=>({n:r.n+1,words,before:[]}));};
 const resume=()=>{const at=k=>all.find(w=>wordKey(w.fr)===k);setRun(r=>({n:r.n+1,words:r.words.filter(w=>!ask.some(d=>d.k===wordKey(w.fr))),before:ask.flatMap(d=>at(d.k)?[{word:at(d.k),missed:d.missed,typed:d.typed}]:[])}));setAsk(null);};
 const mode=modeOf(s.mode),name=unit?`第 ${unit} 组`:'整本';
 const Stage=mode.id==='balade'?Listen:Session;
 return <>
  <Hero kicker={<><a href="#/apprendre/vocabulaire">Vocabulaire</a> › <a href={bookPage(book)}>{book.fr}</a></>} title={mode.title} subtitle={`${book.zh} · ${name}`}
   aside={<div className="mots-hero"><ModePills value={mode.id} onChange={id=>mots.set({mode:id})}/><div className="mots-hero-row"><button type="button" className="btn" onClick={()=>setDialog(true)}><Settings2 size={16}/> 练习设置</button><a className="btn" href={bookPage(book)}><ArrowLeft size={15}/> 退出练习</a></div></div>}/>
  <main className="grid-bg"><div className="wrap"><section className="card mots-stage">
   {ask?<div className="mots-end"><h2>接着上次练？</h2><p className="muted">这一组上次练了 {ask.length} 个词，还没练完。</p><div className="row-actions"><button type="button" className="btn primary" autoFocus onClick={resume}>接着练</button><button type="button" className="btn" onClick={()=>restart(run.words)}>重新开始</button></div></div>
   :!run.words.length?<div className="mots-end"><h2>{all.length?'这一组都掌握了':'这里还没有单词'}</h2><div className="row-actions">{all.length>0&&<button type="button" className="btn primary" onClick={()=>restart(pick(all,false))}>全部再练一遍</button>}<a className="btn" href={bookPage(book)}>回到词书</a></div></div>
   :<Stage key={run.n} mots={mots} notebook={notebook} book={book} unit={unit} words={run.words} before={run.before} paused={dialog} restart={restart} again={()=>restart(pick(all))}
     nextUnit={unit&&unit*s.size<book.items.length?bookPage(book)+'/pratiquer/'+(unit+1):null}/>}
  </section></div></main>
  {dialog&&<SettingsDialog mots={mots} close={()=>setDialog(false)}/>}
 </>;
}

const ACCENTS=['é','è','ê','ë','à','â','ç','î','ï','ô','ù','û','œ','’'];
const WHY={accent:'只差重音符号',article:'冠词不对',spelling:'拼写不对',shown:'记一下这个词',choice:'选错了',empty:'没有作答'};
const allMeanings=SITE_BOOKS.filter(b=>b.kind==='theme').flatMap(b=>b.items);

function Session({mots,notebook,book,unit,words,before,paused,restart,again,nextUnit}){
 const {settings:s}=mots,{say,stop}=useVoice(s.rate);
 const [queue,setQueue]=useState(()=>startQueue(words,mots.words,s.mode)),[done,setDone]=useState(before),[turn,setTurn]=useState(0);
 const [phase,setPhase]=useState('ask'),[typed,setTyped]=useState(''),[result,setResult]=useState(null),[prev,setPrev]=useState(null);
 const input=useRef(null),caret=useRef(null),wait=useRef(0),started=useRef(s.mode),live=useRef({});
 const head=queue[0],word=head&&words[head.i],step=head?.steps[head.n],writing=isWriting(step);
 const options=useMemo(()=>word&&!writing?choices(word,book.items.length>=8?book.items:allMeanings):[],[turn,step]);
 // 用按钮插入重音字母后，光标留在插入的位置。
 useLayoutEffect(()=>{if(caret.current===null)return;input.current?.setSelectionRange(caret.current,caret.current);caret.current=null;},[typed]);
 // 练到一半换模式：练完的不动，剩下的词换新模式继续。
 useEffect(()=>{
  if(started.current===s.mode)return;started.current=s.mode;
  const left=new Set(queue.map(q=>q.i));
  setQueue(startQueue(words,mots.words,s.mode).filter(q=>left.has(q.i)));ready();
 },[s.mode]);
 function ready(){clearTimeout(wait.current);setPhase('ask');setTyped('');setResult(null);setTurn(t=>t+1);}

 const listen=()=>{
  if(!word)return;
  say(word.fr,{times:step==='dictee'||step==='ecoute'?s.times:1,then:()=>{if(s.flow&&step==='dictee'&&live.current.phase==='ask'){clearTimeout(wait.current);wait.current=setTimeout(()=>live.current.flow(),s.gap*1000);}}});
 };
 useEffect(()=>{
  if(!word){stop();return;}
  if(paused){clearTimeout(wait.current);stop();return;}
  if(phase==='ask'&&step!=='memoire')listen();
  if(writing)input.current?.focus({preventScroll:true});
 },[turn,paused,word?.fr]);
 useEffect(()=>()=>clearTimeout(wait.current),[]);

 const finish=(list,entry)=>{
  const next=[...list,entry];setDone(next);
  mots.saveSession({book:book.id,unit,mode:s.mode,done:next.map(d=>({k:wordKey(d.word.fr),missed:d.missed,typed:d.typed}))});
 };
 const next=ok=>{
  const r=advance(queue,ok,s.loop);
  if(r.finished){
   if(!r.finished.missed&&!s.show)mots.record(word,true);
   finish(done,{word,missed:r.finished.missed,typed:head.typed||result?.typed||''});
  }
  // 第一次写错的样子跟着这个词走，最后列在错词里。
  setQueue(r.queue.map(q=>q.i===head.i&&!ok?{...q,typed:q.typed||result?.typed||''}:q));
  setPrev(word);ready();
  if(!r.queue.length){stop();mots.saveSession(null);if(s.done)chime('done',s.volume);}
 };
 const resolve=(ok,why,answer='')=>{
  clearTimeout(wait.current);
  setResult({ok,why,typed:answer});setPhase(ok?'right':'wrong');setTyped(ok?answer:'');
  if(!ok&&!head.missed)mots.record(word,false,answer);
  if(s.fx)chime(ok?'right':'wrong',s.volume);
  const read=ok?step==='memoire'&&s.readAfter:true,phrase=s.phraseRead?phraseOf(word):'';
  const go=ok||s.flow&&step==='dictee',leave=ms=>{clearTimeout(wait.current);wait.current=setTimeout(()=>live.current.next(ok),ms);};
  // 要读例句时等例句读完再换词。
  if(phrase)say(read?word.fr:phrase,{after:read?phrase:'',then:()=>{if(go)leave(500);}});
  else{if(read)say(word.fr);if(go)leave(ok?read?1300:700:2500);}
 };
 const submit=(value=typed)=>{
  if(phase==='right'){next(true);return;}
  if(phase==='wrong'){
   if(!s.retype||!writing||s.flow||check(value,word.fr,s).ok)next(false);
   else{if(s.fx)chime('wrong',s.volume);setTyped('');}
   return;
  }
  if(!value.trim()){listen();return;}
  const r=check(value,word.fr,s);resolve(r.ok,r.why,value.trim());
 };
 const choose=zh=>{if(phase!=='ask')return;document.activeElement?.blur?.();resolve(zh===word.zh,zh?'choice':'shown',zh||'');};
 const reveal=()=>{if(phase==='ask')resolve(false,'shown');};
 const playPhrase=()=>{const p=phraseOf(word);if(!p||(step==='memoire'&&phase==='ask'))return;if(phase==='right')clearTimeout(wait.current);say(p,{then:()=>{if(live.current.phase==='right')wait.current=setTimeout(()=>live.current.next(true),500);}});};
 const know=()=>{
  if(!word)return;
  if(!mots.isMastered(word.fr))mots.toggle(word);
  const rest=queue.slice(1);finish(done,{word,missed:head.missed,typed:head.typed||''});setQueue(rest);setPrev(word);ready();
  if(!rest.length){stop();mots.saveSession(null);if(s.done)chime('done',s.volume);}
 };
 live.current={phase,next,flow:()=>{const r=check(typed,word.fr,s);resolve(r.ok,r.why,typed.trim());},key:e=>{
  if(paused||!word||e.isComposing||e.keyCode===229)return;
  const field=e.target===input.current,free=field||e.target===document.body;
  if(!free)return;
  const act={Enter:()=>submit(),ArrowUp:()=>prev&&say(prev.fr),ArrowDown:reveal}[e.key];
  const more=e.ctrlKey&&!e.metaKey&&!e.altKey&&{i:()=>mots.set({phrase:!s.phrase}),y:()=>mots.set({ipa:!s.ipa}),e:playPhrase}[e.key.toLowerCase()];
  if(more){e.preventDefault();if(!e.repeat)more();}
  else if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();listen();}
  else if(e.key==='ArrowRight'&&e.ctrlKey){e.preventDefault();know();}
  else if(act&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();if(!e.repeat)act();}
  else if(!writing&&phase==='ask'&&/^[1-5]$/.test(e.key)&&!e.ctrlKey&&!e.metaKey){const n=Number(e.key);if(n===5)choose('');else if(options[n-1])choose(options[n-1]);}
 }};
 useEffect(()=>{const f=e=>live.current.key(e);window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f);},[]);

 const change=(value,composing)=>{
  if(phase==='right')return;
  if(value.length>typed.length)keySound(s.keys,s.volume);
  setTyped(value);
  if(!composing&&check(value,word.fr,s).ok&&(phase==='wrong'&&s.retype||phase==='ask'&&s.autoSubmit))submit(value);
 };
 const accent=c=>{
  const el=input.current,at=el.selectionStart??typed.length,end=el.selectionEnd??at;
  caret.current=at+1;el.focus();change(typed.slice(0,at)+c+typed.slice(end),false);
 };

 if(!word)return <Summary done={done} mots={mots} book={book} restart={restart} again={again} nextUnit={nextUnit} say={say}/>;
 const total=done.length+queue.length,answered=phase!=='ask',seeWord=answered||step==='choix'||(writing&&s.show),seeZh=answered||step==='memoire'||(step==='dictee'&&s.meaning);
 const wrongWriting=phase==='wrong'&&writing;
 // 听音选义在作答前不能露出单词；例句的中文等答完再给，默写时本来就看着中文。
 const phrase=s.phrase&&phraseOf(word)&&<div className="mots-phrase-slot">{(answered||step!=='ecoute')&&<Phrase word={word} hide={!answered&&writing&&!s.show} zh={answered||step==='memoire'||step==='dictee'&&s.meaning} play={answered||step!=='memoire'?playPhrase:null}/>}</div>;
 return <div className={'mots-run '+phase}>
  <div className="mots-top">
   <div className="mots-prev">{prev&&<><button type="button" className="learn-status" aria-label={'重听上一个词 '+prev.fr} onClick={()=>say(prev.fr)}><Volume2 size={15}/></button><span><b className="serif" lang="fr">{prev.fr}</b><small className="muted"><Ipa word={prev} on={s.ipa}/> {prev.pos} {prev.zh}</small></span></>}</div>
   {s.mode==='smart'&&<span className="pill">{modeOf(step).zh}</span>}
  </div>
  <h2 className="mots-ask" role="status">{phase==='right'?'正确':phase==='wrong'?WHY[result.why]:writing&&typed?'按 Enter 提交':modeOf(step).ask}</h2>
  <p className="mots-word serif" lang="fr">{!seeWord||(phase==='right'&&writing&&typed===word.fr)?'':wrongWriting&&result.typed?diff(result.typed,word.fr).map(([c,ok],i)=>ok?c:<mark key={i}>{c}</mark>):answered||step==='choix'?word.fr:target(word.fr)}</p>
  {s.ipa&&<p className="mots-sound">{answered||step==='choix'||writing&&s.show?<Ipa word={word}/>:null}</p>}
  {writing?<>
   <input ref={input} className="mots-input serif" lang="fr" aria-label={phase==='wrong'&&s.retype?'照着正确答案再写一遍':'写出这个单词'} value={typed} readOnly={phase==='right'} onChange={e=>change(e.target.value,e.nativeEvent.isComposing)}
    placeholder={phase==='wrong'?s.retype&&!s.flow?'照着再写一遍':'按 Enter 继续':''} autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} enterKeyHint="go"/>
   {wrongWriting&&result.typed&&<p className="mots-typed muted small">你写的是 <s lang="fr">{result.typed}</s></p>}
   <p className="mots-zh">{seeZh?<><small className="muted">{word.pos}</small> {word.zh||'没有释义'}</>:''}</p>
   {phrase}
   <div className="mots-accents" role="group" aria-label="特殊字母">{ACCENTS.map(c=><button key={c} type="button" tabIndex={-1} onMouseDown={e=>e.preventDefault()} onClick={()=>accent(c)}>{c}</button>)}</div>
  </>:<>{phrase}<div className="mots-options">{options.map((zh,i)=><button key={zh} type="button" disabled={answered} className={answered&&zh===word.zh?'good':answered&&zh===result.typed?'bad':''} onClick={()=>choose(zh)}><span>{zh}</span><kbd>{i+1}</kbd></button>)}<button type="button" className="unknown" disabled={answered} onClick={()=>choose('')}><span>不知道</span><kbd>5</kbd></button></div></>}
  <div className="mots-actions">
   <button type="button" className="icon" onClick={listen} aria-label="再读一遍" title="再读一遍（Tab）"><Volume2 size={24}/></button>
   {!answered&&<button type="button" className="icon" onClick={reveal} aria-label="显示答案" title="显示答案（↓）"><Eye size={24}/></button>}
   <button type="button" className="btn" onClick={know} title="Ctrl + →"><Check size={15}/> 已掌握</button>
   <button type="button" className="btn" disabled={notebook.has(word.fr)} onClick={()=>notebook.add(withNote(word))}>{notebook.has(word.fr)?<BookmarkCheck size={15}/>:<Bookmark size={15}/>} {notebook.has(word.fr)?'已在生词本':'生词本'}</button>
   {(answered||writing)&&<button type="button" className="btn primary" onClick={()=>phase==='wrong'?next(false):submit()}>{phase==='ask'?'提交':phase==='wrong'&&s.retype&&writing?'跳过':'下一个'} <ArrowRight size={14}/></button>}
  </div>
  <div className="mots-progress"><progress max={total} value={done.length} aria-label="本组进度"/><span>{done.length}/{total}</span></div>
 </div>;
}

/* ---------- 练完 ---------- */
function Summary({done,mots,book,restart,again,nextUnit,say}){
 const wrong=done.filter(d=>d.missed),rate=done.length?Math.round((done.length-wrong.length)/done.length*100):0;
 return <div className="mots-end">
  <p className="hand kicker green">Bravo ! · <span>练完了</span></p>
  <h2>{done.length} 个词，一次答对 {done.length-wrong.length} 个，正确率 {rate}%</h2>
  <div className="row-actions">
   {wrong.length>0&&<button type="button" className="btn primary" onClick={()=>restart(wrong.map(d=>d.word))}>只练 {wrong.length} 个错词</button>}
   {nextUnit&&<a className={'btn'+(wrong.length?'':' primary')} href={nextUnit}>下一组 <ArrowRight size={14}/></a>}
   <button type="button" className="btn" onClick={again}>这一组再练一遍</button><a className="btn" href={bookPage(book)}>回到词书</a>
  </div>
  {wrong.length>0&&<ul className="mots-wrong">{wrong.map(({word:w,typed})=><li key={w.fr}><button type="button" className="learn-status" aria-label={'朗读 '+w.fr} onClick={()=>say(w.fr)}><Volume2 size={16}/></button><span><b className="serif" lang="fr">{w.fr}</b>{typed&&<s className="mots-err">{typed}</s>}<small className="muted"><Ipa word={w} on={mots.settings.ipa}/> {w.pos} {w.zh}</small></span></li>)}</ul>}
  {!mots.saved&&<p className="small" role="alert">这个浏览器没有允许保存数据，本次的学习记录关掉页面后会丢失。</p>}
 </div>;
}

/* ---------- 随身听 ---------- */
function Listen({mots,notebook,words,paused}){
 const {settings:s}=mots,{say,stop}=useVoice(s.rate),[at,setAt]=useState(0),[shown,setShown]=useState(false),[playing,setPlaying]=useState(true),timer=useRef(0),live=useRef(null);
 const word=words[at],go=d=>{setAt(i=>(i+d+words.length)%words.length);setPlaying(true);};
 useEffect(()=>{
  setShown(false);if(!playing||paused)return;
  say(word.fr,{times:s.times,after:s.phraseRead?phraseOf(word):'',then:()=>{setShown(true);timer.current=setTimeout(()=>setAt(i=>(i+1)%words.length),s.gap*1000);}});
  return()=>{clearTimeout(timer.current);stop();};
 },[at,playing,paused,s.times,s.gap,s.rate,s.phraseRead]);
 live.current=e=>{
  if(paused)return;
  const more=e.ctrlKey&&!e.metaKey&&!e.altKey&&{i:()=>mots.set({phrase:!s.phrase}),y:()=>mots.set({ipa:!s.ipa})}[e.key.toLowerCase()];
  if(more){e.preventDefault();if(!e.repeat)more();return;}
  if(e.target.closest?.('input,select,button,a'))return;
  const act={ArrowUp:()=>go(-1),ArrowDown:()=>go(1),' ':()=>setPlaying(p=>!p)}[e.key];
  if(act){e.preventDefault();act();}
 };
 useEffect(()=>{const f=e=>live.current(e);window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f);},[]);
 const saved=notebook.has(word.fr),see=shown||!playing||s.show;
 return <div className="mots-run">
  <h2 className="mots-ask">{playing?'正在播放':'已暂停'}</h2>
  <p className="mots-word serif" lang="fr">{see?word.fr:'· · ·'}</p>
  {s.ipa&&<p className="mots-sound">{see&&<Ipa word={word}/>}</p>}
  <p className="mots-zh">{see||s.meaning?<><small className="muted">{word.pos}</small> {word.zh}</>:''}</p>
  {s.phrase&&<div className="mots-phrase-slot">{see&&<Phrase word={word}/>}</div>}
  <div className="mots-actions">
   <button type="button" className="icon" aria-label="上一个" onClick={()=>go(-1)}><SkipBack size={24}/></button>
   <button type="button" className="icon big" aria-label={playing?'暂停':'继续播放'} onClick={()=>setPlaying(p=>!p)}>{playing?<Pause size={28}/>:<Play size={28}/>}</button>
   <button type="button" className="icon" aria-label="下一个" onClick={()=>go(1)}><SkipForward size={24}/></button>
   <button type="button" className="icon" disabled={saved} aria-label={saved?'已在生词本':'加入生词本'} onClick={()=>notebook.add(withNote(word))}>{saved?<BookmarkCheck size={24}/>:<Bookmark size={24}/>}</button>
  </div>
  <div className="mots-progress"><progress max={words.length} value={at+1} aria-label="播放进度"/><span>{at+1}/{words.length}</span></div>
 </div>;
}
