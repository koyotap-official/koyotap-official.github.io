import {diner} from './diner.mjs';
import {frame,limit} from './flight.mjs';
const strings={
 ja:['ゼリー急ブレーキ！','長押しで加速。前輪が緑に来たら離そう！','動くお皿を狙って、指を離そう！','はじめる','もう一度','次のお皿','画像を保存','言語','効果音','3D表示を有効にしてください。','ゼリー帽子','早すぎた！','飛びすぎ！','配膳成功','ど真ん中！','全皿クリア！','遊ぶ'],
 en:['Jelly Brake!','Hold to speed up. Release when the front wheel hits green!','Aim for the moving plate. Let go to launch!','Start','Retry','Next plate','Save image','Language','Sound','Please enable WebGL 2.','Jelly hat!','Too early!','Too far!','Served!','Bullseye!','All served!','Play'],
 ko:['젤리 급정거!','꾹 눌러 가속하고 앞바퀴가 초록색에 닿으면 손을 떼세요!','움직이는 접시를 노려 손을 떼세요!','시작','다시 하기','다음 접시','사진 저장','언어','효과음','WebGL 2를 켜 주세요.','젤리 모자!','너무 빨라요!','너무 멀어요!','배달 성공','정중앙!','모두 성공!','플레이하기']
};
const q=new URLSearchParams(location.search);
const lang=Object.hasOwn(strings,q.get('lang'))?q.get('lang'):'ja',s=strings[lang];
const get=id=>document.getElementById(id),board=get('board'),stage=get('stage'),host=board.closest('main');
const label={hat:10,short:11,long:12,serve:13,perfect:14};
get('language').value=lang;
document.documentElement.lang=lang;
document.title=s[0]+' | TOTO';
get('language').setAttribute('aria-label',s[7]);
get('sound').setAttribute('aria-label',s[8]);
get('language').onchange=e=>{q.set('lang',e.target.value);location.search=q.toString()};
for (const [id,k] of [['title',0],['hint',1],['start',3],['save',6]])get(id).textContent=s[k];
get('game').hidden=false;
let level=0,current=null,pointer=null,pressedAt=null,released=Infinity,audio=null,sound=false,playing=false,running=false;
let brake=false,impact=false,raf=0;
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
try {view=diner(canvas,matchMedia('(prefers-reduced-motion: reduce)').matches)}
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
 cancelAnimationFrame(raf);current=frame(level,0);playing=true;running=impact=brake=false;
 pressedAt=pointer=null;released=Infinity;
 get('hint').textContent=s[level?2:1];get('score').textContent='';
 status('playing');board.focus({preventScroll:true});view.draw(current);
}
function finish(){
 playing=running=false;pointer=null;
 const next=current.hit&&level<2;
 get('score').textContent=current.score+' / 100';
 get('result-label').textContent=s[current.hit&&!next?15:label[current.result]];
 get('again').textContent=s[next?5:4];
 get('again').toggleAttribute('data-kt-retry',!next);
 status('result');get('again').focus({preventScroll:true});
}
function paint(now){
 if(!running)return;
 const t=Math.max(0,(now-pressedAt)/1000);
 current=frame(level,t,released);
 if(current.launched&&!brake){brake=true;note(310,910,.20);note(201,78,.15)}
 if(current.impact&&!impact){
   impact=true;board.dataset.feedback=current.hit?'good':'bad';
   setTimeout(()=>delete board.dataset.feedback,305);
   if(current.hit)[523,659,784,1047].forEach((n,i)=>note(n,n*1.03,.21,.074*i));
   else{note(385,98,.28);if(current.hat)note(684,235,.23,.16)}
 }
 view.draw(current);
 if(current.done)finish();else raf=requestAnimationFrame(paint);
}
function hold(e,id) {
 if(!playing||running||!e.isTrusted)return;
 e.preventDefault();pointer=id;
 if(id!=='key')board.setPointerCapture(id);
 pressedAt=e.timeStamp;running=true;note(158,455,.25);
 document.dispatchEvent(new Event('koyotap:game-start'));
 paint(pressedAt);
}
function release(e,id){
 if(id!==pointer||!running)return;
 pointer=null;released=Math.max(0,Math.min(limit,(e.timeStamp-pressedAt)/1000));
}
board.onpointerdown=e=>{if(e.button===0&&e.isPrimary)hold(e,e.pointerId)};
board.onpointerup=board.onlostpointercapture=e=>release(e,e.pointerId);
board.onpointercancel=e=>{if(e.pointerId===pointer)start()};
board.oncontextmenu=e=>e.preventDefault();
board.onkeydown=e=>{if(!e.repeat&&['Space','Enter'].includes(e.code))hold(e,'key')};
board.onkeyup=e=>{if(['Space','Enter'].includes(e.code))release(e,'key')};
board.onblur=e=>release(e,'key');
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running&&pointer!==null) start()});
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
 const url='https://koyotap.com/browser_play/toto-jelly-brake/?lang='+lang;
 const blob=await new Promise(r=>image.toBlob(r,'image/png'));if(!blob)return;
 const file=new File([blob],'toto-jelly-brake-'+lang+'.png',{type:'image/png'});
 if(navigator.canShare?.({files:[file]})){
   try{await navigator.share({files:[file],title:s[0],text:'#'+s[0].replace(/[^\p{L}]+/gu,'')+' '+caption+'\n'+s[16]+' → '+url});return}
   catch(e){if(e.name==='AbortError')return}
 }
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};
status('ready');
