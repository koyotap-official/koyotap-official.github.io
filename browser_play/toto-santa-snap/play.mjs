import {workshop} from './scene.mjs';
import {setup,frame,wake,snap} from './pose.mjs';
const strings={
 ja:['寝るな、集合写真！','寝顔をタップ。全員が起きたら撮ろう！','サンタのくしゃみで両隣が目をつぶるよ。','撮る！','もう一度','次の写真','写真を保存','言語','効果音','3D表示を有効にしてください。','寝ちゃった！','ペンギンは最後に起こそう！','今だ、撮ろう！','いい笑顔！','全員そろった！','全写真クリア！','遊ぶ','クマのあくびがサンタにうつるよ。','クマ → サンタ → ペンギンの順に！','サンタから起こしてみよう！','最初から','サンタのくしゃみでペンギンが寝た！'],
 en:['Santa Snap','Tap sleepy faces. Snap when all are awake!','Santa sneezes. Both friends shut their eyes!','Snap!','Retry','Next shot','Save photo','Language','Sound','Please enable WebGL 2.','Nodded off!','Wake the penguin last!','Quick, snap now!','Big smiles!','All awake!','All done!','Play','The bear makes Santa yawn.','Bear, Santa, then penguin!','Try waking Santa first!','Replay','Santa sneezed! Wake the penguin.'],
 ko:['졸지 마, 단체 사진!','잠든 친구를 톡! 모두 눈을 뜨면 찍어요.','산타가 재채기하면 양옆이 눈을 감아요.','찰칵!','다시 찍기','다음 사진','사진 저장','언어','효과음','WebGL 2를 켜 주세요.','졸았어요!','펭귄은 마지막에 깨워요!','지금 찍어요!','활짝 웃어요!','모두 깼어요!','촬영 끝!','플레이하기','곰이 하품하면 산타도 졸아요.','곰 → 산타 → 펭귄 순서로!','산타부터 깨워 보세요!','처음부터','산타가 재채기했어요! 펭귄을 깨워요.']
};
const q=new URLSearchParams(location.search);
const lang=Object.hasOwn(strings,q.get('lang'))?q.get('lang'):'ja',s=strings[lang];
const get=id=>document.getElementById(id),board=get('board'),stage=get('stage'),host=board.closest('main');

get('language').value=lang;
document.documentElement.lang=lang;
document.title=s[0]+' | TOTO';
get('language').setAttribute('aria-label',s[7]);
get('sound').setAttribute('aria-label',s[8]);
get('language').onchange=e=>{q.set('lang',e.target.value);location.search=q.toString()};
for (const [id,k] of [['title',0],['hint',1],['start',3],['save',6]])get(id).textContent=s[k];
get('game').hidden=false;
let level=0,state=setup(),current=frame(state,0),sound=false,raf,origin=performance.now();
const pop=new Audio('./pop.wav'),click=new Audio('./click-hard.wav');
function effect(clip) {
 if(!sound)return;
 clip.volume=.48;clip.currentTime=0;clip.play().catch(()=>{});
}
get('sound').onclick=()=>{
 sound=!sound;get('sound').setAttribute('aria-pressed',String(sound));
 if(sound)effect(pop);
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
 view.draw(current);
}
new ResizeObserver(resize).observe(stage);resize();
function now(){return (performance.now()-origin)/1000}
function tip(index){
 if(get('hint').textContent!==s[index])get('hint').textContent=s[index];
}
function finish(){
 board.dataset.phase=host.dataset.phase='result';
 board.dataset.feedback=current.hit?'good':'bad';
 const next=current.hit&&level<2;
 get('start').hidden=true;
 get('result').hidden=false;
 get('score').textContent=current.score+' / 3';
 get('result-label').textContent=s[current.hit?next?13:15:10];
 get('again').textContent=s[next?5:current.hit?20:4];
 get('again').toggleAttribute('data-kt-retry',!next);
 tip(current.hit?14:[11,19,18][level]);
 get('again').focus({preventScroll:true});
}
function paint(){
 cancelAnimationFrame(raf);
 current=frame(state,now());view.draw(current);
 if(current.done){finish();return}
 if(!current.locked){
   get('start').toggleAttribute('data-lit',current.hit);
   tip(current.hit?12:level===2&&state.source===1&&state.surprised.length?21:[1,2,17][level]);
 }
 raf=requestAnimationFrame(paint);
}
function act(i){
 if(Number.isFinite(state.shot))return;
 const time=now();
 if(i===3){
   snap(state,time);get('start').disabled=true;effect(click);
 }else{
   wake(state,i,time);effect(pop);
 }
 document.dispatchEvent(new Event('koyotap:game-start'));
 paint();
}
board.onpointerdown=e=>{
 if(!e.isTrusted||!e.isPrimary||e.button!==0)return;
 e.preventDefault();
 const r=board.getBoundingClientRect();
 act(Math.max(0,Math.min(2,Math.floor(3*(e.clientX-r.left)/r.width))));
};
board.oncontextmenu=e=>e.preventDefault();
board.onkeydown=e=>{
 if(!e.isTrusted||e.repeat)return;
 const i=['Digit1','Digit2','Digit3','Space','Enter'].indexOf(e.code);
 if(i<0)return;
 e.preventDefault();act(Math.min(3,i));
};
get('start').onclick=()=>act(3);
get('again').onclick=()=>{
 if(!current.done)return;
 if(current.hit)level=(level+1)%3;
 state=setup(level);origin=performance.now();
 delete board.dataset.feedback;
 board.dataset.phase=host.dataset.phase='ready';
 get('result').hidden=true;get('start').hidden=false;get('start').disabled=false;
 board.focus({preventScroll:true});paint();
};
get('save').onclick=async()=>{
 const image=document.createElement('canvas');image.width=960;image.height=720;
 view.renderer.setPixelRatio(1);view.renderer.setSize(960,720,false);view.draw(current);
 const ctx=image.getContext('2d');ctx.drawImage(canvas,0,0);resize();
 ctx.font='bold 32px system-ui';ctx.lineWidth=7;ctx.strokeStyle='#35283f';ctx.fillStyle='white';
 const caption=s[0]+'   '+get('result-label').textContent+'   '+get('score').textContent;
 ctx.strokeText(caption,28,672,900);ctx.fillText(caption,28,672,900);
 const url='https://koyotap.com/browser_play/toto-santa-snap/?lang='+lang;
 const blob=await new Promise(r=>image.toBlob(r,'image/png'));if(!blob)return;
 const file=new File([blob],'toto-santa-snap-'+lang+'.png',{type:'image/png'});
 if(navigator.canShare?.({files:[file]})){
   try{await navigator.share({files:[file],title:s[0],text:'#'+s[0].replace(/[^\p{L}]+/gu,'')+' '+caption+'\n'+s[16]+' → '+url});return}
   catch(e){if(e.name==='AbortError')return}
 }
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};
paint();
