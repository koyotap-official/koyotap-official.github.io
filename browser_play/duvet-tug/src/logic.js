// Bed coordinates are 360 x 640. Each edge has an independent fold at shoulder and foot.
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
export const mix=(x,y,t)=>x+(y-x)*t
export const ease=x=>{x=clamp(x);return x*x*(3-2*x)}
const side=(dir,pin)=>({dir,pin,fold:[0,0],view:[0,0],recoil:0,grab:0,roll:0,hit:0})
// The exposed foot end has slack. A kick makes the shoulder end taut.
// All measurements use the same 360-unit bed as the input and the cloth.
const shoulder={min:21,max:54,hint:'gentle'},feet={min:56,max:100,hint:'firm'}
const lengths=[shoulder,feet]
export function fresh(duo=false){
 return {duo,sides:duo?[side(1,1),side(-1,0)]:[side(-1,0)],phase:'play',held:null,age:0,time:0,turns:0,scares:0,
  prompt:'offer',say:'cold',talk:0,who:-1,events:[],percent:0,heat:0,turn:duo?1:0,ending:null}
}
export const done=b=>b.fold.every(p=>p>=1)
export function next(s){
 const i=s.turn,b=s.sides[i]
 const j=b.fold[1-b.pin]<1?1-b.pin:b.pin
 return [i,j]
}
export function edge(s,i,t,visual=true){
 const b=s.sides[i],p=visual?b.view:b.fold
 const w=ease((t-.1)/.8)
 const x=mix(p[0],p[1],w)
 const base=s.duo?mix(133,187,x):mix(170-29*t,31,x)
 return (s.duo&&i?360-base:base)+b.dir*(b.recoil*Math.sin(t*Math.PI)-4*Math.cos(2*Math.PI*t+1))
}
export function score(s){
 return Math.min(99,Math.round(100*s.sides.reduce((n,b)=>n+b.fold[0]+b.fold[1],0)/(s.sides.length*2)))
}
function announce(s,what,who,howLong=.9){
 s.say=what;s.who=who;s.talk=howLong
}
export function take(s,x,y,id=1){
 if(s.phase!=='play'||s.held)return false
 const [which,target]=next(s),i=s.duo?y>=536?which:+(x>=180):0,b=s.sides[i]
 if(done(b))return false
 const row=y>=536||y<265?target:+(y>=402)
 const band=!s.duo&&row===target?lengths[row]:null
 s.held={id,x,y,i,row,band,base:[...b.fold],pull:0,raw:0,shift:0,wrong:false,elapsed:0,peaked:false,grip:0,strain:0,ratio:0}
 if(band)s.prompt=band.hint
 s.events.push('touch')
 return true
}
function finish(s,reason,i){
 const b=s.sides[i]
 if(reason==='roll')b.fold=[0,0]
 s.percent=reason==='win'?100:score(s)
 s.phase='ending';s.age=0;s.ending=reason;s.loser=i;s.held=null;s.heat=0
 if(reason==='roll'){b.hit=1;s.events.push('spin');announce(s,'mine',i,1.7)}
 else if(reason==='wake'){s.events.push('caught');announce(s,'awake',i,1.7)}
 else{s.events.push('tuck');announce(s,'warm',-1,1.7)}
}
export function move(s,x,y,id=1){
 const h=s.held
 if(!h||id!==h.id)return
 const b=s.sides[h.i],j=h.row,k=1-j
 const dx=(x-h.x)*b.dir,dy=y-h.y
 h.raw=dx;h.shift=clamp(dy,-95,95)
 h.pull=clamp(dx,0,180)
 if(h.pull<3&&!h.peaked)return
 if(!h.peaked){
  s.turns++;h.peaked=true;s.events.push('pull');s.talk=0
 }
 // Diagonal drag gathers the free end and tucks the opposite edge a little as well.
 const diagonal=clamp(dy*(j?-1:1)/68)
 const wrongSide=s.duo&&h.i!==s.turn
 const pin=wrongSide||b.pin===j||h.base[j]===1
 h.wrong=pin
 const safe=pin?(s.duo?35:43):(s.duo?69:j?86:68)
 h.ratio=h.pull/safe
 if(h.ratio<1.19)h.strain=0
 const danger=Math.max(h.ratio,h.grip>0?.68+h.grip*.21:0)
 s.heat=danger
 const distance=s.duo?83:145
 const add=h.pull*(pin?.26:1)*(1+diagonal*.2)
 b.fold[j]=clamp(h.base[j]+add/distance)
 b.fold[k]=clamp(h.base[k]+h.pull*(.22+.31*diagonal)/distance)
 b.grab=clamp(1.8*danger)
 if(h.band){
  if(h.pull>h.band.max){
   if(s.prompt!=='easeOff')s.events.push('rustle')
   s.prompt='easeOff';announce(s,j?'mine':'kick',h.i,.4)
   b.grab=1;s.heat=Math.max(.9,s.heat)
  }else if(h.pull>=h.band.min){
   if(s.prompt!=='letGo')s.events.push('ready')
   s.prompt='letGo'
  }else s.prompt=h.band.hint
 }else if(danger>=1.19){
  if(s.prompt!=='easeOff')s.events.push('rustle')
  s.prompt='easeOff';announce(s,'stir',h.i,.4)
 }else if(danger>=.85){
  if(s.prompt!=='letGo')s.events.push('rustle')
  s.prompt='letGo';announce(s,'stir',h.i,.34)
 }else if(pin&&h.pull>9){
  s.prompt=wrongSide?'switch':j?'hands':'feet'
  announce(s,j?'kick':'mine',h.i,.38)
 }else s.prompt='short'
}
export function release(s,id=1,cancel=false){
 const h=s.held
 if(!h||id!==h.id)return
 const b=s.sides[h.i],j=h.row,k=1-j
 s.held=null;s.heat=0;b.grab=0
 if(cancel||h.pull<7){
  b.fold=[...h.base];s.prompt=s.duo?'switch':lengths[next(s)[1]].hint
  if(cancel&&h.peaked)s.turns--
  return
 }
 if(h.ratio>=1.55||h.strain>=.33){finish(s,'roll',h.i);return}
 const over=h.band&&h.pull>h.band.max
 if(h.wrong||over||h.grip>=1.9){
  b.fold=[...h.base];b.hit=1;s.scares++;s.events.push('tug')
  // The sleeper snatches a little back, but never unfastens a tucked corner.
  if(over){
   const loose=b.fold[k]<1?k:j
   b.fold[loose]=Math.max(0,b.fold[loose]-.12)
   b.recoil=-15
  }
  if(s.scares>=3){finish(s,'wake',h.i);return}
  s.prompt=s.duo?(h.i!==s.turn?'switch':j?'hands':'feet'):lengths[next(s)[1]].hint
  announce(s,over?(j?'mine':'kick'):h.wrong?(j?'kick':'mine'):'grip',h.i,1.2)
 }else if(h.band&&h.pull<h.band.min){
  b.fold=[...h.base];b.recoil=-5;s.prompt='more';s.events.push('slip')
 }else{
  const old=b.fold[j]
  for(let n=0;n<2;n++){
   const p=b.fold[n]
   b.fold[n]=p>=.935?1:clamp(p-.022,h.base[n])
  }
  if(s.sides.every(done)){finish(s,'win',h.i);return}
  b.pin=b.fold[k]===1?k:j
  b.recoil=-7
  s.events.push(old>=.935?'tuck':'pop')
  if(s.duo&&!done(s.sides[1-h.i]))s.turn=1-h.i
  s.prompt=s.duo?'switch':lengths[next(s)[1]].hint
  announce(s,b.pin?'kick':'grip',h.i,.58)
 }
 s.percent=score(s)
}
export function tick(s,dt){
 dt=Math.max(0,dt);s.time+=dt;s.age+=dt
 if(s.phase==='result')return
 const h=s.held
 if(h&&h.pull>13&&h.peaked){
  h.elapsed+=dt
  // Holding still never winds up a throw. A sleepy squeeze can reclaim a loose edge.
  const kick=h.band===shoulder
  h.grip=clamp(kick?(h.elapsed-.52)*2.7:(h.elapsed-.82)*1.9,0,2)
  if(h.ratio>=1.19){
   h.strain+=dt
   if(h.strain>=.33)release(s,h.id)
  }else if(h.grip>0){
   s.heat=Math.max(s.heat,.68+h.grip*.21)
   if(!h.band){
    if(s.prompt!=='letGo')s.events.push('rustle')
    s.prompt='letGo'
   }
   if(kick&&h.grip<1.9&&(!s.talk||s.say!=='kick'))s.events.push('rustle')
   announce(s,kick?'kick':'stir',h.i,.28)
   if(h.grip>=1.9)release(s,h.id)
  }
 }
 if(s.talk>0)s.talk=Math.max(0,s.talk-dt)
 for(const [i,b] of s.sides.entries()){
  b.recoil*=Math.exp(-7*dt);b.hit=Math.max(0,b.hit-dt*1.6)
  if(s.phase==='ending'&&s.ending==='roll'&&s.loser===i){
   b.roll=ease(s.age/.95);b.fold=[0,0]
   if(b.roll>.64&&s.say!=='crush'){s.events.push('thud');announce(s,'crush',-1,1.5)}
  }
  for(let k=0;k<2;k++)b.view[k]=mix(b.view[k],b.fold[k],1-Math.exp(-dt*(s.held?38:17)))
 }
 if(s.phase==='ending'&&s.age>(s.ending==='roll'?1.22:.8)){
  s.phase='result';s.events.push(s.ending==='win'?'win':'lose')
 }
}
