import {counter} from './scene.mjs';
import {setup,trays,feed,hold,tick,undo} from './feast.mjs';
const strings={
 ja:['ほっぺに入る？','左右のほっぺをタップ。全部入れよう！','金のお皿から、ひと皿ずつ','さくらんぼで同じ側のコーンが弾けるよ','指を離すとパクッ！','ひと皿は分けられないよ','戻す','詰めすぎ！','弾けすぎ！','ぴったり！','完食！','全皿クリア！','もう一度','次へ','最初から','画像保存','言語','効果音','3D表示を有効にしてください。','遊ぶ','大きいお皿の分を空けよう','コーンを入れた側に注意！','ほっぺ、まだ入る？','おなかいっぱい！'],
 en:['Cheek Feast','Tap either cheek to fit every snack!','Start with the gold plate.','Cherries pop corn in the same cheek.','Release to take a bite!','Keep each plate together.','Undo','Too full!','Pop!','Exact fit!','All in!','Feast over!','Retry','Next','Replay','Save','Language','Sound','Enable WebGL 2 to play.','Play','Save room for the biggest plate.','Watch the corn!','Still hungry?','Stuffed!'],
 ko:['볼에 다 들어갈까?','양쪽 볼을 톡톡! 간식을 다 넣어요.','금빛 접시부터 한 접시씩','체리를 넣으면 같은 쪽 옥수수가 팡!','손을 떼면 냠!','한 접시는 나눌 수 없어요.','되돌리기','너무 많아!','팝콘 폭발!','딱 맞아!','다 먹었다!','모두 성공!','다시 도전','다음','처음부터','사진 저장','언어','효과음','WebGL 2를 켜 주세요.','플레이하기','큰 접시가 들어갈 자리를 남겨요.','옥수수를 넣은 쪽을 조심해요.','더 먹을 수 있어요?','배불러요!']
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
function finish(){
 const a=current,more=a.hit&&a.level<trays.length-1;
 board.dataset.feedback=a.hit?'good':'bad';get('tools').hidden=true;get('result').hidden=false;
 get('score').textContent=(a.level+Number(a.hit))+' / '+trays.length;
 const exact=a.food.every(f=>f.length===a.capacity);
 text('result-label',a.hit?(!more?11:exact?9:10):a.end.kind==='burst'?8:7);
 text('again',more?13:a.hit?14:12);
 get('again').toggleAttribute('data-kt-retry',!more);
 text('hint',a.hit?(more?22:23):a.end.kind==='burst'?21:20);
 get('again').focus({preventScroll:true});
}
function paint(now=performance.now(),force=false){
 cancelAnimationFrame(raf);
 const a=current;
 if(!document.hidden)tick(a,Math.max(0,(now-origin)/1000));
 origin=Math.max(origin,now);
 while(cue<a.events.length)effect(a.events[cue++][0]);
 const changed=host.dataset.phase!==a.phase;
 if(changed)board.dataset.phase=host.dataset.phase=a.phase;
 if(changed||force||a.phase!=='ready'||now-paintAt>72){view.draw(a);paintAt=now}
 if(a.phase==='result'){if(changed)finish();return}
 text('hint',a.held>=0?4:1);
 text('tip',a.level>=3?3:a.moves.length?5:2);
 get('undo').disabled=!!grab||!a.moves.length||a.phase!=='ready';
 if(a.phase!=='ready'||!reduced)raf=requestAnimationFrame(paint);
}
const refresh=()=>paint(performance.now(),true);
let counted=false;
function bite(side){
 if(!feed(current,side))return;
 if(!counted){counted=true;document.dispatchEvent(new Event('koyotap:game-start'))}
 refresh();
}
function side(e){
 const r=board.getBoundingClientRect();
 return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom?-1:Number(e.clientX>=r.left+r.width/2);
}
board.onpointerdown=e=>{
 if(!e.isTrusted||!e.isPrimary||e.button!==0||grab||current.phase!=='ready')return;
 e.preventDefault();grab={id:e.pointerId};board.setPointerCapture(e.pointerId);
 hold(current,side(e));refresh();
};
board.onpointermove=e=>{
 if(grab?.id!==e.pointerId)return;
 e.preventDefault();const hand=side(e);
 if(current.held!==hand){hold(current,hand);refresh()}
};
board.onpointerup=e=>{
 if(grab?.id!==e.pointerId)return;
 grab=null;hold(current,-1);refresh();bite(side(e));
};
function cancel(){if(grab){grab=null;hold(current,-1);refresh()}}
board.onpointercancel=board.onlostpointercapture=cancel;
window.addEventListener('blur',cancel);
document.addEventListener('visibilitychange',()=>{origin=performance.now();if(document.hidden)cancel()});
board.oncontextmenu=e=>e.preventDefault();
board.onkeydown=e=>{
 if(!e.isTrusted||grab||!['ArrowLeft','ArrowRight'].includes(e.code))return;
 e.preventDefault();if(!e.repeat){refresh();bite(Number(e.code==='ArrowRight'))}
};
get('undo').onclick=()=>{if(undo(current)){board.focus({preventScroll:true});refresh()}};
get('again').onclick=()=>{
 if(current.phase!=='result')return;
 current=setup(current.hit?(current.level+1)%trays.length:current.level);
 origin=performance.now();cue=0;delete board.dataset.feedback;
 get('result').hidden=true;get('tools').hidden=false;
 board.focus({preventScroll:true});refresh();
};
get('save').onclick=async()=>{
 const image=document.createElement('canvas');image.width=960;image.height=1040;
 view.renderer.setPixelRatio(1);view.renderer.setSize(960,960,false);view.draw(current);
 const ctx=image.getContext('2d');ctx.drawImage(canvas,0,0);ctx.fillStyle="#123447";ctx.fillRect(0,960,960,80);resize();
 ctx.font='bold 32px system-ui';ctx.lineWidth=7;ctx.strokeStyle='#35283f';ctx.fillStyle='white';
 const caption=s[0]+'   '+get('result-label').textContent+'   '+get('score').textContent;
 ctx.strokeText(caption,28,1012,900);ctx.fillText(caption,28,1012,900);
 const url='https://koyotap.com/browser_play/toto-cheek-feast/?lang='+lang;
 const blob=await new Promise(r=>image.toBlob(r,'image/png'));if(!blob)return;
 const file=new File([blob],'toto-cheek-feast-'+lang+'.png',{type:'image/png'});
 if(navigator.canShare?.({files:[file]})){
   try{await navigator.share({files:[file],title:s[0],text:'#'+s[0].replace(/[^\p{L}]+/gu,'')+' '+caption+'\n'+s[19]+' → '+url});return}
   catch(e){if(e.name==='AbortError')return}
 }
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};
paint();
