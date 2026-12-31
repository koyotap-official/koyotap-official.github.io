export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
export const ease=x=>{x=clamp(x);return x*x*(3-2*x)}
export const travel=155
export function fresh(big=false){
 return {big,phase:'play',ending:null,time:0,elapsed:0,age:0,opened:0,active:false,
  gas:1,foam:.10,wave:0,nextHit:big?1.52:1.72,hitAge:10,hitCount:0,
  blocked:0,ready:false,wasOpen:false,events:[],glow:0,lastHit:'',held:null,warning:false}
}
export function cue(s){
 if(s.ready)return 'finish'
 if(!s.active)return 'offer'
 if(s.warning)return s.opened>.05?'seal':'wait'
 if(s.foam>.84||s.wave>.9||s.opened>.56&&s.gas>.47)return 'seal'
 if(s.opened<.16)return 'loosen'
 return 'vent'
}
export function face(s){
 if(s.ending)return s.ending
 if(s.ready)return 'ready'
 if(s.hitAge<.48)return s.lastHit
 if(s.warning)return s.big&&s.hitCount%2?'againHit':'watch'
 return s.active?'smirk':'tease'
}
function finish(s,result){
 s.ending=result;s.phase='ending';s.age=0;s.held=null;s.warning=false
 s.events.push(result==='win'?'pop':'boom')
}
export function turn(s,value){
 if(s.phase!=='play')return
 const v=clamp(value),delta=v-s.opened
 if(Math.abs(delta)<1e-6)return
 if(!s.active&&v>.02){s.active=true;s.events.push('twist')}
 if(delta>0&&!s.ready)s.wave+=delta*(s.big?1.5:1.23)*s.gas
 if(delta<0)s.wave=Math.max(0,s.wave+delta*2)
 s.opened=v
 if(v>.12&&!s.wasOpen){s.wasOpen=true;s.events.push('hiss')}
 if(v<.045&&s.wasOpen){s.events.push('lock');s.wasOpen=false}
 if(v>=.995)finish(s,s.ready?'win':'burst')
}
export function take(s,x,id=1){
 if(s.phase!=='play'||s.held)return false
 s.held={id,x};s.events.push('touch');return true
}
export function move(s,x,id=1){
 if(s.held?.id!==id)return
 const dx=s.held.x-x
 s.held.x=x
 turn(s,s.opened+dx/travel)
}
export function release(s,id=1){
 if(s.held?.id===id)s.held=null
}
function flick(s){
 s.hitAge=0;s.warning=false;s.hitCount++
 if(s.opened<=.075){
  s.blocked++;s.lastHit='safe';s.events.push('tap')
 }else{
  s.lastHit='ouch';s.events.push('flick')
  s.wave+=(s.big?2.65:2.25)*clamp((s.opened-.055)/.085)
  s.gas=clamp(s.gas+.17)
 }
 s.nextHit=s.big?(s.hitCount%2?.57:1.94):2.09
}
function step(s,dt){
 s.time+=dt;s.hitAge+=dt;s.glow=Math.max(0,s.glow-dt)
 if(s.phase==='result')return
 if(s.phase==='ending'){
  const was=s.age;s.age+=dt
  if(was<.34&&s.age>=.34)s.events.push(s.ending==='win'?'win':'splat')
  if(s.age>1.08){s.phase='result';s.events.push(s.ending==='win'?'cheers':'lose')}
  return
 }
 if(!s.active)return
 s.elapsed+=dt
 if(!s.ready){
  s.nextHit-=dt
  if(!s.warning&&s.nextHit<.73){s.warning=true;s.events.push('wind')}
  if(s.nextHit<=0)flick(s)
 }
 const gap=s.opened,vent=clamp((gap-.05)/.29)
 // Gas escapes through a cracked lid. A flick drives a brief surge up
 // the neck, which can still be arrested by turning back before it spills.
 s.gas=clamp(s.gas-dt*vent*(s.big?.29:.345))
 const equilibrium=.055+s.gas*(.06+gap*(s.big?2.28:2.05))
 const response=gap<.08?7:3.65
 s.foam+=(equilibrium+s.wave-s.foam)*(1-Math.exp(-dt*response))
 s.wave*=Math.exp(-(gap<.08?25:3.8)*dt)
 if(gap<.08)s.foam=Math.min(.94,s.foam)
 if(s.foam>=1){s.foam=1;finish(s,'burst');return}
 if(!s.ready&&s.gas<=.136&&s.foam<.52){
  s.ready=true;s.warning=false;s.nextHit=10;s.events.push('clear');s.glow=.55
 }
}
export function tick(s,dt){
 while(dt>1e-8){const d=Math.min(dt,1/120);step(s,d);dt-=d}
}
