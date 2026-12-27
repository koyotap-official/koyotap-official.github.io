import {counter} from './scene.mjs';
import {setup,pools,tick,steer} from './tow.mjs';
const strings={
 ja:['最後のアヒル、近道するな！','親をドラッグして浮き輪まで連れていこう','水面をタップでも移動できるよ','先に星を全部集めよう','子どもが内側に寄るよ！','浮き輪へ！','やり直す','親がつかまった！','子がつかまった！','全員到着！','星もゲット！','おふろの船長','もう一度','次へ','最初から','画像保存','言語','効果音','3Dを表示できません。再読み込みしてください。','遊ぶ','赤い輪の外を通ろう','角を曲がるときは大回り！','次は星を集めて浮き輪へ','みんなそろって、おふろ卒業！','点線はさっきのコース','最後尾が！','星を全部取ると浮き輪が開くよ'],
 en:['No shortcuts, duckling!','Drag Mama Duck to the life ring.','Or tap the water to swim.','Collect all the stars first.','Watch the little ones cut corners!','To the ring!','Reset','Mama caught!','Got one!','All safe!','Star sailor!','Bath captain','Retry','Next','Restart','Save','Language','Sound effects','3D failed to load. Please refresh.','Play here','Stay outside the red circle.','Take a wider turn!','Next, get the stars to open the ring.','All aboard. Bath time is over!','Dots show your last route.','The last one!','Get every star to unlock the ring.'],
 ko:['막내야, 지름길은 안 돼!','엄마 오리를 끌어 튜브까지 데려가요','물 위를 톡 눌러도 돼요','먼저 별을 모두 모아요','아기 오리가 안쪽으로 와요!','튜브로 가요!','다시','엄마가 잡혔어!','잡혔어!','모두 도착!','별도 획득!','욕조의 선장','다시 하기','다음','처음부터','저장','언어','효과음','3D 로딩 실패. 새로고침해 주세요.','바로 플레이','빨간 원 밖으로 돌아가요','모퉁이를 더 크게 돌아요!','다음엔 별을 모아서 튜브로!','모두 무사히 목욕 끝!','점선은 방금 지나온 길이에요','막내가 잡혔어!','별을 다 모으면 튜브가 열려요']
};
const q=new URLSearchParams(location.search),lang=Object.hasOwn(strings,q.get('lang'))?q.get('lang'):'ja',s=strings[lang];
const get=id=>document.getElementById(id),board=get('board'),stage=get('stage'),host=board.closest('main');
get('language').value=lang;document.documentElement.lang=lang;document.title=s[0]+' | TOTO';
get('language').setAttribute('aria-label',s[16]);get('sound').setAttribute('aria-label',s[17]);
get('language').onchange=e=>{q.set('lang',e.target.value);location.search=q.toString()};
get('title').textContent=s[0];get('save').textContent=s[15];get('game').hidden=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let current=setup(),sound=false,origin=performance.now(),raf,grab=null,cue=0,view,paintAt=0;
const clips={pop:new Audio('./pop.wav'),'click-hard':new Audio('./click-hard.wav')};
function effect(name){
 if(!sound)return;
 const clip=clips[name];clip.volume=.48;clip.currentTime=0;clip.play().catch(()=>{});
}
get('sound').onclick=()=>{sound=!sound;get('sound').setAttribute('aria-pressed',String(sound));effect('pop')};
const canvas=document.createElement('canvas');stage.append(canvas);
try{view=counter(canvas,reduced)}
catch(e){get('render-error').hidden=false;get('render-error').textContent=s[18];throw e}
function resize(){
 if(!stage.clientWidth)return;
 view.renderer.setPixelRatio(Math.min(devicePixelRatio,900/stage.clientWidth,2));
 view.renderer.setSize(stage.clientWidth,stage.clientHeight,false);view.draw(current);
}
new ResizeObserver(resize).observe(stage);resize();get('cover').remove();
function text(id,k){const el=get(id);if(el.textContent!==s[k])el.textContent=s[k]}

text('undo',6);
const open=a=>a.level===0||a.stars.every(v=>v!==false);
const home=a=>a.end?.kind==='home';
function finish(){
 const a=current,ok=home(a),more=ok&&a.level<pools.length-1;
 board.dataset.feedback=ok?'good':'bad';get('tools').hidden=true;get('result').hidden=false;
 const stars=a.stars.filter(v=>v!==false).length;
 get('score').textContent=(a.level+Number(ok))+' / '+pools.length+'  ★'+(a.saved+(ok?stars:0));
 text('result-label',ok?(!more?11:stars?10:9):a.end.who===0?7:a.end.who===a.ducks.length-1?25:8);
 text('again',more?13:ok?14:12);
 get('again').toggleAttribute('data-kt-retry',!more);
 text('hint',ok?(more?22:23):a.end.who===0?20:21);
 get('again').focus({preventScroll:true});
}
let fallback;
function paint(now=performance.now(),force=false){
 clearTimeout(fallback);
 cancelAnimationFrame(raf);
 const a=current;
 if(!document.hidden)tick(a,Math.min(.35,Math.max(0,(now-origin)/1000)));
 origin=Math.max(origin,now);
 while(cue<a.events.length)effect(a.events[cue++][0]);
 const changed=host.dataset.phase!==a.phase;
 if(changed||!board.dataset.phase)board.dataset.phase=host.dataset.phase=a.phase;
 if(changed||force||a.phase!=='ready'||now-paintAt>70){view.draw(a);paintAt=now}
 if(a.phase==='result'){if(changed)finish();return}
 text('hint',open(a)?1:26);
 text('tip',a.near?4:a.ghost&&a.travel<40?24:!open(a)?3:a.travel?5:2);
 get('undo').disabled=!!grab||!a.travel||!!a.end;
 if(document.hidden)return;
 if(a.phase!=='ready'||!reduced)raf=requestAnimationFrame(paint);
 // Some visible Chrome windows pause frame callbacks for a full second.
 if(a.phase!=='ready')fallback=setTimeout(()=>paint(),85);
}
let counted=false;
function swim(x,y){
 const start=current.phase==='ready';if(!steer(current,x,y))return;if(start)origin=performance.now();
 if(!counted){counted=true;document.dispatchEvent(new Event('koyotap:game-start'))}
 if(start)paint(performance.now(),true);
}
function locate(e){
 const r=canvas.getBoundingClientRect();
 return [(e.clientX-r.x)*100/r.width,(e.clientY-r.y)*100/r.height];
}
board.onpointerdown=e=>{
 if(!e.isTrusted||!e.isPrimary||e.button!==0||grab||current.end)return;
 e.preventDefault();board.focus({preventScroll:true});board.setPointerCapture(e.pointerId);
 const [x,y]=locate(e),d=current.ducks[0];
 const near=Math.hypot(d.x-x,d.y-y)<10;
 grab={id:e.pointerId,x,y,near,dx:near?d.x-x:0,dy:near?d.y-y:0,drag:false};
 if(!near)swim(x,y);else {current.held=true;view.draw(current)}
};
board.onpointermove=e=>{
 if(grab?.id!==e.pointerId||current.end)return;
 e.preventDefault();const [x,y]=locate(e);
 if(!grab.drag&&Math.hypot(x-grab.x,y-grab.y)<.9)return;
 grab.drag=true;swim(x+grab.dx,y+grab.dy);
};
board.onpointerup=e=>{
 if(grab?.id!==e.pointerId)return;
 const [x,y]=locate(e);
 current.held=false;if(grab.drag)swim(x+grab.dx,y+grab.dy);else if(grab.near&&Math.hypot(x-current.ducks[0].x,y-current.ducks[0].y)>5.2)swim(x,y);
 grab=null;if(reduced)view.draw(current);
};
function cancel(){current.held=false;
 grab=null;
 if(!current.end){current.target=null;current.phase='ready'}
}
board.onpointercancel=cancel;
board.onlostpointercapture=()=>{if(grab)cancel()};
window.addEventListener('blur',cancel);
document.addEventListener('visibilitychange',()=>{
 origin=performance.now();
 if(document.hidden){cancel();clearTimeout(fallback);cancelAnimationFrame(raf);for(const clip of Object.values(clips))clip.pause()}else paint(performance.now(),true);
});
board.oncontextmenu=e=>e.preventDefault();
board.onkeydown=e=>{
 const v={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.code];
 if(!e.isTrusted||grab||!v||current.end)return;
 e.preventDefault();const d=current.target||current.ducks[0];
 swim(d.x+v[0]*8,d.y+v[1]*8);
};
function restart(){
 const prev=current,win=home(prev);
 const level=win?(prev.level+1)%pools.length:prev.level;
 current=setup(level,level===0?0:prev.saved+(win?prev.stars.filter(v=>v!==false).length:0));
 if(!win&&prev.end){
   current.ghost=prev.trail;current.miss=prev.ducks[prev.end.who];
 }
 grab=null;origin=performance.now();cue=0;delete board.dataset.feedback;
 get('result').hidden=true;get('tools').hidden=false;
 board.focus({preventScroll:true});paint(performance.now(),true);
}
get('undo').onclick=()=>{if(!current.end&&!grab)restart()};
get('again').onclick=()=>{if(current.phase==='result')restart()};
get('save').onclick=async()=>{
 const image=document.createElement('canvas');image.width=960;image.height=1040;
 view.renderer.setPixelRatio(1);view.renderer.setSize(960,960,false);view.draw(current);
 const ctx=image.getContext('2d');ctx.drawImage(canvas,0,0);ctx.fillStyle="#123447";ctx.fillRect(0,960,960,80);resize();
 ctx.font='bold 32px system-ui';ctx.lineWidth=7;ctx.strokeStyle='#35283f';ctx.fillStyle='white';
 const caption=s[0]+'   '+get('result-label').textContent+'   '+get('score').textContent;
 ctx.strokeText(caption,28,1012,900);ctx.fillText(caption,28,1012,900);
 const url='https://koyotap.com/browser_play/toto-duck-tow/?lang='+lang;
 const blob=await new Promise(r=>image.toBlob(r,'image/png'));if(!blob)return;
 const file=new File([blob],'toto-duck-tow-'+lang+'.png',{type:'image/png'});
 if(navigator.canShare?.({files:[file]})){
   try{await navigator.share({files:[file],title:s[0],text:'#'+s[0].replace(/[^\p{L}]+/gu,'')+' '+caption+'\n'+s[19]+' → '+url});return}
   catch(e){if(e.name==='AbortError')return}
 }
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};
paint();
