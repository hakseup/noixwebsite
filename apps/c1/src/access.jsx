import React from 'react';
import {LockKeyhole} from 'lucide-react';
import './access.css';

export function C1Paywall({cloud,onUnlock,children,download=false}){
 return <div className={'c1-access'+(download?' c1-access-compact':'')}>
  <div className="c1-access-preview" inert>{children}</div>
  <div className="c1-access-cover">
   {!download&&<span className="c1-access-icon" aria-hidden="true"><LockKeyhole size={23}/></span>}
   <strong>{download?'开通后下载完整 PDF':'开通后开始 C1 练习'}</strong>
   <p>{!cloud.enabled?'请在 Maison Noix 网站登录并兑换。':cloud.user?'输入有效兑换码，开通完整内容。':'登录账号后，输入有效兑换码开通。'}</p>
   {cloud.enabled&&<button className="primary-btn" onClick={onUnlock}>{cloud.user?'输入兑换码开通':'登录后兑换'}</button>}
  </div>
 </div>;
}
