'use strict';
const $=id=>document.getElementById(id), games={}, langs=['ja','en','ko'],localPref='kt:trial:';
const pref={get:(k,d)=>{try{return localStorage.getItem(localPref+k)??d}catch{return d}}, set:(k,v)=>{try{localStorage.setItem(localPref+k,v)}catch{}}};
let locale=langs.indexOf(pref.get('language','ja')); if(locale<0)locale=0;
const tr=s=>Array.isArray(s)?s[locale]??s[0]:s;
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)), mix=(a,b,t)=>a+(b-a)*t,dist=(x,y,a,b)=>Math.hypot(x-a,y-b);
function register(id,g){games[id]=g}
const stage=$('stage'), surface=$('scene'), labels=$('words'),result=$('result'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let game,id,state,t=0,live=null,wait=null,held=null,paused=false,unit=1,clock=0,selected=0,stamp=0;
const setText=(el,v)=>{v=String(tr(v)??'');if(el.textContent!==v)el.textContent=v};
const soundTags={tap:'tap.wav',pop:'pop.wav',good:'good.wav',bad:'bad.ogg',win:'win.wav',whoosh:'whoosh.wav'};
let se=pref.get('se','1')==='1',music=pref.get('music','0')==='1',inputStarted=false;
const bgm=new Audio();bgm.volume=.12;bgm.loop=true;bgm.preload='none';
const voices={},lastSfx={};
function sound(name){
 if(!se||paused||!inputStarted||document.hidden||!soundTags[name])return;
 let now=performance.now();if(now-(lastSfx[name]||-1e3)<48)return;lastSfx[name]=now;
 const arr=voices[name]??=[];let a=arr.find(v=>v.paused||v.ended);if(!a&&arr.length<4){a=new Audio('../material-adb9adfe7d/'+soundTags[name]);arr.push(a)}
 if(a){a.volume=name==='win'?.26:.42;a.currentTime=0;a.play().catch(()=>{})}
}
function audioUI(){
 for(let [toggle,on,txt] of [[$('se'),se,['効果音','Sound','효과음']],[$('music'),music,['音楽','Music','음악']]]){
  toggle.classList.toggle('off',!on);toggle.setAttribute('aria-pressed',on);toggle.title=tr(txt);toggle.setAttribute('aria-label',tr(txt))
 }
 if(music&&inputStarted&&!paused&&!document.hidden){
   if(!bgm.src)bgm.src='../material-adb9adfe7d/bgm.mp3';if(bgm.paused)bgm.play().catch(()=>{})
 }else bgm.pause();
 if(!se||paused||document.hidden)Object.values(voices).flat().forEach(a=>a.pause())
}
$('se').onclick=()=>{inputStarted=true;se=!se;pref.set('se',+se);audioUI();sound('tap')};
$('music').onclick=()=>{inputStarted=true;music=!music;pref.set('music',+music);audioUI()};
let renderer,scene,camera,flat,g3={},mat,matrix,palette,rad=0;
const decals=document.createElement('canvas');decals.width=720;decals.height=800;decals.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';surface.after(decals);
const dc=decals.getContext('2d');dc.scale(2,2);dc.imageSmoothingQuality='high';
const food=new Image();
function graphic(k,x,y,w,h,angle=0,alpha=1){
 if(!food.naturalWidth)return;dc.save();dc.translate(x,y);dc.rotate(angle);dc.globalAlpha=clamp(alpha);
 dc.drawImage(food,(k%3)*512+1,Math.floor(k/3)*512+1,510,510,-w/2,-h/2,w,h);dc.restore()
}
function init3(){
 if(!window.THREE||!surface.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true})){
   flat=surface.getContext('2d');flat.scale(2,2);document.body.dataset.mode='2d';return;
 }
 const T=THREE;
 renderer=new T.WebGLRenderer({canvas:surface,alpha:true,antialias:true});renderer.setSize(720,800,false);
 camera=new T.OrthographicCamera(-180,180,200,-200,1,1600);camera.position.z=800;
 scene=new T.Scene();scene.add(new T.HemisphereLight(0xfffaf2,0xffebe8,1.75));
 let key=new T.DirectionalLight(0xfff5df,2.05);key.position.set(-4,7,7);scene.add(key);
 let rim=new T.DirectionalLight(0xd3ecff,.92);rim.position.set(3,0,2);scene.add(rim);
 mat=new T.MeshStandardMaterial({roughness:.47,metalness:.025});
 matrix=new T.Object3D();palette=new T.Color();
 function batch(key,geo){
  const m=new T.InstancedMesh(geo,mat,512);m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.count=0;
  scene.add(m);g3[key]=m;
 }
 batch('b',new T.BoxGeometry());batch('o',new T.SphereGeometry(1,18,12));batch('d',new T.CylinderGeometry(1,1,1,52).rotateX(Math.PI/2));
 for(const [k,p] of [['r',.075],['m',.21],['p',.42]])batch(k,new T.RoundedBoxGeometry(1,1,1,2,p));
 document.body.dataset.mode='webgl'
}
const list2=[];
function mesh(k,x,y,z,w,h,d,c,a=0){
 if(!(w>0&&h>0))return;
 if(flat){list2.push({k,x,y,z,w,h,c,a});return}
 const g=g3[k];if(g.count>=512)return;
 matrix.position.set(x-180,200-y,z);matrix.rotation.set(0,0,-a);
 matrix.scale.set(w,h,Math.max(.02,d));matrix.updateMatrix();
 g.setMatrixAt(g.count,matrix.matrix);g.setColorAt(g.count++,palette.set(c))
}
function box(x,y,z,w,h,d,c,r=3,a=0){let l=r/Math.min(w,h);mesh(r<=0?'b':l<.13?'r':l<.36?'m':'p',x,y,z,w,h,d,c,a)}
function disc(x,y,z,r,d,c){mesh('d',x,y,z,r,r,d,c)}
function ball(x,y,z,w,h,d,c,a=0){mesh('o',x,y,z,w,h,d,c,a)}
function bar(x,y,a,b,z,w,c,d=3){let l=dist(x,y,a,b);box((x+a)/2,(y+b)/2,z,l+w*.33,w,d,c,Math.min(l*.08,w*.28),Math.atan2(b-y,a-x))}
function paint(){
 if(flat){
   flat.clearRect(0,0,360,400);
   for(let {k,x,y,w,h,c,a} of list2.sort((a,b)=>a.z-b.z)){
    flat.save();flat.translate(x,y);flat.rotate(a);flat.fillStyle=c;flat.beginPath();
    if(k==='o'||k==='d')flat.ellipse(0,0,w,h,0,0,Math.PI*2);else flat.roundRect(-w/2,-h/2,w,h,Math.min(w,h)*({b:0,r:.075,m:.21,p:.42}[k]||0));
    flat.fill();if(k==='o'&&w+h>20){let fill=flat.createLinearGradient(0,-h,0,h);fill.addColorStop(0,'#ffffff3b');fill.addColorStop(.55,'#ffffff00');fill.addColorStop(1,'#390e212d');flat.fillStyle=fill;flat.fill()}flat.restore()
   }list2.length=0;return
 }
 for(const m of Object.values(g3)){m.visible=m.count>0;if(m.visible){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}}
 renderer.render(scene,camera);
}
let wordCount=0,particles=[];
function label(x,y,text,size=16,c='#233344'){
 let e=labels.children[wordCount++];if(!e){e=document.createElement('span');labels.appendChild(e)}
 e.hidden=false;setText(e,text);e.style.fontSize=Math.max(12,size*unit)+'px';e.style.color=c;e.style.left=x/3.6+'%';e.style.top=y/4+'%';
}
function hud(s){setText($('meter'),s)}
function fx(x,y,c='#fff8c5'){
 if(reduce)return;
 for(let i=0;i<13;i++){const a=Math.PI*2*(i+Math.random()*.45)/13,d=35+Math.random()*108;
 particles.push({x,y,vx:d*Math.cos(a),vy:d*Math.sin(a)-60,c,left:.42+Math.random()*.25})}
}
function finish(score,detail,delay=.75){
 if(wait||live)return;
 wait={at:t+Math.max(0,delay),score:Math.round(clamp(Number(score)||0,0,100)),detail};
 if(score>75)fx(180,160)
}
function dialog(){
 const {score,detail}=live;
 setText($('grade'),score>=90?['お見事！','Excellent!','멋져요!']:score>=65?['いいね！','Nice!','좋아요!']:['スコア','Score','점수']);
 setText($('score'),score+' / 100');setText($('detail'),detail);result.hidden=false;
}
function idle(){return paused||document.hidden}
function tick(dt){
 if(!live){
   t+=dt;game.step?.(state,dt,t);
   if(wait&&t>=wait.at){live=wait;wait=null;held=null;dialog();sound(live.score>=65?'win':'pop')}
 }
}
function frame(dt=0){
 if(!game)return;
 for(const m of Object.values(g3))m.count=0;
 dc.clearRect(0,0,360,400);wordCount=0;
 game.draw(state,t);
 for(let i=wordCount;i<labels.children.length;i++)labels.children[i].hidden=true;
 particles=particles.filter(p=>p.left>0);
 for(let p of particles){
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=335*dt;p.left-=dt;dc.save();dc.fillStyle=p.c;dc.translate(p.x,p.y);dc.rotate(p.left*9);dc.globalAlpha=clamp(p.left*4);dc.fillRect(-2,-3,4,7);dc.restore()
 }
 paint();
}
// Use the same monotonic clock for device events and animation. Work through
// dropped frames in small steps, including the tail before a pointer release.
let slowFrames=0,previousDraw=0;
function advanceTo(now){
 if(now<=clock)return 0;
 const elapsed=Math.min(3,(now-clock)*.001);clock=now;
 if(!idle()&&!live){
  const n=Math.ceil(elapsed/.032);for(let i=0;i<n;i++)tick(elapsed/n)
 }
 return elapsed
}
function syncInput(e){
 const time=Number(e.timeStamp);
 advanceTo(time>0&&time<1e10?time:performance.now())
}
function next(now){
 const redraw=!idle()&&(!live||particles.length);
 const elapsed=advanceTo(now);
 if(redraw){
  if(renderer&&surface.width>360&&previousDraw>0){
   slowFrames=now-previousDraw>65?slowFrames+1:Math.max(0,slowFrames-1);
   if(slowFrames>=6)renderer.setSize(360,400,false)
  }
  previousDraw=now;frame(elapsed)
 }
 requestAnimationFrame(next)
}
function pos(e){const r=stage.getBoundingClientRect();return [clamp((e.clientX-r.left)*360/r.width,0,360),clamp((e.clientY-r.top)*400/r.height,0,400)]}
function endPointer(e){
 if(held===null||e.pointerId!==held)return;syncInput(e);held=null;
 if(game&&!live&&!wait&&!paused)game.up?.(state,...pos(e));
}
stage.addEventListener('pointerdown',e=>{
 if(e.button!==0||held!==null||live||wait||paused||result.contains(e.target))return;
 syncInput(e);if(live||wait)return;
 e.preventDefault();held=e.pointerId;stage.setPointerCapture(held);
 if(!inputStarted){inputStarted=true;audioUI()}
 game.down?.(state,...pos(e))
});
stage.addEventListener('pointermove',e=>{if(e.pointerId===held&&!live&&!wait&&!paused)game.move?.(state,...pos(e))});
stage.addEventListener('pointerup',endPointer);
for(const k of ['pointercancel','lostpointercapture'])stage.addEventListener(k,e=>{if(e.pointerId===held&&!wait&&!live)reset()});
stage.oncontextmenu=e=>e.preventDefault();
document.addEventListener('visibilitychange',()=>{if(document.hidden&&held!=null)reset();clock=performance.now();audioUI()});
function reset(){
 live=null;wait=null;held=null;t=0;clock=performance.now();result.hidden=true;particles=[];hud('');state=game.init();frame()
}
const titleFor=k=>tr([window.JA[k],games[k].en,games[k].ko]);
function translate(){
 document.documentElement.lang=langs[locale];$('language').value=langs[locale];
 setText($('title'),titleFor(id));document.title=titleFor(id)+' | KoyoTap';
 setText($('hint'),game.hint);stage.setAttribute('aria-label',tr(game.hint));
 if(selected)setText($('pick'),['ゲームを選ぶ','Choose a game','게임 선택']);
 setText($('retry'),['もう一度','Retry','다시']);
 $('restart').setAttribute('aria-label',tr(['やり直す','Restart','다시 시작']));
 $('menu').setAttribute('aria-label',tr(['ゲーム一覧','Games','목록']));
 if(selected)$('close').setAttribute('aria-label',tr(['閉じる','Close','닫기']));
 if($('tiles'))for(let btn of $('tiles').children){const k=+btn.dataset.n;btn.classList.toggle('on',k===id);btn.setAttribute('aria-current',String(k===id));setText(btn.lastChild,titleFor(k))}
 if(live)dialog();audioUI()
}
function showMenu(show){
 if(!selected)return;paused=show;document.body.classList.toggle('browse',show);
 if(show)$('tiles').querySelector('.on')?.scrollIntoView({block:'nearest'});audioUI()
}
function openGame(n){
 id=n;game=games[id];document.body.dataset.demo=String(id);stage.style.background=game.bg;
 if(n<3&&!food.src){food.fetchPriority='high';food.src='../material-adb9adfe7d/food.png'}
 showMenu(false);translate();reset();
 if(selected)try{history.replaceState(null,'','#'+n)}catch{}
}
function start(){
 init3();
 selected=Object.keys(games).length>1;
 if(selected){
  for(let k in games){
   const b=document.createElement('button');b.dataset.n=k;b.style.setProperty('--tone',games[k].bg);const no=document.createElement('em');
   no.textContent=String(k).padStart(2,'0');b.append(no,document.createElement('span'));$('tiles').appendChild(b);b.onclick=()=>openGame(+k)
  }
  $('menu').onclick=()=>showMenu(true);$('close').onclick=()=>showMenu(false);
  $('logo').onclick=()=>{if(getComputedStyle($('menu')).display!=='none')showMenu(true);else $('tiles').scrollTop=0};
  document.addEventListener('keydown',e=>{if(e.key==='Escape')showMenu(false)});
 }else{
  document.body.classList.add('solo');$('logo').disabled=true;
 }
 $('language').onchange=e=>{locale=langs.indexOf(e.target.value);pref.set('language',e.target.value);translate();frame()};
 $('retry').onclick=$('restart').onclick=()=>{sound('tap');reset()};
 const resize=()=>{unit=stage.getBoundingClientRect().width/360;frame()};
 window.addEventListener('resize',resize);new ResizeObserver(resize).observe(stage);
 unit=stage.getBoundingClientRect().width/360;
 openGame(+((games[+location.hash.slice(1)]&&location.hash.slice(1))||Object.keys(games)[0]));
 food.onload=()=>frame();
 document.body.dataset.ready='yes';requestAnimationFrame(next)
}
