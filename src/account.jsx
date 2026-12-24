import React,{createContext,useContext,useEffect,useState,useCallback} from 'react';
import {X,Eye,EyeOff} from 'lucide-react';

// 统一账号：沿用 B2 已建立的 Supabase 登录（/api/login、/api/session 等，HttpOnly Cookie 会话）。
// 在门户登录后，进入 /b2/ 与 /c1/ 时是同一个账号。
export async function api(path,body,method=body?'POST':'GET'){
 const r=await fetch('/api/'+path,{method,credentials:'same-origin',cache:'no-store',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined});
 const data=await r.json().catch(()=>({}));
 if(!r.ok)throw Object.assign(Error(data.error||'暂时无法连接账号服务，请稍后重试。'),{status:r.status});
 return data;
}

const Ctx=createContext(null);
export const useAccount=()=>useContext(Ctx);

export function AccountProvider({children}){
 const [session,setSession]=useState({user:null,entitled:false}),[ready,setReady]=useState(false),[offline,setOffline]=useState(false),[modal,setModal]=useState(''),[linkError,setLinkError]=useState('');
 const refresh=useCallback(async()=>{try{const s=await api('session');setSession(s);setOffline(false);return s;}catch{setOffline(true);return null;}finally{setReady(true);}},[]);
 useEffect(()=>{
  // 邮箱验证 / 重设密码链接会带着 #access_token 回到首页。
  const fragment=new URLSearchParams(location.hash.slice(1));
  if(fragment.has('error_code')||fragment.has('error_description')){
   // 链接过期或已用过时，Supabase 带着 #error_code 跳回来。
   history.replaceState(null,'',location.pathname);
   setLinkError('邮件里的链接已过期或已经用过。如果已验证，请直接登录；否则请重新发送邮件。');setModal('login');refresh();
  }else if(fragment.has('access_token')){
   const credentials={access_token:fragment.get('access_token'),refresh_token:fragment.get('refresh_token')},recovery=fragment.get('type')==='recovery';
   history.replaceState(null,'',location.pathname);
   api('verify',credentials).then(()=>refresh()).then(()=>setModal(recovery?'reset':'account')).catch(e=>{refresh();setLinkError(e.message);setModal('login');});
  }else refresh();
 },[refresh]);
 return <Ctx.Provider value={{...session,ready,offline,refresh,open:setModal}}>{children}{modal&&<AccountModal mode={modal} setMode={mode=>{setLinkError('');setModal(mode);}} linkError={linkError}/>}</Ctx.Provider>;
}

const TITLES={login:'欢迎回来',register:'建立你的学习账号',resend:'重新发送验证邮件',forgot:'重设密码',reset:'设置新密码',redeem:'开通 DELF B2 题库',account:'我的学习账号'};

function PasswordInput({label,name,autoComplete}){
 const [shown,setShown]=useState(false),[caps,setCaps]=useState(false);
 const checkCaps=e=>setCaps(!!e.getModifierState?.('CapsLock'));
 return <label>{label}<span className="password-field">
  <input type={shown?'text':'password'} name={name} required autoComplete={autoComplete} autoCapitalize="none" autoCorrect="off" spellCheck={false} onKeyDown={checkCaps} onKeyUp={checkCaps} onBlur={()=>setCaps(false)}/>
  <button type="button" aria-label={shown?'隐藏密码':'显示密码'} aria-pressed={shown} onClick={()=>setShown(v=>!v)}>{shown?<EyeOff size={18}/>:<Eye size={18}/>}</button>
 </span>{caps&&<small className="caps-hint" role="status">大写锁定已打开</small>}</label>;
}

function AccountModal({mode,setMode,linkError}){
 const account=useAccount(),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[error,setError]=useState('');
 useEffect(()=>{setMessage('');setError(linkError);},[mode,linkError]);
 useEffect(()=>{const key=e=>{if(e.key==='Escape')setMode('');};addEventListener('keydown',key);return()=>removeEventListener('keydown',key);},[setMode]);
 const submit=async event=>{
  event.preventDefault();if(busy)return;const {confirm,...b}=Object.fromEntries(new FormData(event.currentTarget));setError('');setMessage('');
  if(confirm!==undefined&&confirm!==b.password)return setError('两次输入的密码不一致，请点眼睛图标检查大小写。');
  setBusy(true);
  try{
   if(mode==='login'){await api('login',b);await account.refresh();setMode('account');}
   else if(mode==='register')setMessage((await api('register',b)).message);
   else if(mode==='resend')setMessage((await api('resend',b)).message);
   else if(mode==='forgot')setMessage((await api('forgot',b)).message);
   else if(mode==='reset'){setMessage((await api('reset',b)).message);}
   else if(mode==='redeem'){await api('redeem',{code:b.code});await account.refresh();setMessage('开通成功，现在可以进入 DELF B2 题库了。');}
  }catch(e){setError(e.message);}finally{setBusy(false);}
 };
 const logout=async()=>{setBusy(true);try{await api('logout',{});await account.refresh();setMode('');}catch(e){setError(e.message);}finally{setBusy(false);}};
 const u=account.user;
 return <div className="modal-shade" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setMode('');}}>
  <section className="modal card" role="dialog" aria-modal="true" aria-label={TITLES[mode]}>
   <button className="modal-close" aria-label="关闭" onClick={()=>setMode('')}><X size={18}/></button>
   <p className="kicker">Mon espace Noix</p><h2>{TITLES[mode]}</h2>
   {mode==='account'&&u?<>
    <p className="muted">{u.email}</p>
    <ul className="account-facts">
     <li><span>DELF B2 题库</span><b>{account.entitled?(account.expires>=253402300799000?'已开通（永久）':'已开通，至 '+new Date(account.expires).toLocaleDateString('zh-CN')):'未开通'}</b></li>
     <li><span>DALF C1 题库</span><b>开放使用，登录后自动备份</b></li>
     <li><span>学习记录</span><b>题库、单词、词书、生词本和收藏的文章自动云端同步</b></li>
    </ul>
    <div className="modal-actions">
     {!account.entitled&&<button className="btn primary" onClick={()=>setMode('redeem')}>输入兑换码</button>}
     {u.admin&&<a className="btn" href="#/admin" onClick={()=>setMode('')}>管理后台</a>}
     <button className="btn" onClick={()=>setMode('reset')}>修改密码</button>
     <button className="btn ghost" disabled={busy} onClick={logout}>退出登录</button>
    </div>
   </>:mode==='account'?<p className="muted">请先登录。</p>:
   <form onSubmit={submit} className="form">
    {['login','register','resend','forgot'].includes(mode)&&<label>邮箱<input type="email" name="email" required autoComplete="email" maxLength={254}/></label>}
    {['login','register','reset'].includes(mode)&&<PasswordInput key={mode} label={mode==='reset'?'新密码':'密码'} name="password" autoComplete={mode==='login'?'current-password':'new-password'}/>}
    {['register','reset'].includes(mode)&&<PasswordInput key={mode+'-confirm'} label="再输入一次密码" name="confirm" autoComplete="new-password"/>}
    {mode==='redeem'&&<label>兑换码<input name="code" required maxLength={100} placeholder="NOIX-…" autoComplete="off"/></label>}
    {['register','reset'].includes(mode)&&<small className="muted">密码至少 10 个字符，区分大小写。{mode==='register'&&'注册后请前往邮箱完成验证。'}</small>}
    <button className="btn primary" disabled={busy}>{busy?'请稍候…':({login:'登录',register:'注册',resend:'发送验证邮件',forgot:'发送重设邮件',reset:'保存新密码',redeem:'开通'})[mode]}</button>
    <div className="form-links">
     {mode==='login'&&<><button type="button" onClick={()=>setMode('register')}>还没有账号？注册</button><button type="button" onClick={()=>setMode('forgot')}>忘记密码</button></>}
     {['login','register'].includes(mode)&&<button type="button" onClick={()=>setMode('resend')}>没收到验证邮件？</button>}
     {mode!=='login'&&mode!=='redeem'&&mode!=='reset'&&<button type="button" onClick={()=>setMode('login')}>已有账号，去登录</button>}
     {mode==='redeem'&&<button type="button" onClick={()=>setMode('account')}>返回账号</button>}
    </div>
   </form>}
   {message&&<p className="notice" role="status">{message}</p>}
   {error&&<p className="error" role="alert">{error}</p>}
  </section>
 </div>;
}
