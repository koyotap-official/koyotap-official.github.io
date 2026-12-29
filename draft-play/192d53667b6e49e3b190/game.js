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
let last=record('last'),best=record('best'),phase='ready',start=0,owner=null,drop=0,result=null,end=0;
let muted=query.has('quiet')||read('sfx')==='off',music=false,failed=false;
let quiz=false;
const clip=$('clip'),lowMotion=matchMedia('(prefers-reduced-motion: reduce)');
const bgm=new Audio(),voices={};bgm.volume=.1;bgm.loop=true;
const atlas=new Image(),paint=pastryArt($('table'),atlas,lowMotion);
const grams=g=>g==null?'— g':g.toFixed(1)+'g';
function sound(name,rate=1){
 if(muted||document.hidden)return;
 const a=voices[name]??=new Audio(assets+name+'.wav');
 a.volume=name==='win'?.36:.5;a.playbackRate=rate;a.currentTime=0;a.play().catch(()=>{});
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
function render(){
 const done=phase==='result',prior=done?result.last:last;
 document.body.dataset.phase=phase;document.documentElement.lang=lang;$('lang').value=lang;
 const title=tr('クリーム、あと何秒？','When to stop?','크림, 몇 초 더?');
 document.title=title+' | KoyoTap';
 $('title').textContent=done?tr(...titles[result.kind])+' '+grams(result.g):title;
 if(done){
  const n=(Math.abs(result.delta)/10).toFixed(1)+'g';
  if(result.delta===0)txt('hint','誤差ゼロ！ パティシエ級','Spot on, chef!','오차 0! 파티시에 실력!');
  else if(result.delta<0)txt('hint','50gまであと'+n,n+' short of 50g','50g까지 '+n+' 부족');
  else txt('hint','50gを'+n+'オーバー',n+' over 50g','50g보다 '+n+' 초과');
  $('before').hidden=prior==null;
  $('before').textContent=tr('前回 ','Last ','이전 ')+grams(prior);
  $('now').textContent=tr('今回 ','Now ','이번 ')+grams(result.g);
 }else if(phase==='hold'){
  if(drop<5)txt('hint','クリーム5個で50g！','5 swirls = 50g','크림 5개가 50g!');
  else txt('hint','離す？ もっと盛る？','Stop or go bigger?','멈출까? 더 넣을까?');
 }else txt('hint','長押しして、50gで離そう！','Hold and release at 50g!','꾹 누르고 50g에 손 떼기!');
 $('goal').hidden=done;$('tags').hidden=!done;$('ad').hidden=!done;
 $('hold').hidden=done;$('again').hidden=!done;
 txt('target','目標','Goal','목표');
 if($('hold').disabled)txt('press','準備中…','Loading…','준비 중…');
 else if(phase==='hold')txt('press','離してストップ','Let go to stop','떼면 멈춰요');
 else txt('press','長押しで注入','Hold to fill','꾹 눌러 채우기');
 txt('repeat','もう一度','Try again','다시 하기');
 txt('offer','商品を見る ↗','See puff ↗','제품 보기 ↗');
 $('offer').href='product.html?lang='+lang;
 if(done){
  const sec=(Math.abs(result.delta)*.006).toFixed(2);
  if(!result.delta)txt('prev','次は80g？','Try 80g?','다음엔 80g?');
  else if(result.delta<0)txt('prev',sec+'秒長く','+'+sec+'s next',sec+'초 더');
  else txt('prev',sec+'秒短く','−'+sec+'s next',sec+'초 덜');
 }else $('prev').textContent=tr('前回 ','Last ','이전 ')+grams(prior);
 $('best').textContent=tr('ベスト ','Best ','최고 ')+grams(best);
 $('guess').hidden=!done;
 $('guess').setAttribute('aria-pressed',String(quiz));
 document.body.classList.toggle('quiz',quiz);
 if(quiz){
  $('title').textContent=prior==null?tr('これ、何g？','How many grams?','이건 몇 g일까?'):tr('右は何g？','Right puff in g?','오른쪽은 몇 g?');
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
function begin(id,when){
 if(phase!=='ready'||$('hold').disabled)return false;
 owner=id;start=when;drop=0;phase='hold';render();sound('tap');syncMusic();return true
}
function finish(id,when){
 if(phase!=='hold'||owner!==id)return;
 owner=null;phase='result';end=performance.now();
 result=PuffModel.measure(when-start,last,best);last=result.g;best=result.best;
 save('last',last);save('best',best);
 syncMusic();sound(Math.abs(result.delta)<=10?'win':result.g>=65?'whoosh':'good');
 render();paint(end,phase,0,result,0);
 if(id==='key')$('again').focus({preventScroll:true});
 if(!failed){
  if(clip.readyState>0)clip.currentTime=0;
  if(!lowMotion.matches)timer=setTimeout(playClip,750)
 }
}
function cancel(id){
 if(owner!==id||phase!=='hold')return;
 owner=null;phase='ready';drop=0;render()
}
function retry(){
 if(phase!=='result')return;
 stopClip();if(!failed&&clip.readyState>0)clip.currentTime=0;
 phase='ready';quiz=false;drop=0;result=null;render();syncMusic();sound('tap');$('hold').focus({preventScroll:true})
}
for(const id of ['stage','hold']){
 const el=$(id);
 el.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||!begin(e.pointerId,e.timeStamp))return;
  e.preventDefault();el.setPointerCapture(e.pointerId)
 });
 el.addEventListener('pointerup',e=>finish(e.pointerId,e.timeStamp));
 for(const type of ['pointercancel','lostpointercapture'])el.addEventListener(type,e=>cancel(e.pointerId));
 el.addEventListener('contextmenu',e=>e.preventDefault())
}
let key=null;
addEventListener('keydown',e=>{
 if(e.code!=='Space'&&e.code!=='Enter')return;
 if(key){e.preventDefault();return}
 if((e.target!==$('hold')&&e.target!==document.body)||e.repeat)return;
 e.preventDefault();if(begin('key',e.timeStamp))key=e.code
});
addEventListener('keyup',e=>{
 if(key===e.code){e.preventDefault();key=null;finish('key',e.timeStamp)}
});
function interrupt(){key=null;cancel(owner);stopClip();bgm.pause()}
addEventListener('blur',interrupt);addEventListener('pagehide',interrupt);
document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupt()});
$('guess').onclick=()=>{
 if(phase!=='result')return;
 quiz=!quiz;if(quiz)stopClip();
 sound(quiz?'tap':'pop');render()
};
$('again').onclick=retry;
$('sound').onclick=()=>{muted=!muted;save('sfx',muted?'off':'on');audioUI();sound('pop')};
$('music').onclick=()=>{music=!music;syncMusic();audioUI()};
$('lang').onchange=e=>{lang=e.target.value;save('lang',lang);render()};
$('play').onclick=()=>{clearTimeout(timer);if(clip.paused||clip.ended)playClip();else clip.pause()};
for(const type of ['play','pause','ended','seeked'])clip.addEventListener(type,playUI);
function fallback(){failed=true;stopClip();clip.hidden=true;playUI()}
clip.addEventListener('error',fallback);if(clip.error)fallback();
if(query.get('from')==='lab'&&!location.pathname.includes('/draft-play/'))$('lab').hidden=false;
let lastFrame=-1;
function frame(time){
 let g=0;
 if(phase==='hold'){
  const ms=Math.max(0,time-start);g=PuffModel.grams(ms);
  if(ms>=PuffModel.cap)finish(owner,start+PuffModel.cap);
  else if(Math.floor(ms/600)>drop){drop=Math.floor(ms/600);sound('pop',.85+.075*drop);if(drop===5)render()}
 }
 if(phase==='hold'||(phase==='result'&&time-end<1300)||time-lastFrame>=50){
  paint(time,phase,g,result,Math.max(0,(time-end)/1000));lastFrame=time;
 }
 requestAnimationFrame(frame)
}
atlas.onload=()=>{
  paint(performance.now(),phase,0,null,0);
  $('hold').disabled=false;render();requestAnimationFrame(frame)
 };
atlas.onerror=()=>{
  if(!atlas.src.endsWith('pastry.png')){atlas.src='pastry.png';return}
  txt('press','読み込み失敗','Load failed','로드 실패');
  txt('hint','再読み込みしてください','Reload the page','새로고침해 주세요')
 };
render();atlas.src='pastry.webp'
})();
