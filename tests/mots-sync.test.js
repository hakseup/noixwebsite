// 单词记录跨设备同步：两台设备、一个云端，模拟断网、同时修改、删除和换账号。
import test from 'node:test';
import assert from 'node:assert/strict';
import {MotsSync,carnetGoneKey,carnetKey,learningKey,mergeState,motsKey} from '../src/mots-sync.js';

function cloud(){
 const rows={},log=[];
 const c={rows,log,down:false,status:0,fetcher:async(url,{method,headers,body})=>{
  log.push(method);
  if(c.down)throw Error('offline');
  if(c.status)return {ok:false,status:c.status,json:async()=>({})};
  const id=headers['x-study-account'],cur=rows[id]||{state:null,version:0};
  if(method==='GET')return {ok:true,json:async()=>structuredClone(cur)};
  const b=JSON.parse(body);
  if(b.expectedVersion!==cur.version)return {ok:false,status:409,json:async()=>({current:structuredClone(cur)})};
  rows[id]={state:b.state,version:cur.version+1};return {ok:true,json:async()=>({version:cur.version+1})};
 }};
 return c;
}
function device(c){
 const data=new Map(),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
 const sync=new MotsSync({storage,fetcher:c.fetcher,delay:1e6});
 const get=k=>JSON.parse(storage.getItem(k)||'null'),put=(k,v)=>storage.setItem(k,JSON.stringify(v));
 return {sync,data,get,put,edit:(id,f)=>put(motsKey(id),f({words:{},books:[],...get(motsKey(id))})),stop:()=>clearTimeout(sync.timer)};
}
const word=(fr,u,s=1)=>({s,ok:s,ko:0,bad:0,at:u,due:u,u,w:{fr,zh:'词',pos:''}});
const book=(id,u,name=id)=>({id,name,u,items:[{fr:'mot',zh:'词',pos:''}]});

test('records and books made on one device show up on the other',async()=>{
 const c=cloud(),a=device(c),b=device(c);
 a.edit('u',s=>({...s,words:{maison:word('maison',10)},books:[book('m-a',10)]}));a.put(carnetKey('u'),[{fr:'pain',zh:'面包',added:'2026-01-01T00:00:00Z'}]);
 a.put(learningKey('u'),{done:{'grammaire/x':true},at:{'grammaire/x':5},level:'B1',levelAt:5});
 await a.sync.start('u');await b.sync.start('u');
 assert.equal(b.get(motsKey('u')).words.maison.ok,1);assert.equal(b.get(motsKey('u')).books[0].id,'m-a');
 assert.equal(b.get(carnetKey('u'))[0].fr,'pain');assert.equal(b.get(learningKey('u')).level,'B1');
 assert.equal(a.sync.getStatus(),'saved');assert.equal(b.sync.getStatus(),'saved');
});
test('both devices change things at once: nothing is lost, the later edit of the same item wins',async()=>{
 const c=cloud(),a=device(c),b=device(c);
 a.edit('u',s=>({...s,books:[book('m-a',10)]}));await a.sync.start('u');await b.sync.start('u');
 a.edit('u',s=>({...s,words:{un:word('un',20),deux:word('deux',20,1)},books:[book('m-a',30,'新名字')]}));
 b.edit('u',s=>({...s,words:{trois:word('trois',21),deux:word('deux',25,3)},books:[book('m-a',25,'旧名字'),book('m-b',25)]}));
 await a.sync.sync();await b.sync.sync();await a.sync.sync(true);
 const x=a.get(motsKey('u')),y=b.get(motsKey('u'));
 assert.deepEqual(x,y);assert.deepEqual(Object.keys(x.words),['deux','trois','un']);assert.equal(x.words.deux.s,3);
 assert.equal(x.books.length,2);assert.equal(x.books.find(k=>k.id==='m-a').name,'新名字');
});
test('deleted books and carnet words stay deleted, unless added again later',async()=>{
 const c=cloud(),a=device(c),b=device(c),w=t=>({fr:'pain',zh:'面包',added:new Date(t).toISOString()});
 a.edit('u',s=>({...s,books:[book('m-a',10)]}));a.put(carnetKey('u'),[w(1000)]);
 await a.sync.start('u');await b.sync.start('u');
 a.edit('u',s=>({...s,books:[],gone:{'m-a':20}}));a.put(carnetKey('u'),[]);a.put(carnetGoneKey('u'),{pain:2000});
 await a.sync.sync();await b.sync.sync(true);
 assert.deepEqual(b.get(motsKey('u')).books,[]);assert.deepEqual(b.get(carnetKey('u')),[]);
 b.put(carnetKey('u'),[w(3000)]);await b.sync.sync();await a.sync.sync(true);
 assert.equal(a.get(carnetKey('u')).length,1);
});
test('offline practice is kept and uploaded later; no needless uploads',async()=>{
 const c=cloud(),a=device(c);
 c.down=true;a.edit('u',s=>({...s,words:{un:word('un',10)}}));await a.sync.start('u');
 assert.equal(a.sync.getStatus(),'error');assert.equal(a.get(motsKey('u')).words.un.s,1);
 c.down=false;await a.sync.sync();assert.equal(a.sync.getStatus(),'saved');assert.equal(c.rows.u.state.words.un.s,1);
 const n=c.log.length;await a.sync.sync();assert.equal(c.log.length,n);
 c.status=501;a.edit('u',s=>({...s,words:{...s.words,deux:word('deux',11)}}));await a.sync.sync();
 assert.equal(a.sync.getStatus(),'off');assert.ok(a.get(motsKey('u')).words.deux);
});
test('guest records join a new account once, never one that already has records',async()=>{
 const c=cloud(),a=device(c);
 a.edit('',s=>({...s,words:{un:word('un',10)}}));await a.sync.start('u');
 assert.ok(c.rows.u.state.words.un);assert.equal(a.get(motsKey('')),null);
 a.edit('',s=>({...s,words:{autre:word('autre',10)}}));await a.sync.start(null);await a.sync.start('u');
 assert.ok(!c.rows.u.state.words.autre);assert.ok(a.get(motsKey('')).words.autre);
});
test('switching accounts while a request is running keeps them apart',async()=>{
 const c=cloud(),a=device(c);
 a.edit('u',s=>({...s,words:{un:word('un',10)}}));a.edit('v',s=>({...s,words:{deux:word('deux',10)}}));
 const first=a.sync.start('u'),second=a.sync.start('v');await Promise.all([first,second]);
 while(a.sync.busy)await a.sync.busy;
 assert.deepEqual(Object.keys(c.rows.v.state.words),['deux']);assert.ok(!c.rows.u?.state.words.deux);assert.equal(a.sync.getStatus(),'saved');
});
test('settings and practice session: settings follow the latest change, the open session stays local',async()=>{
 const c=cloud(),a=device(c),b=device(c);
 a.edit('u',s=>({...s,settings:{mode:'dictee'},settingsAt:5,session:{book:'a1'}}));await a.sync.start('u');await b.sync.start('u');
 assert.equal(b.get(motsKey('u')).settings.mode,'dictee');assert.equal(b.get(motsKey('u')).session,undefined);assert.equal(a.get(motsKey('u')).session.book,'a1');
});
test('merging is the same in either order and damaged data does not break it',()=>{
 const a={words:{x:word('x',5)},books:[book('m-1',3)],gone:{'m-2':9}},b={words:{x:word('x',5,2)},books:[book('m-2',4)]};
 assert.deepEqual(mergeState(a,b),mergeState(b,a));
 assert.deepEqual(mergeState(null,{words:[],books:'x',carnet:{}}).books,[]);
});

test('收藏的文章随账号合并：后收藏的在前，取消比收藏晚就算取消', ()=>{
 const a={savedAt:{x:10,y:20},savedGone:{}},b={savedAt:{z:30,x:10},savedGone:{y:25}};
 const m=mergeState(a,b);
 assert.deepEqual(m.saved,['z','x']);
 assert.deepEqual(mergeState(b,a).saved,m.saved);
 assert.deepEqual(mergeState(m,{savedAt:{y:40}}).saved,['y','z','x']);
 assert.deepEqual(mergeState({},{}).saved,[]);
});
