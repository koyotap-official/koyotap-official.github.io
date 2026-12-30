'use strict';
(async()=>{
 const $=id=>document.getElementById(id),main=$('cabinet'),stage=$('glass'),buttons=[$('x'),$('z')];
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

 let art,s,phase='x',hand=null,job=0,w,h,prev=0;
 let yaw=0,manual=false,played=false,failed=false,celebrated=false,start=0;
 const direct=$('filmLink');direct.href=$('sample').href;
 function videoUI(){
   direct.hidden=failed||clip.ended||clip.currentTime<5.50;
   $('movie').classList.toggle('finished',clip.ended);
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
 clip.addEventListener('loadeddata',()=>{failed=false;clip.hidden=false;videoUI()});
 clip.onclick=$('play').onclick=video;
 for(const event of ['play','pause','ended','timeupdate'])clip.addEventListener(event,videoUI);
 clip.onerror=()=>{failed=true;videoUI();clip.hidden=true;direct.hidden=true};
 function ui(){
   if(!s)return;
   document.documentElement.lang=$('lang').value=lang;
   $('sound').setAttribute('aria-pressed',!muted);
   label('settingsBtn','設定','Settings','설정');
   label('sound','効果音','Sound','효과음');

   const done=phase==='result';
   $('result').hidden=!done;
   buttons[0].disabled=s.phase!==0;buttons[1].disabled=s.phase!==1;
   $('reset').disabled=!!s.held||s.phase===2&&!done;
   txt('reset','最初から','Reset','처음부터');
   const count=s.attempts?s.attempts+1:1;
   label('x','① 長押しで右へ','1 Hold to move right','① 길게 눌러 오른쪽으로');
   label('z','② 長押しで奥へ','2 Hold to move back','② 길게 눌러 안쪽으로');
   if(done){
     const r=s.result,unit=t('点',' pts','점');
     const title=s.attempts===1?t('伝説のキャッチ！','Perfect catch!','전설의 뽑기!'):t(s.attempts+'回目でゲット！','Caught in '+s.attempts+' tries!',s.attempts+'회 만에 성공!');
     $('sign').textContent=title;$('unit').textContent=unit;
     txt('learn','福招きの未ウルトラBIG','Lucky Sheep · Ultra BIG','복을 부르는 양 울트라 BIG');
     txt('headline','ゲームで取ったこの子を、お店でも。','Try for this lamb in store!','이번엔 매장에서 이 양을 노려 보세요!');
     txt('sampleLabel','この景品の取扱店を探す','Find stores for this prize','이 경품 취급점 찾기');
     txt('guide','タイトー公式の「取扱店舗を見る」から地域を選択','Select 取扱店舗を見る, then your area on Taito','타이토 공식 사이트에서 取扱店舗を見る → 지역 선택');
     txt('note','非公式の企画イメージ・実施未定｜実物の提供なし','Unofficial concept · Not confirmed · No prize awarded','비공식 기획안 · 실시 미정 · 실물 지급 없음');
     txt('retry','もう一度','Retry','다시 하기');txt('post','に共有','Share','공유');
     label('ad','非公式の広告見本','Unofficial ad demo','비공식 광고 예시');
     label('clip','福招きの未ウルトラBIGの紹介動画','Lucky Sheep plush concept video','양 인형 소개 영상');
     let share=new URL('https://x.com/intent/tweet');
     share.searchParams.set('text',t('福招きの未ウルトラBIG キャッチ！（非公式の無料ゲーム）','Lucky Sheep! (Unofficial demo)','복을 부르는 양! (비공식 게임)')+' '+title+' '+r.score+unit+' #KoyoTap');
     share.searchParams.set('url',location.origin+location.pathname);
     $('share').href=share.href;videoUI()
   }else if(phase==='x')txt('sign','① 長押しで右へ'+(s.attempts?'　'+count+'回目':''),'Hold ① to move right · '+count,'① 길게 눌러 오른쪽으로 · '+count);
   else if(phase==='z')txt('sign','② 長押しで奥へ'+(s.attempts?'　'+count+'回目':''),'Hold ② for depth · '+count,'② 길게 눌러 안쪽으로 · '+count);
   else if(phase==='down')txt('sign','つかめるかな？','Will it catch?','잡을 수 있을까?');
   else if(phase==='carry')txt('sign','そのまま…！','Hang on…','그대로…!');
   else if(phase==='drop')txt('sign','ゲット！','Got it!','성공!');
   else if(phase==='slip')txt('sign','すべっちゃった！','It slipped!','미끄러졌어!');
   else if(phase==='shift')txt('sign','動いた！','It moved!','움직였어요!');
   else txt('sign','もう一度狙おう','Try again!','다시 노려요!');
   request()
 }
 function measure(){
   w=main.clientWidth;h=main.clientHeight;
   art.resize(stage.clientWidth,stage.clientHeight);
   const d=min(2,devicePixelRatio||1);
   fx.width=round(w*d);fx.height=round(h*d);pen.setTransform(d,0,0,d,0,0);
   request()
 }
 const round=Math.round;
 function sparkles(age){
   if(age>2.4||reduced.matches||!s.won)return;
   const colors=['#ffda53','#fffde5','#ff464e','#fff4b5','#ff9831'];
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

 function change(p){
   phase=p;main.dataset.state=p;ui();measure()
 }
 function advance(now){
   let dt=max(0,(now-prev)/1000);prev=max(prev,now);
   if(phase==='result')return;
   const last=s.time,before=s.firstContact;
   M.advance(s,s.phase===2?min(.45,dt):dt);
   if(s.held&&(s.phase?s.z!==M.limit[1]:s.x!==M.limit[0]))drive(s.phase?1:1.1);
   if(s.phase!==2)return;
   const tm=s.time;
   const cross=t=>tm>=t&&last<t;
   if(tm<1.45||tm>2.07&&tm<3.14||tm>3.19&&tm<4.78)drive(tm<2?.86:1.14);
   if(cross(1.51))cue('press',.35,.76);
   if(!before&&s.firstContact)cue('hit',.32,1.17);
   if(cross(4.86))cue('press',.31,.84);
   const com=s.toy.worldCom();
   if(s.won){
      if(phase!=='drop'){change('drop');cue('balls',.36)}
      if(s.done){
        s.result={score:max(10,100-(s.attempts-1)*5)};
        start=now;manual=played=celebrated=false;yaw=0;
        $('points').textContent='0';clip.preload='auto';change('result')
      }
   }else if(s.done){
      M.next(s);change('x')
   }else if(s.peak>s.start.y+.26&&s.peak-com.y>.25&&com.y>0&&phase!=='slip'){
      change('slip');cue('box',.28,.84)
   }else if(phase==='down'&&com.y>s.start.y+.37&&s.contacts.size){
      change('carry')
   }else if(phase==='down'&&tm>3.32){
      change(Math.hypot(com.x-s.start.x,com.z-s.start.z)>.045?'shift':'miss')
   }
 }
 function request(){if(!job&&art&&!document.hidden&&!suspended)job=requestAnimationFrame(draw)}
 function draw(now){
   job=0;advance(now);
   if(motor&&now-lastMotor>117){
     motor.g.gain.setTargetAtTime(0,audio.currentTime,.02);motor.v.stop(audio.currentTime+.092);motor=null
   }
   pen.clearRect(0,0,w,h);
   const reducedMotion=reduced.matches,done=phase==='result',age=done?(now-start)*.001:0;
   if(done){
     const p=M.clamp(age/1.6);
     if(!manual)yaw=-.092+(reducedMotion?0:PI*2*(1-(1-p)**2.17));
     const e=reducedMotion?1:M.smooth(age/.88);
     const score=String(round(s.result.score*e));if($('points').textContent!==score)$('points').textContent=score;
     if(!celebrated&&e===1){celebrated=true;cue('win',.44)}
     if(!played&&!reducedMotion&&age>1.64)video();
     sparkles(age)

   }
   art.draw(s,now*.001,done,yaw);
   if(s.held||motor||s.phase===1&&s.side<1||s.phase===2&&(!done||age<2.6))request()
 }
 function begin(i,id){
   if(!s||hand||s.phase!==i||phase==='result')return;
   unlock();advance(performance.now());
   if(!M.press(s,i))return;
   hand={i,id};buttons[i].classList.add('pressed');
   cue('press',.56);request()
 }
 function release(id){
   if(!hand||id!==hand.id)return;
   const {i}=hand;advance(performance.now());hand=null;
   buttons[i].classList.remove('pressed');
   M.release(s);cue('tap',.25,.88);change(i?'down':'z')
 }
 buttons.forEach((btn,i)=>{
   btn.onpointerdown=e=>{
     if(e.button!==0||!e.isPrimary||hand)return;
     e.preventDefault();btn.setPointerCapture(e.pointerId);begin(i,e.pointerId)
   };
   btn.onlostpointercapture=e=>release(e.pointerId);
   btn.oncontextmenu=e=>e.preventDefault()
 });
 for(const type of ['pointerup','pointercancel'])window.addEventListener(type,e=>release(e.pointerId),true);
 let turn=null;
 stage.onpointerdown=e=>{
   if(phase!=='result'||!e.isPrimary)return;
   turn={x:e.clientX,id:e.pointerId,yaw};manual=true;stage.setPointerCapture(e.pointerId)
 };
 stage.onpointermove=e=>{if(turn?.id===e.pointerId){yaw=turn.yaw+(e.clientX-turn.x)*7/w;request()}};
 stage.onlostpointercapture=()=>turn=null;
 window.addEventListener('keydown',e=>{
   if(!s||$('settings').contains(e.target)||$('settings').open||e.repeat)return;
   if(phase==='result'){if(['ArrowLeft','ArrowRight'].includes(e.key)){manual=true;yaw+=(e.key==='ArrowLeft'?-.23:.23);request()}return}
   const i=['ArrowRight','1'].includes(e.key)?0:['ArrowUp','2'].includes(e.key)?1:[' ','Enter'].includes(e.key)?s.phase:-1;
   if(i>=0&&i<=1){e.preventDefault();begin(i,e.code)}
 });
 window.addEventListener('keyup',e=>release(e.code));
 $('again').onclick=$('reset').onclick=()=>{
   if(!s||s.held||s.phase===2&&phase!=='result')return;
   clip.pause();if(clip.readyState>0)clip.currentTime=0;
   silence();unlock();cue('tap',.38);
   M.free(s);s=M.ready();hand=turn=null;$('settings').open=false;
   prev=performance.now();change('x')
 };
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

 let suspended=false;
 function pause(){
   if(suspended)return;
   if(hand)release(hand.id);
   suspended=true;silence();clip.pause();if(phase==='result')played=true;
   if(job)cancelAnimationFrame(job);job=0
 }
 function resume(){suspended=false;prev=performance.now();request()}
 window.addEventListener('blur',pause);window.addEventListener('focus',resume);
 window.addEventListener('pagehide',pause);window.addEventListener('pageshow',resume);
 document.addEventListener('visibilitychange',()=>document.hidden?pause():resume());
 try{
   await M.init();s=M.ready();art=arcade($('scene'),request);prev=performance.now();measure();ui();
   new ResizeObserver(measure).observe(main);
   new ResizeObserver(measure).observe(stage)
 }catch(e){
   console.error(e);$('controls').hidden=true;
   txt('sign','再読み込みしてください','Please reload','새로고침 해 주세요')
 }
})();
