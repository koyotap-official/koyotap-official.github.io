import {Trim,Stroke,pose,local,clamp,guard} from './play.mjs?v=20261229-3d';
import {samples,makeSnips} from './snips.mjs?v=20261229-3d';
import {scene} from './view.mjs?v=20261229-3d';
import {names,lines,help,pups} from './i18n.mjs?v=20261229-3d';
import {bindChallenge} from './challenge.mjs?v=20261229-3d';
const el=s=>document.querySelector(s),root=el('main'),fx=el('#fx'),lang=el('#lang'),sound=el('#sound'),finish=el('#finish'),reset=el('#reset'),goal=el('#goal'),tip=el('#tip'),offer=el('#challenge');
const sandbox=new URL(location.href).searchParams.has('qa'),sessionPrefs=new Map();
function pref(k,v){
 if(v!==undefined)sessionPrefs.set(k,String(v));
 if(sandbox||sessionPrefs.has(k)&&v===undefined)return sessionPrefs.get(k);
 try{
  if(v===undefined)return localStorage.getItem('pom3d.v1.'+k);
  localStorage.setItem('pom3d.v1.'+k,String(v))
 }catch{return sessionPrefs.get(k)}
}
const q=new URL(location.href).searchParams.get('lang');
let locale=[q,pref('lang'),'ja'].filter(Boolean).map(x=>x.toLowerCase().split('-')[0]).find(x=>Object.hasOwn(names,x));
for(const [k,v] of Object.entries(names))lang.add(new Option(v,k));lang.value=locale;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const loadImage=async src=>{const i=new Image();i.src=src;await i.decode();return i};
const maps=[await loadImage('pom.png')],cards=Array.from(document.querySelectorAll('.pup'));
const draw=scene(el('#fur'),fx,maps,new Trim(0));
let choice=0,ready=false,award=0;
function pick(index){
 choice=index;
 cards.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===choice)));
 se('card',.93)
}
cards.forEach((b,i)=>b.onclick=()=>{
 if(!paused&&!offer.hidden&&!offer.disabled&&score&&!special)pick(i)
});
// Freeze the selection at the trusted click, prior to any asynchronous ad work.
offer.addEventListener('click',e=>{
 if(e.isTrusted&&!offer.disabled&&!offer.hidden)award=choice+1
},true);
root.dataset.display=draw.spatial?'3d':'flat';
let look=null,spin=null,turnDrag=null,doneAt=0,history=[];
let audio=pref('sound')==='on',paused=false;
// Each cut is a distinct recorded closure. Use the media's natural pitch.
const cues=Object.fromEntries([...samples,'card','shutter','collar'].map(k=>[k,new Audio(k+'.mp3')]));
const snip=makeSnips(se);
function mute(){for(const a of Object.values(cues))a.pause()}
function se(k,level=1){
 if(!audio||paused||document.hidden)return;
 const a=cues[k];
 a.volume=Math.min(.9,.54*level);a.currentTime=0;a.play().catch(()=>{});
}
let coat,special,clockStart,drag,hit,score,guide,notice,seen=false,challenge,frame=0,dirty=true;
const modeKey=()=>(special?'pup'+coat.breed+'.':'best')+coat.recipe;
const best=()=>Number(pref(modeKey()))||0;
function renderUI(){
 const t=lines[locale].split('|'),done=!!score;
 const title=special?pups[locale][coat.breed]:t[0];
 document.documentElement.lang=locale;document.title=title+' | TOTO';
 root.classList.toggle('done',done);root.classList.toggle('wiggle',special);
 root.dataset.phase=done?'result':coat.changed?'playing':'ready';
 reset.hidden=special&&!done;
 reset.toggleAttribute('data-kt-retry',done);
 el('#buttons').toggleAttribute('data-kt-result',done);
 const label=done?(special?t[14]:help[locale][2]):help[locale][1];
 reset.disabled=!done&&!history.length;
 reset.setAttribute('aria-label',label);el('#reset span').textContent=done?label:'';
 finish.textContent=done?t[4]:t[2];
 goal.textContent=done?t[5]+' '+score.score.toFixed(1)+'%':title;
 tip.textContent=notice?t[notice]:done?t[score.score>=89?6:score.short?7:8]+' · '+t[9]+' '+best().toFixed(1)+'%':t[special?13:1];
 el('#rotate').hidden=!done||!draw.spatial;
 el('#rotate').textContent=help[locale][0];
 fx.setAttribute('aria-label',goal.textContent+' '+tip.textContent);
 sound.setAttribute('aria-label',t[20]);sound.setAttribute('aria-pressed',String(audio));
 el('#label').textContent=t[15];el('#reward').textContent=t[16];el('#pick').textContent=t[12];
 cards.forEach((b,i)=>b.setAttribute('aria-label',pups[locale][0]+' '+(i+1)));
 challenge?.refresh();dirty=true;
}
function start(recipe,breed=0){
 history=[];spin=null;turnDrag=null;look=null;coat=new Trim(recipe);coat.breed=breed;special=!!breed;score=null;drag=null;hit=null;notice=0;guide=true;clockStart=performance.now();renderUI()
}
function current(t){
 if(!special||score)return pose(0,false);
 if(reduce.matches)return drag?.fixedPose??pose((coat.changed+1)*975,true);
 return pose((t-clockStart)*[1,.88,1.14,1][coat.breed],true);
}
function begin(id,p,at=performance.now()){
 if(paused||drag||turnDrag)return;
 if(score){
  turnDrag={id,a:p,angle:spin??0,moved:false};dirty=true;return
 }
 const o=current(at);
 drag={id,p,stroke:new Stroke(coat),fixedPose:o,started:at};
 notice=0;look=null;renderUI();
 trim(p,at)
}
// Apply immediately, including on a tap. Geometry and falling locks are
// batched separately, once per frame, to avoid blocking touch input.
function trim(p,at){
 const d=drag;
 if(!d?.stroke||score||paused)return;
 d.p=p;
 const first=!d.stroke.changed;
 d.o=current(at);
 if(d.stroke.move(local(p,d.o))){
  if(first){
   if(!special){history.push(d.stroke.before);if(history.length>150)history.shift()}
   d.firstContact=at;
   if(!seen){seen=true;document.dispatchEvent(new Event('koyotap:game-start'))}
   renderUI()
  }
  snip(at,d.started,d.stroke.pending.values(),first)
 }
 dirty=true
}
function flushClippings(now){
 const stroke=drag?.stroke;
 if(stroke?.pending.size){
  hit={removed:stroke.take(),when:now,o:drag.o,firstContact:drag.firstContact}
 }
}
function end(id,p,at=performance.now()){
 if(turnDrag?.id===id){
  if(!turnDrag.moved){guide=!guide;spin=guide?0:null}
  turnDrag=null;dirty=true;return
 }
 if(!drag||id!==drag.id||paused)return;
 trim(p,at);flushClippings(performance.now());
 if(!drag.stroke.changed){notice=drag.stroke.blocked?11:10;se('card',.32)}
 drag=null;renderUI()
}
function pos(e,b=fx.getBoundingClientRect()){
 return {x:(e.clientX-b.left)*1024/b.width-512,y:(e.clientY-b.top)*1184/b.height-512}
}
function eventTime(e){
 const now=performance.now();
 return e.timeStamp>0&&e.timeStamp<=now?e.timeStamp:now
}
fx.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary||turnDrag||paused)return;
 if(drag?.id==='key')cancel();
 if(drag)return;
 e.preventDefault();fx.setPointerCapture(e.pointerId);begin(e.pointerId,pos(e),eventTime(e))
};
fx.onpointermove=e=>{
 const rect=fx.getBoundingClientRect(),p=pos(e,rect);
 if(turnDrag?.id===e.pointerId&&draw.spatial){
  const delta=p.x-turnDrag.a.x;
  if(Math.abs(delta)>6)turnDrag.moved=true;
  if(turnDrag.moved){spin=clamp(turnDrag.angle+delta*.003,-.79,.79);guide=false;dirty=true}
 }else if(drag?.id===e.pointerId){
  const samples=e.getCoalescedEvents?.()||[];
  for(const s of samples)trim(pos(s,rect),eventTime(s));
  const last=samples.at(-1);
  if(!last||last.clientX!==e.clientX||last.clientY!==e.clientY)trim(p,eventTime(e))
 }else if(!score&&!drag&&e.pointerType==='mouse')look=p
};
fx.onpointerleave=()=>{look=null};
fx.onpointerup=e=>end(e.pointerId,pos(e),eventTime(e));
// Interrupted gestures leave the already visible cut intact and undoable.
function cancel(){flushClippings(performance.now());turnDrag=null;drag=null;dirty=true}
fx.onpointercancel=fx.onlostpointercapture=e=>{if(e.pointerId===drag?.id||e.pointerId===turnDrag?.id)cancel()};
fx.oncontextmenu=e=>e.preventDefault();
let compass=0,depth=337;
fx.onkeydown=e=>{
 if(e.code==='Enter'){e.preventDefault();if(!e.repeat)finish.click();return}
 if(score&&draw.spatial&&['ArrowLeft','ArrowRight'].includes(e.code)){
  e.preventDefault();guide=false;spin=clamp((spin??0)+(e.code==='ArrowLeft'?-.14:.14),-.79,.79);dirty=true;return
 }
 if(score||paused||drag&&drag.id!=='key')return;
 if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))return;
 e.preventDefault();
 if(e.code==='ArrowLeft')compass-=.12;if(e.code==='ArrowRight')compass+=.12;
 if(e.code==='ArrowUp')depth=Math.min(430,depth+9);if(e.code==='ArrowDown')depth=Math.max(guard,depth-9);
 const p={x:depth*Math.sin(compass),y:-depth*Math.cos(compass)};
 drag={id:'key',p,started:performance.now()};dirty=true;
 if(e.code==='Space'&&!e.repeat){drag=null;begin('key',p);end('key',p)}
};
fx.onblur=()=>{if(drag?.id==='key')cancel()};
finish.onclick=()=>{
 if(paused)return;
 if(score){se('card',.73);start((coat.recipe+1)%3);return}
 if(!coat.changed){notice=10;renderUI();return}
 cancel();hit=null;doneAt=performance.now();look=null;guide=false;score=coat.rate();notice=0;pref(modeKey(),Math.max(best(),score.score));se('shutter',.9);renderUI()
};
reset.onclick=()=>{
 if(paused)return;
 if(score){se('card',.73);start(coat.recipe);return}
 if(!special&&history.length){
  cancel();se('card',.73);coat.undo(history.pop());notice=0;hit=null;renderUI()
 }
};
lang.onchange=()=>{locale=lang.value;pref('lang',locale);renderUI()};
sound.onclick=()=>{audio=!audio;pref('sound',audio?'on':'off');if(!audio)mute();else se('card',.8);renderUI()};
el('#fur').addEventListener('webglcontextrestored',()=>{dirty=true});
window.addEventListener('resize',()=>{dirty=true});
reduce.addEventListener('change',()=>{dirty=true});
window.addEventListener('blur',()=>{cancel();mute()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancel();mute()}else dirty=true});
function render(time){
 // In the moving challenge the pup may swing through stationary blades.
 if(drag?.stroke&&special&&!reduce.matches)trim(drag.p,time);
 flushClippings(time);
 const o=current(time);
 draw(coat,{o,time,drag,score,hit,still:reduce.matches,guide,look,spin,doneAt,clockStart});
 dirty=false;frame=time;
}
function tick(){
 requestAnimationFrame(tick);if(paused||document.hidden)return;
 const t=performance.now();
 if(!dirty&&(reduce.matches||t-frame<(special||drag||turnDrag?16:33)))return;
 render(t)
}
function playAward(token){
 if(!ready||special||!score||token!==score||!award)return false;
 const breed=award;award=0;
 start([0,1,0,2][breed],breed);se('collar',1.34);return true
}
root.hidden=false;start(0);
new ResizeObserver(()=>{dirty=true}).observe(fx);
challenge=bindChallenge({
 button:offer,gameId:root.dataset.game,
 getResult:()=>special||!ready?null:score,
 pause(){paused=true;mute();tip.textContent=lines[locale].split('|')[17]},
 resume(){paused=false;dirty=true},
 start:playAward,
 onStatus(state){notice=['closed','cancelled'].includes(state)?19:['empty','timeout','failed','error'].includes(state)?18:0;renderUI()}
});
// A slow or missing reward texture must never prevent a free haircut.
const bonusAssets=Promise.all(['poodle','shiba','schnauzer','icons3'].map(n=>loadImage(n+'.png')))
 .then(images=>{maps.push(...images.slice(0,3));ready=true;challenge.refresh();return images[3]})
 .catch(()=>{console.warn('Mystery pups unavailable')});
requestAnimationFrame(tick);
