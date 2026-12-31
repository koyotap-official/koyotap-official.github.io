'use strict';
(()=>{
const el=id=>document.getElementById(id),game=window.Sim,C=el('stage'),ctx=C.getContext('2d',{alpha:false,willReadFrequently:true}),box=el('result'),parent=document.querySelector('main'),video=document.querySelector('video'),live=el('live'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let s=game.init(),lang=0,ready=false,sound=true,cache={},ac,level,last,clock=0,rest=0,own=null,anim=0,retryTimer,keys=new Set(),done=false,bg=new Image();
const loc=(...a)=>a[lang],words=()=>game.text[lang],speak=t=>{if(live.textContent!==t)live.textContent=t};
const fetchSound=async name=>{try{const raw=await(await fetch(name+'.wav')).arrayBuffer();cache[name]=await ac.decodeAudioData(raw)}catch{}};
function activate(){if(!sound)return;try{if(!ac){ac=new AudioContext();level=ac.createGain();level.connect(ac.destination);Object.keys(game.sounds).forEach(fetchSound)}if(ac.state==='suspended')ac.resume().catch(()=>{})}catch{}}
function se(k,pitch=1){if(!sound||!cache[k]||document.hidden||ac.state!=='running')return;let src=ac.createBufferSource(),g=ac.createGain();src.buffer=cache[k];src.playbackRate.value=pitch;g.gain.value=game.sounds[k];src.connect(g);g.connect(level);src.start()}
function locale(){const w=words();document.documentElement.lang=['ja','en','ko'][lang];document.title=w.title;el('audio').ariaLabel=loc('効果音','Sound','효과음');el('lang').ariaLabel=loc('言語','Language','언어');el('retry').textContent=loc('もう一度','Retry','다시 하기');el('share').textContent=loc('𝕏 に共有','Share on 𝕏','𝕏 공유');el('disclose').textContent=loc('非公式のPR企画見本','Unofficial promotional concept','비공식 광고 예시');el('link').textContent=w.cta+' ↗';C.ariaLabel=w.hint;if(done)share();playIcon()}
function playIcon(){listenIcon();el('play').textContent=video.paused?'▶':'Ⅱ';el('play').ariaLabel=video.paused?loc('動画を再生','Play video','영상 재생'):loc('動画を停止','Pause video','영상 정지')}
function listenIcon(){el('listen').textContent=video.muted?loc('音を聞く','Sound on','소리 켜기'):loc('音を消す','Mute','음소거');el('listen').setAttribute('aria-pressed',!video.muted)}
el('listen').onclick=()=>{clearTimeout(retryTimer);video.muted=!video.muted;video.volume=.75;if(video.ended||video.paused){video.currentTime=0;video.play().catch(playIcon)}listenIcon()};
function pr(){if(!done||document.hidden)return;video.play().catch(playIcon)}
for(const event of ['play','pause','ended','error'])video.addEventListener(event,playIcon);
video.addEventListener('error',()=>{if(video.error){el('play').hidden=true;el('listen').hidden=true;video.hidden=true;el('product').style.background='url(poster.jpg) center/cover'}});
el('play').onclick=()=>{clearTimeout(retryTimer);if(video.paused){if(video.ended)video.currentTime=0;pr()}else video.pause()};
function share(){el('share').href='https://x.com/intent/tweet?text='+encodeURIComponent(words().title+' '+game.summary(s,lang)+' #KoyoTap')}
function end(){video.muted=true;listenIcon();done=true;own=null;keys.clear();parent.classList.add('ended');box.hidden=false;share();size();if(!reduced.matches)retryTimer=setTimeout(pr,1250)}
el('retry').onclick=()=>{clearTimeout(retryTimer);video.pause();if(video.readyState>0)video.currentTime=0;done=false;box.hidden=true;video.muted=true;listenIcon();parent.classList.remove('ended');s=game.init();last=undefined;rest=0;clock=0;size();C.focus({preventScroll:true})};
el('audio').onclick=()=>{sound=!sound;el('audio').setAttribute('aria-pressed',sound);if(!sound){video.muted=true;listenIcon()}if(level)level.gain.value=sound?1:0;if(sound){activate();se(game.cue)}};
el('lang').onchange=e=>{lang=+e.target.value;locale();size()};
let W,H,safe;
function size(){const b=C.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2,1440/b.height);W=390;H=W*b.height/b.width;C.width=Math.round(b.width*d);C.height=Math.round(b.height*d);safe=Math.max(0,(document.querySelector('.opts').getBoundingClientRect().top-12)*W/b.width);if(ready)render()}
function render(){let scale=C.width/W;ctx.setTransform(scale,0,0,C.height/H,0,0);let wide=matchMedia('(orientation:landscape)').matches;let room=done&& !wide?(box.getBoundingClientRect().top-parent.getBoundingClientRect().top)*H/C.clientHeight:H;
window.scene(ctx,s,W,H,bg,lang,clock,{safe,room,wide,reduce:reduced.matches});speak(game.status(s,lang))}
function frame(t){let seconds=last==null?0:Math.min(.115,(t-last)/1000);last=t;clock+=seconds;rest+=seconds;
while(rest>=1/120){if(!done){if(keys.size)game.key(s,keys,1/120);game.step(s,se);if(s.done)end()}rest-=1/120}
render();anim=requestAnimationFrame(frame)}
function input(e){let r=C.getBoundingClientRect();game.move(s,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,H/W)}
C.onpointerdown=e=>{if(!ready||done||own!==null||e.button>0)return;activate();own=e.pointerId;C.setPointerCapture(own);input(e);game.start(s,se)};
C.onpointermove=e=>{if(e.pointerId===own&&!done)input(e)};
function up(e){if(!e||own===e.pointerId){own=null;keys.clear();game.up(s)}}
C.onpointercancel=C.onlostpointercapture=C.onpointerup=up;
window.addEventListener('keydown',e=>{if(!ready||done||!['ArrowUp','ArrowLeft','ArrowRight','ArrowDown',' ','Enter'].includes(e.key)||['SELECT','BUTTON','A'].includes(e.target.tagName))return;e.preventDefault();activate();keys.add(e.key);game.start(s,se)});
window.addEventListener('keyup',e=>{keys.delete(e.key);if(!keys.size&&own===null)game.up(s)});
window.addEventListener('blur',()=>up());
document.addEventListener('visibilitychange',()=>{last=undefined;if(document.hidden){up();video.pause();clearTimeout(retryTimer);if(level)level.gain.value=0}else if(level)level.gain.value=+sound});
new ResizeObserver(size).observe(C);window.addEventListener('resize',size);locale();
bg.onload=()=>{ready=true;live.className='read';size();anim=requestAnimationFrame(frame)};bg.onerror=()=>speak('再読み込みしてください');bg.src='plate.webp';
})();
