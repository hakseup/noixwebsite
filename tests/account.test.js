// 注册、登录、重发验证邮件和密码规则。需先 npm run build 生成 cloud/*.json。
import test from 'node:test';
import assert from 'node:assert/strict';
process.env.SUPABASE_URL='https://sb.test';process.env.SUPABASE_PUBLISHABLE_KEY='pk';
const {default:handler}=await import('../api/handler.mjs');
let reply,calls=[];
globalThis.fetch=async(url,opts={})=>{const u=new URL(url);calls.push({path:u.pathname,redirect:u.searchParams.get('redirect_to'),body:JSON.parse(opts.body)});return new Response(JSON.stringify(reply.data),{status:reply.status||200});};
function post(route,body,answer={data:{}}){
 reply=answer;calls=[];
 return new Promise(resolve=>{
  const res={statusCode:200,setHeader(){},end(data){resolve({status:this.statusCode,data:JSON.parse(data)});}};
  handler({method:'POST',url:'/api/handler?route='+route,headers:{host:'site.test',origin:'https://site.test','content-type':'application/json'},body},res);
 });
}
const email='a@b.fr',password='MotDePasse1';

test('register keeps the password exactly as typed and normalises only the email',async()=>{
 const r=await post('register',{email:' A@B.fr ',password});
 assert.equal(r.status,200);
 assert.deepEqual(calls,[{path:'/auth/v1/signup',redirect:'https://site.test/',body:{email,password}}]);
});
test('new passwords follow the limits Supabase enforces',async()=>{
 for(const [value,text] of [['court',/至少需要 10/],[' '+password,/空格/],['a'.repeat(73),/太长/],['密'.repeat(25),/太长/]]){
  const r=await post('register',{email,password:value});
  assert.equal(r.status,400);assert.match(r.data.error,text);assert.equal(calls.length,0);
 }
 assert.equal((await post('register',{email,password:'a'.repeat(72)})).status,200);
});
test('login lets Supabase judge the password and explains case sensitivity',async()=>{
 const r=await post('login',{email,password:'court'},{status:400,data:{error_code:'invalid_credentials'}});
 assert.equal(calls[0].body.password,'court');assert.match(r.data.error,/区分大小写/);
});
test('resend asks for a new signup confirmation email',async()=>{
 assert.equal((await post('resend',{email})).status,200);
 assert.deepEqual(calls,[{path:'/auth/v1/resend',redirect:'https://site.test/',body:{type:'signup',email}}]);
});
test('mail and password failures have specific messages',async()=>{
 for(const [status,data,text] of [
  [400,{error_code:'email_address_not_authorized'},/发信服务/],
  [500,{error_code:'unexpected_failure',msg:'Error sending confirmation email'},/邮件发送失败/],
  [422,{error_code:'weak_password',weak_password:{reasons:['characters']}},/大写字母/],
 ]){const r=await post('register',{email,password},{status,data});assert.equal(r.status,status);assert.match(r.data.error,text);}
});
