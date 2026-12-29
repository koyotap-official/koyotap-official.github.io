// Model space: 360 x 640, measured towards the friend. Round two mirrors x.
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
const mix=(a,b,p)=>a+(b-a)*p
export const ramp=(x,a=0,b=1)=>{const p=clamp((x-a)/(b-a));return p*p*(3-2*p)}
const ease=(k,h)=>1-Math.exp(-k*h)
export const stick=34
export function fresh(duo=false,round=0,first=null){
 const origin=duo?164:104, len=duo?112:122, x=origin,y=442,a=.39
 const s={duo,round,first,phase:'offer',dir:round?-1:1,origin,len,x,y,a,
  dx:0,dy:0,mouthX:duo?310:270,mouthY:duo?370:359,mx:0,my:0,
  bite:null,contact:null,percent:null,grab:0,gx:0,misses:0,missTime:0,age:0,clock:0,p:0,jaw:0,lean:0,events:[]}
 s.mx=s.mouthX;s.my=s.mouthY
 return s
}
export function control(s,x,y){
 if(!['offer','rush'].includes(s.phase))return
 s.dx=clamp(s.dx+x*s.dir,-73,94)
 s.dy=clamp(s.dy+y,-98,57)
 if(s.grab&&s.p>=.55)s.lift=clamp((s.lift||0)-y,0,90)
}
export function tip(s){return [s.x+s.len*Math.cos(s.a),s.y-s.len*Math.sin(s.a)]}
// Intersect the circular bite with the chocolate, sampling across its full width.
// Return the surviving lengths, so the mesh and score use the very same teeth marks.
export function cut(s){
 const u=Math.cos(s.a),v=Math.sin(s.a)
 const dx=s.mx-s.x,dy=s.my-s.y
 const along=dx*u-dy*v,across=dx*v+dy*u
 const radius=s.duo?33:36, length=s.len-stick,section=[],n=32
 let left=0
 for(let i=0;i<=n;i++){
  const y=(i/n-.5)*44
  const delta=radius**2-(across-y)**2
  let end=s.len
  if(delta>=0&&along+Math.sqrt(delta)>stick){
   end=clamp(along-Math.sqrt(delta)+1.2*Math.cos(y*.65),stick,s.len)
  }
  section.push(end)
 }
 // Fragile tapered bits of coating break away rather than leaving
 // unsupported, needle-like edges. Integrate the finished bite.
 for(let i=1;i<=n;i++)section[i]=Math.min(section[i],section[i-1]+2.7)
 for(let i=n-1;i>=0;i--)section[i]=Math.min(section[i],section[i+1]+2.7)
 for(let i=0;i<=n;i++)left+=(section[i]-stick)*(i===0||i===n?.5:1)
 let amount=Math.round(left/n/length*100)
 if(amount<10){amount=0;section.fill(stick)}
 return {amount,section}
}
function lunge(s){
 s.phase='rush';s.clock=s.p=0
 s.startX=s.dx;s.startY=s.dy
 s.peak=s.dx;s.grab=0;s.flick=false;s.lift=0
 s.duration=(s.duo?(s.round?1.1:1.26):1.46)-.09*Math.min(s.misses,2)
 s.events.push('approach')
}
function grab(s){
 s.gripAt=s.p;s.grab=.001;s.gx=s.dx;s.gy=s.dy
 s.duration=Math.max(s.duration,1.26)
 s.events.push('grab')
}
function chew(s){
 const bite=cut(s)
 if(bite.amount>=99){
  s.misses++;s.phase='miss';s.missTime=0;s.events.push('miss')
  return
 }
 s.bite=bite;s.phase='chew';s.age=0
 s.percent=s.round?Math.round((s.first.amount+bite.amount)/2):bite.amount
 s.contact={x:s.x,y:s.y,a:s.a,mx:s.mx,my:s.my,grab:s.grab}
 s.events.push('chomp')
}
function simulate(s,h){
 if(s.phase==='result')return
 if(s.phase==='chew'){
  s.age+=h
  const c=s.contact,t=ramp(s.age,.08,.57)
  s.jaw=1-ramp(s.age,0,.16)
  s.grab=c.grab*(1-ramp(s.age,.03,.3))
  s.x=mix(c.x,s.origin+8,t);s.y=mix(c.y,444,t)
  s.a=mix(c.a,s.bite.amount?.51:.92,t)
  s.mx=mix(c.mx,s.duo?303:256,t);s.my=mix(c.my,s.mouthY+3,t)
  s.lean=1-t
  if(s.age>(s.duo&&!s.round?1.22:.66)){
   if(s.duo&&!s.round){
    const next=fresh(true,1,s.bite)
    Object.assign(s,next);s.events.push('swap')
   }else{s.phase='result';s.events.push('result')}
  }
  return
 }
 if(s.phase==='miss'){
  s.missTime+=h;s.grab=Math.max(0,s.grab-5*h);s.jaw=Math.max(0,s.jaw-6*h)
  if(s.missTime>=.5){
   const misses=s.misses
   Object.assign(s,fresh(s.duo,s.round,s.first));s.misses=misses
   s.dx=9; s.mx-=Math.min(misses,2)*9
  }
  return
 }
 const rush=s.phase==='rush'
 s.clock+=h
 if(rush){
  s.p=clamp(s.p+h/s.duration)
  s.peak=Math.max(s.peak,s.dx)
  if(!s.grab&&s.p<.58&&(s.peak-s.dx>16||s.startY-s.dy>26||s.misses>=2||(s.p>.30&&s.dx>=57)))grab(s)
  if(s.grab)s.grab=Math.max(.001,ramp(s.p,s.gripAt,s.gripAt+.14))
  if(!s.flick&&s.p>=.52&&(s.startY-s.dy>24||s.lift>24)){s.flick=true;s.events.push('flick')}
 }
 const p=s.p
 const surge=ramp(p,.16,.97), slip=ramp(p,.62,.97)
 const dy=rush?s.dy-s.startY:0
 const tug=s.grab
 const twist=tug*ramp(s.lift||0,0,82)
 const reach=clamp(s.dx,-44,64)
 // The owner moves on an arc. The friend's grasp locks translation more
 // strongly than rotation, so a last-moment twist can still rescue a corner.
 const response=mix(reach+surge*15,54+surge*12+clamp((s.dx-s.gx)*.24,-28,9),tug)-twist*47
 const height=442-.52*clamp(reach,0,60)+s.dy*.54
 const turn=clamp(.39-.001*reach-s.dy*.003-dy*.006-.0025*dy*tug+twist*.22,.04,1.17)
 const k=ease(23,h)
 s.x+=k*(s.origin+response-s.x)
 s.y+=k*(mix(height-4*surge,413+s.dy*.14-12*twist,tug)-s.y)
 s.a+=ease(15,h)*(turn-s.a)
 const [x,y]=tip(s)
 const near=s.mouthX-Math.min(s.misses,2)*9
 if(!rush){
  s.mx=near;s.my=s.mouthY
  const d=Math.hypot(s.mx-x,s.my-y)
  s.jaw=.37*ramp(75-d,0,44)
  if(d<33||(x>s.mx-13&&Math.abs(y-s.my)<47))lunge(s)
  return
 }
 s.lean=surge
 s.jaw=.39+.61*ramp(p,0,.36)-.24*slip
 s.mx=mix(near,s.duo?245:198,surge)
 const track=clamp(s.y-Math.sin(s.a)*Math.max(42,(s.mx-s.x)/Math.cos(s.a)),s.mouthY-32,s.mouthY+34)
 s.my+=(mix(s.mouthY,track,ramp(p,0,.48))-s.my)*ease(10,h)*(1-ramp(p,.55,.83))
 if(p>=1)chew(s)
}
export function advance(s,dt){
 while(dt>1e-8){const h=Math.min(dt,1/120);simulate(s,h);dt-=h}
}
