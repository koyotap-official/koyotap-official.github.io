'use strict';
(()=>{
 const $=id=>document.getElementById(id),stage=$('stage'),clip=$('clip');
 const P=Packing,low=matchMedia('(prefers-reduced-motion: reduce)'),params=new URLSearchParams(location.search);
 const {sin,cos,PI,min,max,hypot}=Math;
 const read=k=>{try{return localStorage.getItem('kt.freezer.'+k)}catch{return null}};
 function save(k,v){try{localStorage.setItem('kt.freezer.'+k,v)}catch{}}
 const langs=['ja','en','ko'];
 let lang=[params.get('lang'),read('lang'),navigator.language.split('-')[0],'ja'].find(l=>langs.includes(l));
 const tr=(...a)=>a[langs.indexOf(lang)],txt=(id,...a)=>$(id).textContent=tr(...a);
 const label=(id,...a)=>$(id).setAttribute('aria-label',tr(...a));
 const titles={legend:['伝説の収納王','Freezer Legend','전설의 수납왕'],master:['すき間の達人','Space Saver','공간의 달인'],fresh:['ぴったり名人','Perfect Fit','빈틈없는 정리왕'],rookie:['粘りの収納術','Made It Fit','끈기의 정리왕']};
 let muted=params.has('quiet')||read('sfx')==='off',ctx,buffers={},voices=new Set();
 function unlock(){
   if(muted)return;
   try{
     if(!ctx){
       ctx=new (window.AudioContext||window.webkitAudioContext)();
       for(let file of ['spin','tap','slide','bump','lock','win']){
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
 function silent(){for(const v of voices)v.stop();voices.clear()}
 let state=P.fresh(),phase='play',art,view,drag=null,frameId=0,resizeNeeded=true;
 let started=0,blocked=0,attempt=null,selected=null,manual=false,yaw=0,played=false,won=false,award=null,videoFailed=false;
 let assets=0,fault=false,last=0,pose=[],slide=0,emphasis=0,feedback='',expires=0,hasRotated=false;
 const fx=$('burst'),pen=fx.getContext('2d'),now=()=>performance.now();
 const ready=()=>P.blockers(state).length===0;
 const names=[['お弁当','Meal','도시락'],['枝豆','Edamame','풋콩'],['ブルーベリー','Berries','블루베리'],['アイス','Ice pops','아이스바'],['保冷剤','Ice pack','아이스팩'],['鮭','Salmon','연어']];
 function textTip(){
   const cue=feedback&&now()<expires?feedback:
    ready()?tr('取っ手を上へ','Slide handle up','손잡이를 위로'):
    selected!==null?tr(...names[selected]):
    !hasRotated?tr('タップで回転','Tap to turn','탭해서 회전'):tr('動かして収納','Drag to pack','끌어서 정리');
   if($('tip').textContent!==cue)$('tip').textContent=cue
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
   document.title=tr('冷凍庫、あと一食！','One More Meal','냉동실에 한 끼 더')+' | KoyoTap';
   $('award').hidden=$('resultActions').hidden=$('again').hidden=$('share').hidden=$('ad').hidden=!done;
   label('sound','効果音','Sound','효과음');$('sound').setAttribute('aria-pressed',String(!muted));
   label('settingsBtn','設定','Settings','설정');
   if(fault){$('head').hidden=false;txt('hint','画面を再読み込みしてください','Please reload the page','페이지를 새로고침해 주세요');return}
   if(!done){
     label('stage','食品を動かしてお弁当を収納。タップで回転、取っ手を上へ。キーは数字1〜6で選択、矢印で移動、空白で回転、Enterで閉める。','Fit the meal. Tap to turn. Slide the handle up. Keys 1 to 6 select, arrows move, Space rotates, Enter closes.','음식을 옮겨 도시락을 넣어요. 탭해서 돌리고 손잡이를 위로 밀어요. 1~6 선택, 방향키 이동, 스페이스 회전, Enter 닫기.');
     textTip();
   }else{
     let title=tr(...titles[award.kind]),unit=tr('点',' pts','점'),full=title+' '+award.score+unit;
     $('ribbonName').textContent=title;$('unit').textContent=unit;$('awardText').textContent=full;
     $('award').dataset.kind=award.kind;
     label('stage','左右に動かして回す','Drag to rotate','밀어서 돌리기');
     txt('repeat','もう一度','Play again','다시 하기');txt('shareLabel','に共有','Share','공유');
     label('share','Xに共有','Share on X','X에 공유');
     let share=new URL('https://x.com/intent/tweet');
     share.searchParams.set('text',tr('冷凍庫、あと一食！最後のお弁当まで入った！','One more meal in my freezer!','냉동실에 도시락 한 끼 더!')+'\n'+full+'\n#KoyoTap');
     share.searchParams.set('url',location.origin+location.pathname);$('share').href=share.href;
     txt('concept','PRデモ','PR demo','광고 예시');txt('product','容器サイズを見る','Tray size (JP)','용기 크기 보기');
     label('offer','ナッシュ公式で容器サイズを見る','View tray size on nosh','나쉬 용기 크기 확인');
     label('clip','冷凍弁当の容器紹介見本','Frozen meal tray size demo','도시락 용기 소개 예시');
     label('ad','PRデモ','PR demo','광고 예시');videoUI()
   }
   resizeNeeded=true;request()
 }
 $('lang').onchange=e=>{lang=e.target.value;save('lang',lang);feedback='';ui()};
 $('sound').onclick=()=>{muted=!muted;save('sfx',muted?'off':'on');if(muted)silent();else{unlock();cue('tap',.42)}ui()};
 document.addEventListener('pointerdown',e=>{if(!$('settings').contains(e.target))$('settings').open=false;unlock()},true);
 function measure(){
   resizeNeeded=false;
   const width=stage.clientWidth,height=stage.clientHeight,done=phase==='result';
   const side=width>=height*(done?1.2:.93);
   const dock=$('dock').getBoundingClientRect();
   let k,cx,cy,restX,restZ;
   if(done){
     cx=(side?dock.left:width)*.5;
     document.body.style.setProperty('--hero-x',cx+'px');
     const top=$('award').getBoundingClientRect().bottom+4,bottom=side?height-7:dock.top-3;
     cy=(top+bottom)/2;
     k=min((bottom-top)/37.7,(side?dock.left:width)/31);
   }else{
     k=side?min(width/49,height/40.7):min(width/27.95,height/54.45);
     cx=width/2-(side?9.16*k:0);
     const top=side?(height-39.6*k)*.5+6.35*k:max(6.35*k,(height-46*k)*.56);
     cy=top+13*k;
     restX=side?35:12;
     restZ=side?14:(height-top+33*k)/2/k;
     $('tip').style.left=cx+2.7*k+'px';$('tip').style.top=top-4.55*k+'px'
   }
   document.body.style.setProperty('--hero-y',cy+'px');
   art.resize(width,height);
   const d=min(2,devicePixelRatio||1);
   fx.width=Math.round(width*d);fx.height=Math.round(height*d);pen.setTransform(d,0,0,d,0,0);
   view={width,height,cx,cy,k,r:k*15,restX,restZ,side}
 }
 const project=(x,y)=>{
   const u=12+(x-view.cx)/view.k,v=13+(y-view.cy)/view.k;
   const height=outside(u,v)?0:v>25.15?4.5:2.52;
   return {x:u,y:13+((v-13)+height*sin(.175))/cos(.175)}
 };
 function outside(x,y){return view.side?x>26:y>29}
 function locationOf(p){
   const m=P.mid(p);
   if(!p.out)return {x:m.x,z:m.y,scale:1};
   const two=state.items.filter(q=>q.out).length>1;
   const shift=two?(m.x<12?-6.6:6.6):0;
   const room=view.side?17:(view.restZ-33)*2-1.4;
   const scale=min(1,room/p.dy,(two?12.25:18)/max(p.dx,p.dy));
   return {x:view.restX+(view.side?0:shift),z:view.restZ+(view.side?shift:0),scale}
 }
 function request(){clearTimeout(restTimer);if(!frameId&&!document.hidden&&art)frameId=requestAnimationFrame(frame)}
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
 function outline(x,z,w,d,color,fill,thickness=2){
   const {cx,cy,k}=view;
   const y=(z-13)*cos(.175)-(outside(x,z)?0:2.54)*sin(.175);
   pen.beginPath();pen.roundRect(cx+(x-12-w/2)*k,cy+(y-d/2*cos(.175))*k,w*k,d*k*cos(.175),.42*k);
   if(fill){pen.fillStyle=fill;pen.fill()}
   pen.lineWidth=thickness;pen.strokeStyle=color;pen.stroke()
 }
 function emphasisFor(p,col){
   const v=locationOf(p);outline(v.x,v.z-28.6*(p.out?0:slide),p.dx*v.scale,p.dy*v.scale,col,null,3)
 }
 function overlay(t){
   pen.clearRect(0,0,view.width,view.height);
   const holding=drag?.p&&drag.moved;
   if(holding&&drag.preview&&!drag.preview.out){
     const p=drag.preview,c=P.mid(p),ok=P.clear(state,p);
     outline(c.x,c.y,p.dx,p.dy,ok?'#eafff5':'#ff9553',ok?'#30deaa5a':'#ff682d47',3);
   }
   if(holding)return;
   if(selected!==null)emphasisFor(state.items[selected],'#fff886');
   const blockedNow=t<blocked;
   for(const e of P.blockers(state)){
     if(!e.area){
       if(blockedNow)emphasisFor(e.p,'#ffb238')
     }else{
       const a=e.area;
       outline(a.x+a.w/2,a.y+a.h/2-28.6*slide,a.w,a.h,'#fff3be',blockedNow?'#ff4e25ac':'#ec540759',blockedNow?3:1.6);
       if(blockedNow)emphasisFor(e.p,'#ff7545')
     }
   }
   if(t<emphasis){
     pen.globalAlpha=P.clamp((emphasis-t)/480);
     outline(12,13,24,26,'#e9ffbe',null,3);pen.globalAlpha=1
   }
 }
 function frame(t){
   frameId=0;
   if(resizeNeeded)measure();
   const dt=min(.075,(t-last)/1000);last=t;
   const done=phase==='result',idle=low.matches;
   let shift=0,angle=0,tilt=0;
   if(!done){
     if(attempt){
       const a=attempt;
       const u=idle?1:P.clamp((t-a.at)/(a.ok?560:420));
       if(a.ok){
         slide=1-(1-a.start)*(1-u)**3;
         if(!a.click&&u>.58){cue('lock',.45,.9);a.click=true}
       }else{
         slide=(a.start+.029*sin(PI*u))*(1-u)**2;
         shift=.48*sin(u*PI*5)*(1-u);
       }
       if(u===1){
         attempt=null;slide=0;
         if(a.ok){finish();return}
       }
     }else if(!drag?.handle)slide*=idle?0:Math.exp(-21*dt)
   }
   const heights=P.depth(state);
   let moving=!!attempt||!!drag||slide>.0001;
   for(const p of state.items){
     const i=p.id,d=drag?.p===p&&drag.moved?drag:null;
     const v=locationOf(p);
     const dst={x:d?d.cx:v.x,z:d?d.cy:v.z,angle:p.q*PI/2,
       y:d?4.0:p.out?-3.08:.21+min(2.8,heights[i]*1.72),scale:d?1.035:v.scale,
       tilt:d?.038:0,bank:d?.04*P.clamp((d.cx-12)/8,-1,1):0};
     if(!pose[i]||idle||done)pose[i]={...dst};
     const o=pose[i];
     for(const k of Object.keys(dst)){
       const gap=dst[k]-o[k];
       if(Math.abs(gap)>.001)moving=true;
       const factor=d&&(k==='x'||k==='z')?1:1-Math.exp(-dt*(k==='angle'?19:26));
       o[k]+=factor*gap
     }
     o.out=p.out&& !d;
   }
   if(done){
     const age=max(0,(t-started)*.001),f=idle?1:P.clamp(age/2.35);
     if(!manual)yaw=PI*2*(1-(1-f)**2);
     angle=yaw;tilt=idle?.075:.14+.49*sin(PI*f);
     const zoom=idle?1:.82+.18*(1-(1-f)**2)-.116*sin(PI*f);
     const pct=idle?1:P.clamp((age-.18)/1.53);
     $('points').textContent=pct>=1?award.score:Math.floor(award.score*(1-(1-pct)**1.45));
     if(!won&&pct>=1){won=true;cue('win',.27)}
     if(!played&&!idle&&age>=2.35)toggleVideo();
     glitter(age);
     art.draw({...view,k:view.k*zoom},pose,0,0,0,angle,true,tilt,false);
     if(!idle&&age<3.86)request();return
   }
   art.draw(view,pose,slide,shift,idle?0:t*.001,0,false,.175,ready());
   overlay(t);textTip();
   if(moving||t<emphasis||t<blocked||t<expires)request();
   else if(!idle&&ready())restTimer=setTimeout(request,50)
 }
 let restTimer;
 function pointAt(x,y){
   for(const i of [...state.order].reverse()){
     const p=state.items[i],v=locationOf(p);
     if(Math.abs(v.x-x)<=p.dx*v.scale/2&&Math.abs(v.z-y)<=p.dy*v.scale/2)return p
   }
 }
 let movingByKey=null;
 function put(p,turned=false,byKey=false){
   const was=ready(),before=state.moves,ok=P.commit(state,p);
   // Arrow nudges while carrying the same item are one placement.
   if(byKey&&movingByKey===p.id)state.moves=before;
   if(!byKey)movingByKey=null;
   else if(ok&&state.moves>before)movingByKey=p.id;
   if(!ok){cue('bump',.42);notice(tr('中に戻してから','Move one inside','하나를 안으로'));return}
   if(turned)hasRotated=true;
   feedback='';
   if(!was&&ready()){
     cue('lock',.52,1.07);emphasis=now()+560;
   }else cue(turned?'spin':'tap',turned?.44:.57,.91+.048*(p.id%4));
   textTip();request()
 }
 function notice(txt){
   feedback=txt;expires=now()+1950;textTip();request()
 }
 function close(){
   if(attempt||phase!=='play')return;
   movingByKey=null;const ok=ready();
   attempt={ok,at:now(),start:slide};
   if(!ok){
     blocked=now()+1700;state.bumps++;
     cue('bump',.56,.81);notice(P.blockers(state).some(e=>e.area)?tr('重なっています','No stacking','겹쳤어요'):tr('まだ外に！','One still out!','밖에 남았어요'))
   }else{
     cue('slide',.56,.71);selected=null;feedback=''
   }
   request()
 }
 function finish(){
   award=P.award(state);if(!award)return;
   phase='result';started=now();won=played=manual=false;yaw=0;
   if(!videoFailed){clip.preload='auto';clip.muted=true}
   $('points').textContent='0';ui()
 }
 function stop(){drag=null;request()}
 stage.addEventListener('pointerdown',e=>{
   if(!view||drag||attempt||fault||assets<2||e.button!==0)return;
   const x=e.clientX,y=e.clientY,u=project(x,y),v={id:e.pointerId,x,y};
   selected=null;feedback='';blocked=0;
   if(phase==='result'){drag={...v,orbit:true,start:yaw};manual=true}
   else if(u.y>=26.35&&u.y<33.6&&u.x>-2&&u.x<26){
     drag={...v,handle:true};slide=0
   }else{
     const p=pointAt(u.x,u.y);
     if(!p){request();return}
     const c=locationOf(p);drag={...v,p,dx:c.x-u.x,dy:c.z-u.y}
   }
   stage.setPointerCapture(e.pointerId);request()
 });
 function move(e){
   const d=drag;if(!d||e.pointerId!==d.id)return;
   const x=e.clientX,y=e.clientY,dist=hypot(x-d.x,y-d.y);
   if(dist>max(5,.31*view.k))d.moved=true;
   if(d.orbit){yaw=d.start-(x-d.x)/view.r*2.4}
   else if(d.handle){
     const v=max(0,(d.y-y)/view.k);
     if(v>.7&&!d.sounded){cue('slide',.27,.91);d.sounded=true}
     slide=ready()?min(.96,v/27):min(.145,v/38)
   }else if(d.moved){
     const q=project(x,y);
     d.cx=q.x+d.dx;d.cy=q.y+d.dy;
     d.preview=P.place(state,d.p,d.cx,d.cy,d.p.q,outside(d.cx,d.cy));
   }
   request()
 }
 stage.addEventListener('pointermove',move);
 stage.addEventListener('pointerup',e=>{
   if(!drag||e.pointerId!==drag.id)return;
   move(e);const d=drag;drag=null;
   if(d.orbit){request();return}
   if(d.handle){if(d.y-e.clientY>max(12,view.k*1.28))close();else notice(tr('取っ手を上へ','Slide handle up','손잡이를 위로'));return}
   if(!d.moved)put(P.turn(state,d.p),true);
   else put(d.preview)
 });
 for(const name of ['pointercancel','lostpointercapture'])stage.addEventListener(name,e=>{if(drag?.id===e.pointerId)stop()});
 stage.oncontextmenu=e=>e.preventDefault();
 stage.onkeydown=e=>{
   if(assets<2||fault||attempt||drag)return;
   const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
   if(!dir&&!/^[1-6]$/.test(e.key)&&![' ','Enter','Backspace'].includes(e.key))return;
   e.preventDefault();unlock();
   if(phase==='result'){if(dir){manual=true;yaw+=dir[0]*.25;request()}return}
   if(e.key==='Enter'){if(!e.repeat)close();return}
   if(/^[1-6]$/.test(e.key)){selected=+e.key-1;movingByKey=null;feedback='';request();return}
   selected??=0;const p=state.items[selected],c=P.mid(p);
   if(e.key===' '){if(!e.repeat)put(P.turn(state,p),true)}
   else if(e.key==='Backspace')put(P.place(state,p,c.x,c.y,p.q,true));
   else{
     const x=p.out?12:c.x+dir[0],y=p.out?26-(p.dy/2):c.y+dir[1];
     if(!p.out&&y>26-p.dy/2)put(P.place(state,p,x,y,p.q,true));
     else put({...p,x:P.clamp(Math.round(x-p.dx/2),0,P.W-p.dx),y:P.clamp(Math.round(y-p.dy/2),0,P.H-p.dy),out:false},false,true)
   }
 };
 $('again').onclick=()=>{
   if(phase!=='result')return;
   clip.pause();if(clip.readyState>0)clip.currentTime=0;
   silent();state=P.fresh(state.round+1);pose=[];phase='play';
   award=drag=attempt=selected=null;
   emphasis=blocked=expires=slide=0;feedback='';hasRotated=false;
   art.rebuild(state);stage.focus({preventScroll:true});ui()
 };
 function suspend(){
   stop();clearTimeout(restTimer);silent();clip.pause();
   if(phase==='result'){played=true;won=true}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();else request()});
 window.addEventListener('blur',suspend);
 window.addEventListener('pagehide',suspend);
 window.addEventListener('pageshow',request);
 window.addEventListener('resize',()=>{stop();resizeNeeded=true;request()});
 if(window.ResizeObserver){
   const ro=new ResizeObserver(()=>{resizeNeeded=true;request()});
   ro.observe($('dock'));ro.observe($('award'));ro.observe(stage)
 }
 function failed(e){fault=true;console.error(e);ui()}
 try{
   art=makeFreezer($('table'),()=>{assets++;request()},failed);
   art.rebuild(state);
 }catch(e){failed(e)}
 ui()
})();
