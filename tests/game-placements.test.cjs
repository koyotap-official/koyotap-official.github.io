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
function setup({route='/browser_play/tako-turn/',tz='Asia/Tokyo',country='JP',query='',age='',dnt=false,gpc=false,off='',provider='ok',width=390,stage=false,analytics=false,metrics=false}={}) {
  const game=route.split('/')[2].split('.')[0];
  const wrapped=game==='bento-box'||route.startsWith('/play/');
  const [markup,button]=routes[game]||fallback;
  const html=wrapped?'<div data-game-frame-wrap hidden><div class="play-frame-toolbar"></div><div data-game-frame-shell><iframe data-game-frame src="./game/"></iframe></div></div>':
    (game==='yukidaruma'?'<canvas id="cv"></canvas>':'')+'<main id="game" data-phase="result">'+markup+'</main>';
  const {window:w}=new JSDOM(html,{runScripts:'outside-only',pretendToBeVisual:true,url:(stage?'https://test.invalid':'https://koyotap.com')+route+query});
  const d=w.document,frame=d.querySelector('iframe'),doc=frame?frame.contentDocument:d;
  const calls=[],timeouts=new Map(); let timer=0,restarts=0,banner;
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
  if(metrics) w.localStorage.setItem('kt-ad-metrics-v1',JSON.stringify({value:'allow',until:Date.now()+100000}));
  if(analytics) {
    const source=read(route.slice(1)+(route.endsWith('/')?'index.html':''));
    if (source.includes('assets/analytics.js')) w.eval(read('assets/analytics.js'));
    if (source.includes('browser-game-measurement.js') || game==='yukidaruma') {
      const tag=d.createElement('script');
      tag.dataset.game=game;
      if(source.includes('data-input="explicit"'))tag.dataset.input='explicit';
      Object.defineProperty(d,'currentScript',{configurable:true,value:tag});
      if (tag.dataset.input||game==='yukidaruma') w.eval(read('assets/browser-game-channels.js'));
      w.eval(game==='yukidaruma'?source.split('<script data-game="yukidaruma">')[1].split('</script>')[0]:
        read('assets/browser-game-measurement.js'));
      Object.defineProperty(d,'currentScript',{configurable:true,value:null});
    }
  }
  w.setTimeout=(fn,delay)=>{timeouts.set(++timer,{fn,delay});return timer};
  w.clearTimeout=id=>timeouts.delete(id);
  w.fetch=async (url,options)=>{
    calls.push('geo');assert.equal(url,'https://api.country.is/');assert.equal(options.credentials,'omit');assert.equal(options.referrerPolicy,'no-referrer');
    if(country==='ERROR') throw Error('no connection');
    return {ok:true,json:async()=>({country})};
  };
  const record = new w.MutationObserver(records=>{
    for(const r of records)for(const node of r.addedNodes)if(node.tagName==='SCRIPT'){
      if (!node.src.startsWith('https://playgama.com/ads/'))continue;
      calls.push('script');
      if(provider==='error'){node.onerror();continue}
      w.pgAds={
        init:async args=>{calls.push('init:'+args.gameId)},
        requestPageAd:async opts=>{
          calls.push(opts.type);
          if(provider==='throw') throw Error('Private diagnostic text');
          banner=Object.assign(new w.EventTarget(),{state:['empty','viewable','showing','closed'].includes(provider)?provider:'rendered'});
          return banner;
        },
        requestOutOfPageAd:async type=>{
          calls.push(type);const ad=Object.assign(new w.EventTarget(),{state:provider==='wait'?'loading':provider==='empty'?'empty':'ready'});
          ad.show=()=>{
            calls.push('show');
            if(provider==='throw')throw Error('Private diagnostic text');
            if(provider==='showing'){
              ad.state='showing';
              w.setTimeout(()=>{ad.dispatchEvent(new w.Event('viewable'));ad.state='closed';ad.dispatchEvent(new w.Event('closed'))},100);
              return;
            }
            if(provider!=='closed')for(let i=0;i<2;i++)ad.dispatchEvent(new w.Event('viewable'));
            ad.state='closed'; ad.dispatchEvent(new w.Event('closed'));ad.dispatchEvent(new w.Event('closed'));
          };return ad;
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
    if (!d.querySelector('#kt-pg-settings')) { target.click(); return; }
    if(['block-crush','cube-merge-shot'].includes(game)){doc.defaultView.KoyoTapReplay(()=>restarts++)}
    else{let intercepted=false;listeners.click({isTrusted:true,target,preventDefault(){intercepted=true},stopImmediatePropagation(){}});if(!intercepted)target.click()}
    for(let x=0;x<4;x++){
      await tick();
      const next=[...timeouts].filter(([,t])=>t.delay<=4500).sort((a,b)=>a[1].delay-b[1].delay)[0];
      if(next){timeouts.delete(next[0]);next[1].fn()}
    }
    await tick();
  };
  const events=()=>[...w.dataLayer||[],...w.ktAdLayer||[]].filter(e=>e[0]==='event'&&e[1].startsWith('kt_ad_')).map(e=>[e[1],e[2]]);
  const advance=delay=>{
    for(const [key,t] of [...timeouts])if(t.delay===delay){timeouts.delete(key);t.fn()}
  };
  return {w,d,doc,calls,result,retry,events,advance,fire:name=>banner.dispatchEvent(new w.Event(name)),
    starts:()=>restarts,dialog:()=>d.querySelector('#kt-pg-options'),close:()=>w.close()};
}
function releases(){
  const list=[];
  for(const p of ['browser_play','play']) for(const slug of fs.readdirSync(path.join(__dirname,'..',p))){
    const one=p==='browser_play'&&slug.endsWith('.html')&&slug!=='index.html';
    if(!one&&!fs.existsSync(path.join(__dirname,'..',p,slug,'index.html')))continue;
    list.push('/'+p+'/'+slug+(one?'':'/'));
  }
  assert.ok(list.length>=50);
  return list;
}
test('Japan banner and one retry ad for every released game with cooldown',async()=>{
  const list=releases();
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
const names = a=>a.events().map(e=>e[0]);
const request='kt_ad_request',shown='kt_ad_banner_viewable',full='kt_ad_interstitial_viewable';
const grant='koyotap-browser-game-analytics-v1',adGrant='kt-ad-metrics-v1';
test('all releases use only the relevant grant and send each viewable once with real analytics code',async()=>{
  let shared=0,independent=0;
  for(const route of releases()){
    const game=route.split('/')[2].split('.')[0];
    const source=read(route.slice(1)+(route.endsWith('/')?'index.html':''));
    const hasAnalytics=source.includes('browser-game-measurement.js')||game==='yukidaruma';
    const a=setup({route,analytics:true,age:hasAnalytics?'allow':'',metrics:!hasAnalytics,
      query:'?lang=ja&email=private@example.org&ref=private#secret'});
    try {
      await a.result();
      a.fire('rendered');
      assert.deepEqual(names(a),[request],route);
      a.fire('viewable');a.fire('viewable');a.fire('rendered');
      await a.retry();await a.retry();
      assert.deepEqual(names(a),[request,shown,request,full],route);
      assert.equal(a.starts(),2);
      assert.equal(a.d.querySelectorAll('script[src*="googletagmanager.com"]').length,1);
      for(const [,fields] of a.events()){
        assert.equal(fields.game_id,game);assert.equal(fields.send_to,'G-KT8SK6QRFJ');
        assert.equal(fields.ad_provider,'playgama');
        assert(['banner','interstitial'].includes(fields.ad_format));
      }
      const rows=Array.from(a.w.ktAdLayer||a.w.dataLayer,e=>Array.from(e));
      assert.doesNotMatch(JSON.stringify(rows),/private|secret/);
      assert.equal(rows.filter(e=>e[0]==='config').length,1);
      assert.equal(rows[1][2].analytics_storage,'granted');
      for(const key of ['ad_storage','ad_user_data','ad_personalization'])assert.equal(rows[1][2][key],'denied');
      if(hasAnalytics){
        shared++;
        assert.equal(a.w.ktAdLayer,undefined);
        assert.equal(rows.filter(e=>e[1]==='page_view').length,1);
      } else {
        independent++;
        assert.equal(rows[3][2].send_page_view,false);
        assert.equal(rows[3][2].page_referrer,'');
        assert.equal(rows.filter(e=>e[1]==='page_view').length,0);
        assert.equal(a.w.dataLayer?.length||0,0);
        if(a.w.koyotapAnalytics)assert.equal(a.w.koyotapAnalytics.enabled,false);
      }
    } finally {a.close()}
  }
  assert.ok(shared&&independent);
  console.log('GA4 browser games with existing consent UI: '+shared+', separate opt-in: '+independent);
});
test('no analytics grant, wrong scope, QA and opt-outs cannot send placement events',async()=>{
  for (const opt of [{age:'skip'},{age:'minor'},{age:'revoked'},{metrics:true},
    {age:'allow',dnt:true},{age:'allow',gpc:true},{age:'allow',query:'?debug=1'},
    {age:'allow',query:'?qa=1'},{age:'allow',off:'kt-browser-ads-off-v1'},
    {age:'allow',stage:true},{age:'allow',route:'/play/block-crush/'},
    {age:'allow',route:'/browser_play/gift-wrap/'},{metrics:true,age:'minor',route:'/browser_play/case-deco/'},
    {metrics:true,age:'revoked',route:'/play/tall-tales/'}]){
    const a=setup({analytics:true,...opt});
    try {
      await a.result();await a.retry();
      assert.deepEqual(names(a),[],JSON.stringify(opt));
      assert.equal(a.w.ktAdLayer,undefined);
    } finally {a.close()}
  }
});
test('explicit ad diagnostics opt-in only counts subsequent attempts and can be withdrawn',async()=>{
  const a=setup({analytics:true,route:'/play/tall-tales/'});
  await a.result();
  const ctrl=a.d.querySelector('[aria-describedby="kt-metrics-info"]');
  a.d.querySelector('#kt-pg-settings').click();ctrl.click();
  assert.equal(a.w.localStorage.getItem(adGrant),null);
  ctrl.onclick({isTrusted:true});
  assert.equal(a.w.localStorage.getItem(grant),null);
  assert.equal(a.w.ktAdLayer,undefined);
  a.dialog().close();a.fire('viewable');await a.retry();
  assert.deepEqual(names(a),[request,full]);
  a.d.querySelector('#kt-pg-settings').click();ctrl.onclick({isTrusted:true});a.dialog().close();
  assert.equal(a.w.localStorage.getItem(adGrant),null);
  assert.equal(a.w['ga-disable-G-KT8SK6QRFJ'],true);
  a.w.sessionStorage.clear();await a.retry();
  assert.equal(a.starts(),2);assert.deepEqual(names(a),[request,full]);a.close();
});
test('revocation, expiry and storage failure between request and visibility suppress the view',async()=>{
  for(const action of ['revoke','expire','broken','disable','cross-tab']) {
    const a=setup({analytics:true,age:'allow',route:action==='cross-tab'?'/browser_play/gift-wrap/':'/browser_play/tako-turn/',metrics:action==='cross-tab'});
    await a.result();assert.deepEqual(names(a),[request]);
    if(action==='revoke') {a.d.querySelector('.kt-ga-toggle').click();a.d.querySelector('.kt-ga-actions button').click();}
    if(action==='expire') a.w.localStorage.setItem(grant,JSON.stringify({value:'allow',until:1}));
    if(action==='broken') Object.defineProperty(a.w,'localStorage',{get(){throw Error('blocked')}});
    if(action==='disable') a.w['ga-disable-G-KT8SK6QRFJ']=true;
    if(action==='cross-tab'){
      a.w.localStorage.removeItem(adGrant);a.w.dispatchEvent(new a.w.StorageEvent('storage',{key:adGrant}));
      assert.equal(a.w['ga-disable-G-KT8SK6QRFJ'],true);
    }
    a.fire('viewable');await a.retry();assert.deepEqual(names(a),[request],action);a.close();
  }
});
test('no fill, error and timeout events stay separate, and closing is not a view',async()=>{
  for(const [provider,expected] of Object.entries({
    empty:[request,'kt_ad_no_fill',request,'kt_ad_no_fill'],
    error:['kt_ad_error','kt_ad_error'],
    throw:[request,'kt_ad_error',request,'kt_ad_error'],
    wait:[request,request,'kt_ad_error'],closed:[request,request],viewable:[request,shown,request,full]
  })){
    const a=setup({analytics:true,age:'allow',provider});await a.result();await a.retry();
    assert.deepEqual(names(a),expected,provider);assert.equal(a.starts(),1);
    assert.doesNotMatch(JSON.stringify(a.events()),/Private diagnostic/);
    if(provider==='wait') assert.equal(a.events().at(-1)[1].ad_status,'timeout');
    a.close();
  }
});
test('Korean ad consent is independent of GA4. A blocked tag cannot prevent replay',async()=>{
  const a=setup({analytics:true,age:'allow',tz:'Asia/Seoul'});
  await a.result();assert.deepEqual(names(a),[]);
  a.dialog().querySelector('button').onclick({isTrusted:true});await tick();a.fire('viewable');
  assert.deepEqual(names(a),[request,shown]);
  a.w.gtag=()=>{throw Error('blocked tag')};
  await a.retry();assert.equal(a.starts(),1);a.close();
});
test('an already showing creative and a later SDK viewable event count once per placement',async()=>{
  const a=setup({analytics:true,age:'allow',provider:'showing'});
  await a.result();
  assert.deepEqual(names(a),[request,shown]);
  a.fire('viewable');a.fire('rendered');await a.retry();
  assert.deepEqual(names(a),[request,shown,request,full]);
  assert.deepEqual(a.events().filter(e=>e[0]!==request).map(e=>e[1].ad_status),['showing','showing']);
  assert.equal(a.starts(),1);a.close();
});
test('the viewport check requires a rendered creative, sustained visibility and active consent',async()=>{
  for(const scenario of ['visible','brief','hidden','revoked','detached','sdk-first','blank','pixel','closed']){
    const a=setup({analytics:true,age:'allow'});
    let observer,disconnected=false;
    a.w.IntersectionObserver=class {
      constructor(cb){observer=cb}
      observe(el){assert.equal(el.tagName,'IFRAME')}
      disconnect(){disconnected=true}
    };
    await a.result();
    const frame=a.d.createElement('iframe');
    if(scenario!=='blank')a.d.querySelector('#kt-pg-banner').append(frame);
    a.fire('rendered');
    const ratio=value=>observer?.([{isIntersecting:true,intersectionRatio:value,
      boundingClientRect:{width:scenario==='pixel'?1:320,height:50}}]);
    if(scenario==='blank')assert.equal(observer,undefined);
    ratio(0.4);a.advance(1000);assert.deepEqual(names(a),[request]);
    ratio(0.8);assert.deepEqual(names(a),[request]);
    if(scenario==='brief')ratio(0.2);
    if(scenario==='revoked')a.w.localStorage.removeItem(grant);
    if(scenario==='hidden')Object.defineProperty(a.d,'hidden',{value:true});
    if(scenario==='detached')frame.remove();
    if(scenario==='sdk-first')a.fire('viewable');
    if(scenario==='closed')a.fire('closed');
    a.advance(1000);
    if(scenario==='visible'||scenario==='sdk-first'){
      a.fire('viewable');
      assert.deepEqual(names(a),[request,shown]);
      assert.equal(a.events()[1][1].ad_status,scenario==='visible'?'viewport':'viewable');
      assert.equal(disconnected,true);
    } else assert.deepEqual(names(a),[request],scenario);
    a.close();
  }
});
