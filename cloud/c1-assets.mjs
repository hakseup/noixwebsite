import {open} from 'node:fs/promises';
import {pipeline} from 'node:stream/promises';

export async function serveC1PracticeAsset(asset,req,res){
 const path=new URL('c1-bank/'+asset,import.meta.url);
 const file=await open(path,'r').catch(error=>{
  if(error.code==='ENOENT')throw Object.assign(Error('未找到练习文件。'),{status:404});
  throw error;
 });
 try{
  const {size}=await file.stat();
  const type=asset.endsWith('.json')?'application/json; charset=utf-8':asset.endsWith('.mp3')?'audio/mpeg':'audio/mp4';
  res.setHeader('Content-Type',type);
  res.setHeader('Accept-Ranges','bytes');
  let start=0,end=size-1;
  if(req.headers.range){
   const match=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
   if(match?.[1]){
    start=Number(match[1]);
    if(match[2])end=Math.min(Number(match[2]),end);
   }else if(match?.[2])start=Math.max(0,size-Number(match[2]));
   if(!match||(!match[1]&&!match[2])||!Number.isSafeInteger(start)||start>end){
    res.statusCode=416;
    res.setHeader('Content-Range','bytes */'+size);
    return res.end();
   }
   res.statusCode=206;
   res.setHeader('Content-Range',`bytes ${start}-${end}/${size}`);
  }
  const length=end-start+1;
  if(req.method==='HEAD'||length<4_000_000)res.setHeader('Content-Length',length);
  if(req.method==='HEAD')return res.end();
  await pipeline(file.createReadStream({start,end,autoClose:false}),res);
 }finally{
  await file.close();
 }
}
