'use strict';
(()=>{
 const $=id=>document.getElementById(id),stage=$('stage'),clip=$('clip'),next=$('nextStep');
 const M=Grill,low=matchMedia('(prefers-reduced-motion: reduce)'),params=new URLSearchParams(location.search);
 const {sin,cos,PI,min,max,hypot}=Math;
 const read=k=>{try{return localStorage.getItem('kt.grill.'+k)}catch{return null}};
 function save(k,v){try{localStorage.setItem('kt.grill.'+k,v)}catch{}}
 const langs=['ja','en','ko'];
 let lang=[params.get('lang'),read('lang'),navigator.language.split('-')[0],'ja'].find(l=>langs.includes(l));
 const tr=(...a)=>a[langs.indexOf(lang)],txt=(id,...a)=>$(id).textContent=tr(...a);
 const label=(id,...a)=>$(id).setAttribute('aria-label',tr(...a));

 const titles={legend:['伝説の焼き師','Grill Legend','전설의 고기왕'],master:['炭火の達人','Grill Master','숯불의 달인'],fresh:['焼肉奉行','Grill Boss','고기 대장'],rookie:['見習い焼き師','Rookie Cook','초보 요리사'],coal:['炭火の化身','Char Champ','불꽃의 화신']};
 let muted=params.has('quiet')||read('sfx')==='off',ctx,buffers={},voices=new Set();
 function unlock(){
   if(muted)return;
   try{
     if(!ctx){
       ctx=new (window.AudioContext||window.webkitAudioContext)();
       for(let file of ['fire','tongs','drizzle','sprinkle','tap','win']){
         fetch(file+'.wav').then(r=>r.arrayBuffer()).then(x=>ctx.decodeAudioData(x)).then(b=>buffers[file]=b).catch(()=>{})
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

 let frying;
 function hush(){
   if(frying){const {v,g}=frying;frying=null;g.gain.setTargetAtTime(0,ctx.currentTime,.034);v.stop(ctx.currentTime+.17)}
 }
 function fire(n){
   if(!n||muted||document.hidden||$('settings').open||!document.hasFocus()){hush();return}
   if(ctx?.state!=='running'||!buffers.fire)return;
   if(!frying){
     const v=ctx.createBufferSource(),g=ctx.createGain();v.buffer=buffers.fire;v.loop=true;
     g.gain.value=0;v.connect(g).connect(ctx.destination);v.onended=()=>{v.disconnect();g.disconnect()};v.start();frying={v,g}
   }
   frying.g.gain.setTargetAtTime(.25+n*.063,ctx.currentTime,.15)
 }
 function silent(){hush();endFlow();for(const v of voices)v.stop();voices.clear()}
 let split=false,art,view,phase='place',step=0,pointer=null,list=M.fresh(),prev=0;
 let award=null,started=0,yaw=0,manual=false,videoFailed=false,played=false,won=false,fault=false;
 let frameId=0,resizeNeeded=true;
 const fx=$('burst'),pen=fx.getContext('2d'),steps=['place','grill','plate','sauce','green','result'];
 const hints=[
   ['お肉を網へ','Put beef on the grill','고기를 올려요'],
   ['タップで返す・両面焼いて白皿へ','Flip and sear both sides','탭해 양면을 굽고 흰 접시로'],
   ['お皿に盛る','Arrange on the plate','접시에 담아요'],
   ['なぞってタレをかける','Drag to drizzle sauce','소스를 뿌려요'],
   ['ねぎとごまを散らす','Scatter scallions & sesame','파와 깨를 뿌려요']
 ];
 let aim={p:{x:.29,z:-.19},when:-Infinity,height:0},lastSound=-1e4;
 function canAdvance(){
    if(pointer||fault)return false;
    if(step===0||step===2)return list.some(b=>b.active);
    if(step===1)return list.some(M.ready);
    return step<5&&aim.when!==-Infinity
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
   const done=phase==='result';
   document.body.dataset.phase=phase;document.documentElement.lang=$('lang').value=lang;
   document.title=tr('網の上、全部いま！','All Six on Fire!','한 번에 여섯 점!')+' | KoyoTap';
   $('actions').hidden=done||fault;
   $('award').hidden=$('resultActions').hidden=$('again').hidden=$('share').hidden=$('ad').hidden=!done;
   next.disabled=!canAdvance();
   $('head').hidden=done;
   txt('nextLabel','次へ','Next','다음');
   label('sound','効果音','Sound','효과음');$('sound').setAttribute('aria-pressed',String(!muted));
   label('settingsBtn','設定','Settings','설정');
   if(fault){$('head').hidden=false;txt('hint','3D表示にはWebGLが必要です','Enable WebGL to play','WebGL을 켜 주세요');return}
   if(!done){
     txt('hint',...hints[step]);label('stage',...hints[step]);
   }else{
     let title=tr(...titles[award.kind]),unit=tr('点',' pts','점'),full=title+' '+award.score+unit;
     $('ribbonName').textContent=title;$('unit').textContent=unit;$('awardText').textContent=full;
     $('award').dataset.kind=award.kind;
     label('stage','左右に動かして回す','Drag to rotate','밀어서 돌리기');
     txt('repeat','もう一度','Play again','다시 하기');txt('shareLabel','に共有','Share','공유');
     label('share','Xに共有','Share on X','X에 공유');
     let share=new URL('https://x.com/intent/tweet');
     share.searchParams.set('text',tr('焼肉、こんな焼き加減になりました！','How did I do on the grill?','오늘의 고기 굽기 결과!')+'\n'+full+'\n#KoyoTap');
     share.searchParams.set('url',location.origin+location.pathname);$('share').href=share.href;
     txt('concept','PRデモ','PR demo','광고 예시');txt('product','食べ放題を見る','Menu (JP)','메뉴 보기 (일본어)');
     label('offer','焼肉ぐりぐり家の食べ放題を見る','View the menu in Japanese','일본어 메뉴 보기');
     label('clip','焼肉ぐりぐり家の紹介見本','Yakiniku demo in Japanese','야키니쿠 광고 예시');
     label('ad','PRデモ','PR demo','광고 예시');videoUI()
   }
   resizeNeeded=true;request()
 }
 $('lang').onchange=e=>{lang=e.target.value;save('lang',lang);ui()};
 $('sound').onclick=()=>{muted=!muted;save('sfx',muted?'off':'on');if(muted)silent();else unlock();ui()};
 document.addEventListener('pointerdown',e=>{if(!$('settings').contains(e.target))$('settings').open=false;unlock()},true);

 let pitch=1;
 function measure(){
   resizeNeeded=false;
   pitch=step<=1?1.008:step===2?1.055:1.17;
   const width=stage.clientWidth,height=stage.clientHeight,wide=width>=height*1.2;
   const dock=$('dock').getBoundingClientRect(),top=$('head').getBoundingClientRect().bottom+6;
   let cx=width*.5,cy,r,tx=0,tz=0;
   if(step===5){
     if(wide)cx=dock.left*.51;
     document.body.style.setProperty('--hero-x',cx+'px');
     const edge=$('award').getBoundingClientRect().bottom+4,bottom=wide?height-5:dock.top-4;
     cy=(edge+bottom)/2;
     r=max(20,min((bottom-edge)*.492,(wide?dock.left:width)*.464));
   }else if(step<3&&!wide){
     const room=dock.top-top-7;
     r=min(width*.482,room/3.012);
     const extra=room-3.012*r;
     cy=top+.925*r+extra*.285;
     tz=(1.535+extra*.326/r)/sin(pitch);
   }else if(step<3){
     cx=width*.265;r=min(width*.218,(height-top-12)*.48);cy=(height+top)*.5;
     tx=(width*.755-cx)/r;tz=(dock.top/2+10-cy)/r/sin(pitch);
   }else{
     cx=wide?width*.5:cx;cy=wide?(top+height)*.5:(dock.top+top)*.49;
     r=min(width*.477,(wide?height-top-8:dock.top-top-8)*.48);
     if(wide&&cx+r>dock.left)cx=min(cx,dock.left-r);
     if(wide&&cx<r+10){cx=width*.41;r=min(r,cx-15)}
   }
   document.body.style.setProperty('--hero-y',cy+'px');
   art.resize(width,height);
   const d=min(2,devicePixelRatio||1);
   fx.width=Math.round(width*d);fx.height=Math.round(height*d);pen.setTransform(d,0,0,d,0,0);
   view={width,height,cx,cy,r,tx,tz,wide,split};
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
 function sizzle(now){
   const {r,cx,cy}=view;pen.clearRect(0,0,view.width,view.height);
   for(const b of list)if(b.active&&pointer?.b!==b){
     const h=b.heat[1-b.face],x=cx+r*b.x,y=cy+r*(b.z*sin(pitch)-.128*cos(pitch));
     const good=h>.8&&h<1.26;
     if(!low.matches){
       for(let k=0;k<5;k++){
         const age=(now*.00068+.2*k+b.id*.17)%1;
         const px=x+r*(.25*cos(k*1.87+b.id)+.052*sin(11*age+k)),py=y-r*(.04+.41*age);
         const radius=r*(.035+.117*age);
         const fog=pen.createRadialGradient(px,py,.1,px,py,radius);
         const color=h>1.45?'42,25,19':'255,242,206';
         fog.addColorStop(0,'rgba('+color+','+((h>1.45?.62:.24)*sin(PI*age))+')');
         fog.addColorStop(1,'rgba('+color+',0)');pen.fillStyle=fog;pen.fillRect(px-radius,py-radius,2*radius,2*radius)
       }
     }
     if(good){
       const t=low.matches?1:.7+.26*cos(now*.01+b.id);
       pen.save();pen.fillStyle='#fff7b8';pen.shadowColor='#ffb101';pen.shadowBlur=12;
       pen.translate(x+r*.196,y-r*.143);pen.beginPath();
       for(let j=0;j<8;j++){let d=(j%2?.014:.083)*t*r;pen.lineTo(cos(j*PI/4)*d,sin(j*PI/4)*d)}
       pen.fill();pen.restore()
     }
   }
 }
 function frame(now){
   frameId=0;
   if(resizeNeeded)measure();
   const dt=prev?M.clamp((now-prev)*.001,0,.33):0;prev=now;
   let tilt=pitch;
   if(step===1){
     if(document.hasFocus()&&!$('settings').open)M.cook(list,dt,pointer?.b);
     // A very early flip can leave the upper face untouched by the grate.
     const early=list.some(b=>b.active&&b.turns&&b.heat[b.face]<.22&&b.heat[1-b.face]>.72);
     const line=early?tr('もう一度返して反対側も焼く','Flip again to sear the other side','한 번 더 뒤집어서 양면을 구워요'):tr(...hints[1]);
     if($('hint').textContent!==line){$('hint').textContent=line;stage.setAttribute('aria-label',line)}
     const block=!canAdvance();
     if(next.disabled!==block)next.disabled=block;
     fire(list.filter(b=>b.active&&pointer?.b!==b).length);
     sizzle(now)
   }else if(step!==5)pen.clearRect(0,0,view.width,view.height);
   if(phase==='result'){
     const age=max(0,(now-started)*.001);
     const p=low.matches?1:M.clamp(age/2.42);
     if(!manual)yaw=PI*2*(1-(1-p)**1.85);

     tilt=manual?1.035:1.09-.055*p-.58*sin(p*PI);
     const pct=low.matches?1:M.clamp((age-.23)/1.55);
     const score=pct>=1?award.score:Math.floor(award.score*(1-(1-pct)**1.6));
     if($('points').textContent!==String(score))$('points').textContent=score;
     if(!won&&pct>=1){won=true;cue('win',.29)}
     if(!played&&age>=(low.matches?.1:2.43))toggleVideo();
     glitter(age);
     if(!low.matches&&age<3.86)request()
   }

   if(art.draw(view,list,step,pointer,aim,now,tilt,yaw,low.matches))request()
 }
 function point(e){
   return {x:(e.clientX-view.cx)/view.r,z:((e.clientY-view.cy)/view.r+.085*cos(pitch))/sin(pitch)}
 }
 function hit(p){
   let found=null,d=.32;
   for(const b of list){
     if(step===2&&!b.used)continue;
     const v=M.at(b,view),dx=v.x-p.x,dz=v.z-p.z-b.y/Math.tan(pitch);
     let dist=hypot(dx,dz*1.22);
     if(!b.active&&!M.insideTray(p,view,b.used))continue;
     if(M.contains(v,{x:p.x,z:p.z+b.y/Math.tan(pitch)},1.125))dist=min(.14,dist)-b.layer*.00001;
     if(dist<d){found=b;d=dist}
   }
   return found
 }
 function act(b,to){
   const old=M.at(b,view);let flip=false;
   b.flight={x:to?to.x:old.x,z:to?to.z:old.z,a:old.a,size:old.scale||1,y:to?.178:(b.active?b.y:0),t:performance.now(),flip:false};
   if(to){
     if(hypot(to.x,to.z)<1.09){
       let a=b.active?b.a:.11*sin(b.id*2.4);
       if(step===2&&hypot(to.x,to.z)>.22)a=Math.atan2(to.x,-to.z);
       M.move(list,b,{...to,a},step===2)
     }else if(M.insideTray(to,view,step!==0))M.takeOff(list,b,step);
   }else if(!b.active)M.move(list,b,M.spot(list,b,step===2),step===2);
   else if(step===1){M.turn(b);flip=true}
   else if(step===2){b.a+=PI/8;M.move(list,b,b,true)}
   else M.takeOff(list,b,step);
   b.flight.flip=flip;
   cue('tongs',.31,.88+Math.random()*.29);
   next.disabled=!canAdvance();request()
 }
 function garnish(p){
   const now=performance.now();
   if(hypot(p.x,p.z)>1.08){if(pointer)pointer.prev=null;return}
   const q=M.circle(p.x,p.z,.91),old=pointer?.prev||q;
   const dist=hypot(q.x-old.x,q.z-old.z);
   if(step===3){
     let n=max(1,Math.ceil(dist/.017));
     for(let j=1;j<=n;j++){
       aim.height=art.drip(list,{x:old.x+(q.x-old.x)*j/n,z:old.z+(q.z-old.z)*j/n})
     }flow()
   }else{
     if(pointer?.prev&&dist<.065&&now-aim.when<90)return;
     const n=max(1,Math.ceil(dist/.13));
     for(let j=1;j<=n;j++)art.sprinkle(list,{x:old.x+(q.x-old.x)*j/n,z:old.z+(q.z-old.z)*j/n},now);
     if(now-lastSound>=93){cue('sprinkle',.38,.89+Math.random()*.19);lastSound=now}
   }
   aim.p=q;aim.when=now;
   if(pointer)pointer.prev=q;
   next.disabled=!canAdvance();request()
 }
 function stop(){pointer=null;endFlow();next.disabled=!canAdvance();request()}
 stage.addEventListener('pointerdown',e=>{
   if(fault||!view||pointer||e.button!==0)return;
   const p=point(e),b=step<3?hit(p):null;
   stage.focus({preventScroll:true});stage.setPointerCapture(e.pointerId);
   pointer={id:e.pointerId,x:e.clientX,y:e.clientY,startYaw:yaw,b,p};
   if(step===3||step===4)garnish(p);
   if(step===5)manual=true;
   next.disabled=true;request()
 });
 stage.addEventListener('pointermove',e=>{
   if(pointer?.id!==e.pointerId)return;
   const p=point(e);pointer.p=p;
   if(step===3||step===4)garnish(p);
   if(step===5)yaw=pointer.startYaw-(e.clientX-pointer.x)/view.r*2.1;
   request()
 });
 stage.addEventListener('pointerup',e=>{
   if(pointer?.id!==e.pointerId)return;
   let {b,x,y}=pointer,p=point(e),drag=hypot(e.clientX-x,e.clientY-y)>9;
   if((step===3||step===4)&&drag)garnish(p);
   pointer=null;
   if(b)act(b,drag?p:null);
   else if((step===0||step===2)&&hypot(p.x,p.z)<.91){
     let o=list.find(o=>!o.active&&(step===0||o.used));if(o)act(o,p)
   }
   stop()
 });
 for(const name of ['pointercancel','lostpointercapture'])stage.addEventListener(name,e=>{if(pointer?.id===e.pointerId)stop()});
 stage.oncontextmenu=e=>e.preventDefault();
 stage.onkeydown=e=>{
   if(!view||pointer||fault)return;
   const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
   const id=Number(e.key)-1;
   if(!dir&&e.key!==' '&&e.key!=='Enter'&&!list[id])return;
   e.preventDefault();unlock();if(e.repeat&&step<3)return;
   if(step<3){
     const valid=b=>step!==2||b.used;
     const b=list[id]||list.find(b=>valid(b)&&(step===1?b.active&&!b.turns:!b.active))||list.find(valid);
     if(b&&valid(b))act(b,e.shiftKey&&b.active?M.tray(b,view,step!==0):null)
   }else if(step<5){
     const p=aim.p;
     garnish(dir?M.circle(p.x+dir[0]*.13,p.z+dir[1]*.13,.87):list[id]?.active?list[id]:p)
   }else{manual=true;yaw+=.19*(dir?.[0]||1);request()}
 };
 next.onclick=()=>{
   if(!canAdvance())return;
   hush();endFlow();unlock();cue('tap',.32);
   phase=steps[++step];prev=0;
   aim={p:{x:.29,z:-.19},when:-Infinity,height:0};
   for(const b of list)b.flight=null;
   split=step===1&&list.some(b=>!b.active);
   if(step===1)for(const b of list)b.used=b.active;
   if(step===2)M.startPlating(list);
   if(step===5){
     award=M.judge(list);started=performance.now();manual=played=won=false;yaw=0;
     if(!videoFailed){clip.preload='auto';clip.muted=true}
     $('points').textContent='0'
   }
   ui();stage.focus({preventScroll:true})
 };
 $('again').onclick=()=>{
   clip.pause();if(clip.readyState>0)clip.currentTime=0;
   silent();pointer=award=null;phase='place';step=0;list=M.fresh();yaw=0;split=false;
   art.reset();ui();stage.focus({preventScroll:true})
 };
 function suspend(){stop();prev=0;silent();clip.pause();if(phase==='result'){played=true;won=true}}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();else request()});
 window.addEventListener('focus',request);
 window.addEventListener('blur',suspend);
 window.addEventListener('pagehide',suspend);
 window.addEventListener('pageshow',request);
 window.addEventListener('resize',()=>{stop();resizeNeeded=true;request()});
 if(window.ResizeObserver){
   const ro=new ResizeObserver(()=>{resizeNeeded=true;request()});
   ro.observe($('dock'));ro.observe($('award'));ro.observe(stage)
 }
 try{art=makeGrill($('table'),request)}catch(e){fault=true;console.error(e)}
 ui()
})();
