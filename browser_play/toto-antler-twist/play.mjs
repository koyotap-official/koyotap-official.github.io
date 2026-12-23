import {workshop} from './scene.mjs';
import {frame,tilt,clamp} from './tilt.mjs';
const strings={
 ja:['トナカイの角、通る？','左右にドラッグ。角を穴に合わせて離そう！','扉が揺れるよ。縁が光ったら離そう！','はじめる','もう一度','次の扉','画像を保存','言語','効果音','3D表示を有効にしてください。','飾りすぎ！','もう少し左へ','もう少し右へ','すり抜けた！','ぴったり！','全扉クリア！','遊ぶ','最後の扉！ 切り返す瞬間を狙おう。'],
 en:['Antler Twist','Drag left or right to tilt. Release to fit through!','The door swings. Release when the rim glows!','Start','Retry','Next door','Save image','Language','Sound','Please enable WebGL 2.','Decked out!','Tilt left','Tilt right','Made it!','Perfect fit!','All clear!','Play','Last door! Catch it as it turns back.'],
 ko:['뿔이 통과할까?','좌우로 드래그해 뿔을 구멍에 맞추고 손을 떼세요!','문이 흔들려요. 테두리가 빛날 때 손을 떼세요!','시작','다시 하기','다음 문','사진 저장','언어','효과음','WebGL 2를 켜 주세요.','트리가 됐어!','조금 더 왼쪽','조금 더 오른쪽','통과!','딱 맞아요!','모두 통과!','플레이하기','마지막 문! 방향이 바뀌는 순간을 노려요.']
};
const q=new URLSearchParams(location.search);
const lang=Object.hasOwn(strings,q.get('lang'))?q.get('lang'):'ja',s=strings[lang];
const get=id=>document.getElementById(id),board=get('board'),stage=get('stage'),host=board.closest('main');
const label={left:11,right:12,through:13,perfect:14};
get('language').value=lang;
document.documentElement.lang=lang;
document.title=s[0]+' | TOTO';
get('language').setAttribute('aria-label',s[7]);
get('sound').setAttribute('aria-label',s[8]);
get('language').onchange=e=>{q.set('lang',e.target.value);location.search=q.toString()};
for (const [id,k] of [['title',0],['hint',1],['start',3],['save',6]])get(id).textContent=s[k];
get('game').hidden=false;
let level=0,current=null,pointer=null,origin=0,initial=0,angle=0,
 startTime=0,release=Infinity,audio=null,sound=false,playing=false,raf=0,contact=false;
function note(f,end,len,delay=0){
 if(!sound||!audio)return;
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay;
 o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+len);
 g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.072,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+len);
 o.connect(g).connect(audio.destination);o.start(t);o.stop(t+len);
}
get('sound').onclick=async()=>{
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 audio??=new C();sound=!sound;get('sound').setAttribute('aria-pressed',String(sound));
 if(sound){await audio.resume();note(330,660,.15)}
};
const canvas=document.createElement('canvas');
stage.append(canvas);
let view;
try {view=workshop(canvas,matchMedia('(prefers-reduced-motion: reduce)').matches)}
catch(e){get('render-error').hidden=false;get('render-error').textContent=s[9];get('start').disabled=true;throw e}
function resize(){
 if(!stage.clientWidth)return;
 view.renderer.setPixelRatio(Math.min(2,devicePixelRatio));
 view.renderer.setSize(stage.clientWidth,stage.clientHeight,false);
 view.draw(current??frame(level,0));
}
new ResizeObserver(resize).observe(stage);resize();
function status(phase) {
 board.dataset.phase=phase;
 host.dataset.phase=phase==='playing'?'play':phase;
 get('result').hidden=phase!=='result';get('start').hidden=phase!=='ready';
}
function start(){
 cancelAnimationFrame(raf);playing=true;contact=false;
 pointer=null;release=Infinity;angle=0;startTime=performance.now();
 get('hint').textContent=s[[1,2,17][level]];get('score').textContent='';
 status('playing');board.focus({preventScroll:true});paint(startTime);
}
function finish(){
 playing=false;pointer=null;
 const next=current.hit&&level<2;
 get('score').textContent=current.score+' / 100';
 get('result-label').textContent=s[current.hit&&!next?15:label[current.result]];
 get('again').textContent=s[next?5:4];
 get('again').toggleAttribute('data-kt-retry',!next);
 status('result');get('again').focus({preventScroll:true});
}
const seconds=now=>Math.max(0,(now-startTime)/1000);
function paint(now){
 if(!playing)return;
 // A frame timestamp can precede pointerup within the same refresh cycle.
 const t=seconds(now);
 const f=frame(level,Number.isFinite(release)?Math.max(t,release):t,angle,release);
 if(f.hit&&!current?.hit&&!f.locked)note(710,900,.11);
 current=f;
 if(f.impact&&!contact) {
   contact=true;board.dataset.feedback=f.hit?'good':'bad';
   setTimeout(()=>delete board.dataset.feedback,305);
   if(f.hit)[523,659,784,1047].forEach((n,i)=>note(n,n*1.03,.21,.074*i));
   else{note(288,79,.23);note(1390,1180,.17,.18);note(901,804,.21,.32)}
 }
 view.draw(f);
 if(f.done)finish();
 else if(level||Number.isFinite(release))raf=requestAnimationFrame(paint);
}
function launch(e){
 if(release!==Infinity)return;
 release=seconds(e.timeStamp);
 cancelAnimationFrame(raf);note(178,645,.22);paint(e.timeStamp);
}
function move(e){
 if(e.pointerId!==pointer)return;
 angle=clamp(initial+tilt((e.clientX-origin)/board.getBoundingClientRect().width),-62,62);
 if(!level)paint(e.timeStamp);
}
function begin(){
 document.dispatchEvent(new Event('koyotap:game-start'));
 note(265,411,.09);
}
board.onpointerdown=e=>{
 if(!e.isTrusted||!e.isPrimary||e.button!==0||pointer!==null||Number.isFinite(release))return;
 if(!playing){if(current?.done)return;start()}
 e.preventDefault();pointer=e.pointerId;origin=e.clientX;initial=angle;
 board.setPointerCapture(pointer);begin();move(e);
};
board.onpointermove=move;
board.onpointerup=e=>{
 if(e.pointerId!==pointer)return;
 move(e);pointer=null;launch(e);
};
board.onpointercancel=board.onlostpointercapture=e=>{if(pointer===e.pointerId)pointer=null};
board.oncontextmenu=e=>e.preventDefault();
board.onkeydown=e=>{
 if(!e.isTrusted||pointer!==null||Number.isFinite(release)||!['ArrowLeft','ArrowRight','Space','Enter'].includes(e.code))return;
 e.preventDefault();if(!playing)start();
 if(e.code.startsWith('Arrow')){
   angle=clamp(angle+(e.code==='ArrowLeft'?2:-2),-62,62);if(!level)paint(e.timeStamp);
 }else if(!e.repeat){begin();launch(e)}
};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&pointer!==null)pointer=null});
get('start').onclick=start;
get('again').onclick=()=>{
 if(playing)return;
 if(current.hit)level=(level+1)%3;
 start();
};
get('save').onclick=async()=>{
 const image=document.createElement('canvas');image.width=960;image.height=720;
 view.renderer.setPixelRatio(1);view.renderer.setSize(960,720,false);view.draw(current);
 const ctx=image.getContext('2d');ctx.drawImage(canvas,0,0);resize();
 ctx.font='bold 32px system-ui';ctx.lineWidth=7;ctx.strokeStyle='#35283f';ctx.fillStyle='white';
 const caption=s[0]+'   '+get('result-label').textContent+'   '+get('score').textContent;
 ctx.strokeText(caption,28,672,900);ctx.fillText(caption,28,672,900);
 const url='https://koyotap.com/browser_play/toto-antler-twist/?lang='+lang;
 const blob=await new Promise(r=>image.toBlob(r,'image/png'));if(!blob)return;
 const file=new File([blob],'toto-antler-twist-'+lang+'.png',{type:'image/png'});
 if(navigator.canShare?.({files:[file]})){
   try{await navigator.share({files:[file],title:s[0],text:'#'+s[0].replace(/[^\p{L}]+/gu,'')+' '+caption+'\n'+s[16]+' → '+url});return}
   catch(e){if(e.name==='AbortError')return}
 }
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};
status('ready');
