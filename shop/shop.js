'use strict';
const groups=[
 {id:'cabinets',title:'Kitchen Cabinets',image:'cabinets',alt:'Indoor kitchen cabinet display with a wood island'},
 {id:'outdoor',title:'Outdoor Kitchens & Grills',image:'outdoor',alt:'Stainless outdoor kitchen'},
 {id:'patio',title:'Patio Furniture',image:'sofa',alt:'Outdoor seating set'},
 {id:'flooring',title:'Flooring',image:'wpc',alt:'Wood-look flooring in a living room'}];
const products=[
 {id:'outdoor',group:'outdoor',name:'Stainless Outdoor Kitchen',image:'outdoor',alt:'Stainless outdoor grill and modular cabinets',brief:'A straight layout to build around.',desc:'Start with the layout, then have the team confirm the modules and the size that fit your patio.',facts:['Layout example: grill and storage modules','22″ Kamado grill: $1,799, sold separately from the cabinet','005A five-burner grill cabinet with side burner: $2,262','Confirm availability, fuel type, and exact pieces before ordering'],action:'Design & Request a Quote'},
 {id:'sofa',group:'patio',name:'Patio Conversation Set',image:'sofa',alt:'Outdoor sofa and chairs with a low table',brief:'A place to sit and stay a while.',desc:'Use the seating photo to picture the set on your patio. Ask the showroom to confirm the model, piece count, cushion options, and availability.',facts:['Confirm individual dimensions and overall space','Ask what comes with the set and what is sold separately'],action:'Check Availability'},
 {id:'cabinets',group:'cabinets',name:'Kitchen Cabinetry',image:'cabinets',alt:'Central Home Co. kitchen cabinet showroom display',brief:'Build a layout with bases, uppers, and tall cabinets.',desc:'Compare cabinet styles, sizes and finishes. Bring a sketch or your room measurements to start a design.',facts:['Plywood boxes with solid wood doors and frames','Ask about sizes, panels, and assembly','Our team will confirm the exact cabinet list and quote.'],action:'Design & Request a Quote'},
 {id:'lounger',group:'patio',name:'Poolside Chaise Lounge',image:'lounger',alt:'Side view of a dark-frame outdoor chaise',brief:'Start with the side profile and footprint.',desc:'Compare the chaise profile, frame, and seating position. The showroom can confirm the exact finish and whether the item is sold singly or as a set.',facts:['Check dimensions and cushion inclusions','Confirm display versus pickup availability'],action:'Check Availability'},
 {id:'dining',group:'patio',name:'Outdoor Dining Set',image:'dining',alt:'Round outdoor dining table and chairs on a covered patio',brief:'Make room for dinner outside.',desc:'A round dining arrangement shown for inspiration. Ask about the exact table and chair options before choosing a set.',facts:['Confirm tabletop size and chair count','Allow room to pull out chairs when planning the space'],action:'Check Availability'},
 {id:'lvp',group:'flooring',name:'Luxury Vinyl Plank',image:'lvp',alt:'Wood-look vinyl flooring room example',brief:'Compare LVP finishes and plan carton quantities.',desc:'Compare carton coverage, price per square foot, and price per carton by finish.',facts:['Ask which finishes are available at your preferred showroom','Check matching transitions and trim'],action:'Check Flooring Availability'},
 {id:'wpc',group:'flooring',name:'WPC Vinyl Plank',image:'wpc',alt:'WPC flooring shown in a living room',brief:'See the finish, then try the carton calculator.',desc:'Product details show the total plank thickness, attached pad if applicable, and wear layer as separate specs.',facts:['Confirm thickness and wear layer for the selected finish','Ask the showroom which finishes are available for pickup'],action:'Check Flooring Availability'},
 {id:'wood',group:'flooring',name:'Engineered Flooring',image:'wood',alt:'Oak-tone hardwood flooring in a bedroom',brief:'Compare oak tones and veneer options.',desc:'Product details distinguish total thickness from the wood veneer thickness, so shoppers can compare like for like.',facts:['Confirm finish, veneer thickness, and carton coverage','Ask about finish availability and coordinating trim'],action:'Check Flooring Availability'}];
const outdoorCatalog=[
 {id:'outdoor-ta',image:'grill-ta',name:'T & A Series',alt:'Light-finish outdoor kitchen with gas grill, sink, refrigerator and ceramic egg',brief:'Five-burner grill with side burner. Layout shown with optional modules.',priceLabel:'$3,015 · grill module only',desc:'A light-finish modular layout. The grill price is for the grill module, not the full layout shown.',facts:['Grill module TA017A01: $3,015','Sink + refrigerator, corner drawers, and Kamado cabinet are separate modules. The egg grill is optional.']},
 {id:'outdoor-tb',image:'grill-tb',name:'T & B Series',alt:'Dark outdoor kitchen with gas grill, sink, ceramic egg and beverage refrigerator',brief:'Five-burner grill in a dark modular layout.',priceLabel:'$2,115 · grill module only',desc:'The catalog shows the grill with a sink cabinet, beverage refrigerator, and Kamado station. Specify the pieces you want in your quote request.',facts:['Grill module TB016A01: $2,115','Cabinets, refrigerator, and optional egg grill are quoted separately.']},
 {id:'outdoor-td',image:'grill-td',name:'T & D Series',alt:'Modular patio kitchen under a pergola with a pizza oven and ceramic egg',brief:'A pizza oven and ceramic egg layout with separate cabinet modules.',desc:'The oven sits on a double-door cabinet. Both the oven and the egg grill can be added or left out.',facts:['Double-door storage cabinet: $924','Optional stainless pizza oven: $1,896','Optional 22″ Kamado egg grill: $1,799','Ask for pricing on your selected layout.']},
 {id:'outdoor-tf',image:'grill-tf',name:'T & F Series',alt:'Outdoor kitchen with stainless gas grill and pizza oven against a garden hedge',brief:'A straight layout shown with a gas grill and pizza oven.',desc:'This catalog photo shows one configuration. Ask the Myrtle Beach showroom which pieces and finishes are available.',facts:['Pricing depends on the exact modules and appliances selected.']},
 {id:'outdoor-tg',image:'grill-tg',name:'T & G Series',alt:'Patio kitchen with a stainless gas grill and ceramic egg next to an outdoor dining area',brief:'A straight modular layout with a gas grill and ceramic egg.',desc:'This catalog photo shows one configuration. Ask the Myrtle Beach showroom which pieces and finishes are available.',facts:['Pricing depends on the exact modules and appliances selected.']},
 {id:'outdoor-ts',image:'grill-ts',name:'T & S Series',alt:'L-shaped stainless and wood-accent outdoor kitchen with grill and side-burner station',brief:'Stainless modules with wood accents and a five-burner grill.',priceLabel:'$2,957 · grill module only',desc:'The catalog shows the grill with a sink/refrigerator and a side-burner station. The full layout is quoted separately.',facts:['Grill module TS002: $2,957','The sink/refrigerator and side-burner station are separate modules.']},
 {id:'outdoor-te',image:'grill-te',name:'T & E Series',alt:'Dark L-shaped outdoor kitchen with stainless grill, storage and wood-accent side table',brief:'Five-burner grill with side burner and a matching corner layout.',priceLabel:'$2,510 · grill module only',desc:'The catalog layout shows separate modules and optional pieces. Request a quote for the configuration you want.',facts:['Grill module TE002: $2,510','The price shown is for the grill module only.']},
 {id:'outdoor-kamado-22',image:'grill-kamado-22',name:'22″ Kamado Egg Grill',alt:'Black ceramic Kamado egg grill from the supplier catalog',brief:'Ceramic charcoal grill. Cabinet sold separately.',priceLabel:'$1,799 · grill only',desc:'The 22-inch Kamado shown in the catalog is sold separately from its cabinet. Ask the showroom to confirm the cabinet fit.',facts:['22″ Kamado egg grill: $1,799','Cabinet is not included.']},
 {id:'outdoor-pizza-ss',image:'grill-pizza-ss',name:'Stainless Outdoor Pizza Oven',alt:'Stainless outdoor pizza oven with chimney',brief:'Optional oven for the T & D double-door cabinet.',priceLabel:'$1,896 · oven only',desc:'Add the oven to a compatible double-door cabinet or leave it out of the layout. The photo shows the oven only.',facts:['Pizza oven TBPA02-SS304: $1,896','Double-door storage cabinet is separate.']},
 {id:'outdoor-tc002a02',image:'grill-fire-pit-cart',name:'Fire Pit Grill Cart',alt:'Round cooking plate on a wide outdoor cart with firewood storage',brief:'Round cooking plate and a wide firewood storage cart.',desc:'A cooking fire pit on a wide cart, shown in the supplier catalog. Request availability and pricing.',facts:['Model TC002A02']},
 {id:'outdoor-tc002a01',image:'grill-fire-pit-compact',name:'Compact Fire Pit Grill',alt:'Round cooking plate on a compact outdoor pedestal with firewood storage',brief:'Round cooking plate on a compact freestanding base.',desc:'A cooking fire pit on a compact base, shown in the supplier catalog. Request availability and pricing.',facts:['Model TC002A01']}
].map(item=>({...item,group:'outdoor',catalogPhoto:true,action:'View Details'}));
const flooring={"lvp":[{"id":"5mm","label":"5 mm","cents":299,"finishes":[{"sku":"LVP5HMO","name":"Honey Meadow Oak","coverage":23.9},{"sku":"LVP5CBO","name":"Champagne Beach Oak","coverage":23.9}]},{"id":"6mm","label":"6 mm","cents":339,"finishes":[{"sku":"LVP6TVO","name":"Tavern Oak","coverage":23.9},{"sku":"LVP6THO","name":"Trailhead Oak","coverage":23.9},{"sku":"LVP6MBM","name":"Mirabel Maple","coverage":23.9},{"sku":"LVP6BCO","name":"Bay Creek Oak","coverage":23.9},{"sku":"LVP6TTA","name":"Tobacco Trail Acacia","coverage":23.9},{"sku":"LVP6PRO","name":"Prairie Oak","coverage":23.9},{"sku":"LVP6ACO","name":"Accomac Oak","coverage":23.9},{"sku":"LVP6SSO","name":"Sugar Sand Oak","coverage":23.9},{"sku":"LVP6DVM","name":"Dorval Maple","coverage":23.9},{"sku":"LVP6PTC","name":"Prestige Cherry","coverage":23.9},{"sku":"LVP6SLA","name":"Sterling Ash","coverage":23.9},{"sku":"LVP6RFO","name":"Rustic French Oak","coverage":23.9}]}],"wpc":[{"id":"8mm","label":"8 mm","cents":429,"finishes":[{"sku":"WPC8UBO","name":"Urban Beige Oak","coverage":18.91},{"sku":"WPC8SFO","name":"Snowfall Oak","coverage":23.72},{"sku":"WPC8RCO","name":"Rustic Chestnut Oak","coverage":23.72},{"sku":"WPC8SMO","name":"Silver Mist Oak","coverage":23.72},{"sku":"WPC8GMO","name":"Golden Meadow Oak","coverage":27.18},{"sku":"WPC8TFO","name":"Twilight Forest Oak","coverage":27.18}]}],"wood":[{"id":"half","label":"1/2 inch","cents":649,"finishes":[{"sku":"NDENAGO7","name":"Amber Grove Oak","coverage":null},{"sku":"NDENSSO7","name":"Sierra Silk Oak","coverage":null},{"sku":"NDENNWO7","name":"Natural White Oak","coverage":null},{"sku":"NDENNSO7","name":"Nordic Sand Oak","coverage":null}]},{"id":"nine","label":"9/16 inch","cents":749,"finishes":[{"sku":"NDENSLO7","name":"Sunlit Oak","coverage":31.07},{"sku":"NDENCTO7","name":"Coastal Oak","coverage":31.07},{"sku":"NDENHBO7","name":"Honey Brown Oak","coverage":31.07},{"sku":"NDENAMO7","name":"Amber Mist Oak","coverage":31.07},{"sku":"NDENSRO7","name":"Sunrise Oak","coverage":31.07},{"sku":"NDENFFO7","name":"Forest Fusion Oak","coverage":31.07},{"sku":"NDENSPO7","name":"Steppe Oak","coverage":31.07},{"sku":"NDENNAH7","name":"Natural Hickory","coverage":31.07},{"sku":"NDENTWO7","name":"Timber Wolf Oak","coverage":31.07},{"sku":"NDENNBBO6","name":"Nissi Beach Brizaillan Oak","coverage":null},{"sku":"NDENBBBO6","name":"Bondi Beach Brazillian Oak","coverage":null}]},{"id":"five","label":"5/8 inch","cents":899,"finishes":[{"sku":"NDENLCRO8","name":"La Concha Red Oak","coverage":null},{"sku":"NDENPORO8","name":"Pantai Ora Red Oak","coverage":null},{"sku":"NDENHBRO8","name":"Harris Beach Red Oak","coverage":null},{"sku":"NDENGHRO8","name":"Grand Haven Red Oak","coverage":null}]}]};
const typeIds=['lvp','wpc','wood'];
const requestedType=new URLSearchParams(location.search).get('type');
const galleryType=document.body.dataset.view==='flooring'?typeIds.find(id=>id===requestedType)||'lvp':null;
const galleryUrl=id=>'flooring.html?type='+id;
const finishPhotoMap=window.flooringPhotos||{};
const finishSpecMap=window.flooringSpecs||{};
const typeNames={lvp:'LVP (SPC)',wpc:'WPC',wood:'Engineered Flooring'};
flooring.wpc.push({id:'10.5mm',label:'10.5 mm',cents:529,finishes:[
 {sku:'WPC10DKC',name:'Dusk Cherry',coverage:27.02},
 {sku:'WPC10STO',name:'Sterling Oak',coverage:27.02}
]});
// Preserve the store's carton figures; fill blanks only with an exact-SKU source.
for(const tiers of Object.values(flooring))for(const tier of tiers)for(const finish of tier.finishes){
 if(finish.coverage==null)finish.coverage=finishSpecMap[finish.sku]?.coverage??null;
}
const $=id=>document.getElementById(id);
const dialog=$('details');
const showroomPhotos={outdoor:'shop-cover',cabinets:'indoor-cabinets',sofa:'patio-furniture',dining:'patio-dining'};
const img=(file,alt)=>'<img loading="lazy" src="'+(showroomPhotos[file]?'../images/showroom/'+showroomPhotos[file]:'assets/'+file)+'.webp" alt="'+alt+'">';
let selected='all',active=null;
if(!galleryType)$('tiles').innerHTML=groups.map(g=>'<button type="button" class="tile" aria-pressed="false" data-group="'+g.id+'">'+img(g.image,g.alt)+'<span>'+g.title+'</span></button>').join('');
const usd=cents=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100);
function boxCents(variant){return Math.round(variant.cents*Math.round(variant.coverage*100)/100);}
function retailRows(id){
 const tiers=flooring[id]; if(!tiers)return '';
 return '<dl class="retail-prices" aria-label="Retail prices per square foot">'+tiers.filter(t=>t.cents!==null).map(t=>'<div><dt>'+t.label+'</dt><dd>'+usd(t.cents)+' <span>/ sq. ft.</span></dd></div>').join('')+'</dl>';
}
const previewPhoto=f=>finishPhotoMap[f.sku]?img(finishPhotoMap[f.sku],f.name+' flooring'):'<div class="finish-placeholder"><span>Finish photo pending</span></div>';
function renderGallery(){
 const product=products.find(x=>x.id===galleryType);
 document.title=product.name+' Colors | Central Home Co.';
 $('gallery-title').textContent=product.name+' Colors';
 $('gallery-tabs').innerHTML=typeIds.map(id=>'<a class="btn outline" href="'+galleryUrl(id)+'"'+(id===galleryType?' aria-current="page"':'')+'>'+typeNames[id]+'</a>').join('');
 const listed=flooring[galleryType].filter(t=>t.finishes.length);
 const count=listed.reduce((sum,t)=>sum+t.finishes.length,0);
 $('gallery-intro').textContent=count+' finishes. Select a color to see the details and estimate carton quantities where coverage is known.';
 $('gallery-groups').innerHTML=listed.map(t=>'<section class="finish-group" aria-labelledby="tier-'+t.id+'"><div class="tier-heading"><h2 id="tier-'+t.id+'">'+t.label+'</h2><span>'+(t.cents===null?'Retail price not confirmed':usd(t.cents)+' / sq. ft.')+'</span></div><div class="cards">'+t.finishes.map(f=>{
 const price=t.cents===null?'Retail price to confirm':usd(t.cents)+' / sq. ft.';
 const box=f.coverage===null?'Carton coverage not confirmed':f.coverage.toFixed(2)+' sq. ft. per carton'+(t.cents===null?'':' · '+usd(boxCents({...t,coverage:f.coverage}))+' per carton');
 return '<article class="card finish-card" data-sku="'+f.sku+'"><div class="card-photo">'+previewPhoto(f)+'</div><div class="card-body"><p class="eyebrow">'+t.label+' · '+typeNames[galleryType]+'</p><h3>'+f.name+'</h3><p class="finish-retail">'+price+'</p><p>'+box+'</p><button type="button" class="btn outline" data-tier="'+t.id+'" data-finish="'+f.sku+'" aria-label="View '+f.name+' details">View color details</button></div></article>';
 }).join('')+'</div></section>').join('');
 const pending=flooring[galleryType].find(t=>t.cents!==null&&!t.finishes.length);
 $('gallery-note').hidden=!pending;
 if(pending)$('gallery-note').textContent=pending.label+' retail: '+usd(pending.cents)+' / sq. ft. The matching finishes haven’t been confirmed.';
}
const outdoorOnly=group=>group==='outdoor'||group==='patio';
const outdoorShowroom='Myrtle Beach showroom only';
const patioPrices=[
 {model:'CM1102',items:[
  ['Lounge chairs (box of 2)',1180,944],['Double-seat lounge chair',1128,902],
  ['Armchair',579,463],['3-seat sofa',1079,864],['End table',177,141],['Coffee table',357,285],['Ottoman (black)',354,238]]},
 {model:'CM1107',items:[['Armchair',933,654],['Daybed / sofa',2124,1489],['Coffee table',438,307]]},
 {model:'CM1005',items:[['Armchair',602],['Sofa',1089],['Coffee table',458]]},
 {model:'CM1108 (black)',items:[['Sofa',2124,1489],['Armchair',933,654],['Coffee table',438,306],['End table',189,133]]}
];
function patioPriceMarkup(){
 return patioPrices.map(({model,items})=>'<section class="patio-retail-group"><h3>'+model+'</h3><dl>'+items.map(([name,retail,sale],index)=>'<div><dt>'+name+'</dt><dd>'+(sale===undefined?'<span class="patio-standard-price">'+usd(retail*100)+'</span>':'<del aria-label="Retail '+usd(retail*100)+'">'+usd(retail*100)+'</del><strong aria-label="Sale '+usd(sale*100)+'">'+usd(sale*100)+'</strong>')+' <button type="button" class="btn outline patio-add" data-patio="'+model+'" data-number="'+index+'" aria-label="Add '+model+' '+name+' to quote list">Add</button></dd></div>').join('')+'</dl></section>').join('');
}
function render(){
 const list=selected==='all'?products:selected==='outdoor'?[...products.filter(p=>p.group===selected),...outdoorCatalog]:products.filter(p=>p.group===selected);
 $('results-title').textContent=selected==='all'?'Featured collections':groups.find(g=>g.id===selected).title;
 $('results-caption').textContent=selected==='all'?'Explore a category to see more.':outdoorOnly(selected)?outdoorShowroom+'.':list.length+' '+(list.length===1?'listing':'listings');
 $('all').hidden=selected==='all';
 $('category-indoor-designer').hidden=selected!=='cabinets';
 $('category-outdoor-designer').hidden=selected!=='outdoor';
 $('patio-retail').hidden=selected!=='patio';
 document.querySelectorAll('.tile').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.group===selected)));
 $('cards').innerHTML=list.map(p=>'<article class="card'+(p.catalogPhoto?' outdoor-catalog-card':'')+'" data-id="'+p.id+'"><div class="card-photo">'+img(p.image,p.alt)+'</div><div class="card-body"><p class="eyebrow">'+groups.find(g=>g.id===p.group).title+'</p><h3>'+p.name+'</h3><p>'+p.brief+'</p>'+(p.priceLabel?'<p class="finish-retail">'+p.priceLabel+'</p>':'')+(outdoorOnly(p.group)?'<p class="showroom-note">'+outdoorShowroom+'</p>':'')+retailRows(p.id)+(p.group==='flooring'?'<a class="btn outline" href="'+galleryUrl(p.id)+'" aria-label="Browse '+p.name+' colors">Browse colors</a>':'<button type="button" class="btn outline" data-product="'+p.id+'">'+p.action+'</button>')+'</div></article>').join('');
}
function cartons(area,waste,coverage){
 if(!Number.isFinite(area)||!Number.isFinite(waste)||!Number.isFinite(coverage)||area<=0||waste<0||waste>50||coverage<=0)return null;
 return Math.ceil((area*(1+waste/100))/coverage-1e-9);
}
function getVariant(){
 const tiers=flooring[active.id];
 const tier=tiers.find(t=>t.id===$('floor-tier').value);
 const finish=tier.finishes.find(f=>f.sku===$('floor-finish').value);
 return {...tier,coverage:finish?.coverage??null};
}
function updateFinishes(initialSku){
 const tier=flooring[active.id].find(t=>t.id===$('floor-tier').value);
 const select=$('floor-finish');
 select.innerHTML=tier.finishes.length?tier.finishes.map(f=>'<option value="'+f.sku+'">'+f.name+'</option>').join(''):'<option>Finishes to be confirmed</option>';
 select.disabled=!tier.finishes.length;
 if(tier.id==='6mm')select.value='LVP6PRO';
 if(tier.id==='8mm')select.value='WPC8RCO';
 if(typeof initialSku==='string'&&tier.finishes.some(f=>f.sku===initialSku))select.value=initialSku;
 calc();
}
function calc(){
 const v=getVariant();
 $('floor-price').textContent=v.cents===null?'Retail price not confirmed':usd(v.cents)+' / sq. ft.';
 const coverage=v.coverage;
 $('box-info').textContent=coverage===null?'Carton coverage and box price not confirmed.':coverage.toFixed(2)+' sq. ft. per carton'+(v.cents===null?'':' · '+usd(boxCents(v))+' per carton');
 const out=$('carton-result');
 if(coverage===null){out.textContent='Carton estimate unavailable for this selection.';return;}
 const count=cartons($('area').valueAsNumber,$('waste').valueAsNumber,coverage);
 out.textContent=count===null?'Enter a positive area and waste from 0% to 50%.':count+' '+(count===1?'carton':'cartons')+' · '+Number((count*coverage).toFixed(2)).toLocaleString('en-US')+' sq. ft.'+(v.cents===null?'':' · Estimated flooring: '+usd(count*boxCents(v)));
}
function appendFinishSpecs(container,finish){
 const section=document.createElement('section');
 section.className='finish-specs';
 const heading=document.createElement('h3');
 heading.textContent='Product specifications';
 section.append(heading);
 const data=finishSpecMap[finish.sku];
 const list=document.createElement('dl');
 for(const [label,value] of [['SKU',finish.sku],...(data?.rows??[])]){
  const term=document.createElement('dt'), detail=document.createElement('dd');
  term.textContent=label;detail.textContent=value;list.append(term,detail);
 }
 section.append(list);
 if(!data){
  const note=document.createElement('p');
  note.textContent='Individual manufacturer specifications aren’t confirmed for this finish.';
  section.append(note);
 }
 container.append(section);
}
function openProduct(id,tierId,finishSku){
 const p=products.find(x=>x.id===id)??outdoorCatalog.find(x=>x.id===id);if(!p)return;active=p;
 const f=flooring[id]?.find(t=>t.id===tierId)?.finishes.find(item=>item.sku===finishSku);
 $('detail-photo').classList.toggle('outdoor-catalog-photo',Boolean(p.catalogPhoto));
 $('detail-photo').innerHTML=f?previewPhoto(f):img(p.image,p.alt);
 $('detail-category').textContent=groups.find(g=>g.id===p.group).title;
 $('detail-title').textContent=f?.name??p.name;$('detail-description').textContent=f?flooring[id].find(t=>t.id===tierId).label+' · '+p.name:p.desc;
 $('detail-facts').hidden=Boolean(f);
 $('detail-facts').innerHTML=f?'':[...(outdoorOnly(p.group)?[outdoorShowroom]:[]),...p.facts].map(t=>'<li>'+t+'</li>').join('');
 renderFulfillment(p);$('detail-quantity').hidden=p.group==='flooring';$('item-quantity').value='1';$('demo-action').textContent=p.group==='flooring'?'Add Color to Quote List':'Add to Quote List';$('action-result').textContent='';
 const floor=$('floor-tool');floor.hidden=p.group!=='flooring';floor.innerHTML='';
 if(!floor.hidden){
 floor.innerHTML='<div class="calculator"><strong>Retail price &amp; carton calculator</strong><div class="calc-fields variant-fields"><label>Thickness<select id="floor-tier">'+flooring[p.id].map(t=>'<option value="'+t.id+'">'+t.label+(t.cents===null?' · Price to confirm':' · '+usd(t.cents)+'/sq. ft.')+'</option>').join('')+'</select></label><label>Finish<select id="floor-finish"></select></label></div><p class="floor-price" id="floor-price"></p><p class="box-info" id="box-info"></p><div class="calc-fields estimate-fields"><label>Area (sq. ft.)<input id="area" type="number" min="1" value="200"></label><label>Extra for cuts (%)<input id="waste" type="number" min="0" max="50" value="10"></label></div><p class="calc-output" role="status" id="carton-result"></p><small>Flooring only. Tax, delivery, and installation aren’t included.</small></div>';
 $('floor-tier').addEventListener('change',updateFinishes);
 $('floor-finish').addEventListener('change',calc);
 $('area').addEventListener('input',calc);
 $('waste').addEventListener('input',calc);
 if(tierId)$('floor-tier').value=tierId;
 updateFinishes(finishSku);
 if(f){
  // The opened color is fixed to the card; use the gallery to compare another finish.
  $('floor-tier').closest('.variant-fields').hidden=true;
  appendFinishSpecs(floor,f);
 }
 }
 dialog.showModal();dialog.querySelector('.close').focus();
}
if(galleryType){
 $('gallery-groups').addEventListener('click',e=>{const b=e.target.closest('[data-finish]');if(b)openProduct(galleryType,b.dataset.tier,b.dataset.finish);});
}else{
 const category=new URLSearchParams(location.search).get('category');
 if(groups.some(g=>g.id===category))selected=category;
 $('patio-retail-groups').innerHTML=patioPriceMarkup();
 $('patio-retail-groups').addEventListener('click',e=>{
  const b=e.target.closest('[data-patio]');
  if(!b)return;
  const model=patioPrices.find(x=>x.model===b.dataset.patio);
  const name=model?.items[Number(b.dataset.number)]?.[0];
  if(name) {
   const message=window.centralQuoteList.save({id:'patio:'+model.model+':'+name,name:model.model+' '+name,detail:'Myrtle Beach showroom only.'});
   b.textContent=message.startsWith('Added')||message.startsWith('Updated')?'Added':'List full';
  }
 });
 $('tiles').addEventListener('click',e=>{const t=e.target.closest('[data-group]');if(t){selected=t.dataset.group;render();}});
$('all').addEventListener('click',()=>{selected='all';render();$('tiles').querySelector('button').focus({preventScroll:true});});
$('cards').addEventListener('click',e=>{const b=e.target.closest('[data-product]');if(b)openProduct(b.dataset.product);});
}
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
function renderFulfillment(p){
 const info={
  cabinets:['Cabinet sizes, panels and trim are confirmed from your design.','Ask us about pickup, delivery, and cabinet assembly for your order.'],
  outdoor:['Outdoor kitchens are available through the Myrtle Beach showroom only.','The showroom will confirm the modules included, display or pickup availability, and delivery or setup options.'],
  patio:['Patio furniture is available through the Myrtle Beach showroom only.','Ask which pieces are included, which sets are on display or available for pickup, and whether your order ships assembled.','Share your ZIP code so the showroom can check delivery and any setup options.'],
  flooring:['Flooring is ordered by the carton. Coordinating trim is confirmed separately.','Ask the showroom to confirm pickup availability. Include your ZIP code if you need a delivery estimate.']
 };
 const box=$('fulfillment'), heading=document.createElement('h3'), list=document.createElement('ul');
 heading.id='fulfillment-title';heading.textContent='Pickup, delivery & assembly';
 for(const line of info[p.group]){const li=document.createElement('li');li.textContent=line;list.append(li);}
 box.replaceChildren(heading,list);
}
$('demo-action').addEventListener('click',()=>{
 let detail=outdoorOnly(active.group)?'Myrtle Beach showroom only.':'Please confirm availability.';
 let id=active.id,name=active.name;
 if(active.group!=='flooring'){
  const qty=$('item-quantity');
  if(!qty.reportValidity()||!Number.isInteger(qty.valueAsNumber)) {
   $('action-result').textContent='Enter a quantity between 1 and 999.';return;
  }
  detail='Quantity: '+qty.valueAsNumber+'. '+detail;
 }
 if(active.group==='flooring'){
  const tier=flooring[id].find(t=>t.id===$('floor-tier').value);
  const finish=tier?.finishes.find(x=>x.sku===$('floor-finish').value);
  if(!finish){$('action-result').textContent='Choose a flooring color first.';return;}
  const area=$('area').valueAsNumber, waste=$('waste').valueAsNumber, qty=cartons(area,waste,finish.coverage);
  name=finish.name;id=finish.sku;
  detail=active.name+' · '+tier.label+' · '+finish.sku+(Number.isFinite(area)&&area>0?' · '+area+' sq. ft. project area':'')+(qty!==null?' · estimated '+qty+' cartons with '+waste+'% extra':'');
 }
 $('action-result').textContent=window.centralQuoteList.save({id,name,detail});
});
if(galleryType)renderGallery();else render();
