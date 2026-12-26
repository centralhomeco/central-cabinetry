// Tests the production quote-cart submission handler and Google tag wrapper with a fake DOM,
// fake API, and fake browser storage. No real email, conversion, order or ad request is sent.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

const quoteCode = readFileSync(new URL('../shop/quote-list.js', import.meta.url),'utf8');
const adsCode = readFileSync(new URL('../js/ads-tracking.js', import.meta.url),'utf8');
const target = 'AW-17836315268/daV6CMXJ-8gdEISlgrlC';
const id1 = '86459eab-9369-49c7-8a72-dc8eaf3cb8d0';
const id2 = 'e916c7d9-7038-497c-9bb7-1cc48523e2c1';
const good = id => ({ ok:true, json:async()=>({ok:true,id}) });
const node = () => ({
  children:[], handlers:{}, hidden:false, open:false, style:{}, textContent:'',
  append(...nodes){this.children.push(...nodes);}, replaceChildren(){this.children=[];},
  setAttribute(){}, querySelector(){return null;}, focus(){}, reportValidity(){return true;},
  addEventListener(type, fn){this.handlers[type]=fn;},
  close(){this.open=false;}, showModal(){this.open=true;}
});
function fixture({hostname='www.centralhomeco.com', response=good(id1), breakTag=false, storage=new Map(), search='', pendingLayout=null}={}) {
  const fields={name:'INTERNAL QA',email:'qa@example.invalid',zip:'29577',method:'Not sure yet',notes:'Synthetic test, no request',website:''};
  const ids=new Map();
  const form=node(), submit=node(), dialog=node(), items=node(), status=node();
  Object.entries({'quote-list':dialog,'quote-items':items,'quote-status':status,'quote-form':form}).forEach(([k,v])=>ids.set(k,v));
  const get=id=>{if(!ids.has(id))ids.set(id,node());return ids.get(id);};
  let posts=0,resets=0,reply=response;
  form.querySelector=()=>submit;
  form.reset=()=>{resets++;};
  const session=new Map();
  if(pendingLayout)session.set('central-shop-pending-layout-v1',JSON.stringify(pendingLayout));
  const store=map=>({getItem:key=>map.get(key)||null,setItem:(key,value)=>map.set(key,value),removeItem:key=>map.delete(key)});
  const window={};
  const document={getElementById:get,querySelectorAll:()=>[],createElement:node,addEventListener(){}};
  const ctx=vm.createContext({
    window,document,URLSearchParams,location:{hostname,search},localStorage:store(storage),sessionStorage:store(session),
    addEventListener(){},FormData:class{get(key){return fields[key]||null;}},
    fetch:async(path,options)=>{
      posts++;
      assert.equal(path,'/api/contact');
      assert.equal(options.method,'POST');
      const payload=JSON.parse(options.body);
      assert.equal(payload.topic,'Shop Quote Request');
      assert.match(payload.message,/Shop quote request/);
      return typeof reply==='function' ? reply() : reply;
    }
  });
  vm.runInContext(adsCode,ctx);
  if(breakTag)window.gtag=()=>{throw Error('Tracking blocked');};
  vm.runInContext(quoteCode,ctx);
  return {
    events:()=>JSON.parse(JSON.stringify(window.dataLayer)).filter(a=>a[0]==='event'&&a[1]==='conversion').map(a=>a[2]),
    add:(item={id:'outdoor-kamado-22',name:'22″ Kamado Egg Grill',detail:'Quantity: 1'})=>window.centralQuoteList.save(item),
    submit:()=>form.handlers.submit({preventDefault(){}}),
    posts:()=>posts,resets:()=>resets, count:()=>items.children.length,
    status:()=>status.textContent, setReply:r=>{reply=r;}, valid:v=>{form.reportValidity=()=>v;},
    submitDisabled:()=>submit.disabled, fields
  };
}
let pass=0;
async function run(name,fn){await fn();pass++;console.log('PASS '+name);}
function one(f,id=id1){assert.deepEqual(f.events(),[{send_to:target,transaction_id:id}]);}
function success(f){assert.match(f.status(),/Your quote request was sent/);assert.equal(f.count(),0);assert.equal(f.submitDisabled(),false);}
function failure(f){assert.match(f.status(),/couldn’t confirm your request was sent/);assert.equal(f.count(),1);assert.equal(f.submitDisabled(),false);}
await run('confirmed outdoor product quote emits exactly one conversion after server receipt',async()=>{
  const f=fixture();f.add();assert.deepEqual(f.events(),[]);assert.equal(f.posts(),0);await f.submit();one(f);success(f);assert.equal(f.posts(),1);
});
await run('empty or invalid cart never submits or counts',async()=>{
  const f=fixture();await f.submit();f.add();f.valid(false);await f.submit();assert.equal(f.posts(),0);assert.deepEqual(f.events(),[]);
});
await run('duplicate submit while pending, empty cart after success, and reload never add an event',async()=>{
  let finish;const storage=new Map();const f=fixture({storage,response:()=>new Promise(r=>{finish=r;})});
  f.add();const first=f.submit();assert.equal(f.submitDisabled(),true);assert.deepEqual(f.events(),[]);await f.submit();assert.equal(f.posts(),1);
  finish(good(id1));await first;await f.submit();one(f);success(f);assert.equal(f.posts(),1);
  const reloaded=fixture({storage});await reloaded.submit();assert.equal(reloaded.posts(),0);assert.deepEqual(reloaded.events(),[]);
});
await run('duplicate receipt suppressed; distinct receipt counted separately',async()=>{
  const f=fixture();f.add();await f.submit();f.add();await f.submit();one(f);success(f);
  f.setReply(good(id2));f.add();await f.submit();assert.deepEqual(f.events(),[{send_to:target,transaction_id:id1},{send_to:target,transaction_id:id2}]);success(f);
});
for(const [name,response] of [
  ['server failure',{ok:false,json:async()=>({error:'not sent'})}],
  ['missing receipt / honeypot',{ok:true,json:async()=>({ok:true})}],
  ['malformed response',{ok:true,json:async()=>{throw Error('invalid JSON');}}],
  ['negative result',{ok:true,json:async()=>({ok:false,id:id1})}],
  ['network failure',()=>Promise.reject(Error('network failure'))]
]) await run(name+' does not count and preserves cart',async()=>{
  const f=fixture({response});f.add();await f.submit();assert.deepEqual(f.events(),[]);failure(f);assert.equal(f.posts(),1);
});
await run('retry after a failed request counts exactly once on success',async()=>{
  const f=fixture({response:{ok:false,json:async()=>({error:'not sent'})}});f.add();await f.submit();failure(f);assert.deepEqual(f.events(),[]);f.setReply(good(id1));await f.submit();success(f);one(f);assert.equal(f.posts(),2);
});
await run('invalid receipt does not send customer data to Google',async()=>{
  const f=fixture({response:good('qa@example.invalid')});f.add();await f.submit();success(f);assert.deepEqual(f.events(),[]);
});
await run('local preview response preserves cart and emits no conversion',async()=>{
  const f=fixture({hostname:'localhost',response:{ok:true,json:async()=>({preview:true,ok:true,id:id1})}});f.add();await f.submit();assert.match(f.status(),/Preview only/);assert.equal(f.count(),1);assert.deepEqual(f.events(),[]);
});
await run('preview response cannot count even on production origin',async()=>{
  const f=fixture({response:{ok:true,json:async()=>({preview:true,ok:true,id:id1})}});f.add();await f.submit();assert.deepEqual(f.events(),[]);
});
await run('nonproduction host never emits a conversion even with a receipt',async()=>{
  const f=fixture({hostname:'preview.example.invalid'});f.add();await f.submit();success(f);assert.deepEqual(f.events(),[]);
});
await run('tag failure does not disrupt delivered quote or permit resubmission',async()=>{
  const f=fixture({breakTag:true});f.add();await f.submit();success(f);await f.submit();assert.equal(f.posts(),1);assert.deepEqual(f.events(),[]);
});
for(const kind of ['indoor','outdoor'])await run(kind+' designer handoff uses the same confirmed submission flow',async()=>{
  const f=fixture({hostname:'centralhomeco.com',search:'?layout-quote=1',pendingLayout:{kind,detail:'Mock 3D kitchen layout'}});
  assert.equal(f.count(),1);assert.deepEqual(f.events(),[]);await f.submit();one(f);success(f);
});
await run('flooring and patio product entries are supported as one quote',async()=>{
  const f=fixture();f.add({id:'flooring-test',name:'Flooring sample',detail:'1 carton'});f.add({id:'patio-test',name:'Outdoor chair',detail:'Quantity: 1'});await f.submit();one(f);success(f);
});
console.log(pass+' tests passed. All API and Ads calls were mocked.');
