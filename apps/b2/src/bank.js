export function mergeLexiconParts(bank,parts){
 const lexicon={...(bank.lexicon||{})};
 for(const part of parts)for(const [key,value]of Object.entries(part)){
  if(Array.isArray(value))lexicon[key]=[...(lexicon[key]||[]),...value];
  else lexicon[key]={...(lexicon[key]||{}),...value};
 }
 const result={...bank,lexicon};delete result.lexiconFiles;return result;
}
const hosted=import.meta.env?.BASE_URL==='/b2/';
let catalogRequest;
export function loadCatalog(){
 if(!catalogRequest)catalogRequest=(hosted?readJson(fetch,'/b2/catalog.json').catch(()=>loadBank()):loadBank())
  .catch(error=>{catalogRequest=null;throw error;});
 return catalogRequest;
}
async function readJson(fetcher,path){
 const response=await fetcher(path);
 if(!response.ok)throw Error(response.status);
 return response.json();
}
async function loadRevisions(fetcher){
 const manifest=await readJson(fetcher,'/api/content-revisions');
 const updates=await Promise.all(manifest.categories.map(async category=>{
  if(!['long','short','reading1','reading2','writing','speaking'].includes(category))throw Error('Invalid revision category');
  const part=await readJson(fetcher,'/api/content-revisions?category='+category);
  if(part.version!==manifest.version)throw Error('Content version changed; reload to continue');
  return part;
 }));
 return {manifest,updates};
}
export async function loadBank(entitled=false,fetcher=fetch){
 const content=readJson(fetcher,entitled?'/content.json':'/api/catalog').then(async bank=>{
  const parts=await Promise.all((bank.lexiconFiles||[]).map(path=>{
   if(!/^\/dictionary\/part-\d+\.json$/.test(path))throw Error('Invalid dictionary asset');
   return readJson(fetcher,path);
  }));
  return mergeLexiconParts(bank,parts);
 });
 if(!entitled)return content;
 const [merged,{manifest,updates}]=await Promise.all([content,loadRevisions(fetcher)]);
 const byId=new Map(updates.flatMap(p=>p.exercises).map(e=>[e.id,e])),translations=Object.assign({},...updates.map(p=>p.translations));
 const lexicon={...merged.lexicon,translations,entries:{...merged.lexicon.entries},bookEntries:{...merged.lexicon.bookEntries}};
 for(const fix of updates.flatMap(p=>p.dictionaryFixes||[]))if(['entries','bookEntries'].includes(fix.section))lexicon[fix.section][fix.key]=fix.entry;
 return {...merged,contentRevision:manifest.version,lexicon,exercises:merged.exercises.map(e=>({...e,...byId.get(e.id)}))};
}

