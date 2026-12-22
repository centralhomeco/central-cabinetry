'use strict';
const $=id=>document.getElementById(id);
const uniqueSorted=values=>[...new Set(values)].sort((a,b)=>a-b);
const fromCatalog=(type,name,y,label)=>{
 const rows=CABINET_CATALOG[type];
 return [name,uniqueSorted(rows.map(r=>r[0])),rows[0][2],uniqueSorted(rows.map(r=>r[1])),y,label]
};
const FRIDGE_HEIGHT=70,DEFAULT_UPPER_TOP=84,BASE_HEIGHT=34.5,WALL_CABINET_BOTTOM=54;
const WALL_BASE_TYPES=new Set(['wall','glassWall','diagonalWall','blindWall','fridgeWall']);
const bodyHeight=p=>p.asBase?BASE_HEIGHT:p.h;
const cabinetTop=p=>p.y+bodyHeight(p);
const C={
 base:fromCatalog('base','Door base',0,'B'),
 drawer:fromCatalog('drawer','Drawer base',0,'DB'),
 drawer2:fromCatalog('drawer2','Two-drawer base',0,'DB'),
 sink:fromCatalog('sink','Sink base',0,'SB'),
 farmSink:fromCatalog('farmSink','Farmhouse sink base',0,'FSB'),
 wall:fromCatalog('wall','Wall cabinet',WALL_CABINET_BOTTOM,'W'),
 glassWall:fromCatalog('glassWall','Glass-front wall cabinet',WALL_CABINET_BOTTOM,'GW'),
 dishwasherPanel:fromCatalog('dishwasherPanel','Dishwasher end panel',0,'DWEP'),
 fridgePanel:fromCatalog('fridgePanel','Refrigerator side panel',0,'REP'),
 fridgeWall:fromCatalog('fridgeWall','Over-fridge cabinet (24″ deep)',72,'RW'),
 pantry:fromCatalog('pantry','Tall pantry',0,'BRM'),
 oven:fromCatalog('oven','Oven tower',0,'OV'),
 doubleOven:fromCatalog('doubleOven','Double-oven tower',0,'OVD'),
 filler:fromCatalog('filler','Base filler',0,'BF'),
 wallFiller:fromCatalog('wallFiller','Wall filler',54,'WF'),
 lazyCorner:fromCatalog('lazyCorner','Lazy Susan corner base',0,'LSB'),
 pipeCorner:fromCatalog('pipeCorner','Pie-cut corner base',0,'PCB'),
 blindBase:fromCatalog('blindBase','Blind corner base',0,'RBCB'),
 diagonalWall:fromCatalog('diagonalWall','Diagonal wall corner',WALL_CABINET_BOTTOM,'WDC'),
 blindWall:fromCatalog('blindWall','Blind wall corner',WALL_CABINET_BOTTOM,'BCW'),
 photoFiller:['Pantry-end filler',[3],1.5,[93],0,'F'],
 photoWine:['Lattice wine rack & stemware rail',[24],12,[21],54,'WR'],
 photoBay:['Open under-counter bay',[24],24,[34.5],0,'BAY'],
 dishwasher:['Dishwasher opening',[24],24,[34.5],0,'DW'],
 range:['Range opening',[30,36],24,[36],0,'OPEN'],
 fridge:['Refrigerator opening',[30,33,36],28,[FRIDGE_HEIGHT],0,'OPEN']
};
// Center-panel colors sampled from the actual cabinet-style images; shaded faces are illustrative.
const swatches={
 "White Shaker":["#eaeaea","#ececec","#bebebe","#b0b0b0"],
 "Vanilla Shaker":["#f3ebe2","#f4ede5","#c5beb7","#b6b0aa"],
 "Tan Shaker":["#cdc6bd","#d2cbc3","#a6a099","#9a958e"],
 "Gray Shaker":["#a3a1a4","#aba9ac","#848285","#7a797b"],
 "Natural Shaker":["#d5b788","#d9bd93","#ad946e","#a08966"],
 "Ebony Shaker":["#38271e","#493327","#281b14","#21150f"],
 "Vanilla Breeze":["#f4eae2","#f5ece5","#c6beb7","#b7b0aa"],
 "Oxford Gray Shaker":["#928d91","#9c979b","#767275","#6e6a6d"],
 "Classic Cherry":["#79271e","#853a32","#622018","#5b1d17"],
 "Manchester":["#924624","#9c5738","#76391d","#6e351b"]
};
const round=x=>Math.round(x*2)/2, clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
const clone=o=>JSON.parse(JSON.stringify(o));
const FINISH_DETAILS={counter:'Countertop',crown:'Crown molding'};
const COUNTER_FINISHES={
 white:{name:'White',top:'#f6f5ee',edge:'#b8beb6'},
 cream:{name:'Warm cream',top:'#d6d1ba',edge:'#a09d88'},
 gray:{name:'Light gray',top:'#b8bfc2',edge:'#838b91'},
 charcoal:{name:'Charcoal',top:'#464d51',edge:'#303639'},
 calacatta:{name:'Soft Calacatta',top:'#f0eee5',edge:'#bdb9ad',vein:'#807c73',mist:'#a69f91',alpha:.48,gap:21,slope:.28,bend:3.3,ribbon:1.15,stone:true},
 taj:{name:'Taj Mahal–inspired',top:'#ebe1c9',edge:'#b3a58b',vein:'#a58c6c',mist:'#bfa88d',alpha:.46,gap:16,slope:.15,bend:2.6,ribbon:1.85,stone:true},
 soapstone:{name:'Honed Soapstone',top:'#3d4645',edge:'#2b3332',vein:'#c0c4b5',mist:'#8d9e92',alpha:.42,gap:27,slope:.34,bend:3.8,ribbon:.7,stone:true}
};
const counterFinishKey=()=>Object.hasOwn(COUNTER_FINISHES,S.trim?.counterColor)?S.trim.counterColor:'cream';
const counterFinish=()=>{
 const key=counterFinishKey(),f=COUNTER_FINISHES[key];
 return S.photoDraft&&key==='calacatta'?{...f,top:'#f3eee2',edge:'#b9b2a5',vein:'#535856',mist:'#85827a',alpha:.57,gap:15,slope:.34,bend:4.55,ribbon:2.25}:f;
};
const cabinetColors=()=>swatches[S.finish]||swatches['White Shaker'];
const PHOTO_MEASUREMENT='Measured reference: 116″ overall, including a 3″ pantry-end filler.';
const PHOTO_NOTICE='Individual cabinet and opening sizes, filler height, and finishes are estimates. Verify before quoting or ordering.';
const photoNotice=()=>S.photoMeasured?PHOTO_MEASUREMENT+' '+PHOTO_NOTICE:'Photo draft: '+PHOTO_NOTICE;
// A shared field in inches prevents cabinet seams from restarting the veins.
function stonePaths(points,finish){
 if(!finish.stone)return [];
 const mix=i=>{const n=Math.sin(i*93.17+7.52)*36291.71;return n-Math.floor(n)};
 const x0=Math.floor(Math.min(...points.map(p=>p[0]))/2)*2-2,x1=Math.max(...points.map(p=>p[0]))+3;
 const a=Math.min(...points.map(([x,z])=>z-x*finish.slope))-18,b=Math.max(...points.map(([x,z])=>z-x*finish.slope))+18;
 const paths=[];
 for(let i=Math.floor(a/finish.gap);i<=Math.ceil(b/finish.gap);i++){
  const seed=mix(i),phase=seed*12,offset=i*finish.gap+(seed-.5)*finish.gap*.7;
  const main=[],branch=[];
  for(let x=x0;x<=x1;x+=2){
   const z=offset+x*finish.slope+finish.bend*Math.sin(x*.095+phase)+.95*Math.sin(x*.28+phase*1.7)+.32*Math.sin(x*.73+phase);
   main.push([x,z]);
   const split=Math.sin(x*.031+phase);
   branch.push([x,z+split*split*(1.7+seed*2.6)+.6*Math.sin(x*.17+phase)]);
  }
  paths.push({points:main,width:finish.ribbon*(.48+seed*.34),color:finish.vein,alpha:finish.alpha});
  if(seed>.26)paths.push({points:branch,width:finish.ribbon*.92,color:finish.mist,alpha:finish.alpha*.53});
 }
 return paths;
}
function traceSurface(poly){
 poly.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
}
function paintStone(points,project,holes=[]){
 const finish=counterFinish();if(!finish.stone)return;
 ctx.save();ctx.beginPath();traceSurface(points.map(project));holes.forEach(traceSurface);ctx.clip('evenodd');
 ctx.lineJoin='round';ctx.lineCap='round';
 for(const p of stonePaths(points,finish)){
  ctx.globalAlpha=p.alpha;
  line(p.points.map(project),p.color,clamp(p.width*k,.5,2.9));
 }
 ctx.restore();
}
const pick=(type,w,x,z,rot=0,h=C[type][3][0],depth)=>({id:Math.random().toString(36).slice(2),type,w,h,d:CABINET_CATALOG[type]?.find(r=>r[0]===w&&r[1]===h&&(depth===undefined||r[2]===depth))?.[2]??C[type][2],y:C[type][4],x,z,rot});
function newLayout(kind){
 const state={trim:{},w:kind==='ell'?144:120,d:kind==='ell'?120:108,wall:96,finish:'White Shaker',items:[]};
 if(kind==='empty')return state;
 if(kind==='photo'){
  Object.assign(state,{w:116,d:72,wall:99,finish:'Gray Shaker',photoDraft:true,photoMeasured:true,trim:{counter:true,counterColor:'calacatta',crown:true}});
  const item=(type,w,x,h,y,extra={})=>({...pick(type,w,x,0,0,h),y,...extra});
  state.items=[
   item('photoFiller',3,0,93,0,{z:22.5}),
   item('pantry',15,3,93,0,{photoFace:'pantry'}),
   item('base',21,18,34.5,0,{photoFace:'drawerDoor'}),
   item('photoBay',23,39,34.5,0),
   item('sink',30,62,34.5,0,{photoFace:'sink',sinkCutoutOnly:true}),
   item('drawer',24,92,34.5,0),
   item('photoWine',24,18,21,54),
   item('wall',24,18,18,75,{photoFace:'lift'}),
   item('glassWall',18,42,39,54,{photoFace:'glass'}),
   item('glassWall',30,60,30,63,{photoFace:'glass'}),
   item('glassWall',24,90,39,54,{photoFace:'glass',singleDoor:true})
  ];
  return state;
 }
 if(kind==='ten'){
  state.d=120;
  state.window={x:57,width:36,sill:43,height:36};
  state.items=[
   pick('lazyCorner',36,0,0),
   pick('dishwasher',24,36,0),
   pick('sink',30,60,0),
   pick('drawer',30,90,0),
   pick('range',30,0,36,3),
   pick('base',18,0,66,3),
   pick('fridge',36,0,84,3),
   pick('diagonalWall',24,0,0,0,30),
   pick('wall',24,24,0,0,30),
   pick('wall',24,96,0,0,30),
   pick('wall',18,0,66,3,30),
   pick('fridgeWall',36,0,84,3,12)
  ];
 }else if(kind==='ell'){
  // A 36-inch Lazy Susan joins both runs in the floor plan.
  state.items=[
   pick('lazyCorner',36,0,0),
   pick('sink',30,36,0),
   pick('range',30,66,0),
   pick('base',24,96,0),
   pick('pantry',24,120,0),
   pick('base',24,0,36,3),
   pick('drawer',30,0,60,3),
   pick('diagonalWall',24,0,0,0,30),
   pick('wall',24,24,0,0,30),
   pick('wall',24,96,0,0,30),
   pick('wall',24,0,24,3,30)
  ];
 }else{
  state.items=[pick('drawer',24,0,0),pick('sink',30,24,0),pick('range',30,54,0),pick('base',36,84,0),
   pick('wall',24,0,0,0,30),pick('wall',36,84,0,0,30)];
 }
 return state;
}
let S=newLayout('ell'), selected=null, view='iso', az=.41, zoom=1, undo=[], hit=[], drag=null, ghost=null, groupGhost=[], marquee=null;
let groupIds=new Set(),endDoorFocus=null;
function upgradeFridges(saved){
 const expected=newLayout('ten').items;
 const fields=['type','w','h','d','y','x','z','rot'];
 const legacy=expected.map(p=>({...p,h:p.type==='fridge'?72:p.type==='fridgeWall'?15:p.h}));
 const previousPreset=saved.w===120&&saved.d===120&&saved.window?.x===57&&saved.items.length===legacy.length&&
  legacy.every(q=>saved.items.some(p=>fields.every(k=>p[k]===q[k])));
 for(const p of saved.items){
  if(p.type==='fridge')p.h=FRIDGE_HEIGHT;
  if(previousPreset&&p.type==='fridgeWall')p.h=12;
 }
 return saved;
}
try{
 const saved=JSON.parse(localStorage.getItem('cc-kitchen-v1'));
 if(saved&&Array.isArray(saved.items)&&Object.hasOwn(swatches,saved.finish))
  S=upgradeFridges({...saved,wall:Number.isFinite(saved.wall)?saved.wall:96});
}catch{}
const canvas=$('scene'), ctx=canvas.getContext('2d');
const lCorner=p=>p.type==='lazyCorner'||p.type==='pipeCorner';
const cornerShape=p=>lCorner(p)||p.type==='diagonalWall';
const blind=p=>p.type==='blindBase'||p.type==='blindWall';
const runDepth=p=>cornerShape(p)?p.w:p.d;
function ext(p){const d=runDepth(p);return p.rot%2?[d,p.w]:[p.w,d]}
const rect=(x,z,w,d)=>[[x,z],[x+w,z],[x+w,z+d],[x,z+d]];
function outline(p){
 const {w,d}=p;
 if(lCorner(p))return [[0,0],[w,0],[w,d],[d,d],[d,w],[0,w]];
 if(p.type==='diagonalWall')return [[0,0],[w,0],[w,d],[d,w],[0,w]];
 return rect(0,0,w,d);
}
function frontEdges(p){
 const o=outline(p),ids=lCorner(p)?[2,3]:[2];
 return ids.map(i=>[o[i],o[i+1]]);
}
function collisionPolys(p){
 const parts=lCorner(p)?[rect(0,0,p.w,p.d),rect(0,p.d,p.d,p.w-p.d)]:[outline(p)];
 return parts.map(poly=>poly.map(([u,v])=>{const [x,,z]=coord(p,u,0,v);return [x,z]}));
}
function polyOverlap(a,b){
 for(const p of [a,b])for(let i=0;i<p.length;i++){
  const [x,z]=p[i],[xx,zz]=p[(i+1)%p.length],n=Math.hypot(xx-x,zz-z);
  if(!n)continue;
  const project=([u,v])=>((z-zz)*u+(xx-x)*v)/n;
  const aa=a.map(project),bb=b.map(project);
  if(Math.max(...aa)<=Math.min(...bb)+.01||Math.max(...bb)<=Math.min(...aa)+.01)return false;
 }
 return true;
}
function heights(type,w){const rows=CABINET_CATALOG[type];return rows?uniqueSorted(rows.filter(r=>r[0]===w).map(r=>r[1])):C[type][3]}
function intersects(a,b){const [aw,ad]=ext(a),[bw,bd]=ext(b);return a.x<b.x+bw-.01&&a.x+aw>b.x+.01&&a.z<b.z+bd-.01&&a.z+ad>b.z+.01&&a.y<cabinetTop(b)-.01&&cabinetTop(a)>b.y+.01&&(!cornerShape(a)&&!cornerShape(b)||collisionPolys(a).some(x=>collisionPolys(b).some(y=>polyOverlap(x,y))))}
function inRoom(p){const [w,d]=ext(p);return p.x>=0&&p.z>=0&&p.x+w<=S.w+.01&&p.z+d<=S.d+.01}
function valid(p){const [w,d]=ext(p);return Number.isFinite(p.x+w)&&Number.isFinite(p.z+d)&&!S.items.some(q=>q.id!==p.id&&intersects(p,q))}
function remember(){undo.push(clone(S));if(undo.length>35)undo.shift()}
function tell(s){$('msg').textContent=s}
function persist(){try{localStorage.setItem('cc-kitchen-v1',JSON.stringify(S))}catch{}}
function update(){$('islandSaveResult').hidden=true;syncFridgePanels();persist();report();draw()}
function move(p,patch){const next=alignFridgeUpper({...p,...patch});if(!valid(next)){tell('That position overlaps another piece or the coordinates are invalid.');return false}remember();Object.assign(p,next);update();return true}
function setOptions(id,values,format){$(id).replaceChildren(...values.map(v=>new Option(format(v),v)))}
const inches=n=>n+'″';
const CABINET_TABS=[
 ['base','Base',['base','drawer','drawer2','sink','farmSink','lazyCorner','pipeCorner','blindBase']],
 ['wall','Wall',['wall','glassWall','diagonalWall','blindWall','fridgeWall']],
 ['tall','Tall',['pantry','oven','doubleOven']],
 ['fillers','Fillers',['filler','wallFiller','fridgePanel','dishwasherPanel']],
 ['appliances','Appliances',['dishwasher','range','fridge']]
];
let cabinetTab=-1;
const pickerMemory=new Map();
const pickerButtons=CABINET_TABS.map(([key,label],i)=>{
 const b=document.createElement('button');
 b.type='button';b.id='cabinetTab-'+key;b.textContent=label;
 b.setAttribute('role','tab');b.setAttribute('aria-controls','cabinetPicker');
 b.onclick=()=>setCabinetTab(i);
 b.onkeydown=e=>{
  let next=i;
  if(e.key==='ArrowRight')next=(i+1)%CABINET_TABS.length;
  else if(e.key==='ArrowLeft')next=(i+CABINET_TABS.length-1)%CABINET_TABS.length;
  else if(e.key==='Home')next=0;
  else if(e.key==='End')next=CABINET_TABS.length-1;
  else return;
  e.preventDefault();setCabinetTab(next);pickerButtons[next].focus();
 };
 return b;
});
$('cabinetTabs').replaceChildren(...pickerButtons);
function restoreOption(id,value){
 const select=$(id);
 if([...select.options].some(o=>o.value===value))select.value=value;
}
function setCabinetTab(index){
 if(index===cabinetTab)return;
 if(cabinetTab>=0)pickerMemory.set(cabinetTab,[$('type').value,$('width').value,$('height').value]);
 cabinetTab=index;
 const [key,,types]=CABINET_TABS[index],saved=pickerMemory.get(index)||[];
 pickerButtons.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===index));b.tabIndex=i===index?0:-1});
 $('cabinetPicker').setAttribute('aria-labelledby',pickerButtons[index].id);
 $('typeLabel').textContent=key==='appliances'?'Appliance':'Cabinet type';
 setOptions('type',types,k=>C[k][0]);restoreOption('type',saved[0]);
 setWidths();restoreOption('width',saved[1]);setHeights();restoreOption('height',saved[2]);
}
function setWidths(){
 const type=$('type').value, panel=type==='fridgePanel';
 $('widthLabel').textContent=panel?'Panel depth':type==='dishwasherPanel'?'Panel width':'Width';
 $('panelNote').hidden=!panel;
 setOptions('width',panel?uniqueSorted(CABINET_CATALOG.fridgePanel.map(r=>r[2])):C[type][1],inches);
 setHeights();
}
function setHeights(){
 const type=$('type').value,previous=+$('height').value,list=type==='fridgePanel'?C[type][3]:heights(type,+$('width').value);
 setOptions('height',list,type==='fridgePanel'?()=> 'Auto-match':inches);
 if(list.includes(previous))$('height').value=previous;
 else if(['wall','glassWall'].includes(type)&&list.includes(30))$('height').value=30;
}
$('type').onchange=setWidths;$('width').onchange=setHeights;setCabinetTab(0);
function selectedItems(){
 return groupIds.size>1?S.items.filter(p=>groupIds.has(p.id)):(find()?[find()]:[]);
}
function marked(p){return p.id===selected||groupIds.has(p.id)}
function islandGroups(items=S.items){
 const groups=new Map();
 for(const p of items)if(p.island){
  if(!groups.has(p.island))groups.set(p.island,[]);
  groups.get(p.island).push(p);
 }
 return [...groups.values()];
}
function expandIslands(items){
 const ids=new Set(items.map(p=>p.id)),groups=new Set(items.map(p=>p.island).filter(Boolean));
 return S.items.filter(p=>ids.has(p.id)||groups.has(p.island));
}
function isIsland(items){return !!items[0]?.island&&items.every(p=>p.island===items[0].island)}
function islandEligible(items){
 const bases=CABINET_TABS[0][2];
 const isBase=p=>p.asBase||bases.includes(p.type);
 return items.some(isBase)&&items.every(p=>!p.island&&!p.y&&(isBase(p)||['dishwasher','dishwasherPanel','filler'].includes(p.type)));
}
function islandSize(items){
 const b=selectedBounds(items);
 return (b.right-b.x)+'″ × '+(b.bottom-b.z)+'″';
}
function islandTop(items,config=items[0].islandTop||{rot:items[0].rot}){
 const b=selectedBounds(items),turn=(items[0].rot-(config.rot??items[0].rot)+4)%4;
 const w=turn%2?b.bottom-b.z:b.right-b.x,d=turn%2?b.right-b.x:b.bottom-b.z;
 const world=([x,z])=>turn===0?[b.x+x,b.z+z]:turn===1?[b.right-z,b.z+x]:turn===2?[b.right-x,b.bottom-z]:[b.x+z,b.bottom-x];
 const local=([x,z])=>turn===0?[x-b.x,z-b.z]:turn===1?[z-b.z,b.right-x]:turn===2?[b.right-x,b.bottom-z]:[b.bottom-z,x-b.x];
 const l=-(config.w||0),r=w+(config.e||0),t=-(config.n||0),bot=d+(config.s||0);
 const width=r-l,depth=bot-t,nx=config.nx||0,nz=config.nz||0;
 const notch=config.notch&&nx>0&&nz>0&&nx<width&&nz<depth?config.notch:'';
 const paths={
  nw:[[l+nx,t],[r,t],[r,bot],[l,bot],[l,t+nz],[l+nx,t+nz]],
  ne:[[l,t],[r-nx,t],[r-nx,t+nz],[r,t+nz],[r,bot],[l,bot]],
  se:[[l,t],[r,t],[r,bot-nz],[r-nx,bot-nz],[r-nx,bot],[l,bot]],
  sw:[[l,t],[r,t],[r,bot],[l+nx,bot],[l+nx,bot-nz],[l,bot-nz]]
 };
 const outline=paths[notch]||rect(l,t,width,depth);
 const cut=notch?rect(notch.endsWith('w')?l:r-nx,notch.startsWith('n')?t:bot-nz,nx,nz).map(world):null;
 const y=Math.max(...items.map(cabinetTop));
 return {outline,world,local,poly:outline.map(world),cut,width,depth,y,notch};
}
function layoutBounds(items){
 const b=selectedBounds(items);
 if(S.trim?.counter)for(const group of islandGroups(items))for(const [x,z] of islandTop(group).poly){
  b.x=Math.min(b.x,x);b.z=Math.min(b.z,z);b.right=Math.max(b.right,x);b.bottom=Math.max(b.bottom,z);
 }
 return b;
}
let editingIsland=null;
const islandEdgeInputs={n:'islandN',e:'islandE',s:'islandS',w:'islandW',nx:'islandNX',nz:'islandNZ'};
function showIslandEditor(){
 const items=selectedItems();if(!isIsland(items))return;
 const p=items[0];editingIsland={id:p.island,rot:p.islandTop?.rot??p.rot};
 const config=p.islandTop||{};
 for(const [key,id] of Object.entries(islandEdgeInputs))$(id).value=config[key]??(key.length===1?0:6);
 $('islandNotch').value=config.notch||'';
 previewIsland();
 $('islandEditor').showModal();
}
const niceInches=n=>Math.round(n*1000)/1000;
function previewIsland(){
 if(!editingIsland)return null;
 const items=S.items.filter(p=>p.island===editingIsland.id);
 if(!items.length){$('islandEditStatus').textContent='Select your island again before applying the countertop.';return null}
 const config={rot:editingIsland.rot,notch:$('islandNotch').value};
 const active=!!config.notch;$('islandNotchFields').hidden=!active;
 const badFields=[];
 for(const [key,id] of Object.entries(islandEdgeInputs)){
  const f=$(id);f.disabled=key.length>1&&!active;
  const v=f.disabled||(!f.value&&key.length===1&&!f.validity.badInput)?0:f.valueAsNumber;
  const bad=!f.disabled&&(f.validity.badInput||!Number.isFinite(v)||v<Number(f.min)||(f.max&&v>Number(f.max)));
  if(bad)badFields.push(f);
  f.setAttribute('aria-invalid',String(!!bad));
  config[key]=bad?0:v;
 }
 const top=islandTop(items,config);
 const error=badFields.length?'Check the highlighted measurement. Enter a decimal number in inches (for example, 1.25).':
  active&&!top.notch?'The notch must be smaller than the countertop. Reduce the notch width or depth.':
  top.cut&&items.some(p=>collisionPolys(p).some(poly=>polyOverlap(poly,top.cut)))?'That notch crosses a cabinet. Make it smaller, pick another corner, or choose None for a full top.':'';
 const status=$('islandEditStatus');
 if(status.textContent!==error)status.textContent=error;
 const size=niceInches(top.width)+'″ × '+niceInches(top.depth)+'″';
 $('islandTopSize').textContent=size+' overall'+(top.notch?' · '+config.nx+'″ × '+config.nz+'″ notch':'');
 const svg=$('islandDiagram'),ns='http://www.w3.org/2000/svg',offset=Math.max(top.width,top.depth)*.15+3;
 svg.setAttribute('viewBox',[Math.min(...top.outline.map(p=>p[0]))-offset,Math.min(...top.outline.map(p=>p[1]))-offset,top.width+2*offset,top.depth+2*offset].join(' '));
 const makePoly=(points,fill,stroke)=>{
  const node=document.createElementNS(ns,'polygon');node.setAttribute('points',points.map(p=>p.join(',')).join(' '));
  node.setAttribute('fill',fill);node.setAttribute('stroke',stroke);node.setAttribute('vector-effect','non-scaling-stroke');return node;
 };
 const finish=counterFinish();
 svg.replaceChildren(makePoly(top.outline,error?'#f3d4c9':finish.top,'#5c704f'));
 if(!error&&finish.stone){
  const clip=document.createElementNS(ns,'clipPath'),veins=document.createElementNS(ns,'g');
  clip.id='stoneTopClip';clip.append(makePoly(top.outline,'white','none'));
  veins.setAttribute('clip-path','url(#stoneTopClip)');
  for(const path of stonePaths(top.outline,finish)){
   const vein=document.createElementNS(ns,'polyline');vein.setAttribute('points',path.points.map(q=>q.join(',')).join(' '));
   vein.setAttribute('fill','none');vein.setAttribute('stroke',path.color);
   vein.setAttribute('stroke-opacity',path.alpha);vein.setAttribute('stroke-width',path.width);veins.append(vein);
  }
  svg.append(clip,veins);
 }
 svg.append(...items.flatMap(p=>collisionPolys(p).map(poly=>makePoly(poly.map(top.local),'#537963a0','#3d6049'))));
 return {config,items,badFields,error,size};
}
$('editIslandTop').onclick=showIslandEditor;
$('islandCancel').onclick=()=>$('islandEditor').close();
$('islandForm').addEventListener('input',previewIsland);
$('islandReset').onclick=()=>{
 for(const [key,id] of Object.entries(islandEdgeInputs))$(id).value=key.length===1?0:6;
 $('islandNotch').value='';previewIsland();
};
$('islandForm').onsubmit=e=>{
 e.preventDefault();const state=previewIsland();
 if(!state||state.error){(state?.badFields[0]||$('islandEditStatus')).focus();return}
 remember();
 state.items[0].islandTop=state.config;
 S.trim={...S.trim,counter:true};
 $('islandEditor').close();update();
 const confirmation=$('islandSaveResult');
 confirmation.hidden=false;confirmation.textContent='Island countertop applied: '+state.size+(state.config.notch?' with corner notch.':'.');
 $('editIslandTop').focus({preventScroll:true});
};
function selectMany(items){
 if(items.length===1)endDoorFocus=items[0].id;
 items=expandIslands(items);
 groupIds=items.length>1?new Set(items.map(p=>p.id)):new Set();
 selected=items[0]?.id??null;
 report();draw();
}
function selectedBounds(items){
 return {x:Math.min(...items.map(p=>p.x)),z:Math.min(...items.map(p=>p.z)),
  right:Math.max(...items.map(p=>p.x+ext(p)[0])),bottom:Math.max(...items.map(p=>p.z+ext(p)[1]))};
}
function targetsForMove(items,dx,dz){
 return items.map(p=>({...p,x:p.x+dx,z:p.z+dz}));
}
// Find a shared translation from nearby stationary cabinets. Internal spacing
// never changes, even when only one member of the selection supplies the snap.
function snapGroup(items,dx,dz){
 const reach=5, freeX=round(dx),freeZ=round(dz),moving=targetsForMove(items,freeX,freeZ);
 const ids=new Set(items.map(p=>p.id)),fixed=S.items.filter(q=>!ids.has(q.id));
 const xs=new Map(),zs=new Map();
 function add(map,target,raw,strength){
  if(Math.abs(target-raw)>reach+1e-6)return;
  target=Math.round(target*1e6)/1e6;
  map.set(target,Math.max(map.get(target)||0,strength));
 }
 const overlap=(a,w,b,v)=>Math.min(a+w,b+v)-Math.max(a,b);
 const span=(pos,size,other,otherSize)=>[
  [other-pos-size,2],[other+otherSize-pos,2],
  [other-pos,1],[other+otherSize-pos-size,1]
 ];
 for(const p of moving){
  const [w,d]=ext(p);
  for(const q of fixed){
   const [qw,qd]=ext(q),sharedHeight=p.y<cabinetTop(q)-.01&&q.y<cabinetTop(p)-.01;
   const ox=overlap(p.x,w,q.x,qw),oz=overlap(p.z,d,q.z,qd);
   if(sharedHeight){
    if(oz>=-reach)for(const [delta,rank] of span(p.x,w,q.x,qw))add(xs,freeX+delta,dx,rank);
    if(ox>=-reach)for(const [delta,rank] of span(p.z,d,q.z,qd))add(zs,freeZ+delta,dz,rank);
   }
   // Preserve back-to-back alignment between uppers and bases.
   const upper=p.y>0&&hasFront(p)&&!q.y&&cabinetTop(q)<=p.y&&p.rot===q.rot;
   if(upper&&!['range','fridge','dishwasher','filler'].includes(q.type)){
    const axis=p.rot%2?0:2;
    if((axis===0?oz:ox)>=.5){
     const change=coord(q,0,0,0)[axis]-coord(p,0,0,0)[axis];
     add(axis===0?xs:zs,(axis===0?freeX:freeZ)+change,axis===0?dx:dz,3);
    }
   }
  }
 }
 const candidates=[];
 for(const [x,ax] of [[freeX,0],...xs])for(const [z,az] of [[freeZ,0],...zs]){
  if(!ax&&!az)continue;
  candidates.push({x,z,score:Math.hypot(x-dx,z-dz)-(ax&&az?3:0)-.55*(ax+az)});
 }
 candidates.sort((a,b)=>a.score-b.score);
 for(const {x,z} of candidates){
  const proposed=targetsForMove(items,x,z);
  if(validGroup(proposed))return proposed;
 }
 // Keep an invalid preview visible in red; applyGroup will reject its drop.
 return moving;
}
function groupMovePreview(items,moved){
 if(!moved.length)return items;
 const byId=new Map(moved.map(p=>[p.id,p]));
 return items.map(p=>byId.get(p.id)||p);
}
function validGroup(targets){
 const ids=new Set(targets.map(p=>p.id));
 return targets.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.z)&&!S.items.some(q=>!ids.has(q.id)&&intersects(p,q)));
}
function applyGroup(targets){
 if(!validGroup(targets)){tell('That change would overlap a cabinet outside the selection.');return false}
 remember();
 S.items=groupMovePreview(S.items,targets);update();return true;
}
function fridgeUpperTarget(p){
 const axis=p.rot%2?0:2,along=axis===0?'z':'x',side=axis===0?1:0;
 const back=q=>coord(q,0,0,0)[axis];
 const center=q=>q[along]+ext(q)[side]/2;
 const neighbor=S.items.filter(q=>!q.asBase&&['wall','glassWall','blindWall'].includes(q.type)&&q.rot===p.rot&&Math.abs(back(q)-back(p))<=6)
  .sort((a,b)=>Math.abs(center(a)-center(p))-Math.abs(center(b)-center(p)))[0];
 return neighbor?neighbor.y+neighbor.h:DEFAULT_UPPER_TOP;
}
function alignFridgeUpper(p){
 if(p.type!=='fridgeWall'||p.asBase)return p;
 const min=Math.max(FRIDGE_HEIGHT,...S.items.filter(q=>q.type==='fridge'&&planOverlap(p,q)).map(q=>q.y+q.h));
 const aligned=fridgeUpperTarget(p)-p.h;
 const candidate={...p,y:aligned};
 return aligned>=min&&valid(candidate)?candidate:p;
}
function fitFridgePanel(p){return fitSidePanel(p,'fridge')}
function fitSidePanel(p,appliance){
 const active=find();
 const appliances=S.items.filter(q=>q.type===appliance).sort((a,b)=>Number(b===active)-Number(a===active));
 const candidates=appliances.flatMap(q=>{
  const panel={...p,rot:q.rot},[w,d]=ext(panel),[qw,qd]=ext(q);
  if(q.rot%2){
   const x=q.rot===3?q.x:q.x+qw-w;
   return [{...panel,x,z:q.z-d},{...panel,x,z:q.z+qd}];
  }
  const z=q.rot===0?q.z:q.z+qd-d;
  return [{...panel,x:q.x-w,z},{...panel,x:q.x+qw,z}];
 });
 const sized=p=>appliance==='fridge'?{...p,h:fridgePanelHeight(p)}:p;
 const aligned=candidates.map(sized);
 return aligned.find(p=>inRoom(p)&&valid(p))||aligned.find(valid)||fitAdd(sized(p));
}
function fridgePanelHeight(p){
 const stock=CABINET_CATALOG.fridgePanel.find(r=>r[2]===p.d);
 return Math.min(stock?.[1]??96,fridgeUpperTarget(p));
}
function syncFridgePanels(){
 for(const p of S.items){
  if(p.type!=='fridgePanel')continue;
  const w=C.fridgePanel[1][0],h=fridgePanelHeight(p),next={...p,w,h};
  if(p.w===w){
   if(p.h!==h&&valid(next))p.h=h;
   continue;
  }
  // When upgrading a saved thin panel, grow away from an appliance it touches.
  const along=p.rot%2?'z':'x',across=along==='x'?'z':'x',acrossIndex=p.rot%2?0:1;
  const fridgeAtEnd=S.items.some(q=>q.type==='fridge'&&Math.abs(q[along]-(p[along]+p.w))<.02&&
   p[across]<q[across]+ext(q)[acrossIndex]&&q[across]<p[across]+p.d);
  const shifted={...next,[along]:next[along]+p.w-w};
  const candidates=fridgeAtEnd?[shifted,next]:[next,shifted];
  const placed=candidates.find(valid)||fitFridgePanel(next);
  Object.assign(p,placed);
 }
}
function fitAdd(p){
 const candidates=[];
 for(const q of S.items){
  if(!(p.y<cabinetTop(q)&&cabinetTop(p)>q.y))continue;
  const [qw,qd]=ext(q);
  for(const rot of [q.rot,0,3]){
   const t={...p,rot};const [w,d]=ext(t);
   let a=[[q.x+qw,q.z+qd-d],[q.x-w,q.z+qd-d],[q.x+qw-w,q.z+qd],[q.x+qw-w,q.z-d]];
   if(q.rot%2)a=[a[2],a[3],a[0],a[1]];
   for(const [x,z] of a)candidates.push({...t,x,z})
  }
 }
 for(let x=0;x+p.w<=S.w;x++)candidates.push({...p,x});
 for(let z=0;z+p.w<=S.d;z++)candidates.push({...p,z,rot:3});
 for(let z=0;z+p.d<=S.d;z+=2)for(let x=0;x+p.w<=S.w;x+=2)candidates.push({...p,x,z});
 const inside=candidates.find(p=>inRoom(p)&&valid(p));
 if(inside)return inside;
 const right=Math.max(0,...S.items.map(q=>q.x+ext(q)[0]));
 return candidates.find(valid)||{...p,x:right}
}
// Match the rear edges of parallel upper and base cabinets without
// touching the upper's position along the run or changing its rotation.
function snapUpperBack(p,target){
 if(!p.y||!hasFront(p))return null;
 const near={...p,x:round(target.x),z:round(target.z)}, rotated=p.rot%2!==0;
 const cross=rotated?'x':'z', along=rotated?'z':'x';
 const rear=q=>coord(q,0,0,0)[rotated?0:2];
 const alongSize=q=>ext(q)[rotated?1:0];
 const best=[];
 for(const q of S.items){
  if(q.y||q.rot!==p.rot||cabinetTop(q)>p.y||['range','fridge','dishwasher','filler'].includes(q.type))continue;
  if(Math.min(near[along]+alongSize(near),q[along]+alongSize(q))-Math.max(near[along],q[along])<.5)continue;
  const change=rear(q)-rear(near);
  if(Math.abs(change)>5)continue;
  const next={...near,[cross]:near[cross]+change};
  if(valid(next))best.push({next,distance:Math.abs(change)});
 }
 return best.sort((a,b)=>a.distance-b.distance)[0]?.next??null;
}
function snap(p,target){
 const backAligned=snapUpperBack(p,target);
 if(backAligned)return backAligned;
 const [w,d]=ext(p),x=target.x,z=target.z;
 let opts=[{...p,x:round(x),z:round(z)}], xs=[0,S.w-w],zs=[0,S.d-d];
 for(const q of S.items){
  if(q.id===p.id||q.y>=cabinetTop(p)||p.y>=cabinetTop(q))continue;
  const [qw,qd]=ext(q);
  if(Math.abs(q.z-z)<Math.max(d,qd)+6)xs.push(q.x-w,q.x+qw,q.x,q.x+qw-w);
  if(Math.abs(q.x-x)<Math.max(w,qw)+6)zs.push(q.z-d,q.z+qd,q.z,q.z+qd-d)
 }
 xs=xs.filter(a=>Math.abs(a-x)<=5);zs=zs.filter(a=>Math.abs(a-z)<=5);
 for(const a of [...xs,x])for(const b of [...zs,z])opts.push({...p,x:round(a),z:round(b)});
 const free=opts.shift();return opts.filter(o=>valid(o)&&(xs.includes(o.x)||zs.includes(o.z))).sort((a,b)=>{
  const f=o=>Math.hypot(o.x-x,o.z-z)-(xs.includes(o.x)&&zs.includes(o.z)?3:0);return f(a)-f(b)
 })[0]||(valid(free)?free:null)
}
$('add').onclick=()=>{const type=$('type').value, size=+$('width').value, h=+$('height').value;const item=type==='fridgePanel'?pick(type,C[type][1][0],0,0,0,h,size):pick(type,size,0,0,0,h);const p=type==='fridgePanel'?fitFridgePanel(item):type==='dishwasherPanel'?fitSidePanel(item,'dishwasher'):alignFridgeUpper(fitAdd(item));remember();S.items.push(p);groupIds.clear();selected=p.id;tell(C[p.type][0]+' added.');update()};
const find=()=>S.items.find(p=>p.id===selected);
function select(p){selectMany(p?[p]:[])}
for(const [id,kind] of [['straight','straight'],['ell','ell'],['ten','ten'],['empty','empty']])$(id).onclick=()=>{remember();const before=S;S=newLayout(kind);S.finish=before.finish;S.trim={...before.trim};if(kind!=='ten')S.wall=before.wall;if(kind==='empty'){S.w=before.w;S.d=before.d}selected=null;groupIds.clear();fitCamera();syncRoom();tell('');update()};
$('undo').onclick=()=>{if(undo.length){const before=S;S=undo.pop();if(!find())selected=null;const restored=expandIslands(S.items.filter(p=>marked(p)));selected=restored.find(p=>p.id===selected)?.id??restored[0]?.id??null;groupIds=new Set(restored.length>1?restored.map(p=>p.id):[]);if(S.w!==before.w||S.d!==before.d||S.wall!==before.wall)fitCamera();syncRoom();tell('Undid the last edit.');update()}};
function syncRoom(){$('rw').value=S.w;$('rd').value=S.d;$('wh').value=S.wall;$('finish').value=S.finish;$('roomSummary').textContent=S.w+'″ × '+S.d+'″ · '+S.wall+'″ high'}
$('resize').onclick=()=>{
 const w=round(+$('rw').value),d=round(+$('rd').value),wall=round(+$('wh').value);
 if(![w,d,wall].every(Number.isFinite)||w<36||w>480||d<36||d>480||wall<36||wall>240){
  tell('Use 36 to 480 inches for width and depth, and 36 to 240 inches for wall height.');return;
 }
 remember();Object.assign(S,{w,d,wall});fitCamera();syncRoom();update();$('roomSettings').open=false;$('roomToggle').focus();tell('Room guides updated. Your cabinets stayed where you placed them.');
};
$('finish').onchange=()=>{remember();S.finish=$('finish').value;update()};
$('move').onclick=()=>{
 const p=find(),items=selectedItems();
 if(!p||$('px').value===''||$('pz').value==='')return;
 const x=round(+$('px').value),z=round(+$('pz').value);
 if(items.length>1){
  const bounds=selectedBounds(items);
  if(applyGroup(targetsForMove(items,x-bounds.x,z-bounds.z)))tell(items.length+' cabinets moved.');
 }else if(move(p,{x,z}))tell('Cabinet moved.');
};
function rotateSelected(step){
 const p=find(),items=selectedItems();if(!p)return;
 const direction=step<0?'left':'right';
 if(items.length>1){
  const b=selectedBounds(items),cx=(b.x+b.right)/2,cz=(b.z+b.bottom)/2;
  const next=items.map(item=>{
   const [w,d]=ext(item),dx=item.x+w/2-cx,dz=item.z+d/2-cz;
   return {...item,rot:(item.rot+step+4)%4,x:cx-step*dz-d/2,z:cz+step*dx-w/2};
  });
  if(applyGroup(next))tell(items.length+' cabinets rotated '+direction+' 90°.');
 }else if(move(p,{rot:(p.rot+step+4)%4}))tell('Cabinet rotated '+direction+' 90°.');
}
$('turn').onclick=()=>rotateSelected(1);
$('planTurnLeft').onclick=()=>rotateSelected(-1);
$('planTurnRight').onclick=()=>rotateSelected(1);
function baseMode(items){
 if(!items.length||!items.every(p=>WALL_BASE_TYPES.has(p.type)&&!p.island))return null;
 if(items.every(p=>p.asBase))return 'raise';
 return items.every(p=>!p.asBase)?'lower':null;
}
function baseTargetsFit(items){
 return validGroup(items)&&items.every((p,i)=>items.slice(i+1).every(q=>!intersects(p,q)));
}
function fitLowered(targets){
 if(baseTargetsFit(targets))return targets;
 // Keep orientation and group spacing. Try the nearest clear spot first.
 const b=selectedBounds(targets),xs=new Set([0,-b.x,S.w-b.right]),zs=new Set([0,-b.z,S.d-b.bottom]);
 const remaining=S.items.filter(q=>!targets.some(p=>p.id===q.id)&&q.y<BASE_HEIGHT);
 for(const p of targets){
  const [w,d]=ext(p);
  for(const q of remaining){
   const [qw,qd]=ext(q);
   xs.add(q.x+qw-p.x);xs.add(q.x-w-p.x);
   zs.add(q.z+qd-p.z);zs.add(q.z-d-p.z);
  }
 }
 const offsets=[...xs].flatMap(x=>[...zs].map(z=>[x,z]));
 offsets.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b));
 let outside=null;
 for(const [x,z] of offsets){
  const next=targetsForMove(targets,x,z);
  if(!baseTargetsFit(next))continue;
  if(next.every(inRoom))return next;
  outside??=next;
 }
 return outside;
}
function toggleBaseHeight(){
 const items=selectedItems(),mode=baseMode(items);
 if(!mode)return;
 if(mode==='lower'&&items.some(p=>p.h>BASE_HEIGHT)){
  tell('This wall cabinet is taller than 34½″. Choose a shorter wall cabinet to use at base height.');return;
 }
 const targets=items.map(p=>{
  if(mode==='lower')return {...p,asBase:true,wallMountY:p.y,y:0};
  const next={...p,y:p.wallMountY??C[p.type][4]};
  delete next.asBase;delete next.wallMountY;return next;
 });
 const placed=mode==='lower'?fitLowered(targets):baseTargetsFit(targets)?targets:null;
 if(!placed){
  tell(mode==='lower'?'These cabinets cannot lower together without overlapping. Try one at a time.':'The wall position overlaps another cabinet. Move this cabinet to a clear spot first.');return;
 }
 applyGroup(placed);
 const moved=placed.some((p,i)=>p.x!==items[i].x||p.z!==items[i].z);
 tell(mode==='raise'?'Restored to wall height.':'Set to 34½″ base height.'+(moved?' Moved to a clear spot.':'')+' Select Make island to group with other cabinets.');
}
$('planBaseHeight').onclick=toggleBaseHeight;
$('baseHeight').onclick=toggleBaseHeight;
$('planIsland').onclick=()=>{
 const items=selectedItems();
 if(isIsland(items)){
  remember();for(const p of items){delete p.island;delete p.islandTop}
  update();tell('Island ungrouped. The pieces stayed where you placed them.');return;
 }
 if(!islandEligible(items))return;
 remember();
 const id=items[0].id;
 for(const p of items)p.island=id;
 items[0].islandTop={rot:items[0].rot};
 update();
 tell('Island created. Drag any piece to move it as one unit. Use Countertop to show a top.');
 canvas.focus({preventScroll:true});
};
function removeSelected(){
 const items=selectedItems();if(!items.length)return;
 const ids=new Set(items.map(p=>p.id));remember();S.items=S.items.filter(p=>!ids.has(p.id));selected=null;groupIds.clear();update();
 tell(items.length===1?'Piece removed. Use Undo to bring it back.':items.length+' cabinets removed. Use Undo to restore them.');
}
$('del').onclick=removeSelected;
$('planRemove').onclick=()=>{removeSelected();canvas.focus({preventScroll:true})};
function setView(v){
 if(view!==v){view=v;fitCamera()}
 $('planLegend').hidden=v!=='plan';report();
 const inPlan=v==='plan';
 $('moveGuide').hidden=!inPlan;
 $('moveInPlan').hidden=inPlan;
 $('moveGuideTitle').textContent=inPlan?'Floor Plan: drag a cabinet to move it':'Move cabinets in Floor Plan view';
 $('moveGuideHint').textContent=inPlan?'Drag empty space to select several cabinets at once.':'Switch to Floor Plan, then drag a cabinet to move it. In 3D, dragging the background rotates the view.';

 for(const id of ['iso','plan'])$(id).setAttribute('aria-pressed',String(id===v));
 $('help').textContent=v==='iso'?'Drag the background to rotate the view. Click a cabinet to select it. Scroll to zoom.':'Drag empty space to box-select, or Shift-click to pick pieces. Select base cabinets and choose Make island to move them together. Selected cabinets snap together as one group.';
 draw();
}
$('iso').onclick=()=>setView('iso');$('plan').onclick=()=>setView('plan');
$('moveInPlan').onclick=()=>{setView('plan');canvas.focus({preventScroll:true});};
function zoomBy(n){zoom=clamp(zoom*n,.6,3);draw()}
$('zoomIn').onclick=()=>zoomBy(1.2);$('zoomOut').onclick=()=>zoomBy(1/1.2);$('fit').onclick=()=>{fitCamera();draw()};
canvas.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.exp(-e.deltaY*.001))},{passive:false});
function dimensions(v){v=niceInches(v);let ft=Math.floor(v/12);return v+'″ ('+ft+'′ '+(v-ft*12)+'″)'}
function footprint(){if(!S.items.length)return [0,0];const b=layoutBounds(S.items);return [b.right-b.x,b.bottom-b.z]}
function name(p){
 const rows=CABINET_CATALOG[p.type];
 const sku=rows?.find(r=>r[0]===p.w&&r[2]===p.d&&(p.type==='fridgePanel'||r[1]===p.h))?.[3];
 const dims=p.type==='fridgePanel'?p.d+'″ D × '+p.h+'″ H × 1½″ thick (96″ stock)':cornerShape(p)?p.w+'″ × '+p.w+'″ corner footprint, '+p.h+'″ H':p.w+'″ W × '+p.d+'″ D × '+p.h+'″ H';
 const fit=p.type==='photoFiller'?' · Verify filler height and trim':p.type==='blindBase'?' · Allow at least '+({27:36,33:39,39:42}[p.w])+'″ along wall; verify pull and filler':p.type==='blindWall'?' · Verify pull and filler':'';
 return C[p.type][0]+' · '+dims+fit+(p.photoFace==='drawerDoor'&&p.w<24?' · Verify door configuration':sku?' · '+sku:rows?' · Not in supplied size list':'')+(p.asBase?' · Used at 34½″ base height (support platform '+(BASE_HEIGHT-p.h)+'″)':'');
}
function cabinetItems(){return S.items.filter(p=>Object.hasOwn(CABINET_CATALOG,p.type))}
const END_SIDES=['left','right'];
function endEdge(p,side){
 if(!p||!Object.hasOwn(CABINET_CATALOG,p.type)||['filler','wallFiller','dishwasherPanel','fridgePanel'].includes(p.type))return null;
 const u=side==='left'?0:p.w,o=outline(p);
 return o.map((a,i)=>[a,o[(i+1)%o.length]]).find(([a,b])=>a[0]===u&&b[0]===u&&Math.abs(a[1]-b[1])>=4)??null;
}
const doorSides=p=>END_SIDES.filter(side=>p.endDoors?.[side]&&endEdge(p,side));
const endTarget=()=>selectedItems().find(p=>p.id===endDoorFocus&&endEdge(p,'left'))??selectedItems().find(p=>endEdge(p,'left'));
function endDoorSummary(p){
 const sides=doorSides(p);return sides.length?' · Decorative end '+(sides.length===1?'door: '+sides[0]:'doors: left and right'):'';
}
function quoteRows(finish=S.finish){
 const rows=bill().map(({p,n})=>n+' × '+name(p)),doors=new Map();
 for(const p of cabinetItems())for(const side of doorSides(p)){
  const [a,b]=endEdge(p,side),depth=Math.abs(b[1]-a[1]);
  const label='Decorative end door · for '+depth+'″ D × '+p.h+'″ H cabinet end · '+finish+' · confirm panel size';
  doors.set(label,(doors.get(label)||0)+1);
 }
 const reference=S.items.filter(p=>['photoWine','photoBay','photoFiller'].includes(p.type)).map(p=>name(p)+' · reference only, verify dimensions and sourcing');
 return [...rows,...[...doors].map(([label,n])=>n+' × '+label),...reference];
}
function toggleEndDoor(side){
 const p=endTarget();if(!endEdge(p,side))return;
 remember();p.endDoors={...p.endDoors,[side]:!p.endDoors?.[side]};
 update();tell((side==='left'?'Left':'Right')+' decorative end door '+(p.endDoors[side]?'added.':'removed.'));
}
$('endDoorTarget').onchange=e=>{endDoorFocus=e.target.value;report()};
$('endDoorLeft').onclick=()=>toggleEndDoor('left');
$('endDoorRight').onclick=()=>toggleEndDoor('right');
function reportEndDoors(items){
 const eligible=items.filter(p=>endEdge(p,'left')||endEdge(p,'right')),p=endTarget();
 $('endDoorOptions').hidden=!p;
 $('endDoorTargetLabel').hidden=eligible.length<2;
 const select=$('endDoorTarget');
 const ids=eligible.map(p=>p.id);
 if(Array.from(select.options).map(o=>o.value).join()!==ids.join())
  select.replaceChildren(...eligible.map((p,i)=>new Option((i+1)+'. '+C[p.type][0]+' · '+p.w+'″ at '+p.x+'″ / '+p.z+'″',p.id)));
 else eligible.forEach((p,i)=>select.options[i].textContent=(i+1)+'. '+C[p.type][0]+' · '+p.w+'″ at '+p.x+'″ / '+p.z+'″');
 if(p)select.value=p.id;
 for(const [side,id] of [['left','endDoorLeft'],['right','endDoorRight']]){
  $(id).hidden=!endEdge(p,side);
  $(id).setAttribute('aria-pressed',String(!!p?.endDoors?.[side]));
 }
}
function bill(){
 const counts=new Map();
 for(const p of cabinetItems()){const key=name(p);const old=counts.get(key);counts.set(key,{p,n:(old?.n||0)+1})}
 return [...counts.values()]
}
for(const id of Object.keys(FINISH_DETAILS))$(id).onclick=()=>{
 remember();S.trim={...S.trim,[id]:!S.trim?.[id]};update();
 tell(FINISH_DETAILS[id]+(S.trim[id]?' added to the layout.':' removed from the layout.'));
};
const counterRadios=Object.entries(COUNTER_FINISHES).map(([key,finish])=>{
 const label=document.createElement('label'),radio=document.createElement('input'),swatch=document.createElement('span');
 label.className='counterOption';radio.type='radio';radio.name='counterFinish';radio.value=key;
 swatch.className='counterSwatch';swatch.style.setProperty('--swatch',finish.top);if(finish.stone){swatch.classList.add('stoneSwatch');swatch.style.setProperty('--vein',finish.vein)}swatch.setAttribute('aria-hidden','true');
 label.append(radio,swatch,document.createTextNode(finish.name));$('counterOptions').append(label);
 radio.onchange=()=>{
  if(!radio.checked)return;
  if(key===counterFinishKey()&&S.trim?.counter)return;
  remember();S.trim={...S.trim,counter:true,counterColor:key};update();
 };
 radio.onclick=()=>{
  if(radio.checked&&key===counterFinishKey()&&!S.trim?.counter){
   remember();S.trim={...S.trim,counter:true,counterColor:key};update();
  }
 };
 return radio;
});
function finishDetails(){
 return Object.entries(FINISH_DETAILS).filter(([id])=>S.trim?.[id]).map(([id,name])=>id==='counter'?name+': '+counterFinish().name+' (preview)':name);
}
function report(){
 $('photoDraftNote').hidden=!S.photoDraft;
 $('photoDraftMeasurements').textContent=S.photoDraft?photoNotice():'';
 for(const radio of counterRadios)radio.checked=radio.value===counterFinishKey();
 for(const id of Object.keys(FINISH_DETAILS))$(id).setAttribute('aria-pressed',String(!!S.trim?.[id]));
 const cabinets=cabinetItems(),listed=S.photoDraft?S.items.filter(p=>cabinets.includes(p)||['photoWine','photoBay','photoFiller'].includes(p.type)):cabinets;
 $('requestQuote').disabled=!cabinets.length;
 $('emptyCabinetList').hidden=!!cabinets.length;
 const p=find(),items=selectedItems(),multi=items.length>1,grouped=isIsland(items);$('actions').hidden=!p;
 $('selectionTitle').textContent=grouped?'Selected island':multi?'Selected group':'Selected cabinet';
 const front=p&&view==='plan'&&hasFront(p)?' · Front faces '+(cornerShape(p)?['down-right','down-left','up-left','up-right'][p.rot]:['down','left','up','right'][p.rot]):'';
 reportEndDoors(items);
 const mode=baseMode(items);
 for(const id of ['baseHeight','planBaseHeight']){
  const button=$(id);button.hidden=!mode;
  button.textContent=mode==='raise'?'Restore wall height':'Use as base';
  button.title=mode==='raise'?'Restore the original mounting height':'Set the cabinet top to 34½ inches without changing its size';
 }
 const mount=p?.type==='fridgeWall'&&!p.asBase?(' · Cabinet top '+(p.y+p.h)+'″ from floor'+(p.y+p.h!==fridgeUpperTarget(p)?' (not aligned; check cabinet height and clearance)':'')):'';
 $('detail').textContent=grouped?items.length+' '+(multi?'pieces':'piece')+' · '+islandSize(items)+' cabinet footprint. Drag to move the island.':multi?items.length+' cabinets selected. Position uses the group’s top-left corner.':p?name(p)+endDoorSummary(p)+front+mount:'Click a cabinet in either view.';
 if(p){const pos=multi?selectedBounds(items):p;$('px').value=pos.x;$('pz').value=pos.z}
 const f=footprint();$('footprint').textContent='Layout: '+dimensions(f[0])+' length × '+dimensions(f[1])+' width';
 $('undo').disabled=!undo.length;$('copy').disabled=!cabinets.length;
 $('list').replaceChildren(...listed.map(p=>{const li=document.createElement('li'),b=document.createElement('button');b.textContent=name(p)+endDoorSummary(p)+(['photoWine','photoBay','photoFiller'].includes(p.type)?' · Reference only':'');b.setAttribute('aria-pressed',String(marked(p)));b.onclick=()=>select(p);li.append(b);return li}));
}
function islandNotes(){
 return islandGroups().map((items,i)=>{
  const top=islandTop(items),c=items[0].islandTop;
  return 'Island '+(i+1)+': '+islandSize(items)+' cabinet footprint ('+items.length+(items.length===1?' piece)':' pieces)')+
   (!S.trim?.counter?'':'; countertop '+top.width+'″ × '+top.depth+'″'+(top.notch?' with '+c.nx+'″ × '+c.nz+'″ '+top.notch.toUpperCase()+' notch':' (rectangle)'));
 });
}
function quoteText(requested=S.finish){
 const f=footprint();return ['Central Cabinetry | Kitchen quote request',...(S.photoDraft?[photoNotice()]:[]),'Requested cabinet style / color: '+requested,'3D preview finish: '+S.finish,'Finish details: '+(finishDetails().join(', ')||'None selected'),'Room guides: '+dimensions(S.w)+' × '+dimensions(S.d)+' · Wall height: '+dimensions(S.wall),'Layout footprint: '+dimensions(f[0])+' × '+dimensions(f[1]),...islandNotes(),...(S.window?['Back-wall window (illustrative): '+S.window.width+'″ W × '+S.window.height+'″ H, sill '+S.window.sill+'″ from floor; left edge '+S.window.x+'″ from the left wall.']:[]),'',...quoteRows(requested), '', 'Cabinet positions (from left/back, clockwise rotation):',...S.items.filter(p=>Object.hasOwn(CABINET_CATALOG,p.type)||['photoWine','photoBay','photoFiller'].includes(p.type)).map(p=>name(p)+endDoorSummary(p)+' at '+p.x+'″ / '+p.z+'″, '+p.rot*90+'°'),'','Pricing and exact fit to be confirmed.'].join('\n');
}
$('copy').onclick=async()=>{
 const output=quoteText();
 $('export').value=output;
 try{await navigator.clipboard.writeText(output);$('export').hidden=true;$('copyStatus').textContent='Layout copied. No quote was sent.'}
 catch{$('export').hidden=false;$('export').focus();$('export').select();$('copyStatus').textContent='Select and copy the layout below. No quote was sent.'}
};
let W,H,k,origin,ca,sa,framing;
function fitCamera(){
 const b=S.items.length?layoutBounds(S.items):{x:0,z:0,right:0,bottom:0};
 const minX=Math.min(0,b.x),minZ=Math.min(0,b.z);
 const maxX=Math.max(S.w,b.right),maxZ=Math.max(S.d,b.bottom);
 framing={x:(minX+maxX)/2,z:(minZ+maxZ)/2,w:maxX-minX,d:maxZ-minZ,h:Math.max(96,S.wall,...S.items.map(cabinetTop))};
 zoom=1;
}
const pitch=.48, rise=.88;
function proj(x,y,z){return view==='plan'?[origin[0]+k*x,origin[1]+k*z]:[origin[0]+k*(x*ca-z*sa),origin[1]+k*((x*sa+z*ca)*pitch-y*rise)]}
function coord(p,u,y,v){
 const r=p.rot,depth=runDepth(p);
 if(r===0)return [p.x+u,p.y+y,p.z+v];
 if(r===1)return [p.x+depth-v,p.y+y,p.z+u];
 if(r===2)return [p.x+p.w-u,p.y+y,p.z+depth-v];
 return [p.x+v,p.y+y,p.z+p.w-u]
}
function shape(points,fill,stroke='#65786b',line=1){
 ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
 if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=line;ctx.stroke()}
}
function line(points,color,width=1){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
function face(p,points,fill,stroke,lineWidth){const pts=points.map(v=>proj(...coord(p,...v)));shape(pts,fill,stroke,lineWidth);return pts}
function label(s,x,y,color='#253d30'){ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 13px system-ui';ctx.fillStyle=color;ctx.fillText(s,x,y)}
function draw(){
 const rect=canvas.getBoundingClientRect();W=rect.width;H=rect.height;if(!W||!H)return;
 const ratio=Math.min(window.devicePixelRatio||1,2),bw=Math.round(W*ratio),bh=Math.round(H*ratio);
 if(canvas.width!==bw||canvas.height!==bh){canvas.width=bw;canvas.height=bh}
 ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,W,H);hit=[];
 ca=Math.cos(az);sa=Math.sin(az);
 if(view==='plan'){
  k=zoom*Math.min((W-70)/framing.w,(H-88)/framing.d);
  origin=[W/2-k*framing.x,H/2-8-k*framing.z]
 }else{
  // Keep the same pixels per inch at every orbit angle. The room's
  // diagonal bounds its projected width and depth for a full turn.
  const diagonal=Math.hypot(framing.w,framing.d), framingHeight=framing.h;
  k=zoom*Math.min((W-64)/diagonal,(H-76)/(diagonal*pitch+framingHeight*rise));
  const cx=framing.x,cz=framing.z,cy=framingHeight/2;
  origin=[W/2-k*(cx*ca-cz*sa),H/2-8-k*((cx*sa+cz*ca)*pitch-cy*rise)];
 }
 const floor=[[0,0,0],[S.w,0,0],[S.w,0,S.d],[0,0,S.d]];
 if(view==='iso'){
  shape([[0,0,0],[0,0,S.d],[0,S.wall,S.d],[0,S.wall,0]].map(v=>proj(...v)),'#d6ded4','#aab7ac');
  drawBackWall();
 }
 shape(floor.map(v=>proj(...v)),'#f5f1e4','#9aab9b');
 for(let x=12;x<S.w;x+=12)line([proj(x,0,0),proj(x,0,S.d)],'#dcdcd0');
 for(let z=12;z<S.d;z+=12)line([proj(0,0,z),proj(S.w,0,z)],'#dcdcd0');
 const displayed=view==='plan'?groupMovePreview(S.items,groupGhost):S.items;
 if(view==='plan'){
  line([proj(0,0,S.d),proj(0,0,0),proj(S.w,0,0)],'#667b6d',3);

  const pieces=[...displayed].sort((a,b)=>a.y-b.y),labels=[];
  const blocked=groupGhost.length>0&&!validGroup(groupGhost);
  for(const p of pieces)planPiece(p,false,pieces,labels,blocked&&marked(p));
  if(S.trim?.counter)for(const items of islandGroups(pieces)){
   const top=islandTop(items);
   shape(top.poly.map(([x,z])=>proj(x,0,z)),counterFinish().top+'55',blocked&&items.some(marked)?'#a13730':'#647f52',1.7);
  }
  drawPlanWindow();
  for(const p of pieces)for(const side of doorSides(p)){
   const [a,b]=endEdge(p,side);
   const inset=side==='left'?.45:-.45;
   line([a,b].map(([u,v])=>proj(...coord(p,u+inset,-p.y,v))), '#9a683b',2.6);
  }
  for(const p of pieces)if(!marked(p))planFront(p);
  if(ghost){planPiece(ghost,true);planFront(ghost)}
  else for(const p of pieces)if(marked(p))planFront(p);
  for(const [text,x,y] of labels)label(text,x,y);
  for(const items of islandGroups(pieces)){
   const b=selectedBounds(items),[left,top]=proj(b.x,0,b.z),[right,bottom]=proj(b.right,0,b.bottom);
   ctx.save();ctx.setLineDash([4,3]);ctx.strokeStyle='#346b54';ctx.lineWidth=1.6;
   if(!S.trim?.counter)ctx.strokeRect(left-3,top-3,right-left+6,bottom-top+6);ctx.restore();
   const x=(left+right)/2,y=top-13;
   ctx.fillStyle='#e7f3ec';ctx.fillRect(x-22,y-8,44,16);label('Island',x,y,'#23543f');
  }
  if(marquee){
   ctx.save();ctx.setLineDash([5,3]);
   const {x,z,right,bottom}=marquee;
   shape([[x,z],[right,z],[right,bottom],[x,bottom]],'#247d5d22','#167153',1.6);
   ctx.restore();
  }
 }else{
  if(S.photoDraft&&S.trim?.counter)drawPhotoUpstand();
  cornerOccluders=buildCornerOccluders(S.items);
  const order=isoDrawOrder(S.items),at=new Map();
  if(S.trim?.counter)for(const group of islandGroups(order)){
   const last=group.at(-1);const canonical=S.items.filter(p=>p.island===last.island);at.set(last.id,canonical);
  }
  for(const p of order){isoPiece(p);if(at.has(p.id))drawIslandTop(at.get(p.id))}

 }
 drawLayoutDimensions(displayed);
 positionPlanActions();
}
function windowBounds(){
 const w=S.window;if(!w)return null;
 const l=clamp(w.x,0,S.w),r=clamp(w.x+w.width,0,S.w);
 const b=clamp(w.sill,0,S.wall),t=clamp(w.sill+w.height,0,S.wall);
 return r-l>1&&t-b>1?{l,r,b,t}:null;
}
function planOverlap(a,b){
 const [aw,ad]=ext(a),[bw,bd]=ext(b);
 return a.x<b.x+bw-.01&&b.x<a.x+aw-.01&&a.z<b.z+bd-.01&&b.z<a.z+ad-.01;
}
function isoDrawOrder(items){
 const depth=p=>{const [w,d]=ext(p);return (p.x+w/2)*sa+(p.z+d/2)*ca};
 const remaining=[...items].sort((a,b)=>depth(a)-depth(b)||a.y-b.y),order=[];
 // The center of a deeper appliance can be nearer the camera than the
 // upper mounted directly over it. Paint the bottom of that stack first.
 while(remaining.length){
  const index=remaining.findIndex(upper=>!remaining.some(lower=>lower!==upper&&cabinetTop(lower)<=upper.y+.01&&planOverlap(lower,upper)));
  order.push(...remaining.splice(Math.max(0,index),1));
 }
 return order;
}
function drawBackWall(){
 const w=windowBounds();
 const surface=(l,b,r,t,fill,stroke)=>{if(r>l&&t>b)shape([proj(l,b,0),proj(r,b,0),proj(r,t,0),proj(l,t,0)],fill,stroke)};
 const wall=(l,b,r,t)=>surface(l,b,r,t,S.photoDraft?'#d4d0cb':'#e1e7dc',null);
 if(!w)wall(0,0,S.w,S.wall);
 else{
  const {l,r,b,t}=w;
  wall(0,0,l,S.wall);wall(r,0,S.w,S.wall);wall(l,0,r,b);wall(l,t,r,S.wall);
  surface(l,b,r,t,'#f7f8f3','#698079');
  const m=Math.min(1.9,(r-l)/6,(t-b)/6);
  surface(l+m,b+m,r-m,t-m,'#b9dbe5','#648b97');
  const mid=(l+r)/2,rail=(b+t)/2;
  surface(mid-.55,b+m,mid+.55,t-m,'#f6f8f4',null);
  surface(l+m,rail-.55,r-m,rail+.55,'#f6f8f4',null);
  for(const a of [l+m+2,mid+2])line([proj(a,t-m-3,0),proj(a+Math.min(6,(r-l)/6),t-m-3,0)],'#e4f4f8',1.3);
 }
 shape([proj(0,0,0),proj(S.w,0,0),proj(S.w,S.wall,0),proj(0,S.wall,0)],null,'#aab7ac');
}
function drawPhotoUpstand(){
 const finish=counterFinish();
 for(const p of S.items){
  if(p.rot!==0||Math.abs(p.z)>.01||p.island||!hasCounter(p))continue;
  const lo=36,hi=40,z=.65;
  const poly=[[p.x,lo],[p.x+p.w,lo],[p.x+p.w,hi],[p.x,hi]];
  const project=([x,y])=>proj(x,y,z);
  shape(poly.map(project),finish.top,finish.top,1.1);
  paintStone(poly,project);
 }
}
function drawPlanWindow(){
 const w=windowBounds();if(!w)return;
 const a=proj(w.l,0,0),b=proj(w.r,0,0);
 line([a,b],'#315d69',6);line([a,b],'#b9dbe5',3);
 if(b[0]-a[0]>57)label('Window',(a[0]+b[0])/2,a[1]+10,'#31525b');
}
function drawLayoutDimensions(items=S.items){
 if(!items.length)return;
 const {x,z,right,bottom}=layoutBounds(items);
 const gap=clamp(26/k,5,22);
 const ground=(u,v)=>proj(u,0,v);
 // Float the back guide just above the cabinets in 3D so it doesn't
 // cross the cabinet fronts. The side guide remains at floor level.
 const backY=view==='iso'?Math.max(...items.map(cabinetTop))+5:0;
 const back=(u,v)=>proj(u,backY,v);
 const axes=[
  {name:'Length',size:right-x,a:back(x,z-gap),b:back(right,z-gap),
   c:back(x,z),d:back(right,z), hint:back((x+right)/2,z-gap*2)},
  {name:'Width',size:bottom-z,a:ground(right+gap,z),b:ground(right+gap,bottom),
   c:ground(right,z),d:ground(right,bottom),hint:ground(right+gap*2,(z+bottom)/2)}
 ];
 ctx.save();
 for(const axis of axes){
  const {a,b,c,d}=axis, dx=b[0]-a[0],dy=b[1]-a[1],dist=Math.hypot(dx,dy);
  if(dist<1)continue;
  const tx=-dy/dist*4,ty=dx/dist*4;
  line([c,a],'#617b6b',.8);line([d,b],'#617b6b',.8);
  line([a,b],'#274d3e',1.6);
  for(const [px,py] of [a,b])line([[px-tx,py-ty],[px+tx,py+ty]],'#274d3e',1.6);
 }
 const labels=[];
 for(const {name,size,a,b,hint} of axes){
  const rounded=Math.round(size*100)/100;
  const wholeInches=Math.floor(size/12),remainder=Math.round((size-wholeInches*12)*100)/100;
  const title=name+' '+rounded+'″',sub=wholeInches+'′ '+remainder+'″ · '+(Math.round(size*25.4)/10)+' cm';
  ctx.font='700 13px system-ui';const titleW=ctx.measureText(title).width;
  ctx.font='600 12px system-ui';const subW=ctx.measureText(sub).width;
  const width=Math.max(titleW,subW)+14,height=34,mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
  const hx=hint[0]-mid[0],hy=hint[1]-mid[1],len=Math.hypot(hx,hy)||1;
  const aX=clamp(mid[0]+hx/len*(18+Math.abs(hx/len)*width*.43),width/2+3,W-width/2-3);
  let aY=clamp(mid[1]+hy/len*19,height/2+3,H-height/2-3);
  for(const prev of labels)if(Math.abs(aX-prev.x)<(width+prev.w)/2+4&&Math.abs(aY-prev.y)<height+4)
   aY=prev.y+height+5<=H-height/2-3?prev.y+height+5:Math.max(height/2+3,prev.y-height-5);
  labels.push({x:aX,y:aY,w:width});
  ctx.fillStyle='#fbfcf6';ctx.strokeStyle='#a7b9ac';ctx.lineWidth=1;
  ctx.beginPath();ctx.roundRect(aX-width/2,aY-height/2,width,height,6);ctx.fill();ctx.stroke();
  label(title,aX,aY-7);
  ctx.fillStyle='#456458';ctx.font='600 12px system-ui';ctx.fillText(sub,aX,aY+7);
 }
 ctx.restore();
}
function positionPlanActions(){
 const toolbar=$('planActions'),items=selectedItems();
 if(view!=='plan'||!items.length||drag?.moved){toolbar.hidden=true;return}
 const b=selectedBounds(items),[left,top]=proj(b.x,0,b.z),[right,bottom]=proj(b.right,0,b.bottom);
 if(right<0||left>W||bottom<0||top>H){toolbar.hidden=true;return}
 toolbar.hidden=false;
 const grouped=isIsland(items);
 $('editIslandTop').hidden=!grouped;
 $('planIsland').hidden=!grouped&&!islandEligible(items);
 $('planIsland').textContent=grouped?'Ungroup':'Make island';
 $('planIsland').setAttribute('aria-label',grouped?'Ungroup island':'Make island');
 toolbar.setAttribute('aria-label',items.length>1?'Actions for '+items.length+' selected cabinets':'Selected cabinet actions');
 $('planRemove').setAttribute('aria-label',items.length>1?'Remove '+items.length+' selected cabinets':'Remove selected '+C[items[0].type][0].toLowerCase()+' from floor plan');
 const bw=toolbar.offsetWidth,bh=toolbar.offsetHeight;
 toolbar.style.left=clamp((left+right-bw)/2,6,Math.max(6,W-bw-6))+'px';
 const below=bottom+5,above=top-bh-5;
 toolbar.style.top=clamp(below+bh<=H-6?below:above,6,Math.max(6,H-bh-6))+'px';
}
function hasFront(p){return p.type!=='photoBay'&&p.type!=='photoFiller'&&p.type!=='filler'&&p.type!=='wallFiller'&&p.type!=='fridgePanel'&&p.type!=='dishwasherPanel'}
function planFront(p){
 if(!hasFront(p))return;
 const at=([u,v])=>proj(...coord(p,u,0,v));
 for(const [p0,p1] of frontEdges(p)){
 const along=t=>[p0[0]+t*(p1[0]-p0[0]),p0[1]+t*(p1[1]-p0[1])];
 const [ax,ay]=at(along(.08)),[bx,by]=at(along(.92)),[mx,my]=at(along(.5));
 const length=Math.hypot(bx-ax,by-ay);
 if(length<4)continue;
 const ux=(bx-ax)/length,uy=(by-ay)/length,nx=-uy,ny=ux;
 const color=marked(p)?'#104b3c':'#17735c';
 line([[ax,ay],[bx,by]],color,marked(p)?4:3);
 if(length>=11){
  const half=Math.min(6,length*.27), push=Math.min(7,p.d*k*.36);
  shape([[mx+nx*2,my+ny*2],[mx-ux*half-nx*push,my-uy*half-ny*push],[mx+ux*half-nx*push,my+uy*half-ny*push]],color,'#fafbf6',.8)
 }
 }
}
function planPiece(p,placeholder=false,items=S.items,labels=null,blocked=false){
 const [w,d]=ext(p), coords=outline(p).map(([u,v])=>proj(...coord(p,u,-p.y,v)));
 const selectedNow=marked(p),opening=['range','fridge','dishwasher','photoBay'].includes(p.type);
 const layeredUpper=p.y&&groupIds.size>1&&items.some(q=>!q.y&&planOverlap(p,q));
 if(p.y&&(!selectedNow||layeredUpper)&&!placeholder){
  ctx.save();ctx.setLineDash([4,3]);shape(coords,blocked?'#f0a09b44':'#f1f0dc50',blocked?'#a13730':selectedNow?'#167153':'#567664',selectedNow?2:1.3);ctx.restore()
 }else shape(coords,placeholder?'#76b79b75':opening?'#d2dce0':cabinetColors()[0],blocked?'#a13730':selectedNow?'#167153':'#64796a',selectedNow?2.5:1);
 const layered=!p.y&&items.some(q=>q.y>0&&planOverlap(p,q));
 const fridgeStack=p.type==='fridge'&&layered||p.type==='fridgeWall'&&!p.asBase&&items.some(q=>q.type==='fridge'&&planOverlap(p,q));
 const howFarAlong=fridgeStack?(p.y?.29:.71):.5;
 const howDeep=fridgeStack?(p.y?.52:.61):layered?.73:.5;
 const s=cornerShape(p)?proj(...coord(p,p.d*.55,-p.y,p.d*.55)):proj(...coord(p,p.w*howFarAlong,-p.y,p.d*howDeep));
 if(!placeholder&&k*Math.max(w,d)>31){
  const args=[p.type==='fridgePanel'?'REP':p.type==='photoFiller'?'3″ F':p.w+'″ '+(p.type==='fridge'?'REF':C[p.type][5])+(p.asBase?' ↓':''),s[0],s[1]];
  if(labels)labels.push(args);else label(...args);
 }
 if(!placeholder)hit.push({p,coords})
}
const hasCounter=p=>p.asBase||!p.y&&['base','drawer','drawer2','sink','farmSink','lazyCorner','pipeCorner','blindBase','dishwasher','dishwasherPanel','filler','photoBay'].includes(p.type);
const hasCrown=p=>!p.asBase&&(p.y>0||['pantry','oven','doubleOven'].includes(p.type))&&!['wallFiller','filler'].includes(p.type);
const CROWN_TOL=.06;
// Subtract just the covered portions so a deeper cabinet can still have
// a short return where it projects past its shallower neighbor.
function crownOpenSpans(p,a,b){
 const [x,,z]=coord(p,a[0],0,a[1]),[r,,s]=coord(p,b[0],0,b[1]);
 const len=Math.hypot(r-x,s-z),dx=(r-x)/len,dz=(s-z)/len,tol=CROWN_TOL;
 const top=p.y+p.h,covered=[];
 const cover=(a,b)=>{
  const lo=Math.max(0,Math.min(a,b)),hi=Math.min(len,Math.max(a,b));
  if(hi-lo>tol)covered.push([lo,hi]);
 };
 if(top<S.wall-tol){
  if(dz<0&&Math.abs(x)<tol&&Math.abs(r)<tol)cover(-z/dz,(S.d-z)/dz);
  if(dx>0&&Math.abs(z)<tol&&Math.abs(s)<tol)cover(-x/dx,(S.w-x)/dx);
 }
 for(const q of S.items){
  if(p.id===q.id||q.y>top+tol||cabinetTop(q)<top-tol)continue;
  const poly=outline(q).map(([u,v])=>coord(q,u,0,v));
  for(let i=0;i<poly.length;i++){
   const [u,,v]=poly[i],[j,,k]=poly[(i+1)%poly.length];
   if(Math.abs((u-x)*dz-(v-z)*dx)>tol||Math.abs((j-x)*dz-(k-z)*dx)>tol)continue;
   const first=(u-x)*dx+(v-z)*dz,last=(j-x)*dx+(k-z)*dz;
   if(first>last)cover(last,first);
  }
 }
 const open=[];
 let end=0;
 for(const [lo,hi] of covered.sort((a,b)=>a[0]-b[0])){
  if(lo>end+tol)open.push([end,lo]);
  end=Math.max(end,hi);
 }
 if(len>end+tol)open.push([end,len]);
 return open;
}
function crownSegments(p,poly){
 const count=poly.length,next=i=>(i+1)%count,prev=i=>(i+count-1)%count;
 const edges=poly.map(([u,v],i)=>{
  const [r,s]=poly[next(i)],len=Math.hypot(r-u,s-v);
  const tx=(r-u)/len,tz=(s-v)/len;
  const spans=i===2?[[0,len]]:i===0||(p.type==='diagonalWall'&&i===count-1)?[]:crownOpenSpans(p,poly[i],poly[next(i)]);
  return {len,tx,tz,normal:[tz,-tx],spans};
 });
 const opensAtStart=e=>e.spans[0]?.[0]===0;
 const opensAtEnd=e=>e.spans.at(-1)?.[1]===e.len;
 const miter=([a,b],[c,d],offset)=>{
  const det=a*d-b*c;
  return [offset*(d-b)/det,offset*(a-c)/det];
 };
 return edges.flatMap((e,i)=>e.spans.map(([lo,hi])=>{
  const [u,v]=poly[i];
  const a=[u+lo*e.tx,v+lo*e.tz],b=[u+hi*e.tx,v+hi*e.tz];
  const before=lo===0&&opensAtEnd(edges[prev(i)]),after=hi===e.len&&opensAtStart(edges[next(i)]);
  const offsetPoint=(point,n,offset)=>[point[0]+n[0]*offset,point[1]+n[1]*offset];
  const na=before?miter(edges[prev(i)].normal,e.normal,1):e.normal;
  const nb=after?miter(e.normal,edges[next(i)].normal,1):e.normal;
  return {a,b,before,after,front:i===2,
   ia:offsetPoint(a,na,-1.15),ib:offsetPoint(b,nb,-1.15),
   oa:offsetPoint(a,na,.72),ob:offsetPoint(b,nb,.72)};
 }));
}
function furnitureTrim(p){
 const config=S.trim||{}, {w,d}=p,h=bodyHeight(p);
 const poly=outline(p), csw=cabinetColors();
 const surface=(outline,y,fill,stroke,width)=>face(p,outline.map(([u,v])=>[u,y,v]),fill,stroke,width);
 const visible=(a,b)=>{
  const [u,v]=a,[r,s]=b;
  const [x,,z]=coord(p,u,0,v),[nx,,nz]=coord(p,u+s-v,0,v+u-r);
  return (nx-x)*sa+(nz-z)*ca>0;
 };
 const band=(edges,lo,hi,fill,stroke,width)=>{
  for(const [a,b] of edges)if(visible(a,b))face(p,[[a[0],lo,a[1]],[b[0],lo,b[1]],[b[0],hi,b[1]],[a[0],hi,a[1]]],fill,stroke,width);
 };
 if(config.counter&&hasCounter(p)&&!p.island){
  const {top:counterColor,edge:counterEdge}=counterFinish();
  const y=h+1.5, edges=poly.map((a,i)=>[a,poly[(i+1)%poly.length]]);
  const slab=q=>{
   surface(q,y,counterColor,counterColor,1.25);
   const world=q.map(([u,v])=>{const [x,,z]=coord(p,u,y,v);return [x,z]});
   paintStone(world,([x,z])=>proj(x,p.y+y,z));
  };
  // Use matching fill and stroke to cover anti-aliased join pixels, not draw seams.
  band(edges,h-.04,y,counterEdge,counterEdge,1.15);
  if(p.type==='sink'||p.type==='farmSink'){
   const x1=w*.22,x2=w*.78,z1=d*.22,z2=d*.76;
   for(const q of [rect(0,0,w,z1),rect(0,z2,w,d-z2),rect(0,z1,x1,z2-z1),rect(x2,z1,w-x2,z2-z1)])
    slab(q);
   surface(rect(x1,z1,x2-x1,z2-z1),y,p.sinkCutoutOnly?'#302923':'#738e86',p.sinkCutoutOnly?'#595047':'#5a736a');
  }else slab(poly);
 }
 if(config.crown&&hasCrown(p)&&p.type!=='photoWine'&&!(p.photoFace==='pantry'&&S.photoDraft&&p.h<80)){
  const segments=crownSegments(p,poly);
  const wall=(u,v,r,s,lo,hi,fill)=>{
   if(visible(u,v))face(p,[[u[0],lo,u[1]],[v[0],lo,v[1]],[r[0],hi,r[1]],[s[0],hi,s[1]]],fill,fill,.65);
  };
  for(const {a,b,ia,ib,oa,ob,before,after,front} of segments){
   wall(ib,ia,ia,ib,h,h+2.8,csw[2]);
   wall(a,b,ob,oa,h,h+2.05,front?csw[0]:csw[2]);
   wall(oa,ob,ob,oa,h+2.05,h+2.8,csw[1]);
   if(!before){
    wall(ia,a,oa,ia,h,h+2.05,csw[2]);
    wall(ia,oa,oa,ia,h+2.05,h+2.8,csw[2]);
   }
   if(!after){
    wall(b,ib,ib,ob,h,h+2.05,csw[2]);
    wall(ob,ib,ib,ob,h+2.05,h+2.8,csw[2]);
   }
  }
  for(const {ia,ib,oa,ob} of segments){
   surface([oa,ob,ib,ia],h+2.8,csw[1],csw[1],.75);
   line([proj(...coord(p,oa[0],h+2.8,oa[1])),proj(...coord(p,ob[0],h+2.8,ob[1]))],csw[3],.7);
  }
 }
}
function isoEndDoor(p,side){
 if(!p.endDoors?.[side])return;
 const edge=endEdge(p,side);if(!edge)return;
 const [[u,z1],[,z2]]=edge,lo=Math.min(z1,z2),hi=Math.max(z1,z2);
 const low=p.asBase||p.y?1.1:4,top=p.h-1;
 const [body,frame,shadow,seam]=cabinetColors(),x=u+(side==='left'?-.07:.07);
 const inset=Math.min(1.1,(hi-lo)*.09),rail=Math.min(1.65,(hi-lo)*.19,(top-low)*.2);
 const panel=(l,b,r,t,fill,stroke)=>face(p,[[x,b,l],[x,b,r],[x,t,r],[x,t,l]],fill,stroke,1);
 panel(lo+inset,low,hi-inset,top,frame,shadow);
 panel(lo+inset+rail,low+rail,hi-inset-rail,top-rail,body,seam);
}
// A corner is not a box: one of its sides can be behind a neighbor even if
// its cabinet center sorts in front. Clip that face to the actual view ray
// occlusion rather than drawing the entire side last.
let cornerOccluders=[];
function screenBounds(points){
 return [Math.min(...points.map(p=>p[0])),Math.min(...points.map(p=>p[1])),
         Math.max(...points.map(p=>p[0])),Math.max(...points.map(p=>p[1]))];
}
function screenIntersects(a,b){return a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1]}
function buildCornerOccluders(items){
 if(!items.some(cornerShape))return [];
 return items.filter(p=>p.type!=='photoBay').flatMap(p=>collisionPolys(p).map(poly=>{
  const n=poly.length, points=[p.y,cabinetTop(p)].flatMap(y=>poly.map(([x,z])=>[x,y,z])), edges=[];
  for(let i=0;i<n;i++){const next=(i+1)%n;edges.push([i,next],[i+n,next+n],[i,i+n]);}
  return {id:p.id,points,edges,bounds:screenBounds(points.map(point=>proj(...point)))};
 }));
}
function convexScreenHull(points){
 const sorted=[...points].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const half=items=>{const out=[];for(const p of items){while(out.length>1&&cross(out.at(-2),out.at(-1),p)<=1e-7)out.pop();out.push(p)}return out.slice(0,-1)};
 return [...half(sorted),...half(sorted.reverse())];
}
function cornerFaceMasks(p,plane,normal){
 const bounds=screenBounds(plane.map(point=>proj(...point))),a=plane[0],masks=[];
 const dist=q=>normal.reduce((sum,n,i)=>sum+n*(q[i]-a[i]),0)-.005;
 for(const {id,points,edges,bounds:neighbor} of cornerOccluders){
  if(id===p.id||!screenIntersects(bounds,neighbor))continue;
  const values=points.map(dist),near=points.filter((_,i)=>values[i]>=0);
  if(!near.length)continue;
  for(const [i,j] of edges)if((values[i]>=0)!==(values[j]>=0)){
   const t=values[i]/(values[i]-values[j]);
   near.push(points[i].map((x,k)=>x+(points[j][k]-x)*t));
  }
  const hull=convexScreenHull(near.map(point=>proj(...point)));
  if(hull.length>=3&&screenIntersects(bounds,screenBounds(hull)))masks.push(hull);
 }
 return masks;
}
function maskCornerFace(masks,paint){
 ctx.save();
 for(const mask of masks){ctx.beginPath();ctx.rect(0,0,W,H);traceSurface(mask);ctx.clip('evenodd');}
 try{paint()}finally{ctx.restore()}
}
function isoCorner(p,withTrim=true){
 const o=outline(p), fronts=lCorner(p)?[2,3]:[2], [a,b,c,d]=cabinetColors(),edges=[];
 const depth=([u,v])=>{const [x,,z]=coord(p,u,0,v);return x*sa+z*ca};
 for(let i=0;i<o.length;i++){
  const [u,v]=o[i],[r,s]=o[(i+1)%o.length];
  if(depth([u+s-v,v-r+u])>depth([u,v])+.001)edges.push({i,u,v,r,s,z:(depth([u,v])+depth([r,s]))/2});
 }
 edges.sort((a,b)=>a.z-b.z).forEach(({i,u,v,r,s})=>{
  const panel=(l,lo,rt,hi,fill,stroke)=>face(p,[[u+(r-u)*l,lo,v+(s-v)*l],[u+(r-u)*rt,lo,v+(s-v)*rt],[u+(r-u)*rt,hi,v+(s-v)*rt],[u+(r-u)*l,hi,v+(s-v)*l]],fill,stroke);
  const start=coord(p,u,0,v),end=coord(p,r,0,s),length=Math.hypot(end[0]-start[0],end[2]-start[2]);
  const plane=[start,end,coord(p,r,p.h,s),coord(p,u,p.h,v)];
  const masks=cornerFaceMasks(p,plane,[(end[2]-start[2])/length,0,(start[0]-end[0])/length]);
  maskCornerFace(masks,()=>{
  hit.push({p,masks,coords:panel(0,0,1,p.h,fronts.includes(i)?a:c,marked(p)?'#197354':'#55685b')});
  if(u===r&&(u===0||u===p.w))isoEndDoor(p,u===0?'left':'right');
  if(fronts.includes(i)){
   const bot=p.y?1.3:4;
   const top=p.h;
   panel(.08,bot,.92,top-1,b,d);panel(.17,bot+2,.83,top-3,a,d);
   // The two folding base doors share one pull; a diagonal upper has a low pull.
   if(i===fronts[0]){
    const low=p.type==='diagonalWall'&&!p.asBase?bot+2:p.h*.64;
    panel(.72,low,.79,low+3,'#526467',null);
   }
  }
  });
 });
 const top=o.map(([u,v])=>[u,p.h,v]);
 const masks=cornerFaceMasks(p,top.map(point=>coord(p,...point)),[0,1,0]);
 maskCornerFace(masks,()=>hit.push({p,masks,coords:face(p,top,b,marked(p)?'#197354':'#55685b')}));
 if(withTrim)furnitureTrim(p);
}
function isoPiece(p){
 if(!p.asBase){isoCabinetBox(p);return}
 const lift=BASE_HEIGHT-p.h;
 if(lift>0){
  const poly=outline(p);
  const depth=([u,v])=>{const [x,,z]=coord(p,u,0,v);return x*sa+z*ca};
  for(let i=0;i<poly.length;i++){
   const [u,v]=poly[i],[r,s]=poly[(i+1)%poly.length];
   if(depth([u+s-v,v-r+u])<=depth([u,v])+.001)continue;
   const coords=face(p,[[u,0,v],[r,0,s],[r,lift,s],[u,lift,v]],cabinetColors()[2],marked(p)?'#197354':'#55685b');
   hit.push({p,coords});
  }
 }
 const start=hit.length;
 isoCabinetBox({...p,y:lift},false);
 for(let i=start;i<hit.length;i++)hit[i].p=p;
 furnitureTrim(p);
}
function isoCabinetBox(p,withTrim=true){
 if(cornerShape(p)){isoCorner(p,withTrim);return}
 const [a,b,c,d]=cabinetColors(),{w,h,d:dep}=p, sel=marked(p);
 const opening=['range','fridge','dishwasher'].includes(p.type);
 const col=opening?['#aebfbe','#d3dddd','#839a95','#6d807c']:[a,b,c,d];
 const build=(v,fill)=>hit.push({p,coords:face(p,v,fill,sel?'#197354':'#55685b',sel?2:1)});
 const flipS=Math.sign(Math.sin(az+p.rot*Math.PI/2));
 const flipC=Math.sign(Math.cos(az+p.rot*Math.PI/2));
 const u=flipS>=0?w:0,v=flipC>=0?dep:0;
 if(p.type==='photoBay'){
  const color=sel?'#197354':'#817a70';
  face(p,[[0,0,0],[w,0,0],[w,h,0],[0,h,0]],'#6f6860',color,sel?2:1);
  hit.push({p,coords:[[0,0,dep],[w,0,dep],[w,h,dep],[0,h,dep]].map(q=>proj(...coord(p,...q)))});
  if(withTrim)furnitureTrim(p);
  return;
 }
 // Back and end faces precede the front details.
 build([[u,0,0],[u,0,dep],[u,h,dep],[u,h,0]],col[2]);
 isoEndDoor(p,u===0?'left':'right');
 build([[0,0,v],[w,0,v],[w,h,v],[0,h,v]],col[0]);
 build([[0,h,0],[w,h,0],[w,h,dep],[0,h,dep]],col[1]);
 if(p.type==='range'){drawRange(p,flipC>=0);return}
 if(flipC<0||!hasFront(p)){if(withTrim)furnitureTrim(p);return}
 if(p.type==='fridge'){drawFridge(p);return}
 if(p.type==='dishwasher'){
  const panel=(l,b,r,t,fill)=>face(p,[[l,b,dep+.09],[r,b,dep+.09],[r,t,dep+.09],[l,t,dep+.09]],fill,'#627173');
  panel(1,4,w-1,h-.6,'#bec9c9');panel(1,h-4.3,w-1,h-1,'#354448');panel(4,h-7.8,w-4,h-6.15,'#e1e9e8');panel(2,1,w-2,3.5,'#526366');
  furnitureTrim(p);return;
 }
 const front=(l,b,r,t,fill,stroke)=>face(p,[[l,b,dep+.07],[r,b,dep+.07],[r,t,dep+.07],[l,t,dep+.07]],fill,stroke);
 const handle=(l,b,r,t)=>front(l,b,r,t,'#51615c','#51615c');
 const photoPanel=(l,low,r,high)=>{
  front(l,low,r,high,col[1],col[3]);front(l+1.45,low+1.55,r-1.45,high-1.55,col[0],col[3]);
 };
 if(p.type==='photoWine'){
  front(.7,.6,w-.7,h-.7,col[1],col[3]);
  const l=2.4,r=w-2.4,lo=3,hi=h-3;
  front(l,lo,r,hi,'#5c493a','#736455');
  const pts=[[l,lo],[r,lo],[r,hi],[l,hi]].map(([x,y])=>proj(...coord(p,x,y,dep+.09)));
  ctx.save();ctx.beginPath();traceSurface(pts);ctx.clip();
  for(let x=l-24;x<r+24;x+=5.5)for(const dir of [-1,1]){
   const path=[[x,lo],[x+dir*(hi-lo)*.68,hi]].map(([a,b])=>proj(...coord(p,a,b,dep+.09)));
   line(path,col[1],Math.max(1,k*.56));
  }
  ctx.restore();
  face(p,[[1,-.9,dep-.5],[w-1,-.9,dep-.5],[w-1,.5,dep-.5],[1,.5,dep-.5]],col[1],col[3]);
  for(let j=1;j<=4;j++){
   const x=w*j/5;
   const glass=(width,y)=>[[x-width/2,y,dep-2],[x+width/2,y,dep-2]].map(q=>proj(...coord(p,...q)));
   const stem=[glass(0,-1)[0],glass(0,-4)[0]];
   line(glass(2.45,-1),'#d5d8ce',1);line(stem,'#d5d8ce',1);
   face(p,[[x-1.55,-4,dep-2],[x+1.55,-4,dep-2],[x+1.01,-8,dep-2],[x-1.01,-8,dep-2]],'#e9e7d777','#c7c8bb',.7);
  }
 }else if(p.photoFace==='lift'){
  photoPanel(1,1,w-1,h-1);handle(w*.39,2.65,w*.61,3.3);
 }else if(p.type==='pantry'){
  // Align the seam with the underside of standard wall cabinets, not with a
  // percentage of the pantry height (84, 90, and 93 in all use the same datum).
  const split=WALL_CABINET_BOTTOM-p.y;
  for(let i=0;i<2;i++){
   const l=i*w/2+.7,r=(i+1)*w/2-.7;
   const x=i===0?r-1.55:l+.95;
   photoPanel(l,split+.25,r,h-1);
   photoPanel(l,4,r,split-.25);
   handle(x,split+2,x+.6,split+5.5);
   handle(x,split-5.5,x+.6,split-2);
  }
 }else if(p.photoFace==='drawerDoor'||p.photoFace==='sink'){
  const mid=h-8.2;
  photoPanel(1,mid,w-1,h-1);
  if(p.photoFace==='drawerDoor')handle(w*.39,mid+2.95,w*.61,mid+3.55);
  for(let i=0;i<2;i++){
   const l=i*w/2+1,r=(i+1)*w/2-1;
   photoPanel(l,4,r,mid-.55);
   const x=i===0?r-1.35:l+1.1;
   handle(x,mid-7,x+.54,mid-2.65);
  }
 }else if(p.type==='drawer'||p.type==='drawer2'){
  const start=4,n=p.type==='drawer2'?2:3;
  for(let i=0;i<n;i++){
   const step=(h-start-2)/n, low=start+i*step;
   front(1,low,w-1,low+step-1,col[1],col[3]);handle(w/2-2,low+step*.62,w/2+2,low+step*.62+.55)
  }
 }else{
  const n=w>=24&&!blind(p)&&!p.singleDoor?2:1,bottom=p.y?1:4,top=h;
  for(let i=0;i<n;i++){
   const l=i*w/n+(blind(p)?w*.48:1),r=(i+1)*w/n-1;
   front(l,bottom,r,top-1,col[1],col[3]);
   if(r-l>6&&!opening){
    front(l+1.75,bottom+2,r-1.75,top-3,p.photoFace==='glass'?'#a28c69':p.type==='glassWall'?'#9caeaa':col[0],col[3]);
    if(p.photoFace==='glass'){
     for(const at of [.36,.66])front(l+1.8,h*at,r-1.8,h*at+.32,'#6e745d',null);
     front(l+2.3,top-4.15,r-2.3,top-3.5,'#d3c6a1',null);
    }
   }
   const u=i===0&&n===2?r-2:l+2;
   const pullBottom=p.type==='blindWall'&&!p.asBase?bottom+2:h*(p.y?.29:.78);
   handle(u,pullBottom,u+.6,pullBottom+3)
  }
 }
 if(p.type==='oven'||p.type==='doubleOven'){
  const levels=p.type==='doubleOven'?[24,46]:[34];
  for(const y of levels){
   front(1.7,y,w-1.7,y+21,'#bec9c8','#5c6d70');
   front(3.1,y+2,w-3.1,y+14,'#33434a','#5c6d70');
   front(3,y+15.3,w-3,y+16.3,'#e4eae8','#5c6d70');
   front(w*.42,y+18,w*.58,y+20,'#344449','#5c6d70');
  }
 }
 if(p.type==='farmSink')front(w*.2,h-8,w*.8,h-.35,'#aabbb9','#5b7976');
 if(withTrim)furnitureTrim(p);
 if(!p.sinkCutoutOnly&&(p.type==='sink'||p.type==='farmSink')&&!(p.island&&S.trim?.counter))drawSinkFixtures(p,h+(S.trim?.counter?1.5:0));
}
function drawSinkFixtures(p,top){
  const {w,d:dep}=p;
  face(p,[[w*.22,top+.1,dep*.22],[w*.78,top+.1,dep*.22],[w*.78,top+.1,dep*.76],[w*.22,top+.1,dep*.76]],'#728c87','#48615b',1);
  const faucet=[[w/2,top,dep*.17],[w/2,top+6,dep*.17],[w/2,top+7,dep*.3],[w/2,top+5,dep*.4]].map(q=>proj(...coord(p,...q)));
  line(faucet,'#5b7976',2)
}
function drawIslandTop(items){
 const t=islandTop(items),top=t.y+1.5,{top:counterColor,edge:counterEdge}=counterFinish();
 const project=([x,z],y=top)=>proj(x,y,z);
 const sinkItems=items.filter(p=>p.type==='sink'||p.type==='farmSink');
 const cutouts=sinkItems.map(p=>rect(p.w*.22,p.d*.22,p.w*.56,p.d*.54).map(([u,v])=>proj(...coord(p,u,top-p.y,v))));
 for(let i=0;i<t.poly.length;i++){
  const a=t.poly[i],b=t.poly[(i+1)%t.poly.length];
  if((b[1]-a[1])*sa-(b[0]-a[0])*ca>0){
   shape([project(a,t.y),project(b,t.y),project(b),project(a)],counterEdge,counterEdge,.7);
  }
 }
 const surface=t.poly.map(p=>project(p));
 ctx.beginPath();
 for(const poly of [surface,...cutouts]){
  poly.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
 }
 ctx.fillStyle=counterColor;ctx.fill('evenodd');
 paintStone(t.outline,pt=>project(t.world(pt)),cutouts);
 for(const p of sinkItems.filter(q=>!q.sinkCutoutOnly))drawSinkFixtures(p,top-p.y);
}
 // Generic fridge preview by width; sizing is the original opening.
function drawFridge(p){
 const {w,h,d}=p, mid=w/2, split=h*.33;
 const panel=(l,b,r,t,fill,stroke,offset=.09)=>face(p,[[l,b,d+offset],[r,b,d+offset],[r,t,d+offset],[l,t,d+offset]],fill,stroke);
 panel(.5,1.2,w-.5,h-.55,'#536269','#455459');
 if(w===30){
  const seam=h*.69;
  panel(.85,2.15,w-.85,seam-.32,'#aebcbe','#657678',.14);
  panel(.85,seam+.32,w-.85,h-.82,'#bbc6c8','#708082',.14);
  panel(1.3,2.8,1.62,seam-.9,'#d5dedf',null,.17);
  panel(1.3,seam+.95,1.62,h-1.3,'#d5dedf',null,.17);
  for(const [low,high] of [[seam-17,seam-3.4],[seam+3.4,seam+14.5]]){
   panel(2.55,low,3.65,high,'#526467','#35464b',.2);
   panel(2.73,low+.5,3.17,high-.5,'#e5eded',null,.24);
  }
  return;
 }
 for(const [l,r,color] of [[.85,mid-.28,'#bbc6c8'],[mid+.28,w-.85,'#b0bcbe']]){
  panel(l,split+.4,r,h-.82,color,'#708082',.14);
  panel(l+.45,split+1.15,l+.77,h-1.3,'#d5dedf',null,.17);
 }
 panel(.85,2.15,w-.85,split-.35,'#aebcbe','#657678',.14);
 panel(2.8,split-4,w-2.8,split-2.65,'#38494d','#6a7a7b',.18);
 panel(3,split-3.46,w-3,split-2.92,'#edf2f2',null,.22);
 for(const u of [mid-2.55,mid+1.55]){
  panel(u,split+3.1,u+1,split+20,'#526467','#35464b',.2);
  panel(u+.16,split+3.75,u+.58,split+19.45,'#e5eded',null,.24);
 }
}
// Generic range preview: the room plan still treats it as an appliance opening.
function drawRange(p,frontVisible){
 const {w,h,d}=p;
 const cooktop=(l,f,r,b,fill,stroke)=>face(p,[[l,h+.03,f],[r,h+.03,f],[r,h+.03,b],[l,h+.03,b]],fill,stroke);
 cooktop(.9,.8,w-.9,d-1,'#222a2d','#485557');
 for(const [u,v,r] of [[w*.26,d*.29,3.35],[w*.73,d*.29,2.65],[w*.26,d*.71,2.65],[w*.73,d*.71,3.65]]){
  const circle=radius=>Array.from({length:32},(_,i)=>{
   const a=i*Math.PI/16;return [u+radius*Math.cos(a),h+.09,v+radius*Math.sin(a)];
  });
  face(p,circle(r),'#353d40','#859191',1);
  face(p,circle(r*.52),'#292f32','#5c696b',.7);
 }
 if(!frontVisible)return;
 const panel=(l,b,r,t,fill,stroke)=>face(p,[[l,b,d+.09],[r,b,d+.09],[r,t,d+.09],[l,t,d+.09]],fill,stroke);
 // Stainless control strip, four dials and a centered display.
 panel(.6,h-6.3,w-.6,h-.55,'#aeb9b9','#526061');
 for(const u of [w*.15,w*.31,w*.69,w*.85]){
  const y=h-3.2;
  face(p,Array.from({length:20},(_,i)=>{
   const a=i*Math.PI/10;return [u+1.05*Math.cos(a),y+1.05*Math.sin(a),d+.12];
  }),'#374449','#20282c',.8);
  face(p,[[u-.22,y+.15,d+.15],[u+.18,y+.15,d+.15],[u+.18,y+.85,d+.15],[u-.22,y+.85,d+.15]],'#d8dddd',null);
 }
 panel(w*.423,h-4.55,w*.577,h-2.25,'#29383b','#617378');
 // One oven door with a dark glass window and horizontal handle.
 panel(.8,5.6,w-.8,h-6.9,'#bbc4c4','#526163');
 panel(3.1,8.3,w-3.1,h-13.3,'#28363d','#566a71');
 panel(4,9.1,w-4,h-14.1,'#3b5059',null);
 panel(2.35,h-11.05,w-2.35,h-9.55,'#e0e7e5','#4b5a5b');
 panel(1,1.4,w-1,4.8,'#788788','#526163');
}
function hasPoint([x,y],a){
 let inside=false;for(let i=0,j=a.length-1;i<a.length;j=i++){
  if((a[i][1]>y)!==(a[j][1]>y)&&x<(a[j][0]-a[i][0])*(y-a[i][1])/(a[j][1]-a[i][1])+a[i][0])inside=!inside
 }return inside
}
const pointer=e=>{const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
function screenBox(a,b){return {x:Math.min(a[0],b[0]),z:Math.min(a[1],b[1]),right:Math.max(a[0],b[0]),bottom:Math.max(a[1],b[1])}}
function contained(piece,b){
 return outline(piece).every(([u,v])=>{
  const [x,y]=proj(...coord(piece,u,-piece.y,v));
  return x>=b.x&&x<=b.right&&y>=b.z&&y<=b.bottom;
 });
}
canvas.onpointerdown=e=>{
 if(e.button!==0)return;
 const start=pointer(e),matches=hit.filter(h=>hasPoint(start,h.coords)&&!h.masks?.some(mask=>hasPoint(start,mask))).reverse();
 const p=(view==='plan'&&matches.find(h=>marked(h.p))?.p)||matches[0]?.p;
 if(view==='plan'){
  if(e.shiftKey&&p){
   const items=selectedItems();selectMany(marked(p)?items.filter(q=>q.id!==p.id&&(!p.island||q.island!==p.island)):[...items,p]);return;
  }
  if(!p){drag={kind:'box',start,moved:false};canvas.setPointerCapture(e.pointerId);return}
  if(!marked(p))select(p);
  else if(endEdge(p,'left')&&endDoorFocus!==p.id){endDoorFocus=p.id;reportEndDoors(selectedItems())}
  drag={kind:'move',p,items:selectedItems(),start,moved:false};
  canvas.setPointerCapture(e.pointerId);return;
 }
 if(p){
  select(p);
  if(cabinetItems().some(item=>item.id===p.id)){
   drag={kind:'move-tip',start,moved:false,pointerId:e.pointerId};
   canvas.setPointerCapture(e.pointerId);
  }
  return;
 }
 drag={kind:'orbit',start,az,moved:false};canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove=e=>{
 if(!drag)return;
 const a=pointer(e),dx=a[0]-drag.start[0],dy=a[1]-drag.start[1];
 if(drag.kind==='move-tip'){
  if(e.pointerId===drag.pointerId && Math.hypot(dx,dy)>=8)drag.moved=true;
  return;
 }
 if(Math.hypot(dx,dy)<4&&!drag.moved)return;
 drag.moved=true;
 if(drag.kind==='orbit')az=drag.az-dx*.013;
 else if(drag.kind==='box')marquee=screenBox(drag.start,a);
 else if(drag.items.length>1)groupGhost=snapGroup(drag.items,dx/k,dy/k);
 else ghost=snap(drag.p,{x:drag.p.x+dx/k,z:drag.p.z+dy/k});
 draw()
};
canvas.onpointerup=e=>{
 if(drag?.kind==='move-tip'&&drag.pointerId!==e.pointerId)return;
 const d=drag,box=marquee,single=ghost,many=groupGhost;
 drag=null;marquee=null;ghost=null;groupGhost=[];
 if(d?.kind==='move-tip'&&d.moved&&view==='iso'){
  const guide=$('moveGuide');
  if(guide.hidden){guide.hidden=false;guide.scrollIntoView({block:'nearest'});}
 }else if(d?.kind==='box'){
  const items=box?S.items.filter(p=>contained(p,box)):[];
  selectMany(items);tell(items.length===1?'1 cabinet selected.':items.length>1?items.length+' cabinets selected.':'');
 }else if(d?.kind==='move'&&d.moved){
  if(many.length&&many.some((p,i)=>p.x!==d.items[i].x||p.z!==d.items[i].z)){if(applyGroup(many))tell(many.length+' cabinets moved.')}
  else if(single&&(single.x!==d.p.x||single.z!==d.p.z))move(d.p,{x:single.x,z:single.z});
  else if(!single&&!many.length)tell('That position overlaps another piece.');
 }
 draw()
};
canvas.onpointercancel=()=>{drag=null;ghost=null;marquee=null;groupGhost=[];draw()};
canvas.onkeydown=e=>{
 const p=find(),items=selectedItems(),keys={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
 if(view==='plan'&&e.key==='Escape'){select(null);tell('');return}
 if(view==='plan'&&p&&e.key==='Delete'){e.preventDefault();removeSelected();return}
 if(p&&keys[e.key]){
  e.preventDefault();const [x,z]=keys[e.key];
  if(items.length>1)applyGroup(targetsForMove(items,x,z));else move(p,{x:p.x+x,z:p.z+z})
 }
};
syncFridgePanels();fitCamera();new ResizeObserver(draw).observe(canvas);syncRoom();report();draw();

// The private preview prepares a local packet; only the visitor can send it.
const QUOTE_EMAIL='sales@centralhomeco.com',PACKET_NAME='central-cabinetry-kitchen-quote.png';
let quotePacket=null,quoteUrl=null,packetJob=0;
function renderPacket(requested=S.finish){
 const prev={view,zoom,az,framing,selected,groupIds};
 const views=[];
 try{
  selected=null;groupIds=new Set();az=.48;fitCamera();
  for(const mode of ['iso','plan']){
   view=mode;draw();
   const snap=document.createElement('canvas');
   snap.width=canvas.width;snap.height=canvas.height;snap.getContext('2d').drawImage(canvas,0,0);views.push(snap);
  }
 }finally{
  ({view,zoom,az,framing,selected,groupIds}=prev);draw();
 }
 const rows=quoteRows(requested),side=638,gap=20,pad=32,pw=2*side+gap+pad*2;
 const viewHeight=Math.min(465,Math.round(side*views[0].height/views[0].width)),y=155,listY=y+viewHeight+55;
 const ph=listY+rows.length*31+92;
 const page=document.createElement('canvas');page.width=pw;page.height=ph;
 const pen=page.getContext('2d');
 const ink=(text,x,y,font,color='#203c30')=>{pen.font=font;pen.fillStyle=color;pen.fillText(text,x,y,pw-pad*2)};
 pen.fillStyle='#fafaf4';pen.fillRect(0,0,pw,ph);
 pen.fillStyle='#254d3d';pen.fillRect(0,0,pw,8);
 ink('Central Cabinetry | Kitchen quote request',pad,56,'700 32px system-ui');
 const [w,d]=footprint();
 ink('Layout: '+dimensions(w)+' length × '+dimensions(d)+' width  ·  Requested: '+requested,pad,91,'20px system-ui');
 ink('3D preview: '+S.finish+' | '+(finishDetails().join(' · ')||'No additional finishes'),pad,119,'18px system-ui');
 views.forEach((v,i)=>{
  const x=pad+i*(side+gap), scale=Math.min(side/v.width,viewHeight/v.height);
  pen.fillStyle='#e8ebe2';pen.fillRect(x,y,side,viewHeight);
  pen.drawImage(v,x+(side-v.width*scale)/2,y+(viewHeight-v.height*scale)/2,v.width*scale,v.height*scale);
  ink(i?'Floor plan':'3D view',x+9,y+20,'700 14px system-ui');
 });
 ink('Cabinet list',pad,listY,'700 21px system-ui');
 rows.forEach((row,i)=>{
  const y=listY+32+i*31;
  if(i%2===0){pen.fillStyle='#edf1e9';pen.fillRect(pad-7,y-20,pw-pad*2+14,27)}
  ink(row,pad,y,'17px system-ui');
 });
 ink(S.photoDraft?photoNotice():'Planning preview only. Confirm measurements, finish, availability and pricing before ordering.',pad,ph-37,'16px system-ui','#455e52');
 ink('Quote requests: '+QUOTE_EMAIL,pad,ph-15,'16px system-ui','#455e52');
 return page;
}
function emailDraft(requested=S.finish){
 const [w,d]=footprint(), lines=quoteRows(requested);
 const top=['Hi Central Cabinetry,','', 'I’d like a quote for my kitchen layout.',
  ...(S.photoDraft?[photoNotice()]:[]),'Layout: '+dimensions(w)+' × '+dimensions(d),'Requested cabinet style / color: '+requested,'3D preview finish: '+S.finish,
  'Finish details: '+(finishDetails().join(', ')||'None selected'),''];
 const bottom=['','I’ll attach the full quote packet. Please confirm pricing and availability.','','Name:','Phone (optional):','Project ZIP (optional):'];
 const heading='mailto:'+QUOTE_EMAIL+'?subject='+encodeURIComponent('Kitchen layout quote request')+'&body=';
 const chosen=[];
 for(const l of lines){
  if(encodeURIComponent([...top,...chosen,l,...bottom].join('\r\n')).length>1470)break;
  chosen.push(l);
 }
 if(chosen.length<lines.length)chosen.push('See the attached packet for the full list.');
 return heading+encodeURIComponent([...top,...chosen,...bottom].join('\r\n'));
}
let customPhoto='',photoLoading=false,photoJob=0;
const quoteChoice=()=>{
 const choice=$('quoteFinish').value;
 return choice==='custom'?'Custom style / color'+($('quoteCustomText').value.trim()?': '+$('quoteCustomText').value.trim():'')+(customPhoto?' (reference photo included)':''):choice;
};
function quoteValid(){return !photoLoading&&($('quoteFinish').value!=='custom'||!!$('quoteCustomText').value.trim()||!!customPhoto);}
function updateQuoteChoice(){
 const custom=$('quoteFinish').value==='custom', requested=quoteChoice(), valid=quoteValid();
 $('quoteCustom').hidden=!custom;
 $('quoteFinishNote').textContent='Requested: '+requested+'. 3D preview: '+S.finish+'. Confirm actual style, finish and availability with our team.';
 $('addLayoutQuote').disabled=!valid;
 $('emailQuote').setAttribute('aria-disabled',String(!valid));
 $('emailQuote').style.pointerEvents=valid?'':'none';
 const job=++packetJob;
 if(quoteUrl){URL.revokeObjectURL(quoteUrl);quoteUrl=null}
 quotePacket=null;
 $('quoteImage').hidden=true;$('sharePacket').hidden=true;$('downloadPacket').disabled=true;
 $('quoteText').value=quoteText(requested);$('emailQuote').href=emailDraft(requested);
 $('quoteDialogStatus').textContent='Preparing your quote packet…';

 try{
  renderPacket(requested).toBlob(blob=>{
   if(job!==packetJob)return;
   if(!blob){$('quoteDialogStatus').textContent='Could not create the image. You can still open the email draft or copy the layout.';return}
   quotePacket=blob;quoteUrl=URL.createObjectURL(blob);$('quoteImage').src=quoteUrl;$('quoteImage').hidden=false;
   $('downloadPacket').disabled=!valid;$('quoteDialogStatus').textContent=valid?'':'Describe the custom style or add a reference photo.';
   const file=new File([blob],PACKET_NAME,{type:'image/png'});
   $('sharePacket').hidden=!valid||!(navigator.canShare?.({files:[file]})&&navigator.share);
  },'image/png')
 }catch{$('quoteDialogStatus').textContent='Could not create the image. You can still open the email draft or copy the layout.'}
};

$('requestQuote').onclick=()=>{
 if(!cabinetItems().length)return;
 $('quoteFinish').value=S.finish;
 $('quoteDialog').showModal();updateQuoteChoice();
};
$('quoteFinish').onchange=updateQuoteChoice;
$('quoteCustomText').oninput=updateQuoteChoice;
$('emailQuote').onclick=e=>{if(!quoteValid())e.preventDefault();};
function clearReference(){
 photoJob++;photoLoading=false;customPhoto='';$('quoteCustomPhoto').value='';$('quoteCustomPreview').hidden=true;$('quoteCustomPreview').removeAttribute('src');$('quoteRemovePhoto').hidden=true;$('quotePhotoStatus').textContent='';
}
$('quoteRemovePhoto').onclick=()=>{clearReference();updateQuoteChoice();};
$('quoteCustomPhoto').onchange=async()=>{
 const file=$('quoteCustomPhoto').files[0];if(!file)return;
 const job=++photoJob;customPhoto='';photoLoading=true;$('quoteCustomPreview').hidden=true;$('quoteRemovePhoto').hidden=true;
 $('quotePhotoStatus').textContent='Preparing reference photo...';updateQuoteChoice();
 try{
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>20*1024*1024)throw new Error('Choose a JPG, PNG or WebP image up to 20 MB.');
  const url=URL.createObjectURL(file),img=new Image();
  try{img.src=url;await img.decode();if(job!==photoJob)return;const scale=Math.min(1,1400/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*scale));c.height=Math.max(1,Math.round(img.naturalHeight*scale));const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);let jpeg=c.toDataURL('image/jpeg',.8);if(jpeg.length>800000)jpeg=c.toDataURL('image/jpeg',.55);if(jpeg.length>800000)throw new Error('Please use a smaller image.');customPhoto=jpeg.split(',')[1];$('quoteCustomPreview').src=jpeg;$('quoteCustomPreview').hidden=false;$('quoteRemovePhoto').hidden=false;$('quotePhotoStatus').textContent='Reference photo ready to attach to your quote.';}finally{URL.revokeObjectURL(url);}
 }catch(e){if(job===photoJob){customPhoto='';$('quoteCustomPhoto').value='';$('quotePhotoStatus').textContent=e.message||'Could not open that image.';}}
 finally{if(job===photoJob){photoLoading=false;updateQuoteChoice();}}
};
$('downloadPacket').onclick=()=>{
 if(!quotePacket||!quoteUrl)return;
 const link=document.createElement('a');link.href=quoteUrl;link.download=PACKET_NAME;link.click();
 $('quoteDialogStatus').textContent='Attach '+PACKET_NAME+' to the email draft.';
};
$('sharePacket').onclick=async()=>{
 if(!quotePacket||!navigator.share)return;
 try{
  await navigator.share({title:'Central Cabinetry kitchen quote packet',files:[new File([quotePacket],PACKET_NAME,{type:'image/png'})]});
 }catch(e){if(e.name!=='AbortError')$('quoteDialogStatus').textContent='Sharing wasn’t available. Download the quote packet and attach it to the draft.'}
};

$('addLayoutQuote').onclick=()=>{
 if(!cabinetItems().length||!quoteValid())return;
 const [w,d]=footprint();
 const requested=quoteChoice();
 const detail=['Layout: '+dimensions(w)+' × '+dimensions(d),'Requested cabinet style / color: '+requested,'3D preview finish: '+S.finish,
   'Finish details: '+(finishDetails().join(', ')||'None selected'),...quoteRows(requested)].join('\n');
 window.centralHomeLayoutQuote('indoor',detail,$('quoteDialogStatus'),$('quoteFinish').value==='custom'?customPhoto:'');
};
