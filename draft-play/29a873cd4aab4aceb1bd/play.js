'use strict';
(()=>{
 const $=id=>document.getElementById(id),M=Tamo,box=$('case'),work=$('sea'),film=$('film');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const saved=k=>{try{return localStorage.getItem('kt.landing.'+k)}catch{}},save=(k,v)=>{try{localStorage.setItem('kt.landing.'+k,v)}catch{}};
 const langs=['ja','en','ko'];let lang=[new URLSearchParams(location.search).get('lang'),saved('lang'),'ja'].find(x=>langs.includes(x));
 const t=(...v)=>v[langs.indexOf(lang)],txt=(k,...v)=>$(k).textContent=t(...v),label=(o,...v)=>o.setAttribute('aria-label',t(...v));

 let muted=saved('mute')==='yes',audio,voices=new Set(),samples={},pending={},lastSfx=0,epoch=0;
 const names=['clink','drip','sea','splash','pull'];
 const raw=Object.fromEntries(names.map(k=>[k,fetch(k+'.wav').then(r=>r.arrayBuffer()).catch(()=>null)]));
 function unlock(){
   if(muted)return;
   try{
     if(!audio){
       audio=new (window.AudioContext||window.webkitAudioContext)();
       for(const k of names)pending[k]=raw[k].then(b=>b&&audio.decodeAudioData(b)).then(v=>samples[k]=v).catch(()=>null)
     }
     if(audio.state==='suspended'||audio.state==='interrupted')audio.resume().catch(()=>{})
   }catch{}
 }
 function cue(k,gain=.42,rate=1){
   if(muted||document.hidden||!document.hasFocus()||!audio||voices.size>=5)return;
   if(!samples[k]||audio.state!=='running'){
     const start=performance.now(),ticket=epoch;
     Promise.all([pending[k],audio.resume()]).then(()=>{
       if(ticket===epoch&&samples[k]&&audio.state==='running'&&performance.now()-start<240)cue(k,gain,rate)
     }).catch(()=>{});
     return
   }
   let v=audio.createBufferSource(),g=audio.createGain();v.buffer=samples[k];v.playbackRate.value=rate;v.connect(g);g.connect(audio.destination);
   g.gain.value=gain;voices.add(v);v.onended=()=>{voices.delete(v);v.disconnect();g.disconnect()};if(k==='sea'){v.loop=true;surf=v}v.start()
 }
 function silence(){epoch++;surf=null;for(const v of voices)v.stop();voices.clear()}

 let s=M.create(),art,active=null,shown=false,ready=false,last=0,acc=0,pointer=[.5,.36],surf=null,played=false,allowed=false;
 function audioOn(){
  allowed=true;unlock();
  if(audio&&!muted&&!surf)pending.sea.then(b=>{if(b&&!surf)cue('sea',.225)})
 }
 function fx(){
   art.effects(s);
   for(const {id} of s.events){
     if(id==='size')cue('clink',.66,s.d>.7?.86:1);
     if(id==='splash')cue('splash',.7,1.05);
     if(id==='tail'||id==='deflect')cue('splash',id==='tail'?.26:.56,1.21);
     if(id==='raise'||id==='seat'&&s.t-lastSfx>.28){cue('pull',.54,id==='raise'?.98:.89);lastSfx=s.t}
     if(id==='land')cue('clink',.73,.86);
     if(id==='land'||id==='surface')cue('drip',.65)
   }
   if(s.state==='carry'&&s.t-lastSfx>.31){lastSfx=s.t;cue('pull',.42,.92+.13*Math.cos(s.t*27))}
   s.events.length=0
 }
 const words={
   deep:['もう少し深く沈めてみよう','Let the net sink deeper','조금 더 깊이 내려요'],
   wide:['80 cmの網に替えてみよう','Try the 80 cm net','80 cm 뜰채로 바꿔요'],
   rim:['惜しい！ 尾まで網の中へ','Almost! Get the tail in too','꼬리까지 담아 보세요'],
   track:['魚の進む先を狙おう','Aim just ahead of the fish','물고기 앞쪽을 노려요'],
   ready:['押して沈める、離してすくう','Hold to sink, release to lift','꾹 눌러 내리고 떼서 떠요'],
   down:['指を動かして魚の下へ','Slide under the fish','물고기 밑으로 밀어요'],
   lift:['引き上げ中…','Lifting…','올리는 중…'],
   carry:['網に入った！','In the net!','들어왔어요!'], won:['やった！','Landed!','성공!']
 };
 function controls(){
   $('a').setAttribute('aria-pressed',s.d===.6);$('b').setAttribute('aria-pressed',s.d===.8);
   $('sound').setAttribute('aria-pressed',!muted);
   const cm=Math.round(s.length*100),di=s.d*100;
   $('cm').textContent=cm;
   if(shown){
     txt('cue','シーバスをキャッチ！','Sea bass landed!','농어 잡기 성공!');
     txt('card',di+' cmの網で '+s.tries+' 回目に成功',di+' cm net · Attempts: '+s.tries,di+' cm 뜰채 · '+s.tries+'회 만에 성공');
     const share=t('シーバス '+cm+'cmを'+di+'cmの網ですくった！ '+s.tries+'回目で成功 #大物すくえる','Landed a '+cm+' cm sea bass in a '+di+' cm net!',cm+' cm 농어를 잡았어요!');
     $('share').href='https://x.com/intent/tweet?text='+encodeURIComponent(share+' #KoyoTap')
   }else txt('cue','シーバス','Sea bass','농어')
 }
 function pauseLabel(){
   $('pause').textContent=film.paused?'▶':'Ⅱ';
   label($('pause'),...(film.paused?['動画を再生','Play video','영상 재생']:['動画を一時停止','Pause video','일시 정지']))
 }
 function localize(){
   document.documentElement.lang=lang;$('lang').value=lang;
   label($('prefs').firstElementChild,'設定','Settings','설정');label($('sound'),'効果音','Sound','효과음');
   label(work,'海を押して網を沈め、動かして離す','Hold, drag and release to lift the net','누르고 움직인 뒤 떼세요');
   label($('sizes'),'網の直径','Net diameter','뜰채 지름');
   txt('reset','最初から','Restart','처음부터');txt('post','に共有','Share','공유');
   txt('retry','もう一度','Retry','다시 하기');txt('next','次の大物','Next fish','다음 물고기');
   txt('cta','DRESSでサイズを見る ↗','Explore sizes at DRESS ↗','DRESS에서 크기 보기 ↗');
   label($('spot'),'DRESS 落としタモ 2.0 公式商品ページ','DRESS drop net 2.0','DRESS 뜰채 2.0');
   txt('note','非公式のPR企画見本','Unofficial concept · Video in Japanese','비공식 기획 예시 · 일본어 영상');
   controls();pauseLabel()
 }
 function newFish(level,di){
   active=null;s=M.create(level,di);lastSfx=-1;acc=0;shown=played=false;
   box.classList.remove('won');$('result').hidden=true;$('play').hidden=false;
   $('prefs').open=false;film.pause();if(film.readyState)film.currentTime=0;
   $('hint').textContent=t(...words.ready);$('a').disabled=$('b').disabled=false;
   last=performance.now();if(ready)art.view(s);controls()
 }
 let slow=0,ratio=Math.min(1.8,devicePixelRatio||1);
 function advance(now){
   if(now<=last)return;
   const d=Math.min(.32,(now-last)/1000);last=now;
   if(ready&&!document.hidden&&!$('prefs').open){
     acc+=d;
     while(acc>=M.dt){M.step(s);acc-=M.dt}
   }
 }
 function render(now){
   if(now-last>62)slow++;else slow=Math.max(0,slow-1);
   if(slow>7&&ratio>.69){ratio=Math.max(.68,ratio*.73);slow=0;resize()}
   advance(now);
   if(ready&&!document.hidden&&!$('prefs').open){
     fx();art.paint(s);
     if(!shown){
       const hint=s.state==='down'&&s.age>.75?t('尾まで入ったら離そう','Release when the tail fits','꼬리가 들어오면 떼세요'):t(...words[s.message>0?s.reason:s.state]);
       if($('hint').textContent!==hint)$('hint').textContent=hint;
       if($('a').disabled!==(s.state!=='ready'))$('a').disabled=$('b').disabled=s.state!=='ready';
       if(s.state==='won'&&s.age>.7){
         shown=true;box.classList.add('won');$('result').hidden=false;$('play').hidden=true;controls()
       }
     }else if(s.age>1.75&&!played&&!reduce.matches){
       played=true;film.play().catch(pauseLabel)
     }
   }
   requestAnimationFrame(render)
 }
 function resize(){if(art)art.resize(box.clientWidth,box.clientHeight,ratio)}
 function point(e){
   const r=work.getBoundingClientRect();pointer=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];return art.input(...pointer)
 }
 work.onpointerdown=e=>{
   if($('prefs').open){$('prefs').open=false;return}
   if(!ready||active!==null||e.button!==0||shown)return;
   advance(performance.now());audioOn();if(M.start(s,...point(e))){active=e.pointerId;work.setPointerCapture(active)}
 };
 work.onpointermove=e=>{if(active===e.pointerId){advance(performance.now());M.move(s,...point(e))}};
 const up=()=>{if(active!==null){advance(performance.now());M.release(s);active=null}};
 work.onlostpointercapture=work.onpointercancel=work.onpointerup=e=>{if(active===e.pointerId)up()};
 work.onkeydown=e=>{
   if(!ready||shown)return;
   if(e.code==='Space'){e.preventDefault();audioOn();if(!e.repeat&&M.start(s,...art.input(...pointer)))active='key'}
   if(e.code.startsWith('Arrow')){
     e.preventDefault();const k=e.code.slice(5);
     pointer[0]=M.clamp(pointer[0]+(k==='Left'?-.025:k==='Right'?.025:0));
     pointer[1]=M.clamp(pointer[1]+(k==='Up'?-.015:k==='Down'?.015:0));
     if(active==='key')M.move(s,...art.input(...pointer))
   }
 };
 work.onkeyup=e=>{if(e.code==='Space')up()};
 work.onblur=()=>{if(active==='key')up()};
 work.addEventListener('contextmenu',e=>e.preventDefault());
 for(const [id,size] of [['a',60],['b',80]])$(id).onclick=()=>{audioOn();M.setSize(s,size);controls()};
 $('lang').onchange=e=>{lang=e.target.value;save('lang',lang);localize()};
 $('reset').onclick=()=>newFish(0,60);$('retry').onclick=()=>newFish(s.level,s.d*100);
 $('next').onclick=()=>newFish((s.level+1)%M.sizes.length,s.d*100);
 $('sound').onclick=()=>{muted=!muted;save('mute',muted?'yes':'no');if(muted)silence();else{audioOn();cue('clink',.57)}controls()};
 $('pause').onclick=()=>{played=true;if(film.paused)film.play().catch(pauseLabel);else film.pause()};
 film.onended=film.onplay=film.onpause=pauseLabel;film.onerror=()=>{$('pause').hidden=true};
 const stop=()=>{up();silence();film.pause();last=performance.now()};
 window.addEventListener('blur',stop);window.addEventListener('pagehide',stop);
 window.addEventListener('focus',()=>{if(allowed)audioOn()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else last=performance.now()});
 work.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false});
 work.addEventListener('webglcontextrestored',()=>{resize();ready=true});
 localize();
 (async()=>{try{
   art=inlet(work);await art.ready;resize();new ResizeObserver(resize).observe(box);
   last=performance.now();ready=true;requestAnimationFrame(render)
 }catch(e){console.error(e);txt('hint','3Dを表示できません。再読み込みしてください','3D unavailable. Reload the page.','화면을 새로 고치세요')}})()
})();
