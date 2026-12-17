import React from 'react';
import {PdfDownloadPage} from '../../shared/pdf-downloads.jsx';
import catalogue from '../../../cloud/c1-pdf-downloads.json';
import {C1Paywall} from './access.jsx';
import './pdf-downloads.css';

function pdfHref(file){
 return '/api/c1-pdfs/'+file.asset;
}

export function PdfDownloads({cloud,onBack,onUnlock}){
 return <PdfDownloadPage className="c1-pdf-theme" catalogue={catalogue} hrefFor={pdfHref} entitled={cloud.entitled} onBack={onBack}
  lock={list=><C1Paywall cloud={cloud} onUnlock={onUnlock} download>{list}</C1Paywall>}/>;
}
