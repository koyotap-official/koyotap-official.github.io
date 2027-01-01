import {makeBlank,shave,buildRun,analyze} from './physics.mjs';
import {languages,words} from './i18n.mjs';
import {makeStage} from './stage.mjs';
import {bindChallenge} from './challenge.mjs';
import {makeExporter} from './share.mjs';

const $=id=>document.getElementById(id),game=$('game'),desk=$('desk'),view=$('view'),lang=$('lang');
const now=()=>performance.now()*.001,studio=false;
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches&&!studio;
const pref=(k,v)=>{try{const key='toto-stray-top-'+k;return v===undefined?localStorage.getItem(key):localStorage.setItem(key,v)}catch{}};
let locale=[new URLSearchParams(location.search).get('lang'),pref('lang'),'ja'].find(k=>Object.hasOwn(languages,k));
for(const [k,name] of Object.entries(languages))lang.add(new Option(name,k));lang.value=locale;
const labels=()=>words[locale];
let muted=pref('mute')==='yes',ac,voices=new Set(),sounds={},rub=0;
const clips={};
for(const k of ['rub1','rub2','rub3','tap','whirr','spin','swat','hit','finish'])
 clips[k]=fetch(k+'.mp3').then(r=>r.arrayBuffer()).catch(()=>null);
function unlock(){
 try{
  if(!ac){
   ac=new AudioContext();
   for(const [key,buffer] of Object.entries(clips))buffer.then(b=>ac.decodeAudioData(b)).then(clip=>sounds[key]=clip).catch(()=>{})
  }
  if(!muted&&ac.state==='suspended')ac.resume().catch(()=>{})
 }catch{}
}
function se(k,volume=1,cut){
 if(muted||document.hidden||!sounds[k])return;
 const n=ac.createBufferSource(),gain=ac.createGain();
 n.buffer=sounds[k];n.connect(gain);gain.connect(ac.destination);gain.gain.value=volume;
 if(cut){
  gain.gain.setValueAtTime(volume,ac.currentTime+cut-.24);
  gain.gain.linearRampToValueAtTime(0,ac.currentTime+cut)
 }
 voices.add(n);n.onended=()=>{n.disconnect();gain.disconnect();voices.delete(n)};n.start()
}
function quiet(){for(const n of voices)try{n.stop()}catch{}voices.clear()}
function click(){unlock();se('tap')}
const images={};
await Promise.all(['wood','tatami','room'].map(async k=>{const im=new Image();im.src=k+'.png';await im.decode();images[k]=im}));
let radii=makeBlank(),stage=makeStage(desk,images,radii.length,reduced);
let special=false,result=null,done=false,paused=false,notice='',started=false;
let blank=0,warning='',angle=0;
let width,height,lastDraw=-5,dirty=true,changed=true,mouse=null,pointer=null,rubbing=null,lastRub=-5,lastChip=-5;
let t0=0,audioPlan=[],hiddenAt=null;
let demo=studio?null:$('rub-demo'),demoSize=null;
function layout(){
 const {width:w,height:h}=view.getBoundingClientRect(),scale=Math.min(2,devicePixelRatio||1,Math.sqrt(978000/(w*h)));
 if(demo)demoSize={w,h};
 width=Math.round(w*scale);height=Math.round(h*scale);dirty=true
}
// The hand lives outside the simulation. Only reproject when the view changes.
function placeDemo(){
 const {w,h}=demoSize;
 for(const [name,a] of [['from',-.025],['corner',.26],['to',.545]]){
  const p=stage.screenPoint(.966*Math.cos(a),.966*Math.sin(a));
  demo.style.setProperty('--'+name,'translate('+p.x*w+'px,'+p.y*h+'px)')
 }
 demoSize=null;demo.hidden=pointer!==null
}
function soundEvents(r){
 const events=[[0,'spin',1],[0,'whirr',.86,r.fallTime??r.hitTime]];
 if(r.fallTime)events.push([r.fallTime-.01,'hit',.75],[r.fallTime+.23,'tap',.52]);
 if(r.hitTime!=null)events.push([r.hitTime-.075,'swat',1]);
 for(const t of r.collisions)events.push([t-.01,'hit',1]);
 events.push([r.duration,'finish',.83]);return events
}
function cardLabel(ctx,w,h,msg,y,size,primary){
 ctx.font='1000 '+size+'px "Yu Gothic","Meiryo",system-ui,sans-serif';
 ctx.lineJoin='round';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.lineWidth=size*.195;ctx.strokeStyle='#fff6dc';ctx.strokeText(msg,w/2,y,w*.91);
 ctx.fillStyle=primary?'#9d260b':'#461d0c';ctx.fillText(msg,w/2,y,w*.91)
}
function paint(ctx,w,h,r,t){
 const finished=t>=r.duration,still=t===r.still;
 stage.frame(w,h,finished?r.still:t,r,r.gold,null);
 ctx.drawImage(desk,0,0,w,h);
 if(finished||still){
  const l=labels();
  cardLabel(ctx,w,h,l[r.outcome],h*.135,h*.062,false);
  cardLabel(ctx,w,h,l.round+' '+r.score.toFixed(1)+'%',h*.765,h*.069,true)
 }
}
const exporter=makeExporter({labels,muted:()=>muted,quiet,click,now,paint,soundEvents});
$('export').addEventListener('close',()=>{dirty=true});
const challenge=bindChallenge({button:$('challenge'),gameId:game.dataset.game,
 getResult:()=>done&&!special?result:null,
 pause(){paused=true;quiet();notice='wait';ui()},
 resume(){paused=false;dirty=true},
 start(token){if(!done||special||token!==result)return false;reset(true);se('tap');return true},
 onStatus(key){notice=['closed','cancelled'].includes(key)?'closed':'none';ui()}
});
function hint(){
 const l=labels(),text=l[warning]||(special?l.goldHint:l.hint);
 $('hint').textContent=text;
 $('hint').dataset.warning=warning;
 desk.setAttribute('aria-label',text)
}
function ui(){
 const l=labels();document.documentElement.lang=locale;document.title=l.title+' | TOTO';
 $('title').setAttribute('aria-label',special?l.gold:l.title);
 game.dataset.phase=done?'result':result?'finishing':started?'playing':'ready';
 game.classList.toggle('gold',special);
 $('title').replaceChildren();
 const lines=special?[l.gold]:locale==='ja'?l.title.replace('、','、\n').split('\n'):[l.title];
 for(const text of lines){
  const span=document.createElement('span');span.textContent=span.dataset.label=text;$('title').append(span)
 }
 hint();
 $('normal').hidden=!special||!!result;$('normal').setAttribute('aria-label',l.normal);
 $('logo').hidden=!$('normal').hidden;
 $('sound').setAttribute('aria-pressed',String(!muted));$('sound').setAttribute('aria-label',l.audio);
 for(const id of ['clear','round','retry','replay','send','gold','terms','ad'])$(id).textContent=l[id];
 $('spin').textContent=special?l.fight:l.spin;
 $('results').hidden=$('outcome').hidden=!done;
 $('outcome').textContent=done?l[result.outcome]:'';
 $('outcome').dataset.label=$('outcome').textContent;
 $('outcome').setAttribute('aria-label',$('outcome').textContent);
 $('score').textContent=done?result.score.toFixed(1)+'%':'';
 $('notice').hidden=!notice;$('notice').textContent=l[notice]||'';
 challenge.refresh();dirty=true
}
function reset(gold=false){
 quiet();special=gold;result=null;done=false;started=false;notice='';
 radii=makeBlank(blank);angle=0;warning='';pointer=rubbing=mouse=null;lastRub=lastChip=-5;changed=true;
 stage.reset();ui()
}
function start(){
 if(demo){demo.remove();demo=null}
 if(!started){started=true;document.dispatchEvent(new Event('koyotap:game-start'));ui()}
}
function spin(again=false){
 if(paused||(!again&&result))return;
 unlock();start();quiet();pointer=rubbing=mouse=null;notice='';done=false;
 if(!again){
  result=buildRun(radii,special);
  result.still=result.hitTime!=null?result.hitTime+.053:result.gold?2.69:result.duration;
 }
 t0=now();audioPlan=soundEvents(result);ui()
}
function begin(id,p){
 if(result||paused||pointer!==null||!p)return;
 if(demo)demo.hidden=true;
 pointer=id;mouse=p;dirty=true
}
function move(id,p,time){
 if(pointer!==id||!p||!mouse||result)return;
 const a=mouse;mouse=p;
 const distance=Math.hypot(a.x-p.x,a.z-p.z);
 if(distance>.81||distance<.0001)return;
 const contact={paint:false};
 if(shave(radii,a,p,contact)>.00008){
  start();changed=true;rubbing=p;
  if(time-lastChip>=.02){stage.scatter(p,time,contact.paint,special);lastChip=time}
  if(time-lastRub>=.135){se('rub'+(1+rub++%3));lastRub=time}
 }else rubbing=null;
 dirty=true
}
function end(id){
 if(id!==pointer)return;
 pointer=rubbing=mouse=null;dirty=true;
 if(demo&&!demoSize)demo.hidden=false
}
function pos(e){
 const r=desk.getBoundingClientRect();return stage.xy((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)
}
desk.addEventListener('pointerdown',e=>{
 if(result||paused||!e.isPrimary||e.button!==0)return;
 e.preventDefault();unlock();begin(e.pointerId,pos(e));
 if(pointer===e.pointerId)desk.setPointerCapture(pointer)
});
desk.addEventListener('pointermove',e=>{
 if(pointer!==e.pointerId)return;
 const events=e.getCoalescedEvents?.();
 for(const p of events?.length?events:[e])move(e.pointerId,pos(p),now())
});
for(const k of ['pointerup','pointercancel','lostpointercapture'])desk.addEventListener(k,e=>end(e.pointerId));
desk.oncontextmenu=e=>e.preventDefault();
desk.onkeydown=e=>{
 if(result||paused||pointer!==null&&pointer!=='key')return;
 if(e.key==='Enter'){e.preventDefault();spin();return}
 if(e.key==='Escape'){reset(special);return}
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();unlock();
 const tip=a=>({x:Math.cos(a)*(e.shiftKey?.78:.94),z:Math.sin(a)*(e.shiftKey?.78:.94)});
 if(pointer===null)begin('key',tip(angle));
 angle+=e.key==='ArrowRight'?.112:-.112;move('key',tip(angle),now())
};
desk.onkeyup=desk.onblur=()=>end('key');
$('spin').onclick=()=>spin();
$('sound').onclick=()=>{muted=!muted;pref('mute',muted?'yes':'no');quiet();if(!muted)click();ui()};
lang.onchange=()=>{locale=lang.value;pref('lang',locale);ui()};
$('clear').onclick=()=>{if(!result){reset(special);click()}};
$('normal').onclick=()=>{if(special&&!result){reset();click()}};
$('retry').onclick=()=>{
 if(!done||paused)return;
 if(result.outcome==='steady'||result.outcome==='win')blank=(blank+1)%3;
 reset();click()
};
$('replay').onclick=()=>{if(done&&!paused)spin(true)};
$('send').onclick=()=>{if(done&&!paused)exporter.open(result)};
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){quiet();hiddenAt=now();end(pointer)}
 else if(hiddenAt!==null){t0+=now()-hiddenAt;hiddenAt=null;dirty=true}
});
function render(time){
 if(paused||(!studio&&document.hidden)||$('export').open)return;
 if(!dirty&&(done||time-lastDraw<(result||pointer!==null||time-lastChip<.63?.014:.114)||(reduced&&!result&&time-lastChip>.63)))return;
 lastDraw=time;dirty=false;
 if(changed){
  stage.update(radii,special);changed=false;
  if(!result&&started){
   const s=analyze(radii),next=s.thin?'thin':s.nicked?'nick':'';
   if(next!==warning){warning=next;hint();if(next)se('hit',next==='thin'?.58:.32)}
  }
 }
 let t=time;
 if(result){
  t=Math.max(0,time-t0);
  while(audioPlan.length&&audioPlan[0][0]<=t){const [,k,g,cut]=audioPlan.shift();se(k,g,cut)}
  if(!done&&t>=result.duration){done=true;ui()}
  if(done)t=result.still
 }
 stage.frame(width,height,t,result,special,rubbing);
 if(demo&&demoSize)placeDemo()
}
function tick(){render(now());requestAnimationFrame(tick)}
reset();layout();render(now());$('loading').hidden=true;
if(!studio){new ResizeObserver(layout).observe(view);requestAnimationFrame(tick)}
