// No service-role credentials: every data operation runs with the signed-in user's JWT.
export const fail=(message,status=400)=>{throw Object.assign(Error(message),{status});};
// Supabase 用 bcrypt 保存密码，上限是 72 字节（一个汉字占 3 字节）。这里先按同样的规则检查，提示才准确。
export function checkNewPassword(password){
 if(typeof password!=='string'||[...password].length<10)fail('密码至少需要 10 个字符。');
 if(password!==password.trim())fail('密码开头和结尾不能有空格。');
 if(Buffer.byteLength(password)>72)fail('密码太长：最多 72 个英文字符，一个汉字算 3 个。');
}
const MESSAGES={invalid_credentials:'邮箱或密码不正确。密码区分大小写，请检查大写锁定，或点「忘记密码」重设。',email_not_confirmed:'请先验证邮箱。没收到邮件可以重新发送。',email_address_not_authorized:'网站的发信服务还没有开通，验证邮件暂时发不出去。请联系管理员。',email_address_invalid:'这个邮箱地址无法使用，请换一个。',over_email_send_rate_limit:'邮件发送太频繁，请稍后再试。',over_request_rate_limit:'操作太频繁，请过几分钟再试。',same_password:'新密码不能和现在的密码相同。',signup_disabled:'网站暂时关闭了新用户注册。'};
function upstreamMessage(data){
 const code=data?.error_code||data?.code;
 if(code==='weak_password'){
  const reasons=data.weak_password?.reasons||[];
  if(reasons.includes('pwned'))return '这个密码曾在其他网站泄露过，请换一个。';
  if(reasons.includes('characters'))return '密码强度不够，请同时使用大写字母、小写字母、数字和符号。';
  return '密码强度不够，请换一个更长的密码。';
 }
 if(/^Error sending .*email/i.test(data?.msg||''))return '邮件发送失败，请稍后再试或联系管理员。';
 return MESSAGES[code];
}
export function gateway(env=process.env,fetcher=fetch){
 const root=env.SUPABASE_URL,key=env.SUPABASE_PUBLISHABLE_KEY;
 if(!root||!key)fail('账号服务尚未配置。',503);
 return async(path,{method='GET',body,token,headers={},timeoutMs=20000}={})=>{
  const response=await fetcher(root+path,{method,headers:{apikey:key,...(token?{Authorization:'Bearer '+token}:{}),...(body!==undefined?{'Content-Type':'application/json'}:{}),...headers},body:body!==undefined?JSON.stringify(body):undefined,signal:AbortSignal.timeout(timeoutMs)});
  const data=await response.json().catch(()=>null);
  if(!response.ok){const status=data?.code==='40001'?409:response.status;fail(upstreamMessage(data)||(status===409?'其他设备已更新学习记录。':status===401?'请重新登录。':'操作失败，请检查输入或稍后重试。'),status);}
  return data;
 };
}
export function cookies(req){return Object.fromEntries((req.headers.cookie||'').split(';').map(v=>{const at=v.indexOf('=');return at<0?[]:[v.slice(0,at).trim(),decodeURIComponent(v.slice(at+1))];}).filter(v=>v.length===2));}
export function setSession(res,session){
 const values=[['noix-access',session?.access_token],['noix-refresh',session?.refresh_token]];
 res.setHeader('Set-Cookie',values.map(([name,value])=>`${name}=${encodeURIComponent(value||'')}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${value?2592000:0}`));
}
export async function identity(req,res,sb){
 const c=cookies(req);if(!c['noix-access']&&!c['noix-refresh'])return null;
 let token=c['noix-access'];
 try {const user=await sb('/auth/v1/user',{token});return {user,token};}
 catch(e){if(e.status!==401&&e.status!==403)throw e;}
 if(!c['noix-refresh'])return null;
 try {const session=await sb('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:c['noix-refresh']}});setSession(res,session);return {user:session.user,token:session.access_token};}
 catch(e){if(e.status>=500)throw e;setSession(res,null);return null;}
}
export function sameOrigin(req){
 const origin=req.headers.origin;const host=req.headers.host;
 if(!origin||new URL(origin).protocol!=='https:'||new URL(origin).host!==host)fail('请求来源无效。',403);
 if(req.headers['sec-fetch-site']&& !['same-origin','none'].includes(req.headers['sec-fetch-site']))fail('请求来源无效。',403);
}
export function privatePath(path){
 if(path==='/content.json')return 'content.json';
 if(/^\/(audio|pdfs|dictionary)\/[\p{L}\p{N}_ .()【】《》：？!’,éèàçêôûîïäöü-]+\.(pdf|mp3|m4a|mp4|json)$/u.test(path)&&!path.includes('..'))return path.slice(1);
 return null;
}
