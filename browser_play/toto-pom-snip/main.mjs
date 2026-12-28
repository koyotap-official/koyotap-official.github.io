import {Trim,pose,local} from './play.mjs';
import {scene,paint} from './view.mjs';
import {names,lines} from './i18n.mjs';
import {bindChallenge} from './challenge.mjs';
const el=s=>document.querySelector(s),root=el('main'),fx=el('#fx'),ctx=fx.getContext('2d'),lang=el('#lang'),sound=el('#sound'),finish=el('#finish'),reset=el('#reset'),goal=el('#goal'),tip=el('#tip'),offer=el('#challenge');
const pref=(k,v)=>{try{if(v===undefined)return localStorage.getItem('pom-snip.'+k);localStorage.setItem('pom-snip.'+k,String(v))}catch{}};
const q=new URL(location.href).searchParams.get('lang');
let locale=[q,pref('lang'),'ja'].filter(Boolean).map(x=>x.toLowerCase().split('-')[0]).find(x=>Object.hasOwn(names,x));
for(const [k,v] of Object.entries(names))lang.add(new Option(v,k));lang.value=locale;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const loadImage=async src=>{const i=new Image();i.src=src;await i.decode();return i};
const [coatMap,shears]=await Promise.all([loadImage('coat.png'),loadImage('shears.png')]);
const draw=scene(el('#fur'),coatMap);
let audio=pref('sound')==='on',paused=false;
const cues={swipe:new Audio('swipe.mp3'),finish:new Audio('finish.mp3'),reset:new Audio('reset.mp3')};
function mute(){for(const a of Object.values(cues))a.pause()}
function se(k,rate=1){
 if(!audio||paused||document.hidden)return;
 const a=cues[k];a.volume=.37;a.playbackRate=rate;a.currentTime=0;a.play().catch(()=>{});
}
let coat,special,clockStart,drag,hit,score,guide,notice,seen=false,challenge,frame=0,dirty=true;
const modeKey=()=>(special?'tilt':'best')+coat.recipe;
const best=()=>Number(pref(modeKey()))||0;
function renderUI(){
 const t=lines[locale].split('|'),done=!!score;
 document.documentElement.lang=locale;document.title=t[special?12:0]+' | TOTO';
 root.classList.toggle('done',done);root.classList.toggle('wiggle',special);
 root.dataset.phase=done?'result':coat.changed?'playing':'ready';
 reset.hidden=special&&!done;
 reset.toggleAttribute('data-kt-retry',done);
 el('#buttons').toggleAttribute('data-kt-result',done);
 const label=done&&special?t[14]:t[3];
 reset.setAttribute('aria-label',label);el('#reset span').textContent=done?label:'';
 finish.textContent=done?t[4]:t[2];
 goal.textContent=done?t[5]+' '+score.score.toFixed(1)+'%':t[special?12:0];
 tip.textContent=notice?t[notice]:done?t[score.score>=89?6:score.short?7:8]+' · '+t[9]+' '+best().toFixed(1)+'%':t[special?13:1];
 fx.setAttribute('aria-label',goal.textContent+' '+tip.textContent);
 sound.setAttribute('aria-label',t[20]);sound.setAttribute('aria-pressed',String(audio));
 el('#label').textContent=t[15];el('#reward b').textContent=t[12];el('#reward small').textContent=t[16];
 challenge?.refresh();dirty=true;
}
function start(recipe,bonus=false){
 coat=new Trim(recipe);special=bonus;score=null;drag=null;hit=null;notice=0;guide=true;clockStart=performance.now();renderUI()
}
function current(t){
 if(!special||score)return pose(0,false);
 if(reduce.matches)return pose((coat.changed+1)*975,true);
 return pose(t-clockStart,true);
}
function begin(id,p){
 if(paused||drag)return;
 if(score){guide=!guide;dirty=true;return}
 drag={id,a:p,b:p};notice=0;renderUI();
}
function end(id,p){
 if(!drag||id!==drag.id||paused)return;
 const now=performance.now(),o=current(now);
 const cut=coat.cut(local(drag.a,o),local(p||drag.b,o));
 drag=null;
 if(cut.removed.length){
  hit={...cut,when:now,o};se('swipe',1.45);
  if(!seen){seen=true;document.dispatchEvent(new Event('koyotap:game-start'))}
 }else{notice=cut.safe?10:11;se('reset',.75)}
 renderUI()
}
function pos(e){const b=fx.getBoundingClientRect();return {x:(e.clientX-b.left)*1024/b.width-512,y:(e.clientY-b.top)*1024/b.height-512}}
fx.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary||drag||paused)return;
 e.preventDefault();fx.setPointerCapture(e.pointerId);begin(e.pointerId,pos(e))
};
fx.onpointermove=e=>{if(drag?.id===e.pointerId){drag.b=pos(e);dirty=true}};
fx.onpointerup=e=>end(e.pointerId,pos(e));
function cancel(){drag=null;dirty=true}
fx.onpointercancel=fx.onlostpointercapture=e=>{if(e.pointerId===drag?.id)cancel()};
fx.oncontextmenu=e=>e.preventDefault();
let compass=0,depth=314;
fx.onkeydown=e=>{
 if(e.code==='Enter'){e.preventDefault();if(!e.repeat)finish.click();return}
 if(score||paused||drag&&drag.id!=='key')return;
 if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))return;
 e.preventDefault();
 if(e.code==='ArrowLeft')compass-=.12;if(e.code==='ArrowRight')compass+=.12;
 if(e.code==='ArrowUp')depth=Math.min(430,depth+9);if(e.code==='ArrowDown')depth=Math.max(185,depth-9);
 const v=x=>({x:x*Math.cos(compass)+depth*Math.sin(compass),y:x*Math.sin(compass)-depth*Math.cos(compass)});
 drag={id:'key',a:v(-174),b:v(174)};dirty=true;
 if(e.code==='Space'&&!e.repeat)end('key')
};
fx.onblur=()=>{if(drag?.id==='key')cancel()};
finish.onclick=()=>{
 if(paused)return;
 if(score){se('reset');start((coat.recipe+1)%3);return}
 if(!coat.changed){notice=10;renderUI();return}
 cancel();hit=null;score=coat.rate();notice=0;pref(modeKey(),Math.max(best(),score.score));se('finish',score.score>=89?1.38:1.07);renderUI()
};
reset.onclick=()=>{if(!paused&&(!special||score)){se('reset');start(coat.recipe)}};
lang.onchange=()=>{locale=lang.value;pref('lang',locale);renderUI()};
sound.onclick=()=>{audio=!audio;pref('sound',audio?'on':'off');if(!audio)mute();else se('finish');renderUI()};
window.addEventListener('blur',()=>{cancel();mute()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancel();mute()}else dirty=true});
function render(time){
 const o=current(time);
 draw(coat,o);paint(ctx,shears,coat,{o,time,drag,score,hit,still:reduce.matches,guide});
 dirty=false;frame=time;
}
function tick(){
 requestAnimationFrame(tick);if(paused||document.hidden)return;
 const t=performance.now();
 if(!dirty&&(reduce.matches||t-frame<(special?16:32)||coat.changed&&!score&&!special&&!drag&&t-hit.when>720))return;
 render(t)
}
root.hidden=false;start(0);
challenge=bindChallenge({
 button:offer,gameId:root.dataset.game,
 getResult:()=>special?null:score,
 pause(){paused=true;mute();tip.textContent=lines[locale].split('|')[17]},
 resume(){paused=false;dirty=true},
 start(token){if(special||token!==score)return false;start(coat.recipe,true);se('finish',1.64);return true},
 onStatus(state){notice=['closed','cancelled'].includes(state)?19:['empty','timeout','failed','error'].includes(state)?18:0;renderUI()}
});
requestAnimationFrame(tick);
