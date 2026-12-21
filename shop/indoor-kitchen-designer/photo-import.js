'use strict';
/* Local-only photo guidance. Mark one or two runs, or try local photo edge detection. */
(()=>{
 const dialog=$('photoImport'), image=$('importImage'), canvas=$('importCanvas'), file=$('importFile');
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 const kinds={base:['base','drawer','sink','farmSink','pantry','dishwasher','range','fridge','filler','gap'],upper:['wall','glassWall','fridgeWall','wallFiller','gap']};
 const rows={}; let row='base', pending=null, url=null, serial=0;
 const shape=()=>$('importShape').value, elbow=()=>shape()!=='straight';
 const isReturn=key=>key.startsWith('return');
 const layer=key=>key.toLowerCase().endsWith('base')?'base':'upper';
 const corner=key=>!elbow()?0:layer(key)==='base'?36:24;
 const width=(key='base')=>$(isReturn(key)?'importReturnWidth':'importWidth').valueAsNumber-corner(key);
 const keys=['base','upper','returnBase','returnUpper'];
 const clear=()=>{for(const key of keys)delete rows[key];pending=null};
 const labelFor=key=>(elbow()?(isReturn(key)?'Return wall':'Main wall')+' · ':'')+(layer(key)==='base'?'lower cabinets':'upper cabinets');
 const status=s=>{$('importStatus').textContent=s};
 const bw=(key='base')=>width(key)>=(elbow()?9:36)&&width(key)+corner(key)<=480;
 const ready=()=>bw()&&(elbow()?bw('returnBase')&&rows.base&&rows.returnBase:Object.keys(rows).length);
 const enabled=()=>{$('importBuild').disabled=!ready();};
 function draw(){
  if(!image.naturalWidth||!url)return;
  ctx.drawImage(image,0,0,canvas.width,canvas.height);
  for(const [key,o] of Object.entries(rows)){
   const [a,b]=o.points;
   ctx.strokeStyle=isReturn(key)?(layer(key)==='base'?'#75d4ff':'#f99ed5'):(layer(key)==='base'?'#28f0ba':'#ffda6b');ctx.fillStyle=ctx.strokeStyle;ctx.lineWidth=3;
   ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();
   for(const f of o.cuts){
    const x=a[0]+f*(b[0]-a[0]),y=a[1]+f*(b[1]-a[1]);
    ctx.beginPath();ctx.arc(x,y,5,0,2*Math.PI);ctx.fill();
   }
  }
  if(pending){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(...pending,5,0,2*Math.PI);ctx.fill()}
 }
 function luminance(p,i){return .21*p[i]+.72*p[i+1]+.07*p[i+2]}
 function seams(a,b,span){
  const W=canvas.width,H=canvas.height,p=ctx.getImageData(0,0,W,H).data, wa=b[0]-a[0], tall=Math.min(H*.10, Math.abs(wa)*.17), len=Math.abs(wa);
  const lum=(x,y)=>luminance(p,(Math.round(clamp(y,0,H-1))*W+Math.round(clamp(x,0,W-1)))*4);
  const scores=[];
  for(let i=5;i<len-5;i++){
   const f=i/len, x=a[0]+f*wa,y=a[1]+f*(b[1]-a[1]);let sum=0;
   for(let j=-4;j<=4;j++){const v=y+j*tall/4;sum+=Math.abs(lum(x+2,v)-lum(x-2,v));}
   scores.push({f,score:sum/9});
  }
  const sorted=scores.map(o=>o.score).sort((x,y)=>x-y);
  const gate=Math.max(9,(sorted[Math.floor(sorted.length*.75)]||0)*1.45);
  const min=Math.min(.30,Math.max(.048,12/span)), n=Math.max(1,Math.round(span/24)), cuts=[0,1];
  for(const o of scores.sort((x,y)=>y.score-x.score)){
   if(cuts.length>=n+1||o.score<gate)break;
   if(cuts.every(f=>Math.abs(o.f-f)>=min))cuts.push(o.f);
  }
  // Weak or absent seams are left as explicitly approximate, standard-width sections.
  while(cuts.length<n+1){
   cuts.sort((x,y)=>x-y);let k=0;for(let i=1;i<cuts.length-1;i++)if(cuts[i+1]-cuts[i]>cuts[k+1]-cuts[k])k=i;
   cuts.push((cuts[k]+cuts[k+1])/2);
  }
  return cuts.sort((x,y)=>x-y);
 }
 function createRow(key,points,cuts){rows[key]={points,cuts,types:cuts.slice(1).map(()=>layer(key)==='base'?'base':'wall')};}
 function render(){
  const target=$('importSections');target.replaceChildren();
  for(const [key,o] of Object.entries(rows)){
   const group=document.createElement('fieldset'), label=document.createElement('legend');label.textContent=labelFor(key);group.append(label);
   for(let i=0;i<o.types.length;i++){
    const line=document.createElement('div');line.className='importSection';const name=document.createElement('label');
    name.textContent=(i+1)+'. '+Math.round(width(key)*(o.cuts[i+1]-o.cuts[i])||0)+'″ approx. ';
    const select=document.createElement('select');
    for(const type of kinds[layer(key)]){const opt=document.createElement('option');opt.value=type;opt.textContent=type==='gap'?'Leave open / window':C[type][0];select.append(opt);}
    select.value=o.types[i];select.onchange=()=>{o.types[i]=select.value;enabled()};name.append(select);line.append(name);
    if(i<o.types.length-1){
     const merge=document.createElement('button');merge.type='button';merge.textContent='Merge next';merge.onclick=()=>{o.cuts.splice(i+1,1);o.types.splice(i+1,1);render()};line.append(merge);
    }
    const split=document.createElement('button');split.type='button';split.textContent='Split';split.disabled=(o.cuts[i+1]-o.cuts[i])*width(key)<18||o.types.length>=25;
    split.onclick=()=>{o.cuts.splice(i+1,0,(o.cuts[i]+o.cuts[i+1])/2);o.types.splice(i+1,0,o.types[i]);render()};line.append(split);group.append(line);
   }
   target.append(group);
  }
  draw();enabled();
 }
 function fitted(o,total){
  const cap=Math.floor(total);let states=new Map([[0,{cost:0,widths:[]}]]);
  for(let i=0;i<o.types.length;i++){
   const type=o.types[i], want=(o.cuts[i+1]-o.cuts[i])*total;
   const sizes=type==='gap'?Array.from({length:cap+1},(_,i)=>i):C[type][1], next=new Map();
   for(const [used,r] of states)for(const w of sizes){
    const n=used+w;if(n>cap)continue;
    const cost=r.cost+(w-want)**2;
    if(!next.has(n)||next.get(n).cost>cost)next.set(n,{cost,widths:[...r.widths,w]});
   }
   states=next;if(!states.size)return null;
  }
  return [...states].sort((a,b)=>(a[1].cost+2*(cap-a[0])**2)-(b[1].cost+2*(cap-b[0])**2))[0]?.[1].widths;
 }
 function layout(){
  const left=shape()==='left', state=newLayout('empty');
  state.w=width()+corner('base');state.d=elbow()?width('returnBase')+corner('base'):Math.max(60,S.d);
  state.wall=Math.max(96,S.wall);state.finish=$('importFinish').value;state.trim={counter:true,counterColor:'cream'};
  if(elbow()){
   state.items.push(pick('pipeCorner',36,left?0:state.w-36,0,left?0:1));
   if(rows.upper&&rows.returnUpper)state.items.push(pick('diagonalWall',24,left?0:state.w-24,0,left?0:1,30));
  }
  for(const [key,o] of Object.entries(rows)){
   const widths=fitted(o,width(key));if(!widths)return 'The marked sections won’t fit. Merge a section, choose a smaller cabinet type, or check the run width.';
   let at=0;
   o.types.forEach((type,i)=>{
    const w=widths[i];if(type!=='gap'){
     const hs=heights(type,w),want=type==='fridgeWall'?15:type==='wallFiller'?30:undefined;
     const h=want===undefined?hs[0]:hs.reduce((a,b)=>Math.abs(a-want)<=Math.abs(b-want)?a:b);
     const oh=(type==='wall'||type==='glassWall')?(hs.includes(30)?30:h):h;
     const offset=corner(key)+at;
     const p=pick(type,w,elbow()&&!left?state.w-offset-w:offset,0,0,oh);
     if(isReturn(key)){
      p.rot=left?3:1;p.x=left?0:state.w-runDepth(p);p.z=offset;
     }
     if(type==='fridgeWall')p.y=Math.max(72,84-oh);
     if(type==='wall'||type==='glassWall'||type==='wallFiller')p.y=Math.max(54,84-oh);
     state.items.push(p);
    } at+=w;
   });
  }
  if(!state.items.length)return 'Mark at least one cabinet or appliance.';
  if(state.items.some((p,i)=>state.items.slice(0,i).some(q=>intersects(p,q))))return 'An upper overlaps a tall cabinet or appliance. Mark the overlapping upper section as “Leave open / window,” or adjust the row.';
  return state;
 }
 function imageReady(){return !!url&&!canvas.hidden}
 $('openPhotoImport').onclick=()=>dialog.showModal();
 for(const id of ['importWidth','importReturnWidth'])$(id).oninput=()=>render();
 $('importShape').onchange=()=>{
  document.querySelectorAll('.photoEllOnly').forEach(x=>x.hidden=!elbow());
  $('importMainWidthLabel').textContent=elbow()?'Main wall, including corner (inches)':'Full run width (inches)';
  $('importHow').textContent=elbow()?'Measure both walls through the corner. When marking a row, tap beside the corner cabinet first, then the far end. The designer adds the shared corner cabinet.':'Mark the same left and right limits for both rows. Use “Leave open / window” for gaps.';
  clear();row='base';render();status('Choose the wall dimensions, then try photo detection or mark the rows yourself.');
 };
 for(const key of keys)$('importMark'+key).onclick=()=>{
  if(!bw(key)||!imageReady()){status('Choose a photo and enter the measured wall length first.');return}
  row=key;pending=null;draw();status(elbow()?'Tap beside the shared corner cabinet on the '+labelFor(key).toLowerCase()+'.':'Tap the left end of the '+labelFor(key)+', about midway up the cabinet faces.');
 };
 $('importClear').onclick=()=>{clear();render();status('Marks cleared. Pick a row to mark again.')};
 file.onchange=()=>{
  if(!file.files.length)return;
  const f=file.files[0], ticket=++serial;
  if(!/^image\/(jpeg|png|webp)$/i.test(f.type)||f.size>20*1024*1024){status('Choose a JPEG, PNG, or WebP photo up to 20 MB.');file.value='';return}
  if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);clear();canvas.hidden=true;render();
  image.onload=()=>{
   if(ticket!==serial)return;
   const scale=Math.min(1,1000/Math.max(image.naturalWidth,image.naturalHeight));
   canvas.width=Math.round(image.naturalWidth*scale);canvas.height=Math.round(image.naturalHeight*scale);canvas.hidden=false;draw();
   row='base';status('Enter the measured length, then try photo detection or mark a cabinet row.');
  };
  image.onerror=()=>{if(ticket===serial)status('This photo could not be read. Try another JPEG, PNG, or WebP.')};
  image.src=url;
 };
 canvas.onclick=e=>{
  if(!imageReady()||!bw(row)){status('Enter the measured width of the full run first.');return;}
  const rect=canvas.getBoundingClientRect(),point=[(e.clientX-rect.left)/rect.width*canvas.width,(e.clientY-rect.top)/rect.height*canvas.height];
  if(!pending){pending=point;draw();status(elbow()?'Now tap the far end of that same row.':'Now tap the right end at the same level on the cabinet faces.');return}
  const points=[pending,point];if(!elbow())points.sort((a,b)=>a[0]-b[0]);pending=null;
  if(Math.abs(points[1][0]-points[0][0])<canvas.width*.065){draw();status('Those points are too close. Mark both ends again.');return;}
  ctx.drawImage(image,0,0,canvas.width,canvas.height);
  createRow(row,points,seams(...points,width(row)));render();status('Review the suggested sections below. Change the cabinet types or split and merge sections before building.');
 };
 // Look for long, supported horizontal/sloped edges around countertop height.
 function suggestEdges(){
  const W=canvas.width,H=canvas.height,p=ctx.getImageData(0,0,W,H).data;
  const lum=(x,y)=>luminance(p,(Math.round(clamp(y,0,H-1))*W+Math.round(clamp(x,0,W-1)))*4);
  function score(x,y,ex,ey){
   let sum=0,good=0;const n=24, step=Math.max(2,H*.009);
   for(let i=1;i<=n;i++){
    const t=i/(n+1), px=(x+(ex-x)*t)*W,py=(y+(ey-y)*t)*H;
    let v=0;for(const k of [-1,0,1])v=Math.max(v,Math.abs(lum(px,py+(k-1)*step)-lum(px,py+(k+1)*step)));
    sum+=Math.min(72,v);if(v>=16)good++;
   }
   return good>=n*.54?sum/n:-1;
  }
  const sides=(x,y,ex)=>{let best={v:-1};for(let ey=.33;ey<=.8;ey+=.025){const v=score(x,y,ex,ey);if(v>best.v)best={v,ey};}return best};
  let bent=null,line=null;
  for(let cy=.34;cy<=.73;cy+=.025){
   for(let x=.32;x<=.70;x+=.055){
    const l=sides(x,cy,.09),r=sides(x,cy,.91);
    if(l.v<22||r.v<22)continue;
    const ls=(cy-l.ey)/(x-.09),rs=(r.ey-cy)/(.91-x);
    if(ls*rs>=0||Math.abs(ls-rs)<.33)continue;
    const v=(l.v+r.v)/2;if(!bent||v>bent.v)bent={v,left:[[x,cy],[.09,l.ey]],right:[[x,cy],[.91,r.ey]]};
   }
   for(let ey=.32;ey<=.78;ey+=.025){
    if(Math.abs(ey-cy)>.23)continue;
    const v=score(.09,cy,.91,ey);if(v>=22&&(!line||v>line.v))line={v,points:[[.09,cy],[.91,ey]]};
   }
  }
  return {bent,line};
 }
 $('importAuto').onclick=()=>{
  if(!imageReady()||!bw()||(elbow()&&!bw('returnBase'))){status('Choose a photo and enter the measured wall lengths first.');return;}
  if(rows.base||rows.returnBase){status('Clear the existing marks first, or keep editing the current suggestion.');return;}
  ctx.drawImage(image,0,0,canvas.width,canvas.height);
  const {bent,line}=suggestEdges();
  if(!elbow()&&bent&&(!line||bent.v>line.v*1.18)){status('This photo may show a corner. Choose an L-shaped layout and try again, or mark the rows yourself.');return;}
  if((elbow()&&!bent)||(!elbow()&&!line)){status('No clear cabinet edge found. Mark the ends by hand for this photo.');return;}
  function add(key,ends){
   const offset=elbow()?clamp(corner(key)/(width(key)+corner(key)),.10,.42):0;
   const [a,b]=ends;
   const points=[[a[0]+(b[0]-a[0])*offset,a[1]+(b[1]-a[1])*offset],b].map(([x,y])=>[x*canvas.width,clamp(y+.085,0,1)*canvas.height]);
   createRow(key,points,seams(...points,width(key)));
  }
  if(elbow()){
   const left=shape()==='left';add('base',left?bent.right:bent.left);add('returnBase',left?bent.left:bent.right);
  }else add('base',line.points);
  pending=null;render();status('Suggested lower cabinet rows. Check the lines against your photo, re-mark any row that’s off, and mark upper cabinets separately.');
 };
 $('importBuild').onclick=()=>{
  if(!ready())return;
  const next=layout();if(typeof next==='string'){status(next);return}
  remember();S=next;selected=null;groupIds.clear();endDoorFocus=null;setBoxMode(false);
  dialog.close();syncRoom();setView('iso');fitCamera();update();
  tell('Photo-based draft added. Double-check dimensions and clearances before quoting or ordering. Undo restores the previous layout.');$('openPhotoImport').focus();
 };
})();
