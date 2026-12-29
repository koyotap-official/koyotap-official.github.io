import {Dough,cap,TAU,smooth,position,animal,radius,lerp} from './dough.mjs';
import {stage} from './stage.mjs';
import {languages,copy} from './i18n.mjs';
import {bindChallenge} from './challenge.mjs';
const $=id=>document.getElementById(id),game=$('game'),canvas=$('scene'),touch=$('touch'),sound=$('sound'),lang=$('lang');
const back=$('undo'),finish=$('finish'),ad=$('challenge'),cards=[...document.querySelectorAll('.pick')];
const args=new URL(location.href).searchParams,temp=new Map();
function pref(k,v){
 const key='toto.mochi.v1.'+k;
 if(v!==undefined)temp.set(k,String(v));
 if(args.has('qa'))return temp.get(k);
 try{if(v!==undefined)localStorage.setItem(key,String(v));return localStorage.getItem(key)??temp.get(k)}catch{return temp.get(k)}
}
let locale=[args.get('lang'),pref('lang'),'ja'].find(k=>Object.hasOwn(languages,k));
for(const [k,name] of Object.entries(languages))lang.add(new Option(name,k));lang.value=locale;
const words=()=>copy[locale].split('|');
const turn={ja:'タップで横から見る',en:'Tap for a side view',ko:'탭해서 옆에서 보기',zh:'轻点看侧面',fr:'Touche pour voir de côté',it:'Tocca per vedere di lato',de:'Zur Seitenansicht tippen',es:'Toca para ver de lado',tr:'Yandan görmek için dokun',pt:'Toque para ver de lado',ru:'Нажми для вида сбоку'};
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const now=()=>performance.now()*.001;
const image=async file=>{const im=new Image();im.src=file;await im.decode();return im};
const sounds=Object.fromEntries(['press1','press2','press3','plop','tap','arrive','rustle'].map(k=>[k,new Audio(k+'.mp3')]));
let audio=pref('sound')==='on',paused=false;
function se(k,volume=1){
 if(!audio||paused||document.hidden)return;
 const a=sounds[k];a.volume=.63*volume;a.currentTime=0;a.play().catch(()=>{})
}
function silence(){for(const a of Object.values(sounds))a.pause()}
let draw,dough,challenge,startTime,dropAt=null,hitAt=null,doneAt=null,pointer=null,puff=null;
let notice=0,choice=0,selected=null,ready=false,seen=false,topView=false,yaw=0,swivel=null,best=0;
let done=false,holdWeight=null,lastSnip=-1,pressNumber=0,inspect=0,lastTick=0,dirty=true;
const bestKey=()=>dough.mode+'.'+dough.seed;
const format=x=>x.toFixed(1)+'%';
function ui(){
 const t=words(),mode=dough.mode,dropping=dropAt!==null&&!done;
 document.documentElement.lang=locale;document.title=t[0]+' | TOTO';
 game.dataset.phase=done?'result':dropping?'finishing':dough.pressCount||dough.active?.changed?'playing':'ready';
 game.classList.toggle('done',done);game.classList.toggle('bonus',!!mode);game.classList.toggle('fall',dropping);
 const title=done?t[6]+' '+format(dough.score.value):dropping?t[5]:mode?t[13+mode]:locale==='ja'?t[0].replace('、','、\n'):t[0];
 $('title').textContent=title;
 $('info').textContent=notice?t[notice]:done?t[7]+' '+format(best)+'  ·  '+(topView?turn[locale]:t[20]):mode?t[17]:t[1];
 $('info').hidden=dropping;
 touch.setAttribute('aria-label',title+' '+$('info').textContent);
 back.disabled=dropping||!done&&!dough.history.length;
 back.toggleAttribute('data-kt-retry',done);$('actions').toggleAttribute('data-kt-result',done);
 back.setAttribute('aria-label',done?t[mode?19:8]:t[3]);
 back.querySelector('span').textContent=done?t[mode?19:8]:'';
 finish.querySelector('span').textContent=done?t[9]:mode?t[18]:t[2];
 finish.disabled=dropping||!draw;
 sound.setAttribute('aria-pressed',String(audio));sound.setAttribute('aria-label',t[24]);
 $('prompt').textContent=t[10];$('ad').textContent=t[11];$('watch').textContent=t[12];
 cards.forEach((b,i)=>{b.setAttribute('aria-label',t[13]+' '+(i+1));b.setAttribute('aria-pressed',String(i===choice))});
 challenge?.refresh();dirty=true
}
function start(seed,mode=0){
 dough=new Dough(seed,mode);startTime=now();dropAt=hitAt=doneAt=holdWeight=pointer=swivel=puff=null;
 topView=done=false;inspect=yaw=notice=0;selected=null;best=Number(pref(bestKey()))||0;ui()
}
function pick(i){if(paused||ad.disabled||ad.hidden||!done)return;choice=i;se('tap');ui()}
cards.forEach((b,i)=>b.onclick=()=>pick(i));
function weightAt(t){
 return holdWeight||animal(dough.mode,t-startTime,motion.matches)
}
function action(p,t,first=false){
 if(paused||dropAt!==null||!p)return;
 const before=!!dough.active?.changed;
 if(first)dough.begin(p);else dough.move(p);
 const active=dough.active;
 if(!active?.changed)return;
 if(!before){
  if(!seen){seen=true;document.dispatchEvent(new Event('koyotap:game-start'))}
  notice=0;ui()
 }
 if(!before||t-lastSnip>.205&&puff&&Math.hypot(puff.x-p.r*Math.cos(p.angle),puff.z-p.r*Math.sin(p.angle))>.15){
  puff={t,x:p.r*Math.cos(p.angle),z:p.r*Math.sin(p.angle)};
  if(t-lastSnip>.085){se('press'+(++pressNumber%3+1),before?.49:.91);lastSnip=t}
 }
 dirty=true
}
function closePress(show=true){
 if(!dough.active)return;
 if(!dough.end()&&show)notice=4;
 ui()
}
function point(e){
 const r=touch.getBoundingClientRect();return position((e.clientX-r.x)/r.width,(e.clientY-r.y)/r.height,dough.mode)
}
function begin(id,p,t){
 if(paused||pointer!==null||dropAt!==null||!draw)return;
 pointer=id;notice=0;action(p,t,true)
}
function release(id){
 if(id!==pointer)return;
 pointer=null;
 if(!dough.active){notice=4;ui()}else closePress()
}
function cancel(){swivel=null;pointer=null;closePress(false)}
touch.oncontextmenu=e=>e.preventDefault();
touch.onpointerdown=e=>{
 if(paused||!e.isPrimary||e.button!==0||pointer!==null)return;
 e.preventDefault();touch.setPointerCapture(e.pointerId);
 if(done){swivel={id:e.pointerId,x:e.clientX,angle:yaw,dragged:false};return}
 begin(e.pointerId,point(e),now())
};
touch.onpointermove=e=>{
 if(swivel?.id===e.pointerId){
  const dx=e.clientX-swivel.x;
  if(Math.abs(dx)>6||swivel.dragged){yaw=swivel.angle+dx*5/touch.clientWidth;swivel.dragged=true;dirty=true}
 }else if(pointer===e.pointerId){
  const p=point(e);action(p,now(),!dough.active)
 }
};
touch.onpointerup=e=>{
 if(swivel?.id===e.pointerId){
  if(!swivel.dragged){topView=!topView;ui()}swivel=null;dirty=true
 }else release(e.pointerId)
};
touch.onpointercancel=touch.onlostpointercapture=e=>{if(pointer===e.pointerId||swivel?.id===e.pointerId)cancel()};
touch.onkeydown=e=>{
 if(!['ArrowRight','ArrowUp','ArrowLeft','ArrowDown','Enter','Space'].includes(e.code)||paused||!draw)return;
 e.preventDefault();if(e.repeat)return;
 if(e.code==='Enter'){finish.click();return}
 if(done){if(e.code==='Space'){topView=!topView;ui()}else yaw+=e.code==='ArrowRight'?.4:-.4;dirty=true;return}
 if(dropAt!==null||pointer!==null)return;
 const i=['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].indexOf(e.code);
 const angle=i>=0?i*Math.PI/2:dough.a.indexOf(Math.max(...dough.a))*TAU/dough.a.length;
 begin('keys',{angle,r:radius(dough.a,angle)},now());release('keys')
};
function drop(){
 if(paused||dropAt!==null||!draw)return;
 cancel();
 if(!dough.pressCount){notice=4;ui();return}
 notice=0;dropAt=now();holdWeight=weightAt(dropAt);se('rustle',.56);ui()
}
finish.onclick=()=>{
 if(paused)return;
 if(done){se('tap');start((dough.seed+1)%5);return}
 drop()
};
back.onclick=()=>{
 if(paused||back.disabled)return;
 if(done){se('tap');start(dough.seed);return}
 cancel();if(!dough.mode&&dough.undo()){puff=null;notice=0;se('rustle',.76);ui()}
};
sound.onclick=()=>{audio=!audio;pref('sound',audio?'on':'off');if(!audio)silence();else se('tap');ui()};
lang.onchange=()=>{locale=lang.value;pref('lang',locale);ui()};
function award(token){
 if(!done||!selected||token!==dough.score||dough.mode)return false;
 start(dough.seed,selected);se('arrive');return true
}
ad.addEventListener('click',e=>{if(e.isTrusted&&!ad.disabled&&!ad.hidden)selected=choice+1},true);
function frame(t,hideHint=false){
 if(!draw||paused)return;
 const still=motion.matches,mode=dough.mode;
 const dt=cap(t-lastTick,0,.1);lastTick=t;
 const elapsed=dropAt===null?-1:t-dropAt;
 const delay=still?0:mode?.17:.62;
 if(elapsed>=delay&&hitAt===null){
  hitAt=dropAt+delay;dough.settle(holdWeight);se('plop')
 }
 const hit=hitAt===null?-1:Math.max(0,t-hitAt);
 if(!done&&hit>=(still?0:.72)){
  doneAt=t;done=true;best=Math.max(dough.score.value,best);pref(bestKey(),best);ui()
 }
 const fall=elapsed<0?-1:delay===0?1:cap(elapsed/delay);
 const target=topView?1:0;
 inspect=still?target:lerp(inspect,target,1-Math.exp(-dt*11));
 const view=fall<0?0:(still?1:smooth(elapsed/(mode?.42:.67)));
 const spin=yaw+(done&&!still&&!swivel&&!topView?.135*Math.sin((t-doneAt)*1.16):0);
 draw({time:t-startTime,dough,still,view,inspect,spin,weight:weightAt(t),fall,hit,hideHint,puff:puff?{...puff,t:puff.t-startTime}:null});dirty=false
}
function tick(){
 requestAnimationFrame(tick);
 if(paused||document.hidden)return;
 const t=now();
 if(!dirty&&((motion.matches&&dropAt===null)||t-lastTick<(pointer!==null||dropAt!==null&&!done?.016:.033)))return;
 frame(t)
}
window.addEventListener('blur',()=>{cancel();silence()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancel();silence()}else dirty=true});
motion.addEventListener('change',()=>{dirty=true});
new ResizeObserver(()=>{dirty=true}).observe(touch);
canvas.addEventListener('webglcontextrestored',()=>dirty=true);
start(0);
challenge=bindChallenge({
 button:ad,gameId:game.dataset.game,
 getResult:()=>done&&!dough.mode&&ready?dough.score:null,
 pause(){paused=true;silence();$('info').textContent=words()[21]},
 resume(){paused=false;dirty=true},start:award,
 onStatus(s){notice=['closed','cancelled'].includes(s)?23:['empty','failed','timeout','error'].includes(s)?22:0;ui()}
});
image('guests.png').then(()=>{ready=true;challenge.refresh()}).catch(()=>{});
const studio=false;
try{
 const atlas=await image('material.png');
 draw=stage(canvas,touch,atlas,studio);ui();frame(now());$('loading').hidden=true
}catch(error){$('loading').textContent=words()[25];throw error}
requestAnimationFrame(tick);
