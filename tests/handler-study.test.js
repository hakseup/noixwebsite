// 合并站点后端：C1 学习记录接口（/api/study?bank=c1）。需先 npm run build 生成 cloud/*.json。
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {createServer} from 'node:http';
const request=globalThis.fetch;
process.env.SUPABASE_URL='https://sb.test';process.env.SUPABASE_PUBLISHABLE_KEY='pk';
const {default:handler}=await import('../api/handler.mjs');

function call({method='GET',route,query='',body,cookie='noix-access=tok'}){
 return new Promise(resolve=>{
  const headers={host:'site.test',cookie,origin:'https://site.test','content-type':'application/json'};
  const res={statusCode:200,headers:{},setHeader(k,v){this.headers[k]=v;},end(data){resolve({status:this.statusCode,headers:this.headers,data:data?JSON.parse(data):null});}};
  handler({method,url:'/api/handler?route='+route+query,headers,body:body?JSON.stringify(body):undefined},res);
 });
}
let motsReady=false,row=null,entitled=false;const calls=[];
const c1Catalogue=JSON.parse(readFileSync(new URL('../cloud/c1-pdf-downloads.json',import.meta.url)));
const c1Pdf=c1Catalogue.resources[0];
globalThis.fetch=async(url,opts={})=>{
 const u=new URL(url);calls.push(u.pathname);
 const json=(d,s=200)=>new Response(JSON.stringify(d),{status:s,headers:{'content-type':'application/json'}});
 if(u.pathname==='/auth/v1/user')return opts.headers.Authorization==='Bearer tok'?json({id:'u1',email:'a@b.c',email_confirmed_at:'2026-01-01'}):json({},401);
 if(u.pathname==='/rest/v1/rpc/noix_session')return json({entitled});
 if(u.pathname.startsWith('/storage/v1/object/sign/')){
  assert.equal(u.pathname,'/storage/v1/object/sign/noix-private/c1-pdfs/'+c1Pdf.asset);
  assert.equal(opts.headers.Authorization,'Bearer tok');
  assert.equal(JSON.parse(opts.body).expiresIn,120);
  return json({signedURL:'/object/sign/noix-private/c1-pdfs/'+c1Pdf.asset+'?token=short-lived'});
 }
 if(u.pathname==='/rest/v1/noix_bank_progress'){assert.match(u.search,/bank=eq\.(c1|mots)&/);return json(row&&u.search.includes('eq.c1')?[row]:[]);}
 if(u.pathname==='/rest/v1/rpc/noix_save_bank_progress'){const b=JSON.parse(opts.body);if(b.bank_id==='mots'&&!motsReady)return json({code:'P0001',message:'Unknown bank'},400);if(b.bank_id==='mots')return json({revision:1,updated_at:'2026-12-23T00:00:00Z'});if(b.expected_revision!==(row?.revision||0))return json({code:'40001',message:'Progress conflict'},400);row={revision:(row?.revision||0)+1,state:b.new_state,updated_at:'2026-11-27T00:00:00Z'};return json({revision:row.revision,updated_at:row.updated_at});}
 return json({message:'unexpected '+u.pathname},500);
};

test('C1 study records: empty read, save, conflict returns current copy',async()=>{
 let r=await call({route:'study',query:'&bank=c1'});
 assert.deepEqual(r.data,{state:null,version:0,updatedAt:null});
 r=await call({method:'PUT',route:'study',query:'&bank=c1',body:{state:{version:1,answers:{}},expectedVersion:0}});
 assert.equal(r.status,200);assert.equal(r.data.version,1);
 r=await call({method:'PUT',route:'study',query:'&bank=c1',body:{state:{version:1,answers:{x:1}},expectedVersion:0}});
 assert.equal(r.status,409);assert.equal(r.data.current.version,1);
});
test('word records have their own row, and say so until the database is upgraded',async()=>{
 const put=()=>call({method:'PUT',route:'study',query:'&bank=mots',body:{state:{v:1},expectedVersion:0}});
 assert.equal((await call({route:'study',query:'&bank=mots'})).data.version,0);
 assert.equal((await put()).status,501);
 motsReady=true;assert.equal((await put()).data.version,1);
});
test('study requires a login and rejects unknown banks; B2 progress table is untouched',async()=>{
 assert.equal((await call({route:'study',query:'&bank=c1',cookie:''})).status,401);
 assert.equal((await call({route:'study',query:'&bank=zz'})).status,404);
 assert.ok(!calls.some(p=>p.includes('noix_progress')||p.includes('noix_save_progress')));
});


test('C1 PDFs require entitlement and use a signed attachment URL',async()=>{
 const route='c1-pdfs/'+c1Pdf.asset;
 const signs=()=>calls.filter(path=>path.startsWith('/storage/v1/object/sign/')).length;
 const previous=signs();
 assert.equal((await call({route,cookie:''})).status,401);
 assert.equal((await call({route})).status,403);
 assert.equal(signs(),previous);
 entitled=true;
 try{
  assert.equal((await call({route:'c1-pdfs/unknown.pdf'})).status,404);
  const result=await call({route});
  assert.equal(result.status,302);
  assert.equal(result.headers['Cache-Control'],'private, no-store');
  const url=new URL(result.headers.Location);
  assert.equal(url.origin,'https://sb.test');
  assert.equal(url.searchParams.get('download'),c1Pdf.filename);
  assert.equal(url.searchParams.get('token'),'short-lived');
  assert.equal(signs(),previous+1);
 }finally{entitled=false;}
});

test('C1 practice only exposes the catalogue before redemption and streams authorized audio ranges',async()=>{
 const catalog=await call({route:'c1-catalog',cookie:''});
 assert.equal(catalog.status,200);
 assert.equal(catalog.data.exercises.length,252);
 assert.ok(catalog.data.exercises.every(exercise=>!exercise.audio&&!exercise.questions.length&&!exercise.paragraphs.length));
 const route='c1-bank/content.json';
 assert.equal((await call({route,cookie:''})).status,401);
 assert.equal((await call({route})).status,403);

 const server=createServer(handler);
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port+'/api/';
 entitled=true;
 try{
  const headers={Cookie:'noix-access=tok'};
  const content=await request(base+route,{headers});
  assert.equal(content.status,200);
  assert.equal(content.headers.get('cache-control'),'private, no-store');
  assert.equal((await content.json()).exercises.length,252);

  const audio=new URL('../cloud/c1-bank/audio/',import.meta.url);
  const filename=readdirSync(audio)[0],bytes=readFileSync(new URL(filename,audio));
  const audioUrl=base+'c1-bank/audio/'+filename;
  const partial=await request(audioUrl,{headers:{...headers,Range:'bytes=0-63'}});
  assert.equal(partial.status,206);
  assert.equal(partial.headers.get('content-range'),`bytes 0-63/${bytes.length}`);
  assert.deepEqual(Buffer.from(await partial.arrayBuffer()),bytes.subarray(0,64));
  const invalid=await request(audioUrl,{headers:{...headers,Range:'bytes='+bytes.length+'-'}});
  assert.equal(invalid.status,416);
 }finally{
  entitled=false;
  await new Promise(resolve=>server.close(resolve));
 }
});
