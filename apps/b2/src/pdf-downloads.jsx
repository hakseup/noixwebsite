import React from 'react';
import {PdfDownloadPage} from '../../shared/pdf-downloads.jsx';
import catalogue from './pdf-downloads.json';
import {usePlatform,Paywall} from './platform.jsx';

export function pdfHref(file){return (window.__NOIX_EMBEDDED_BANK__?'./pdfs/':'/pdfs/')+file.asset;}
export function PdfDownloads({onBack}){
 const {entitled}=usePlatform();
 return <PdfDownloadPage catalogue={catalogue} hrefFor={pdfHref} entitled={entitled} onBack={onBack} lock={list=><Paywall compact>{list}</Paywall>}/>;
}
