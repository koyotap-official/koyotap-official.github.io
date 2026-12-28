import {N,TAU,clamp,angle,Batter,recipes,CAP,LAST} from './play.mjs?v=gold1';
import {scene,X,Y,overlay} from './view.mjs?v=gold1';
import {lines,names} from './i18n.mjs';
import {words} from './gold.mjs';
import {bindChallenge} from './challenge.mjs';
const el=s=>document.querySelector(s),root=el('main'),fx=el('#fx'),c=fx.getContext('2d'),lang=el('#lang'),sound=el('#sound'),bake=el('#bake'),reset=el('#reset'),title=el('h1'),note=el('#note'),tipText=el('#tip');
const pref=(key,value)=>{try{if(value==null)return localStorage.getItem('toto-last-drop.'+key);localStorage.setItem('toto-last-drop.'+key,String(value))}catch{}};
const query=new URL(location.href).searchParams.get('lang');
let locale=[query,pref('locale'),'ja'].filter(Boolean).map(s=>s.toLowerCase().split('-')[0]).find(k=>Object.hasOwn(lines,k));
for(const [k,v] of Object.entries(names))lang.add(new Option(v,k));
lang.value=locale;document.documentElement.lang=locale;
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
let audio=pref('sound')==='on';
const cues={swipe:new Audio('swipe.mp3'),finish:new Audio('finish.mp3'),reset:new Audio('reset.mp3')};
function se(key,rate=1){
 if(!audio||document.hidden)return;
 const a=cues[key];a.volume=.34;a.playbackRate=rate;a.currentTime=0;a.play().catch(()=>{});
}
const loadImage=async src=>{const i=new Image();i.src=src;await i.decode();return i};
const [food,ladle]=await Promise.all([loadImage('batter.png'),loadImage('ladle.png')]);
const draw=scene(el('#cake'),food);
let gold=false,foil,challenge,paused=false,dose=0,notice=0;
const offer=el('#challenge');
const bestKey=()=> (gold?'gold-best':'best')+pancake.recipe;
// Preload both surfaces before offering a video. A failed download never costs a view.
const skinReady=Promise.all([loadImage('gold-batter.png'),loadImage('gold-kitchen.png')])
 .then(([skin])=>{foil=skin;challenge?.refresh();return true}).catch(()=>false);
let counted=false;
let pancake,r,step,aim,tip,trail,hit,score,flip,stamp,pressed,prev,ready,requested,guide,keyboard,theta,dirty,seen,best=0,frame=0;
function fit(){
 const width=root.clientWidth;
 for(const e of [title,note,tipText,el('#reset span'),el('#bake span')]){
  if(!e.textContent)continue;
  e.style.fontSize='';const action=e.parentElement.tagName==='BUTTON';
  const gap=action?(getComputedStyle(e.parentElement.querySelector('svg')).display==='none'?10:width*.095+5):width*.02;
  const limit=action?e.parentElement.clientWidth-gap:e.clientWidth;
  const size=parseFloat(getComputedStyle(e).fontSize);
  if(e.scrollWidth>limit+1)e.style.fontSize=Math.max(12,Math.floor(size*limit/e.scrollWidth))+'px';
 }
}
function renderUI(){
 const t=lines[locale].split('|'),w=words[locale].split('|'),done=!!score;
 document.documentElement.lang=locale;document.title=(gold?w[0]:t[14])+' | TOTO';
 root.classList.toggle('gold',gold);
 el('.copy').dataset.gold=w[0];
 el('#ad-label').textContent=w[2];el('#prize-name').textContent=w[1];el('#prize-rule').textContent=w[3];
 root.classList.toggle('done',done);
 reset.toggleAttribute('data-kt-retry',done);
 el('#buttons').toggleAttribute('data-kt-result',done);
 if(done)root.dataset.phase='result';
 else if(!pancake.changed)root.dataset.phase='ready';
 const label=n=>n.toFixed(1)+'%';
 title.textContent=done?t[4]+' '+label(score.score):gold?w[0]:t[0];
 tipText.textContent=done?(notice?w[notice]:t[score.score>=93?7:score.out?6:5]):(ready?t[11]:gold?w[4]:t[1]);
 note.textContent=done?(gold?w[6]:t[10])+'  '+label(best):gold?w[5]:t[2];
 sound.setAttribute('aria-label',t[13]);sound.setAttribute('aria-pressed',String(audio));
 const restart=gold?w[7]:done?t[8]:t[12];
 reset.hidden=gold&&!done;
 reset.setAttribute('aria-label',restart);reset.title=restart;
 el('#reset span').textContent=done?restart:'';
 el('#bake span').textContent=done?t[9]:t[3];
 fx.setAttribute('aria-label',title.textContent+' '+tipText.textContent);
 challenge?.refresh();fit();dirty=true;
}
function start(recipe,special=false){
 gold=special;dose=0;notice=0;
 pancake=new Batter(recipe);r=pancake.r.slice();step=performance.now();
 theta=recipes[recipe][0][0];aim={x:256*Math.cos(theta),y:256*Math.sin(theta)};
 tip={x:280,y:-315};trail=[];hit={when:-999};score=null;flip=0;stamp=-1;
 pressed=null;ready=false;guide=true;requested=false;keyboard=false;dirty=true;seen=-1;
 best=Number(pref(bestKey()))||0;renderUI();
}
lang.onchange=()=>{locale=lang.value;pref('locale',locale);renderUI()};
sound.onclick=()=>{audio=!audio;pref('sound',audio?'on':'off');if(!audio)for(const a of Object.values(cues))a.pause();se('finish');renderUI()};
reset.onclick=()=>{se('reset');start(pancake.recipe)};
bake.onclick=()=>{
 if(score){se('reset');start((pancake.recipe+1)%recipes.length);return}
 if(requested)return;
 if(pressed!=null)release(pressed);
 requested=true;dirty=true;
};
function finish(){
 score=pancake.rate();
 const i=score.index,a=angle(i);score.out=Math.hypot(pancake.r[i]*Math.cos(a)-score.cx,pancake.r[i]*Math.sin(a)-score.cy)>score.mean;
 best=Math.max(score.score,best);pref(bestKey(),best);se('finish',gold?1.5:1.16);renderUI()
}
function pos(e){
 const b=fx.getBoundingClientRect();return {x:(e.clientX-b.left)*1024/b.width-X,y:(e.clientY-b.top)*1024/b.height-Y}
}
function available(){return Math.max(0,pancake.left-trail.reduce((q,d)=>q+d.amount,0))}
function feed(t){
 if(pressed==null)return;
 const dt=Math.max(0,t-prev);prev=t;
 dose+=pancake.pour(aim.x,aim.y,Math.min(Math.max(0,available()-LAST),dt*.100));
 if(available()<=LAST+.0001)drip(t);
}
function drip(t){
 const amount=Math.min(LAST,available());
 if(amount>0)trail.push({...aim,amount,dose,start:t,fromX:tip.x,fromY:tip.y+48,length:reduce.matches?50:245});
 pressed=null;dirty=true;
}
function press(id,p){
 if(score){guide=!guide;dirty=true;return}
 if(pressed!=null||requested||available()<=0)return;
 if(!counted){counted=true;document.dispatchEvent(new Event('koyotap:game-start'))}
 root.dataset.phase='playing';
 aim=p;pressed=id;prev=performance.now();se('swipe',1.02);
 dose=pancake.pour(aim.x,aim.y,Math.min(Math.max(0,available()-LAST),2.5));dirty=true;
}
function release(id){
 if(pressed!==id||id==null)return;
 const now=performance.now();feed(now);if(pressed!==null)drip(now);
}
fx.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary)return;
 const p=pos(e);if(Math.hypot(p.x,p.y)>486)return;
 e.preventDefault();fx.setPointerCapture(e.pointerId);keyboard=false;press(e.pointerId,p)
};
fx.onpointermove=e=>{
 if(pressed!==e.pointerId)return;
 feed(performance.now());const p=pos(e),limit=Math.max(1,Math.hypot(p.x,p.y)/421);
 aim={x:p.x/limit,y:p.y/limit}
};
fx.onpointerup=fx.onpointercancel=fx.onlostpointercapture=e=>release(e.pointerId);
fx.oncontextmenu=e=>e.preventDefault();
fx.onkeydown=e=>{
 if(e.key.startsWith('Arrow')){
  e.preventDefault();keyboard=true;theta+=['ArrowLeft','ArrowUp'].includes(e.key)?-.085:.085;
  aim={x:265*Math.cos(theta),y:265*Math.sin(theta)};dirty=true;
 }else if(e.code==='Space'){e.preventDefault();if(!e.repeat){keyboard=true;press('key',aim)}}
 else if(e.key==='Enter'&&!e.repeat)bake.click()
};
fx.onkeyup=e=>{if(e.code==='Space')release('key')};
fx.onblur=()=>release('key');
function cancel(){if(pressed!=null)drip(performance.now());for(const a of Object.values(cues))a.pause()}
window.addEventListener('blur',cancel);
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel();else{dirty=true;frame=0}});
function tick(){
 requestAnimationFrame(tick);if(document.hidden||paused)return;
 const time=performance.now(),still=reduce.matches;
 if(!dirty&&time-frame<(still&&pressed==null&&!trail.length&&!requested?150:pressed!=null||trail.length||requested&&!score?13:32))return;
 frame=time;
 const dt=Math.min(85,time-step);step=time;feed(time);
 while(trail.length&&time-trail[0].start>=trail[0].length){
  const d=trail.shift();pancake.pour(d.x,d.y,d.amount,true);hit={...d,when:time};se('finish',.83);
  if(gold)pancake.coast(d.x,d.y,d.dose,d.start+d.length);
 }
 if(gold&&pancake.heat.length)pancake.settle(time);
 if(!ready&&pancake.left<.0001){ready=true;renderUI()}
 const held=pressed!==null;
 const resting=pancake.changed>0||trail.length>0;
 const tx=held?clamp(aim.x+(aim.x>40?-100:100),-382,399):(resting?352:280);
 const ty=held?clamp(aim.y-136,-388,330):(resting?-366:-315);
 const smooth=still?1:1-Math.exp(-dt/52);tip.x+=(tx-tip.x)*smooth;tip.y+=(ty-tip.y)*smooth;
 let change=seen!==pancake.changed;
 seen=pancake.changed;
 for(let i=0;i<N;i++){
  if(Math.abs(pancake.r[i]-r[i])>.004){r[i]+=(pancake.r[i]-r[i])*smooth;change=true}
  else if(r[i]!==pancake.r[i]){r[i]=pancake.r[i];change=true}
 }
 if(requested&&!score&&!trail.length&&!pancake.heat.length&&time-hit.when>(still?0:140)){
  if(stamp<0){r.set(pancake.r);stamp=time;change=true;se('swipe',1.4)}
  flip=still?1:clamp((time-stamp)/565);if(flip===1)finish();
 }
 if(change||flip>0&&!score||dirty||stamp===time)draw(r,flip,change||dirty,gold?foil:food);
 overlay(c,ladle,{r,time,held,left:available()/CAP,tip,trail,hit,score,flip,still,first:!pancake.changed&&!trail.length,guide,aim,keyboard,gold,heat:pancake.heat});
 dirty=false
}
root.hidden=false;start(0);new ResizeObserver(fit).observe(root);window.addEventListener('resize',fit);
challenge=bindChallenge({
 button:offer,gameId:root.dataset.game,
 getResult:()=>!gold&&foil&&pancake.changed&&score?score:null,
 pause(){paused=true;cancel();tipText.textContent=words[locale].split('|')[10]},
 resume(){paused=false;step=performance.now();dirty=true},
 start(token){
  if(gold||token!==score||!foil)return false;
  start(pancake.recipe,true);se('finish',1.7);return true;
 },
 onStatus(state){
  notice=['closed','cancelled'].includes(state)?9:['empty','error','timeout','failed'].includes(state)?8:0;
  renderUI();
 }
});
requestAnimationFrame(tick);
