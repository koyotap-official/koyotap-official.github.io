export const asset=file=>window.sodaAssets?.[file]||'assets/'+file
export const get=k=>{try{return localStorage.getItem('soda-shake:'+k)}catch{return null}}
export function put(k,v){try{localStorage.setItem('soda-shake:'+k,v)}catch{}}
export function audio(ui){
 const bg=new Audio(asset('cozy.mp3')),pool={}
 bg.loop=true;bg.preload='none'
 let active=false,paused=false
 for(const f of ['click-soft','pop-down','eat','coin-soft','punch','swipe','spring','pop']){
  pool[f]=new Audio(asset(f+'.wav'))
 }
 ui.sfx.value=get('se')??62
 ui.music.value=get('bg')??12
 function sync(){
  const se=+ui.sfx.value,bgm=+ui.music.value
  ui.audio.classList.toggle('off',!se&&!bgm)
  bg.volume=bgm*.005
  if(!active||paused||document.hidden||!bgm)bg.pause()
  else if(bg.paused)bg.play().catch(()=>{})
  if(paused||document.hidden||!se)Object.values(pool).forEach(a=>a.pause())
 }
 function play(id,gain=1,rate=1){
  if(paused||document.hidden||!+ui.sfx.value)return
  const a=pool[id]
  a.volume=Math.min(1,ui.sfx.value*.008*gain);a.playbackRate=rate
  a.preservesPitch=false;a.currentTime=0;a.play().catch(()=>{})
 }
 ui.sfx.oninput=ui.music.oninput=()=>{
  put('se',ui.sfx.value);put('bg',ui.music.value);active=true;sync()
 }
 ui.sfx.onchange=()=>play('click-soft')
 ui.audio.onclick=()=>{ui.sounds.hidden=!ui.sounds.hidden;ui.audio.setAttribute('aria-expanded',String(!ui.sounds.hidden));play('click-soft')}
 sync()
 return {play,unlock(){active=true;sync()},pause(v){paused=v;sync()},sync}
}
