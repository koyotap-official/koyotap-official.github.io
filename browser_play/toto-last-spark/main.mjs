import {stage,CLIMB,PAIR,SHOW} from './stage.mjs';
import {clamp,dist,space,stroke,lettering,build} from './shape.mjs';
import {languages,words,back} from './i18n.mjs';
import {bindChallenge} from './challenge.mjs';
import {makeExporter} from './share.mjs';
const $=id=>document.getElementById(id),game=$('game'),sky=$('sky'),sound=$('sound'),lang=$('lang');
const colors=[...document.querySelectorAll('[data-color]')],motion=matchMedia('(prefers-reduced-motion: reduce)');
const q=new URL(location.href).searchParams,studio=false;
const now=()=>performance.now()*.001;
function pref(id,v){
 if(q.has('qa')||studio)return;
 const key='toto.last-spark.v1.'+id;
 try{if(v!==undefined)localStorage.setItem(key,''+v);return localStorage.getItem(key)}catch{}
}
let locale=[q.get('lang'),pref('lang'),'ja'].find(k=>Object.hasOwn(languages,k));
for(const [key,name] of Object.entries(languages))lang.add(new Option(name,key));lang.value=locale;
const labels=()=>words[locale];
const sfx=Object.fromEntries(['trace','rise','shell','crackle','double','tap'].map(k=>[k,new Audio(k+'.mp3')]));
sfx.trace.loop=true;
let muted=pref('sound')==='off',paused=false;
function se(k,volume=1){
 if(muted||paused||document.hidden)return;
 const a=sfx[k];a.volume=.64*volume;a.currentTime=0;a.play().catch(()=>{})
}
function silence(){for(const a of Object.values(sfx))a.pause()}
let render,challenge,history=[[]],cursor=0,ink=0,pointer=null,path=[],moveText=null,tip=null,sketch=null;
let original=null,first=null,show=null,done=false,fired=0,flight=CLIMB,sep=PAIR,cues=[],notice=null,started=false;
let dirty=true,last=-100,lastMotion=-1,paper=null;
const current=()=>history[cursor];
const view=()=>{
 const w=sky.clientWidth,h=sky.clientHeight,v=space(w,h);
 if(paper)v.u=Math.min(w/paper.w,h/paper.h);
 return v
};
function ui(){
 const w=labels(),writing=!!current().length||pointer!==null;
 document.documentElement.lang=locale;document.title=w.title+' | TOTO';
 game.dataset.phase=done?'result':show?'finishing':writing?'playing':'ready';
 game.classList.toggle('filled',writing);game.classList.toggle('drawing',pointer!==null);
 $('solo').hidden=!first||!!show;$('solo').title=back[locale];$('solo').setAttribute('aria-label',back[locale]);
 $('title').textContent=first?w.first:w.title;
 $('hint').textContent=current().some(p=>p.type)?w.move:first&&writing?w.first:w.hint;
 $('editor').hidden=!!show;$('results').hidden=!done;
 for(const key of ['type','undo','redo','clear','close','fontSize']){$(key).title=w[key==='fontSize'?'size':key];$(key).setAttribute('aria-label',$(key).title)}
 const set=(k,title)=>$(k).textContent=w[title||k];
 set('retry','edit');set('replay');set('send');set('gold');set('ad');set('terms');set('textLabel','text');set('add');set('discard','cancel');
 $('launch').querySelector('span').textContent=w.launch;
 $('launch').disabled=!current().length||pointer!==null||!render;$('undo').disabled=cursor===0;$('redo').disabled=cursor===history.length-1;$('clear').disabled=!current().length;
 $('notice').hidden=!notice;$('notice').textContent=notice?w[notice]:'';
 sound.setAttribute('aria-label',w.audio);sound.setAttribute('aria-pressed',String(!muted));
 sky.setAttribute('aria-label',first?w.first:w.hint);
 const names=w.colors.split(' ');
 for(const [i,b] of colors.entries()){
  b.setAttribute('aria-label',names[i]);b.title=names[i];b.setAttribute('aria-pressed',String(ink===i))
 }
 challenge?.refresh();dirty=true
}
function changed(){
 if(!started){started=true;document.dispatchEvent(new Event('koyotap:game-start'))}
}
function choose(i){
 if(show||pointer!==null)return;
 ink=i;se('tap',.43);ui()
}
colors.forEach((b,i)=>b.onclick=()=>choose(i));
function commit(parts){
 history.length=cursor+1;history.push(parts);if(history.length>90)history.shift();
 cursor=history.length-1;sketch=build(parts);changed();ui()
}
function navigate(i){
 if(show||pointer!==null)return;
 cursor=clamp(i,0,history.length-1);
 sketch=build(current());se('tap',.5);ui()
}
$('undo').onclick=()=>navigate(cursor-1);
$('redo').onclick=()=>navigate(cursor+1);
$('clear').onclick=()=>{if(!show&&pointer===null&&current().length){commit([]);se('tap',.5)}};
function pin(){
 if(!paper){
  const w=sky.clientWidth,h=sky.clientHeight,u=space(w,h).u;
  paper={w:w/u,h:h/u}
 }
}
function point(e){
 const b=sky.getBoundingClientRect(),v=view();
 return {x:(clamp(e.clientX-b.left,0,b.width)-v.x)/v.u,y:(clamp(e.clientY-b.top,0,b.height)-v.y)/v.u}
}
function begin(id,p,t){
 if(paused||show||pointer!==null||!render)return;
 pin();pointer=id;lastMotion=t;notice=null;
 const idx=current().findLastIndex(part=>part.type&&Math.abs(part.dx-p.x)<=part.width/2+.017&&Math.abs(part.dy-p.y)<=part.height/2+.017);
 if(idx>=0){moveText={idx,origin:p};path=[]}
 else{path=[p];tip=p;sketch=build([...current(),stroke(path,ink)])}
 ui()
}
function move(id,p,t){
 if(id!==pointer||paused||show)return;
 if(moveText){
  const {idx,origin}=moveText,part=current()[idx],v=view(),w=sky.clientWidth,h=sky.clientHeight;
  const mx=Math.max(0,w*.493/v.u-part.width/2),b=h*.31/v.u-part.height/2;
  const moved={...part,dx:clamp(part.dx+p.x-origin.x,-mx,mx),dy:clamp(part.dy+p.y-origin.y,-b,b)};
  moveText.next=current().slice();moveText.next[idx]=moved;sketch=build(moveText.next);dirty=true;return
 }
 if(!path.length||dist(p,path.at(-1))<.00135)return;
 if(path.length===1)se('trace',.32);
 lastMotion=t;
 if(path.length>3200)path=path.filter((_,i)=>i%2===0);
 path.push(p);tip=p;dirty=true
}
function release(id){
 if(pointer!==id)return;
 pointer=null;sfx.trace.pause();tip=null;
 if(moveText){
  const {next}=moveText;moveText=null;
  if(next)commit(next);else ui()
 }else{
  const part=stroke(path,ink);path=[];commit([...current(),part])
 }
}
function cancel(){
 if(pointer===null)return;
 pointer=tip=moveText=null;path=[];sfx.trace.pause();sketch=build(current());ui()
}
sky.oncontextmenu=e=>e.preventDefault();
sky.onpointerdown=e=>{
 if(!e.isPrimary||pointer!==null||e.button!==0||show||paused||!render)return;
 e.preventDefault();sky.setPointerCapture(e.pointerId);begin(e.pointerId,point(e),now())
};
sky.onpointermove=e=>{
 if(pointer!==e.pointerId)return;
 const t=now();if(!moveText)for(const p of e.getCoalescedEvents?.()||[])move(pointer,point(p),t);
 move(pointer,point(e),t)
};
sky.onpointerup=e=>{
 if(e.pointerId!==pointer)return;
 move(pointer,point(e),now());release(e.pointerId)
};
sky.onpointercancel=sky.onlostpointercapture=e=>{if(e.pointerId===pointer)cancel()};
$('type').onclick=()=>{
 if(pointer!==null||show)return;
 $('msg').value='';$('add').disabled=true;$('writer').showModal();$('msg').focus()
};
$('msg').oninput=()=>{$('add').disabled=!$('msg').value.trim()};
$('discard').onclick=()=>$('writer').close();
function addText(text,scale,w=sky.clientWidth,h=sky.clientHeight){
 const part=lettering(text,ink,w,h,scale);if(!part)return false;
 pin();
 const placed=current().filter(p=>p.type);
 if(placed.length)part.dy=(placed.length%2?1:-1)*Math.min(h*.29/view().u-part.height*.5,(part.height+placed.at(-1).height)*.55+.044);
 commit([...current(),part]);se('tap',.63);return true
}
$('compose').onsubmit=e=>{
 e.preventDefault();
 const s=$('msg').value.trim();
 if(s&&addText(s,+$('fontSize').value/100)){$('writer').close();$('msg').value=''}
};
function fire(t){
 if(!sketch||paused||pointer!==null||!render)return;
 silence();fired=t;done=false;notice=null;
 flight=motion.matches?.12:CLIMB;sep=motion.matches?1.5:PAIR;
 show=first?[first,sketch]:[sketch];
 cues=show.flatMap((_,i)=>[[sep*i,'rise',motion.matches?.23:.91],[sep*i+flight+.17,i?'double':'shell',.95],[sep*i+flight+.39,'crackle',.43]]);
 ui()
}
$('launch').onclick=()=>{if(!show)fire(now())};
$('replay').onclick=()=>{if(done)fire(now())};
$('retry').onclick=()=>{
 if(paused||!done)return;
 silence();show=null;done=false;notice=null;se('tap',.54);ui()
};
$('solo').onclick=()=>{
 if(!first||show||pointer!==null||paused||!original)return;
 ({history,cursor,ink,paper}=original);sketch=first;first=original=notice=null;se('tap',.54);ui()
};
function award(token){
 if(!done||first||token!==show)return false;
 original={history,cursor,ink,paper};first=sketch;sketch=show=notice=paper=null;done=false;history=[[]];cursor=0;ink=0;se('tap',.8);ui();return true
}
sound.onclick=()=>{muted=!muted;pref('sound',muted?'off':'on');if(muted)silence();else se('tap',.74);ui()};
lang.onchange=()=>{locale=lang.value;pref('lang',locale);ui()};
challenge=bindChallenge({
 button:$('challenge'),gameId:game.dataset.game,getResult:()=>done&&!first?show:null,
 pause(){paused=true;silence();notice='wait';ui()},
 resume(){paused=false;dirty=true},
 start:award,onStatus(s){notice=['closed','cancelled'].includes(s)?'closed':['empty','failed','timeout','error'].includes(s)?'none':null;ui()}
});
const share=makeExporter({labels,muted:()=>muted,quiet:silence,click:()=>se('tap',.45),stage,now,flight:CLIMB,sep:PAIR});
$('send').onclick=()=>{if(!paused&&done)share.open(show)};
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||paused)return;
 if(e.code==='Escape'){cancel();return}
 if(!show&&(e.ctrlKey||e.metaKey)&&e.code==='KeyZ'){e.preventDefault();navigate(cursor+(e.shiftKey?1:-1))}
 if(e.code==='Enter'&&e.target===sky){e.preventDefault();if(!show)$('launch').click();else if(done)$('replay').click()}
});
function frame(t,w=sky.clientWidth,h=sky.clientHeight){
 if(!render||paused)return;
 const elapsed=t-fired,still=motion.matches;
 if(show){
  while(cues.length&&elapsed>=cues[0][0]){
   const [at,k,v]=cues.shift();if(elapsed-at<.48)se(k,v)
  }
  if(!done&&elapsed>=flight+(show.length-1)*sep+(still?.2:SHOW)){done=true;ui()}
 }
 if(path.length>=2){
  sketch=build([...current(),stroke(path,ink)]);
  if(!muted)sfx.trace.volume=.214*clamp(1-(t-lastMotion-.056)*5)
 }
 render({w,h,time:t,still,sketch,tip,show,elapsed,transform:studio?space(w,h):view()});
 dirty=false;last=t
}
function tick(){
 requestAnimationFrame(tick);
 if(paused||document.hidden||!render||$('export').open)return;
 const t=now();
 if(!dirty&&motion.matches&&(!show||done)&&!cues.length&&pointer===null)return;
 if(!dirty&&t-last<(pointer!==null||show&&!done?.015:.033))return;
 frame(t)
}
window.addEventListener('blur',()=>{cancel();silence()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancel();silence()}else dirty=true});
motion.addEventListener('change',()=>dirty=true);
new ResizeObserver(()=>{dirty=true}).observe(sky);
sky.addEventListener('webglcontextrestored',()=>dirty=true);
ui();
try{render=stage(sky,studio);ui();frame(now())}
catch(e){$('hint').textContent=words[locale].gl;throw e}
requestAnimationFrame(tick);
