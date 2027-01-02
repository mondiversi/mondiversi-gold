'use strict';
window.labs={
 storia:['Prix historiques','Explorez plus de deux siècles de prix et comparez les deux années.',100019,'chart'],
 fino:['Pureté et valeur','Calculez combien de grammes de métal pur contient une pièce de bijoux ou de pièces de monnaie.',100001,'coin'],
 unita:['Grammes et onces troy','Convertir le poids, la pureté de l’or en carats et les parties par mille.',100002,'scale'],
 densita:['Test de densité','Utilisez la masse, le volume ou le poids apparent dans l’eau pour simuler une mesure.',100005,'drop'],
 premio:['Prime sur le cours au comptant','Combien payez-vous au-dessus de la valeur du métal?',100010,'percent'],
 rapporto:['Rapport or/argent','Combien d’unités d’argent équivaut-elles à la valeur d’une once d’or ?',100015,'ratio'],
 materiali:['Comparer les métaux','Comparez deux matériaux de volume égal en utilisant les tables d’origine.',100008,'tiles']
};
window.mountLab=function(key){
 const g=id=>document.getElementById(id),f=g('lab'),oz=31.1034768;
 const fmt=(n,d=2)=>n.toLocaleString('fr',{maximumFractionDigits:d}), euro=n=>n.toLocaleString('fr',{style:'currency',currency:'EUR'}),pc=n=>fmt(n)+'%';
 const field=(id,name,x,max=1e10,min=.00000001)=>`<label>${name}<input name="${id}" type="number" step="any" min="${min}" max="${max}" required value="${x}"></label>`;
 const pick=(id,label,pairs,def)=>`<label>${label}<select name="${id}">${pairs.map(([v,t])=>`<option value="${v}" ${v==def?'selected':''}>${t}</option>`).join('')}</select></label>`;
 const result=(label,val,desc,more='')=>`<div class="res"><span>${label}</span><strong>${val}</strong><p>${desc}</p>${more}</div>`;
 const unit=()=>pick('unit','Unité de prix',[['g','Euro par gramme'],['oz','Euro par troy ounce']],'g');
 const ratio=(n,max,label)=>`<div class="progress" role="img" aria-label="${label}"><div style="width:${100*n/max}%"></div></div>`;
 const metal={Au:'Or',Ag:'Argent',W:'Tungstène',Pt:'Platine',Zn:'Zinc',Mg:'Magnésium',Ni:'Nickel',Fe:'Fer',Sb:'Antimoine',Pd:'Palladium',Sn:'Étain',Al:'Aluminium',Pb:'Plomb',Cu:'Cuivre'};
 const options=ORO.metals.map(([code,v])=>[code,metal[code]+' · '+code]),rho=Object.fromEntries(ORO.metals);
 const note='Vous pouvez modifier les valeurs d’échantillon.Les prix sont illustratifs.';
 const cases={
 fino:[field('mass','Poids brut (g)',8)+field('pur','Pureté (‰)',750,1000)+field('spot','Prix du métal pur',80)+unit(),a=>{
 let v=a.mass*a.pur/1000;return result('Le métal pur',fmt(v,5)+' g',`${fmt(a.mass,5)} g × ${fmt(a.pur,4)} / 1000. Valeur estimée du métal : ${euro(v*a.spot/(a.unit==='g'?1:oz))}.`,ratio(a.pur,1000,'Contenu métallique pur')+`<p>Le métal pur ${pc(a.pur/10)} · Autres métaux ${fmt(a.mass-v,5)} g</p>`)},note],
 unita:[field('mass','Poids',1)+pick('unit','Démarrage de l’unité',[['oz','Troy Ounces'],['g','Grammes']],'oz')+field('tit','Pureté de l’or',22,1000)+pick('type','L’échelle de pureté',[['kt','K (0–24)'],['m','‰ (0–1000)']],'kt'),a=>{
 let w=a.mass*(a.unit==='oz'?oz:1),t=a.tit/(a.type==='kt'?24:1000);if(t>1)return 'Pureté ≤ 24 K (1000‰).';
 return result('Poids équivalent',fmt(a.unit==='oz'?w:w/oz,7)+(a.unit==='oz'?' g':' oz t'),`Pureté équivalente ${fmt(1000*t,3)}‰ / ${fmt(24*t,4)} Carats : le contenu de l’or pur est ${fmt(w*t,5)} g.`)},'1 oz t = 31,1034768 g · 24 K = 1000‰'],
 densita:[pick('mode','Méthode',[['d','Conteneur sur une échelle zéro'],['v','Volume mesuré'],['i','Poids hydrostatique']],'d')+field('mass','Masse en air (g)',19.32)+field('displaced','Lecture sur l’échelle zéro (g)',1)+field('vol','Volume de la pièce (cm³)',1)+field('water','Masse apparente dans l’eau (g)',18.32,1e10,0),a=>{
 let v=a.mode==='d'?a.displaced:a.mode==='v'?a.vol:a.mass-a.water;if(v<=0)return 'La masse apparente dans l’eau doit être inférieure à celle de l’air.';
 let r=a.mass/v,nearest=ORO.metals.slice().sort((x,y)=>Math.abs(x[1]-r)-Math.abs(y[1]-r)).slice(0,3);
 return result('Densité calculée',fmt(r,4)+' g/cm³',`La masse divisée par volume (${fmt(v,5)} cm³). Les trois valeurs les plus proches dans le tableau de référence sont:`,nearest.map(([s,val])=>`<div class="pair"><b>${metal[s]} · ${s}</b><span>${fmt(val,3)} g/cm³</span></div>`).join('')+'<p>Un match proche ne prouve pas l’authenticité. Comparaison de l’or et du tungstène.</p>')},'Zéro l’échelle avec le conteneur rempli sur elle. Suspension de l’échantillon dans l’eau sans toucher les côtés ou le fond. À une densité d’eau d’environ 1 g/cm³, la lecture en grammes est égale au volume déplacé en cm³. Le pesage hydrostatique utilise la différence entre la masse dans l’air et la masse apparente dans l’ eau.'],
 premio:[field('mass','Métal pur (g)',10)+field('price','Demander un prix (€)',850)+field('spot','Prix du métal pur',80)+unit(),a=>{
 let spot=a.mass*a.spot/(a.unit==='g'?1:oz),r=(a.price-spot)/spot;
 return result(r<0?'Réduction de la valeur du métal':'Prix sur la valeur métallique',pc(100*Math.abs(r)),`Valeur du métal pur ${euro(spot)}- La différence ${euro(a.price-spot)}Pour calculer la prime en pourcentage, diviser la différence par la valeur métallique et multiplier par 100.`)},note+' Les coûts exclus du prix sont omis de ce calcul.'],
 rapporto:[field('gold','Prix de l’or',2347)+field('silver','Prix de l’argent',28.65),a=>result('Rapport or/argent',fmt(a.gold/a.silver,3)+' : 1',`Utilisant la même monnaie et unité, une once d’or vaut la peine ${fmt(a.gold/a.silver,3)} Diviser le prix de l’or par le prix de la pièce d’argent pour obtenir le ratio.`),'Cet exemple utilise les moyennes annuelles de 2024 en dollars par once de Troie.'],
 materiali:[pick('a','Le premier métal',options,'Au')+pick('b','Le second métal',options,'W')+field('vol','Volume de chaque échantillon (cm³)',2),a=>{
 const x=rho[a.a]*a.vol,y=rho[a.b]*a.vol;return result('Différence de masse',fmt(Math.abs(x-y),5)+' g','A un volume fixe, la masse = Densité × volume.',[[a.a,x],[a.b,y]].map(([k,v])=>`<div class="pair"><b>${metal[k]} · ${fmt(rho[k],3)} g/cm³</b><span>${fmt(v,5)} g</span></div>${ratio(v,Math.max(x,y),metal[k])}`).join(''))},'Densités approximatives de métaux purs à partir de la feuille de calcul originale de Mondiversi.'],
 };
 f.onsubmit=e=>e.preventDefault();
 if(key==='storia'){
 const series=ORO.series;
 f.innerHTML=pick('serie','Série historique',[[0,'Or'],[1,'Argent'],[2,'Rapport or/argent']],0)+`<div class="chartfields"></div><div class="chart" id="chart"></div><div id="response" aria-live="polite"></div><p class="hint">Moyennes annuelles en dollars par once de troie, avant d’ajuster pour l’inflation. Le ratio n’a pas d’unités. Le changement est mesuré entre les deux années sélectionnées. La série se termine en 2024.</p>`;
 const ctrl=f.querySelector('.chartfields'),chart=g('chart');
 function update(){
 const s=series[+f.elements.serie.value],unit=f.elements.serie.value==='2'?'':' $/oz t',start=+f.elements.start.value,stop=+f.elements.stop.value;
 const subset=s.filter(([y])=>y>=start&&y<=stop);
 if(subset.length<2){chart.innerHTML='';g('response').textContent='Choisissez une année de fin après l’année de début.';return}
 const [ya,va]=subset[0],[yb,vb]=subset.at(-1),max=Math.max(...subset.map(d=>d[1]))*1.07;
 const x=i=>84+686*i/(subset.length-1),y=v=>242-211*v/max;
 const pts=subset.map((d,i)=>x(i).toFixed(2)+','+y(d[1]).toFixed(2)).join(' ');
 const grid=[0,.25,.5,.75,1].map(n=>`<path d="M84 ${y(max*n)}H770" stroke="currentColor" opacity=".16"/><text x="74" y="${y(max*n)+6}" text-anchor="end">${fmt(max*n,1)}</text>`).join('');
 chart.innerHTML=`<div class="pair"><b id="cy"></b><strong id="cv"></strong></div><svg viewBox="0 0 800 283" role="img" aria-label="Série de ${ya} – ${yb}"><defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#dfae55" stop-opacity=".48"/><stop offset="1" stop-color="#dfae55" stop-opacity=".04"/></linearGradient></defs>${grid}<polygon points="84,242 ${pts} 770,242" fill="url(#wash)"/><polyline points="${pts}" fill="none" stroke="var(--accent)" stroke-linejoin="round" stroke-width="3"/><text x="84" y="271">${ya}</text><text x="770" text-anchor="end" y="271">${yb}</text><path id="cross" stroke="currentColor" stroke-dasharray="4 4"/><circle id="point" r="6" fill="var(--accent)"/></svg><label>Explorez par année<input aria-label="Explorez par année" id="year" type="range" min="${ya}" max="${yb}" step="1" value="${yb}"></label>`;
 function show(j){let [yr,v]=subset[j];g('year').value=yr;g('cy').textContent=yr;g('cv').textContent=fmt(v,2)+unit;g('point').setAttribute('cx',x(j));g('point').setAttribute('cy',y(v));g('cross').setAttribute('d',`M${x(j)} 22V242`)}
 g('year').oninput=e=>show(+e.target.value-ya);show(subset.length-1);
 const svg=chart.querySelector('svg');
 svg.onpointermove=svg.onpointerdown=e=>{let pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());show(Math.max(0,Math.min(subset.length-1,Math.round((pt.x-84)/686*(subset.length-1)))))};
 g('response').innerHTML=result('Changement total',((vb>va)?'+':'')+pc((vb/va-1)*100),`${ya} · ${fmt(va)}${unit} → ${yb} · ${fmt(vb)}${unit}`,`<p>Taux de croissance annuel composé · ${pc((Math.pow(vb/va,1/(yb-ya))-1)*100)}</p><details><summary>Données annuelles</summary><div class="years">${subset.map(([yr,v])=>`<div class="pair"><span>${yr}</span>${fmt(v)}${unit}</div>`).join('')}</div></details>`);
 }
 function years(){let s=series[+f.elements.serie.value],pairs=s.map(([yr])=>[yr,yr]);ctrl.innerHTML=pick('start','De',pairs,s[0][0])+pick('stop','À',pairs,s.at(-1)[0]);ctrl.onchange=update;update()}
 f.elements.serie.onchange=years;years();return;
 }
 const [inputs,solve,info]=cases[key];
 f.innerHTML=`<div class="fields">${inputs}</div><div id="response" aria-live="polite"></div><p class="hint">${info}</p><button class="btn" type="reset">Réserver l’exemple</button>`;
 function change(){
 if(key==='densita'){for(const [mode,name] of [['d','displaced'],['v','vol'],['i','water']]){let el=f.elements[name];el.disabled=el.parentElement.hidden=mode!==f.elements.mode.value}}
 const d=Object.fromEntries([...new FormData(f)].map(([k,v])=>[k,f.elements[k].type==='number'?Number(v):v]));
 g('response').innerHTML=f.checkValidity()?solve(d):'Entrez des valeurs positives dans les limites indiquées. pureté maximale est 1000‰.';
 }
 f.oninput=change;f.onchange=change;f.onreset=()=>setTimeout(change,0);change()
};

'use strict';
(()=>{
const $=id=>document.getElementById(id),{modules:mods,ids,extra,pages:P,docs}=ORO,main=$('main'),nav=$('nav'),root=new URL(document.baseURI),ls=localStorageSafe();
function localStorageSafe(){try{const ls=window.localStorage;ls.setItem('gold-can-save','1');ls.removeItem('gold-can-save');return ls}catch{return null}}
document.querySelector('base').href=root.href;
const paths={
menu:'M3 6h18M3 12h18M3 18h18',down:'m6 9 6 6 6-6',x:'M5 5l14 14m-14 0L19 5',right:'M4 12h16m-7-7 7 7-7 7',left:'M20 12H4m7-7-7 7 7 7',next:'m9 6 6 6-6 6',
book:'M12 6C8 3 4 4 2 4v15c4-.7 7-.5 10 1 3-1.5 6-1.7 10-1V4c-4-.7-7-.4-10 2v14',
scale:'M12 3v17M6 21h12M3 7l18-2M6 7l-4 8h8L6 7m-4 8q4 6 8 0m8-9-4 8h8l-4-8m-4 8q4 6 8 0',
chart:'M3 3v18h18M7 15l4-5 4 2 6-8m-5 0h5v5',drop:'M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0C19 10 14 6 12 2M8 15q0 3 3 3',
coin:'M12 2a10 10 0 1 0 .1 0M12 6a6 6 0 1 0 .1 0M12 9v6M9 12h6',
percent:'M6 3a3 3 0 1 0 .01 0M18 15a3 3 0 1 0 .01 0M3 21 21 3',ratio:'M3 7h17l-4-4M21 17H4l4 4',
globe:'M12 2a10 10 0 1 0 .01 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
screen:'M3 4h18q1 0 1 1v11H2V5q0-1 1-1ZM12 16v4m-5 0h10',
sun:'M12 7a5 5 0 1 0 .01 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
moon:'M20.5 14A9 9 0 0 1 10 3a9.3 9.3 0 1 0 10.5 11Z',
search:'M10.5 3a7.5 7.5 0 1 0 .01 0M16 16l5 5',zoom:'M10.5 3a7.5 7.5 0 1 0 .01 0M16 16l5 5M7 10h7m-3.5-3v6',
check:'M4 12l5 5L20 6',reset:'M4 11a8 8 0 1 1 2 7M4 4v7h7',copy:'M9 9h12v12H9zM15 6V3H3v12h3',
tiles:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
video:'M2 5h20v14H2zM10 9l5 3-5 3z',list:'M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3',
doc:'M5 2h10l4 4v16H5zM14 2v6h5M9 12h6M9 16h6',
flask:'M8 2h8m-6 0v7L3 20q0 2 2 2h14q2 0 2-2L14 9V2M7 14h10',
quiz:'M9 4H4v18h16V4h-5M9 2h6v4H9zM8 14l3 3 5-6',download:'M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6',
home:'M2 11 12 3l10 8M5 9v12h5v-6h4v6h5V9',clock:'M12 2a10 10 0 1 0 .01 0M12 6v6l4 2',
};
const I=(n,s=19)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(x=>x.innerHTML=I(x.dataset.icon));
const e=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'), num=n=>String(n).padStart(2,'0'),date=d=>d.split('-').reverse().join('/'),fmt=d=>new Date(d+'T12:00:00').toLocaleDateString('fr',{day:'numeric',month:'long',year:'numeric'}),fold=s=>s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[’']/g,' '),bySlug=Object.fromEntries(Object.values(P).map(p=>[p.slug,p])),route=id=>'lezione/'+P[id].slug;
const videos=Array.from(new Map(ORO.videos.map(x=>{const u=new URL(x.url);return [u.searchParams.get('v')||u.pathname.split('/').pop(),x]})).values());
let tabEl;
function ensureTab(){tabEl=main.querySelector('.tabs .on');if(tabEl)tabEl.parentElement.scrollLeft=Math.max(0,tabEl.offsetLeft-tabEl.parentElement.offsetLeft-30)}
const url=(r,share=false)=>{
 const [k,v,a]=r.split('/');
 const base=(share&&location.protocol==='file:')?new URL('https://gold.mondiversi.me/'):root;
 if(k==='lezione'&&bySlug[v]&&(share||location.protocol!=='file:'))return new URL(`fr/${v}.html${a?'#'+a:''}`,base).href;
 return new URL('fr/index.html'+(r==='corso'?'':'#'+goldLanguage.encodeRoute(r)),base).href
};
const link=(r,txt,cls='')=>`<a href="${e(url(r))}" data-go="${e(r)}" class="${cls}">${txt}</a>`;
const load=()=>{try{return JSON.parse(ls?.getItem('gold-v2'))||{}}catch{return {}}};
let data=load(),done=new Set(data.done||[]),notes=data.notes||{},answers=data.answers||{},current='',selected=null,mod=-1,delay,activeSection='',mobile=matchMedia('(max-width: 930px)'),lastTop=0;
function save(){try{ls?.setItem('gold-v2',JSON.stringify({...data,done:[...done],notes,answers}))}catch{message('Le stockage est plein.Copiez vos notes avant de fermer cette page.')}} 
if(!data.imported&&ls){
 try{
 const past=JSON.parse(ls.getItem('gold-v1')||'{}');
 const redirectNotes=ORO.migration;
 for(const [key,value] of Object.entries(past.notes||{})){
  if(!value||!Object.hasOwn(redirectNotes,key))continue;
  const [next,label]=redirectNotes[key];notes[next]=[notes[next],label+'\n'+value].filter(Boolean).join('\n\n');
 }
 data.imported=true;save()
 }catch{}
}
function message(txt){$('toast').textContent=txt;$('toast').classList.add('show');clearTimeout(delay);delay=setTimeout(()=>$('toast').classList.remove('show'),3100)}
const theme=$('theme'),lang=$('lang');
theme.value=['auto','dark','light'].includes(document.documentElement.dataset.theme)?document.documentElement.dataset.theme:'auto';
function setTheme(){document.documentElement.dataset.theme=theme.value;$('themeI').innerHTML=I({auto:'screen',dark:'moon',light:'sun'}[theme.value],18)}
setTheme();theme.onchange=()=>{setTheme();ls?.setItem('gold-theme',theme.value)};
window.goldLanguage.init(lang,()=>current,root,ls);
function drawer(on){
 $('side').classList.toggle('open',on);$('veil').hidden=!on;document.body.classList.toggle('locked',on);
 $('openNav').setAttribute('aria-expanded',on);$('side').inert=mobile.matches&&!on;
 document.querySelector('.maincol').inert=on;document.querySelector('.top').inert=on;
 if(on)$('closeNav').focus({preventScroll:true})
}
$('openNav').onclick=()=>drawer(true);$('closeNav').onclick=$('veil').onclick=()=>{drawer(false);$('openNav').focus()};mobile.onchange=()=>drawer(false);drawer(false);
const progress=(m)=>m.ids.filter(i=>done.has(i)).length;
function refreshSide(){
// Snapshot before rebuilding the localized module list. Opening a module
 // must not collapse its neighbours or displace the row just selected.
 const rail=$('side'), previous=nav.childElementCount>0, scroll=rail.scrollTop;
 rail.style.overflowAnchor='none';
 const expanded=new Set(Array.from(nav.querySelectorAll('[data-expand][aria-expanded="true"]'),b=>Number(b.dataset.expand)));
 if(mod>=0)expanded.add(mod);
 const currentRow=()=>Array.from(nav.querySelectorAll('a[data-go]')).find(el=>el.dataset.go===current);
 const before=currentRow(),offset=before?.getClientRects().length ? before.getBoundingClientRect().top-rail.getBoundingClientRect().top : null;

 let n=ids.filter(i=>done.has(i)).length,pct=Math.round(n*100/ids.length);
 $('progressLabel').textContent=ls?`${n} / ${ids.length} Leçons`:'Les progrès sont enregistrés pour cette session uniquement';
 $('bar').style.width=$('pct').textContent=pct+'%';
 $('reset').disabled=!n&&!Object.keys(answers).length;
 nav.innerHTML=link('corso',I('book')+'Vue d’ensemble','navhome '+(current==='corso'?'active':''))+
 link('manuale',I('list')+'Manuel','navhome '+(current.startsWith('manuale')||selected?.manual?'active':''))+
 link('allegati',I('download')+'Ressources et téléchargements','navhome '+(current==='allegati'?'active':''))+
 `<div class="over">Modules</div>`+mods.map((m,i)=>`<div class="mod ${i===mod?'current':''}"><div class="modrow">${link('modulo/'+(i+1),`<span class="idx">${progress(m)===m.ids.length?I('check',16):num(i+1)}</span>${e(m.name)}`)}<button aria-label="Leçons · ${e(m.name)}" aria-expanded="${expanded.has(i)}" aria-controls="group${i}" data-expand="${i}">${I('down',15)}</button></div><div class="subnav" id="group${i}" ${expanded.has(i)?'':'hidden'}>${m.ids.map(id=>link(route(id),`<span>${done.has(id)?I('check',13):'·'}</span>${e(P[id].title)}`,selected?.id===id?'active':'')).join('')}${link('quiz/'+(i+1),I('quiz',15)+'Révision',current==='quiz/'+(i+1)?'active':'')}</div></div>`).join('')+`<div class="over">Ressources</div>`+[['laboratorio','flask','Laboratoire'],['video','video','Vidéos'],['archivio','list','Section Indice'],['appunti','doc','Notes']].map(([r,k,t])=>link(r,I(k,17)+t,'navhome '+(current.split('/')[0]===r?'active':''))).join('');
 const a=nav.querySelector('.subnav .active')||nav.querySelector('.current .modrow,.navhome.active');
if(a)a.setAttribute('aria-current','page');
 if(previous){
  rail.scrollTop=scroll;
  const row=currentRow();
  if(row && offset!==null && offset>=0 && offset<rail.clientHeight){
   rail.scrollTop+=row.getBoundingClientRect().top-rail.getBoundingClientRect().top-offset;
  }
 }else if(a){
  // On a direct link, reveal the lesson without scrolling the document.
  const d=a.getBoundingClientRect().bottom-rail.getBoundingClientRect().bottom;
  if(d>0)rail.scrollTop+=d+90;
 }
}
const tabs=()=>`<nav class="tabs" aria-label="Sections">${[['corso','tiles','Parcours'],['manuale','book','Manuel'],['laboratorio','flask','Laboratoire'],['video','video','Vidéos'],['allegati','download','Téléchargements'],['archivio','list','Index']].map(([v,k,t])=>link(v,I(k,17)+t,current.split('/')[0]===v?'on':'')).join('')}</nav>`;
const share=()=>`<button class="btn compact" data-action="share" aria-label="Copier le lien">${I('copy',16)}<span>Copier le lien</span></button>`;
const trail=(r='corso',txt='Vue d’ensemble')=>`<div class="between trail">${link(r,I('left',17)+e(txt),'back')}${share()}</div>`;
const label=t=>`<div class="eyebrow"><span></span>${e(t)}</div>`;
const img=(id,cls='')=>`<img loading="lazy" decoding="async" class="${cls}" alt="" src="${P[id].cover}">`;
const cards=()=>`<div class="cards">${mods.map((m,j)=>link('modulo/'+(j+1),`<div class="cardimg"><img loading="lazy" decoding="async" src="${m.pic}" alt=""><span>Module ${num(j+1)}</span></div><div class="cardbody"><div class="between"><div class="count">${I('book',15)} ${m.ids.length} Leçons</div>${progress(m)?`<small>${progress(m)}/${m.ids.length} ✓</small>`:''}</div><h3>${e(m.name)}</h3><p>${e(m.desc)}</p><span class="go">Explorer ${I('right',16)}</span></div>`,'card')).join('')}</div>`;
function home(){
 let resume=data.last&&P[data.last]?.module>=0?data.last:0;
 if(done.has(resume))resume=ids.find(i=>!done.has(i))||0;
 return `<section class="hero"><img class="heroimg" src="${ORO.hero}" fetchpriority="high" alt=""><div>${label('Cours interactif')}<h1>Or et <em>argent</em></h1><p>Une alliance poinçonnée 333. Une pièce frappée à une date impossible. Apprenez à tester les métaux précieux et à comprendre leur valeur à partir de cas réels.</p><div class="row">${link(route(resume||ids[0]),(resume?'Reprendre le cours':'Commencer le cours')+I('right',18),'btn gold')}${link('manuale',I('book',18)+'Consulter le manuel','btn glass')}</div></div></section>${tabs()}${quickLinks()}<div class="between rowtitle"><h2>Programme</h2><span>${mods.length} Modules <i>·</i> ${ids.length} Leçons</span></div>${cards()}<p class="historyline">Ces articles de Mondiversi incluent des observations et des exemples de 2023-2026. ${link(route(16797),"Disclaimer")}</p>`
}
const duration=p=>`<small>${p.mins} min${p.videos?' · Vidéos':''}${p.docs?' · Les attaches':''}</small>`;
const list=arr=>`<div class="lessons">${arr.map((id,j)=>link(route(id),`<div class="thumb">${img(id)}</div><div><small>Module ${num(P[id].module+1)} · Leçon ${num(mods[P[id].module].ids.indexOf(id)+1)}</small><b>${e(P[id].title)}</b>${duration(P[id])}</div><span class="tail ${done.has(id)?'checked':''}">${I(done.has(id)?'check':'next')}</span>`,'lessonrow')).join('')}</div>`;
function section(i){const m=mods[i];return trail()+`<section class="sectionIntro">${label('Module '+num(i+1)+' · '+m.ids.length+' Leçons')}<h1>${e(m.name)}</h1><p>${e(m.desc)}</p><div class="row">${link(route(m.ids.find(id=>!done.has(id))||m.ids[0]),(progress(m)?'Résumé':'Démarrage du module')+I('right',16),'btn gold')}${link('laboratorio/'+m.lab,I('flask',17)+labs[m.lab][0],'btn')}</div></section>`+list(m.ids)+link('quiz/'+(i+1),I('quiz')+'Module de révision '+num(i+1)+I('right'),'nextstep')+guideList(i)}

const unitLink=(p,u,txt,cls='')=>link(route(p.id)+'/'+u.a,txt||e(u.t),cls);
function article(p){
 if(p.manual)return manualArticle(p);
 if(p.id===16797)return `<article class="reader">${trail()}<h1>Disclaimer de l’auteur</h1><div class="prose">${p.body}</div></article>`;
 const i=ids.indexOf(p.id),mi=p.module,m=mods[mi],last=p.id===m.ids.at(-1),q=m.ids.indexOf(p.id);
 const refs=p.links.map(([id,a])=>{let v=P[id],u=v.units.find(x=>x.a===a);return link(route(id)+(a?'/'+a:''),`<span>${e(u?.t||v.title)}</span>${I('right',16)}`)}).join('');
 return `<article class="reader feature">${trail('modulo/'+(mi+1),m.name)}<div class="lead"><div>${label('Module '+num(mi+1)+' · Leçon '+num(q+1))}<h1>${e(p.title)}</h1><div class="metadata"><span>${I('clock',15)} ${p.mins} Lire le</span><button data-action="notes" class="back">${I('doc',16)} Notes</button></div></div><a href="${p.cover}" class="cover magnify" data-zoom aria-label="Couverture plus large">${img(p.id)}</a></div>
 ${opening(p)}
 <div class="prose">${p.body}</div>
 <section class="practical" id="note">${label(i===ids.length-1?'Votre dernière feuille de travail':'Votre tour')}<h2>${e(p.task)}</h2>${link('laboratorio/'+p.lab,I('flask',16)+labs[p.lab][0],'back')}<div class="note">${notepad('p'+p.id,'Notes')}</div></section>
 <div class="end"><button type="button" class="btn ${done.has(p.id)?'complete':'gold'}" data-action="done" aria-pressed="${done.has(p.id)}">${I('check')}${done.has(p.id)?'Leçon terminée':'Marquer comme terminée'}</button>${link('quiz/'+(mi+1),I('quiz')+'Révision','btn')}</div>
 <div class="between turn">${i?link(route(ids[i-1]),I('left',18)+'Précédent','back'):link('corso',I('left',18)+'Vue d’ensemble','back')}${last?link('quiz/'+(mi+1),'Module quiz'+I('right',18),'back'):link(route(ids[i+1]),'Suivant'+I('right',18),'back')}</div>
 <section class="crossrefs"><h2>Thèmes liés</h2>${refs}</section>
 <p class="historyline">Les articles datés reflètent les expériences et les vues de l’auteur.Les prix et les références juridiques sont historiques. ${link(route(16797),"Disclaimer")}</p></article><button class="totop" type="button" data-action="up" aria-label="Haut de page">↑</button>`
}

const notepad=(key,title)=>`<label class="noteinput">${e(title)}<textarea data-note="${key}" rows="3" placeholder="Écrivez vos observations ici…">${e(notes[key]||'')}</textarea></label><small>${ls?'Enregistré automatiquement dans ce navigateur.':'Les notes temporaires. Copiez-les avant de partir.'}</small>`;
function quiz(i){
 const m=mods[i],attempt=answers[i]||{},score=m.quiz.filter((q,j)=>q[2]===attempt[j]).length;
 return `<article class="reader">${trail('modulo/'+(i+1),m.name)}${label('Module de révision '+num(i+1))}<h1>Testez vos connaissances</h1><p>Trois questions sur «${e(m.name)}Réviser les explications et essayer à nouveau aussi souvent que vous le souhaitez.</p>
 ${m.quiz.map(([q,options,correct,why],j)=>`<section class="question"><h2>${j+1}. ${e(q)}</h2>${options.map((opt,n)=>`<button data-q="${j}" data-answer="${n}" aria-pressed="${attempt[j]===n}" class="choice ${attempt[j]===n?(n===correct?'yes':'no'):''}"><b>${'ABC'[n]}</b>${e(opt)}</button>`).join('')}<div class="feedback" aria-live="polite">${j in attempt?`<strong>${attempt[j]===correct?'juste à .':'Essayez à nouveau.'}</strong> ${e(why)}`:''}</div></section>`).join('')}
 <div class="between"><strong>Réponse correcte · ${score}/${m.quiz.length}</strong><button class="btn" data-action="retry">Résumé quiz</button></div>
 <div class="note">${notepad('q'+i,m.prompt)}</div><div class="turn between">${link('laboratorio/'+m.lab,I('flask')+'Laboratoire','back')}${mods[i+1]?link('modulo/'+(i+2),'Module suivant'+I('right'),'btn gold'):link('corso','Retour au cours','btn gold')}</div></article>`
}


const topics=ORO.topics,readingIds=[...new Set([...ids,...topics.flatMap(t=>t.ids)])];
function quickLinks(){
 return '<nav class="shortcuts" aria-label="Rapide gauche">'+[
 [100031,'coin','Vérifier une pièce'],[100032,'scale','Vérifier un lingot'],[8516,'list','Tous les tests'],
 [344,'flask','Outils et impression 3D'],[517,'book','Achat et conservation'],[100019,'chart','Prix et rendements']
 ].map(([i,k,t])=>link(route(i),I(k,18)+t+I('next',14))).join('')+'</nav>'
}
function guideList(i){
 const refs=topics[i].ids.filter(n=>!mods[i].ids.includes(n));
 return `<section class="booklist"><div class="between"><h2>Lire plus</h2>${link('manuale/'+(i+1),'Manuel '+I('right',16),'back')}</div>${directory(refs)}</section>`
}
function directory(arr){
 return `<div class="listingGrid">${arr.map(n=>link(route(n),`<span>${e(P[n].title)}<small>${P[n].units.length>1?P[n].units.length+' Sections · ':''}${P[n].mins} min${P[n].docs?' · Téléchargements':''}${P[n].videos?' · Vidéos':''}</small></span>${I('next',15)}`,'indexRow')).join('')}</div>`
}
function manualIndex(v){
 let selection=topics[+v-1]?+v-1:-1;
 return `<div class="catalogTools"><input id="findTitle" type="search" aria-label="Filtre de manuel" placeholder="Rechercher par titre ou sujet"><select id="topic" aria-label="Chapitre du manuel"><option value="-1">Tous les chapitres</option>${topics.map((t,i)=>`<option value="${i}" ${i===selection?'selected':''}>${num(i+1)} · ${e(t.title)}</option>`).join('')}</select></div><div id="catalog"></div>`
}
function showCatalog(){
 let arr=terms($('findTitle').value),t=+$('topic').value;
 let out=topics.map((chapter,j)=>{
 if(t!==-1&&t!==j)return '';
 let rows=chapter.ids.filter(n=>{
 let p=P[n],hay=fold([p.title,p.desc,p.units.map(u=>u.t+' '+u.tags).join(' ')].join(' '));
 return arr.every(word=>hay.includes(word))
 });
 return rows.length?`<section class="booklist">${label('Chapitre '+num(j+1))}<h2>${e(chapter.title)}</h2>${directory(rows)}</section>`:''
 }).join('');
 $('catalog').innerHTML=out||'<p>Aucun titre correspondant. Essayez un seul mot ou recherchez le texte complet.</p>';
}
function downloads(){
 const boxes=['Tableaux de mesure','Accessoires pour l’impression 3D','Prix, retour et comparaisons'];
 return `<div class="booklist">${boxes.map((t,k)=>`<h2>${t}</h2><div class="resGrid">${docs.filter(d=>d.kind===k).map(d=>`<div class="fileRow"><a target="_blank" rel="noopener noreferrer" href="${e(d.path)}">${I('download',20)}<b>${e(d.name)}</b><small>${e(d.fmt)}</small></a>${link(route(d.src)+(d.anchor?'/'+d.anchor:''),'Lire l’explication '+I('next',14),'back')}</div>`).join('')}</div>`).join('')}<h2>Fiches de travail à remplir et à imprimer</h2><div class="shelf">${[100031,100032].map(n=>link(route(n)+'/scheda',n===100031?'Fiche de contrôle · Pièce':'Fiche de contrôle · Lingot')).join('')}</div></div>`
}
function manualArticle(p){
 let j=p.module,t=topics[j],k=t.ids.indexOf(p.id),adj=t.ids[k+1];
 return `<article class="reader feature fulltopic">${trail('manuale/'+(j+1),t.title)}<div class="lead"><div>${label('Manuel · '+num(j+1))}<h1>${e(p.title)}</h1><div class="metadata"><span>${I('clock',15)} ${p.mins} min</span><button data-action="notes" class="back">${I('doc',16)} Notes</button></div></div><a href="${p.cover}" class="cover magnify" data-zoom aria-label="Couverture plus large">${img(p.id)}</a></div>
 ${opening(p)}
 <div class="prose">${p.body}</div>
 <div class="note manualnote" id="note">${notepad('p'+p.id,'Notes')}</div>
 <div class="turn between">${link('manuale/'+(j+1),I('left',16)+'Chapitre Contenu','back')}${adj?link(route(adj),'Article suivant'+I('right',16),'back'):link('manuale','Manuel'+I('right',16),'back')}</div>
 <section class="crossrefs"><h2>Dans le cours</h2>${p.related.map(id=>link(route(id),`<span>${e(P[id].title)}</span>${I('right',16)}`)).join('')}</section>
 <p class="historyline">Mondiversi · ${link(route(16797),'Disclaimer')}</p></article><button class="totop" type="button" data-action="up" aria-label="Haut de page">↑</button>`
}
function opening(p){
 let by=p.mod?`<p class="sourcedate">Mondiversi · ${date(p.mod)}${p.context?' · '+e(p.context):''}</p>`:'';
 let jump=p.units.length>1?`<nav class="itinerary ${p.units.length>5?'wideIndex':''}" aria-label="Jouer à une section">${p.units.map((u,j)=>unitLink(p,u,`<span>${num(j+1)}</span>${e(u.t)}`)).join('')}</nav>`:'';
 let bar=p.module===1?`<nav class="testNav" aria-label="Testé">${['outils','8 essais','Pièce','Lingot','Tableaux et physique','Laboratoire'].map((nm,i)=>link(route(mods[1].ids[i]),nm,p.id===mods[1].ids[i]?'here':'')).join('')}</nav>`:'';
 return bar+(p.desc?'<p class="opening">'+e(p.desc)+'</p>':'')+by+jump
}
function sheetSetup(){
 let box=main.querySelector('.log');if(!box)return;
 let key='gold-misure-1-'+box.dataset.kind,fields=[...box.querySelectorAll('[data-log]')],state=box.querySelector('.logState'),q=k=>fields.find(f=>f.dataset.log===k);
 let check=f=>f.type==='checkbox',value=f=>check(f)?f.checked:f.value;
 let init={};try{init=JSON.parse(ls?.getItem(key)||'{}')||{}}catch{}
 function fill(data){
 for(let f of fields)if(check(f))f.checked=!!data[f.dataset.log];else f.value=data[f.dataset.log]??''
 }
 function number(s){s=s.normalize('NFKC').trim().replace(/[٠-٩۰-۹०-९]/g,c=>String(c.charCodeAt(0)-(c<='٩'?1632:c<='۹'?1776:2406))).replace('٫','.');if(!/^(?:\d+(?:[,.]\d*)?|[,.]\d+)$/.test(s)||!(+s.replace(',','.')>0))return null;return +s.replace(',','.')}
 function update(){
 let locked=!!q('sealed')?.checked,invalid=false;
 if(q('sealed'))box.querySelector('[data-sealnote]').hidden=!locked;
 for(let cell of box.querySelectorAll('[data-delta]')){
 let j=cell.dataset.delta,a=q('ref'+j),b=q('obs'+j);
 b.disabled=locked;let x=number(a.value),y=number(b.value);
 for(let f of [a,b]){
 let bad=!f.disabled&&f.value.trim()!==''&&number(f.value)===null;f.setAttribute('aria-invalid',bad?'true':'false');invalid=invalid||bad
 }
 cell.textContent=locked||x===null||y===null?'—':(y-x).toLocaleString('fr',{maximumFractionDigits:8,signDisplay:'exceptZero'});
 }
 box.querySelector('[data-nchecks]').textContent=fields.filter(f=>check(f)&&f!==q('sealed')&&f.checked).length+' / 4';
 let saved=false;
 try{if(ls){ls.setItem(key,JSON.stringify(Object.fromEntries(fields.map(f=>[f.dataset.log,value(f)]))));saved=true}}catch{}
 state.textContent=invalid?'Entrez des nombres positifs sans unités, par exemple 7,98.':saved?'Votre dernière feuille de calcul n’est enregistrée que dans ce navigateur.':'Fiche de travail temporaire. Imprimez-la ou téléchargez le CSV avant de partir.';
 for(let el of box.querySelectorAll('[data-paper],[data-csv]'))el.disabled=invalid;
 }
 fill(init);box.oninput=update;box.onchange=update;update();
 let val=f=>f.disabled?'':check(f)?(f.checked?'Oui':'Non'):f.value;
 function rows(){
 let r=[['Fiche de contrôle',box.dataset.kind==='moneta'?'Pièce':'Lingot'],['Élément',q('modello').value],['Source et date',q('fonte').value]];
 if(q('sealed'))r.push(['Sélectionné',val(q('sealed'))]);
 r.push(['Mesureur','Attendu','Mesuré','Écart']);
 for(let cell of box.querySelectorAll('[data-delta]')){
 let j=cell.dataset.delta;r.push([cell.parentElement.querySelector('b').textContent,val(q('ref'+j)),val(q('obs'+j)),cell.textContent])
 }
 for(let f of fields.filter(f=>check(f)&&f!==q('sealed')))r.push([f.parentElement.textContent,val(f)]);
 r.push(['Observations',q('osservazioni').value]);return r
 }
 box.querySelector('[data-csv]').onclick=()=>{
 const cells=v=>{let s=String(v);if(/^[\x00-\x20]*[=+@-]/.test(s)&&!/^[-+]?\d+([.,]\d+)?$/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};
 const raw='\ufeff'+rows().map(a=>a.map(cells).join(';')).join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([raw],{type:'text/csv;charset=utf-8'}));a.download='Mondiversi-'+box.dataset.kind+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 };
 box.querySelector('[data-paper]').onclick=()=>{
 let paper=document.createElement('section'),r=rows(),spec=q('sealed')?.checked;
 paper.id='paper';
 let start=spec===undefined?3:4,stop=start+(spec===undefined?4:5);
 paper.innerHTML=`<small>MONDIVERSI &nbsp; / &nbsp; Or et argent</small><h1>Testé · ${e(r[0][1])}</h1>${r.slice(1,start).map(x=>'<p><b>'+e(x[0])+'</b> '+e(x[1])+'</p>').join('')}<table>${r.slice(start,stop).map(x=>'<tr>'+x.map(s=>'<td>'+e(s)+'</td>').join('')+'</tr>').join('')}</table>${r.slice(stop,-1).map(x=>'<div>'+(x[1]==='Oui'?'☑':'☐')+' '+e(x[0])+'</div>').join('')}<h3>Observations et prochains tests</h3><div class="printText">${e(r.at(-1)[1])}</div><p>Ce fichier de travail ne certifie pas l’authenticité.</p>`;
 document.querySelector('#paper')?.remove();document.body.append(paper);document.body.classList.add('sheetPrint');
 function finish(){paper.remove();document.body.classList.remove('sheetPrint')}
 window.addEventListener('afterprint',finish,{once:true});window.print()
 };
 box.querySelector('[data-fresh]').onclick=()=>{if(confirm('Télécharger le CSV d’abord pour conserver vos mesures.')){fill({});update()}}
}

const sections=readingIds.flatMap(id=>P[id].units.map((u,j)=>({u,j,p:P[id]})));
const terms=q=>fold(q).trim().split(/\s+/).filter(Boolean);
function locate(q,only){
 const keys=terms(q),hits=[];
 for(let row of sections){
  let {p,j,u}=row;
  if(only&&!only.includes(p.id))continue;
  if(!row.full){
   const bits=p.body.split('<section class="lessonpart">');const part=(j===0?bits[0]:'')+(bits[j+1]||'').split('</section>')[0];
   row.heading=fold(u.t);row.main=fold(p.title+' '+mods[p.module].name+' '+u.t);
   row.labels=fold(u.notes.join(' ')+' '+u.tags);
   row.full=row.main+' '+row.labels+' '+fold(p.desc+' '+part.replace(/<[^>]*>/g,' ').replace(/&[a-z]+;/gi,' ').replace(/\s+/g,' '));
  }
  if(!keys.every(t=>row.full.includes(t)))continue;
  let rank=keys.reduce((s,t)=>s+(row.heading.includes(t)?12:row.main.includes(t)?7:row.labels.includes(t)?4:1),0);
  if(keys.length&&keys.every(t=>fold(p.title).includes(t))) rank+=6;
  if(keys.length&&[100031,100032,344,8516].includes(p.id)&&keys.every(t=>row.main.includes(t)))rank+=3;
  if(keys.length&&j===0&&fold(p.title).includes(fold(q.trim())))rank+=30;
  if(keys.length&&j===0&&[100031,100032,344,8516].includes(p.id)&&keys.every(t=>fold(p.title).includes(t)))rank+=16;
  let spot=keys.length&&!keys.every(t=>row.main.includes(t))?u.spots?.find(s=>keys.every(t=>fold(s[1]).includes(t))):null;
  hits.push({...row,rank,spot});
 }
 return hits.sort((a,b)=>b.rank-a.rank)
}
const rowResult=({u,p,j,spot})=>unitLink(p,spot?{a:spot[0]}:u,`<span><small>${num(p.module+1)} · ${e(p.title)}</small><b>${e(spot?spot[1]:u.t)}</b>${spot?`<small>Notebook · ${e(u.t)}</small>`:""}</span>${I('next',16)}`,'sectionhit');

const heads={manuale:['Manuel','Trouvez un article complet ou parcourez par chapitre. Chaque article renvoie à des leçons connexes.'],video:['Vidéos et démonstrations','Les vidéos de la leçon.Lien ouvert sur YouTube.'],laboratorio:['Laboratoire','Choisissez une simulation et modifiez les valeurs pour voir comment elles affectent le résultat.'],allegati:['Ressources et téléchargements','Télécharger les feuilles de calcul ODS et les modèles d’origine pour l’impression 3D. Chaque fichier contient des liens vers ses instructions.'],archivio:['Indice de sujet','Vous pouvez également rechercher les titres du manuel et des images.'],appunti:['Notes','Vos notes de leçon et de quiz sont stockées dans ce navigateur.']};
function page(k,v){
 if(k==='laboratorio'&&labs[v]){
 const [t,d,id]=labs[v];
 return `<article class="reader labpage">${trail('laboratorio','Laboratoire')}${label('Laboratoire interactif')}<h1>${t}</h1><p>${d}</p><form id="lab"></form>${v==='storia'?'<a class="download" href="https://www.mondiversi.me/files/Gold%20&%20Precious/Precious%20Metals%20Price%20History.ods" target="_blank" rel="noopener noreferrer">↓ Données historiques originales (.ods)</a>':''}<div class="over">Lecture liée</div>${list([id])}</article>`
 }
 const [t,d]=heads[k];
 const first=tabs()+`<section class="sectionIntro"><div class="between"><h1>${t}</h1>${share()}</div><p>${d}</p></section>`;
 if(k==='laboratorio')return first+link(route(100034),'Laboratoire d’essai, mesures, vidéos et feuilles de calcul '+I('right',17),'nextstep labJump')+`<div class="toolgrid">${Object.entries(labs).map(([v,[t,d,id,ic]])=>link(k+'/'+v,`<div class="between">${I(ic,28)}${I('right',17)}</div><h2>${t}</h2><p>${d}</p>`,'tool')).join('')}</div>`;
 if(k==='allegati')return first+downloads();
 if(k==='manuale')return first+manualIndex(v);
 if(k==='video')return first+`<div class="cards">${videos.map((v,j)=>`<div class="card film"><a href="${e(v.url)}" target="_blank" rel="noopener noreferrer" aria-label="Regardez sur YouTube · ${e(v.title)}"><div class="cardimg"><img loading="lazy" alt="" src="${v.pic}"><b>▶</b></div><div class="cardbody"><small>Vidéos ${num(j+1)} · YouTube ↗</small><h3>${e(v.title)}</h3></div></a>${link(route(v.id)+(v.section?'/'+v.section:''),'Apri la Section '+I('right',16),'go')}</div>`).join('')}</div>`;
 if(k==='appunti')return first+(Object.keys(notes).some(key=>notes[key])?Object.keys(notes).filter(key=>notes[key]).map(key=>{
 let v=+key.slice(1),isQ=key[0]==='q';
 return `<div class="note">${link(isQ?'quiz/'+(v+1):route(v),isQ?'Révision · '+e(mods[v].name):e(P[v].title),'back')}${notepad(key,isQ?mods[v].prompt:'Notes')}</div>`
 }).join(''):'<p class="empty">Vous pouvez écrire vos premières notes à la fin d’une leçon.</p>');

 return first+`<div class="filters"><input id="filter" type="search" placeholder="Essayez le ratio, Densité, ratio…" aria-label="Recherche par thème"><select id="group" aria-label="Filtre par module"><option value="all">Tous les modules</option><option value="done">Les leçons terminées</option>${mods.map((m,i)=>`<option value="${i}">${e(m.name)}</option>`).join('')}</select><select id="order" aria-label="Noir par"><option value="course">Parcours</option><option value="name">Titre A-Z</option></select></div><div id="archive"></div>`
}
function filter(){
 const q=$('filter').value,v=$('group').value,s=$('order').value;
 let arr=locate(q,v==='done'?ids.filter(id=>done.has(id)):v==='all'?readingIds:readingIds.filter(i=>P[i].module===+v));
 if(s==='name')arr.sort((a,b)=>a.u.t.localeCompare(b.u.t,'fr'));
 $('archive').innerHTML=`<p class="hint">${arr.length} ${arr.length===1?'Section':'Sections'}</p>`+(arr.length?'<div class="lessons">'+arr.map(rowResult).join('')+'</div>':'<p>Pas de résultat, essayez un autre mot.</p>')
}

function readUrl(){
 let hash=location.hash.substring(1),file=location.pathname.split('/').at(-1).replace(/\.html$/,'');
 if(bySlug[file])return 'lezione/'+file+(hash?'/'+hash:'');
 return goldLanguage.decodeRoute(hash)||'corso'
}
function render(r,y=0){
 let [k,v,a]=r.split('/');
 if(k==='lezione'&&a&&Object.hasOwn(ORO.redirects,v+'/'+a))return render(ORO.redirects[v+'/'+a],y);
 if(k==='lezione'&&Object.hasOwn(ORO.old,v)){let t=ORO.old[v];return render(t[a]||t[''],y)}
 if((k==='lezione'&&!bySlug[v])||(['modulo','quiz'].includes(k)&&!mods[+v-1])||(!Object.hasOwn(heads,k)&&!['modulo','quiz','lezione','corso'].includes(k))||(k==='laboratorio'&&v&&!Object.hasOwn(labs,v)))return render('corso',0);
 current=r;selected=k==='lezione'?bySlug[v]:null;
 mod=selected?selected.module:['modulo','quiz'].includes(k)?+v-1:-1;
 if(selected&&!selected.manual&&mod>=0){data.last=selected.id;save()}
 if(selected)main.innerHTML=article(selected);
 else if(k==='corso')main.innerHTML=home();
 else if(k==='modulo')main.innerHTML=section(mod);
 else if(k==='quiz')main.innerHTML=quiz(mod);
 else main.innerHTML=page(k,v);
 document.title=(selected?.title||(k==='corso'?'Or et argent · Cours interactif':mod>=0?mods[mod].name:(k==='laboratorio'&&v?labs[v][0]:heads[k][0])))+' · Mondiversi';
 const canon=url(current,true);
 const original=document.getElementById('original');
 if(original)original.href=window.goldLanguage.resolve('it',current,root);
 const stable=canon.split('#')[0];
 for(const link of document.querySelectorAll('link[hreflang]')){
  let key=link.hreflang.split('-')[0];
  if(key==='x')key='en';
  link.href=new URL('../'+key+'/'+new URL(stable).pathname.split('/').pop(),stable).href;
 }
 document.querySelector('[rel=canonical]').href=canon.split('#')[0];

 if(k==='manuale'){$('findTitle').oninput=showCatalog;$('topic').onchange=showCatalog;showCatalog()}
 if(selected)sheetSetup();
 if(k==='archivio'){$('filter').oninput=filter;$('group').onchange=$('order').onchange=filter;filter()}
 if(k==='laboratorio'&&v)window.mountLab(v);
 ensureTab();
 main.querySelectorAll('.lessonpart h2[id]').forEach(x=>{let b=document.createElement('button');b.innerHTML=I('copy',16);b.dataset.section=x.id;b.className='sectioncopy';b.title='Copier le lien vers cette section';b.setAttribute('aria-label',b.title);x.appendChild(b)});
 refreshSide();
 main.focus({preventScroll:true});
 if(a&&selected){let id;try{id=decodeURIComponent(a)}catch{id=''}
 let el=$(id);if(el&&main.contains(el)){el.closest('details')?.setAttribute('open','');el.scrollIntoView({block:'start'});return}}
 scrollTo(0,y||0);
}
function visit(r){
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());drawer(false);
 if(r===current){if(r.split('/').length<3)scrollTo(0,0);else {const dest=$(r.split('/')[2]);dest?.closest('details')?.setAttribute('open','');dest?.scrollIntoView()}return}
 try{history.replaceState({y:scrollY},'',location.href);history.pushState({y:0},'',url(r))}catch{location.href=url(r);return}
 render(r)
}
if('scrollRestoration'in history)history.scrollRestoration='manual';
addEventListener('popstate',e=>{drawer(false);render(readUrl(),e.state?.y||0)});
addEventListener('hashchange',()=>{if(current!==readUrl())render(readUrl())});

function renderResults(){
 let q=$('query').value.trim(),hits=q?locate(q):[100031,100032,344,8516,13690,517,100019].map(n=>sections.find(s=>s.p.id===n));
 const matched=readingIds.filter(id=>!q?[100031,100032,344,8516,13690,517,100019].includes(id):terms(q).length>0&&terms(q).every(t=>fold(P[id].title).includes(t))).sort((a,b)=>{
 const weight=id=>(fold(P[id].title).includes(fold(q))?6:0)+([100031,100032,344,8516].includes(id)?3:0);
 return weight(b)-weight(a)
 }).slice(0,7);
 const direct=matched.length?'<div class="over">'+(q?'Articles complets':'Présenté')+'</div>'+matched.map(id=>link(route(id),`<span><small>${e(mods[P[id].module].name)}</small><b>${e(P[id].title)}</b></span>${I('next',16)}`,'sectionhit')).join(''):'';
 $('results').innerHTML=direct+(q?'<div class="over">'+hits.length+' Sections</div>'+hits.map(rowResult).join(''):'')+(hits.length?'':'<p>Essayez de rechercher « lingot » ou « Densité ».</p>')
}
function search(){drawer(false);$('query').value='';renderResults();$('searchBox').showModal();$('query').focus()}
$('searchOpen').onclick=search;$('query').oninput=renderResults;
$('query').onkeydown=ev=>{if(ev.key==='Enter')$('results').querySelector('a')?.click();if(ev.key==='ArrowDown'){ev.preventDefault();$('results').querySelector('a')?.focus()}};
$('reset').onclick=()=>$('confirm').showModal();
async function copy(r){
 const s=url(r,true);
 try{await navigator.clipboard.writeText(s);message('Link copie')}catch{prompt('Copier le lien de la leçon',s)}
}
let group=[],pos=0;
function zoom(i){
 pos=(i+group.length)%group.length;
 let a=group[pos],img=a.querySelector('img'),t=$('imageArea');t.classList.remove('full');
 t.innerHTML=`<img src="${e(a.getAttribute('href'))}" alt="${e(img.alt)}">`;
 $('counter').textContent=(pos+1)+' / '+group.length;
 $('photo').querySelectorAll('[data-action$="img"]').forEach(b=>b.disabled=group.length<2);
 if(!$('photo').open)$('photo').showModal()
}
document.addEventListener('input',ev=>{let el=ev.target;if(el.dataset.note){notes[el.dataset.note]=el.value;save()}});
document.addEventListener('click',ev=>{
 let el=ev.target.closest('a,button,dialog');if(!el)return;
 if(el.tagName==='DIALOG'){if(ev.target===el){let b=el.getBoundingClientRect();if(ev.clientX<b.left||ev.clientX>b.right||ev.clientY<b.top||ev.clientY>b.bottom)el.close()}return}
 if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
 const d=el.dataset;
 if(d.go){ev.preventDefault();visit(d.go);return}
 if('zoom'in d){ev.preventDefault();group=[...main.querySelectorAll('[data-zoom]')].filter(x=>x.getClientRects().length);zoom(group.indexOf(el));return}
 if('expand'in d){let box=$('group'+d.expand);box.hidden=!box.hidden;el.setAttribute('aria-expanded',!box.hidden);return}
 if(d.trial){
 const opened=$('lab'),closing=el.getAttribute('aria-expanded')==='true';
 if(opened){opened.parentElement.querySelector('.trialbutton').setAttribute('aria-expanded','false');opened.remove()}
 if(!closing){el.setAttribute('aria-expanded','true');el.insertAdjacentHTML('afterend','<form id="lab"></form>');mountLab(d.trial);
 const examples={31:{mass:7.98,pur:916.66667},1:{mass:6,pur:333},5:{mass:13.74,displaced:2},9:{mass:4.036,pur:916.67},10:{price:845},13:{gold:2400,silver:30},15:{gold:2400,silver:30},19:{start:2000,stop:2015},30:{mass:1.998,price:160,spot:80}};
 const vals=examples[selected.id-100000]||{};
 for(const [k,v]of Object.entries(vals)){let input=$('lab').elements[k];if(input){input.value=v;if(input.tagName==='INPUT')input.defaultValue=v;input.dispatchEvent(new Event(input.tagName==='INPUT'?'input':'change',{bubbles:true}))}}
 }
 if(el.getBoundingClientRect().top<80||el.getBoundingClientRect().top>innerHeight*.6)el.scrollIntoView({block:'start'});
 return
 }
 if(d.section){copy(route(selected.id)+'/'+encodeURIComponent(d.section));return}
 if('answer'in d){(answers[mod]??={})[+d.q]=+d.answer;save();let y=scrollY;main.innerHTML=quiz(mod);refreshSide();main.querySelector(`[data-q="${d.q}"][data-answer="${d.answer}"]`).focus({preventScroll:true});scrollTo(0,y);return}
 switch(d.action){
 case 'clear':done.clear();answers={};delete data.last;save();$('confirm').close();drawer(false);visit('corso');render('corso');message('Progrès de réinitialisation');break;
 case 'close':el.closest('dialog').close();break;
 case 'up':scrollTo(0,0);break;
 case 'share':copy(current);break;
 case 'previmg':zoom(pos-1);break;
 case 'nextimg':zoom(pos+1);break;
 case 'zoom':$('imageArea').classList.toggle('full');break;
 case 'notes':$('note').querySelector('textarea').focus();break;
 case 'retry':delete answers[mod];save();render(current);break;
 case 'done':{
 let id=selected.id,was=done.has(id);if(was)done.delete(id);else done.add(id);save();refreshSide();el.className='btn '+(was?'gold':'complete');el.setAttribute('aria-pressed',!was);el.innerHTML=I('check')+(was?'Marquer comme terminée':'Leçon terminée');message(was?'Leçon marquée comme incomplète':'Progrès mis à jour');break}
 }
});
$('imageArea').onclick=()=>$('imageArea').classList.toggle('full');
$('skip').onclick=ev=>{ev.preventDefault();main.focus()};
document.addEventListener('keydown',ev=>{
 if(ev.key==='Escape'&&$('side').classList.contains('open')&&!document.querySelector('dialog[open]'))$('closeNav').click();
 if($('photo').open){if(ev.key==='ArrowRight')zoom(pos+1);if(ev.key==='ArrowLeft')zoom(pos-1)}
 else if(ev.key==='/'&&!ev.ctrlKey&&!ev.metaKey&&!ev.altKey&&!document.querySelector('dialog[open]')&&!['INPUT','TEXTAREA','SELECT'].includes(ev.target.tagName)){ev.preventDefault();search()}
});
render(readUrl(),history.state?.y||0);
})();
