import {cutShape} from './shape.mjs';
import {languages,words} from './i18n.mjs';
import {makeStage,ease} from './stage.mjs';
import {makePainter} from './dawn.mjs';
import {bindChallenge} from './challenge.mjs';
import {makeExporter} from './share.mjs';

const $=id=>document.getElementById(id),game=$('game'),view=$('view'),desk=$('desk'),sky=$('dawn'),c=sky.getContext('2d'),lang=$('lang');
const pref=(k,v)=>{try{const key='toto-first-sun-'+k;return v===undefined?localStorage.getItem(key):localStorage.setItem(key,v)}catch{}};
const now=()=>performance.now()*.001,studio=false;
const query=new URLSearchParams(location.search);
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches&&!studio;
let locale=[query.get('lang'),pref('lang'),'ja'].find(k=>Object.hasOwn(languages,k));
const labels=()=>words[locale];
for(const [key,name] of Object.entries(languages))lang.add(new Option(name,key));lang.value=locale;
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
let muted=pref('mute')==='yes',ac,sounds={},voices=new Set(),snip=0;
function unlock(){
 try{
  if(!ac){
   ac=new AudioContext();
   for(const k of ['snip1','snip2','snip3','open','sun','tap']){
    fetch(k+'.mp3').then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).then(w=>sounds[k]=w).catch(()=>{})
   }
  }
  if(!muted&&ac.state==='suspended')ac.resume().catch(()=>{})
 }catch{}
}
function se(k,volume=1){
 if(muted||!sounds[k]||document.hidden)return;
 const node=ac.createBufferSource(),amp=ac.createGain();node.buffer=sounds[k];amp.gain.value=volume;
 node.connect(amp);amp.connect(ac.destination);voices.add(node);
 node.onended=()=>{voices.delete(node);node.disconnect();amp.disconnect()};node.start()
}
function quiet(){for(const node of voices)try{node.stop()}catch{}voices.clear()}
function click(){unlock();se('tap')}
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()});
const image=async src=>{const im=new Image();im.src=src;await im.decode();return im};
const [paper,fuji]=await Promise.all([image('paper.png'),image('fuji.png')]);
const stage=makeStage(desk,paper),paint=makePainter(fuji,labels,paper),exportPaint=makePainter(fuji,labels,paper);
const soundEvents=[[0,'open',1],[1.4,'sun',1]];
const exporter=makeExporter({labels,muted:()=>muted,quiet,click,now,paint:exportPaint,soundEvents});
let result=null,box,points=[],gold=false,done=false,paused=false,notice='',dirty=true;
let angle=-1.22,drag=null,warning='',snipped=-10,t0=0,bell=false,started=false,excursion=0,lastPaint=-3;
const origin=()=>({x:0,y:gold?.83:1.44}),tip=()=>points.at(-1)||origin();
function layout(){
 const bounds=desk.getBoundingClientRect(),a=$('area').getBoundingClientRect();
 const dpr=studio?2:Math.min(devicePixelRatio||1,2.35,1540/Math.max(bounds.width,bounds.height));
 const w=bounds.width,h=bounds.height,wide=w>=h,max=gold?1:1.6;
 const u=Math.min(a.width*(wide?.84:gold?.76:.704),a.height/max);
 const x=a.left-bounds.left+(a.width-u)*.5,y=a.top-bounds.top+(a.height-max*u)*.5;
 box={x,y,w,h,u,max};
 for(const canvas of [desk,sky]){
  const rect=canvas.getBoundingClientRect();
  canvas.width=Math.max(1,Math.round(rect.width*dpr));canvas.height=Math.max(1,Math.round(rect.height*dpr))
 }
 $('start').style.left=x+'px';$('start').style.top=(y+origin().y*u)+'px';
 dirty=true
}
function hint(){
 const w=labels(),label=warning||(drag!==null?(gold?'goldAim':'aim'):points.length?'resume':gold?'goldHint':'hint');
 $('hint').textContent=w[label];desk.setAttribute('aria-label',w[label]);
 $('start').hidden=!!points.length||!!result;
}
function ui(){
 const l=labels();
 document.documentElement.lang=locale;document.title=l.title+' | TOTO';
 game.dataset.phase=done?'result':result?'finishing':points.length?'playing':'ready';
 $('title').textContent=gold?l.gold:locale==='ja'?l.title.replace('、','、\n'):l.title;
 $('seal').hidden=locale!=='ja';
 $('normal').hidden=!gold||!!result;$('logo').hidden=!$('normal').hidden;
 $('normal').setAttribute('aria-label',l.normal);$('normal').title=l.normal;
 $('sound').setAttribute('aria-pressed',String(!muted));$('sound').setAttribute('aria-label',l.audio);
 $('clear').disabled=!!result;
 for(const key of ['start','clear','retry','replay','send','gold','ad','terms','round'])$(key).textContent=l[key];
 $('results').hidden=!done;
 $('score').textContent=done?result.score.toFixed(1)+'%':'';
 $('notice').textContent=l[notice]||'';$('notice').hidden=!notice;
 hint();challenge.refresh();dirty=true
}
const challenge=bindChallenge({button:$('challenge'),gameId:game.dataset.game,
 getResult:()=>done&&!gold?result:null,
 pause(){paused=true;quiet();notice='wait';ui()},
 resume(){paused=false;dirty=true},
 start(token){if(!done||gold||result!==token)return false;reset(true);return true},
 onStatus(status){notice=['closed','cancelled'].includes(status)?'closed':'none';ui()}
});
function reset(special=false){
 gold=special;done=started=bell=false;result=null;notice=warning='';drag=null;
 angle=-1.22;snipped=-10;points=[];excursion=0;
 $('craft').style.opacity='1';
 c.clearRect(0,0,sky.width,sky.height);layout();ui()
}
function play(){
 t0=now();done=false;bell=false;notice='';quiet();se('open');
 $('craft').style.opacity='1';ui()
}
function reject(code){
 points=[];excursion=0;angle=-1.22;drag=null;warning=code;snipped=-10;ui()
}
function begin(id,p,time){
 if(drag!==null||result||paused)return false;
 const reach=Math.max(32/box.u,.119);
 if(points.length){
  if(distance(tip(),p)>reach*1.55){warning='resume';hint();return false}
 }else{
  const at=origin(),max=box.max;
  if(distance(p,at)<reach||((p.x<.41&&p.x>0&&p.y>at.y-.25&&p.y<at.y)||(p.x<0&&p.x>-.28&&p.y>at.y&&p.y<max+.45)))p=at;
  if(Math.abs(p.x)>reach||p.y<-.02||p.y>max+.02){warning=gold?'goldHint':'hint';hint();return false}
  points.push({x:0,y:Math.min(max-.015,Math.max(.015,p.y))});
  if(!started){started=true;document.dispatchEvent(new Event('koyotap:game-start'))}
 }
 drag=id;warning='';ui();return true
}
function finish(p){
 const end=gold?{x:p.x,y:0}:{x:0,y:p.y};
 const attempt=cutShape([...points,end],gold);
 if(!attempt.ok){reject(attempt.error);return}
 drag=null;points=attempt.cut;result=attempt;play()
}
function move(id,p,time,release=false){
 if(drag!==id||result||paused)return;
 const prev=tip(),max=box.max;
 if(points.length===1&&p.x<=.009)return;
 if(distance(p,prev)<.005&&!release)return;
 const exit=gold?p.y:p.x,prior=gold?prev.y:prev.x;
 const near=release?Math.max(.068,18/box.u):.002;
 if(excursion>.055&&exit<=near){
  if(exit<0&&prior>0){
   const k=prior/(prior-exit);p={x:prev.x+(p.x-prev.x)*k,y:prev.y+(p.y-prev.y)*k}
  }
  finish(p);return
 }
 if(p.x>=1||p.y>=max||p.y<=0||p.x<=0){reject('edge');return}
 if(distance(p,prev)<.005)return;
 const heading=Math.atan2(p.y-prev.y,p.x-prev.x);
 const diff=heading-angle;
 angle+=Math.atan2(Math.sin(diff),Math.cos(diff))*(points.length<2?1:.63);
 points.push(p);excursion=Math.max(excursion,p.x);dirty=true;
 if(time-snipped>.128){snipped=time;se('snip'+(1+snip++%3))}
}
function lift(id,p){
 if(drag!==id)return;
 if(p)move(id,p,now(),true);
 if(drag!==id)return;
 drag=null;if(points.length===1)points=[];
 ui()
}
function coords(e){
 const r=desk.getBoundingClientRect();
 return {x:(e.clientX-r.left-box.x)/box.u,y:(e.clientY-r.top-box.y)/box.u}
}
let anchor;
function continued(e){
 const p=coords(e);
 if(!anchor)return p;
 // As the finger moves, smoothly blend the initial placement error away.
 const weight=1-ease(distance(p,anchor.down)*box.u,1,56);
 if(!weight){anchor=null;return p}
 return {x:p.x+anchor.x*weight,y:p.y+anchor.y*weight}
}
desk.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary)return;
 e.preventDefault();unlock();
 const down=coords(e),resume=points.length>0;
 if(begin(e.pointerId,down,now())){
  anchor=resume?{x:tip().x-down.x,y:tip().y-down.y,down}:null;
  desk.setPointerCapture(e.pointerId)
 }
});
desk.addEventListener('pointermove',e=>{
 if(drag!==e.pointerId)return;
 const coalesced=e.getCoalescedEvents?.();
 for(const sample of coalesced?.length?coalesced:[e])move(e.pointerId,continued(sample),now())
});
desk.addEventListener('pointerup',e=>{if(e.pointerId===drag)lift(e.pointerId,continued(e))});
for(const name of ['pointercancel','lostpointercapture'])desk.addEventListener(name,e=>lift(e.pointerId));
desk.oncontextmenu=e=>e.preventDefault();
desk.onkeydown=e=>{
 if(result||paused)return;
 const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
 if(e.key==='Escape'){reset(gold);return}
 if(!delta||drag!==null&&drag!=='key')return;
 e.preventDefault();unlock();
 if(drag===null)begin('key',tip(),now());
 const step=e.shiftKey?.012:.042;
 move('key',{x:tip().x+step*delta[0],y:tip().y+step*delta[1]},now())
};
desk.onblur=()=>lift('key');
$('sound').onclick=()=>{muted=!muted;pref('mute',muted?'yes':'no');quiet();if(!muted)click();ui()};
lang.onchange=()=>{locale=lang.value;pref('lang',locale);ui()};
$('clear').onclick=()=>{if(!result){quiet();click();reset(gold)}};
$('normal').onclick=()=>{if(gold&&!result){click();reset()}};
$('retry').onclick=()=>{if(done&&!paused){quiet();click();reset()}};
$('replay').onclick=()=>{if(done&&!paused){unlock();play()}};
$('send').onclick=()=>{if(done&&!paused)exporter.open(result)};
function paintFrame(time){
 if(paused||(!studio&&document.hidden)||$('export').open)return;
 if(!dirty&&(done||reduce&&!result||time-lastPaint<(result||drag!==null?1/70:1/24)))return;
 lastPaint=time;dirty=false;
 const elapsed=result?(reduce?Math.min(5.2,(time-t0)*4):time-t0):-1;
 if(!result||elapsed<1.68){
  stage.draw({box,gold,points,tip:tip(),angle,snipped,drag:drag!==null,now:time,result,elapsed,reduce})
 }
 if(result){
  if(!bell&&elapsed>=1.4){se('sun');bell=true}
  $('craft').style.opacity=String(1-ease(elapsed,1.15,1.65));
  if(elapsed>1.13)paint(c,sky.width,sky.height,result,done?5.2:elapsed);
  if(!done&&elapsed>=4.19){done=true;ui()}
 }
}
function tick(){paintFrame(now());requestAnimationFrame(tick)}
reset();
if(!studio){new ResizeObserver(()=>layout()).observe(view);requestAnimationFrame(tick)}
