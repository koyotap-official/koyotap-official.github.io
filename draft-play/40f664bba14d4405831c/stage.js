'use strict';
(()=>{
const el=id=>document.getElementById(id),game=window.Sim,C=el('stage'),ctx=C.getContext('2d',{alpha:false}),box=el('result'),parent=document.querySelector('main'),video=document.querySelector('video'),live=el('live'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
function newGame(){const state=game.init();return state}
let s=newGame(),lang=0,ready=false,sound=true,cache={},ac,level,last,clock=0,rest=0,own=null,anim=0,retryTimer,keys=new Set(),done=false,bg=new Image();
const loc=(...a)=>a[lang],words=()=>game.text[lang],speak=t=>{if(live.textContent!==t)live.textContent=t};
const fetchSound=async name=>{try{const raw=await(await fetch(name+'.wav')).arrayBuffer();cache[name]=await ac.decodeAudioData(raw)}catch{}};
function activate(){if(!sound)return;try{if(!ac){ac=new AudioContext();level=ac.createGain();level.connect(ac.destination);Object.keys(game.sounds).forEach(fetchSound)}if(ac.state==='suspended')ac.resume().catch(()=>{})}catch{}}
function se(k,pitch=1){if(!sound||!cache[k]||document.hidden||ac.state!=='running')return;let src=ac.createBufferSource(),g=ac.createGain();src.buffer=cache[k];src.playbackRate.value=pitch;g.gain.value=game.sounds[k];src.connect(g);g.connect(level);src.start()}
function locale(){const w=words();document.documentElement.lang=['ja','en','ko'][lang];document.title=w.title;el('audio').ariaLabel=loc('効果音','Sound','효과음');el('lang').ariaLabel=loc('言語','Language','언어');el('retry').textContent=loc('もう一度','Retry','다시 하기');el('share').textContent=loc('𝕏 に共有','Share on 𝕏','𝕏 공유');el('disclose').textContent=loc('非公式の企画見本｜紙の上でのゲーム表現','Unofficial concept • Simulated gameplay','비공식 광고 예시 · 게임 연출');el('link').textContent=w.cta+' ↗';C.ariaLabel=game.hint(s,lang);el('langtext').textContent=loc('日','EN','한');el('erase').querySelector('span').textContent=w.tools[0];el('pen').querySelector('span').textContent=w.tools[1];controls();if(done)share();playIcon()}
function playIcon(){el('play').textContent=video.paused?'▶':'Ⅱ';el('play').ariaLabel=video.paused?loc('動画を再生','Play video','영상 재생'):loc('動画を停止','Pause video','영상 정지')}
function pr(){if(!done||document.hidden)return;video.muted=true;video.play().catch(playIcon)}
for(const event of ['play','pause','ended','error'])video.addEventListener(event,playIcon);
video.addEventListener('error',()=>{if(video.error){el('play').hidden=true;video.hidden=true;el('product').style.background='url(poster.jpg) center/cover'}});
el('play').onclick=()=>{clearTimeout(retryTimer);if(video.paused){if(video.ended)video.currentTime=0;pr()}else video.pause()};
function share(){el('share').href='https://x.com/intent/tweet?text='+encodeURIComponent(words().title+' '+game.summary(s,lang)+' #KoyoTap')}
function end(){done=true;own=null;keys.clear();parent.classList.add('ended');box.hidden=false;share();size();if(!reduced.matches)retryTimer=setTimeout(pr,1250)}
el('retry').onclick=()=>{clearTimeout(retryTimer);video.pause();if(video.readyState>0)video.currentTime=0;done=false;box.hidden=true;parent.classList.remove('ended');s=newGame();last=undefined;rest=0;clock=0;locale();size();C.focus({preventScroll:true})};
el('audio').onclick=()=>{sound=!sound;el('audio').setAttribute('aria-pressed',sound);if(level)level.gain.value=sound?1:0;if(sound){activate();se(game.cue)}};
el('lang').onchange=e=>{lang=+e.target.value;locale();size()};

let H,room,safe,bottom,cacheGrid={},fixed=1/120;
function size(){
 const b=C.getBoundingClientRect(),d=Math.min(2.4,devicePixelRatio||1,1800/b.height);
 H=390*b.height/b.width;C.width=Math.round(b.width*d);C.height=Math.round(b.height*d);
 room=done&&matchMedia('(orientation:portrait)').matches?H-(box.offsetHeight+7)*390/b.width:H;
 safe=(document.querySelector('.opts').offsetTop+21)*390/b.width;
 bottom=done?0:(b.bottom-el('bar').getBoundingClientRect().top)*390/b.width+8;
 ctx.setTransform(C.width/390,0,0,C.height/H,0,0);if(ready)paint()
}
function paint(){game.scene(ctx,s,H,bg,lang,{room,safe,bottom,cache:cacheGrid,reduce:reduced.matches})}
function controls(){
 const w=words();el('next').textContent=s.n===2?w.tools[3]:w.tools[2]+' →';
 el('next').disabled=!s.changed;el('erase').setAttribute('aria-pressed',!s.pen);el('pen').setAttribute('aria-pressed',s.pen);
 speak(game.hint(s,lang));C.ariaLabel=game.hint(s,lang)
}
function point(e){const b=C.getBoundingClientRect(),z=game.layout(H,s,safe,bottom);return [((e.clientX-b.left)*390/b.width-z.x)/z.scale,((e.clientY-b.top)*390/b.width-z.y)/z.scale]}
function release(){game.up(s);own=null;controls()}
C.onpointerdown=e=>{if(!ready||done||own!==null)return;e.preventDefault();activate();own=e.pointerId;C.setPointerCapture(own);game.down(s,...point(e),se)};
C.onpointermove=e=>{if(e.pointerId!==own)return;game.move(s,...point(e),se)};
C.onpointerup=e=>{if(e.pointerId===own){game.move(s,...point(e),se);release()}};
C.onlostpointercapture=C.onpointercancel=e=>{if(e.pointerId===own)release()};
for(const mode of ['erase','pen'])el(mode).onclick=()=>{if(ready&&!done){activate();release();game.tool(s,mode==='pen',se);controls()}};
el('next').onclick=()=>{if(!ready||done||!s.changed)return;release();game.advance(s,se);controls();if(s.done)end();else paint()};
function frame(t){
 if(document.hidden)return;
 const dt=last==null?0:Math.min(.24,(t-last)/1000);last=t;rest+=dt;
 while(rest>=fixed){game.step(s);rest-=fixed}
 paint();anim=requestAnimationFrame(frame)
}
window.onresize=size;new ResizeObserver(size).observe(box);
document.addEventListener('visibilitychange',()=>{last=undefined;release();cancelAnimationFrame(anim);if(document.hidden){video.pause();if(ac)ac.suspend().catch(()=>{})}else if(ready){if(ac&&sound)ac.resume().catch(()=>{});anim=requestAnimationFrame(frame)}});
bg.onload=()=>{locale();ready=true;live.className='read';size();anim=requestAnimationFrame(frame)};
bg.onerror=()=>speak('画像を読み込めません。再読み込みしてください');bg.src='faces.png'
})();
