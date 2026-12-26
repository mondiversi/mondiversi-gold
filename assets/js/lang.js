'use strict';
window.goldLanguage=(()=>{
 const supported=["ar","zh","ko","he","fr","ja","el","hi","id","en","it","nl","fa","pl","pt","ru","es","sw","de","tr"], pref='gold-locale-v4';
 const primary=tag=>String(tag||'').toLowerCase().split(/[-_]/)[0];
 const browser=()=>{
  const langs=navigator.languages?.length ? navigator.languages : [navigator.language];
  const lang=primary(langs[0]);
  const normalized=({iw:'he',in:'id',zh:'zh'})[lang]||lang;
  return supported.includes(normalized)?normalized:'en'
 };
 function get(){
  try{const val=localStorage.getItem(pref);if(supported.includes(val))return val}catch{}
  return 'auto'
 }
 function start(){
  const choice=get(),lang=choice==='auto'?browser():choice;
  const u=new URL(lang+'/index.html',document.baseURI);
  u.hash=location.hash;u.search=location.search;
  location.replace(u.href);
 }
 const publicRoutes=Object.freeze({"corso":"course","manuale":"handbook","laboratorio":"lab","allegati":"resources","archivio":"index","appunti":"notes","modulo":"module","lezione":"lesson","video":"videos","quiz":"quiz"}),publicLabs=Object.freeze({"storia":"history","fino":"purity","unita":"units","densita":"density","premio":"premium","rapporto":"ratio","materiali":"materials"});
 const privateRoutes=Object.fromEntries(Object.entries(publicRoutes).map(([a,b])=>[b,a])),privateLabs=Object.fromEntries(Object.entries(publicLabs).map(([a,b])=>[b,a]));
 function encodeRoute(route){const parts=String(route).split('/'),kind=parts[0];parts[0]=publicRoutes[kind]||kind;if(kind==='laboratorio'&&parts.length>1)parts[1]=publicLabs[parts[1]]||parts[1];return parts.join('/')}
 function decodeRoute(route){const parts=String(route).split('/'),kind=parts[0];parts[0]=privateRoutes[kind]||kind;if(kind==='lab'&&parts.length>1)parts[1]=privateLabs[parts[1]]||parts[1];return parts.join('/')}
 function resolve(lang,route,root){
  const [kind,slug,...section]=String(route).split('/');
  const article=kind==='lezione' && Object.values(window.ORO.pages).some(x=>x.slug===slug);
  const target=new URL(lang+'/'+(article?slug:'index')+'.html',root);
  if(article) target.hash=section.join('/');
  else if(route!=='corso')target.hash=encodeRoute(route);
  return target.href;
 }
 function init(select,where,root,ls){
  const here=primary(document.documentElement.lang);
  const theme=document.getElementById('theme');
  const paint=()=>{
   select.parentElement.querySelector('.code').textContent=here.toUpperCase();
   select.title=select.selectedOptions[0].textContent+' · '+select.querySelector('[value="'+here+'"]').textContent;
   theme.title=theme.selectedOptions[0].textContent;
   theme.parentElement.querySelector('.code').textContent=theme.title;
  };
  select.value=get()==='auto' && browser()===here?'auto':here;
  paint();theme.addEventListener('change',paint);
  select.addEventListener('change',()=>{
   const value=select.value;
   if(!supported.includes(value)&&value!=='auto')return;
   try{ls?.setItem(pref,value)}catch{}
   const next=value==='auto'?browser():value;
   if(next!==here)location.assign(resolve(next,where(),root));else paint();
  });
  const button=document.getElementById('original');
  if(button)button.addEventListener('click',e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
   e.preventDefault();location.assign(resolve('it',where(),root))
  }});
 }
 return {start,init,resolve,encodeRoute,decodeRoute};
})();
