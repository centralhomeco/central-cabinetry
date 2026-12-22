(()=> {
'use strict';
const cat=window.centralCategoryCatalog, cart=window.centralQuoteList;
if(!cat||!cart)return;
const $=s=>document.querySelector(s), all=(s,el=document)=>[...el.querySelectorAll(s)];
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
const usd=x=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(x/100);
const types={hardwood:'wood',wpc:'wpc',spc:'lvp'}, labels={wood:'Engineered Flooring',wpc:'WPC',lvp:'LVP'};
const finishes=Object.entries(cat.flooring).flatMap(([type,tiers])=>tiers.flatMap(t=>t.finishes.map(f=>({...f,type,label:t.label,cents:t.cents}))));
const verifiedSku=id=>window.CENTRAL_HOME_FLOORING_SPECS?.[id]?.specifications?.find(x=>x.label==='SKU')?.value||'';
const floorMatch=(name,type,sku)=>sku?finishes.find(f=>(!type||f.type===type)&&norm(f.sku)===norm(sku)):finishes.find(f=>(!type||f.type===type)&&norm(f.name)===norm(name));
const outdoorNote='Myrtle Beach showroom only; confirm availability and final configuration.';
const toast=msg=>{const t=$('.central-cart-feedback');if(!t)return;t.textContent=msg;t.hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.hidden=true,4200);};
const dialog=el('dialog','central-product-dialog'); dialog.setAttribute('aria-labelledby','central-add-title');
dialog.innerHTML='<form id="central-add-form"><button type="button" class="central-close" aria-label="Close item options">×</button><p class="central-kicker">ADD TO QUOTE CART</p><h2 id="central-add-title"></h2><p id="central-add-info"></p><div id="central-add-options"></div><p id="central-add-estimate" role="status"></p><button class="btn-primary central-add-submit" type="submit">Add to Cart</button><p class="central-cart-caption">No payment now. Our team will confirm the order and arrange payment.</p></form>';
document.body.append(dialog);
let active;
const input=(label,id,value,min,max,step='1',required=true)=>{const l=el('label','central-field',label),i=el('input');i.type='number';i.id=id;i.min=min;i.max=max;i.step=step;i.value=value;i.required=required;l.append(i);return l;};
function open(item){
 active=item; $('#central-add-title').textContent=item.name;$('#central-add-info').textContent=item.info||'';
 const opts=$('#central-add-options');opts.oninput=null;opts.replaceChildren();$('#central-add-estimate').textContent='';
 if(item.floor){
   const details=window.flooringSpecs?.[item.floor.sku]?.rows;if(details?.length){const d=el('details','central-floor-specs');d.append(el('summary','','Product specifications'));const ul=el('ul');for(const [label,value] of details)ul.append(el('li','',label+': '+value));d.append(ul);opts.append(d);}
   opts.append(input('Project area (sq. ft.)','central-area',200,1,100000,'0.01'),input('Extra for cuts (%)','central-waste',10,0,50,'1'));
   const estimate=()=>{const f=item.floor,area=$('#central-area').valueAsNumber,waste=$('#central-waste').valueAsNumber;if(!Number.isFinite(area)||area<=0||!Number.isFinite(waste)||waste<0||waste>50){$('#central-add-estimate').textContent='';return;}
     const qty=f.coverage?Math.ceil(area*(1+waste/100)/f.coverage-1e-9):null;
     $('#central-add-estimate').textContent=(f.cents!=null?usd(f.cents)+' / sq. ft. · ':'')+(qty!=null?qty+' cartons estimated'+(f.cents!=null?' · '+usd(qty*Math.round(f.cents*f.coverage))+' estimated before tax':''):'Carton coverage to confirm.');};
   opts.oninput=estimate;estimate();
 } else if(item.kind==='cabinet'){
   const l=el('label','central-field','Cabinet sizes or project details (optional)'),t=el('textarea');t.id='central-size';t.rows=3;t.maxLength=250;t.placeholder='Example: 30-inch base, wall cabinets, White Shaker kitchen';l.append(t);opts.append(l);
 } else if(item.kind==='vanity'){
   const l=el('label','central-field','Color / configuration (optional)'),t=el('textarea');t.id='central-size';t.rows=2;t.maxLength=250;t.placeholder='Example: white cabinet only';l.append(t);opts.append(l,input('Quantity','central-qty',1,1,999));
 } else {
   opts.append(input(item.unit==='set'?'Quantity (sets of 2 chairs)':'Quantity','central-qty',1,1,999));
 }
 dialog.showModal();
}
$('.central-close').onclick=()=>dialog.close();
$('#central-add-form').addEventListener('submit',e=>{
 e.preventDefault();if(!active||!e.currentTarget.reportValidity())return;
 let detail=active.info||'Confirm availability and pricing.';
 if(active.floor){
  const f=active.floor,area=$('#central-area').valueAsNumber,waste=$('#central-waste').valueAsNumber,qty=f.coverage?Math.ceil(area*(1+waste/100)/f.coverage-1e-9):null;
  detail=[labels[f.type]||'Flooring',f.label,f.sku,area+' sq. ft. project area',qty!=null?qty+' cartons estimated with '+waste+'% extra':'Coverage to confirm',f.cents!=null?usd(f.cents)+' / sq. ft.':'Price to confirm'].filter(Boolean).join(' · ');
 }else{
  const qty=$('#central-qty'),size=$('#central-size');
  detail=[qty?'Quantity: '+qty.valueAsNumber+(active.unit==='set'?' set(s) of 2 chairs ('+(qty.valueAsNumber*2)+' chairs total)':''):null,size?.value.trim(),detail].filter(Boolean).join(' · ');
 }
 const msg=cart.save({id:active.id,name:active.name,detail});
 if(msg.startsWith('Added')||msg.startsWith('Updated'))dialog.close();toast(msg);
});
const designLink=()=>{const a=el('a','central-design-button','Start Designing');a.href='/shop/indoor-kitchen-designer/';return a;};
const addButton=(item)=>{const b=el('button','central-add-button','Add to Cart');b.type='button';b.setAttribute('aria-label','Add '+item.name+' to cart');b.addEventListener('click',()=>open(item));return b;};
const nativeFloorItem=(name,type,sku,id)=>{const f=floorMatch(name,type,sku);return f?{id:f.sku,name:f.name,kind:'flooring',floor:f,info:[f.label,f.sku,f.coverage?f.coverage+' sq. ft. per carton':null,f.cents!=null&&f.coverage?usd(Math.round(f.cents*f.coverage))+' / carton':null].filter(Boolean).join(' · ')}:{id:'floor:'+id,name,kind:'flooring',floor:{type,sku:sku||'',coverage:null,cents:null},info:'Coverage and pricing to confirm.'};};
function addNative(root,kind,type){
 if(!root)return;
 for(const card of all(kind==='cabinet'?'.ds-listing-card':'a.product-card',root)){
  if(card.dataset.centralAdded)continue;
  const name=(card.querySelector(kind==='cabinet'?'.ds-listing-bar span':'.product-card-name')?.textContent||'').trim();if(!name)continue;
  let item;
  if(kind==='cabinet'){card.dataset.centralAdded='1';card.append(designLink());continue;}
  const id=new URL(card.href,location.href).searchParams.get('id');if(!id)continue;
  const sku=decodeURIComponent(card.dataset.cartSku||'')||verifiedSku(id);
  item=kind==='flooring'?nativeFloorItem(name,type,sku,id):{id:'outdoor:'+id,name,kind,info:outdoorNote};
  const matchingPatio=kind==='outdoor'?{'f8c98f63-76ef-45b0-b191-16259a0d2d47':0,'d30ad6fb-4eaa-460c-a64a-8544f20d8694':1}[id]:undefined;
  let patioPrice=null;
  if(matchingPatio!==undefined){
   const [patioName,retail,sale]=cat.patioPrices.find(g=>g.model==='CM1102').items[matchingPatio];
   const isSet=matchingPatio===0;
   item={id:'patio:CM1102:'+patioName,name:'CM1102 '+(isSet?'Lounge chairs (set of 2)':patioName),kind:'outdoor',unit:isSet?'set':undefined,info:usd(sale*100)+(isSet?' per set of 2 chairs':'')+' · '+outdoorNote};
   card.href=patioDetailUrl('CM1102',matchingPatio);
   const photo=card.querySelector('img');if(photo){photo.src='/shop/assets/patio/cm1102-'+(isSet?'lounge-black':'double-lounge')+'.webp';photo.removeAttribute('data-full-src');}
   patioPrice=[retail,sale,isSet];
  }
  // Keep the product link and the add button separate, avoiding nested interactive elements.
  const wrap=el('div','product-card central-product-card');wrap.dataset.search=card.dataset.search||name.toLowerCase();wrap.dataset.centralName=item.name;wrap.dataset.centralSku=item.floor?.sku||'';wrap.dataset.centralAdded='1';
  const priorDisplay=card.style.display;wrap.style.display=priorDisplay==='none'?'none':'';
  card.classList.remove('product-card');card.classList.add('central-product-link');card.dataset.centralAdded='1';
  card.style.display='block';card.replaceWith(wrap);wrap.append(card);
  if(item.floor?.cents!=null){const price=el('p','central-card-price',usd(item.floor.cents)+' / sq. ft.');wrap.append(price);}
  if(patioPrice){const price=el('p','central-card-price');price.append(el('del','',usd(patioPrice[0]*100)),el('strong','',usd(patioPrice[1]*100)));if(patioPrice[2])price.append(el('span','',' / set of 2'));wrap.append(price);}
  wrap.append(addButton(item));
 }
}
function sectionAfter(root,id,title){let section=document.getElementById(id);if(section)return section;section=el('section','central-extra');section.id=id;section.append(el('h3','central-extra-title',title));section.append(el('div','products-grid'));root.after(section);return section;}
function extraCard(item,image,description,price){
 const card=el('article','product-card central-product-card');card.dataset.search=[item.name,description,item.kind].join(' ').toLowerCase();const query=(new URLSearchParams(location.search).get('q')||'').trim();if(query&&typeof searchTextMatches==='function'&&!searchTextMatches(query,card.dataset.search))card.style.display='none';
 if(image){const im=el('img','central-product-photo');im.src=image;im.alt=item.name;im.loading='lazy';card.append(im);}
 const body=el('div','product-card-body');body.append(el('h4','product-card-name',item.name));
 if(description)body.append(el('p','central-cart-caption',description));
 if(price){const pe=el('p','central-card-price');pe.textContent=price;body.append(pe);}
 card.append(body,addButton(item));return card;
}
function supplementFloor(root,type){
 const section=sectionAfter(root,'central-floors-'+type,'More flooring finishes');
 const grid=section.lastElementChild;
 const native=all('.central-product-card',root);const included=new Set(native.map(c=>norm(c.dataset.centralSku)).filter(Boolean));
 const missing=finishes.filter(f=>f.type===type&&!included.has(norm(f.sku)));
 grid.replaceChildren(...missing.map(f=>{const img=window.flooringPhotos?.[f.sku];return extraCard(nativeFloorItem(f.name,type,f.sku,f.sku),img?'/shop/assets/'+img+'.webp':null,f.label+' · '+f.sku+(f.coverage?' · '+f.coverage.toFixed(2)+' sq. ft./carton':''),f.cents!=null?usd(f.cents)+' / sq. ft.':'Price to confirm');}));
 section.hidden=!missing.length;
}
let moduleViewer;
function openModulePhotos(name,media,index,onChange){
 if(!moduleViewer){
   const dialog=el('dialog','central-gallery-viewer');dialog.setAttribute('aria-labelledby','central-gallery-title');
   dialog.innerHTML='<div class="central-gallery-head"><h2 id="central-gallery-title"></h2><button type="button" class="central-gallery-close" aria-label="Close enlarged photo">×</button></div><div class="central-gallery-image"><img alt=""></div><div class="central-gallery-nav"><button type="button" class="central-gallery-prev" aria-label="Previous photo">‹ Previous</button><div><p class="central-gallery-count" aria-live="polite"></p><p class="central-gallery-label"></p></div><button type="button" class="central-gallery-next" aria-label="Next photo">Next ›</button></div>';
   document.body.append(dialog);moduleViewer={dialog};
   dialog.querySelector('.central-gallery-close').onclick=()=>dialog.close();
   dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
   dialog.addEventListener('close',()=>moduleViewer.trigger?.focus());
   dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();moduleViewer.move(-1);}else if(e.key==='ArrowRight'){e.preventDefault();moduleViewer.move(1);}});
 }
 const {dialog}=moduleViewer;
 moduleViewer.trigger=document.activeElement;
 let current=index;
 function show(){const photo=media[current],img=dialog.querySelector('img');img.src=photo.src;img.alt=name+' — '+photo.label;dialog.querySelector('#central-gallery-title').textContent=name;dialog.querySelector('.central-gallery-count').textContent=(current+1)+' / '+media.length;dialog.querySelector('.central-gallery-label').textContent=photo.label;dialog.querySelector('.central-gallery-prev').disabled=media.length<2;dialog.querySelector('.central-gallery-next').disabled=media.length<2;onChange(current);}
 moduleViewer.move=step=>{current=(current+step+media.length)%media.length;show();};
 dialog.querySelector('.central-gallery-prev').onclick=()=>moduleViewer.move(-1);
 dialog.querySelector('.central-gallery-next').onclick=()=>moduleViewer.move(1);
 show();if(!dialog.open)dialog.showModal();dialog.querySelector('.central-gallery-close').focus();
}

function standaloneOutdoorCard(p){
 const item={id:p.id,name:p.name,kind:'outdoor',info:[p.priceLabel,p.brief,p.specs?.find(([key])=>key==='Model')?.[1],outdoorNote].filter(Boolean).join(' • ')};
 if(!p.media?.length)return extraCard(item,'/shop/assets/'+p.image+'.webp',p.brief,p.priceLabel);
 const card=el('article','product-card central-module-card central-standalone-card');
 card.dataset.outdoorProduct=p.id;card.dataset.search=[p.name,p.brief,...(p.specs||[]).flat()].join(' ').toLowerCase();
 const query=(new URLSearchParams(location.search).get('q')||'').trim();if(query&&typeof searchTextMatches==='function'&&!searchTextMatches(query,card.dataset.search))card.style.display='none';
 const media=p.media.map(([name,label])=>({src:'/shop/assets/'+name+'.webp',label}));
 const gallery=el('div','central-module-gallery'),main=el('img','central-module-main');main.src=media[0].src;main.alt=p.name+' - '+media[0].label;main.loading='lazy';
 const caption=el('p','central-module-photo-caption',media[0].label),thumbs=el('div','central-module-thumbs');let current=0;
 const enlarge=el('button','central-module-enlarge');enlarge.type='button';enlarge.setAttribute('aria-label','Enlarge '+p.name+' photo');enlarge.append(main,el('span','central-module-zoom-label','Enlarge photo ↗'));
 const select=i=>{current=i;const photo=media[i];main.src=photo.src;main.alt=p.name+' - '+photo.label;caption.textContent=photo.label;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));};
 const buttons=media.map((photo,i)=>{const b=el('button','central-module-thumb');b.type='button';b.setAttribute('aria-label',p.name+' photo '+(i+1)+': '+photo.label);b.setAttribute('aria-pressed',String(i===0));const img=el('img');img.src=photo.src;img.alt='';img.loading='lazy';b.append(img);b.onclick=()=>select(i);return b;});
 enlarge.onclick=()=>openModulePhotos(p.name,media,current,select);thumbs.append(...buttons);gallery.append(enlarge,caption,thumbs);
 const body=el('div','product-card-body');body.append(el('h3','product-card-name',p.name),el('p','central-cart-caption',p.brief),el('p','central-card-price',p.priceLabel||'Price to confirm'));
 if(p.specs?.length){const details=el('details','central-outdoor-specs');details.append(el('summary','','Dimensions & specifications'));const dl=el('dl');for(const [key,value] of p.specs)dl.append(el('dt','',key),el('dd','',value));details.append(dl,el('p','central-cart-caption','Nominal dimensions; confirm fit and availability before ordering.'));body.append(details);}
 card.append(gallery,body,addButton(item));return card;
}
function renderBuilderSeries(root){
 if(typeof catalog==='undefined'||typeof seriesInfo==='undefined')return;
 const params=new URLSearchParams(location.search),query=(params.get('q')||'').trim(),selected=params.get('series');
 const photos={S:'/shop/assets/grill-ts.webp',TE:'/shop/assets/grill-te.webp',TA:'/shop/assets/grill-ta.webp',TB:'/shop/assets/grill-tb.webp',TD:'/shop/assets/grill-td-studio.webp',CBU:'/shop/assets/cadero-kitchen-open-l.webp'};
 const match=Object.hasOwn(seriesInfo,selected)?selected:null;
 if(match){
   const info=seriesInfo[match],modules=catalog[match];
   const title=$('#outdoor-products-title');if(title)title.textContent=info.name;
   document.title=info.name+' | Central Home Co.';
   const back=$('.outdoor-back');if(back){back.href='/outdoor.html?tab=kitchens';back.textContent='‹ Back to all outdoor kitchen series';}
   const builder=$('#tab-kitchens .central-designer-link');if(builder){builder.href='/shop/outdoor-kitchen-builder/?series='+match;builder.querySelector('strong').textContent='Design your '+info.name.replace(' Series','')+' kitchen';}
   const intro=$('#tab-kitchens .central-cart-caption');if(intro)intro.textContent='Explore each model, choose the modules you need and add them to your quote cart. Photos show example configurations; optional appliances and extra cabinets are sold separately.';
   for(const m of modules){
     const card=el('article','product-card central-module-card');card.dataset.moduleSku=m.sku;card.dataset.search=[info.name,m.name,m.sku].join(' ').toLowerCase();
     const media=window.centralOutdoorModulePhotos?.[m.sku]||[{src:photos[match],label:'Series configuration example • exact module photo unavailable'}];
     const gallery=el('div','central-module-gallery'),main=el('img','central-module-main');main.src=media[0].src;main.alt=m.name+' — '+media[0].label;main.loading='lazy';
     const caption=el('p','central-module-photo-caption',media[0].label),thumbs=el('div','central-module-thumbs');
     let current=0;
     const enlarge=el('button','central-module-enlarge');enlarge.type='button';enlarge.setAttribute('aria-label','Enlarge '+m.name+' photo');enlarge.append(main,el('span','central-module-zoom-label','Enlarge photo ⌕'));
     const select=i=>{current=i;const photo=media[i];main.src=photo.src;main.alt=m.name+' — '+photo.label;caption.textContent=photo.label;buttons.forEach((v,j)=>v.setAttribute('aria-pressed',String(i===j)));};
     const buttons=media.map((photo,i)=>{const b=el('button','central-module-thumb');b.type='button';b.setAttribute('aria-label',m.name+' photo '+(i+1)+': '+photo.label);b.setAttribute('aria-pressed',String(i===0));const img=el('img');img.src=photo.src;img.alt='';img.loading='lazy';b.append(img);b.onclick=()=>select(i);return b;});
     enlarge.onclick=()=>openModulePhotos(m.name,media,current,select);
     thumbs.append(...buttons);gallery.append(enlarge,caption,thumbs);
     const body=el('div','product-card-body');body.append(el('h3','product-card-name',m.name));
     const dims=[m.w,m.d,m.h].map(v=>(v/25.4).toFixed(1)).join(' × ')+' in (W × D × H)',price=m.price==null?'Price to confirm':usd(Math.round(m.price*100));
     body.append(el('p','central-cart-caption',m.sku+' • '+dims),el('p','central-card-price',price));
     if(m.estimated)body.append(el('p','central-cart-caption','Nominal dimensions; verify footprint before ordering.'));
     if(m.insertExcluded||/Kamado.*cabinet/i.test(m.name))body.append(el('p','central-cart-caption','Appliance insert or egg grill sold separately.'));
     if(m.sku==='019A02')body.append(el('p','central-cart-caption','Pizza oven optional; not included.'));
     card.append(gallery,body,addButton({id:'builder-module:'+match+':'+m.sku,name:info.name+' — '+m.name,kind:'outdoor',info:[m.sku,dims,price,m.estimated?'Nominal dimensions; verify footprint':null,m.insertExcluded?'Appliance insert not included':null,/Kamado.*cabinet/i.test(m.name)?'Egg grill sold separately':null,m.sku==='019A02'?'Pizza oven sold separately':null,outdoorNote].filter(Boolean).join(' • ')}));root.append(card);
   }
   if(match==='CBU'){
     const section=sectionAfter(root,'central-cadero-appliances','Built-in grills & burners');
     const grid=section.lastElementChild;
     section.insertBefore(el('p','central-cart-caption','Shop the appliances on their own. Prices below exclude cabinets.'),grid);
     grid.replaceChildren(...cat.outdoorCatalog.filter(p=>p.id.startsWith('outdoor-cadero-')).map(standaloneOutdoorCard));
     if(intro){const jump=el('a','central-series-secondary','Browse grill heads & burner inserts ↓');jump.href='#central-cadero-appliances';intro.after(jump);}
   }
   return;
 }
 for(const [key,info] of Object.entries(seriesInfo)){
  const modules=catalog[key],card=el('article','product-card central-series-card');card.dataset.series=key;card.dataset.search=[info.name,...modules.map(m=>m.name+' '+m.sku),...(key==='CBU'?cat.outdoorCatalog.filter(p=>p.id.startsWith('outdoor-cadero-')).map(p=>p.name):[]),'outdoor kitchen grill'].join(' ').toLowerCase();
  if(query&&typeof searchTextMatches==='function'&&!searchTextMatches(query,card.dataset.search))card.style.display='none';
  const route='/outdoor.html?tab=kitchens&series='+key;
  const imageLink=el('a','central-series-image-link');imageLink.href=route;imageLink.setAttribute('aria-label','View '+info.name);
  const im=el('img','central-series-image');im.src=photos[key];im.alt=info.name+' catalog image (example configuration)';im.loading='lazy';imageLink.append(im);
  const body=el('div','product-card-body');body.append(el('h3','product-card-name',info.name));body.append(el('p','central-cart-caption',modules.length+' individual modules • configure your layout and optional appliances.'));
  const browse=el('a','central-series-design','View series');browse.href=route;body.append(browse);
  const design=el('a','central-series-secondary','Design this series');design.href='/shop/outdoor-kitchen-builder/?series='+key;body.append(design);
  card.append(imageLink,body);root.append(card);
 }
 const section=sectionAfter(root,'central-outdoor-catalog','Standalone grills & add-ons'),grid=section.lastElementChild;
 const extras=cat.outdoorCatalog.filter(p=>!/^outdoor-t[abdesfg]$/.test(p.id)&&!p.id.startsWith('outdoor-cadero-'));
 grid.replaceChildren(...extras.map(standaloneOutdoorCard));
 section.hidden=!extras.length;
}
const cm1102Photos={
 'Lounge chairs (box of 2)':[ ['lounge-black','Slate black frame with light gray cushion; one of two chairs shown'],['lounge-black-alt','Patio setting; one of two chairs shown'] ],
 'Double-seat lounge chair':[ ['double-lounge','Double lounge chair; finish example'] ],
 'Armchair':[ ['armchair','Armchair; finish example'] ],
 '3-seat sofa':[ ['sofa','Three-seat sofa; finish example'] ],
 'End table':[ ['end-table','End table; finish example'] ],
 'Coffee table':[ ['coffee-table','Coffee table; finish example'] ],
 'Ottoman (black)':[ ['ottoman-black','Slate black ottoman with light gray cushion'],['ottoman-black-alt','Detail beside sofa; sofa and accessories sold separately'] ]
};
const cm1102DetailKeys=["lounge","double-lounge","armchair","sofa","end-table","coffee-table","ottoman"];
const patioDetailUrl=(model,index)=>'/patio-product-detail.html?model='+encodeURIComponent(model)+'&item='+encodeURIComponent(model==='CM1102'?cm1102DetailKeys[index]:String(index));
function patio(root){
 const section=sectionAfter(root,'central-patio-prices','Patio furniture pricing');const grid=section.lastElementChild;grid.className='central-patio-grid';
 for(const {model,items} of cat.patioPrices){
  const box=el('div','central-patio-group');box.append(el('h4','',model==='CM1005'?'Manhattan (CM1005)':model==='CM1107'?'Burchfield Cream (CM1107)':model==='CM1108 (black)'?'Burchfield Black (CM1108)':model==='DINING'?'Outdoor Dining | Tables & Chairs':model));
  const hasPhotos=['CM1102','CM1005','CM1107','CM1108 (black)','DINING'].includes(model);if(model==='DINING')box.id='outdoor-dining';let itemRoot=box;
  if(hasPhotos){
   box.classList.add('central-patio-featured');
   box.append(el('p','central-cart-caption',model==='DINING'?'Build your own dining set: select your table and add as many matching chairs as you need. Prices are per table or per chair.':'Product images show example finishes. Confirm your preferred finish and availability with our Myrtle Beach showroom.'));
   itemRoot=el('div','central-patio-photo-grid');box.append(itemRoot);
  }
  for(const [index,[name,retail,sale]] of items.entries()){
   const row=el(hasPhotos?'article':'div',hasPhotos?'central-patio-photo-card':'central-patio-row');row.dataset.search=[box.querySelector('h4').textContent,name,window.centralPatioDetails?.[model+':'+index]?.title||'',model==='CM1102'?'Hoyt':'','outdoor patio furniture'].join(' ');
   const isLoungeSet=hasPhotos&&name==='Lounge chairs (box of 2)';const displayName=isLoungeSet?'Lounge chairs (set of 2)':name;const details=el('div',hasPhotos?'central-patio-photo-info':'');const nameLink=el('a','central-patio-name',displayName);nameLink.href=patioDetailUrl(model,index);details.append(nameLink);
   const price=el('p','central-card-price');if(sale!=null)price.append(el('del','',usd(retail*100)),el('strong','',usd(sale*100)));else price.textContent=usd(retail*100);details.append(price);if(isLoungeSet)details.append(el('p','central-cart-caption','Price per set of 2 lounge chairs.'));
   const media=model!=='CM1102'?(window.centralPatioDetails?.[model+':'+index]?.colors?.[0]?.photos||[]):(model==='CM1102'?cm1102Photos[name]||[]:[]).map(([file,label])=>({src:'/shop/assets/patio/cm1102-'+file+'.webp',label}));
   if(media.length){
    const b=el('a','central-patio-photo-button');b.href=patioDetailUrl(model,index);b.setAttribute('aria-label','View details for '+displayName);
    const img=el('img');img.src=media[0].src;img.alt=name+' - '+media[0].label;img.loading='lazy';img.width=800;img.height=800;b.append(img,el('span','central-module-zoom-label','View details'));
    row.append(b);if(model==='DINING'){details.append(el('p','central-cart-caption',index<7?'Table only; chairs sold separately.':'Price per chair; table sold separately.'));if(window.centralPatioDetails?.[model+':'+index]?.referenceThumbnail){b.classList.add('central-reference-thumbnail');details.append(el('p','central-cart-caption','Catalog thumbnail; more photos to confirm.'));}}
    if(name==='Ottoman (black)')details.append(el('p','central-cart-caption','Ottoman only; sofa sold separately.'));
   }
   row.append(details,addButton({id:'patio:'+model+':'+name,name:model+' '+displayName,kind:'outdoor',unit:isLoungeSet?'set':undefined,info:usd((sale??retail)*100)+(isLoungeSet?' per set of 2 chairs':'')+' · '+outdoorNote}));itemRoot.append(row);
  }
  grid.append(box);
 }
}
function watch(root,fn){if(!root)return;let scheduled=false;const observer=new MutationObserver(()=>{if(!scheduled){scheduled=true;queueMicrotask(()=>{scheduled=false;observer.disconnect();fn();observer.observe(root,{childList:true,subtree:true});});}});fn();observer.observe(root,{childList:true,subtree:true});}
watch($('#ds-grid'),()=>addNative($('#ds-grid'),'cabinet'));
for(const [section,type] of Object.entries({'hardwood-collections':'wood','wpc-products':'wpc','spc-products':'lvp'})){const root=document.getElementById(section);watch(root,()=>{addNative(root,'flooring',type);supplementFloor(root,type);});}
const kitchen=$('#kitchen-products');if(kitchen){kitchen.replaceChildren();renderBuilderSeries(kitchen);}
const furniture=$('#central-patio-prices');if(furniture){patio(furniture);if(new URLSearchParams(location.search).get('q')&&typeof filterOutdoor==='function')filterOutdoor();if(location.hash==='#outdoor-dining')requestAnimationFrame(()=>document.getElementById('outdoor-dining')?.scrollIntoView());}

function renderPatioDetail(root){
 const params=new URLSearchParams(location.search),model=params.get('model'),key=params.get('item');
 const group=cat.patioPrices.find(g=>g.model===model),index=model==='CM1102'?cm1102DetailKeys.indexOf(key):(/^\d+$/.test(key||'')?Number(key):-1);
 root.replaceChildren();
 const back=el('a','central-patio-back','< Back to Outdoor Furniture');back.href='/outdoor.html?tab=furniture'+(model==='DINING'?'#outdoor-dining':'#central-patio-prices');root.append(back);
 if(!group||!group.items[index]){root.append(el('h1','','Product not found'),el('p','','Choose an item from Outdoor Furniture.'));return;}
 const [name,retail,sale]=group.items[index],data=model==='CM1102'?window.centralPatioDetails?.[key]:window.centralPatioDetails?.[model+':'+index],isSet=model==='CM1102'&&key==='lounge';
 const title=data?.title||name,displayName=isSet?'Lounge chairs (set of 2)':name;
 document.title=title+' | Central Home Co.';
 const layout=el('div','central-patio-detail-layout'),media=el('div','central-patio-detail-media'),info=el('div','central-patio-detail-info');
 root.append(layout);layout.append(media,info);
 info.append(el('p','central-kicker',model==='CM1005'?'MANHATTAN | CM1005':model==='CM1107'?'BURCHFIELD | CM1107 CREAM':model==='CM1108 (black)'?'BURCHFIELD | CM1108 BLACK':model==='DINING'?'OUTDOOR DINING':model+' COLLECTION'),el('h1','',title));
 const price=el('p','central-patio-detail-price');if(sale!=null)price.append(el('del','',usd(retail*100)),el('strong','',usd(sale*100)));else price.append(el('strong','',usd(retail*100)));
 info.append(price,el('p','central-cart-caption',isSet?'Price per set of 2 lounge chairs.':'Price for one '+(key==='ottoman'?'ottoman':'item')+'.'));
 let chosen=null,activePhotos=[],current=0;
 const buttonGroup=el('div','central-patio-detail-colors');
 const cta=el('div','central-patio-detail-cta');
 function updateCartButton(){
  const color=chosen?.label,detail=[usd((sale??retail)*100)+(isSet?' per set of 2 chairs':''),color?'Requested frame color: '+color:'',outdoorNote].filter(Boolean).join(' · ');
  cta.replaceChildren(addButton({id:'patio:'+model+':'+name+(chosen?':'+chosen.id:''),name:model+' '+displayName+(chosen?' - '+color:''),kind:'outdoor',unit:isSet?'set':undefined,info:detail}));
 }
 if(data?.colors?.length){
  info.append(el('h2','central-patio-options-heading','Frame color'),buttonGroup);
  const colorStatus=el('p','central-cart-caption');colorStatus.setAttribute('aria-live','polite');info.append(colorStatus);
  const mainButton=el('button','central-module-enlarge central-patio-detail-main');mainButton.type='button';mainButton.setAttribute('aria-label','Enlarge product photo');
  const main=el('img');if(data.referenceThumbnail)mainButton.classList.add('central-reference-thumbnail');mainButton.append(main,el('span','central-module-zoom-label','Enlarge photo'));const caption=el('p','central-module-photo-caption'),thumbs=el('div','central-module-thumbs');media.append(mainButton,caption,thumbs);
  function showPhoto(i){current=i;let ph=activePhotos[i];main.src=ph.src;main.alt=title+' - '+ph.label;caption.textContent=ph.label;Array.from(thumbs.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));}
  mainButton.onclick=()=>openModulePhotos(title,activePhotos,current,showPhoto);
  function selectColor(c){
   chosen=c;activePhotos=c.photos;current=0; colorStatus.textContent='Selected: '+c.label+'. Confirm available finish and cushions with the showroom.';
   Array.from(buttonGroup.children).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.color===c.id)));
   thumbs.replaceChildren(...activePhotos.map((ph,i)=>{const b=el('button','central-module-thumb');b.type='button';b.setAttribute('aria-label','Photo '+(i+1));const im=el('img');im.src=ph.src;im.alt='';b.append(im);b.onclick=()=>showPhoto(i);return b;}));showPhoto(0);updateCartButton();
  }
  for(const c of data.colors){const b=el('button','central-patio-color');b.type='button';b.dataset.color=c.id;b.setAttribute('aria-pressed','false');const im=el('img');im.src=c.photos[0].src;im.alt='';b.append(im,el('span','',c.label));b.onclick=()=>selectColor(c);buttonGroup.append(b);}
  selectColor(data.colors[0]);
 }else{
  media.append(el('div','central-patio-missing-photo','Additional product photos to confirm with our showroom.'));updateCartButton();
 }
 if((model==='CM1107'||model==='CM1108 (black)')&&index<4){const otherModel=model==='CM1107'?'CM1108 (black)':'CM1107';const otherIndex=[1,0,2,3][index];const link=el('a','central-patio-back',model==='CM1107'?'Also available in Slate Black':'Also available in Cream Beige');link.href=patioDetailUrl(otherModel,otherIndex);info.append(link);}
 if(model==='DINING'){const lk=el('a','central-patio-back',index<7?'Browse matching dining chairs':'Browse dining tables');lk.href='/outdoor.html?tab=furniture#outdoor-dining';info.append(lk);}
 info.append(cta,el('p','central-cart-caption','Myrtle Beach showroom only. No payment online; our team confirms availability and arranges payment separately.'));
 const specs=el('section','central-patio-detail-specs');root.append(specs);
 function rows(title,list){const box=el('div','central-patio-spec-box');box.append(el('h2','',title));const dl=el('dl');for(const [label,value] of list){dl.append(el('dt','',label),el('dd','',value));}box.append(dl);return box;}
 if(data){
  specs.append(rows('Dimensions',data.dimensions),rows('Specifications',data.specs));
  if(data.diagram){const box=el('div','central-patio-dimension-diagram');box.append(el('h2','','Dimension drawing'));const b=el('button','central-module-enlarge');b.type='button';const im=el('img');im.src=data.diagram;im.alt=title+' measurement diagram';b.append(im,el('span','central-module-zoom-label','Enlarge drawing'));b.onclick=()=>openModulePhotos(title,[{src:data.diagram,label:'Dimension drawing'}],0,()=>{});box.append(b);specs.append(box);}
  if(data.note)specs.append(el('p','central-patio-dimension-note',data.note));
  specs.append(el('p','central-cart-caption','Nominal catalog dimensions; confirm final measurements and color with our team before ordering.'));
 }else specs.append(el('div','central-patio-spec-box','Dimensions, specifications and available finishes to be confirmed. Ask our showroom for details.'));
}
const patioDetail=$('#patio-detail');if(patioDetail)renderPatioDetail(patioDetail);
const guide=$('.vanity-size-grid');if(guide){for(const [i,card] of [...guide.children].entries()){const size=card.querySelector('dt')?.textContent.trim();if(size)card.append(addButton({id:'vanity:'+norm(size),name:size+' bathroom vanity',kind:'vanity',info:card.querySelector('dd')?.textContent.trim()||'Confirm configuration.'}));}}
const detailLink=$('#product-inquiry-link');if(detailLink){
 const h=$('[data-ck="page-title"]'),params=new URLSearchParams(location.search),kind=location.pathname.includes('flooring-product-detail')?'flooring':location.pathname.includes('outdoor-product-detail')?'outdoor':'cabinet';
 const sync=()=>{const name=h?.textContent.trim();if(!name||name==='Loading...'||detailLink.parentElement.querySelector('.central-add-button,.central-design-button'))return;
 if(kind==='cabinet'){detailLink.before(designLink());return;}
 let item;if(kind==='flooring'){const id=params.get('id'),sku=verifiedSku(id);const type=finishes.find(x=>(sku&&norm(x.sku)===norm(sku))||norm(x.name)===norm(name))?.type;item=nativeFloorItem(name,type,sku,id);}else item={id:kind+':'+(params.get('code')||params.get('id')),name,kind,info:kind==='outdoor'?outdoorNote:'Cabinet style; confirm sizes and configuration.'};
 detailLink.before(addButton(item));
 };watch(h,sync);
}
})();