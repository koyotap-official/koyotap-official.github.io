'use strict';
(()=>{
 const $=id=>document.getElementById(id),stage=$('stage'),clip=$('clip'),next=$('nextStep');
 const M=Salad,low=matchMedia('(prefers-reduced-motion: reduce)'),params=new URLSearchParams(location.search);
 const {sin,cos,PI,min,max,hypot}=Math;
 const read=k=>{try{return localStorage.getItem('kt.kombu.'+k)}catch{return null}};
 function save(k,v){try{localStorage.setItem('kt.kombu.'+k,v)}catch{}}
 const langs=['ja','en','ko'];
 let lang=[params.get('lang'),read('lang'),navigator.language.split('-')[0],'ja'].find(l=>langs.includes(l));
 const tr=(...a)=>a[langs.indexOf(lang)],txt=(id,...a)=>$(id).textContent=tr(...a);
 const label=(id,...a)=>$(id).setAttribute('aria-label',tr(...a));
 const titles={legend:['伝説のひとつまみ','Legendary Toss','전설의 한 꼬집'],master:['和えもの名人','Salad Master','무침 달인'],fresh:['シャキシャキ職人','Crunch Chef','아삭 셰프'],rookie:['気まぐれ小鉢','A Moody Mix','변덕쟁이 한 접시'],pile:['こんぶ山の主','Kombu Mountain','다시마 산더미']};
 const audioRoot=location.pathname.includes('/draft-play/')?'../material-adb9adfe7d/':'../assets/';
 let muted=params.has('quiet')||read('sfx')==='off',ctx,buffers={},voices=new Set();
 function unlock(){
   if(muted)return;
   try{
     if(!ctx){
       ctx=new (window.AudioContext||window.webkitAudioContext)();
       for(let file of ['cut1','cut2','drizzle','sprinkle','rustle0','rustle1','rustle2','rustle3','tap','win']){
         fetch((['tap','win'].includes(file)?audioRoot:'')+file+'.wav').then(r=>r.arrayBuffer()).then(x=>ctx.decodeAudioData(x)).then(b=>buffers[file]=b).catch(()=>{})
       }
     }if(ctx.state!=='running')ctx.resume().catch(()=>{})
   }catch{}
 }
 function cue(name,volume,rate=1){
   if(muted||document.hidden||!ctx||ctx.state!=='running'||!buffers[name])return;
   const voice=ctx.createBufferSource(),amp=ctx.createGain();voice.buffer=buffers[name];voice.playbackRate.value=rate;
   amp.gain.value=volume;voice.connect(amp).connect(ctx.destination);voices.add(voice);
   voice.onended=()=>{voice.disconnect();amp.disconnect();voices.delete(voice)};voice.start()
 }
 let pouring=null,tail;
 function endFlow(){
   clearTimeout(tail);
   if(pouring){
     const {voice,amp}=pouring;pouring=null;
     amp.gain.setTargetAtTime(0,ctx.currentTime,.02);voice.stop(ctx.currentTime+.09);
   }
 }
 function flow(){
   if(!muted&&ctx?.state==='running'&&buffers.drizzle&&!document.hidden){
     if(!pouring){
       const voice=ctx.createBufferSource(),amp=ctx.createGain();
       voice.buffer=buffers.drizzle;voice.loop=true;voice.playbackRate.value=.82;voice.connect(amp);amp.connect(ctx.destination);
       amp.gain.value=.29;voice.onended=()=>{voice.disconnect();amp.disconnect()};
       voice.start();pouring={voice,amp}
     }
     clearTimeout(tail);tail=setTimeout(endFlow,132)
   }
 }
 function silent(){endFlow();for(const v of voices)v.stop();voices.clear()}
 let queuedMove=null;
 let art,view,phase='cut',origin={x:0,z:.095},strips=null,turn=0,flight=null,pointer=null;
 let award=null,started=0,yaw=0,manual=false,videoFailed=false,played=false,won=false,fault=false;
 let frameId=0,resizeNeeded=true;
 const fx=$('burst'),pen=fx.getContext('2d');
 const R=Recipe,steps=['cut','place','oil','toss','seed','result'];
 const hints={
   cut:['タップで縦切り。なぞるとその向きに切れます','Tap to slice or drag along a cut','탭해서 썰거나 원하는 방향으로 그어요'],
   place:['好きな場所で指を離して塩こんぶを置く','Drag and release to drop the kombu','원하는 곳에 다시마를 놓아요'],
   oil:['葉をなぞってごま油を回しかける','Trace over the leaves to drizzle sesame oil','잎 위를 따라 참기름을 둘러요'],
   toss:['器を振って、塩こんぶをまんべんなく広げる','Swipe to toss the salad evenly','그릇을 흔들어 다시마를 고루 섞어요'],
   seed:['さじに合わせてタップ。触れた位置の高さにごまを落とす','Tap in time with the spoon. Touch higher or lower to aim.','숟가락에 맞춰 원하는 높이를 탭해 깨를 뿌려요']
 };
 let recipe=R.fresh(),blade={x:.12,z:0,angle:.63},cutAt=-1e6,lastOil=-1e6,seedAt=-1e6;
 let oilPoint={x:.24,z:-.16},spoon={x:0,z:0},seedAim=0,began=0,keyboard=false;
 function canAdvance(){
   if(pointer||flight||fault)return false;
   switch(phase){
     case 'cut':return recipe.cuts>0;
     case 'place':return !!strips;
     case 'oil':return recipe.drops>0;
     case 'toss':return turn>0;
     case 'seed':return recipe.burst>0;
     default:return false;
   }
 }
 function videoUI(){
   const running=!clip.paused&&!clip.ended;
   $('play').hidden=videoFailed;
   $('play').textContent=running?'Ⅱ':clip.ended?'↻':'▶';
   $('play').setAttribute('aria-label',running?tr('動画を一時停止','Pause video','일시 정지'):tr('動画を再生','Play video','동영상 재생'));
 }
 function toggleVideo(){
   if(phase!=='result'||videoFailed)return;
   played=true;
   if(!clip.paused&&!clip.ended){clip.pause();return}
   if(clip.ended)clip.currentTime=0;
   clip.muted=true;clip.play().catch(videoUI)
 }
 clip.onclick=$('play').onclick=toggleVideo;
 for(const event of ['play','pause','ended','loadedmetadata'])clip.addEventListener(event,videoUI);
 clip.addEventListener('error',()=>{videoFailed=true;clip.hidden=true;videoUI()});
 function ui(){
   const done=phase==='result',toss=phase==='toss';
   document.body.dataset.phase=phase;document.documentElement.lang=$('lang').value=lang;
   document.title=tr('ひとつまみの達人','Kombu Toss','한 꼬집의 달인')+' | KoyoTap';
   $('actions').hidden=done||fault;
   $('award').hidden=$('resultActions').hidden=$('again').hidden=$('share').hidden=$('ad').hidden=!done;
   next.disabled=!canAdvance();
   $('tossHint').hidden=!toss||turn>0;
   txt('tossHint','器を振る','Swipe to toss','그릇 흔들기');
   txt('nextLabel','次へ','Next','다음');
   label('sound','効果音','Sound','효과음');$('sound').setAttribute('aria-pressed',String(!muted));
   label('settingsBtn','設定','Settings','설정');
   if(fault){$('head').hidden=false;txt('hint','3D表示にはWebGLが必要です','Enable WebGL to play','WebGL을 켜 주세요');return}
   if(!done){
     label('stage',...hints[phase]);
   }else{
     let title=tr(...titles[award.kind]),unit=tr('点',' pts','점'),full=title+' '+award.score+unit;
     $('ribbonName').textContent=title;$('unit').textContent=unit;$('awardText').textContent=full;
     $('award').dataset.kind=award.kind;
     label('stage','左右に動かして回す','Drag to rotate','밀어서 돌리기');
     txt('repeat','もう一度','Play again','다시 하기');txt('shareLabel','に共有','Share','공유');
     label('share','Xに共有','Share on X','X에 공유');
     let share=new URL('https://x.com/intent/tweet');
     share.searchParams.set('text',tr('キャベツを切って、ごま油を回しかけて、塩こんぶキャベツの完成！','From chopping to tossing, my salted kombu salad!','직접 만든 소금 다시마 양배추 무침!')+'\n'+full+'\n#KoyoTap');
     share.searchParams.set('url',location.origin+location.pathname);$('share').href=share.href;
     txt('concept','PRデモ','PR demo','광고 예시');txt('product','レシピを見る','Recipe (JP)','레시피 보기 (일본어)');
     label('offer','くらこんのレシピを見る','View recipe in Japanese','일본어 레시피 보기');
     label('clip','塩こんぶキャベツの紹介見本','Kombu salad demo','다시마 양배추 무침 예시');
     label('ad','PRデモ','PR demo','광고 예시');videoUI()
   }
   resizeNeeded=true;request()
 }
 $('lang').onchange=e=>{lang=e.target.value;save('lang',lang);ui()};
 $('sound').onclick=()=>{muted=!muted;save('sfx',muted?'off':'on');if(muted)silent();else unlock();ui()};
 document.addEventListener('pointerdown',e=>{if(!$('settings').contains(e.target))$('settings').open=false;unlock()},true);
 function measure(){
   resizeNeeded=false;
   const width=stage.clientWidth,height=stage.clientHeight,wide=width>=height*1.2;
   const dock=$('dock').getBoundingClientRect(),done=phase==='result';
   let cx=width*.5,cy=height*.475,r=min(width*.461,(dock.top-8)*.48);
   if(wide){
     cx=dock.left*.565;cy=height*.51;r=min(dock.left*.405,height*.485);
   }
   if(done){
     if(wide)cx=dock.left*.51;
     document.body.style.setProperty('--hero-x',cx+'px');
     const top=$('award').getBoundingClientRect().bottom+4,bottom=wide?height-5:dock.top-4;
     cy=(top+bottom)/2;
     r=max(20,min((bottom-top)*.47,(wide?dock.left:width)*.439));
   }else if(!wide){cy=dock.top*.515}
   document.body.style.setProperty('--hero-y',cy+'px');
   if(phase==='cut'){
     r=min(width*.457,(wide?height:(dock.top-10))*.511);
     if(wide)r=min(r,dock.left*.393)
   }
   art.resize(width,height);
   const d=min(2,devicePixelRatio||1);
   fx.width=Math.round(width*d);fx.height=Math.round(height*d);pen.setTransform(d,0,0,d,0,0);
   view={width,height,cx,cy,r}
 }
 function request(){if(!frameId&&!document.hidden&&art)frameId=requestAnimationFrame(frame)}
 // Original result particles. The food stays clear in the center.
 function glitter(age){
   const {width,height,cx,cy,r}=view;pen.clearRect(0,0,width,height);
   if(low.matches||age>3.8)return;
   const colors=['#fff5c1','#ffaf14','#ff5727','#f8da36','#fffefa'];
   for(let i=0;i<102;i++){
     const u=(age-(i%3===0?1.7:0)-(i%13)*.025)/1.85;
     if(u<=0||u>=1)continue;
     let a=i*2.39996,dist=r*(.82+(.74+.48*sin(i*8))*(1-(1-u)**3));
     let x=cx+cos(a)*dist,y=cy+sin(a)*dist*.72-r*1.34*u+r*2.07*u*u;
     if(hypot(x-cx,y-cy)<r*.8)continue;
     let k=max(3,min(width,height)*.013);
     pen.save();pen.translate(x,y);pen.rotate(i+u*8);pen.globalAlpha=min(1,4*(1-u))*min(1,u*12);pen.fillStyle=colors[i%5];
     if(i%4===0){
       pen.beginPath();
       for(let j=0;j<8;j++){let d=j%2?.32:1.78;pen.lineTo(cos(j*PI/4)*k*d,sin(j*PI/4)*k*d)}
       pen.fill()
     }else pen.fillRect(-k,-.44*k,2*k,k*cos(i+u*12));pen.restore()
   }
 }
 function frame(now){
   frameId=0;
   if(resizeNeeded)measure();
   let pitch=1.095,camYaw=0;
   if(phase==='cut'){
     pitch=1.33;
     const t=low.matches?1:M.clamp((now-cutAt)/295);
     art.prep.bladeAt(blade,t,!recipe.cuts&&!pointer&&!keyboard);
     if(t<1)request()
   }
   if(phase==='oil'){
     const moving=now-lastOil<115;
     art.prep.pour(oilPoint,moving);if(moving)request();
   }
   if(phase==='seed'){
     const t=low.matches?1:M.clamp((now-seedAt)/344);
     if(!keyboard&&t>.55)spoon=R.sweep((now-began)*.001,low.matches);
     const p={x:spoon.x,z:seedAim};
     art.prep.spoonAt(p,Math.sin(PI*t));
     const falling=art.prep.rain(recipe,low.matches?Infinity:now);
     if((!low.matches&&!keyboard)||falling||t<1)request();
   }
   if(flight){
     const {time,force}=flight;
     const t=low.matches?1:M.clamp((now-time)/(force?650:420));
     if(!flight.sounded&&t>=(force?.035:.39)){
       flight.sounded=true;cue('rustle'+(force?1+(turn-1)%3:0),force?.49+.29*force.power:.48,force?.91+.14*force.power:1.13)
     }
     art.move(t,turn,force,origin);
     if(force)art.prep.carryOil(recipe,t,turn);
     if(t>=1){
       flight=null;
       if(queuedMove){const move=queuedMove;queuedMove=null;toss(move)}else ui()
     }else request()
   }
   if(phase==='place'&&pointer)art.aim(origin);
   if(phase==='result'){
     const age=max(0,(now-started)*.001);
     const p=low.matches?1:M.clamp(age/2.42);
     if(!manual)yaw=PI*2*(1-(1-p)**1.85);
     camYaw=yaw;
     pitch=manual?1.20:1.095+.105*p-.54*sin(p*PI);
     const pct=low.matches?1:M.clamp((age-.23)/1.55);
     const score=pct>=1?award.score:Math.floor(award.score*(1-(1-pct)**1.6));
     if($('points').textContent!==String(score))$('points').textContent=score;
     if(!won&&pct>=1){won=true;cue('win',.29)}
     if(!played&&!low.matches&&age>=2.43)toggleVideo();
     glitter(age);
     if(!low.matches&&age<3.86)request()
   }
   art.draw(view,camYaw,pitch)
 }
 function drop(){
   strips=M.place(origin.x,origin.z);art.prepare(strips,0);flight={time:performance.now(),force:null};ui()
 }
 function toss(force){
   if(!force||phase!=='toss'){ui();return}
   if(flight){queuedMove=force;return}
   strips=R.toss(recipe,strips,force,turn);turn++;art.prepare(strips,turn);flight={time:performance.now(),force};ui()
 }
 function cut(line){
   const changed=R.slice(recipe.pieces,line);
   if(recipe.pieces!==changed){
     recipe.pieces=changed;recipe.cuts++;art.prep.boardLeaves(changed);
     cue(recipe.cuts%2?'cut1':'cut2',.59,.95+.018*(recipe.cuts%6));cutAt=performance.now()
   }
   blade=line;ui()
 }
 function drizzle(point){
   if(!point)return;
   oilPoint=point;
   const next=R.drizzle(recipe,pointer?.prev,point);
   if(next){
     if(pointer)pointer.prev=next;
     lastOil=performance.now();flow();art.prep.oilTrace(recipe);request()
   }
 }
 function oilAt(x,y){
   const p={x:(x-view.cx)/view.r,z:((y-view.cy)/view.r+.075)/.89};
   if(hypot(p.x,p.z)>.9){pointer.prev=null;endFlow();lastOil=-1e6;request();return}
   drizzle(M.circle(p.x,p.z,.82))
 }
 function seeds(point){
   const now=performance.now(),p=M.circle(point.x,point.z,.701);
   seedAt=now;seedAim=p.z;spoon=p;
   R.sprinkle(recipe,p,low.matches?now-500:now);cue('sprinkle',.69,1-(recipe.burst%4)*.036);
   request()
 }
 function stop(){
   if(!pointer)return;
   if(phase==='cut')blade=pointer.oldBlade;
   if(phase==='oil'){endFlow();lastOil=-1e6}
   if(phase==='place'){
     origin=pointer.old;
     if(strips){art.move(1,0,null,origin);art.rest(strips,turn)}else art.aim(origin)
   }
   $('table').style.translate='';pointer=null;ui()
 }
 function aimAt(e){
   origin=art.point(e.clientX,e.clientY);art.aim(origin);request()
 }
 stage.addEventListener('pointerdown',e=>{
   if(pointer||!view||(flight&&phase!=='toss')||fault||e.button!==0)return;
   keyboard=false;
   pointer={id:e.pointerId,x:e.clientX,y:e.clientY,old:origin,startYaw:yaw,oldBlade:blade};
   stage.setPointerCapture(e.pointerId);
   if(phase==='cut'){
     pointer.first=art.prep.boardPoint(view,e.clientX,e.clientY);
     blade=R.blade(pointer.first,pointer.first);request()
   }
   if(phase==='oil')oilAt(e.clientX,e.clientY);
   if(phase==='seed'){
     const aim=art.point(e.clientX,e.clientY);
     seeds({x:low.matches?aim.x:spoon.x,z:aim.z});
   }
   if(phase==='place')aimAt(e);
   if(phase==='result'){manual=true;request()}
   next.disabled=true
 });
 stage.addEventListener('pointermove',e=>{
   if(pointer?.id!==e.pointerId)return;
   const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
   if(phase==='cut'){blade=R.blade(pointer.first,art.prep.boardPoint(view,e.clientX,e.clientY));request();return}
   if(phase==='oil'){oilAt(e.clientX,e.clientY);return}
   if(phase==='place'){origin=art.point(e.clientX,e.clientY);request();return}
   if(phase==='toss'){
     $('table').style.translate=M.clamp(dx*.08,-10,10)+'px '+M.clamp(dy*.08,-10,10)+'px';
     return
   }
   if(phase==='result')yaw=pointer.startYaw-dx/view.r*2.1;
   request()
 });
 stage.addEventListener('pointerup',e=>{
   if(pointer?.id!==e.pointerId)return;
   const {x,y,first}=pointer;
   if(phase==='oil'){oilAt(e.clientX,e.clientY);endFlow();lastOil=-1e6}
   pointer=null;$('table').style.translate='';
   if(phase==='cut'){cut(R.blade(first,art.prep.boardPoint(view,e.clientX,e.clientY)));return}
   if(phase==='oil'||phase==='seed'){ui();return}
   if(phase==='place'){aimAt(e);drop()}
   else if(phase==='toss'){toss(M.gesture(e.clientX-x,e.clientY-y,view.r));request()}
 });
 for(const name of ['pointercancel','lostpointercapture'])stage.addEventListener(name,e=>{if(pointer?.id===e.pointerId)stop()});
 stage.oncontextmenu=e=>e.preventDefault();
 stage.onkeydown=e=>{
   if(!view||pointer||(flight&&phase!=='toss')||fault)return;
   const dirs={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},dir=dirs[e.key];
   if(!dir&&e.key!==' '&&e.key!=='Enter')return;
   e.preventDefault();unlock();if(e.repeat&&phase!=='result')return;
   keyboard=true;
   if(phase==='cut'){
     if(dir){
       const {x,z}=blade;
       const a={x:M.clamp(x+dir[0]*.135,-.77,.77),z:M.clamp(z+dir[1]*.112,-.5,.5)};
       blade=dir[0]?R.blade(a,a):R.blade({...a,x:-.5},{...a,x:.5});request()
     }else cut(blade.nx===undefined?R.blade(blade,blade):blade)
   }else if(phase==='oil'){
     if(dir)oilPoint=M.circle(oilPoint.x+dir[0]*.16,oilPoint.z+dir[1]*.16,.78);
     drizzle(oilPoint);ui()
   }else if(phase==='seed'){
     if(dir){
       spoon=M.circle(spoon.x+dir[0]*.21,seedAim+dir[1]*.21,.69);seedAim=spoon.z;request()
     }else{seeds({x:spoon.x,z:seedAim});ui()}
   }else if(phase==='place'){
     if(dir){strips=null;origin=M.circle(origin.x+dir[0]*.12,origin.z+dir[1]*.12,.67);art.aim(origin);ui()}
     else drop()
   }else if(phase==='toss'){
     let [x,z]=dir||[turn%2?-1:1,0];toss(M.gesture(x*.76,z*.76,1))
   }else{manual=true;yaw+=(dir?.[0]||1)*.18;request()}
 };
 next.onclick=()=>{
   if(!canAdvance())return;
   endFlow();unlock();cue('tap',.32);
   phase=steps[steps.indexOf(phase)+1];
   if(phase==='place')art.aim(origin);
   if(phase==='seed'){began=performance.now();seedAt=-1e6;spoon={x:0,z:0};seedAim=0;keyboard=false}
   art.prep.mode(phase,recipe);
   if(phase!=='result'){ui();stage.focus({preventScroll:true});return}
   art.prep.rain(recipe,Infinity);
   award=R.judge(recipe,strips);started=performance.now();manual=played=won=false;yaw=0;
   if(!videoFailed){clip.preload='auto';clip.muted=true}
   $('points').textContent='0';ui()
 };
 $('again').onclick=()=>{
   if(phase!=='result')return;
   clip.pause();if(clip.readyState>0)clip.currentTime=0;
   silent();queuedMove=pointer=flight=award=strips=null;phase='cut';turn=0;recipe=R.fresh();
   blade={x:.12,z:0,angle:.63};cutAt=lastOil=seedAt=-1e6;keyboard=false;
   oilPoint={x:.24,z:-.16};origin={x:0,z:.095};yaw=0;
   art.reset();art.prep.reset(recipe);ui();stage.focus({preventScroll:true})
 };
 function suspend(){queuedMove=null;stop();silent();clip.pause();if(phase==='result'){played=true;won=true}}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();else request()});
 window.addEventListener('blur',suspend);
 window.addEventListener('pagehide',suspend);
 window.addEventListener('pageshow',request);
 window.addEventListener('resize',()=>{stop();resizeNeeded=true;request()});
 if(window.ResizeObserver){
   const ro=new ResizeObserver(()=>{resizeNeeded=true;request()});
   ro.observe($('dock'));ro.observe($('award'));ro.observe(stage)
 }
 try{art=makeBowl($('table'),request);art.prep.reset(recipe)}catch(e){fault=true;console.error(e)}
 ui()
})();
