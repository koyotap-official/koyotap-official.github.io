import {words} from './i18n.mjs';

// A web intent prepares a draft, it cannot upload a file. Do not forward
// location.href, free text, session IDs or campaign parameters from the game.
export function xIntent(locale,origin,result){
 const lang=Object.hasOwn(words,locale)?locale:'en',l=words[lang];
 const url=new URL('https://x.com/intent/tweet');
 const gold=result?.gold===true,title=gold?l.gold:l.title;
 const outcomes=gold?['win','lose','draw']:['steady','wobble','cat','stall'];
 const outcome=outcomes.includes(result?.outcome)?l[result.outcome]+'\n':'';
 const score=result?.score;
 const round=Number.isFinite(score)&&score>=0&&score<=100?' · '+l.round+' '+score.toFixed(1)+'%':'';
 url.searchParams.set('text',outcome+title+round);
 if(origin==='https://koyotap.com'){
  url.searchParams.set('url','https://koyotap.com/browser_play/toto-stray-top/?lang='+lang)
 }
 return url.href
}
export function xFileKind(j){
 if(j.film?.type==='video/mp4')return 'film';
 if((j.film||j.error)&&j.photo?.type==='image/png')return 'photo';
 return null
}
// Only the explicitly chosen file goes to the operating system, on a fresh tap.
export function canSend(file,system=navigator){
 try{return !!(file&&typeof system.share==='function'&&system.canShare?.({files:[file]}))}
 catch{return false}
}
export async function sendFile(file,system=navigator){
 if(!canSend(file,system))return 'unavailable';
 try{
  await system.share({files:[file]});
  return 'sent'
 }catch(e){return e?.name==='AbortError'?'cancelled':'unavailable'}
}

// Only the result is rendered here. Controls, banners and the surrounding page
// aren't copied. All times, including now(), are in seconds.
export function makeExporter({labels,muted,quiet,click,now,paint,soundEvents=()=>[]}){
 const $=id=>document.getElementById(id);
 const dlg=$('export'),video=dlg.querySelector('video'),card=$('postcard');
 const c=card.getContext('2d',{alpha:false}),w=card.width,h=card.height;
 const cache=new WeakMap();
 let job;
 function active(j){return j===job&&dlg.open}
 function save(file){
  if(!file)return;
  const a=document.createElement('a'),href=URL.createObjectURL(file);
  a.href=href;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),40000)
 }
 function draw(j,t){
  c.save();
  try{paint(c,w,h,j.result,t)}finally{c.restore()}
 }
 // Freeze the defining moment, before the top can leave the camera's view.
 function still(j){draw(j,j.result.still ?? j.result.duration)}

 function xControls(j,l,preparing){
  const kind=xFileKind(j),file=j[kind],movie=kind==='film';
  const native=!!file&&!j.xFailed&&canSend(file);
  $('xShare').hidden=$('xChoose').hidden=!native;
  $('xShare').disabled=!!j.sharing;
  $('xShare').textContent=movie?l.shareVideo:l.shareImage;
  $('xSave').disabled=!file||!!j.sharing;
  $('xSave').hidden=!file;
  $('xSave').textContent=movie?l.ready:l.png;
  $('xHint').textContent=file?(native?l.xOrSave:l.xAttach):'';
  $('xHint').hidden=!file;
  $('xOpen').hidden=preparing||!!j.sharing;
  $('status').textContent=preparing?l.making:!file?l.exportError:movie?'':l.xImage;
  if(j.film){
   video.hidden=!movie;card.hidden=movie;
   if(!movie)still(j)
  }
 }
 function setX(enabled){
  const j=job;
  if(!j||!active(j)||j.sharing)return;
  click();video.pause();j.inX=enabled;
  controls(j);$(enabled?'xBack':'postX').focus({preventScroll:true})
 }
 function controls(j){
  const l=labels(),preparing=!j.film&&!j.error;
  $('formats').hidden=!!j.inX;
  $('xActions').hidden=$('xBack').hidden=!j.inX;
  $('shareLabel').textContent=j.inX?l.postX:l.save;
  $('postX').disabled=$('xBack').disabled=!!j.sharing;
  $('videoActions').hidden=!!j.error;
  $('progress').hidden=!preparing;
  if(j.inX){xControls(j,l,preparing);return}
  video.hidden=!j.film;card.hidden=!!j.film;
  $('shareVideo').hidden=j.film?!canSend(j.film):!navigator.share;
  $('shareImage').hidden=j.photo?!canSend(j.photo):!navigator.share;
  $('shareVideo').disabled=!j.film||!!j.sharing;
  $('shareImage').disabled=!j.photo||!!j.sharing;
  $('movie').disabled=!j.film;
  $('picture').disabled=!j.photo;
  $('movie').classList.toggle('primary',$('shareVideo').hidden);
  $('picture').classList.toggle('primary',!!j.error&&$('shareImage').hidden);
  $('shareImage').classList.toggle('primary',!!j.error);
  $('status').textContent=j.error?(j.photo?l.error:l.exportError):preparing?l.making:$('shareVideo').hidden?l.saveFirst:''
 }
 function preview(j){
  video.poster=j.poster;
  video.src=j.videoURL=URL.createObjectURL(j.film);
  video.muted=j.muted;
  video.hidden=false;card.hidden=true;
  controls(j)
 }
 // Start audio while the tap that opened the dialog still has user activation.
 async function audio(j){
  if(j.muted||!window.AudioContext)return null;
  let ac;
  try{
   const events=soundEvents(j.result);
   if(!events.length)return null;
   ac=j.audio=new AudioContext();
   await ac.resume();
   if(!active(j))return null;
   const target=ac.createMediaStreamDestination(),sounds=new Map();
   const clips=new Set(events.map(([,name])=>name));
   await Promise.all([...clips].map(async name=>{
    if(!/^[a-z0-9_-]+$/i.test(name))throw Error('Invalid clip');
    const response=await fetch(name+'.mp3',{signal:j.cancel.signal});
    if(!response.ok)throw Error('Missing clip');
    sounds.set(name,await ac.decodeAudioData(await response.arrayBuffer()))
   }));
   return {track:target.stream.getAudioTracks()[0],start(){
    const base=ac.currentTime;
    for(const [t,k,v=1,cut] of events){
     const node=ac.createBufferSource(),gain=ac.createGain();
     if(cut){
      gain.gain.setValueAtTime(v,base+t+cut-.24);
      gain.gain.linearRampToValueAtTime(0,base+t+cut)
     }
     node.buffer=sounds.get(k);gain.gain.value=v;node.connect(gain);gain.connect(target);node.start(base+t)
    }
   }}
  }catch{if(ac&&ac.state!=='closed')ac.close().catch(()=>{});return null}
 }
 function stop(j){
  clearTimeout(j.timeout);cancelAnimationFrame(j.frame);j.cancel.abort();
  if(j.rec){
   j.rec.onstop=j.rec.onerror=j.rec.ondataavailable=null;
   if(j.rec.state!=='inactive')j.rec.stop()
  }
  j.stream?.getTracks().forEach(track=>track.stop());
  if(j.audio&&j.audio.state!=='closed')j.audio.close().catch(()=>{});
  j.audio=j.rec=j.stream=null
 }
 function fail(j){
  stop(j);
  if(!active(j))return;
  j.error=true;
  if(j.photo)still(j);
  controls(j)
 }
 function record(j,snd){
  draw(j,0);
  const stream=j.stream=card.captureStream(30);
  if(snd)stream.addTrack(snd.track);
  const types=snd?['video/mp4;codecs=avc1.42001f,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm']:['video/mp4;codecs=avc1.42001f','video/mp4','video/webm;codecs=vp8','video/webm'];
  for(const mimeType of types){
   if(!MediaRecorder.isTypeSupported(mimeType))continue;
   try{
    j.rec=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:5100000,audioBitsPerSecond:128000});
    break
   }catch{}
  }
  const rec=j.rec;
  if(!rec)throw Error('No encoder');
  const chunks=[];
  rec.ondataavailable=e=>{if(e.data.size>0)chunks.push(e.data)};
  rec.onerror=()=>fail(j);
  rec.onstop=()=>{
   if(!active(j)||j.error)return;
   const type=(chunks[0]?.type||rec.mimeType).split(';')[0].toLowerCase();
   if(!j.complete||!['video/mp4','video/webm'].includes(type))return fail(j);
   const film=new File(chunks,j.name+'.'+(type==='video/mp4'?'mp4':'webm'),{type});
   if(film.size<8000)return fail(j);
   stop(j);j.film=film;
   cache.set(j.result,{film,photo:j.photo,poster:j.poster,muted:j.muted,lang:j.lang});preview(j)
  };
  rec.start();snd?.start();
  const start=now();
  const tick=()=>{
   if(!active(j)||j.error)return;
   try{
    const t=now()-start;
    draw(j,Math.min(j.duration,t));
    $('progress').value=Math.min(.99,t/j.duration);
    if(t<j.duration)j.frame=requestAnimationFrame(tick);
    else if(rec.state==='recording'){j.complete=true;rec.stop()}
   }catch{fail(j)}
  };
  j.frame=requestAnimationFrame(tick)
 }
 async function open(result){
  if(dlg.open)return;
  const l=labels(),lang=document.documentElement.lang;
  const j=job={result,lang,name:result.gold?'golden-top-duel':'stray-top',
   muted:muted(),duration:result.duration+.85,cancel:new AbortController()};
  quiet();
  $('close').setAttribute('aria-label',l.close);
  $('postX').textContent=l.postX;
  $('xBack').setAttribute('aria-label',l.xBack);
  $('xChoose').textContent=l.xChoose;
  $('xOpen').querySelector('span').textContent=l.xOpen;
  $('xOpen').href=xIntent(lang,location.origin,result);
  $('shareVideo').textContent=l.shareVideo;$('movie').textContent=l.ready;
  $('shareImage').textContent=l.shareImage;$('picture').textContent=l.png;
  $('progress').value=0;
  video.hidden=true;card.hidden=false;c.fillStyle='#04091f';c.fillRect(0,0,w,h);
  controls(j);dlg.showModal();
  const cached=cache.get(result);
  if(cached&&cached.muted===j.muted&&cached.lang===lang){Object.assign(j,cached);preview(j);return}
  const supported=!!(window.MediaRecorder&&card.captureStream);
  const sound=supported?audio(j):null;
  j.timeout=setTimeout(()=>{if(active(j)&&!j.film)fail(j)},(j.duration+10)*1000);
  try{
   still(j);
   j.poster=card.toDataURL('image/jpeg',.93);
   const blob=await new Promise(ok=>card.toBlob(ok,'image/png'));
   if(!active(j)||j.error)return;
   if(!blob||!blob.size)throw Error('Image');
   j.photo=new File([blob],j.name+'.png',{type:'image/png'});
   if(!supported)return fail(j);
   controls(j);
   const snd=await sound;
   if(active(j)&&!j.error)record(j,snd)
  }catch{fail(j)}
 }
 async function share(kind){
  const j=job;
  if(!j||!active(j)||j.sharing||!j[kind])return;
  video.pause();j.sharing=true;
  // No asynchronous generation or fetching between the tap and navigator.share.
  const request=sendFile(j[kind]);
  controls(j);
  const result=await request;
  if(!active(j))return;
  if(j.inX&&result==='unavailable')j.xFailed=true;
  j.sharing=false;controls(j);
  if(!j.inX&&result==='unavailable')$('status').textContent=kind==='film'?labels().saveFirst:labels().saveFile
 }
 $('postX').onclick=()=>setX(true);
 $('xBack').onclick=()=>setX(false);
 $('xShare').onclick=()=>{if(job?.inX&&!job.sharing){click();share(xFileKind(job))}};
 $('xSave').onclick=()=>{if(job?.inX&&!job.sharing){click();save(job[xFileKind(job)])}};
 $('xOpen').onclick=e=>{
  if(!job?.inX||job.sharing||(!job.film&&!job.error)){e.preventDefault();return}
  video.pause();click()
 };
 dlg.oncancel=e=>{if(job?.inX){e.preventDefault();setX(false)}};
 $('movie').onclick=()=>{click();save(job?.film)};
 $('picture').onclick=()=>{click();save(job?.photo)};
 $('shareVideo').onclick=()=>share('film');
 $('shareImage').onclick=()=>share('photo');
 dlg.onclose=()=>{
  if(dlg.open||!job)return;
  const j=job;job=null;stop(j);
  video.pause();video.removeAttribute('src');video.removeAttribute('poster');video.load();
  if(j.videoURL)URL.revokeObjectURL(j.videoURL)
 };
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden||!dlg.open)return;
  video.pause();
  if(job&&!job.film&&!job.error)dlg.close()
 });
 $('close').onclick=()=>{click();dlg.close()};
 return {open}
}
