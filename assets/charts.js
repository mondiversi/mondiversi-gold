/* Mondi Diversi · Charts. The source figures and captions remain in the page.
   Years denote recorded observations. Samples labelled ≈ were read from a picture,
   with gaps at occlusions. They are not a source of quotes or daily price history. */
(()=>{
'use strict';
const text={"it":["Originale","Stime lette dal grafico originale","Scegli un punto","Giorno","Valori riportati nella figura","Simulazione","Ordina","Scala logaritmica","Dati del foglio"],"en":["Original","Estimates read from the original chart","Select a point","Day","Values printed on the chart","Simulation","Sort","Log scale","Spreadsheet data"],"ar":["الأصل","تقديرات من الرسم الأصلي","اختر نقطة","اليوم","قيم مدونة في الرسم","محاكاة","ترتيب","مقياس لوغاريتمي","بيانات الجدول"],"de":["Original","Aus der Grafik abgelesene Näherungswerte","Punkt wählen","Tag","Beschriftete Werte","Simulation","Sortieren","Logarithmische Skala","Tabellendaten"],"el":["Πρωτότυπο","Εκτιμήσεις από το αρχικό γράφημα","Επιλέξτε σημείο","Ημέρα","Τιμές στο γράφημα","Προσομοίωση","Ταξινόμηση","Λογαριθμική κλίμακα","Δεδομένα φύλλου"],"es":["Original","Valores aproximados leídos del gráfico","Elige un punto","Día","Valores impresos en el gráfico","Simulación","Ordenar","Escala logarítmica","Datos de la hoja de cálculo"],"fa":["اصل","برآورد از نمودار اصلی","انتخاب نقطه","روز","مقادیر درج‌شده در نمودار","شبیه‌سازی","مرتب‌سازی","مقیاس لگاریتمی","داده‌های صفحه گسترده"],"fr":["Original","Estimations lues sur le graphique d’origine","Choisir un point","Jour","Valeurs inscrites sur le graphique","Simulation","Trier","Échelle logarithmique","Données du tableur"],"he":["מקור","אומדנים מהתרשים המקורי","בחירת נקודה","יום","ערכים שנכתבו בתרשים","הדמיה","מיון","סולם לוגריתמי","נתוני הגיליון"],"hi":["मूल","मूल ग्राफ़ से अनुमानित मान","बिंदु चुनें","दिन","ग्राफ़ पर दिए गए मान","सिमुलेशन","क्रम बदलें","लघुगणकीय पैमाना","स्प्रेडशीट के आँकड़े"],"id":["Asli","Perkiraan dari grafik asli","Pilih titik","Hari","Nilai yang tertera pada grafik","Simulasi","Urutkan","Skala logaritmik","Data lembar kerja"],"ja":["原図","原図から読み取った概算値","点を選択","日目","図に記載された値","シミュレーション","並べ替え","対数目盛","表計算データ"],"ko":["원본","원본 그래프에서 읽은 근삿값","지점 선택","일차","그래프에 표시된 값","시뮬레이션","정렬","로그 눈금","스프레드시트 데이터"],"nl":["Origineel","Schattingen uit de oorspronkelijke grafiek","Kies een punt","Dag","Vermelde waarden","Simulatie","Sorteren","Logaritmische schaal","Gegevens uit het rekenblad"],"pl":["Oryginał","Szacunki odczytane z oryginalnego wykresu","Wybierz punkt","Dzień","Wartości z etykiet","Symulacja","Sortuj","Skala logarytmiczna","Dane z arkusza"],"pt":["Original","Estimativas lidas no gráfico original","Selecione um ponto","Dia","Valores indicados no gráfico","Simulação","Ordenar","Escala logarítmica","Dados da planilha"],"ru":["Оригинал","Приблизительные значения с графика","Выберите точку","День","Значения с подписей","Моделирование","Сортировка","Логарифмическая шкала","Данные из таблицы"],"sw":["Asili","Makadirio kutoka kwenye grafu asili","Chagua nukta","Siku","Thamani zilizoandikwa kwenye grafu","Uigaji","Panga","Kipimo cha logariti","Data ya lahajedwali"],"tr":["Orijinal","Orijinal grafikten okunan tahmini değerler","Nokta seçin","Gün","Grafikte yazılı değerler","Simülasyon","Sırala","Logaritmik ölçek","Hesap tablosu verileri"],"zh":["原图","根据原图估读的近似值","选择数据点","天","图中标注的数值","模拟","排序","对数刻度","电子表格数据"]};
const index={"annual-returns-by-product":"rates","historical-gold-price":"history","historical-gold-price-since-1969":"history","gold-annual-returns-last-60-years":"rates","gold-annual-returns-so-far":"rates","gold-average-annual-returns":"rates","gold-price-money-supply":"money","silver-price-money-supply":"money","sp500-price-money-supply":"money","devaluation-itl-eur-chart":"money","gold-assets-1970":"corr","gold-assets-1980":"corr","gold-assets-1990":"corr","gold-assets-2000":"corr","gold-assets-2010":"corr","gold-assets-2020":"corr","sp500qqq100-01-01-2023-1":"leverage","sp500qqq100-01-01-2023":"leverage","sp500qqq100-07-08-2024":"leverage","sp500qqq100-10-07-2024":"leverage","sp500qqq100-18-02-2020":"leverage","sp500qqq100-19-11-2021":"leverage","sp500qqq100-21-03-2020":"leverage","sp500qqq100-c1max":"leverage","sp500qqq100-c1min":"leverage","sp500qqq100-c2max":"leverage","sp500qqq100-c2min":"leverage","gold-lev-02-16-2013-21-08-2016":"gold-lev","gold-lev-04-03-2021-2024":"gold-lev","gold-lev-07-03-2008-2024":"gold-lev","gold-lev-2009-2024":"gold-lev","gold-lev-2014-2024":"gold-lev","gold-lev-2019-2024":"gold-lev","gold-lev-2022-2024":"gold-lev","gold-lev-2024":"gold-lev","gold-lev-27-12-2013-2024":"gold-lev","gold-lev-29-05-2021-2024":"gold-lev","gold-lev-peak-02-10-2012-2024":"gold-lev","gold-lev-peak-06-08-2020-2024":"gold-lev","gold-lev-peak-08-03-2022-2024":"gold-lev","g-2001-2025":"returns","g-2022-2025":"returns","p-1998-2025":"returns","p-2005-2025":"returns","p-2020-2025":"returns","s-1992-2025":"returns","s-2010-2025":"returns","bitcoin-gold-1-year-rolling-correlation":"btc","bitcoin-gold-ratio-linear-all":"btc","bitcoin-gold-ratio-linear-last-5y":"btc","gold-silver-ratio":"archive","normalized-average-prices-gold-silver-1967":"archive","normalized-peak-prices-gold-silver-1967":"archive","weimar-gold":"archive"};
const base=new URL('.',document.currentScript.src);
const sources=new Map();
const fmt=(n,d=2,l)=>Number(n).toLocaleString(l,{maximumFractionDigits:d});
function element(type,cls,parent,content){
 const x=document.createElement(type); x.className=cls;
 if(content!=null)x.textContent=content;
 parent.append(x);return x;
}
function svg(tag,attrs,parent,content){
 const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const k in attrs)el.setAttribute(k,attrs[k]);
 if(content!=null)el.textContent=content;
 parent.append(el);return el;
}
function view(fig,img,data){
 const lang=document.documentElement.lang.split('-')[0];
 const [original,estimate,choose,day,label,simulation,sort,logarithm,ods]=text[lang]||text.en;
 const {rows,labels,kind,source,colors=['#16877c','#d2871d','#6d77d4','#ce526d','#61994e','#9d77c7']}=data;
 const approx=source==='plot',N=rows.length;
 const root=document.createElement('div');root.className='md-plot';root.dataset.source=source;
 const top=element('div','mp-top',root);
 const title=element('bdi','mp-title',top,data.title);
 title.dir='ltr';
 const tools=element('div','mp-tools',top);
 const foot=element('div','mp-foot',root);
 element('span','mp-method',foot,({ods,plot:'≈ '+estimate,label,fx:simulation})[source]);
 const open=element('a','mp-origin',foot,original+' ↗');open.target='_blank';open.rel='noopener';
 open.href=img.closest('a')?.href||img.src;
 function control(where,str,fn){
  const button=element('button','mp-control',where,str);button.type='button';
  button.addEventListener('click',fn);return button;
 }
 function value(n,j=0){
  if(n==null)return '—';
  const unit=data.units?.[j]??data.unit;
  const v=data.roundTo?Math.round(n/data.roundTo)*data.roundTo:n;
  const number=Math.abs(v)>=1e8?new Intl.NumberFormat(lang,{notation:'scientific',maximumSignificantDigits:2}).format(v):fmt(v,data.digits??2,lang);
  return (approx?'≈ ':'')+number+(unit==='%'?'%':unit?' '+unit:'');
 }
 const box=element('div','mp-box',root);box.dir='ltr';
 if(kind==='bar'){
  let az=false;
  const list=element('div','mp-list',box);
  function bars(){
   list.replaceChildren();let low=Math.min(0,...rows.map(r=>r[1])),high=Math.max(...rows.map(r=>r[1]));
   const order=az?rows.slice().sort((a,b)=>a[0].localeCompare(b[0],lang)):rows;
   for(const [name,n]of order){
    const row=element('div','mp-row',list);
    element('span','mp-name',row,name);
    let bg=element('div','mp-track',row), rect=element('div','mp-fill',bg);
    rect.style.width=Math.abs(n)*100/(high-low)+'%';rect.style.left=(Math.min(0,n)-low)*100/(high-low)+'%';
    rect.style.background=n<0?'#d35468':/XAU/.test(name)?'#cb8b1e':/Bond/.test(name)?'#5288c4':'#19877a';
    element('bdi','mp-amount',row,value(n));
   }
  }
  control(tools,sort+' ↓',e=>{az=!az;e.currentTarget.textContent=sort+(az?' A–Z':' ↓');bars()});bars();
 }else{
  const group=kind==='group',last=N-1;
  let log=!!data.log,active=labels.map((_,j)=>!data.split||j<data.split),selected=last;
  const marker=element('div','mp-marker',tools);marker.dir='auto';
  const scene=svg('svg',{class:'mp-scene',role:'img','aria-label':img.alt||data.title},box);
  const range=element('input','mp-range',box);
  Object.assign(range,{type:'range',min:0,max:last,step:1,value:last});range.setAttribute('aria-label',choose);
  const keys=element('div','mp-keys',box);
  const buttons=labels.map((n,j)=>{
   const button=control(keys,'',()=>{
    if(data.dual){active=labels.map((_,k)=>k===j);log=j===0;}
    else if(data.split){
     if(j===data.split)active=labels.map((_,k)=>k===j);
     else if(active[data.split])active=labels.map((_,k)=>k!==data.split);
     else if(!active[j]||active.filter(Boolean).length>1)active[j]=!active[j];
    }else if(active.filter(Boolean).length===1&&active[j])active.fill(true);
    else active[j]=!active[j];
    paint();
   });
   button.style.setProperty('--swatch',colors[j]);
   element('span','mp-key',button,n);element('bdi','mp-current',button);
   return button;
  });
  const pointName=k=>{
   if(data.period){
    const f=k/last,[a,b]=data.period.map(d=>Date.parse(d));
    const date=new Date(a+(b-a)*f);
    return date.toLocaleDateString(lang,{timeZone:'UTC',year:'numeric',month:(b-a)/86400000<3000?'short':undefined});
   }
   if(data.ticks){
    const t=data.ticks;let k0=0;
    while(k0<t.length-2&&t[k0+1][0]<k/last)k0++;
    const [a,b]=t[k0],[c,d]=t[k0+1];
    return Math.round(b+(d-b)*(k/last-a)/(c-a));
   }
   if(source==='fx')return ['zh','ja','ko'].includes(lang)?k+day:day+' '+k;
   return rows[k][0];
  };
  if(data.scale){
   const b=control(tools,'log',()=>{log=!log;b.setAttribute('aria-pressed',log);paint()});
   b.title=logarithm;b.setAttribute('aria-label',logarithm);b.setAttribute('aria-pressed',log);
  }
  let xAt,yAt,cursor,gridLeft=0,gridW=0,previous=0;
  function show(k){
   selected=k;range.value=k;
   marker.textContent=(approx&&data.period||data.ticks?'≈ ':'')+pointName(k);
   const desc=[];
   if(cursor)cursor.replaceChildren();
   if(cursor)svg('line',{x1:xAt(k),x2:xAt(k),y1:9,y2:199,stroke:'currentColor','stroke-width':1,'stroke-dasharray':'3 3',opacity:.65},cursor);
   buttons.forEach((b,j)=>{
    const v=rows[k][j+1],s=value(v,j);
    b.lastChild.textContent=active[j]?s:'';
    b.setAttribute('aria-pressed',active[j]);
    if(!active[j])return;
    desc.push(labels[j]+' '+s);
    if(cursor&&!group&&v!=null)svg('circle',{cx:xAt(k),cy:yAt(v),r:3.7,stroke:'white','stroke-width':1.4,fill:colors[j]},cursor);
   });
   range.setAttribute('aria-valuetext',marker.textContent+' · '+desc.join(', '));
  }
  function paint(){
   const w=Math.round(box.clientWidth);
   if(w<80)return;
   previous=w;
   const cols=labels.map((_,j)=>j).filter(j=>active[j]);
   const vals=rows.flatMap(r=>cols.map(j=>r[j+1])).filter(v=>v!=null);
   const mx=Math.max(...vals),mn=Math.min(...vals);
   const useLog=log&&mn>0;
   const trans=useLog?Math.log10:v=>v;

   const low=useLog?Math.floor(trans(mn)):Math.min(0,mn);
   const high=useLog?Math.ceil(trans(mx)):Math.max(0,mx);
   const h=Math.max(high-low,1e-8),lo=low<0&&!useLog?low-.03*h:low,hi=high>0&&!useLog?high+.03*h:high;
   const axis=n=>{
    if(useLog&&(n>5||n< -3))return '10'+String(n).split('').map(v=>v==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(v)]).join('');
    const v=useLog?Math.pow(10,n):n;
    if(useLog)return fmt(v,5,lang);
    if(v>=1e6||v!==0&&Math.abs(v)<.001)return v.toExponential(0).replace('e+','e');
    return fmt(v,h<.1?4:h<5?2:h<50?1:0,lang);
   };
   const ticks=useLog?Array.from({length:Math.floor(h/Math.ceil(h/5))+1},(_,k)=>low+Math.ceil(h/5)*k):Array.from({length:5},(_,k)=>low+h*k/4);
   if(!ticks.includes(high))ticks.push(high);
   gridLeft=10+Math.max(...ticks.map(v=>axis(v).length))*6.4;gridW=w-gridLeft-10;
   const ratio=k=>group?(k+.5)/N:(rows[k][0]-rows[0][0])/(rows[last][0]-rows[0][0]);
   xAt=k=>gridLeft+gridW*ratio(k);yAt=v=>199-186*(trans(v)-lo)/(hi-lo||1);
   scene.replaceChildren();scene.setAttribute('viewBox','0 0 '+w+' 226');
   for(const v of ticks){
    const y=199-186*(v-lo)/(hi-lo||1);
    svg('line',{x1:gridLeft,x2:w-10,y1:y,y2:y,stroke:'currentColor',opacity:.14},scene);
    svg('text',{x:gridLeft-7,y:y+3,'text-anchor':'end'},scene,axis(v));
   }
   if(lo<0&&hi>0&&!log)svg('line',{x1:gridLeft,x2:w-10,y1:yAt(0),y2:yAt(0),stroke:'currentColor',opacity:.5},scene);
   let right=-1,previousTick='';
   const endTick=String(pointName(last));
   for(let k=0;k<N;k++){
    const name=String(pointName(k)),len=name.length*6.3;
    if(name===previousTick||(k!==last&&name===endTick))continue;
    const x=Math.min(w-len/2-2,Math.max(len/2+1,xAt(k)));
    if(k&&k<last&&(x-len/2<right+14||x+len/2>w-endTick.length*6.5-20))continue;
    svg('text',{x,y:218,'text-anchor':'middle'},scene,name);previousTick=name;right=x+len/2;
   }
   for(const [i,j] of cols.entries()){
    if(group){
     const width=gridW/N*.82/cols.length;
     rows.forEach((r,k)=>{if(r[j+1]!=null)svg('rect',{x:xAt(k)+(i-cols.length/2)*width,y:yAt(r[j+1]),width:width*.88,height:Math.max(0,yAt(0)-yAt(r[j+1])),rx:1,fill:colors[j]},scene)});
    }else{
     let d='',prior=-50;
     rows.forEach((r,k)=>{
      if(r[j+1]==null)return;
      const x=xAt(k).toFixed(2),y=yAt(r[j+1]).toFixed(2);
      d+=(k-prior>(approx?4:1)?'M':'L')+x+','+y;
      if(rows.length<=35||approx&&k-prior>4)svg('circle',{cx:x,cy:y,r:rows.length<=35?2.3:1.2,fill:colors[j]},scene);
      prior=k;
     });
     svg('path',{d,fill:'none',stroke:colors[j],'stroke-width':N>80?1.8:2.25,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':labels[j].startsWith('Ø')||source==='fx'&&j===2?'5 4':'none'},scene);
    }
   }
   cursor=svg('g',{},scene);
   show(selected);
  }
  function move(e){
   if(!xAt)return;const x=e.clientX-scene.getBoundingClientRect().left;
   let k=0;for(let i=1;i<N;i++)if(Math.abs(xAt(i)-x)<Math.abs(xAt(k)-x))k=i;
   if(k!==selected)show(k);
  }
  scene.addEventListener('pointermove',move);scene.addEventListener('pointerdown',move);
  range.addEventListener('input',()=>show(+range.value));
  if('ResizeObserver'in window){
   const observer=new ResizeObserver(()=>{if(previous!==Math.round(box.clientWidth))paint()});observer.observe(box);
  }
  requestAnimationFrame(paint);
 }
 root.append(foot);
 const originalLink=img.closest('a')||img;
 originalLink.classList.add('mp-fallback');
 originalLink.before(root);fig.classList.add('mp-figure');
 fig.closest('.gallery')?.classList.add('mp-gallery');
}
function convert(img){
 const figure=img.closest('figure');if(!figure||figure.hasAttribute('data-mp'))return;
 const key=img.getAttribute('src').split('/').pop().toLowerCase().replace(/\.webp$/,'').replace(/(-\d+x\d+)?-[a-f0-9]{7}$/,'');
 if(!Object.hasOwn(index,key))return;
 const file=index[key];figure.dataset.mp=key;
 if(!sources.has(file))sources.set(file,fetch(new URL('plots/'+file+'.json',base)).then(r=>{if(!r.ok)throw Error('Missing chart data');return r.json()}));
 sources.get(file).then(data=>{if(figure.isConnected&&data[key])view(figure,img,data[key])}).catch(()=>{figure.removeAttribute('data-mp');});
}
function scan(container){for(const img of container.querySelectorAll('figure img[src]'))convert(img)}
scan(document);
new MutationObserver(records=>{
 for(const item of records)for(const node of item.addedNodes)if(node.nodeType===1&&node.namespaceURI==='http://www.w3.org/1999/xhtml'&&!node.closest('.md-plot'))scan(node);
}).observe(document.querySelector('main')||document.body,{childList:true,subtree:true});
})();
