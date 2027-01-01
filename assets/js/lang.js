'use strict';
window.goldLanguage=(()=>{
 const supported=["ar","de","el","en","es","fa","fr","he","hi","id","it","ja","ko","nl","pl","pt","ru","sw","tr","zh"], pref='gold-locale-v4';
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

/* Mondiversi shared course controls */
(() => {
  const ui={"it":["Cerca nel corso","Lingua","Tema","Auto","Chiaro","Scuro","Lingua del browser","Nessun risultato","Chiudi","Epigenetica"],"en":["Search the course","Language","Theme","Auto","Light","Dark","Browser language","No results","Close","Epigenetics"],"es":["Buscar en el curso","Idioma","Tema","Auto","Claro","Oscuro","Idioma del navegador","Sin resultados","Cerrar","Epigenética"],"fr":["Rechercher dans le cours","Langue","Thème","Auto","Clair","Sombre","Langue du navigateur","Aucun résultat","Fermer","Épigénétique"],"de":["Kurs durchsuchen","Sprache","Design","Auto","Hell","Dunkel","Browsersprache","Keine Ergebnisse","Schließen","Epigenetik"],"pt":["Buscar no curso","Idioma","Tema","Auto","Claro","Escuro","Idioma do navegador","Nenhum resultado","Fechar","Epigenética"],"nl":["Zoek in de cursus","Taal","Thema","Auto","Licht","Donker","Taal van browser","Geen resultaten","Sluiten","Epigenetica"],"pl":["Szukaj w kursie","Język","Motyw","Auto","Jasny","Ciemny","Język przeglądarki","Brak wyników","Zamknij","Epigenetyka"],"ru":["Поиск по курсу","Язык","Тема","Авто","Светлая","Тёмная","Язык браузера","Нет результатов","Закрыть","Эпигенетика"],"el":["Αναζήτηση στο μάθημα","Γλώσσα","Θέμα","Αυτόματο","Φωτεινό","Σκούρο","Γλώσσα προγράμματος περιήγησης","Κανένα αποτέλεσμα","Κλείσιμο","Επιγενετική"],"tr":["Kursta ara","Dil","Tema","Otomatik","Açık","Koyu","Tarayıcı dili","Sonuç yok","Kapat","Epigenetik"],"zh":["搜索课程","语言","主题","自动","浅色","深色","浏览器语言","没有结果","关闭","表观遗传学"],"ja":["コース内を検索","言語","テーマ","自動","ライト","ダーク","ブラウザの言語","結果なし","閉じる","エピジェネティクス"],"ko":["강좌 검색","언어","테마","자동","라이트","다크","브라우저 언어","검색 결과 없음","닫기","후성유전학"],"ar":["ابحث في الدورة","اللغة","المظهر","تلقائي","فاتح","داكن","لغة المتصفح","لا توجد نتائج","إغلاق","علم التخلّق"],"he":["חיפוש בקורס","שפה","מראה","אוטומטי","בהיר","כהה","שפת הדפדפן","אין תוצאות","סגירה","אפיגנטיקה"],"fa":["جستجو در دوره","زبان","پوسته","خودکار","روشن","تیره","زبان مرورگر","نتیجه‌ای یافت نشد","بستن","اپی‌ژنتیک"],"hi":["पाठ्यक्रम में खोजें","भाषा","थीम","स्वचालित","हल्की","गहरी","ब्राउज़र की भाषा","कोई परिणाम नहीं","बंद करें","एपिजेनेटिक्स"],"id":["Cari dalam kursus","Bahasa","Tema","Otomatis","Terang","Gelap","Bahasa peramban","Tidak ada hasil","Tutup","Epigenetika"],"sw":["Tafuta kwenye kozi","Lugha","Mwonekano","Otomatiki","Angavu","Giza","Lugha ya kivinjari","Hakuna matokeo","Funga","Epijenetiki"]}, languages={"ar":"العربية","de":"Deutsch","el":"Ελληνικά","en":"English","es":"Español","fa":"فارسی","fr":"Français","he":"עברית","hi":"हिन्दी","id":"Bahasa Indonesia","it":"Italiano","ja":"日本語","ko":"한국어","nl":"Nederlands","pl":"Polski","pt":"Português","ru":"Русский","sw":"Kiswahili","tr":"Türkçe","zh":"简体中文"};
  const byId=id=>document.getElementById(id);
  const fromScript=new URL('../',document.currentScript.src);
  const paths={
    find:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
    globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
    auto:'M2 4h20v13H2zM8 21h8M12 17v4',
    light:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
    dark:'M20 15A9 9 0 0 1 9 3a9.3 9.3 0 1 0 11 12Z',
    down:'M6 9l6 6 6-6',close:'M5 5l14 14M19 5 5 19'
  };
  function icon(key){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
    const path=document.createElementNS(svg.namespaceURI,'path');
    path.setAttribute('d',paths[key]);svg.append(path);return svg
  }
  function make(tag,cls='',str=''){
    const el=document.createElement(tag);el.className=cls;el.textContent=str;return el
  }
  function local(){return document.documentElement.lang.split('-')[0]}
  function start(){
    const gold=!!byId('searchOpen'), clay=!!byId('themeLabel'), reader=!!document.querySelector('.reader-banner');
    const epi=reader||!!byId('languageSelect');
    if(!epi&&!gold&&!clay)return;
    const toolbar=reader?make('header'):document.querySelector('body>header');
    if(!toolbar)return;
    const oldTitle=reader?document.querySelector('.reader-banner a'):toolbar.querySelector('.coursename,.brandline,#brand');
    const name=oldTitle?.textContent;
    const logo=epi?'images/logo.svg':gold?'moneta.svg':'terracotta.svg';
    const brand=gold||clay?toolbar.querySelector('.brand'):make('a');
    brand.className='mv-home';brand.dir='ltr';
    const pic=make('img');pic.alt='';pic.width=pic.height=42;pic.src=new URL(logo,fromScript);
    brand.replaceChildren(pic,make('strong','','Mondiversi'));
    const title=make('a','mv-title',name);
    const tools=make('div','mv-tools');
    const menu=byId(gold?'openNav':'menu');
    const btn=epi?make('button'):byId(gold?'searchOpen':'search');
    btn.className='mv-find';btn.type='button';
    const btnText=make('span');
    btn.replaceChildren(icon('find'),btnText,make('kbd','','/'));
    const selects=reader?[make('select'),make('select')]:epi?[byId('languageSelect'),byId('themeSelect')]:[byId('lang'),byId('theme')];
    const [langs,themes]=selects;
    if(reader){
      langs.id='languageSelect';themes.id='themeSelect';
      themes.add(new Option('Auto','auto'));themes.add(new Option('Light','light'));themes.add(new Option('Dark','dark'));
      themes.value=window.epiTheme.get();
      themes.onchange=()=>window.epiTheme.set(themes.value);
      langs.onchange=()=>{
        let code=langs.value;
        try{localStorage.setItem('epigenetics-language',code)}catch{}
        if(code==='auto')code=(navigator.languages?.[0]||navigator.language||'en').split(/[-_]/)[0].toLowerCase();
        if(!languages[code])code='en';
        const target=new URL(location.href);
        target.pathname=target.pathname.replace(/\/[a-z]{2}\/([^/]*)$/,'/'+code+'/$1');
        if(target.hash.startsWith('#'+local()+'/'))target.hash='#'+code+target.hash.slice(3);
        location.assign(target);
      };
      document.querySelector('.reader-banner').hidden=true;
      document.body.prepend(toolbar);
    }
    const choice=langs.value;
    langs.replaceChildren(new Option('Auto','auto'));
    for(const [code,label] of Object.entries(languages)){
      const opt=new Option(label,code);opt.lang=code;opt.dir='auto';langs.add(opt)
    }
    langs.value=reader?local():choice;
    function control(el,key,tag){
      el.hidden=false;el.removeAttribute('tabindex');el.removeAttribute('aria-hidden');
      const box=make('label','mv-control mv-'+key);
      const face=make('span','code');face.setAttribute('aria-hidden','true');
      if(tag)face.id=tag;
      box.append(icon(key==='lang'?'globe':'auto'),face,icon('down'),el);
      return box;
    }
    const language=control(langs,'lang'),theme=control(themes,'theme',clay?'themeLabel':null);
    if(gold){
      const ti=make('span');ti.id='themeI';ti.hidden=true;theme.append(ti);
    }
    tools.append(btn,language,theme);
    const inner=make('div','mv-bar');
    if(menu){menu.classList.add('mv-menu');inner.append(menu)}
    inner.append(brand,title,tools);
    if(epi&&!reader){
      // The application updates its original settings nodes when a lesson changes.
      const legacy=make('div','mv-legacy');legacy.hidden=true;
      legacy.append(...toolbar.childNodes);toolbar.append(inner,legacy);
    }else toolbar.replaceChildren(inner);
    toolbar.classList.add('mv-header',gold?'mv-gold':clay?'mv-clay':'mv-epi');
    function paint(){
      const code=local(), word=ui[code]||ui.en;
      if(epi){
        title.textContent=word[9];
        brand.href=reader?'../'+code+'/index.html':'#'+code+'/introduction';
      }
      title.href=brand.href;
      btnText.textContent=word[0];btn.setAttribute('aria-label',word[0]);btn.title=word[0]+' (/)';
      langs.setAttribute('aria-label',word[1]);themes.setAttribute('aria-label',word[2]);
      langs.options[0].textContent=word[6];
      for(const choice of themes.options)choice.textContent=word[choice.value==='dark'?5:choice.value==='light'?4:3];
      language.querySelector('.code').textContent=code.toUpperCase();
      theme.querySelector('.code').textContent=themes.selectedOptions[0]?.textContent||word[3];
      theme.firstElementChild.replaceWith(icon(['light','dark'].includes(themes.value)?themes.value:'auto'));
      langs.title=word[1]+' · '+languages[code];themes.title=word[2]+' · '+theme.querySelector('.code').textContent;
    }
    paint();themes.addEventListener('change',()=>queueMicrotask(paint));
    window.addEventListener('pageshow',()=>queueMicrotask(paint));
    if(epi){
      if(!reader)new MutationObserver(paint).observe(byId('languageFace11'),{childList:true});
      setupSearch(btn,reader);
    }
  }
  function setupSearch(btn,reader){
    const dialog=make('dialog','mv-dialog'),row=make('div','mv-query'),input=make('input'),close=make('button'),list=make('div','mv-results');
    input.type='search';input.autocomplete='off';close.type='button';close.append(icon('close'));
    row.append(icon('find'),input,close);dialog.append(row,list);document.body.append(dialog);
    const loaded={};window.mvCourseIndex={};
    function load(code){
      if(!loaded[code])loaded[code]=new Promise((resolve,reject)=>{
        const el=make('script');
        el.src=new URL('search/'+code+'.js',fromScript);
        el.onload=()=>resolve(window.mvCourseIndex[code]);
        el.onerror=()=>{delete loaded[code];reject()};
        document.head.append(el);
      });
      return loaded[code]
    }
    const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'').toLocaleLowerCase(local()).normalize('NFC');
    let serial=0;
    async function renderResults(){
      const id=++serial,code=local(),text=normalize(input.value.trim());
      let rows;
      try{rows=await load(code)}catch{
        rows=[...document.querySelectorAll('#nav button[data-index], #nav button[data-i]')].map(a=>[a.textContent,'','',a.dataset.index||a.dataset.i]);
        if(!rows.length){const a=make('a','',ui[code][9]);a.href=(reader?'../':'')+code+'/index.html';list.replaceChildren(a);return}
      }
      if(id!==serial)return;
      const terms=text.split(/\s+/).filter(Boolean);
      const output=[];
      for(const [name,url,body,chapter] of rows){
        const hay=normalize(name+' '+body);
        if(!terms.every(q=>hay.includes(q)))continue;
        const target=make('a'),caption=make('strong','',name);
        const offset=Math.max(0,normalize(body).indexOf(terms[0]||'')-42);
        const part=(offset?'…':'')+body.slice(offset,offset+146)+(body.length>offset+146?'…':'');
        target.href=reader?url:'#'+code+'/'+chapter;
        target.append(caption,make('small','',part));
        target.addEventListener('click',()=>dialog.close());
        output.push([normalize(name).includes(text)?0:1,target]);
      }
      list.replaceChildren(...output.sort((a,b)=>a[0]-b[0]).map(pair=>pair[1]));
      if(!output.length)list.textContent=ui[code][7];
      list.scrollTop=0;
    }
    btn.onclick=()=>{
      const word=ui[local()]||ui.en;
      dialog.setAttribute('aria-label',word[0]);input.placeholder=word[0];input.setAttribute('aria-label',word[0]);close.setAttribute('aria-label',word[8]);
      input.value='';list.textContent='…';dialog.showModal();input.focus();renderResults()
    };
    close.onclick=()=>dialog.close();
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
    input.oninput=renderResults;
    dialog.addEventListener('keydown',e=>{
      if(e.key==='Escape'){e.preventDefault();dialog.close();return}
      if(e.key==='Enter'&&e.target===input)list.querySelector('a')?.click();
      if(['ArrowDown','ArrowUp'].includes(e.key)){
        e.preventDefault();const links=[input,...list.querySelectorAll('a')];
        links[(links.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)+links.length)%links.length].focus()
      }
    });
    document.addEventListener('keydown',e=>{
      if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!document.querySelector('dialog[open]')&&!e.target.closest('input,textarea,select,[contenteditable]')){
        e.preventDefault();btn.click()
      }
    });
  }
  if(document.readyState==='complete')start();
  else document.addEventListener('DOMContentLoaded',start,{once:true});
})();

/* Sort and read the course tables. The original HTML also works without JS. */
(() => {
  function prepare(root){
    root.querySelectorAll('.md-data:not([data-enhanced])').forEach(table=>{
      table.dataset.enhanced='';
      const box=table.closest('.md-sheet'),header=box.querySelector('.md-kicker'),view=box.querySelector('.md-window');
      const group=document.createElement('span');
      group.className='md-switch';
      const total=document.createElement('span');
      total.className='md-count';total.textContent=table.tBodies[0].rows.length;
      const title=document.createElement('span');
      title.append(...header.childNodes);
      header.append(title,total,group);
      const cards=document.createElement('div');cards.className='md-cards';
      cards.hidden=true;view.append(cards);
      const columns=Array.from(table.tHead.rows[0].cells);
      for(const th of columns){
        const button=document.createElement('button');button.type='button';
        button.setAttribute('aria-label',table.dataset.order+' '+th.textContent.trim());
        button.append(...th.childNodes);th.append(button);
      }
      function display(useCards){
        if(useCards){
          const content=document.createDocumentFragment();
          for(const row of table.tBodies[0].rows){
            const entry=document.createElement('dl');
            Array.from(row.cells).forEach((cell,j)=>{
              const dt=document.createElement('dt'),dd=document.createElement('dd');
              dt.append(columns[j].querySelector('span').cloneNode(true));
              dd.append(...Array.from(cell.childNodes,el=>el.cloneNode(true)));
              entry.append(dt,dd);
            });
            content.append(entry);
          }
          cards.replaceChildren(content);
        }else cards.replaceChildren();
        table.hidden=useCards;cards.hidden=!useCards;
        for(const [j,item] of Array.from(group.children).entries())item.setAttribute('aria-pressed',String(!!j===useCards));
        view.scrollTo(0,0);
      }
      for(const [j,label] of [table.dataset.grid,table.dataset.cards].entries()){
        const btn=document.createElement('button');btn.type='button';btn.textContent=label;
        btn.addEventListener('click',()=>display(!!j));group.append(btn);
      }
      display(false);
    });
  }
  document.addEventListener('click',e=>{
    const button=e.target.closest('.md-data thead button');
    if(!button)return;
    const th=button.closest('th'),table=th.closest('table'),body=table.tBodies[0],ix=th.cellIndex;
    const sign=th.getAttribute('aria-sort')==='ascending'?-1:1;
    const collator=new Intl.Collator(document.documentElement.lang,{numeric:true,sensitivity:'base'});
    const sorted=Array.from(body.rows).map(row=>{
      const cell=row.cells[ix];
      return {row,value:cell.dataset.value??cell.textContent.trim()};
    }).sort((a,b)=>{
      if(!a.value||!b.value)return Number(!a.value)-Number(!b.value);
      return sign*(isFinite(a.value)&&isFinite(b.value)?Number(a.value)-Number(b.value):collator.compare(a.value,b.value))
    });
    table.querySelectorAll('th[aria-sort]').forEach(n=>n.removeAttribute('aria-sort'));
    th.setAttribute('aria-sort',sign===1?'ascending':'descending');
    body.append(...sorted.map(item=>item.row))
  });
  const bind=()=>{
    prepare(document);
    const main=document.querySelector('main');
    if(main)new MutationObserver(events=>{
      for(const event of events)for(const el of event.addedNodes)if(el.nodeType===1&&el.querySelector('table.md-data:not([data-enhanced])'))prepare(el);
    }).observe(main,{childList:true,subtree:true});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind);
  else bind();
})();
