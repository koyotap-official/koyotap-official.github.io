'use strict';
// Node 22+ and jsdom. All resources, timers, geo replies and ads are simulated.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');
const read = name => fs.readFileSync(path.join(__dirname, '..',name),'utf8');
const code = read('assets/game-placements.js');
const tick = () => new Promise(resolve=>setImmediate(resolve));
const routes = {
  'inbox-judge':['<div id="end" class="result"><button id="retry"></button></div>','#retry'],
  yukidaruma:['<div id="result" class="on"><button id="again"></button></div>','#again'],
  'case-deco':['<div id="result"><button data-action="newDesign"></button></div>','button'],
  'honest-talk':['<div class="result"><button id="again"></button></div>','#again'],
  'yakisoba-drain':['<div class="result"><button class="retry"></button></div>','.retry'],
  'tall-tales':['<div id="result-controls"><button id="replay"></button></div>','#replay'],
  'idiom-lab':['<div id="result"></div><button id="retry"></button>','#retry'],
  'craft-studio':['<button id="finish-new"></button>','#finish-new'],
  'cake-lettering':['<button id="cake-replay"></button>','#cake-replay'],
  'little-fish-trios':['<button id="result-undo"></button><button id="result-primary"></button>','#result-primary'],
  'color-sculptures':['<div class="modal-layer"><div class="result-stars loss"></div><button data-action="confirm-restart"></button></div>','button'],
  'glowline-pipes':['<div class="result-card"><button data-action="next">REPLAY</button></div>','button']
};
const again=['last-crisp','sleepy-cat','screen-workshop','cotton-candy','gift-wrap','wild-dumpling','quirky-stamp'];
for (const name of again) routes[name]=['<div class="result"><button class="again"></button></div>','.again'];
const fallback=['<div class="result"><button id="retry"></button></div>','#retry'];
function setup({route='/browser_play/tako-turn/',tz='Asia/Tokyo',country='JP',query='',age='',dnt=false,gpc=false,off='',provider='ok',width=390,stage=false}={}) {
  const game=route.split('/')[2].split('.')[0];
  const wrapped=game==='bento-box'||route.startsWith('/play/');
  const [markup,button]=routes[game]||fallback;
  const html=wrapped?'<div data-game-frame-wrap hidden><div class="play-frame-toolbar"></div><div data-game-frame-shell><iframe data-game-frame src="./game/"></iframe></div></div>':
    (game==='yukidaruma'?'<canvas id="cv"></canvas>':'')+'<main id="game" data-phase="result">'+markup+'</main>';
  const {window:w}=new JSDOM(html,{runScripts:'outside-only',pretendToBeVisual:true,url:(stage?'https://test.invalid':'https://koyotap.com')+route+query});
  const d=w.document,frame=d.querySelector('iframe'),doc=frame?frame.contentDocument:d;
  const calls=[],timeouts=new Map(); let timer=0,restarts=0;
  if(frame){doc.open();doc.write('<html><body>'+markup+'</body></html>');doc.close();Object.defineProperty(doc.defaultView.navigator,'userActivation',{value:{isActive:true}})}
  Object.defineProperty(w.HTMLElement.prototype,'inert',{writable:true,value:false});
  Object.defineProperty(w.HTMLElement.prototype,'clientWidth',{get:()=>width});
  Object.defineProperty(w.HTMLElement.prototype,'clientHeight',{get:()=>680});
  doc.defaultView.HTMLElement.prototype.getClientRects=function(){return [{}]};
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
  w.HTMLDialogElement.prototype.close=function(){this.open=false};
  w.Intl.DateTimeFormat=()=>({resolvedOptions:()=>({timeZone:tz})});
  Object.assign(w.navigator,{globalPrivacyControl:gpc,doNotTrack:dnt?'1':'0'});
  if(off) w.localStorage.setItem(off,'1');
  if(age) w.localStorage.setItem('koyotap-browser-game-analytics-v1',JSON.stringify({value:age,until:Date.now()+100000}));
  w.setTimeout=(fn,delay)=>{timeouts.set(++timer,{fn,delay});return timer};
  w.clearTimeout=id=>timeouts.delete(id);
  w.fetch=async (url,options)=>{
    calls.push('geo');assert.equal(url,'https://api.country.is/');assert.equal(options.credentials,'omit');assert.equal(options.referrerPolicy,'no-referrer');
    if(country==='ERROR') throw Error('no connection');
    return {ok:true,json:async()=>({country})};
  };
  const record = new w.MutationObserver(records=>{
    for(const r of records)for(const node of r.addedNodes)if(node.tagName==='SCRIPT'){
      calls.push('script');
      if(provider==='error'){node.onerror();continue}
      w.pgAds={
        init:async args=>{calls.push('init:'+args.gameId)},
        requestPageAd:async opts=>{calls.push(opts.type);return Object.assign(new w.EventTarget(),{state:provider==='empty'?'empty':'rendered'})},
        requestOutOfPageAd:async type=>{
          calls.push(type);const ad=Object.assign(new w.EventTarget(),{state:provider==='wait'?'loading':provider==='empty'?'empty':'ready'});
          ad.show=()=>{calls.push('show');ad.state='closed'; ad.dispatchEvent(new w.Event('closed'));ad.dispatchEvent(new w.Event('closed'))};return ad;
        }
      };
      for(const f of w.pgAdsCallbacks.splice(0))f();
    }
  });record.observe(d.head,{childList:true});
  const listeners={};
  const capture=frame||game==='yukidaruma'?doc:d.querySelector('main');
  const listen=capture.addEventListener.bind(capture);
  capture.addEventListener=(name,fn,opt)=>{if(name==='click')listeners.click=fn;listen(name,fn,opt)};
  const target=doc.querySelector(button);
  target.onclick=()=>restarts++;
  w.console.debug=()=>{};
  w.eval(code);
  const result=async()=>{
    const wrap=d.querySelector('[data-game-frame-wrap]');
    if (wrap) {wrap.hidden=false;frame.dispatchEvent(new w.Event('load'))}
    await tick();await tick();
  };
  const retry=async()=>{
    if(['block-crush','cube-merge-shot'].includes(game)){doc.defaultView.KoyoTapReplay(()=>restarts++)}
    else{let intercepted=false;listeners.click({isTrusted:true,target,preventDefault(){intercepted=true},stopImmediatePropagation(){}});if(!intercepted)target.click()}
    for(let x=0;x<4;x++){
      await tick();
      const next=[...timeouts].filter(([,t])=>t.delay<=4500).sort((a,b)=>a[1].delay-b[1].delay)[0];
      if(next){timeouts.delete(next[0]);next[1].fn()}
    }
    await tick();
  };
  return {w,d,doc,calls,result,retry,starts:()=>restarts,dialog:()=>d.querySelector('#kt-pg-options'),close:()=>w.close()};
}
test('Japan banner and one retry ad for every released game with cooldown',async()=>{
  const list=[];
  for(const p of ['browser_play','play']) for(const slug of fs.readdirSync(path.join(__dirname,'..',p))){
    const one=p==='browser_play'&&slug.endsWith('.html')&&slug!=='index.html';
    if(!one&&!fs.existsSync(path.join(__dirname,'..',p,slug,'index.html')))continue;
    list.push('/'+p+'/'+slug+(one?'':'/'));
  }
  assert.ok(list.length>=50);
  for(const route of list){
    const a=setup({route,query:'?lang=ko'});
    try{
      await a.result();
      assert.equal(a.dialog().open,false,route);
      assert.deepEqual(a.calls,['geo','script','init:'+route.split('/')[2].split('.')[0],'banner_1'],route);
      assert.ok(a.d.querySelector('#kt-pg-footer'),route);
      await a.retry();await a.retry();
      assert.deepEqual(a.calls.slice(4),['interstitial','show'],route);
      assert.equal(a.starts(),2,route);
    } finally {a.close()}
  }
  console.log('Verified placement fixtures for '+list.length+' games.');
});
test('Korea, failed lookup and non-Japan never initialize before a real opt-in',async()=>{
  for(const options of [{tz:'Asia/Seoul',query:'?lang=ja',age:'allow'},{country:'KR'},{country:'ERROR'},{country:'DE'},{tz:'Europe/London'}]){
    const a=setup(options);await a.result();assert.ok(a.dialog().open);
    const [yes,no]=a.dialog().querySelectorAll('button');
    yes.click();assert.equal(a.calls.includes('script'),false);
    yes.onclick({isTrusted:true});await tick();await a.retry();
    assert.ok(a.calls.includes('banner_1'));assert.ok(a.calls.includes('show'));
    a.d.querySelector('#kt-pg-settings').click();no.click();assert.equal(a.d.querySelector('#kt-pg-footer'),null);
    assert.equal(a.w.localStorage.getItem('kt-browser-ads-off-v1'),'1');
    a.w.sessionStorage.clear();await a.retry();assert.equal(a.calls.filter(x=>x==='show').length,1);a.close();
  }
});
test('no advertising for minors, opt-outs, DNT, QA, Google tests or previews',async()=>{
  for(const options of [{gpc:true},{age:'minor'},{dnt:true},{off:'kt-tako-ads-off-v1'},{off:'kt-browser-ads-off-v1'},{query:'?qa=1'},{query:'?h5ads=test'},{query:'?utm_content=x_qa'},{route:'/browser_play/tako-turn/video.html'},{stage:true}]){
    const a=setup(options);await a.result();assert.deepEqual(a.calls,[]);assert.ok(!a.dialog()?.open);a.close();
  }
});
test('no fill, unavailable SDK and timeouts all resume the game',async()=>{
  for(const provider of ['empty','error','wait']){
    const a=setup({provider});await a.result();await a.retry();
    assert.equal(a.starts(),1);assert.equal(a.d.querySelector('main').inert,false);assert.ok(!a.calls.includes('show'));
    if(provider!=='wait')assert.equal(a.d.querySelector('#kt-pg-footer'),null);
    a.close();
  }
});
