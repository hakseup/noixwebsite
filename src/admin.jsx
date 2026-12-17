import React,{useEffect,useState} from 'react';
import {api,useAccount} from './account.jsx';
import {initializeResources} from '../apps/b2/src/resources.js';

export function Admin({Hero}){
 const account=useAccount();
 return <>
  <Hero kicker="Maison Noix" title="管理后台" subtitle="管理兑换码、站内消息与题库资源。"/>
  <main className="grid-bg"><div className="wrap">
   {!account.ready?<p role="status">正在确认账号…</p>
    :account.user?.admin?<Dashboard key={account.user.id}/>
    :<section className="card stack"><p>{account.offline?'账号服务暂时无法连接。':account.user?'此页面需要管理员权限。':'请登录管理员账号。'}</p>
     {account.offline?<button className="btn" onClick={account.refresh}>重新连接</button>:!account.user&&<button className="btn primary" onClick={()=>account.open('login')}>登录</button>}
    </section>}
  </div></main>
 </>;
}

function Dashboard(){
 const [dashboard,setDashboard]=useState(null),[codes,setCodes]=useState([]);
 const [message,setMessage]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const [attempt,setAttempt]=useState(0);
 useEffect(()=>{
  let active=true;
  api('admin/dashboard').then(data=>{if(active)setDashboard(data);}).catch(e=>{if(active)setError(e.message);});
  return()=>{active=false;};
 },[attempt]);

 async function run(action){
  if(busy)return;
  setBusy(true);setError('');setMessage('');
  try{await action();}catch(e){setError(e.message);}finally{setBusy(false);}
 }
 function submit(event,action){
  event.preventDefault();
  const values=Object.fromEntries(new FormData(event.currentTarget));
  run(()=>action(values));
 }
 if(!dashboard)return <section className="card stack">
  {error?<><p className="error" role="alert">{error}</p><button className="btn" onClick={()=>{setError('');setAttempt(n=>n+1);}}>重新加载</button></>:<p role="status">正在加载管理后台…</p>}
 </section>;

 return <div className="stack">
  {message&&<p className="notice" role="status">{message}</p>}
  {error&&<p className="error" role="alert">{error}</p>}
  <div className="admin-grid">
   <section className="card stack"><h2>兑换码</h2>
    <form className="form" onSubmit={event=>submit(event,async ({count,days})=>{
     setCodes((await api('admin/codes',{count:Number(count),days:Number(days)})).codes);
     setDashboard(await api('admin/dashboard'));
    })}>
     <label>数量<input name="count" type="number" min="1" max="100" defaultValue="10" required/></label>
     <label>有效期（天，0 为永久）<input name="days" type="number" min="0" defaultValue="0" required/></label>
     <button className="btn primary" disabled={busy}>生成兑换码</button>
    </form>
    {codes.length>0&&<div className="form">
     <label>完整兑换码仅本次显示，请保存后分发。<textarea readOnly rows={6} value={codes.join('\n')}/></label>
     <a className="btn" download="胡桃法语-兑换码.txt" href={'data:text/plain;charset=utf-8,'+encodeURIComponent(codes.join('\n'))}>下载兑换码 TXT</a>
    </div>}
    <details><summary>兑换码使用情况（{dashboard.codes.length}）</summary>{dashboard.codes.map((code,i)=><p key={i}>{code.label} · {code.days===0?'永久':code.days+' 天'} · {code.used_by?'已使用':'未使用'}</p>)}</details>
   </section>
   <section className="card stack"><h2>发布消息</h2>
    <form className="form" onSubmit={event=>submit(event,async values=>{
     await api('admin/notices',values);setMessage('消息已发布。');
    })}>
     <label>标题<input name="title" maxLength={150} required/></label>
     <label>内容<textarea name="body" maxLength={10000} required/></label>
     <button className="btn primary" disabled={busy}>发布通知</button>
    </form>
   </section>
   <section className="card stack"><h2>发布更新说明</h2>
    <form className="form" onSubmit={event=>submit(event,async release=>{
     await api('admin/settings',{release},'PUT');setMessage('更新说明已发布。');
    })}>
     <label>版本号<input name="version" maxLength={40} defaultValue={dashboard.release.version} required/></label>
     <label>更新内容<textarea name="notes" maxLength={10000} defaultValue={dashboard.release.notes}/></label>
     <button className="btn primary" disabled={busy}>发布版本说明</button>
    </form>
   </section>
   <section className="card stack"><h2>DELF B2 题库资源</h2>
    <p className="muted">检查私有存储，补充缺失或需要更新的题库文件。</p>
    <button className="btn" disabled={busy} onClick={()=>run(async()=>{
     setMessage('正在检查题库文件…');
     await initializeResources(api,({phase,done,total})=>{
      setMessage(phase==='ready'?'题库文件已准备完成。':`正在导入题库文件 ${done} / ${total}，请保持页面打开。`);
     });
    })}>初始化或更新题库资源</button>
   </section>
  </div>
  <section className="card"><details><summary>注册用户（{dashboard.users.length}）</summary>
   <ul>{dashboard.users.map(user=><li key={user.id}>{user.email} · {user.verified?'已验证':'待验证'}</li>)}</ul>
  </details></section>
 </div>;
}
