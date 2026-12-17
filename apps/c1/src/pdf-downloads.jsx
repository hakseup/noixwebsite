import React from 'react';
import {PdfDownloadPage} from '../../shared/pdf-downloads.jsx';
import catalogue from '../../../cloud/c1-pdf-downloads.json';
import './pdf-downloads.css';

function pdfHref(file){
 return '/api/c1-pdfs/'+file.asset;
}

export function PdfDownloads({cloud,onBack,onUnlock}){
 return <PdfDownloadPage className="c1-pdf-theme" catalogue={catalogue} hrefFor={pdfHref} entitled={cloud.entitled} onBack={onBack}
  lock={list=><div className="pdf-locked-panel">
   <div className="pdf-locked-list" inert>{list}</div>
   <div className="pdf-unlock">
    <strong>开通后下载完整 PDF</strong>
    <p>{cloud.enabled?'登录后输入有效兑换码。':'请在 Maison Noix 网站登录并兑换后下载。'}</p>
    {cloud.enabled&&<button className="primary-btn" onClick={onUnlock}>{cloud.user?'输入兑换码开通':'登录后兑换'}</button>}
   </div>
  </div>}/>;
}
