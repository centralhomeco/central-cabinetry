'use strict';
(() => {
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
const btn=(label,id,cls='')=>{const b=el('button',cls,label);b.type='button';if(id)b.id=id;return b;};
const work=document.querySelector('.workspace'),scenePanel=work.querySelector('section.panel'),aside=work.querySelector('aside'),reportPanel=document.querySelector('.report');
const setupBar=scenePanel.querySelector('.bar'),roomSection=aside.querySelector('.section'),cabSection=$('cabinetTabs').closest('.section');
setupBar.classList.add('guided-advanced-toolbar');
roomSection.classList.add('guided-room-section');cabSection.classList.add('guided-cabinet-section');
// On phones place finish controls inside the options drawer, keeping the drawing unobstructed.
const finishBar=document.querySelector('.finishBar'),counterColors=document.querySelector('.counterColors');
const finishAnchor=document.createComment('finish controls desktop location');finishBar.before(finishAnchor);
const mobileFinishGroup=el('div','section guided-mobile-finishes');
function placeMobileControls(){
 const mobile=mode==='guided'&&matchMedia('(max-width:770px)').matches;
 if(mobile){
  if(!mobileFinishGroup.isConnected)cabSection.before(mobileFinishGroup);
  mobileFinishGroup.append(finishBar,counterColors);
 }else if(mobileFinishGroup.isConnected){
  finishAnchor.after(finishBar,counterColors);mobileFinishGroup.remove();
 }
}
const nativeType=$('type').closest('label');nativeType.classList.add('guided-native-type');
$('actions').querySelector('.split').classList.add('guided-coordinate-fields');
$('move').classList.add('guided-coordinate-fields');
const coordinateNote=$('actions').querySelector('p.muted');coordinateNote?.classList.add('guided-coordinate-fields');
const bar=el('section','guided-control-bar');
bar.innerHTML='<div class="guided-heading"><div><strong>Make your kitchen yours</strong><small>Start with a layout, then make it your own.</small></div><div class="guided-modes" role="group" aria-label="Designer mode"><button type="button" id="guidedMode" aria-pressed="true">Guided Mode</button><button type="button" id="advancedMode" aria-pressed="false">Advanced Mode</button></div></div><ol class="guided-steps" aria-label="Design steps"><li data-step="1"><span>1</span> Layout</li><li data-step="2"><span>2</span> Measure</li><li data-step="3"><span>3</span> Customize</li><li data-step="4"><span>4</span> Review</li></ol><div class="guided-top-actions"><button type="button" id="guidedNew">New guided design</button><button type="button" id="guidedPhoto">Start from photo</button><p id="guidedCurrentRoom" role="status"></p></div>';
work.before(bar);
const quick=el('div','guided-quickbar');quick.innerHTML='<button type="button" id="guidedOptions" aria-expanded="false">Cabinets & finishes</button><button type="button" id="guidedUndo">Undo</button><button type="button" class="accent" id="guidedReview">Review & get a quote</button>';scenePanel.append(quick);
const drawerHead=el('div','guided-drawer-head');drawerHead.append(el('strong','','Customize your kitchen'),btn('Close','guidedCloseOptions'));aside.prepend(drawerHead);
const shade=el('button','guided-drawer-shade');shade.type='button';shade.setAttribute('aria-label','Close cabinet options');shade.hidden=true;document.body.append(shade);
const finishes=el('div','guided-finishes');finishes.append(el('h2','','Cabinet finish'),el('p','muted','Select a color to see it on your kitchen.'));
const finishGrid=el('div','guided-finish-grid');finishes.append(finishGrid);roomSection.append(finishes);
const visualPicker=el('div','guided-visual-picker');nativeType.before(visualPicker);
const reviewSummary=el('div','guided-quote-summary');reviewSummary.hidden=true;$('quoteImage').before(reviewSummary);
const dialog=el('dialog','guided-start-dialog');dialog.id='guidedStartDialog';dialog.setAttribute('aria-labelledby','guidedDialogTitle');
dialog.innerHTML='<div class="guided-dialog-head"><div><div class="eyebrow">Guided kitchen design</div><h2 id="guidedDialogTitle">Choose your kitchen layout</h2></div><button type="button" id="guidedCancel" aria-label="Close guided setup">Close</button></div><div id="guidedLayoutStep"><p>Pick a starting point. Every cabinet is editable, and you can use your own measurements. Building a new layout replaces the current one; Undo can restore it.</p><div id="guidedLayouts" class="guided-layout-grid"></div><div class="guided-dialog-actions"><button type="button" id="guidedKeep">Continue current design</button><button type="button" class="accent" id="guidedNext">Next: measurements</button></div></div><form id="guidedMeasureStep" hidden novalidate><p>Measure the finished walls from corner to corner. Use inches, or leave the sample values if you are just exploring.</p><div class="guided-measure-layout"><div class="guided-measure-drawing" id="guidedMeasureDrawing"></div><div class="guided-measure-fields"><label>Back wall length (inches)<input id="guidedWidth" type="number" min="36" max="480" step=".5" inputmode="decimal" required></label><label><span id="guidedDepthLabel">Room depth (inches)</span><input id="guidedDepth" type="number" min="36" max="480" step=".5" inputmode="decimal" required></label><label>Floor-to-ceiling height (inches)<input id="guidedHeight" type="number" min="36" max="240" step=".5" inputmode="decimal" required></label><p class="muted">For example, 10 feet = 120 inches. Cabinets keep their real stock dimensions; they are never stretched to fit.</p></div></div><p id="guidedMeasureNotice" class="guided-measure-notice"></p><p id="guidedMeasureError" class="danger" role="alert"></p><div class="guided-dialog-actions"><button type="button" id="guidedBack">Back</button><button type="submit" class="accent">Build my layout</button></div></form>';
document.body.append(dialog);
const choices=[
 {key:'straight',name:'Straight kitchen',description:'One wall, simple and compact.',w:120,d:108},
 {key:'ell',name:'L-shaped kitchen',description:'Two connected walls, left return.',w:144,d:120},
 {key:'ten',name:'10′ × 10′ kitchen',description:'Sample L kitchen with appliances.',w:120,d:120},
 {key:'empty',name:'Start empty',description:'Build your own plan from scratch.',w:120,d:108}
];
let chosen='ell', mode='guided', stage=3, drawer=false, kind='ell';
const guideStore='cc-indoor-designer-mode';
function stateGet(key){try{return localStorage.getItem(key)}catch{return null}}
function statePut(key,val){try{localStorage.setItem(key,val)}catch{}}
const savedLayout=!!stateGet('cc-kitchen-v1');
const icon=(type)=>{
 const stroke='#556c60',fill='#e8efe7',glass='#cedfe5';const R=(x,y,w,h,f=fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="1" fill="'+f+'" stroke="'+stroke+'" stroke-width="1.5"/>';
 const L=(x1,y1,x2,y2)=>'<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="'+stroke+'" stroke-width="1.5" fill="none"/>';
 const splitDoors=(x,y,w,h)=>R(x,y,w/2,h)+R(x+w/2,y,w/2,h)+R(x+w/2-5,y+4,2,8,stroke)+R(x+w/2+3,y+4,2,8,stroke);
 let shape='';
 if(['drawer','drawer2'].includes(type)){let n=type==='drawer'?3:2;for(let i=0;i<n;i++)shape+=R(15,9+i*28/n,42,28/n-1)+R(32,12+i*28/n,8,1.5,stroke);}
 else if(['sink','farmSink'].includes(type)){shape=splitDoors(15,17,42,21)+R(11,11,50,6,glass)+'<path d="M34 11V5Q42 1 42 9" fill="none" stroke="'+stroke+'" stroke-width="2"/>';if(type==='farmSink')shape+=R(21,12,30,9,'#dfe7e9');}
 else if(['wall','glassWall','fridgeWall'].includes(type))shape=splitDoors(16,5,40,31)+(type==='glassWall'?R(20,9,12,21,glass)+R(40,9,12,21,glass):'');
 else if(['pantry','oven','doubleOven'].includes(type)){shape=splitDoors(22,2,28,38);if(type!=='pantry'){shape+=R(26,12,20,10,'#a6b0b5');if(type==='doubleOven')shape+=R(26,24,20,10,'#a6b0b5');}else shape+=L(22,15,50,15);}
 else if(['lazyCorner','pipeCorner','blindBase','diagonalWall','blindWall'].includes(type)){shape='<path d="M12 10H60V40H41V25H12Z" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.8"/>'+L(41,25,41,10);}
 else if(['fridge','range','dishwasher'].includes(type)){shape=R(20,4,32,34,'#ccd4d4');if(type==='fridge')shape+=L(36,4,36,38)+L(20,23,52,23);else if(type==='range')shape+=R(24,14,24,18,'#7b8b8b')+R(25,7,22,3,stroke);else shape+=R(25,8,22,3,stroke);}
 else if(['filler','wallFiller','fridgePanel','dishwasherPanel'].includes(type))shape=R(30,4,12,35);
 else shape=splitDoors(15,9,42,29)+R(12,7,48,3,'#bfcbbd');
 return '<svg viewBox="0 0 72 44" aria-hidden="true" focusable="false">'+shape+'</svg>';
};
function layoutArt(key,measured=false){
 const ell=key==='ell'||key==='ten',none=key==='empty';
 return '<svg viewBox="0 0 200 115" role="img" aria-label="'+(measured?'Measure the back wall and '+(ell?'left return':'room depth'):'Sample floor plan')+'"><rect x="28" y="20" width="148" height="75" rx="4" fill="#f2f5f1" stroke="#667568" stroke-width="2"/>'+(!none?'<path d="M29 34H174" stroke="#30644b" stroke-width="22"/>'+ (ell?'<path d="M40 35V94" stroke="#30644b" stroke-width="22"/>':'')+'<path d="M71 23V45M113 23V45M151 23V45'+(ell?'M29 65H51':'')+'" stroke="#f3f7f1" stroke-width="2"/>':'')+(key==='ten'?'<rect x="137" y="25" width="31" height="18" fill="#cbd7dc"/><rect x="32" y="74" width="17" height="18" fill="#cbd7dc"/>':'')+(measured?'<path d="M28 13H176M28 7V18M176 7V18M19 20V95M14 20H24M14 95H24" stroke="#a86610" stroke-width="2" fill="none"/><text x="102" y="10" text-anchor="middle" font-size="8" fill="#754a12">BACK WALL</text><text x="9" y="61" text-anchor="middle" transform="rotate(-90 9 61)" font-size="7" fill="#754a12">'+(ell?'LEFT RETURN':'ROOM DEPTH')+'</text>':'')+'</svg>';
}
const cards=choices.map(choice=>{
 const b=btn('','','guided-layout-choice');b.dataset.kind=choice.key;b.setAttribute('aria-pressed',String(choice.key===chosen));b.innerHTML=layoutArt(choice.key)+'<strong>'+choice.name+'</strong><small>'+choice.description+'</small>';
 b.onclick=()=>{chosen=choice.key;cards.forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.kind===chosen)))};return b;
});$('guidedLayouts').append(...cards);
function setStage(n){stage=n;bar.querySelectorAll('[data-step]').forEach(x=>{const k=Number(x.dataset.step);x.dataset.state=k<n?'done':k===n?'current':'todo';if(k===n)x.setAttribute('aria-current','step');else x.removeAttribute('aria-current');});}
function setDrawer(open){drawer=open;document.body.classList.toggle('guided-drawer-open',mode==='guided'&&drawer);shade.hidden=!drawer||mode!=='guided';$('guidedOptions').setAttribute('aria-expanded',String(drawer));if(drawer&&matchMedia('(max-width:770px)').matches)$('guidedCloseOptions').focus({preventScroll:true});}
function setMode(value){mode=value;document.body.classList.toggle('guided-mode',mode==='guided');$('guidedMode').setAttribute('aria-pressed',String(mode==='guided'));$('advancedMode').setAttribute('aria-pressed',String(mode==='advanced'));statePut(guideStore,mode);placeMobileControls();if(mode==='advanced'){setDrawer(false);if(dialog.open)dialog.close();}else {setStage(3);refreshPicker();}requestAnimationFrame(()=>{fitCamera();draw()});}
function openSetup(){chosen=kind||'ell';cards.forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.kind===chosen)));$('guidedDialogTitle').textContent='Choose your kitchen layout';$('guidedLayoutStep').hidden=false;$('guidedMeasureStep').hidden=true;setDrawer(false);setStage(1);dialog.showModal();}
function openMeasure(){
 const ch=choices.find(c=>c.key===chosen);
 $('guidedLayoutStep').hidden=true;$('guidedMeasureStep').hidden=false;$('guidedDialogTitle').textContent='Measure your kitchen';
 $('guidedWidth').value=ch.key==='empty'?S.w:ch.w;$('guidedDepth').value=ch.key==='empty'?S.d:ch.d;$('guidedHeight').value=S.wall||96;
 $('guidedDepthLabel').textContent=ch.key==='ell'||ch.key==='ten'?'Left return wall / room depth (inches)':'Room depth (inches)';
 $('guidedMeasureDrawing').innerHTML=layoutArt(ch.key,true);$('guidedMeasureNotice').textContent=ch.key==='ten'?'The standard sample is 120 × 120 inches. Other sizes create an editable L-shaped starting layout.':'A measured starter layout is not a final installation plan. Confirm appliance openings and clearances with us.';
 $('guidedMeasureError').textContent='';setStage(2);$('guidedWidth').focus();
}
function starter(k,w,d,wall){
 const preset=newLayout(k);Object.assign(preset,{w,d,wall,finish:S.finish,trim:{...S.trim}});
 if(k==='empty'){preset.items=[];return preset}
 const fits=p=>{const [pw,pd]=ext(p);return p.x>=0&&p.z>=0&&p.x+pw<=w+.01&&p.z+pd<=d+.01&&cabinetTop(p)<=wall+.01};
 if(preset.items.every(fits))return preset;
 // A short measured run is made from real catalog widths instead of scaling the sample.
 const out={w,d,wall,finish:S.finish,trim:{...S.trim},items:[]};
 const add=(type,width,x,z,rot=0,h=C[type][3][0])=>{const p=pick(type,width,x,z,rot,h);if(fits(p)&&!out.items.some(q=>intersects(q,p))){out.items.push(p);return true}return false};
 const upper=(width,x,z,rot=0,kind='wall')=>{const h=heights(kind,width).filter(h=>h<=Math.min(30,wall-WALL_CABINET_BOTTOM)).pop();if(h)add(kind,width,x,z,rot,h);};
 let x=0,z=0;
 if(k==='ell'||k==='ten'){
  if(w>=36&&d>=36&&add('lazyCorner',36,0,0)){x=36;z=36;upper(24,0,0,0,'diagonalWall');}
 }
 const pickWidth=(type,remaining,preferred)=>preferred.find(n=>n<=remaining&&C[type][1].includes(n));
 function runMain(type,preferred,withUpper=false){const width=pickWidth(type,w-x,preferred);if(!width)return false;const at=x;if(add(type,width,at,0)){x+=width;if(withUpper)upper(width,at,0);return true}return false}
 function runReturn(type,preferred,withUpper=false){const width=pickWidth(type,d-z,preferred);if(!width)return false;const at=z;if(add(type,width,0,at,3)){z+=width;if(withUpper)upper(width,0,at,3);return true}return false}
 if(k==='straight'||x===0){
  if(w>=84){runMain('drawer',[24,21,18,15,12],true);runMain('sink',[30,27,24]);runMain('range',[30]);}
  else runMain('sink',[30,27,24]);
  runMain('base',[36,33,30,27,24,21,18,15,12,9],true);
 }else{
  runMain('sink',[30,27,24]);runMain('drawer',[30,24,21,18,15,12],true);runMain('base',[36,33,30,27,24,21,18,15,12,9],true);
  runReturn('range',[30]);if(k==='ten')runReturn('fridge',[36,33,30]);runReturn('base',[36,33,30,27,24,21,18,15,12,9],true);
 }
 return out;
}
function createMeasured(){
 const w=round(Number($('guidedWidth').value)),d=round(Number($('guidedDepth').value)),wall=round(Number($('guidedHeight').value));
 if(![w,d,wall].every(Number.isFinite)||w<36||w>480||d<36||d>480||wall<36||wall>240){$('guidedMeasureError').textContent='Enter a width and depth from 36 to 480 inches, and a wall height from 36 to 240 inches.';return}
 kind=chosen;remember();S=starter(chosen,w,d,wall);selected=null;groupIds.clear();dialog.close();syncRoom();setView('iso');fitCamera();update();setStage(3);tell(S.items.length?'Starter layout created. Cabinet sizes are unchanged; customize to fit your project.':'Room is ready. Choose cabinets to start your layout.');work.scrollIntoView({block:'start',behavior:'smooth'});
}
const finishButtons=Object.entries(swatches).map(([name,colors])=>{const b=btn('','','guided-finish-choice');b.dataset.finish=name;b.setAttribute('aria-pressed',String(S.finish===name));const s=el('span','guided-finish-sample');s.style.background=colors[0];b.append(s,el('span','',name));b.onclick=()=>{$('finish').value=name;$('finish').onchange();refreshSummary()};return b;});finishGrid.append(...finishButtons);
let pickerKey='';
function refreshPicker(){
 const tab=CABINET_TABS[cabinetTab];if(!tab)return;
 const key=tab[0]+':'+$('type').value;
 if(pickerKey===key)return;pickerKey=key;
 visualPicker.replaceChildren(...tab[2].map(type=>{const b=btn('','','guided-cabinet-choice');b.dataset.type=type;b.setAttribute('aria-pressed',String($('type').value===type));b.innerHTML=icon(type)+'<span>'+C[type][0]+'</span>';
 b.onclick=()=>{$('type').value=type;$('type').onchange();refreshPicker();};return b;}));
}
function refreshSummary(){
 if(mode!=='guided')return;
 const count=cabinetItems().length;
 $('guidedCurrentRoom').textContent=S.w+'″ × '+S.d+'″ room · '+S.finish+' · '+count+' '+(count===1?'cabinet':'cabinets');
 finishButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.finish===S.finish)));
 $('guidedUndo').disabled=$('undo').disabled;$('guidedReview').disabled=!count;
 refreshPicker();
}
const oldReport=report;
report=function(){oldReport();refreshSummary()};
const originalAdd=$('add').onclick;
$('add').onclick=()=>{
 if(mode!=='guided')return originalAdd();
 const type=$('type').value,size=Number($('width').value),h=Number($('height').value);
 const item=type==='fridgePanel'?pick(type,C[type][1][0],0,0,0,h,size):pick(type,size,0,0,0,h);
 const p=type==='fridgePanel'?fitFridgePanel(item):type==='dishwasherPanel'?fitSidePanel(item,'dishwasher'):alignFridgeUpper(fitAdd(item));
 if(!inRoom(p)||!valid(p)||cabinetTop(p)>S.wall+.01){tell('That size does not fit in the available room. Try a smaller size or change the room measurements. Advanced Mode allows positioning outside the room guide.');return}
 remember();S.items.push(p);groupIds.clear();selected=p.id;update();tell(C[p.type][0]+' added and aligned.');if(matchMedia('(max-width:770px)').matches){setDrawer(false);scenePanel.scrollIntoView({block:'start',behavior:'smooth'});}fitCamera();draw();
};
for(const b of pickerButtons){b.addEventListener('click',refreshPicker);b.addEventListener('keydown',()=>requestAnimationFrame(refreshPicker));}
$('type').addEventListener('change',refreshPicker);
$('guidedMode').onclick=()=>{setMode('guided');setStage(3)};
$('advancedMode').onclick=()=>setMode('advanced');
$('guidedNew').onclick=openSetup;
$('guidedPhoto').onclick=()=>{$('openPhotoImport').click();setStage(3)};
$('guidedOptions').onclick=()=>setDrawer(!drawer);
$('guidedCloseOptions').onclick=()=>setDrawer(false);shade.onclick=()=>setDrawer(false);
$('guidedUndo').onclick=()=>{$('undo').click();refreshSummary()};
$('guidedReview').onclick=()=>{if(!cabinetItems().length)return;setDrawer(false);setStage(4);setView('iso');$('requestQuote').click()};
$('guidedNext').onclick=openMeasure;
$('guidedKeep').onclick=()=>{dialog.close();setStage(3);refreshSummary()};
$('guidedCancel').onclick=()=>{dialog.close();setStage(3)};
$('guidedBack').onclick=()=>{$('guidedMeasureStep').hidden=true;$('guidedLayoutStep').hidden=false;$('guidedDialogTitle').textContent='Choose your kitchen layout';setStage(1)};
$('guidedMeasureStep').onsubmit=e=>{e.preventDefault();createMeasured()};
dialog.addEventListener('close',()=>{if(stage<3)setStage(3)});
$('quoteDialog').addEventListener('close',()=>{if(mode==='guided')setStage(3)});
$('requestQuote').addEventListener('click',()=>{
 if(mode!=='guided')return;setStage(4);reviewSummary.replaceChildren();
 reviewSummary.hidden=false;
 reviewSummary.append(el('strong','','Your selected kitchen'),el('p','',S.w+'″ × '+S.d+'″ room · '+S.finish+' · '+cabinetItems().length+' cabinets'));
 const warning=S.items.some(p=>!inRoom(p)||cabinetTop(p)>S.wall+.01);
 if(warning)reviewSummary.append(el('p','danger','Some pieces extend past the measured room guides. Verify your fit before ordering.'));
 const details=el('details','guided-review-details');details.open=true;details.append(el('summary','','Cabinet list & quantities'));const ul=el('ul');for(const entry of bill())ul.append(el('li','',entry.n+' × '+C[entry.p.type][0]+' — '+entry.p.w+'″ W × '+entry.p.h+'″ H'));details.append(ul);reviewSummary.append(details);
});
$('advancedMode').addEventListener('click',()=>{reviewSummary.hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer&&!$('quoteDialog').open&&!dialog.open){e.preventDefault();setDrawer(false)}});
matchMedia('(max-width:770px)').addEventListener('change',()=>{setDrawer(false);placeMobileControls();requestAnimationFrame(()=>{fitCamera();draw()})});
setMode(stateGet(guideStore)==='advanced'?'advanced':'guided');
refreshSummary();
if(mode==='guided'&&!savedLayout&&!stateGet('cc-guided-intro-seen')){statePut('cc-guided-intro-seen','1');openSetup()}
})();
