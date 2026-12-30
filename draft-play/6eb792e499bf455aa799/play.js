'use strict';
(()=>{
 const $=id=>document.getElementById(id),M=Lacquer,box=$('case'),work=$('work'),tray=$('tray'),film=$('film'),fx=$('tools'),c=fx.getContext('2d');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const saved=k=>{try{return localStorage.getItem('kt.nail.'+k)}catch{}},save=(k,v)=>{try{localStorage.setItem('kt.nail.'+k,v)}catch{}};
 const langs=['ja','en','ko'];let lang=[new URLSearchParams(location.search).get('lang'),saved('lang'),navigator.language.slice(0,2),'ja'].find(x=>langs.includes(x));
 const t=(...v)=>v[langs.indexOf(lang)],txt=(k,...v)=>$(k).textContent=t(...v),label=(o,...v)=>o.setAttribute('aria-label',t(...v));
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

 const tr=str=>t(...str.split('|'));
 const stageTitles=['ベースコート|Base coat|베이스 코트','カラー|Color|컬러','トッピング|Decorate|꾸미기','トップコート|Top coat|탑 코트','傾けて撮影|Tilt to capture|기울여 촬영'];
 const surfaces=['シアー|Sheer|시어','マット|Matte|매트','グリッター|Glitter|글리터','マグネット|Magnet|마그넷'];
 const namesJP=['ミルク','ピーチ','桜','ローズ','ベリー','柘榴','カシス','ライラック','アイボリー','サンド','モカ','ルージュ','ワイン','プラム','抹茶','ミッドナイト','真珠','シャンパン','ロゼ','オーキッド','アメジスト','サファイア','ラグーン','スモーク','琥珀','ベリー','ルビー','ぶどう','夜空','深海','トープ','黒曜石'];
 const stones=['星|Star|별','パール|Pearl|진주','ストーン|Crystal|보석','ハート|Heart|하트','ホロ|Holo|홀로','金箔|Gold foil|금박','シェル|Shell|자개','ラメ|Glitter|펄','スタッズ|Stud|스터드'];
 const shapes=['テープ|Tape|테이프','フレンチ|French|프렌치','星|Star|별','ハート|Heart|하트','星抜き|Stencil|별 틀'];
 const tools=['カラー|Color|컬러','マスク|Mask|마스크','磁石|Wand|자석'];
 let art,s=M.create(),mode=0,tool=0,color=25,tip=0,kind=0,shape=0,thick=0;
 let distance=.24,angle=0,ts=1,ta=0,ss=1,sa=0,held=null,selected=null,stencil=null;
 let point=[.41,.19],last=0,touched=false,doneAt=0,job=0,yaw=0,pitch=0,manual=false,played=false,failed=false,spoken=false,ready=false;
 let unit,cx,cy,w,h,peeling=0,lastTime=0,lastLight=0;
 const tick=()=>{if(!job&&ready&&!document.hidden)job=requestAnimationFrame(draw)};
 const silk=new Image();silk.src='silk.webp';
 const isPole=()=>mode===1&&tool===2,isTape=()=>mode===1&&tool===1;
 const radius=()=>mode===1?.34:thick?.24:.47;
 function resize(){
   w=work.clientWidth;h=work.clientHeight;if(!w||!h)return;
   let r=Math.min(2,devicePixelRatio||1);({unit,cx,cy}=art.resize(w,h,r,mode===4));
   fx.width=w*r;fx.height=h*r;c.setTransform(r,0,0,r,0,0);tick()
 }
 const node=(p,k,cls)=>{const o=document.createElement(k);o.className=cls;p.append(o);return o};
 function btn(p,name,fn,pressed,type='',symbol=''){
   const b=node(p,'button',type);b.type='button';b.setAttribute('aria-label',name);b.title=name;
   if(pressed!==null)b.setAttribute('aria-pressed',String(pressed));
   if(symbol){let i=node(b,'i','');i.setAttribute('aria-hidden','true');i.textContent=symbol===' '?'':symbol}
   if(!symbol||type==='pole')b.append(name);
   b.onclick=()=>{if(held||peeling)return;cue('tap',.46);fn();controls();gate();tick()};return b
 }
 function slider(p,name,min,max,value,fn){
   const lab=node(p,'label','');lab.append(tr(name));
   const a=node(lab,'input','');a.type='range';a.min=min;a.max=max;a.value=value;
   a.setAttribute('aria-label',tr(name));a.oninput=()=>{if(!held&&!peeling){fn(+a.value);tick()}}
 }
 function caption(){
   let v=tr(stageTitles[mode]);
   if(isTape())v=s.tapes.length?tr('カラーで塗る|Go to Color|컬러로 칠하기'):tr('マスクを置く|Place mask|마스크 붙이기');
   if(isPole())v=s.magnetic?tr('磁石で光を寄せる|Guide the light|빛 모으기'):tr('先にマグネット色を|Paint magnetic gel|마그넷 젤 칠하기');
   if(mode===1&&!tool&&s.tapes.length)v=tr('塗ってはがす|Paint, then peel|칠하고 떼기');
   $('cue').textContent=v;work.setAttribute('aria-label',v);tray.setAttribute('aria-label',v)
 }
 function gate(){
   $('next').disabled=!!held||!!peeling||mode===0&&!s.base||mode===1&&!s.coated||mode===3&&!s.top;
   $('peel').hidden=mode!==1||!s.tapes.length||!!peeling;caption()
 }
 function controls(){
   tray.replaceChildren();const tabs=$('tabs');tabs.replaceChildren();
   if(mode===4)return;
   if(mode===0||mode===3){
     for(const [i,n] of ['平筆|Wide|넓은 붓','細筆|Fine|가는 붓'].entries())btn(tabs,tr(n),()=>{thick=i;touched=false},i===thick);
     return
   }
   const top=node(tray,'div','choices'),bot=node(tray,'div','track');
   if(mode===1){
     tools.forEach((n,i)=>btn(tabs,tr(n),()=>{tool=i;touched=false;point=[.4,.18]},i===tool));
     if(tool===0){
       surfaces.forEach((n,i)=>btn(top,tr(n),()=>{color=i*8+color%8;touched=false},color>>3===i));
       for(let a=color&~7,i=a;i<a+8;i++){
         const b=btn(bot,t(namesJP[i],'Shade '+(i+1),'컬러 '+(i+1)),()=>{color=i;touched=false},i===color,'paint finish'+(i>>3),' ');
         b.style.setProperty('--color',M.palette[i])
       }
     }else if(tool===1){
       shapes.forEach((n,i)=>btn(top,tr(n),()=>{shape=i;stencil=null;ta=0;ts=1;touched=false},i===shape));
       const update=()=>{if(stencil){Object.assign(stencil,{size:ts,angle:ta});M.rebuild(s)}};
       slider(bot,'幅|Size|폭',32,210,ts*100,v=>{ts=v/100;update()});
       slider(bot,'角度|Angle|각도',-90,90,ta*180/Math.PI,v=>{ta=v*Math.PI/180;update()})
     }else{
       top.className='track';
       for(const [i,n] of ['太め|Wide|넓게','細め|Fine|가늘게'].entries())btn(top,tr(n),()=>{tip=i;touched=false},i===tip,'pole',' ');
       slider(bot,'距離|Height|거리',0,100,distance*100,v=>{distance=v/100;touched=false});
       slider(bot,'向き|Angle|방향',-90,90,angle*180/Math.PI,v=>{angle=v*Math.PI/180;touched=false})
     }
   }else{
     top.className='track';
     stones.forEach((n,i)=>{
       let b=btn(top,tr(n),()=>{kind=i;selected=null;sa=0;touched=false},i===kind,'stone',['★',' ','◆','♥','⬡','◩','◈','✧','●'][i]);
       b.style.setProperty('--color',['#f3b132','#fff3df','#bbe8ff','#ed4288','#9be6eb','#e8ac37','#f7e9d7','#f9b461','#bb8429'][i])
     });
     const adjust=()=>{if(selected){selected.size=ss;selected.angle=sa;[selected.x,selected.y]=M.inset(selected.x,selected.y,ss);art.buildStones(s)}};
     slider(bot,'サイズ|Size|크기',45,180,ss*100,v=>{ss=v/100;adjust()});
     slider(bot,'角度|Angle|각도',-180,180,sa*180/Math.PI,v=>{sa=v*Math.PI/180;adjust()});
     const title=node(tabs,'span','message');
     title.textContent=tr(stones[kind])+tr('を置く| · Tap| 놓기');
     if(selected)btn(tabs,tr('外す|Remove|제거'),()=>remove(selected),null)
   }
 }
 function ui(){
   const done=mode===4;document.documentElement.lang=$('lang').value=lang;
   $('sound').setAttribute('aria-pressed',String(!muted));label($('sound'),'効果音','Sound','효과음');label($('prefs').firstElementChild,'設定','Settings','설정');
   txt('reset','最初から','Reset','처음부터');txt('peel','はがす','Peel','떼기');
   box.dataset.stage=mode;box.classList.toggle('done',done);$('result').hidden=!done;$('shelf').hidden=done;
   $('next').firstElementChild.textContent=mode===3?t('完成','Finish','완성'):t('次へ','Next','다음');
   if(done){
     txt('post','に共有','Share','공유');txt('retry','もう一度','Replay','다시 하기');txt('shootTxt','撮影','Photo','촬영');
     txt('save','写真を保存','Save photo','사진 저장');txt('closeShot','戻る','Back','돌아가기');
     label($('shot'),'ネイル写真','Your nail photo','네일 사진');
     txt('cta','PLAZAでこの磁石を見る','See the wand at PLAZA','PLAZA에서 자석 보기');
     $('spot').setAttribute('aria-label',$('cta').textContent);txt('note','非公式のPR企画見本・色や仕上がりはイメージです','Unofficial demo · Illustrative finish','비공식 광고 예시 · 연출된 이미지');
     label($('ad'),'非公式のPR企画見本','Unofficial demo','비공식 광고 예시');label(film,'HOMEIのマグネットスティックの紹介','HOMEI magnet stick demo','HOMEI 자석 스틱 소개');
     const share=new URL('https://x.com/intent/tweet');
     share.searchParams.set('text',t('今日の指先、こんな感じ。ひと塗り、星空ネイル','My starlight nails','오늘의 별빛 네일')+' #KoyoTap');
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
   if(mode!==4||failed)return;played=true;
   if(!film.paused&&!film.ended){film.pause();return}
   if(film.ended)film.currentTime=0;
   film.muted=true;film.play().catch(videoUI)
 }
 for(const ev of ['play','pause','ended'])film.addEventListener(ev,videoUI);
 film.onerror=()=>{failed=true;film.removeAttribute('controls');videoUI()};$('pause').onclick=video;

 function draw(now){
   job=0;let time=reduce.matches?0:now/1000,age=(now-doneAt)*.001,done=mode===4;
   let lift=0;
   if(peeling){
     lift=M.clamp((now-peeling)/356);
     if(lift>=1){M.peel(s);peeling=0;lift=0;gate()}
   }
   if(done){
     const f=reduce.matches?1:M.clamp(age/1.32);
     if(!manual){yaw=reduce.matches?0:.48*Math.sin(age*1.42)*f-(1-f)**2*1.12;pitch=-.17*Math.sin(f*Math.PI)}
     if(!spoken&&f>.58){spoken=true;cue('win',.36)}
     if(!played&&!reduce.matches&&age>1.7&&document.hasFocus()&&!$('studio').open)video()
   }
   lastTime=time;lastLight=done&&!reduce.matches&&!manual?.14*Math.sin(1.51*age):0;
   art.draw(s,time,yaw,pitch,1,lastLight,lift);c.clearRect(0,0,w,h);
   if(!done&&mode!==2&&!isTape()&&!peeling){
     const soft=held?1:touched?M.clamp(1-(now-last)/420):1;
     if(soft){
       c.save();c.globalAlpha=soft;
       let x=cx+point[0]*unit,y=cy+point[1]*unit*M.aspect;
       let off=held?0:(reduce.matches?0:.041*Math.sin(3*time))-.046;
       const pole=isPole();
       showTool(c,x+unit*off,y+unit*off,unit*(pole?1:radius()/.353),pole?1:0,pole?tip:mode===0?-1:mode===3?-2:color,held?.bend||0,point[0]<-.42?-1:1,pole?distance:0,pole?angle*.8:0);
       c.restore()
     }
   }
   if(isTape()&&stencil&&!peeling||!done&&work.matches(':focus-visible')&&!touched){
      const o=isTape()&&stencil?[stencil.x,stencil.y]:point;
      c.beginPath();c.arc(cx+unit*o[0],cy+unit*o[1]*M.aspect,.095*unit,0,Math.PI*2);
      c.fillStyle='#47164575';c.fill();c.strokeStyle='white';c.lineWidth=1.5;c.stroke()
   }
   if(!reduce.matches){
     if(mode>0&&s.coated){
       for(let i=0;i<29;i++){
         let y=.84*Math.sin(12.28*i+.36),x=M.width(y)*.85*Math.sin(i*6.9),a=Math.pow(Math.max(0,Math.cos(i*43.5+time*2)),19);
         const k=4*(Math.floor((y+1)*M.H/2)*M.W+Math.floor((x+1)*M.W/2));
         if(a>.04&&s.paint[k+3]>65&&(s.finish[k+2]>84||s.field[k+3]>80||s.finish[k+1]>176)&&!s.cover[k+3])
           flare(c,cx+unit*(x*Math.cos(yaw)+.31*Math.sin(yaw)),cy+unit*(y*M.aspect*Math.cos(pitch)+.29*Math.sin(pitch)),unit*.104*a,a)
       }
     }
     if(done&&age<1.72)for(let i=0;i<44;i++){
       const f=M.clamp(age*.78-(i%6)*.043),a=i*2.4,r=(.31+1.48*(1-(1-f)**2))*(1+(i%4)*.074);
       flare(c,cx+unit*r*Math.cos(a),cy+unit*(r*Math.sin(a)-.6*f),unit*(.06+i%3*.061),Math.sin(f*Math.PI))
     }
   }
   if(peeling||!reduce.matches&&(held||done||mode>0||!touched||now-last<500)||reduce.matches&&touched&&!held&&now-last<510)tick()
 }
 function remove(o){const i=s.stones.indexOf(o);if(i>=0)s.stones.splice(i,1);selected=null;art.buildStones(s);tick()}
 function apply(from,to){
   const pole=isPole();
   if(pole&&!s.magnetic)return;
   const change=pole?M.magnet(s,tip,from,to,distance,angle):M.brush(s,mode,color,from,to,radius());
   if(change&&performance.now()-lastSfx>(pole?187:209)){
     cue(pole?'spin':'slide',pole?.17:.35,pole?1.46+.12*to[1]:1.01+to[0]*.16);lastSfx=performance.now()
   }
 }
 function begin(id,x,y){
   if(!ready||held||peeling)return;
   unlock();held={id,start:[x,y],drag:false,old:yaw,pitch};point=[x,y];
   if(mode===4){manual=true;tick();return}
   if(mode===2){
     const i=M.near(s,x,y);
     if(i>=0){
       held.existing=true;selected=s.stones[i];kind=selected.kind;ss=selected.size;sa=selected.angle
     }else selected=M.decorate(s,kind,x,y,ss,sa);
     if(selected){art.buildStones(s);cue('lock',.54,1+.07*kind)}
   }else if(isTape()){
     if(stencil&&Math.hypot(x-stencil.x,(y-stencil.y)*M.aspect)<.24)held.tape=stencil;
     else if(M.inside(x,y)){stencil=held.tape=M.tape(s,shape,x,y,ts,ta);cue('slide',.44,.88)}
   }else{
     M.begin(s);lastSfx=-1000;apply(point,point)
   }
   touched=true;gate();tick()
 }
 function move(x,y){
   if(!held)return;
   if(Math.hypot(x-held.start[0],(y-held.start[1])*M.aspect)>.063)held.drag=true;
   if(mode===4){
      yaw=M.clamp(held.old+(x-held.start[0])*.73,-1.16,1.16);pitch=M.clamp(held.pitch+(y-held.start[1])*.8,-.51,.51)
   }else if(mode===2){
      if(!selected&&M.inside(x,y))selected=M.decorate(s,kind,x,y,ss,sa);
      if(selected&&held.drag){[selected.x,selected.y]=M.inset(x,y,ss);art.buildStones(s)}
   }else if(isTape()){
      if(held.drag&&held.tape){
        held.tape.x=M.clamp(x,-1,1);held.tape.y=M.clamp(y,-1,1);M.rebuild(s)
      }
   }else if(x!==point[0]||y!==point[1]){
      held.bend=M.clamp((x-point[0])*4,-1,1);apply(point,[x,y])
   }
   point=[x,y];tick()
 }
 function end(id,cancel=false){
   if(!held||held.id!==id)return;
   if(mode===2&&selected&&held.existing&&!held.drag&&!cancel){remove(selected);cue('tap')}
   held=null;last=performance.now();if(mode===2)controls();gate();tick()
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
     if(mode===4){manual=true;yaw=M.clamp(yaw+d[0],-1.2,1.2);pitch=M.clamp(pitch+d[1],-.45,.45)}
     else if(held)move(x,y);else{point=[x,y];touched=false}
     tick()
   }
   if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)begin('key',...point)}
 };
 work.onkeyup=e=>{if(e.key===' '||e.key==='Enter')end('key')};
 work.onblur=()=>end('key',true);

 $('peel').onclick=()=>{
    if(held||peeling||!s.tapes.length)return;
    stencil=null;tool=0;touched=true;last=0;cue('slide',.54,.72);
    if(reduce.matches)M.peel(s);else peeling=performance.now();
    controls();gate();tick()
 };
 $('next').onclick=()=>{
   if(!ready||held||mode===4||$('next').disabled)return;
   if(mode===1&&s.tapes.length)M.peel(s);
   cue('tap',.65,1.1);mode++;tool=thick=0;touched=false;point=[.47,.26];
   if(mode===4){doneAt=performance.now();film.preload='auto'}
   ui()
 };
 $('retry').onclick=$('reset').onclick=()=>{
   if(!ready||held)return;
   film.pause();if(film.readyState>0)film.currentTime=0;silence();unlock();cue('tap');s=M.create();art.buildStones(s);
   mode=tool=tip=kind=shape=thick=angle=ta=sa=peeling=yaw=pitch=0;ss=ts=1;distance=.24;color=25;selected=stencil=null;
   point=[.43,.25];manual=spoken=played=touched=false;$('prefs').open=false;ui()
 };
 // Photograph only the finished nail, from the player's exact viewpoint. No uploads.
 $('shoot').onclick=()=>{
   if(mode!==4||held)return;
   cue('lock',.6,.93);manual=true;film.pause();played=true;
   const photo=document.createElement('canvas');photo.width=1080;photo.height=1350;
   const ctx=photo.getContext('2d');
   ctx.fillStyle='#f0deea';ctx.fillRect(0,0,1080,1350);
   if(silk.naturalWidth){const dh=silk.naturalHeight*1080/silk.naturalWidth;ctx.drawImage(silk,0,(1350-dh)*.39,1080,dh)}
   const canvas=$('tip');
   try{
     art.resize(1080,1280,1,true);
     art.draw(s,lastTime,yaw,pitch,1,lastLight);
     ctx.shadowColor='#380a3955';ctx.shadowBlur=42;ctx.shadowOffsetY=45;
     ctx.drawImage(canvas,0,20);
   }finally{resize()}
   const uri=photo.toDataURL('image/png');
   $('shot').src=$('save').href=uri;$('studio').showModal()
 };
 $('closeShot').onclick=()=>$('studio').close();
 $('studio').onclose=()=>{$('shot').removeAttribute('src');$('save').removeAttribute('href');tick()};
 document.addEventListener('pointerdown',e=>{if(!$('prefs').contains(e.target))$('prefs').open=false;unlock()},true);
 $('sound').onclick=()=>{muted=!muted;save('mute',muted?'yes':'no');$('sound').setAttribute('aria-pressed',String(!muted));if(muted)silence();else{unlock();cue('tap')}};
 $('lang').onchange=e=>{lang=e.target.value;save('lang',lang);if(ready)ui()};
 const pause=()=>{if(held)end(held.id,true);silence();film.pause();if(mode===4)played=true;if(job)cancelAnimationFrame(job);job=0};
 window.addEventListener('blur',pause);window.addEventListener('focus',tick);
 document.addEventListener('visibilitychange',()=>document.hidden?pause():tick());
 window.addEventListener('pagehide',pause);window.addEventListener('pageshow',tick);
 try{
   art=jewelBox($('tip'));ready=true;ui();new ResizeObserver(resize).observe(work)
 }catch(e){console.error(e);txt('cue','再読み込みしてください','Please reload','새로고침해 주세요')}
})();
