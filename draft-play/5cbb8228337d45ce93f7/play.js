'use strict';
(()=>{
 const $=id=>document.getElementById(id),main=$('cabinet'),stage=$('stage'),push=$('push'),lever=$('lever');
 const fx=$('stars'),pen=fx.getContext('2d'),clip=$('clip'),params=new URLSearchParams(location.search);
 const M=Prize,{sin,cos,max,min,abs,PI}=Math,reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const saved=k=>{try{return localStorage.getItem('kt.pusher.'+k)}catch{}};
 const save=(k,v)=>{try{localStorage.setItem('kt.pusher.'+k,v)}catch{}};
 const langs=['ja','en','ko'];
 let lang=[params.get('lang'),saved('lang'),navigator.language.split('-')[0],'ja'].find(s=>langs.includes(s));
 const t=(...v)=>v[langs.indexOf(lang)],label=(id,...v)=>$(id).setAttribute('aria-label',t(...v));
 const txt=(id,...v)=>$(id).textContent=t(...v);
 let audio,muted=params.has('quiet')||saved('mute')==='on',motor,lastMotor=0;
 let voices=new Set(),samples={};
 function unlock(){
   if(muted)return;
   try{
     if(!audio){
       audio=new (window.AudioContext||window.webkitAudioContext)();
       for(const name of ['press','motor','hit','balls','box','tap','win']){
         fetch(name+'.wav').then(r=>r.arrayBuffer()).then(arr=>audio.decodeAudioData(arr)).then(b=>samples[name]=b).catch(()=>{})
       }
     }
     if(audio.state==='suspended')audio.resume().catch(()=>{})
   }catch{}
 }
 function cue(name,gain=1,rate=1,loop=false){
   if(muted||document.hidden||!samples[name]||audio?.state!=='running')return;
   const v=audio.createBufferSource(),g=audio.createGain();
   v.buffer=samples[name];v.playbackRate.value=rate;v.loop=loop;
   g.gain.value=gain;v.connect(g).connect(audio.destination);voices.add(v);
   v.onended=()=>{voices.delete(v);v.disconnect();g.disconnect()};
   v.start();return {g,v}
 }
 function drive(rate=1){
   if(!motor)motor=cue('motor',.26,rate,true);
   lastMotor=performance.now()
 }
 function silence(){
   for(const v of voices)v.stop();
   motor=null;voices.clear()
 }
 const names={ace:['伝説の一押し！','Perfect push!','전설의 한 수'],win:['景品ゲット！','Got it!','경품 성공!'],short:['あと少し！','So close!','아슬아슬！'],low:['下すぎた！','Too low!','너무 낮아요'],high:['上すぎた！','Too high!','너무 높아요'],air:['空振り！','Missed!','빗나갔어요']};
 const tips={ace:['ギリギリで落とした！','Just over the edge!','아슬아슬하게 성공!'],win:['あざらしを落とした！','Seal rescued!','물범을 뽑았어요!'],short:['もう少し長く押そう','Hold a little longer','조금 더 길게 눌러요'],low:['もう少し上を狙おう','Aim a little higher','조금 더 위로'],high:['もう少し下を狙おう','Aim a little lower','조금 더 아래로'],air:['箱の横を狙おう','Aim at the box','상자 옆을 노려요']};
 let art,s=M.ready(),phase='aim',cycle=0,hand=null,job=0,w,h,view,prev=0,acc=0;
 let joy=0,button=0,yaw=0,manual=false,played=false,failed=false,celebrated=false,start=0,hasAimed=false;
 function setPhase(p){phase=p;main.dataset.state=p;ui()}
 function videoUI(){
   const running=!clip.paused&&!clip.ended;
   $('play').textContent=running?'Ⅱ':clip.ended?'↻':'▶';
   $('play').hidden=failed;
   $('play').setAttribute('aria-label',running?t('動画を停止','Pause','일시 정지'):t('動画を再生','Play','재생'))
 }
 function video(){
   if(phase!=='result'||failed)return;
   played=true;
   if(!clip.paused&&!clip.ended){clip.pause();return}
   clip.muted=true;if(clip.ended)clip.currentTime=0;clip.play().catch(videoUI)
 }
 clip.onclick=$('play').onclick=video;
 for(const event of ['play','pause','ended'])clip.addEventListener(event,videoUI);
 clip.onerror=()=>{failed=true;videoUI();clip.hidden=true;$('movie').style.display='none'};
 function ui(){
   document.documentElement.lang=$('lang').value=lang;
   $('sound').setAttribute('aria-pressed',!muted);
   label('settingsBtn','設定','Settings','설정');
   label('sound','効果音','Sound','효과음');
   label('lever','レバーを上下に動かす','Move lever up or down','레버를 위아래로');
   label('push','長押しで箱を押す','Hold to push','길게 눌러 밀기');
   txt('push','長押し','HOLD','꾹 누르기');
   const done=phase==='result';
   $('controls').hidden=done;$('result').hidden=!done;
   push.disabled=lever.disabled=phase!=='aim'&&phase!=='push';
   stage.setAttribute('aria-label',done?t('左右に回す','Drag to turn','옆으로 돌리기'):t('上下に動かして高さを合わせる','Drag to aim vertically','위아래로 조준'));
   if(done){
     const r=s.outcome,title=t(...names[r.reason]),unit=t('点',' pts','점');
     $('sign').textContent=!r.won&&r.mm<=1?t('あと'+r.mm+'ミリ！',r.mm+' mm away!',r.mm+'mm 차이!'):title;
     $('unit').textContent=unit;
     let gap=r.won||r.reason==='air'?'':t('あと','Missed by ','남은 거리 ')+Number(r.mm.toFixed(1))+'mm';
     $('learn').textContent=(gap&&r.mm>1?gap+'　':'')+t(...tips[r.reason]);
     txt('note','PR見本','Ad demo','광고 예시');
     txt('cta','タイトーの景品を見る','Taito prizes (JP)','타이토 경품 보기');
     txt('retry','もう一度','Retry','다시 하기');txt('post','に共有','Share','공유');
     label('ad','非公式の広告見本','Unofficial ad demo','비공식 광고 예시');
     label('clip','架空の景品を使った紹介動画','Fictional prize demo','가상 경품 소개');
     let share=new URL('https://x.com/intent/tweet');
     share.searchParams.set('text',t('あと1ミリ、押せ！','One more millimeter!','1밀리 더!')+' '+title+' '+gap+' '+r.score+unit+' #KoyoTap');
     share.searchParams.set('url',location.origin+location.pathname);
     $('share').href=share.href;videoUI()
   }else if(phase==='drop')txt('sign','落ちた！','It dropped!','떨어졌다!');
   else if(phase==='miss')txt('sign','戻っちゃった！','It came back!','돌아왔어요!');
   else if(phase==='push')txt('sign','落ちるか…？','Will it drop?','떨어질까…?');
   else if(hasAimed)txt('sign','赤いボタンを長押し','Hold the button','빨간 버튼을 꾹!');
   else txt('sign','上下で狙って、長押し','Aim up/down. Hold!','위아래 조준 후 꾹!');
   request()
 }
 function measure(){
   w=main.clientWidth;h=main.clientHeight;
   view=art.resize(w,h);
   const d=min(2,devicePixelRatio||1);
   fx.width=round(w*d);fx.height=round(h*d);pen.setTransform(d,0,0,d,0,0);
   request()
 }
 const round=Math.round;
 function sparkles(age){
   if(age>2.4||reduced.matches||!s.outcome?.won)return;
   const colors=['#ffda53','#fffde5','#ff464e','#7bf9da','#ff9831'];
   for(let i=0;i<85;i++){
     const f=age*.59-(i%11)*.031;if(f<0||f>1)continue;
     const a=i*2.39996,r=w*(.17+(.39+.14*sin(i))*(1-(1-f)**3));
     const x=w*.5+r*cos(a),y=h*(.38+.49*f*f-.22*f)+r*sin(a)*.68,d=w*.014;
     pen.save();pen.globalAlpha=min(1,5*f,4*(1-f));
     pen.translate(x,y);pen.rotate(i+7*f);pen.fillStyle=colors[i%5];
     if(i%4){pen.fillRect(-d,-.45*d,2*d,.96*d*cos(i+10*f))}
     else{
       pen.beginPath();for(let k=0;k<8;k++){
         const size=d*(k%2?.39:1.87);pen.lineTo(size*cos(PI*k/4),size*sin(PI*k/4))
       }pen.fill()
     }
     pen.restore()
   }
 }
 function advance(now){
   const dt=max(0,(now-prev)*.001);prev=now;
   if(phase==='push'){
     acc+=min(dt,.6);
     while(acc>=M.dt&&s.phase==='push'){
       const hit=s.contact;M.tick(s);acc-=M.dt;
       if(!hit&&s.contact)cue('hit',.64);
       if(s.knock){s.knock=false;cue('box',.45,.95)}
     }
     if(s.outcome){hand=null;push.classList.remove('pressed');setPhase(s.phase)}
     else if(s.t<1.39&&s.t<s.hold+.38)drive(1.17)
   }else if(phase==='drop'||phase==='miss'){
     const old=s.delay;s.delay+=min(dt,.26);
     if(phase==='drop'&&old<.39&&s.delay>=.39)cue('balls',.47);
     if(s.delay>(phase==='drop'?.94:.43)){
       start=now;manual=played=celebrated=false;yaw=0;
       $('points').textContent='0';clip.preload='auto';setPhase('result')
     }
   }
   return min(dt,.12)
 }
 function request(){if(!job&&art&&!document.hidden)job=requestAnimationFrame(draw)}
 function draw(now){
   job=0;
   const dt=advance(now);
   const reducedMotion=reduced.matches;
   const spring=1-Math.exp(-dt*19);
   const pushing=phase==='push'&&s.pressed&&s.t<1.19;
   button+=((pushing?1:0)-button)*spring;
   if(hand?.mode!=='lever')joy*=1-spring;
   push.classList.toggle('pressed',pushing);
   if(motor&&now-lastMotor>117){
     motor.g.gain.setTargetAtTime(0,audio.currentTime,.02);motor.v.stop(audio.currentTime+.092);motor=null
   }
   pen.clearRect(0,0,w,h);
   const done=phase==='result',age=done?(now-start)*.001:0;
   if(done){
     const p=M.clamp(age/1.6);
     if(!manual)yaw=-.23+(reducedMotion?0:PI*2*(1-(1-p)**2.17));
     const e=reducedMotion?1:M.smooth(age/.88);
     const score=String(round(s.outcome.score*e));if($('points').textContent!==score)$('points').textContent=score;
     if(!celebrated&&e===1){celebrated=true;cue(s.outcome.won?'win':'tap',.44)}
     if(!played&&age>(reducedMotion?.12:1.83))video();
     sparkles(age)
   }else if(s.contact&&s.t-s.hit<.29&&!reducedMotion){
     const e=(s.t-s.hit)/.29;
     pen.save();pen.translate(view.edge+s.arm*view.unit,view.floor-s.h*view.unit);pen.globalAlpha=1-e;
     pen.strokeStyle='#fff3b4';pen.lineWidth=3;
     for(let i=0;i<10;i++){
       const a=PI*i/5,r=view.unit*(.2+.21*e);
       pen.beginPath();pen.moveTo(cos(a)*r,sin(a)*r);pen.lineTo(cos(a)*(r+7),sin(a)*(r+7));pen.stroke()
     }pen.restore()
   }
   art.draw(s,now*.001,joy,button,done,yaw,reducedMotion);
   if((!done&&(phase!=='aim'||!reducedMotion||abs(joy)>.001||motor))||(done&&age<2.55))request()
 }
 function aim(y){
   const next=M.clamp(y,.205,s.H+.22);
   if(abs(s.h-next)>.002){drive();s.h=next;if(!hasAimed){hasAimed=true;ui()}}
   request()
 }
 function fire(){
   if(!M.push(s))return;
   prev=performance.now();acc=0;cue('press',.63);drive(1.17);
   push.classList.add('pressed');setPhase('push')
 }
 function down(e){
   if(hand||!art||e.button!==0||!['aim','result'].includes(phase))return;
   const mode=phase==='result'?'spin':e.currentTarget===lever?'lever':e.currentTarget===push?'push':'direct';
   e.currentTarget.setPointerCapture(e.pointerId);
   hand={id:e.pointerId,mode,x:e.clientX,y:e.clientY,base:s.h,angle:yaw};
   if(mode==='push')fire();
   if(mode==='spin')manual=true;
   if(mode==='direct')aim((view.floor-(e.clientY-main.getBoundingClientRect().top))/view.unit);
   request()
 }
 function move(e){
   if(hand?.id!==e.pointerId)return;
   const dy=hand.y-e.clientY;
   switch(hand.mode){
    case 'lever':
      joy=M.clamp(-dy/(view.unit*.56),-1,1);
      aim(hand.base+dy/(view.unit*.88));break;
    case 'direct':aim((view.floor-(e.clientY-main.getBoundingClientRect().top))/view.unit);break;
    case 'spin':yaw=hand.angle+(e.clientX-hand.x)*5.5/w;break;
   }
   request()
 }
 function end(e){
   if(!hand||e&&hand.id!==e.pointerId)return;
   const mode=hand.mode;
   if(mode==='lever'&&e?.type==='pointerup'&&abs(hand.y-e.clientY)<4){
     aim(hand.base+(e.clientY-main.getBoundingClientRect().top<h*.88?.067:-.067))
   }
   hand=null;
   if(mode==='push'&&phase==='push'){advance(performance.now());M.release(s)}
   if(mode==='lever')joy*=.8;
   request()
 }
 for(const el of [lever,push,stage]){
   el.onpointerdown=down;el.onpointermove=move;el.oncontextmenu=e=>e.preventDefault();
   for(const key of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(key,end)
 }
 push.onclick=e=>{if(e.detail===0&&phase==='aim'&&!hand){unlock();fire()}};
 lever.onclick=e=>{if(e.detail===0&&phase==='aim')aim(s.h>s.H?.18:s.h+.075)};
 window.addEventListener('keydown',e=>{
   if($('settings').open||$('settings').contains(e.target)||hand)return;
   if(phase==='result'&&['ArrowRight','ArrowLeft'].includes(e.key)){
     manual=true;yaw+=e.key==='ArrowRight'?.2:-.2;e.preventDefault();request();return
   }
   if(!['aim','push'].includes(phase)||!['ArrowDown','ArrowUp',' ','Enter'].includes(e.key))return;
   e.preventDefault();unlock();
   if(phase!=='aim')return;
   if(e.key.startsWith('Arrow')){joy=e.key==='ArrowUp'?-1:1;aim(s.h-joy*.058)}
   else if(!e.repeat)fire()
 });
 window.addEventListener('keyup',e=>{if(!hand&&phase==='push'&&[' ','Enter'].includes(e.key)){advance(performance.now());M.release(s);request()}});
 $('again').onclick=()=>{
    clip.pause();if(clip.readyState>0)clip.currentTime=0;
    silence();unlock();cue('tap',.38);
    if(s.outcome.won)cycle++;
    const old=s.h;s=M.ready(cycle);if(cycle===lastCycle)s.h=old;
    lastCycle=cycle;
    hand=null;hasAimed=false;button=joy=acc=0;setPhase('aim');stage.focus({preventScroll:true})
 };
 let lastCycle=0;
 document.addEventListener('pointerdown',e=>{
   if(!$('settings').contains(e.target))$('settings').open=false;
   unlock()
 },true);
 $('sound').onclick=()=>{
   muted=!muted;save('mute',muted?'on':'off');
   if(muted)silence();else{unlock();cue('tap',.45)}
   ui()
 };
 $('lang').onchange=e=>{lang=e.target.value;save('lang',lang);ui()};
 function pause(){
   end();if(phase==='push')M.release(s);
   silence();clip.pause();if(phase==='result')played=true;
   if(job)cancelAnimationFrame(job);job=0
 }
 function resume(){prev=performance.now();request()}
 window.addEventListener('blur',pause);window.addEventListener('focus',resume);
 window.addEventListener('pagehide',pause);window.addEventListener('pageshow',resume);
 document.addEventListener('visibilitychange',()=>document.hidden?pause():resume());
 try{
   art=arcade($('scene'),request);measure();ui();
   new ResizeObserver(measure).observe(main)
 }catch(e){
   console.error(e);$('controls').hidden=true;
   txt('sign','WebGLをオンにしてね','Enable WebGL','WebGL을 켜 주세요')
 }
})();
