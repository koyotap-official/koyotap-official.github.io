import {append,judge} from './physics.mjs';
import {languages,words} from './i18n.mjs';
import {makeStage} from './stage.mjs';
import {bindChallenge} from './challenge.mjs';
import {makeExporter} from './share.mjs';
const $=id=>document.getElementById(id),game=$('game'),desk=$('desk'),view=$('view'),lang=$('lang');
const now=()=>performance.now()*.001,studio=false;
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches&&!studio;
const pref=(k,v)=>{try{const key='toto-chalk-circle-'+k;return v===undefined?localStorage.getItem(key):localStorage.setItem(key,v)}catch{}};
let locale=[new URLSearchParams(location.search).get('lang'),pref('lang'),'ja'].find(k=>Object.hasOwn(languages,k));
for(const [k,name] of Object.entries(languages))lang.add(new Option(name,k));lang.value=locale;
const labels=()=>words[locale];
let muted=!studio&&pref('mute')==='yes',ac,voices=new Set(),sounds={},rub=0;
const clips={};
for(const k of ['rub1','rub2','rub3','tap','spin','hit','finish'])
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
const image=new Image();image.src='board.png';await image.decode();
const paintBoard=makeStage(image),ctx=desk.getContext('2d',{alpha:false});
let special=false,result=null,done=false,paused=false,started=false,pointer=null,path=[],key=null,notice='',t0=now(),judgeAt=0,hiddenAt=null,dirty=true,lastRub=-2,stageTime=0,previousPaint=-1;
let audioPlan=[];
const challenge=bindChallenge({button:$('challenge'),gameId:game.dataset.game,
 getResult:()=>done&&!special?result:null,
 pause(){paused=true;quiet()},
 resume(){paused=false;dirty=true},
 start(token){if(!done||token!==result||special)return false;reset(true);se('finish',.48);return true},
 onStatus(k){notice=['closed','cancelled'].includes(k)?'closed':'none';ui()}
});
function ui(){
 const l=labels();document.documentElement.lang=locale;document.title=l.title+' | TOTO';
 const hint=special?l.goldHint:l.hint;
 desk.setAttribute('aria-label',hint);$('line').textContent=done?l[result.outcome]:special?l.gold:l.title;
 $('hint').textContent=done?l.round:hint;
 $('score').textContent=done?result.score.toFixed(1)+'%':'';
 $('results').hidden=!done;$('normal').hidden=!special||done;$('normal').setAttribute('aria-label',l.normal);
 $('retry').textContent=special?l.normal:l.retry;
 for(const name of ['replay','send','ad','terms','gold'])$(name).textContent=l[name];
 $('notice').hidden=!notice;$('notice').textContent=l[notice]||'';
 $('sound').setAttribute('aria-label',l.audio);$('sound').setAttribute('aria-pressed',String(!muted));
 game.dataset.phase=done?'result':result?'finishing':started?'playing':'ready';
 challenge.refresh();dirty=true
}
function reset(gold=false){
 quiet();replayAt=null;pointer=null;path=[];result=null;started=done=false;notice='';special=gold;key=null;lastRub=-2;audioPlan=[];t0=now();ui()
}
function begin(id,p){
 if(pointer!==null||paused||result||$('export').open||p.y<165||p.y>895)return;
 unlock();pointer=id;path=[];started=true;t0=now();lastRub=-2;move(id,p);
 document.dispatchEvent(new Event('koyotap:game-start'));ui()
}
function move(id,p){
 if(paused||pointer!==id||result)return;
 const t=now()-t0;
 if(append(path,p.x,p.y,t)&&t-lastRub>.124){
  se('rub'+(1+rub++%3),.56);lastRub=t
 }
 dirty=true
}
function end(id){
 if(paused||pointer!==id)return;
 pointer=null;key=null;
 result=judge(path,special);
 if(!result){reset(special);return}
 judgeAt=now();audioPlan=[[0,'tap',.68],[.09,'spin',.45],[.45,'rub1',.37],[.72,'rub2',.34],[1.1,result.score>=93?'finish':'hit',.84]];
 if(reduced)audioPlan=[[0,result.score>=93?'finish':'hit',.84]];
 ui()
}
function local(e){
 const b=desk.getBoundingClientRect();
 return {x:720*(e.clientX-b.left)/b.width,y:960*(e.clientY-b.top)/b.height}
}
desk.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||paused)return;
 if(result)return;
 begin(e.pointerId,local(e));
 if(pointer===e.pointerId){desk.setPointerCapture(pointer);e.preventDefault()}
});
desk.addEventListener('pointermove',e=>{
 if(e.pointerId!==pointer)return;
 const fine=e.getCoalescedEvents?.();
 for(const p of fine?.length?fine:[e])move(e.pointerId,local(p))
});
desk.addEventListener('pointerup',e=>{if(pointer===e.pointerId){move(pointer,local(e));end(e.pointerId)}});
for(const name of ['pointercancel','lostpointercapture'])desk.addEventListener(name,e=>{if(!paused&&pointer===e.pointerId)reset(special)});
for(const name of ['selectstart','dragstart','contextmenu'])desk.addEventListener(name,e=>e.preventDefault());
desk.addEventListener('keydown',e=>{
 if(paused||result||pointer!==null&&pointer!=='key')return;
 if(e.key==='Enter'||e.key===' '){e.preventDefault();if(pointer==='key')end('key');return}
 if(e.key==='Escape'&&pointer==='key'){reset(special);return}
 const dir={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!dir)return;
 e.preventDefault();
 if(!key){key={x:360,y:320};begin('key',key)}
 const step=e.shiftKey?48:22;
 move('key',{x:key.x+step*dir[0],y:key.y+step*dir[1]});key=path.at(-1)
});
$('lang').onchange=()=>{locale=lang.value;pref('lang',locale);ui()};
$('sound').onclick=()=>{muted=!muted;pref('mute',muted?'yes':'no');if(muted)quiet();else click();ui()};
$('normal').onclick=$('retry').onclick=()=>{if(!paused){reset();click();desk.focus({preventScroll:true})}};
function soundEvents(r){
 const events=[];
 for(let i=0;i<r.drawTime*7;i++)events.push([i/7,'rub'+(1+i%3),.45]);
 events.push([r.drawTime,'tap',.7],[r.drawTime+.09,'spin',.44],[r.drawTime+1.1,r.score>=93?'finish':'hit',.81]);
 return events
}
function paint(c,w,h,r,t){
 const jt=t-r.drawTime;
 let n=r.path.length;
 if(jt<0){
  const until=t/r.drawTime*(r.path.at(-1).t||1);
  n=1;while(n<r.path.length&&r.path[n].t<=until)n++
 }
 paintBoard(c,w,h,labels(),{mode:r.gold,path:r.path.slice(0,n),elapsed:t,r,judgeTime:jt})
}
const exporter=makeExporter({labels,muted:()=>muted,quiet,click,now,paint,soundEvents});
$('send').onclick=()=>{if(done&&!paused)exporter.open(result)};
$('export').addEventListener('close',()=>{dirty=true});
let replayAt=null;
$('replay').onclick=()=>{
 if(!done||paused)return;
 click();replayAt=now();audioPlan=soundEvents(result);done=false;notice='';ui()
};
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){quiet();hiddenAt=now();if(pointer!==null&&!paused)reset(special)}
 else if(hiddenAt!==null){const delta=now()-hiddenAt;judgeAt+=delta;t0+=delta;if(replayAt!==null)replayAt+=delta;hiddenAt=null;dirty=true}
});
function tick(){
 requestAnimationFrame(tick);
 if(paused||document.hidden||$('export').open)return;
 let cur=now(),t=cur-t0,jt=result?cur-judgeAt:-1;
 if(replayAt!==null){
  jt=cur-replayAt-result.drawTime;
  if(jt>=1.1)replayAt=null
 }
 if(result&&!done&&(reduced&&replayAt===null||jt>=1.1)){done=true;ui()}
 const audioTime=replayAt!==null?cur-replayAt:done?Infinity:jt;
 while(audioPlan.length&&audioPlan[0][0]<=audioTime){const [,k,g]=audioPlan.shift();se(k,g)}
 if(!dirty&&((done&&stageTime>1.44)||(!started&&reduced)))return;
 if(!dirty&&!result&&cur-previousPaint<1/32)return;
 previousPaint=cur;
 if(replayAt!==null)paint(ctx,desk.width,desk.height,result,cur-replayAt);
 else paintBoard(ctx,desk.width,desk.height,labels(),{mode:special,path,elapsed:t,r:result,judgeTime:jt,quiet:reduced,keyboard:key,demo:!started});
 stageTime=jt;dirty=false
}
ui();requestAnimationFrame(tick);
