// 单词学习记录、自定义词书、生词本和系统学习进度随账号同步。
// 本机存储仍是练习时直接读写的那一份；这里在后台把它和云端的一份合并。每条记录都带修改时间，同一条以后改的为准，
// 删除会留下记号，所以两台设备各练各的也不会互相覆盖。不登录时什么都不做。
import {useSyncExternalStore} from 'react';
import {legacyWords} from './mots-core.js';
import {SAVED,SAVED_AT,SAVED_GONE,SAVED_EVENT} from './saved.js';

const PATH='/api/study?bank=mots',SAVE_AFTER=6000,PULL_AFTER=30000;
export const motsKey=scope=>'noix-mots:'+(scope||'guest');
export const carnetKey=scope=>'noix-wordbook:'+(scope||'guest');
export const carnetGoneKey=scope=>'noix-wordbook-gone:'+(scope||'guest');
export const learningKey=scope=>'noix-learning:'+(scope||'guest');
export const MOTS_EVENT='noix-mots',CARNET_EVENT='noix-wordbook',LEARNING_EVENT='noix-learning';

const object=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{},list=x=>Array.isArray(x)?x.filter(i=>i&&typeof i==='object'):[];
const newest=(a,b)=>{const out={...object(a)};for(const [k,t] of Object.entries(object(b)))out[k]=Math.max(out[k]||0,t);return out;};
const time=r=>r?.u||r?.at||0,added=w=>Date.parse(w.added)||0,made=b=>parseInt(String(b.id).slice(2),36)||0; // 词书编号里带着新建时间
const byKey=o=>Object.fromEntries(Object.entries(o).sort(([a],[b])=>a<b?-1:a>b?1:0));

/* ---------- 合并 ---------- */
// 收藏的文章：收藏时间晚于取消时间的算收藏，按收藏时间新的在前。
function savedPart(a,b){
 const at=newest(a.savedAt,b.savedAt),gone=newest(a.savedGone,b.savedGone);
 return {saved:Object.keys(at).filter(id=>at[id]>(gone[id]||0)).sort((x,y)=>at[y]-at[x]||(x<y?-1:1)),savedAt:byKey(at),savedGone:byKey(gone)};
}
// 两边谁先谁后结果都一样，合并多少次也一样。
export function mergeState(a,b){
 a=object(a);b=object(b);
 const words={...object(a.words)};
 for(const [k,r] of Object.entries(object(b.words))){
  const old=words[k],d=old?time(r)-time(old):1;
  if(d>0||(d===0&&(r.s||0)>(old.s||0)))words[k]=r;
 }
 const gone=newest(a.gone,b.gone),books=new Map();
 for(const x of [...list(a.books),...list(b.books)]){const old=books.get(x.id);if(!old||(x.u||0)>(old.u||0))books.set(x.id,x);}
 const carnetGone=newest(a.carnetGone,b.carnetGone),carnet=new Map();
 for(const w of [...list(a.carnet),...list(b.carnet)]){const old=carnet.get(w.fr);if(!old||added(w)>added(old))carnet.set(w.fr,w);}
 const la=object(a.learning),lb=object(b.learning),done={...object(la.done)},at=newest(la.at,lb.at);
 for(const [k,v] of Object.entries(object(lb.done))){const d=(object(lb.at)[k]||0)-(object(la.at)[k]||0);if(!(k in done)||d>0||(d===0&&v))done[k]=v;}
 const late=(lb.levelAt||0)>(la.levelAt||0)||!la.level?lb:la;
 return {v:1,words:byKey(words),
  books:[...books.values()].filter(x=>!(gone[x.id]>=(x.u||0))).sort((x,y)=>made(y)-made(x)||(x.id<y.id?-1:1)),gone:byKey(gone),
  settings:(b.settingsAt||0)>(a.settingsAt||0)?b.settings:a.settings||b.settings||null,settingsAt:Math.max(a.settingsAt||0,b.settingsAt||0),
  carnet:[...carnet.values()].filter(w=>!(carnetGone[w.fr]>=added(w))).sort((x,y)=>added(y)-added(x)||(x.fr<y.fr?-1:1)),carnetGone:byKey(carnetGone),
  learning:{done:byKey(done),at:byKey(at),level:late.level||'',levelAt:Math.max(la.levelAt||0,lb.levelAt||0)},
  ...savedPart(a,b)};
}
const stable=x=>JSON.stringify(x,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?byKey(v):v);
const isEmpty=s=>!Object.keys(s.words).length&&!s.books.length&&!s.carnet.length&&!Object.values(s.learning.done).some(Boolean);

/* ---------- 同步 ---------- */
export class MotsSync{
 constructor({storage,fetcher=(...a)=>fetch(...a),notify=()=>{},delay=SAVE_AFTER}){
  Object.assign(this,{storage,fetcher,notify,delay,scope:null,version:0,remote:null,timer:null,busy:null,pulled:0,listeners:new Set(),status:'local'});
 }
 subscribe=f=>{this.listeners.add(f);return()=>this.listeners.delete(f);};
 getStatus=()=>this.status;
 set(status){if(this.status!==status){this.status=status;this.listeners.forEach(f=>f());}}
 parse(key){try{return JSON.parse(this.storage.getItem(key)||'null');}catch{return null;}}
 read(scope){
  const m=object(this.parse(motsKey(scope)));
  return mergeState({words:m.words||legacyWords(this.parse(learningKey(scope))),books:m.books,gone:m.gone,settings:m.settingsAt?m.settings:null,settingsAt:m.settingsAt,carnet:this.parse(carnetKey(scope)),carnetGone:this.parse(carnetGoneKey(scope)),learning:this.parse(learningKey(scope)),...this.readSaved()},{});
 }
 // 收藏的文章不分账号存（老版本就是这样）；没有收藏时间的旧收藏记为 1，任何一次取消都比它新。
 readSaved(){
  const list=this.parse(SAVED),at=object(this.parse(SAVED_AT));
  return {savedAt:{...Object.fromEntries((Array.isArray(list)?list:[]).map(id=>[id,1])),...at},savedGone:this.parse(SAVED_GONE)};
 }
 write(scope,s){
  const m=object(this.parse(motsKey(scope))),put=(key,value)=>this.storage.setItem(key,JSON.stringify(value));
  put(motsKey(scope),{...m,words:s.words,books:s.books,gone:s.gone,settings:s.settings||m.settings,settingsAt:s.settingsAt});
  put(carnetKey(scope),s.carnet);put(carnetGoneKey(scope),s.carnetGone);
  put(learningKey(scope),{...object(this.parse(learningKey(scope))),...s.learning});
  put(SAVED,s.saved);put(SAVED_AT,s.savedAt);put(SAVED_GONE,s.savedGone);
  this.notify();
 }
 async request(method,body){
  const r=await this.fetcher(PATH,{method,credentials:'same-origin',cache:'no-store',headers:{'x-study-account':this.scope,...(body?{'Content-Type':'application/json'}:{})},body:body&&JSON.stringify(body)});
  const data=await r.json().catch(()=>({}));
  if(!r.ok)throw Object.assign(Error(data.error||''),{status:r.status,data});
  return data;
 }
 // 换账号或退出时调用；userId 为空表示没登录。
 start(userId){
  if(userId===this.scope)return;
  clearTimeout(this.timer);this.timer=null;this.scope=userId||null;this.version=0;this.remote=null;this.pulled=0;
  if(!this.scope){this.set('local');return;}
  this.set('saving');
  return this.sync(true);
 }
 // 本机有改动：过几秒一起保存，连续练习时不会每个词都发请求。
 changed=()=>{if(this.scope&&!this.timer&&this.status!=='off')this.timer=setTimeout(()=>{this.timer=null;this.sync();},this.status==='error'?this.delay*10:this.delay);};
 // 回到页面时取一次别的设备的新记录。
 resume=()=>{if(this.scope)this.sync(Date.now()-this.pulled>PULL_AFTER);};
 async sync(pull=false){
  if(this.busy){await this.busy;if(!pull)return this.sync();return;}
  const run=this.run(pull,this.scope);this.busy=run;
  try{await run;}finally{this.busy=null;}
  if(this.scope&&!this.remote&&this.status!=='error'&&this.status!=='off')return this.sync(true); // 同步途中换了账号
 }
 async run(pull,scope){
  const same=()=>this.scope===scope;
  try{
   if(pull||!this.remote){
    this.set('saving');
    const r=await this.request('GET');if(!same())return;
    this.take(r);
   }
   for(let tries=0;tries<4;tries++){
    const mine=this.mix(scope);
    if(stable(mine)===stable(this.remote))break;
    this.set('saving');
    try{const saved=await this.request('PUT',{state:mine,expectedVersion:this.version});if(!same())return;this.remote=mine;this.version=saved.version;}
    catch(e){if(!same())return;if(e.status!==409||!e.data.current)throw e;this.take(e.data.current);}
   }
   this.set('saved');
  }catch(e){if(same())this.set([404,501].includes(e.status)?'off':'error');}
 }
 take(r){this.remote=mergeState(r.state,{});this.version=r.version||0;this.pulled=Date.now();}
 // 本机、云端合在一起，本机缺的写回本机。没登录时练的记录，在账号还是空的时候带进来。
 mix(scope){
  const local=this.read(scope);let next=mergeState(local,this.remote);
  if(isEmpty(next)){
   const guest=this.read('');
   if(!isEmpty(guest)){next=mergeState(next,guest);this.write(scope,next);for(const key of [motsKey(''),carnetKey(''),carnetGoneKey(''),learningKey('')])this.storage.removeItem(key);return next;}
  }
  if(stable(next)!==stable(local))this.write(scope,next);
  return next;
 }
}

let shared=null;
function instance(){
 if(shared||typeof window==='undefined')return shared;
 let quiet=false;
 shared=new MotsSync({storage:localStorage,notify:()=>{quiet=true;for(const e of [MOTS_EVENT,CARNET_EVENT,LEARNING_EVENT,SAVED_EVENT])window.dispatchEvent(new Event(e));quiet=false;}});
 const changed=()=>{if(!quiet)shared.changed();};
 for(const e of [MOTS_EVENT,CARNET_EVENT,LEARNING_EVENT,SAVED_EVENT])window.addEventListener(e,changed);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){if(shared.timer){clearTimeout(shared.timer);shared.timer=null;shared.sync();}}else shared.resume();});
 window.addEventListener('online',shared.resume);
 return shared;
}
export const startSync=userId=>instance()?.start(userId);
export const retrySync=()=>instance()?.sync(true);
// local 没登录，saving 正在同步，saved 已同步，error 连不上，off 数据库还没开通
export const useSyncStatus=()=>useSyncExternalStore(instance().subscribe,shared.getStatus);
