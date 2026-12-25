import {counter} from './scene.mjs';
import {setup,courses,aim,slide,shoot,flick,tick} from './lane.mjs';
const strings={
 ja:['その寿司、猫のですか？','左右にドラッグ。離して金の皿へ！','壁で跳ね返して猫をかわそう','湯呑みのない側から狙おう','猫と猫のすき間を抜けよう','動く皿の行き先を狙おう','斜めに並ぶ猫をかわそう','皿が戻るタイミングを狙おう','両方の壁で跳ね返そう','滑走中にタップで一度だけ反転','今タップで左右反転！','猫の勝ち！','お茶に命中','惜しい！','お届け！','ど真ん中！','全皿お届け！','もう一度','次の皿','最初から','画像保存','言語','効果音','3D表示を有効にしてください。','遊ぶ','淡い点線はさっきの軌道。角度を変えよう','金の皿に着地！','お寿司をもう一貫どうぞ！','そのまま離して発射！'],
 en:['Is That Your Sushi?','Drag sideways, release to serve!','Bank it past the cat to the gold plate.','Use the rail away from the tea.','Slip between the cats.','Lead the moving plate.','Dodge both cats.','Catch the plate on its way back.','Try bouncing off both rails.','Tap once mid-slide to reverse sideways.','Tap to switch sides!','Cat wins!','Tea time!','So close!','Served!','Bullseye!','All served!','Retry','Next dish','Replay','Save','Language','Sound','Enable WebGL 2 to play.','Play','Pale dots show your last shot. Try a new angle.','Right on the gold plate!','Another round of sushi?','Release to serve!'],
 ko:['이 초밥, 고양이 거야?','좌우로 드래그하고 놓아 금빛 접시로!','벽에 튕겨 고양이를 피해요.','찻잔이 없는 쪽 벽을 노려요.','고양이 사이로 보내 보세요.','접시가 움직일 곳을 노려요.','비스듬히 앉은 고양이들을 피해요.','접시가 돌아올 때를 노려요.','양쪽 벽에 튕겨 보세요.','미끄러질 때 한 번 탭하면 방향이 바뀌어요.','지금 탭하면 좌우 반전!','고양이 승!','찻잔에 쿵!','아깝다!','배달 성공!','정중앙!','모두 성공!','다시 도전','다음 접시','처음부터','사진 저장','언어','효과음','WebGL 2를 켜 주세요.','플레이하기','흐린 점선은 지난 경로예요. 각도를 바꿔 봐요.','금빛 접시에 도착!','초밥 한 접시 더 드릴까요?','놓으면 출발!']
};
const q=new URLSearchParams(location.search),lang=Object.hasOwn(strings,q.get('lang'))?q.get('lang'):'ja',s=strings[lang];
const get=id=>document.getElementById(id),board=get('board'),stage=get('stage'),host=board.closest('main');
get('language').value=lang;document.documentElement.lang=lang;document.title=s[0]+' | TOTO';
get('language').setAttribute('aria-label',s[21]);get('sound').setAttribute('aria-label',s[22]);
get('language').onchange=e=>{q.set('lang',e.target.value);location.search=q.toString()};
get('title').textContent=s[0];get('save').textContent=s[20];get('game').hidden=false;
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
catch(e){get('render-error').hidden=false;get('render-error').textContent=s[23];throw e}
function resize(){
 if(!stage.clientWidth)return;
 view.renderer.setPixelRatio(Math.min(devicePixelRatio,900/stage.clientWidth,2));
 view.renderer.setSize(stage.clientWidth,stage.clientHeight,false);view.draw(current);
}
new ResizeObserver(resize).observe(stage);resize();get('cover').remove();
function text(id,k){const el=get(id);if(el.textContent!==s[k])el.textContent=s[k]}
function finish(){
 const a=current,more=a.hit&&a.level<courses.length-1;
 board.dataset.feedback=a.hit?'good':'bad';
 get('tip').hidden=true;get('result').hidden=false;
 get('score').textContent=(a.level+Number(a.hit))+' / '+courses.length;
 text('result-label',a.hit?(!more?16:a.center?15:14):({cat:11,tea:12,miss:13})[a.end.kind]);
 text('again',more?18:a.hit?19:17);
 get('again').toggleAttribute('data-kt-retry',!more);
 text('hint',a.hit?(more?26:27):a.level+2);
 get('again').focus({preventScroll:true});
}
function update(now){
 if(!document.hidden)tick(current,Math.min(3.6,Math.max(0,(now-origin)/1000)));
 origin=now;
}
function paint(now=performance.now()){
 cancelAnimationFrame(raf);
 update(now);
 const a=current;
 while(cue<a.events.length)effect(a.events[cue++][0]);
 const changed=host.dataset.phase!==a.phase;
 if(changed)board.dataset.phase=host.dataset.phase=a.phase;
 if(changed||a.phase!=='ready'||now-paintAt>(a.c.wave?30:75)){view.draw(a);paintAt=now}
 if(a.phase==='result'){if(changed)finish();return}
 const flying=a.phase==='slide'&&a.level>=3&&!a.flip&&Math.abs(a.dx)>.05;
 text('hint',flying?10:a.phase==='aim'?28:1);
 text('tip',a.phase==='aim'||a.phase==='slide'||a.phase==='settle'?a.level+2:a.ghost.length?25:a.level>=3?9:a.level+2);
 if(a.phase!=="ready"||!reduced||a.c.wave)raf=requestAnimationFrame(paint);
}
let counted=false;
function accepted(){
 if(counted)return;
 counted=true;document.dispatchEvent(new Event('koyotap:game-start'));
}
board.onpointerdown=e=>{
 if(!e.isTrusted||!e.isPrimary||e.button!==0||grab)return;
 if(current.phase==='slide'){e.preventDefault();update(performance.now());flick(current);paint();return}
 if(!['ready','aim'].includes(current.phase))return;
 e.preventDefault();accepted();
 grab={id:e.pointerId,x:e.clientX,w:board.clientWidth};
 board.setPointerCapture(e.pointerId);aim(current,0);effect('click-hard');paint();
};
function move(e){if(grab?.id===e.pointerId){e.preventDefault();aim(current,slide((e.clientX-grab.x)/grab.w))}}
board.onpointermove=move;
board.onpointerup=e=>{
 if(!grab||grab.id!==e.pointerId)return;
 move(e);grab=null;update(performance.now());shoot(current);paint();
};
function cancel(){if(grab){grab=null;current.phase='ready';current.slope=0;paint()}}
board.onpointercancel=board.onlostpointercapture=cancel;window.addEventListener('blur',cancel);
document.addEventListener('visibilitychange',()=>{origin=performance.now();if(document.hidden)cancel()});
board.oncontextmenu=e=>e.preventDefault();
board.onkeydown=e=>{
 if(!e.isTrusted||grab||!['ArrowLeft','ArrowRight','Enter','Space'].includes(e.code))return;
 e.preventDefault();
 if(current.phase==='slide'){if(!e.repeat&&(e.code==='Space'||e.code==='Enter'))flick(current);paint();return}
 if(!['ready','aim'].includes(current.phase))return;
 accepted();
 if(e.code==='ArrowLeft'||e.code==='ArrowRight')aim(current,current.slope+(e.code==='ArrowLeft'?-.055:.055));
 else if(!e.repeat)shoot(current);
 paint();
};
get('again').onclick=()=>{
 if(current.phase!=='result')return;
 current=current.hit?setup((current.level+1)%courses.length):setup(current.level,current.paths);
 origin=performance.now();cue=0;delete board.dataset.feedback;
 get('result').hidden=true;get('tip').hidden=false;
 board.focus({preventScroll:true});paint();
};

get('save').onclick=async()=>{
 const image=document.createElement('canvas');image.width=960;image.height=1040;
 view.renderer.setPixelRatio(1);view.renderer.setSize(960,960,false);view.draw(current);
 const ctx=image.getContext('2d');ctx.drawImage(canvas,0,0);ctx.fillStyle="#123447";ctx.fillRect(0,960,960,80);resize();
 ctx.font='bold 32px system-ui';ctx.lineWidth=7;ctx.strokeStyle='#35283f';ctx.fillStyle='white';
 const caption=s[0]+'   '+get('result-label').textContent+'   '+get('score').textContent;
 ctx.strokeText(caption,28,1012,900);ctx.fillText(caption,28,1012,900);
 const url='https://koyotap.com/browser_play/toto-sushi-bank/?lang='+lang;
 const blob=await new Promise(r=>image.toBlob(r,'image/png'));if(!blob)return;
 const file=new File([blob],'toto-sushi-bank-'+lang+'.png',{type:'image/png'});
 if(navigator.canShare?.({files:[file]})){
   try{await navigator.share({files:[file],title:s[0],text:'#'+s[0].replace(/[^\p{L}]+/gu,'')+' '+caption+'\n'+s[24]+' → '+url});return}
   catch(e){if(e.name==='AbortError')return}
 }
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};
paint();
