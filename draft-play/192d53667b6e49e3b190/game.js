'use strict';
(()=>{
const $=id=>document.getElementById(id), query=new URLSearchParams(location.search);
const assets=location.pathname.includes('/draft-play/')?'../material-adb9adfe7d/':'../assets/';
const prefix='kt.cream.bu1.', read=k=>{try{return localStorage.getItem(prefix+k)}catch{return null}};
function save(k,v){try{localStorage.setItem(prefix+k,String(v))}catch{}}
const record=k=>{const v=read(k);return v!==null&&Number.isFinite(+v)&&+v>=0&&+v<=80?+v:null};
const langs=['ja','en','ko'];
let lang=[query.get('lang'),read('lang'),navigator.language.split('-')[0],'ja'].find(l=>langs.includes(l));
const tr=(...a)=>a[langs.indexOf(lang)],txt=(id,...a)=>$(id).textContent=tr(...a);
let last=record('last'),best=record('best'),phase='mix',start=0,owner=null,drop=0,result=null,end=0;
let muted=query.has('quiet')||read('sfx')==='off',music=false,failed=false;
let quiz=false,inspect=null,yaw=0,focus=null;
const clip=$('clip'),lowMotion=matchMedia('(prefers-reduced-motion: reduce)');
const bgm=new Audio(),voices={};bgm.volume=.1;bgm.loop=true;
let paint=()=>{};
const grams=g=>g==null?'— g':g.toFixed(1)+'g';
function sound(name,rate=1){
 if(muted||document.hidden)return;
 const a=voices[name]??=new Audio(name==='knead'?'knead.wav':assets+name+'.wav');
 a.volume=name==='knead'?.23:name==='win'?.36:.5;a.playbackRate=rate;a.currentTime=0;a.play().catch(()=>{});
}
function syncMusic(){
 if(!music||document.hidden||phase==='result')return bgm.pause();
 if(!bgm.src)bgm.src=assets+'bgm.mp3';
 bgm.play().catch(()=>{music=false;audioUI()})
}
function label(id,title){$(id).title=title;$(id).setAttribute('aria-label',title)}
function audioUI(){
 label('sound',tr('効果音','Sound','효과음'));label('music',tr('音楽','Music','음악'));
 $('sound').setAttribute('aria-pressed',String(!muted));$('music').setAttribute('aria-pressed',String(music));
}
function playUI(){
 $('play').hidden=failed;
 const running=!clip.paused&&!clip.ended;
 $('play').textContent=running?'Ⅱ':clip.ended?'↻':'▶';
 label('play',running?tr('動画を一時停止','Pause video','영상 일시 정지'):tr('動画を再生','Play video','영상 재생'));
}
const titles={
 empty:['ひとくち盛り','Tiny bite','한입 크림'],less:['あとひと絞り','A little more','한 번 더'],
 exact:['ぴったり！','Perfect!','정확해요!'],near:['おしい！','So close!','아깝다!'],
 more:['欲ばり盛り','Extra cream','듬뿍 크림'],tower:['あふれた！','Overflow!','넘쳤다!'],max:['クリーム火山','Eruption!','크림 화산']
};

const M=PuffModel,steps=['mix','pipe','bake','cream','decorate'];
let recipe=M.fresh(),previous=M.fresh(),cursor=null,dist=0,mix=0,dx=0,amount=0;
let heating=false,freeze=0,loaded=false,fault=false,prevFrame=-1,selected=0,pending=null;
try{const p=JSON.parse(read('plate'));if(p?.g===last)previous=M.clean(p.recipe)}catch{}
const stepNames=[['まぜる','Mix','섞기'],['絞る','Pipe','짜기'],['焼く','Bake','굽기'],['入れる','Fill','넣기'],['飾る','Top','꾸미기']];
const decorNames=[['いちご','Berry','딸기'],['チョコ','Choc','초코'],['ミント','Mint','민트']];
const coast=[['白焼き','Pale','연하게'],['きつね色','Golden','노릇하게'],['こんがり','Toasty','바삭하게'],['黒こげ','Charred','새까맣게']];
const bySize=()=>recipe.stretch>.53?tr('横長シュー','Long puff','긴 슈'):recipe.size<.32?tr('ミニシュー','Mini puff','미니 슈'):recipe.size>.8?tr('ジャンボ','Jumbo','점보 슈'):tr('まんまる','Round puff','동글 슈');
const bakeName=()=>tr(...coast[M.geometry(recipe).shade]);
function render(){
 const done=phase==='result',prior=done?result.last:last,idx=steps.indexOf(phase);
 document.body.dataset.phase=phase;document.documentElement.lang=lang;$('lang').value=lang;
 document.title=tr('シューを作ろう！','Cream Puff Bakery','슈 만들기')+' | KoyoTap';
 $('steps').hidden=done;$('records').hidden=!done;$('options').hidden=done;
 $('goal').hidden=phase!=='cream';$('tags').hidden=!done;$('ad').hidden=!done;
 $('hold').hidden=done;$('again').hidden=!done;$('retryPair').hidden=!done;
 $('decor').hidden=phase!=='decorate';$('guess').hidden=!done;
 $('meter').hidden=idx>2||done;$('backStep').hidden=idx<=0;
 $('hold').disabled=!loaded;
 steps.forEach((name,i)=>{
  const dot=$('dot'+i);dot.dataset.state=i===idx?'now':i<idx?'done':'next';
  dot.setAttribute('aria-current',i===idx?'step':'false');
  $('name'+i).textContent=tr(...stepNames[i])
 });
 txt('backStep','‹ ひとつ戻る','‹ Back','‹ 뒤로');
 txt('target','目標','Goal','목표');
 label('undo',tr('ひとつ外す','Undo topping','하나 지우기'));
 if(phase==='mix'){
  txt('title','シューを作ろう！','Cream Puff Bakery','슈를 만들자!');
  txt('hint','ボウルをくるくるなぞろう','Stir inside the bowl','볼 안을 빙빙 저어요');
  txt('press','長押しで混ぜる','Hold to stir','꾹 눌러 섞기');
  txt('info','今日の目標はクリーム50g！','Aim for 50g of cream!','오늘의 목표는 크림 50g!')
 }
 if(phase==='pipe'){
  txt('title','どの大きさにする？','Pick a size','어떤 크기로?');
  txt('hint','長押しで大きく、横に引くと長く','Hold to grow. Slide to stretch.','꾹 누르고 옆으로 늘려요');
  if(owner==null)txt('press','長押しで絞る','Hold to pipe','반죽 짜기');else txt('press','離して決定','Release to set','놓으면 완성');
  $('info').textContent=owner===null?tr('好きな形でOK','Any shape works','원하는 모양으로'):bySize()
 }
 if(phase==='bake'){
  txt('title','焼き色はどうする？','How toasty?','얼마나 구울까?');
  if(heating){
   txt('hint','緑のところできつね色！','Green means golden!','초록색이면 노릇노릇!');
   txt('press','取り出す！','Take it out!','꺼내기!');
  }else{
   txt('hint','焼き始めたら、タップで取り出す','Tap again to take it out','한 번 더 누르면 꺼내요');
   txt('press','オーブンで焼く','Start baking','굽기 시작')
  }
  $('info').textContent=bySize()
 }
 if(phase==='cream'){
  txt('title','クリームを絞ろう','Pipe the cream','크림을 짜요');
  if(owner==null){
   txt('hint','長押しして、50gで離そう！','Hold and release at 50g!','꾹 누르고 50g에 손 떼기!');
   txt('press','長押しで絞る','Hold to fill','꾹 눌러 채우기');
  }else{
   if(drop<5)txt('hint','目盛り5つで50g！','5 marks = 50g','5칸이 50g!');
   else txt('hint','離す？ もっと盛る？','Stop or go bigger?','멈출까? 더 넣을까?');
   txt('press','離してストップ','Let go to stop','떼면 멈춰요');
  }
  $('info').textContent=bakeName()+' · '+bySize()
 }
 if(phase==='decorate'){
  txt('title','最後のひと飾り','Top it off!','마지막 장식');
  txt('hint','飾りをタップか、好きな所にドラッグ','Tap or drag toppings onto it','장식을 누르거나 끌어 놓아요');
  txt('press','できあがり！','Serve it!','완성!');
  $('undo').disabled=!recipe.tops.length;
  for(let i=0;i<3;i++){
   $('flavor'+i).textContent=tr(...decorNames[i]);
   $('top'+i).classList.toggle('active',i===selected);
   $('top'+i).disabled=recipe.tops.length>=6
  }
  $('info').textContent=recipe.tops.length+' / 6 '+tr('個','toppings','개')
 }
 if(!loaded)txt('press','準備中…','Loading…','준비 중…');
 if(fault){txt('hint','3D表示にはWebGLが必要です','Enable WebGL to play','WebGL을 켜 주세요');txt('press','再読み込み','Reload','새로고침');$('hold').disabled=false}
 if(done){
  $('title').textContent=tr(...titles[result.kind])+' '+grams(result.g);
  const n=(Math.abs(result.delta)/10).toFixed(1)+'g';
  const diff=!result.delta?tr('誤差ゼロ！','Perfect!','오차 0!'):result.delta<0?tr('あと'+n,n+' short',n+' 부족'):tr(n+'オーバー',n+' over',n+' 초과');
  $('hint').textContent=bakeName()+' · '+bySize()+' · '+diff;
  $('before').hidden=prior==null;
  $('before').textContent=tr('前回 ','Last ','이전 ')+grams(prior);
  $('now').textContent=tr('今回 ','Now ','이번 ')+grams(result.g);
  $('now').hidden=focus==='before';$('before').hidden=prior==null||focus==='now';
  if(focus==='before'){
   $('title').textContent=tr('前回のシュー','Previous puff','이전 슈');
   $('hint').textContent=tr('タップで比較に戻る','Tap to compare again','탭해서 다시 비교')
  }
  if(!quiz&&!focus)$('stage').setAttribute('aria-label',tr('横に動かして回す','Drag to turn','옆으로 밀어 돌리기'));
  txt('repeat','最初から','Start over','처음부터');txt('refill','入れ直す','Refill','다시 채우기');
  txt('offer','商品を見る ↗','See puff ↗','제품 보기 ↗');$('offer').href='product.html?lang='+lang;
  const sec=(Math.abs(result.delta)*.006).toFixed(2);
  if(!result.delta)txt('prev','次は80g？','Try 80g?','다음엔 80g?');
  else if(result.delta<0)txt('prev',sec+'秒長く','+'+sec+'s next',sec+'초 더');
  else txt('prev',sec+'秒短く','−'+sec+'s next',sec+'초 덜');
  $('best').textContent=tr('ベスト ','Best ','최고 ')+grams(best)
 }
 $('guess').setAttribute('aria-pressed',String(quiz));
 document.body.classList.toggle('quiz',quiz);
 if(quiz){
  $('title').textContent=prior==null?tr('これ、何g？','How many grams?','이건 몇 g일까?'):tr('右は何g？','How heavy is it?','오른쪽은 몇 g?');
  txt('hint','断面だけで当ててみて！','Guess from the filling!','단면만 보고 맞혀 봐요!');
  txt('before','前回','Last','이전');txt('now','今回 ？g','Now ?g','이번 ?g');
  txt('guess','答えを見る','Reveal','정답 보기');
 }else txt('guess','量を隠す','Hide g','가리기');
 audioUI();playUI()
}
let timer=0;
function playClip(){
 if(failed||phase!=='result'||quiz||document.hidden)return;
 if(clip.ended)clip.currentTime=0;
 clip.muted=true;clip.play().catch(playUI)
}
function stopClip(){clearTimeout(timer);clip.pause()}
function show(step){
 inspect=null;focus=null;yaw=0;
 phase=step;owner=null;pending=null;cursor=null;heating=false;freeze=0;drop=0;dx=0;end=performance.now();
 if(step==='mix'){recipe=M.fresh();mix=0}
 if(step==='pipe'){recipe.size=0;recipe.stretch=0}
 if(step==='bake')recipe.heat=0;
 if(step==='cream'){amount=0;recipe.tops=[]}
 if(step==='decorate')selected=0;
 render();draw(end)
}
function complete(){
 if(phase!=='decorate'||pending)return;
 result=M.measure(amount*60,last,best);best=result.best;
 save('last',result.g);save('best',best);save('plate',JSON.stringify({g:result.g,recipe}));
 show('result');syncMusic();sound(Math.abs(result.delta)<=10?'win':result.g>=65?'whoosh':'good');
 if(!failed){
  if(clip.readyState>0)clip.currentTime=0;
  if(!lowMotion.matches)timer=setTimeout(playClip,750)
 }
}
function retry(refill){
 if(phase!=='result')return;
 stopClip();if(!failed&&clip.readyState>0)clip.currentTime=0;
 last=result.g;previous=M.clean(recipe);result=null;quiz=false;
 show(refill?'cream':'mix');syncMusic();sound('tap');$('hold').focus({preventScroll:true})
}
function draw(time){
 let dish=recipe;
 if(pending&&pending.loc)dish={...recipe,tops:recipe.tops.concat(pending.loc)};
 paint(time,phase,{recipe:dish,yaw,focus,previous,result,g:amount,mix,dx,pointer:cursor?.direct?{x:cursor.x,y:cursor.y}:null,stirring:owner!=null,running:heating||owner!=null,age:Math.max(0,time-end)*.001});
 $('fill').style.transform='scaleX('+(phase==='mix'?mix:recipe.size)+')';
 $('dose').hidden=phase!=='cream';
 if(phase==='cream')$('dose').style.width=Math.min(100,amount*2)+'%';
 $('needle').style.left=(recipe.heat*100)+'%';
 if(phase==='bake'&&heating)$('info').textContent=bakeName();
 if(phase==='pipe'&&owner!=null)$('info').textContent=bySize()
}
function bakeTime(when){
 if(!heating)return;
 recipe.heat=M.heat(when-start);
 if(recipe.heat===1){sound('whoosh');show('cream')}
}
function bakeTap(when){
 if(!heating){heating=true;start=when-freeze;render();sound('tap')}
 else {recipe.heat=M.heat(when-start);sound(recipe.heat>=.41&&recipe.heat<.73?'good':'pop');show('cream')}
}
function updateHold(when){
 const ms=Math.max(0,when-start);
 if(phase==='mix'){
  mix=M.clamp(cursor.base+(cursor.direct?dist/1990:ms/1650));
  const n=Math.floor(mix*6);
  if(n>drop&&n<6){drop=n;sound('knead',.76+n*.035)}
  if(mix===1){sound('good');show('pipe')}
 }else if(phase==='pipe'){
  Object.assign(recipe,M.pipe(ms,dx));
  const n=Math.floor(recipe.size*4);
  if(n>drop){drop=n;sound('knead',.86-n*.05)}
 }else if(phase==='cream'){
  amount=M.grams(ms);const n=Math.floor(ms/600);
  if(n>drop){drop=n;sound('pop',.85+.075*n);if(drop===5)render()}
  if(ms>=M.cap){sound('whoosh');show('decorate')}
 }
}
function point(e){
 const r=$('table').getBoundingClientRect();
 return {x:(e.clientX-r.left)*1000/r.width,y:(e.clientY-r.top)*1000/r.height}
}
function onStage(p){return p.x>=0&&p.x<=1000&&p.y>=0&&p.y<=1000}
function locationOnCap(i,p){
 const {w,h,tilt,gap}=M.dish(recipe,amount);
 const rad=20*Math.PI/180;
 const dx=p.x-500-tilt*w*.22,dy=746-p.y-(h*.48+gap)*Math.cos(rad);
 const u=M.clamp(.5+dx/(w*.72));
 const z=(h*(.5-.93*(u-.5)**2)+dx*tilt)*Math.cos(rad)-dy;
 const v=M.clamp(.50+z/(w*.46*Math.sin(rad)));
 return {i,u,v}
}
function addTop(i,loc){
 if(phase!=='decorate'||recipe.tops.length>=6)return;
 selected=i;
 const n=recipe.tops.length;
 recipe.tops.push(loc||{i,u:[.46,.74,.22,.95,.05,.58][n],v:[.35,.24,.28,.66,.75,.92][n]});
 sound('pop',.91+n*.07);render();draw(performance.now())
}
function inBowl(p){
 return Math.hypot(p.x-500,(p.y-515)/.67)<408
}
function begin(id,when,pos,direct){
 if(fault){location.reload();return false}
 if(!loaded||phase==='result'||owner!=null||pending)return false;
 if(phase==='mix'&&direct&&!inBowl(pos))return false;
 syncMusic();
 if(phase==='bake'){bakeTap(when);return false}
 if(phase==='decorate'){
  if(direct)addTop(selected,locationOnCap(selected,pos));else complete();
  return false
 }
 owner=id;start=when;dist=0;drop=0;cursor={...pos,x0:pos.x,base:mix,direct};
 if(phase==='mix')drop=Math.floor(mix*6);
 sound('tap');render();return true
}
function release(id,when){
 if(owner!==id||id==null)return;
 updateHold(when);
 if(owner!==id)return;
 owner=null;
 if(phase==='mix'){
  mix=M.clamp(mix);
  if(mix>=.999){mix=1;show('pipe')}else render()
 }else if(phase==='pipe'){sound('pop');show('bake')}
 else if(phase==='cream'){sound(amount>=65?'whoosh':'good');show('decorate')}
}
function cancel(id){
 if(owner!==id||owner==null)return;
 owner=null;
 if(phase==='pipe'){recipe.size=0;recipe.stretch=0;dx=0}
 if(phase==='cream')amount=0;
 render()
}
// A player can rotate both servings for an honest side-by-side view or
// inspect a single pastry at full scale without changing the stored recipe.
const stage=$('stage');
stage.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||phase!=='result'||inspect)return;
 const p=point(e);inspect={id:e.pointerId,x:p.x,y:p.y,yaw,moved:false};
 stage.setPointerCapture(e.pointerId);e.preventDefault()
});
stage.addEventListener('pointermove',e=>{
 if(inspect?.id!==e.pointerId||!inspect)return;
 const p=point(e),delta=p.x-inspect.x;
 if(Math.abs(delta)>15||Math.abs(p.y-inspect.y)>22)inspect.moved=true;
 if(inspect.moved)yaw=inspect.yaw+delta*.007
});
stage.addEventListener('pointerup',e=>{
 if(!inspect||inspect.id!==e.pointerId)return;
 if(!inspect.moved&&!quiz&&result.last!=null){
  focus=focus==null?(inspect.x<500?'before':'now'):null;
  sound('tap');render()
 }
 inspect=null;draw(performance.now())
});
for(const type of ['pointercancel','lostpointercapture'])stage.addEventListener(type,e=>{
 if(inspect?.id===e.pointerId)inspect=null
});
for(const id of ['stage','hold']){
 const el=$(id);
 el.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||phase==='result')return;
  e.preventDefault();
  if(begin(e.pointerId,e.timeStamp,point(e),id==='stage'))el.setPointerCapture(e.pointerId)
 });
 el.addEventListener('pointermove',e=>{
  if(owner!==e.pointerId)return;
  const p=point(e);
  if(phase==='mix'&&cursor.direct){
   if(!inBowl(p)){cursor.outside=true;return}
   if(!cursor.outside)dist+=Math.min(150,Math.hypot(p.x-cursor.x,p.y-cursor.y));
   cursor.outside=false;

  }
  if(phase==='pipe')dx=Math.max(-350,Math.min(350,p.x-cursor.x0));
  Object.assign(cursor,p);updateHold(e.timeStamp)
 });
 el.addEventListener('pointerup',e=>release(e.pointerId,e.timeStamp));
 for(const type of ['pointercancel','lostpointercapture'])el.addEventListener(type,e=>cancel(e.pointerId));
 el.addEventListener('contextmenu',e=>e.preventDefault())
}
for(let i=0;i<3;i++){
 const b=$('top'+i);
 b.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||pending||phase!=='decorate')return;
  e.preventDefault();pending={id:e.pointerId,i};b.setPointerCapture(e.pointerId)
 });
 b.addEventListener('pointermove',e=>{
  if(pending?.id!==e.pointerId)return;
  const p=point(e);pending.loc=onStage(p)?locationOnCap(i,p):null;
 });
 b.addEventListener('pointerup',e=>{
  if(pending?.id!==e.pointerId)return;
  const p=point(e);pending=null;addTop(i,onStage(p)?locationOnCap(i,p):null)
 });
 for(const type of ['pointercancel','lostpointercapture'])b.addEventListener(type,e=>{if(pending?.id===e.pointerId)pending=null});
 b.addEventListener('click',e=>{if(e.detail===0)addTop(i)})
}
$('undo').onclick=()=>{if(phase==='decorate'){recipe.tops.pop();sound('tap');render()}};
$('backStep').onclick=()=>{
 let i=steps.indexOf(phase);
 if(i<1||owner!=null||pending)return;
 sound('tap');show(steps[i-1])
};
let key=null;
addEventListener('keydown',e=>{
 if(e.code!=='Space'&&e.code!=='Enter')return;
 if(key){e.preventDefault();return}
 if((e.target!==$('hold')&&e.target!==document.body)||e.repeat||phase==='result')return;
 e.preventDefault();key=e.code;begin('key',e.timeStamp,{x:500,y:500},false)
});
addEventListener('keyup',e=>{
 if(key===e.code){e.preventDefault();key=null;release('key',e.timeStamp)}
});
function interrupt(){
 key=null;inspect=null;pending=null;cancel(owner);stopClip();bgm.pause();
 if(heating){freeze=Math.min(3300,Math.max(0,performance.now()-start));heating=false;render()}
}
addEventListener('blur',interrupt);addEventListener('pagehide',interrupt);
document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupt()});
$('guess').onclick=()=>{
 if(phase!=='result')return;
 focus=null;inspect=null;quiz=!quiz;if(quiz)stopClip();
 sound(quiz?'tap':'pop');render()
};
$('again').onclick=()=>retry(false);$('refill').onclick=()=>retry(true);
$('sound').onclick=()=>{muted=!muted;save('sfx',muted?'off':'on');audioUI();sound('pop')};
$('music').onclick=()=>{music=!music;syncMusic();audioUI()};
$('lang').onchange=e=>{lang=e.target.value;save('lang',lang);render()};
$('play').onclick=()=>{clearTimeout(timer);if(clip.paused||clip.ended)playClip();else clip.pause()};
for(const type of ['play','pause','ended','seeked'])clip.addEventListener(type,playUI);
function fallback(){failed=true;stopClip();clip.hidden=true;playUI()}
clip.addEventListener('error',fallback);if(clip.error)fallback();
if(query.get('from')==='lab'&&!location.pathname.includes('/draft-play/'))$('lab').hidden=false;
function frame(time){
 if(owner!=null)updateHold(time);
 if(heating)bakeTime(time);
 if(inspect||owner!=null||heating||pending||time-end<1300||time-prevFrame>=55){draw(time);prevFrame=time}
 requestAnimationFrame(frame)
}
function init(){
 try{
  paint=pastryArt($('table'),lowMotion);
  end=performance.now();draw(end);loaded=true;render();requestAnimationFrame(frame)
 }catch(e){
  console.error(e);fault=true;loaded=false;render()
 }
}
render();init()
})();
