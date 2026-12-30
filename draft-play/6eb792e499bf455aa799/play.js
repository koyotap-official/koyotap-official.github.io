'use strict';
(()=>{
 const $=id=>document.getElementById(id),M=Lacquer,box=$('case'),work=$('work'),tray=$('tray'),film=$('film'),fx=$('tools'),c=fx.getContext('2d');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const saved=k=>{try{return localStorage.getItem('kt.nail.'+k)}catch{}},save=(k,v)=>{try{localStorage.setItem('kt.nail.'+k,v)}catch{}};
 const langs=['ja','en','ko'];let lang=[new URLSearchParams(location.search).get('lang'),saved('lang'),navigator.language.slice(0,2),'ja'].find(x=>langs.includes(x));
 const t=(...v)=>v[langs.indexOf(lang)],txt=(k,...v)=>$(k).textContent=t(...v),label=(o,...v)=>o.setAttribute('aria-label',t(...v));
 const actions=[['好きな色を塗ろう','Brush on a color','색을 칠해 보세요'],['磁石で光を動かそう','Move the sparkle','자석으로 빛을 움직여요'],['タップで飾ろう','Tap to add jewels','탭해서 꾸며 보세요']];
 const awards=[['伝説の星空ネイル','Legendary starlight','전설의 별빛 네일'],['銀河のネイリスト','Galaxy artist','은하수 아티스트'],['月明かりのネイル','Moonlit glow','달빛 네일'],['きらめく一番星','First star','첫 번째 별']];
 const sets=[[['ベリー','Berry','베리'],['夜空','Midnight','밤하늘'],['すみれ','Violet','바이올렛'],['深海','Teal','청록'],['琥珀','Amber','호박색'],['プラム','Plum','자두']],[['太め','Wide','넓게'],['細め','Fine','가늘게']],[['星','Star','별'],['パール','Pearl','진주'],['クリスタル','Crystal','크리스탈'],['ハート','Heart','하트']]];
 let muted=saved('mute')==='yes',audio,voices=new Set(),samples={},pending={},lastSfx=0,epoch=0;
 const names=['tap','win','lock','slide','spin'];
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
   g.gain.value=gain;voices.add(v);v.onended=()=>{voices.delete(v);v.disconnect();g.disconnect()};v.start()
 }
 function silence(){epoch++;for(const v of voices)v.stop();voices.clear()}
 let art,s=M.create(),mode=0,opt=0,held=null,point=[.43,.25],last=0,touched=false,doneAt=0,job=0,yaw=0,pitch=0,manual=false,played=false,failed=false,spoken=false,ready=false;
 let unit,cx,cy,w,h,score=null;
 const tick=()=>{if(!job&&ready&&!document.hidden)job=requestAnimationFrame(draw)};
 function resize(){
   w=work.clientWidth;h=work.clientHeight;
   if(!w||!h)return;
   let r=Math.min(2,devicePixelRatio||1);({unit,cx,cy}=art.resize(w,h,r,mode===3));
   fx.width=w*r;fx.height=h*r;c.setTransform(r,0,0,r,0,0);tick()
 }
 function select(i){
   opt=i;Array.from(tray.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===opt)));
   tick()
 }
 function controls(){
   tray.replaceChildren();
   if(mode===3)return;
   const type=['paint','pole','stone'][mode];label(tray,...actions[mode]);
   sets[mode].forEach((arr,i)=>{
     const button=document.createElement('button'),sample=document.createElement('i');
     button.type='button';button.className=type+(mode?' pick':'');button.title=t(...arr);label(button,...arr);
     sample.setAttribute('aria-hidden','true');
     sample.style.setProperty('--color',mode===0?M.palette[i]:['#f2b334','#fff2e2','#caeaff','#ed4288'][i]);
     if(mode===2)sample.textContent=['★','','◆','♥'][i];
     button.append(sample);if(mode===1)button.append(t(...arr));
     button.onclick=()=>{if(held)return;select(i);cue('tap',.54,1+i*.069)};
     tray.append(button)
   });select(opt)
 }
 function gate(){$('next').disabled=!!held||mode===0&&!s.coated||mode===1&&!s.lit}
 function ui(){
   const done=mode===3;document.documentElement.lang=$('lang').value=lang;
   $('sound').setAttribute('aria-pressed',String(!muted));label($('sound'),'効果音','Sound','효과음');label($('prefs').firstElementChild,'設定','Settings','설정');
   txt('reset','最初から','Reset','처음부터');
   box.classList.toggle('done',done);$('result').hidden=!done;$('shelf').hidden=done;
   txt('cue',...(done?awards[score.tier]:actions[mode]));
   label(work,...(done?['左右に動かして傾ける','Drag to tilt','드래그해서 기울이기']:actions[mode]));
   $('next').firstElementChild.textContent=mode===2?t('完成','Finish','완성'):t('次へ','Next','다음');
   if(done){
     const title=t(...awards[score.tier]);txt('unit','点',' pts','점');
     $('breakdown').textContent=t('塗り '+score.full+'/55　きらめき '+score.shine+'/45','Paint '+score.full+'/55 · Shine '+score.shine+'/45','컬러 '+score.full+'/55 · 빛 '+score.shine+'/45');
     txt('post','に共有','Share','공유');txt('retry','もう一度','Replay','다시 하기');
     txt('cta','PLAZAでこの磁石を見る','See the wand at PLAZA','PLAZA에서 자석 보기');
     $('spot').setAttribute('aria-label',$('cta').textContent);txt('note','非公式のPR企画見本・色や仕上がりはイメージです','Unofficial demo · Illustrative finish','비공식 광고 예시 · 연출된 이미지');
     label($('ad'),'非公式のPR企画見本','Unofficial demo','비공식 광고 예시');label(film,'HOMEIのマグネットスティックの紹介','HOMEI magnet stick demo','HOMEI 자석 스틱 소개');
     const share=new URL('https://x.com/intent/tweet');
     share.searchParams.set('text',title+' ✦ '+score.score+$('unit').textContent+' '+t('ひと塗り、星空ネイル','Starlight Nails','별빛 네일')+' #KoyoTap');
     share.searchParams.set('url',location.origin+location.pathname);
     $('share').href=share.href;videoUI()
   }
   controls();gate();resize()
 }
 function videoUI(){
   const on=!film.paused&&!film.ended;
   $('pause').hidden=failed;$('pause').textContent=on?'Ⅱ':film.ended?'↻':'▶';
   label($('pause'),...(on?['動画を停止','Pause','일시정지']:['動画を再生','Play','재생']))
 }
 function video(){
   if(mode!==3||failed)return;played=true;
   if(!film.paused&&!film.ended){film.pause();return}
   if(film.ended)film.currentTime=0;
   film.muted=true;film.play().catch(videoUI)
 }
 for(const ev of ['play','pause','ended'])film.addEventListener(ev,videoUI);
 film.onerror=()=>{failed=true;film.removeAttribute('controls');videoUI()};$('pause').onclick=video;
 function draw(now){
   job=0;let time=reduce.matches?0:now/1000,age=(now-doneAt)*.001,done=mode===3;
   if(done){
     let f=reduce.matches?1:M.clamp(age/1.36);
     if(!manual){yaw=.42*Math.sin((time-doneAt*.001)*1.32)*f-(1-f)**2*1.21;pitch=-.14*Math.sin(f*Math.PI);if(reduce.matches)yaw=0}
     const pts=String(Math.round(score.score*(1-(1-Math.min(1,f*1.52))**2)));
     if($('mark').textContent!==pts)$('mark').textContent=pts;
     if(!spoken&&f>.6){spoken=true;cue('win',.36)}
     if(!played&&!reduce.matches&&age>1.74&&document.hasFocus())video()
   }
   art.draw(s,time,yaw,pitch,done&&!manual&&!reduce.matches?1-.15*Math.max(0,1-age*1.15)**2:1);
   c.clearRect(0,0,w,h);
   if(!done&&mode<2){
     const soft=held?1:touched?M.clamp(1-(now-last)/460):1;
     if(soft){
       c.save();c.globalAlpha=soft;
       let x=cx+point[0]*unit,y=cy+point[1]*unit*M.aspect;
       let off=held?0:(reduce.matches?0:.041*Math.sin(3*time))-.046;
       showTool(c,x+unit*off,y+unit*off,unit,mode,opt,held?.bend||0,point[0]<-.42?-1:1);
       c.restore()
     }
   }
   if(mode===2&&work.matches(':focus-visible')&&!touched){
     c.strokeStyle='white';c.lineWidth=2;c.beginPath();c.arc(cx+unit*point[0],cy+unit*point[1]*M.aspect,.16*unit,0,Math.PI*2);c.stroke()
   }
   if(!reduce.matches){
     if(mode>0){
       for(let i=0;i<26;i++){
         let y=.84*Math.sin(12.28*i+.36),x=M.width(y)*.85*Math.sin(i*6.9),a=Math.pow(Math.max(0,Math.cos(i*43.5+time*2)),13);
         const k=4*(Math.floor((y+1)*M.H/2)*M.W+Math.floor((x+1)*M.W/2));
         if(a>.04&&s.paint[k+3]>65&&(s.field[k]>116||i%7===0))flare(c,cx+unit*(x*Math.cos(yaw)+.31*Math.sin(yaw)),cy+unit*y*M.aspect,unit*.119*a,a)
       }
     }
     if(done&&age<1.72)for(let i=0;i<44;i++){
       const f=M.clamp(age*.78-(i%6)*.043),a=i*2.4,r=(.31+1.48*(1-(1-f)**2))*(1+(i%4)*.074);
       flare(c,cx+unit*r*Math.cos(a),cy+unit*(r*Math.sin(a)-.6*f),unit*(.06+i%3*.061),Math.sin(f*Math.PI))
     }
   }
   if(!reduce.matches&&(held||done||mode>0||!touched||now-last<500)||reduce.matches&&touched&&!held&&now-last<510)tick()
 }
 function begin(id,x,y){
   if(!ready||held)return;
   unlock();held={id,start:[x,y],prev:[x,y],drag:false,old:yaw,pitch};point=[x,y];
   if(mode===3){manual=true;tick();return}
   if(mode===2){
     let i=M.near(s,x,y);
     if(i>=0){held.existing=true;held.o=s.stones[i]}
     else held.o=M.decorate(s,opt,x,y);
     art.buildStones(s);if(held.o)cue('lock',.61,1+.19*opt)
   }else if(M.stroke(s,mode,opt,point,point)){
     cue(mode?'spin':'slide',mode?.23:.39,mode?1.62:1.02);lastSfx=performance.now()
   }
   touched=true;gate();tick()
 }
 function move(x,y){
   if(!held)return;
   if(Math.hypot(x-held.start[0],(y-held.start[1])*M.aspect)>.063)held.drag=true;
   if(mode===3){
      yaw=M.clamp(held.old+(x-held.start[0])*.78,-1.2,1.2);pitch=M.clamp(held.pitch+(y-held.start[1])*.9,-.48,.48)
   }else if(mode===2){
      if(!held.o&&M.inside(x,y))held.o=M.decorate(s,opt,x,y);
      if(held.o&&held.drag){[held.o.x,held.o.y]=M.inset(x,y);art.buildStones(s)}
   }else if(x!==point[0]||y!==point[1]){
      held.bend=M.clamp((x-point[0])*4,-1,1);
      if(M.stroke(s,mode,opt,point,[x,y])&&performance.now()-lastSfx>(mode?192:205)){
        cue(mode?'spin':'slide',mode?.142:.286,mode?1.46+.12*y:1.01+x*.16);lastSfx=performance.now()
      }
   }
   point=[x,y];tick()
 }
 function end(id,cancel=false){
   if(!held||held.id!==id)return;
   if(mode===2&&held.existing&&!held.drag&&!cancel){s.stones.splice(s.stones.indexOf(held.o),1);art.buildStones(s);cue('tap')}
   held=null;last=performance.now();gate();tick()
 }
 function at(e){const r=work.getBoundingClientRect();return [M.clamp((e.clientX-r.left-cx)/unit,-2.3,2.3),M.clamp((e.clientY-r.top-cy)/(unit*M.aspect),-1.4,1.4)]}
 work.onpointerdown=e=>{if(!e.isPrimary||e.button!==0||held||!ready)return;e.preventDefault();work.setPointerCapture(e.pointerId);begin(e.pointerId,...at(e))};
 work.onpointermove=e=>{if(e.pointerId===held?.id)move(...at(e))};
 work.onpointerup=e=>{if(e.pointerId===held?.id){move(...at(e));end(e.pointerId)}};
 work.onlostpointercapture=work.onpointercancel=e=>end(e.pointerId,true);
 work.oncontextmenu=e=>e.preventDefault();
 work.onkeydown=e=>{
   if(!ready||held&&held.id!=='key')return;
   const d={ArrowLeft:[-.082,0],ArrowRight:[.082,0],ArrowUp:[0,-.053],ArrowDown:[0,.053]}[e.key];
   if(d){
     e.preventDefault();let [x,y]=M.inset(point[0]+d[0],point[1]+d[1]);
     if(mode===3){manual=true;yaw=M.clamp(yaw+d[0],-1.2,1.2);pitch=M.clamp(pitch+d[1],-.45,.45)}
     else if(held)move(x,y);else{point=[x,y];touched=false}
     tick()
   }
   if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)begin('key',...point)}
 };
 work.onkeyup=e=>{if(e.key===' '||e.key==='Enter')end('key')};
 work.onblur=()=>end('key',true);
 $('next').onclick=()=>{
   if(!ready||held||mode===3||$('next').disabled)return;
   cue('tap',.65,1.1);mode++;opt=0;touched=false;point=[.47,.26];
   if(mode===3){score=M.report(s);doneAt=performance.now();film.preload='auto';$('mark').textContent='0'}
   ui()
 };
 $('retry').onclick=$('reset').onclick=()=>{
   if(!ready||held)return;
   film.pause();if(film.readyState>0)film.currentTime=0;silence();unlock();cue('tap');s=M.create();art.buildStones(s);
   mode=opt=yaw=pitch=0;point=[.43,.25];manual=spoken=played=touched=false;score=null;$('prefs').open=false;ui()
 };
 document.addEventListener('pointerdown',e=>{if(!$('prefs').contains(e.target))$('prefs').open=false;unlock()},true);
 $('sound').onclick=()=>{muted=!muted;save('mute',muted?'yes':'no');$('sound').setAttribute('aria-pressed',String(!muted));if(muted)silence();else{unlock();cue('tap')}};
 $('lang').onchange=e=>{lang=e.target.value;save('lang',lang);if(ready)ui()};
 const pause=()=>{if(held)end(held.id,true);silence();film.pause();if(mode===3)played=true;if(job)cancelAnimationFrame(job);job=0};
 window.addEventListener('blur',pause);window.addEventListener('focus',tick);
 document.addEventListener('visibilitychange',()=>document.hidden?pause():tick());
 window.addEventListener('pagehide',pause);window.addEventListener('pageshow',tick);
 try{
   art=jewelBox($('tip'));ready=true;ui();new ResizeObserver(resize).observe(work)
 }catch(e){console.error(e);txt('cue','再読み込みしてください','Please reload','새로고침해 주세요')}
})();
