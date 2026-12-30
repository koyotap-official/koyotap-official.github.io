import {words} from './i18n.mjs';

// A web intent prepares a draft, it cannot upload a file. Do not forward
// location.href, free text, session IDs or campaign parameters from the game.
export function xIntent(locale,origin){
 const lang=Object.hasOwn(words,locale)?locale:'en';
 const url=new URL('https://x.com/intent/tweet');
 url.searchParams.set('text',words[lang].xCaption);
 if(origin==='https://koyotap.com'){
  url.searchParams.set('url','https://koyotap.com/browser_play/toto-last-spark/?lang='+lang)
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

// Render a clean copy locally. Never put the message, a game URL or ad content into a share.
export function makeExporter({labels,muted,quiet,click,stage,now,flight,sep}){
 const $=id=>document.getElementById(id);
 const dlg=$('export'),video=dlg.querySelector('video'),card=$('postcard');
 const c=card.getContext('2d',{alpha:false}),w=card.width,h=card.height;
 const plate=new Image();plate.src='night.png';
 const output=document.createElement('canvas');
 const cache=new WeakMap();
 let paint,job;
 function active(j){return j===job&&dlg.open}
 function save(file){
  if(!file)return;
  const a=document.createElement('a'),href=URL.createObjectURL(file);
  a.href=href;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),40000)
 }
 function draw(j,t){
  paint({w,h,show:j.items,time:t,elapsed:t,still:false});
  c.globalCompositeOperation='source-over';c.drawImage(plate,0,0,w,h);
  c.globalCompositeOperation='screen';c.drawImage(output,0,0,w,h);c.globalCompositeOperation='source-over'
 }
 function still(j){draw(j,j.duration-1.59)}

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
   ac=j.audio=new AudioContext();
   await ac.resume();
   if(!active(j))return null;
   const target=ac.createMediaStreamDestination(), sounds={};
   await Promise.all(['rise','shell',...(j.items.length>1?['double']:[]),'crackle'].map(async name=>{
    const buf=await (await fetch(name+'.mp3',{signal:j.cancel.signal})).arrayBuffer();
    sounds[name]=await ac.decodeAudioData(buf)
   }));
   return {track:target.stream.getAudioTracks()[0],start(){
    const base=ac.currentTime;
    for(let i=0;i<j.items.length;i++){
     for(const [t,k,v] of [[0,'rise',.76],[flight+.17,i?'double':'shell',.81],[flight+.39,'crackle',.36]]){
      const node=ac.createBufferSource(),gain=ac.createGain();
      node.buffer=sounds[k];gain.gain.value=v;node.connect(gain);gain.connect(target);node.start(base+i*sep+t)
     }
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
   const film=new File(chunks,'fireworks.'+(type==='video/mp4'?'mp4':'webm'),{type});
   if(film.size<8000)return fail(j);
   stop(j);j.film=film;
   cache.set(j.items,{film,photo:j.photo,poster:j.poster,muted:j.muted});preview(j)
  };
  rec.start();snd?.start();
  const start=now();
  const tick=()=>{
   if(!active(j)||j.error)return;
   try{
    const t=now()-start;
    draw(j,t);
    $('progress').value=Math.min(.99,t/j.duration);
    if(t<j.duration)j.frame=requestAnimationFrame(tick);
    else if(rec.state==='recording'){j.complete=true;rec.stop()}
   }catch{fail(j)}
  };
  j.frame=requestAnimationFrame(tick)
 }
 async function open(items){
  if(dlg.open)return;
  const l=labels();
  const j=job={items,muted:muted(),duration:flight+(items.length-1)*sep+2.78,cancel:new AbortController()};
  quiet();
  $('postX').textContent=l.postX;
  $('xBack').setAttribute('aria-label',l.xBack);
  $('xChoose').textContent=l.xChoose;
  $('xOpen').querySelector('span').textContent=l.xOpen;
  $('xOpen').href=xIntent(document.documentElement.lang,location.origin);
  $('shareVideo').textContent=l.shareVideo;$('movie').textContent=l.ready;
  $('shareImage').textContent=l.shareImage;$('picture').textContent=l.png;
  $('progress').value=0;
  video.hidden=true;card.hidden=false;c.fillStyle='#04091f';c.fillRect(0,0,w,h);
  controls(j);dlg.showModal();
  const cached=cache.get(items);
  if(cached&&cached.muted===j.muted){Object.assign(j,cached);preview(j);return}
  const supported=!!(window.MediaRecorder&&card.captureStream);
  const sound=supported?audio(j):null;
  j.timeout=setTimeout(()=>{if(active(j)&&!j.film)fail(j)},(j.duration+10)*1000);
  try{
   await plate.decode();if(!active(j)||j.error)return;
   paint??=stage(output,true);still(j);
   j.poster=card.toDataURL('image/jpeg',.93);
   const blob=await new Promise(ok=>card.toBlob(ok,'image/png'));
   if(!active(j)||j.error)return;
   if(!blob||!blob.size)throw Error('Image');
   j.photo=new File([blob],'fireworks.png',{type:'image/png'});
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
