'use strict';
(()=>{
 const $=id=>document.getElementById(id),M=Walk,box=$('case'),work=$('road'),film=$('film');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const saved=k=>{try{return localStorage.getItem('kt.rain.'+k)}catch{}},save=(k,v)=>{try{localStorage.setItem('kt.rain.'+k,v)}catch{}};
 const langs=['ja','en','ko'];let lang=[new URLSearchParams(location.search).get('lang'),saved('lang'),'ja'].find(x=>langs.includes(x));
 const t=(...v)=>v[langs.indexOf(lang)],txt=(k,...v)=>$(k).textContent=t(...v),label=(o,...v)=>o.setAttribute('aria-label',t(...v));

 let muted=saved('mute')==='yes',audio,voices=new Set(),samples={},pending={},lastSfx=0,epoch=0;
 const names=['rain','patter','open','step','shake','charm'];
 const raw=Object.fromEntries(names.map(k=>[k,fetch(k+'.wav').then(r=>r.arrayBuffer()).catch(()=>null)]));
 function unlock(){
   if(muted)return;
   try{
     if(!audio){
       audio=new (window.AudioContext||window.webkitAudioContext)();
       for(const k of names)pending[k]=raw[k].then(b=>b&&audio.decodeAudioData(b)).then(v=>samples[k]=v).catch(()=>null)
     }
     if(audio.state==='suspended'||audio.state==='interrupted')audio.resume().catch(()=>{})
   }catch{}
 }
 function cue(k,gain=.42,rate=1){
   if(muted||document.hidden||!document.hasFocus()||!audio||voices.size>=10)return;
   if(!samples[k]||audio.state!=='running'){
     const start=performance.now(),ticket=epoch;
     Promise.all([pending[k],audio.resume()]).then(()=>{
       if(ticket===epoch&&samples[k]&&audio.state==='running'&&performance.now()-start<240)cue(k,gain,rate)
     }).catch(()=>{});
     return
   }
   let v=audio.createBufferSource(),g=audio.createGain();v.buffer=samples[k];v.playbackRate.value=rate;v.connect(g);g.connect(audio.destination);
   g.gain.value=gain;voices.add(v);v.onended=()=>{voices.delete(v);v.disconnect();g.disconnect()};if(k==='rain'||k==='patter'){if(loops[k]){v.disconnect();g.disconnect();voices.delete(v);return}v.loop=true;loops[k]=g.gain}v.start()
 }
 function silence(){epoch++;loops={};for(const v of voices)v.stop();voices.clear()}


 let loops={},s=M.create(),art,active=null,shown=false,ready=false,last=0,acc=0,played=false,allowed=false,ratio=Math.min(1.9,devicePixelRatio||1);
 const keys=new Set(),wet=Array.from($('wet').children);
 const awards=[['ぬれずにただいま！','Perfectly dry!','뽀송하게 도착!'],['相合い傘の達人','Umbrella ace','우산의 달인'],['雨の日の名コンビ','Rainy day pals','비 오는 날의 단짝'],['水しぶきの大冒険','Splash explorers','물웅덩이 탐험가']];
 function audioOn(){
   allowed=true;unlock();
   if(!audio||muted)return;
   const ticket=epoch;
   for(const k of ['rain','patter']){
     if(!loops[k])pending[k].then(b=>{if(ticket===epoch&&b&&!loops[k])cue(k,k==='rain'?.325:.31)})
   }
 }
 function fx(){
   art.effects(s);
   if(loops.rain)loops.rain.setTargetAtTime(.048+.294*s.rain,audio.currentTime,.11);
   if(loops.patter)loops.patter.setTargetAtTime(.35*s.open*s.rain,audio.currentTime,.12);
   for(const e of s.events){
     if(e.k==='open')cue('open',.72);
     if(e.k==='step'&&e.t-lastSfx>.18&&s.t-e.t<.23){lastSfx=e.t;cue('step',.34,.96+.08*Math.sin(e.t*13))}
     if(e.k==='land')cue('step',.67,.75);
     if(e.k==='save'&&s.dry)cue('charm',.38,1.32);
     if(e.k==='shake')cue('shake',.49,e.x<0?1:1.1);
     if(e.k==='charm')cue('charm',.76)
   }
   s.events.length=0
 }
 function pauseLabel(){
   $('pause').textContent=film.paused?'▶':'Ⅱ';
   label($('pause'),...(film.paused?['動画を再生','Play video','영상 재생']:['動画を一時停止','Pause video','일시 정지']))
 }

 function controls(){
   $('sound').setAttribute('aria-pressed',!muted);
   if(shown){
      const n=M.metres(s).toFixed(1),title=t(...awards[M.rank(s)]);
      txt('cue','ふたりを守れた距離','Both kept dry','둘을 지킨 거리');
      $('dist').textContent=n;
      $('card').textContent=title;
      const message=t('28mの帰り道、ふたりを雨から '+n+'m 守れた！「'+title+'」','Kept both of us dry for '+n+' m out of 28!','28m 중 '+n+'m 동안 두 사람을 지켰어요!');
      $('share').href='https://x.com/intent/tweet?text='+encodeURIComponent(message+' #KoyoTap')
   }else txt('cue','ふたりを守れた距離','Both kept dry','둘을 지킨 거리')
 }
 function localize(){
   document.documentElement.lang=lang;$('lang').value=lang;
   label($('prefs').firstElementChild,'設定','Settings','설정');label($('sound'),'効果音','Sound','효과음');
   label(work,'傘を左右に動かしてふたりを雨から守る','Move the umbrella to shelter both walkers','우산을 좌우로 움직여 두 사람을 지켜요');
   txt('reset','最初から','Restart','처음부터');txt('post','に共有','Share','공유');
   txt('retry','もう一度','Retry','다시 하기');txt('next','別の道へ','New route','다른 길');
   sizeLabel();
   label($('spot'),'Ultra Waterproof 折りたたみ傘 公式商品ページ','Ultra Waterproof product page','Ultra Waterproof 제품 페이지');
   txt('note','非公式のPR企画見本','Unofficial concept · Japanese video','비공식 기획 예시 · 일본어 영상');
   controls();pauseLabel();if(ready&&!shown)ui()
 }
 function ui(){
   const idle=s.state==='idle',home=s.state==='home';
   const run=s.state==='walk',stuck=run&&!s.dry;
   const n=M.metres(s),dist=n.toFixed(1);
   if($('dist').textContent!==dist)$('dist').textContent=dist;
   const cap=t('ふたりを守れた距離','Both kept dry','둘을 지킨 거리');
   if($('cue').textContent!==cap)$('cue').textContent=cap;
   const left=Math.max(0,Math.ceil(M.total-s.distance));
   const miles=t('あと '+left+' m',left+' m to go',left+' m 남음');
   if($('left').textContent!==miles)$('left').textContent=miles;
   const status=stuck?t('加算ストップ','Score paused','점수 멈춤'):s.rescued>0?t('セーフ！','Saved!','성공!'):t('ふたりとも無事','Both dry','둘 다 안전');
   if($('guard').textContent!==status)$('guard').textContent=status;
   box.classList.toggle('damp',stuck);box.classList.toggle('rescue',run&&s.rescued>0);
   box.classList.toggle('march',run);
   const speaker=s.people.find(d=>d.guard>0),quip=$('quip');
   const who=run&&speaker;
   if(who){
      const i=who.sign;
      const speech=who.guard>1.18?t('半分ちょうだい！','Share it!','나도 씌워 줘!'):i<0?t('つめたっ！','So cold!','차가워!'):t('わっ、顔に！','My face!','앗, 얼굴에!');
      if(quip.textContent!==speech)quip.textContent=speech;
      quip.classList.toggle('right',i>0);
      quip.style.left=M.clamp(50+who.x/art.width()*100,24,76)+'%';
      quip.style.top=(art.tag(who)-1.45)+'%';quip.hidden=false
   }else quip.hidden=true;
   const hint=idle?t('傘を動かして、ふたりを守ろう','Slide to shelter both of us','우산을 움직여 둘을 지켜요'):
     home?t('ただいま！','Home!','도착!'):'';
   if($('hint').textContent!==hint)$('hint').textContent=hint;
   for(let i=0;i<2;i++){
     let d=s.people[i],tag=wet[i];
     tag.style.opacity=d.guard>0&&run?'1':'0';
     tag.style.left=M.clamp(48+(d.x/art.width()+d.sign*.117)*100,2,92)+'%';
     tag.style.top=(art.tag(d)+2.1+.72*Math.sin(s.t*10+i))+'%'
   }
 }
 function restart(course){
   active=null;s=M.create(course);lastSfx=-1;last=performance.now();acc=0;shown=played=false;keys.clear();
   silence();allowed=false;
   box.classList.remove('won','active');$('result').hidden=true;$('play').hidden=false;
   $('prefs').open=false;film.pause();if(film.readyState)film.currentTime=0;controls();ui()
 }
 let slow=0;
 function advance(now){
   if(now<=last)return;
   const d=Math.min(.52,(now-last)/1000);last=now;
   if(ready&&!document.hidden&&!$('prefs').open){
     acc+=d;
     while(acc>=M.step){
       if(keys.size)M.move(s,s.aim+(Number(keys.has('ArrowRight'))-Number(keys.has('ArrowLeft')))*M.step*.75);
       M.tick(s);acc-=M.step
     }
   }
 }
 function render(now){
   if(now-last>60)slow++;else slow=Math.max(0,slow-1);
   if(slow>=7&&ratio>.8){ratio=Math.max(.8,ratio*.78);slow=0;resize()}
   advance(now);
   if(ready&&!document.hidden&&!$('prefs').open){
     fx();art.paint(s);
     if(!shown){
       ui();
       if(s.state==='home'&&s.age>.78){
         shown=true;active=null;box.classList.add('won');$('result').hidden=false;$('play').hidden=true;controls()
       }
     }else if(s.age>1.95&&!played&&!reduce.matches){
       played=true;film.play().catch(pauseLabel)
     }
   }
   requestAnimationFrame(render)
 }
 function sizeLabel(){
   if(box.clientHeight<525)txt('cta','公式で傘を見る ↗','View umbrella ↗','우산 보기 ↗');
   else txt('cta','KONCIWAでこの傘を見る ↗','See the umbrella at KONCIWA ↗','KONCIWA 우산 보기 ↗')
 }
 function resize(){sizeLabel();if(art)art.resize(box.clientWidth,box.clientHeight,ratio)}
 function begin(){
   audioOn();advance(performance.now());
   if(M.start(s))box.classList.add('active')
 }
 function drag(e){
   let r=work.getBoundingClientRect();M.move(s,((e.clientX-r.left)/r.width-.5)*art.width())
 }
 work.onpointerdown=e=>{
   if($('prefs').open){$('prefs').open=false;return}
   if(!ready||active!==null||e.button!==0||s.state==='home')return;
   begin();active=e.pointerId;work.setPointerCapture(active);drag(e)
 };
 work.onpointermove=e=>{if(active===e.pointerId){advance(performance.now());drag(e)}};
 work.onlostpointercapture=work.onpointercancel=work.onpointerup=e=>{if(active===e.pointerId){if(e.type==='pointerup'){advance(performance.now());drag(e)}active=null}};
 work.onkeydown=e=>{
   if(!ready||shown||$('prefs').open||!['ArrowLeft','ArrowRight','Space'].includes(e.code))return;
   e.preventDefault();if(!e.repeat){begin();keys.add(e.code)}
 };
 work.onkeyup=e=>keys.delete(e.code);work.onblur=()=>keys.clear();
 work.addEventListener('contextmenu',e=>e.preventDefault());
 $('lang').onchange=e=>{lang=e.target.value;save('lang',lang);localize()};
 $('reset').onclick=()=>restart(0);$('retry').onclick=()=>restart(s.course);
 $('next').onclick=()=>restart((s.course+1)%6);
 $('sound').onclick=()=>{muted=!muted;save('mute',muted?'yes':'no');if(muted)silence();else{audioOn();cue('charm',.47)}controls()};
 $('pause').onclick=()=>{played=true;if(film.paused)film.play().catch(pauseLabel);else film.pause()};
 film.onended=film.onplay=film.onpause=pauseLabel;film.onerror=()=>{$('pause').hidden=true};
 const stop=()=>{keys.clear();active=null;silence();film.pause();last=performance.now()};
 window.addEventListener('blur',stop);window.addEventListener('pagehide',stop);
 window.addEventListener('focus',()=>{last=performance.now();if(allowed)audioOn()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else last=performance.now()});
 work.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false});
 work.addEventListener('webglcontextrestored',()=>{resize();ready=true});
 localize();
 (async()=>{try{
   art=lane(work);await art.ready;resize();new ResizeObserver(resize).observe(box);
   last=performance.now();ready=true;requestAnimationFrame(render)
 }catch(e){console.error(e);txt('hint','3Dを表示できません。再読み込みしてください','3D unavailable. Reload the page.','화면을 새로 고치세요')}})()
})();
