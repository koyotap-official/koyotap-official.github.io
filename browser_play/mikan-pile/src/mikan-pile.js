const {sin,cos,abs,sqrt,hypot,min,max,exp,PI}=Math
const cap=(x,a=0,b=1)=>min(b,max(a,x))
const amount=6
// During the wind-up a mandarin may rest on the nose for a moment. It is
// the cause of the sneeze, not another fruit in the player's tower.
const stacked=b=>b.root&&!b.tickle&&!b.fly&&!b.gone&&!b.eat&&abs(b.vx)<43&&abs(b.vy)<32
// A big breath beside the chin, in the same moving frame as the lips.
const bubbleX=s=>276+4*sin(s.age*2.96)
const bubbleR=s=>19+4*sin(s.age*2.96)
const onBubble=(s,x)=>abs(x-bubbleX(s))<=19
const bubbleTop=(s,x)=>319-bubbleR(s)-s.h+abs(x-bubbleX(s))*.26
const bubbleReady=s=>!s.pop&&!s.blast&&!s.sniff&&s.airIndex<0
function bubbleHint(s){
 if(s.turn||s.held||s.bounced||!bubbleReady(s))return 0
 const t=s.age%8
 const cue=cap((t-4.5)/2.2)
 const halfway=s.left===3?cap((s.last-.45)/2.2):0
 return max(sin(PI*cue)**2,sin(PI*halfway)**2)
}
const rest=(x)=>{
 // Outline in the sleeper's frame, including the forelock, nose and lower lip.
 if(x<54)return 322+(54-x)*.66
 if(x<90)return 318+(90-x)*.11
 if(x<142)return 318+(x-90)*.16
 if(x<151)return 326
 if(x<189)return 325-21*sqrt(max(0,1-((x-170)/19)**2))
 if(x<206)return 326+(x-189)*.63
 if(x<238)return 337+(x-206)*.77
 return 362+(x-238)*.36
}
export function fresh(big=false){
 return {big,phase:'play',ending:null,win:false,age:0,time:0,events:[],started:false,
  r:big?25:21,h:big?22:18,balls:[],held:null,x:238,y:251,vx:0,vy:0,ox:0,oy:0,
  left:amount,score:0,high:0,eaten:0,sneezes:0,sniff:0,blast:0,chew:0,bonk:0,
  beforeBlast:0,lost:0,turn:null,tilt:0,turns:0,restless:0,lastRoll:false,
  last:0,flash:0,endTime:0,miss:0,grabHint:0,airIndex:-1,pop:0,tap:0,tapX:0,tapY:0,
  bounced:0,volleys:0,lastCatch:-1,catchTime:0}
}
// The hand carries the next fruit from the right. Releasing during the reach
// throws it with the velocity of the moving fruit, even on coalesced input.
function hand(s,dt){
 const {x,y,age}=s.held
 const jitter=cap((age-1.4)/1.6)*(s.big?17:13)
 const gain=1-exp(-(s.big?12.6:15.5)*dt)
 const px=s.x,py=s.y
 s.x+=(cap(x+jitter*sin(age*8),s.r+7,353-s.r)-s.x)*gain
 const u=s.x-s.ox
 let floor=bubbleReady(s)&&onBubble(s,u)?bubbleTop(s,u):u<20||u>270?418:rest(u)-s.h
 for(const b of s.balls){
  if(b.gone||b.eat||b.fly||abs(b.x-u)>=s.r*2)continue
  floor=min(floor,b.y-2*s.h*sqrt(max(0,1-((b.x-u)/(2*s.r))**2)))
 }
 const limit=floor+s.oy-6
 s.y=cap(min(limit,py+(y-py)*gain),170,407)
 s.vx+=(cap((s.x-px)/dt*.66,-560,560)-s.vx)*(1-exp(-dt*27))
 s.vy+=(cap((s.y-py)/dt*.5,-225,495)-s.vy)*(1-exp(-dt*27))
}
// Once the fruit is down, use the same finger to pull the sleeper's
// cheek. Excess force tips the other way. All forces are in face space.
function roll(s){
 const load=s.balls.filter(stacked)
 const center=load.reduce((u,b)=>u+b.x,0)/max(1,load.length)
 const dir=center>100?1:center<85?-1:s.turns%2?-1:1
 const strength=.24+s.balls.length*.028+(s.big?.047:0)
 s.turns++
 if(!s.left)s.lastRoll=true
 const grip=s.held?{x:s.held.x,id:s.held.id}:null
 s.turn={t:0,dir,strength,grip,pull:0,ready:false}
 s.restless=0;s.held=null;s.vx=s.vy=0
 s.events.push('spring')
}
const effort=r=>r.dir*r.strength+r.pull*.006
const prepTime=s=>s.big?.69:s.turns===1?1.15:.85
const releaseTime=s=>prepTime(s)+.95
const balanced=r=>r.grip&&abs(effort(r))<.085
function rollStep(s,dt){
 const r=s.turn
 if(!r)return
 const before=r.t
 r.t+=dt
 const prep=prepTime(s),active=releaseTime(s)
 if(!r.grip)r.pull*=exp(-dt*9)
 const fade=cap((active+.35-r.t)/.35)
 const weight=cap((r.t-prep)/.29)
 s.tilt=cap((effort(r)*weight-.048*r.dir*sin(PI*cap(r.t/prep)))*fade,-.5,.5)
 if(!r.ready&&balanced(r)){
  r.ready=true;s.events.push('pop')
 }
 if(before<prep&&r.t>=prep)s.events.push('swipe')
 if(fade<=0){
  s.turn=null;s.tilt=0;s.restless=0
  if(!s.left)s.last=0
  if(s.left){s.x=242;s.y=244}
 }
}
export function take(s,x,y,id){
 if(s.phase!=='play'||s.held)return
 if(s.turn){
  if(!s.turn.grip)s.turn.grip={id,x:x-s.turn.pull}
  return
 }
 if(s.airIndex>=0){
  const b=s.balls[s.airIndex],dx=x-s.ox-b.x,dy=y-s.oy-b.y
  // A second touch hits this very fruit, even if it was the sixth.
  // The time and side of contact determine the return arc.
  if(hypot(dx,dy)<s.r+27){
   s.airIndex=-1;s.tap=.26;s.tapX=b.x;s.tapY=b.y
   b.volley=true;b.vx=-148+cap(b.vx,-40,50)*.25-cap(dx,-29,29)*1.33
   b.vy=-79-cap(dy,-20,20)*1.3;b.spin=-11;b.squash=.11
   s.last=0;s.events.push('swipe')
  }
  return
 }
 if(!s.left||s.balls.length&&s.last<.18)return
 // The loose fruit, the cheek and the airborne volley are separate gestures.
 // A press on the destination must not spawn or drop the next mandarin.
 if(hypot(x-s.x,y-s.y)>s.r+24){
  if(!s.grabHint)s.events.push('pop-down')
  s.grabHint=1.2;return
 }
 s.grabHint=0;s.started=true;s.vx=s.vy=0
 s.held={x:s.x,y:s.y,fromX:x,fromY:y,id,age:0,drag:false}
 s.events.push('click-soft')
}
export function move(s,x,y,id){
 if(s.turn){
  const r=s.turn
  if(r.grip?.id===id)r.pull=cap(x-r.grip.x,-118,118)
  return
 }
 const q=s.held
 if(!q||q.id!==id)return
 if(!q.drag){
  if(hypot(x-q.fromX,y-q.fromY)<18)return
  q.drag=true
 }
 q.x=x;q.y=y
}
export function release(s,id,cancel=false){
 if(s.turn){
  if(s.turn.grip?.id===id)s.turn.grip=null
  return
 }
 if(!s.held||s.held.id!==id)return
 const q=s.held
 s.held=null
 if(cancel||!q.drag){
  s.vx=s.vy=0
  if(!cancel){s.grabHint=1.2;s.events.push('pop-down')}
  return
 }
 const x=s.x-s.ox,y=s.y-s.oy
 if(y<175&&s.balls.some(b=>!b.gone&&!b.fly&&hypot(b.x-x,b.y-y)<s.h*1.8)){
  s.events.push('pop-down');s.flash=.55;return
 }
 s.left--;s.last=0;s.restless=0
 s.balls.push({x,y,vx:s.vx,vy:s.vy,a:0,spin:s.vx*.024,age:0,squash:0,
  fly:x<18||x>304||y>rest(x)+10,eat:0,gone:false,root:false,sprung:false,volley:false})
 s.events.push(abs(s.vx)>180?'swipe':'pop-down')
 // Even the last pair has to survive a turn. The bubble and nose have
 // their own reactions, and neither calls for a second hand.
 if(s.left%2===0&&s.score>0&&x>=24&&x<150)roll(s)
}
function launch(s){
 // Snapshot the actual supported fruit immediately before THIS impulse.
 // The peak earlier in the run may have been a different tower entirely.
 s.beforeBlast=s.score;s.lost=0
 s.blast=1;s.sneezes++;s.airIndex=-1;s.events.push('spring')
 s.turn=null
 for(const b of s.balls){
  b.inStack=stacked(b);b.tickle=false
  if(b.gone||b.fly||b.eat)continue
  if(b.inStack)s.lost++
  b.launched=s.sneezes
  const dist=abs(b.x-170)
  b.vx+=(b.x<166?-1:1)*(195-dist*.88)+sin(b.y)*88
  b.vy=-max(160,490-dist*3);b.spin=b.vx*.041
  b.root=false;b.volley=false
 }
}
function ground(s,b){
 const {x,y}=b,f=rest(x)
 if(!b.sprung&&bubbleReady(s)&&onBubble(s,x)&&y<319){
  const top=bubbleTop(s,x)
  if(y<top||b.vy<=0)return
  // The bubble bursts once. The upward draft lasts until the tap or descent.
  b.sprung=true;b.y=top;b.vy=-292;b.spin=8;b.squash=.13
  b.vx=cap(19+(x-bubbleX(s))*.92+.13*b.vx,8,46)
  s.airIndex=s.balls.indexOf(b);s.bounced++;s.pop=.5;s.events.push('spring')
  return
 }
 if(x>259&&x<311&&y<319)return
 if(x<24||x>259){b.fly=true;return}
 if(y+s.h<f-.04)return
 if(x>201&&x<242){
  b.eat=.001;b.vx=b.vy=0;s.chew=1;s.eaten++;s.events.push('eat')
  if(b.volley){
   s.volleys++;s.lastCatch=s.balls.indexOf(b);s.catchTime=1
   s.events.push('coin-soft')
  }
  return
 }
 b.volley=false
 const nose=x>=150&&x<=190
 if(nose&&s.blast<=0&&!s.sniff){
  b.tickle=true;s.sniff=.37;s.events.push('pop')
 }
 const hard=b.vy>160
 if(hard){s.bonk=.32;b.squash=.12;s.events.push('punch')}
 b.y=f-s.h
 if(b.vy>0)b.vy=hard?-b.vy*(s.big?.29:.21):0
 const edge=x<(s.big?36:43)?-1:x>253?1:x>241?0:x>190?.81:0
 if(edge)b.vx+=edge*(hard?46:2.35)
 else b.vx*=hard?.8:.92+cap(abs(s.tilt)*4)*.056
 if(abs(b.vx)<5&&!edge&&abs(s.tilt)<.085)b.vx=0
 b.root=abs(b.vy)<34&&abs(b.vx)<65
 b.spin=b.vx/s.r
}
// Resolve oblate contacts bottom-up. A fruit with support underneath has more
// resistance to a gentle placement but will still roll under a lateral impact.
function collide(s,a,b,iter){
 if(a.y<b.y){const c=b;b=a;a=c}
 const dx=b.x-a.x,dy=(b.y-a.y)*s.r/s.h,D=s.r*2
 if(abs(dx)>=D||dy< -D-.3)return
 const len=hypot(dx,dy)||.001
 if(len>D+.3)return
 // Flatten slightly on contact. Above the second layer a single support
 // rolls under a leaning fruit. Two off-centre supports form a stable nest.
 const high=a.y<rest(a.x)-s.h*2.35
 const flat=!high&&abs(dx)<s.r*.22&&dy< -s.r&&abs(b.vx-a.vx)<70
 if(!iter&&high&&abs(dx)<s.r*.4&&dy< -s.r&&a.root&&abs(b.vy)<50){
  const lean=abs(dx)>.2?Math.sign(dx):Math.sign(a.x-92)||1
  b.vx+=lean*1.08
 }
 const nx=flat?0:dx/len,ny=flat?-1:dy/len
 const push=max(0,flat?dy+D-.42:D-len)
 const share=a.root?(ny<-.38&&abs(b.vy)<100?0:.32):.5
 a.x-=nx*push*share;a.y-=ny*push*share*s.h/s.r
 b.x+=nx*push*(1-share);b.y+=ny*push*(1-share)*s.h/s.r
 const impact=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny
 if(impact<0){
  const j=-impact*(impact< -169?1.22:1)
  a.vx-=j*nx*share;a.vy-=j*ny*share
  b.vx+=j*nx*(1-share);b.vy+=j*ny*(1-share)
  if(impact< -169){s.events.push('pop');b.squash=.13}
 }
 if(a.root&&ny<-.35&&abs(b.vy)<43){
  b.root=true
  if(!iter){b.vx*=flat?.69:.91;b.spin=b.vx/s.r}
 }
}
function end(s){
 s.phase='ending'
 s.win=s.score===amount
 if(s.blast>0)s.lost=s.balls.filter(b=>b.inStack&&!stacked(b)).length
 const collapse=s.blast>0&&s.lost>0&&s.beforeBlast>s.score
 s.ending=collapse?'sneeze':s.volleys?'volley':s.win?'full':s.score>=3?'tower':s.blast>0?'sneeze':s.eaten?'snack':s.score?'few':'caught'
 s.events.push(s.win?'coin-soft':s.ending==='sneeze'?'swipe':'pop-down')
}
function advance(s,dt){
 s.age+=dt
 if(s.started)s.time+=dt
 if(s.phase==='ending'){
  s.endTime+=dt
  if(s.endTime>=1.04)s.phase='result'
  return
 }
 s.last+=dt
 const t=s.age
 if(!s.turn&&s.left&&s.score>=2&&bubbleReady(s)&&!s.chew&&!s.tap&&!s.catchTime){
  s.restless+=dt
  if(s.restless>4.2)roll(s)
 }
 rollStep(s,dt)
 for(const k of ['chew','bonk','flash','miss','pop','tap','catchTime','grabHint'])s[k]=max(0,s[k]-dt)
 s.blast=max(0,s.blast-dt*1.57)
 if(s.sniff>0){
  s.sniff=max(0,s.sniff-dt)
  if(!s.sniff)launch(s)
 }
 if(!s.turn)s.tilt*=exp(-dt*12)
 const jerk=sin(s.blast*PI)*s.blast
 s.ox=(s.big?14:7)*sin(2.6*t)+jerk*18
 s.oy=sin(t*2.96)*(s.big?7:3.8)+jerk*11+(s.sniff?sin(s.sniff*44)*2:0)
 s.vx*=exp(-dt*16);s.vy*=exp(-dt*16)
 const live=[]
 for(const b of s.balls){
  if(b.gone)continue
  b.age+=dt
  if(b.eat){
   b.eat+=dt*3.7
   b.x+=(223-b.x)*dt*15;b.y+=(368-b.y)*dt*16
   if(b.eat>=1)b.gone=true
   continue
  }
  b.squash=max(0,b.squash-dt)
  b.a+=b.spin*dt;b.root=false
  const airborne=s.balls[s.airIndex]===b
  if(!b.fly&&!airborne){
   const slope=sin(s.tilt)*1090
   const height=cap((rest(b.x)-b.y-s.h)/72)
   b.vx+=(slope*(1+height*.38)+(s.big?86:22)*sin(2.6*t))*dt
  }
  b.vy+=(airborne?563:1090*cos(s.tilt))*dt
  b.x+=b.vx*dt;b.y+=b.vy*dt
  if(airborne&&b.y>305){s.airIndex=-1;b.fly=true}
  if(b.y>515||b.x< -46||b.x>406){
   if(airborne)s.airIndex=-1
   b.gone=true;s.miss=.65;s.events.push('pop-down');continue
  }
  if(!b.fly&&!airborne)ground(s,b)
  if(!b.eat&&!b.fly)live.push(b)
 }
 live.sort((a,b)=>b.y-a.y)
 for(let k=0;k<5;k++){
  for(let i=0;i<live.length;i++){
   const a=live[i]
   if(a.root&&a.y+s.h>rest(a.x))a.y=rest(a.x)-s.h
   for(let j=i+1;j<live.length;j++)collide(s,a,live[j],k)
  }
 }
 s.score=live.filter(stacked).length
 s.high=max(s.high,s.score)
 if(s.held){s.held.age+=dt;hand(s,dt)}
 else if(!s.turn&&s.left&&s.last>.18){
  s.x=242+sin(t*1.7)*8;s.y=244+sin(t*3)*5
  // The hand tests the springiness of the next breath without spending fruit.
  const hint=bubbleHint(s)
  s.x+=(bubbleX(s)+s.ox-s.x)*hint
  s.y+=hint*(19+7*cos(t*11))
 }
 if(!s.left&&!s.sniff&&s.airIndex<0&&(!s.turn||s.blast>0)){
  if(!s.lastRoll&&s.score===amount&&s.blast<=0){roll(s);return}
  const settled=s.last>.63&&s.score===live.length
  if(s.blast>0?s.blast>.48&&s.blast<.68&&s.last>.20:settled||s.last>1.6)end(s)
 }
}
export function tick(s,dt){
 while(dt>1e-8&&s.phase!=='result'){
  const h=min(dt,1/120);advance(s,h);dt-=h
 }
}
export function demo(s,mode){
 const step=n=>{for(let j=0;j<n;j++)tick(s,1/60)}
 const seq=mode==='blast'?(s.big?[220,220,220,66,109,170]:[50,94,138,72,116,170]):
  mode==='secret'?(s.big?[220,220,62,115,87,276]:[50,94,138,72,116,276]):
  mode==='win'?(s.big?[40,92,144,66,118,92]:[50,94,138,72,116,94]):[220,221,222,223,222,170]
 for(const x of seq){
  take(s,s.x,s.y,1)
  for(let j=0;j<39;j++){move(s,x+s.ox,330,1);step(1)}
  release(s,1)
  if(s.turn){
   step(28)
   const dx=-s.turn.dir*Math.round(s.turn.strength/.006)
   take(s,180,386,2)
   for(let j=1;j<=14;j++){move(s,180+dx*j/14,386,2);step(1)}
   for(let j=0;j<180&&s.turn;j++)step(1)
   release(s,2)
  }
  step(20)
 }
 if(mode==='secret'){
  step(10)
  const b=s.balls.at(-1)
  take(s,b.x+s.ox,b.y+s.oy,2);release(s,2)
 }
 step(180);return s
}

export function createScene(k){
 const {scene,group,mat,ball,at,ring,tube,limb,skin,skinB,blush,hair,shine,white,dark,pupil,lip,gold}=k
 const cotton=x=>mat(x,'cloth'),glaze=x=>mat(x,'glaze'),peach=mat('#ffbc8e','skin')
 const mint=cotton('#18868a'),jade=cotton('#075661'),ivory=cotton('#ffedc7'),red=cotton('#cb2935')
 const vermilion=cotton('#f44239'),ink=mat('#352224','hair'),candy=glaze('#fb6266'),sky=glaze('#93dcff')
 function bead(p,x,y,z,r,c){return ball(p,x,y,z,r,r,r,c)}
 function bloom(p,x,y,z,r,c){
  const o=group(p,x,y,z)
  for(let j=0;j<5;j++){
   const a=j*2*PI/5
   ball(o,sin(a)*r*.63,cos(a)*r*.63,0,r*.51,r*.55,r*.35,c,a)
  }
  bead(o,0,0,r*.29,r*.32,gold)
  return o
 }
 // The pillow and the rim of the kotatsu duvet are stationary when he rolls.
 ball(scene,122,485,-45,148,47,96,jade,-.045)
 ball(scene,120,479,-31,145,46,92,mint,-.045)
 tube(scene,ivory,2.5,[[0,484,22],[43,501,57],[103,507,65],[171,508,60],[220,495,46]])
 for(let j=0;j<7;j++)ball(scene,16+j*30,505+sin(j*.52)*8,52,5,3,3,ivory,-.42)
 ball(scene,291,470,-30,104,87,67,jade,.23)
 ball(scene,276,449,-15,81,62,74,mint,.41)
 ball(scene,247,437,-2,67,50,55,skin,.33)
 const quilt=group(scene,320,469,75)
 ball(quilt,23,-13,0,82,136,74,red,-.56)
 ball(quilt,11,20,23,95,136,72,vermilion,-.56)
 tube(quilt,red,14,[[-111,70,63],[-70,12,80],[-39,-39,82],[-3,-89,70],[49,-109,41]])
 tube(quilt,ivory,4,[[-109,75,79],[-63,14,93],[-31,-36,96],[4,-81,84],[49,-100,62]])
 tube(quilt,gold,2,[[-100,80,83],[-57,18,94],[-23,-33,99],[10,-73,87],[49,-95,67]])
 bloom(quilt,5,-12,95,17,ivory)
 bloom(quilt,-37,36,95,12,red)
 bloom(quilt,39,-60,82,13,red)
 // Rotation is about the sleeper's ear, with the same sign and angle as
 // local gravity. Face, peel and nose stay in one frame during a turn.
 const pivot=group(scene,146,399,0),profile=group(pivot,-146,-399,0)
 const head=group(profile)
 // Face tilted towards the camera. The profile of each feature follows rest().
 ball(head,80,414,-9,80,96,83,hair)
 ball(head,147,412,1,118,87,91,skin)
 ball(head,198,418,5,73,63,75,skin)
 ball(head,243,397,1,30,36,49,skin)
 ball(head,68,417,28,66,93,65,hair,-.1)
 for(let j=0;j<6;j++){
  const a=j/5
  ball(head,60+31*a,348+a*23,45+a*22,18,39,j%2?29:27,j%2?shine:hair,-.71+a*.2)
 }
 for(let j=0;j<4;j++){
  ball(head,37+j*19,446+j*6,41+j*9,22,47-j*3,28,j%2?hair:shine,.72)
 }
 ball(head,70,380,91,9,26,4,shine,-.42)
 ball(head,83,383,92,3.8,11,4,shine,-.42)
 ball(head,114,447,77,16,34,14,hair,.62)
 ball(head,131,462,86,25,22,15,skinB,.34)
 ball(head,132,461,92,22,18,13,skin,.31)
 ball(head,130,462,104,11,8,3,mat('#d67552','skin'),.3)
 ball(head,136,462,106,7,5,3,skinB,.2)
 const eyes=[]
 for(const near of [true,false]){
  const eye=group(head,near?139:134,near?380:339,near?87:51)
  if(!near)eye.scale.set(.78,.51,.75)
  const shut=group(eye)
  tube(shut,dark,2.9,[[-2,-16,-3],[3,-9,0],[5,0,2],[1,11,4],[-3,16,4]])
  bead(shut,-3,16,4,2.8,dark)
  bead(shut,-2,-16,-3,2.8,dark)
  const squeeze=group(eye)
  tube(squeeze,dark,3,[[-7,-15,0],[7,0,2],[-6,15,5]])
  const awake=group(eye)
  ball(awake,2,0,1,16,20,8,white)
  ball(awake,-3,-4,9,7,8,3,pupil)
  bead(awake,-5,-7,12,2,white)
  const brow=group(eye,-20,0,0)
  tube(brow,ink,3.2,[[2,-11,-3],[-2,0,1],[1,10,5]])
  eyes.push({shut,squeeze,awake,brow})
 }
 const cheek=group(head,185,410,78)
 ball(cheek,0,0,0,33,37,14,skin,-.3)
 ball(cheek,0,3,12,18,23,2.8,mat('#ff875f','skin'),-.36)
 for(let i=-1;i<=1;i++)ball(cheek,3,i*9+2,15,8.5,2.1,1.7,mat('#dd624b','skin'),-.52)
 const nose=group(head,170,325,59)
 ball(nose,0,1,0,20,21,20,skinB)
 ball(nose,-2,-6,6,16,14,14,mat('#ff996c','skin'))
 ball(nose,-7,-11,17,5,2.5,2,mat('#ffd8a4','skin'),.3)
 ball(nose,12,4,17,3.6,5,2.6,mat('#a74e37','skin'),-.3)
 const mouth=group(head,222,368,67)
 mouth.rotation.z=.41
 ball(mouth,0,0,0,24,33,10,mat('#dc704d','skin'))
 ball(mouth,0,0,4,21,30,10,lip)
 ball(mouth,0,0,10,19,27,8,mat('#4f141c','skin'))
 ball(mouth,9,5,15,9,19,4,candy,-.16)
 ball(mouth,8,-1,19,2,6,1,mat('#ffaca2','skin'))
 ball(mouth,-13,-3,15,4,16,3,ivory,.07)
 const drool=group(head,232,393,85)
 tube(drool,sky,2.7,[[0,0,1],[1,10,1],[-2,22,1]])
 ball(drool,-2,23,1,5.6,8,5,sky);bead(drool,-4,22,6,1.7,white)
 const sleeper=group(head,276,319,88)
 ring(sleeper,0,0,0,18.5,2,sky)
 tube(sleeper,white,1.6,[[-16,-8,3],[-12,-14,3],[-5,-17.8,3]])
 tube(sleeper,glaze('#ffc5ee'),1.7,[[5,17,3],[12,13,3],[16,8,3]])
 ball(sleeper,-8,-8,4,5,2.5,2,white,.65)
 bead(sleeper,-2,-11,3,1.6,white)
 const breathe=group(head,246,341,92)
 ring(breathe,0,0,0,4.7,1.3,sky)
 ring(breathe,9,-6,0,6,1.3,sky)
 bead(breathe,6,-9,2,1.4,white)
 const drops=Array.from({length:9},(_,i)=>{
  const o=group(scene)
  const r=3+i%4
  ring(o,0,0,0,r,1.5,i%3?sky:white)
  bead(o,-r*.5,-r*.65,2,1.6,white)
  return o
 })
 const aim=group(scene)
 for(let i=0;i<4;i++){
  const p=group(aim)
  p.rotation.z=PI*(i+.5)/2
  ball(p,0,-33,0,2.6,7.6,2,sky)
  ball(p,0,-33,2,1.2,6,1,white)
 }
 // The other person's hand approaches from above with thumb and index apart.
 const arm=group(scene),sleeve=limb(arm,mint,29),wrist=limb(arm,peach,19)
 const hand=group(arm)
 ball(hand,20,-38,-4,40,25,19,peach,-.22)
 const cuff=group(hand,59,-54,2)
 cuff.rotation.z=.3
 ball(cuff,0,0,0,17,34,31,jade)
 ball(cuff,6,0,0,16,33,30,mint)
 ball(cuff,8,0,0,8,33,31,ivory)
 for(let j=0;j<3;j++)ball(hand,10+j*10,-23+j*2,-15,10,22-j*3,11,peach,-.49)
 const index=group(hand,-10,-41,5),thumb=group(hand,27,-28,12)
 tube(index,peach,9.5,[[12,0,0],[-4,1,0],[-16,14,2],[-19,33,3]])
 bead(index,-19,33,3,9.5,peach)
 ball(index,-20,31,11,5.2,7,2.7,mat('#ffe0bb','skin'),-.22)
 tube(thumb,peach,11,[[13,-9,0],[8,7,3],[0,22,3]])
 bead(thumb,0,22,3,11,peach)
 ball(thumb,-1,20,12,6,7,2.3,mat('#ffe0bb','skin'),-.49)
 // Dimpled peels, a tiny stem and bent green leaves distinguish the two fruit.
 const fruits=Array.from({length:amount+1},(_,i)=>{
  const o=group(profile),round=group(o),peel=glaze(i%2?'#ff7905':'#ff8909')
  const pulp=ball(round,0,0,0,21.5,18.5,20,peel)
  const capLeaf=mat('#437624','skin'),lime=mat('#8aba36','skin')
  ball(round,0,-17,0,5.4,2.4,5,capLeaf)
  ball(round,-1,-20,0,1.7,4,1.5,capLeaf,.3)
  ball(round,7,-20,0,10,4,4,lime,.35)
  ball(round,6,-19,4,8,.7,.7,capLeaf,.35)
  const leaf=ball(round,-8,-21,0,9,4,4,capLeaf,-.5)
  ball(round,-9,-9,15,4,1.9,2,mat('#fff5a2','skin'),.55)
  for(const [x,y] of [[-11,3],[-8,6],[5,11],[10,8],[13,5],[7,6]]){
   const z=20*sqrt(max(0,1-(x/21.5)**2-(y/18.5)**2))
   ball(round,x,y,z,.85,.9,.65,mat('#da5700','skin'))
  }
  return {o,round,pulp,leaf,peel}
 })
 const spray=Array.from({length:8},(_,i)=>{
  const o=group(scene)
  ball(o,0,0,0,4,11,4,i%2?white:sky)
  return o
 })
 const stars=Array.from({length:9},(_,i)=>{
  const o=group(scene)
  ball(o,0,0,0,2,10,1,i%2?gold:white)
  ball(o,0,0,0,8,2.5,1,i%2?gold:white)
  return o
 })
 return (s,reduce)=>{
  const t=s.age,end=s.phase!=='play',beat=sin(t*2.96)
  const flight=s.balls[s.airIndex],striking=s.tap>0&&!s.held
  const volley=s.ending==='volley',catching=volley||(!end&&s.catchTime>.74)
  const howl=!volley&&s.blast>.08,sniff=!!s.sniff,chew=s.chew>0||s.ending==='snack'
  const caught=end&&s.ending==='caught',a=reduce?0:min(1,s.endTime*2.8)
  const blown=end&&s.ending==='sneeze'&&s.lost>0
  const spread=reduce?1:1-(1-a)**3
  const r=!end&&s.turn
  const load=r?cap((r.t-.1)/.24)*cap((releaseTime(s)+.35-r.t)/.35):0
  const pinchX=r?r.pull*.42:0
  pivot.rotation.z=-s.tilt*(end?1-spread:1)
  at(head,s.ox,s.oy,0)
  quilt.position.y=-469-beat*2-load*9
  const pinch=sniff||howl||s.bonk>.07||catching||!!r
  for(const eye of eyes){
   eye.shut.visible=!pinch&&!caught
   eye.squeeze.visible=pinch
   eye.awake.visible=caught
   eye.brow.rotation.z=pinch?.52:chew?-.33:.1
   eye.brow.position.x=caught?-25:pinch?-16:-21
  }
  const gulp=chew?sin((1-s.chew)*PI*6):0
  mouth.scale.set(caught?.78:howl?1.26:sniff?.35:chew?.22+.12*gulp:.91+beat*.1,howl?1.19:chew?.73:.97,1)
  if(catching)mouth.scale.set(1.42,1.13,1)
  else if(flight||striking)mouth.scale.set(1.16,1.09,1)
  cheek.position.x=185+pinchX*load
  cheek.scale.setScalar(catching?1.24:chew?1.16+.09*gulp:sniff?1.16:1+load*.19)
  cheek.scale.x+=abs(pinchX)*load*.014
  mouth.position.x=222+pinchX*load*.47
  if(r)mouth.scale.x=1-.55*load
  nose.scale.setScalar(sniff?1.12+.085*sin(t*60):howl?1.2:1)
  drool.visible=!pinch&&!caught&&!chew
  drool.scale.y=1+beat*.14
  sleeper.visible=breathe.visible=!r&&!end&&bubbleReady(s)&&!striking
  const target=s.held&&onBubble(s,s.x-s.ox)
  const pulse=reduce?1:1+.13*sin(t*13)
  const size=bubbleR(s)/19
  at(sleeper,bubbleX(s),319,88)
  sleeper.scale.set(size*(target?1.13:1),size,1)
  breathe.scale.setScalar(.85+beat*.17)
  aim.visible=!!flight||!!target&&sleeper.visible
  if(aim.visible){
   at(aim,(flight?flight.x:bubbleX(s))+s.ox,(flight?flight.y:319)+s.oy,151)
   aim.scale.setScalar((flight?s.r/21:.89)*pulse)
  }
  // Blue fragments trace the direction of the second hit in the photograph.
  drops.forEach((o,i)=>{
   o.visible=!!(s.pop||flight||striking||catching)
   if(!o.visible)return
   const u=i/8
   if(catching){
    at(o,235+81*u+sin(i*8)*9+s.ox,322-67*sin(u*2.16)+cos(i*4)*9+s.oy,143)
    o.scale.setScalar(.64+.48*sin(i*3.4)+.16*a)
   }else if(striking){
    const d=1-s.tap/.26
    at(o,s.tapX+s.ox-(10+88*d)*u,s.tapY+s.oy+(30*d+44*d*d)*u+sin(i*8)*9,93)
    o.scale.setScalar(.35+.6*d)
   }else if(s.pop){
    const d=1-s.pop*2,p=u*4.7-2.35,r=20+d*(27+4*(i%4))
    at(o,bubbleX(s)+s.ox+sin(p)*r,319+s.oy-cos(p)*r,126)
    o.scale.setScalar(1-d*.87)
   }else{
    at(o,flight.x+s.ox+sin(i*8)*16,flight.y+s.oy+21+51*u,94)
    o.scale.setScalar(.72-.58*u)
   }
  })
  const open=s.held?0:cap(s.last*9)
  const lift=s.balls.length&&!s.held&&s.last<.18
  arm.visible=!end&&!!(r||flight||striking||s.left>0||lift)
  const flick=striking?sin(PI*s.tap/.26):0
  // Demonstrate the pull away from centre while the player is watching.
  const cue=r&&!r.grip&&!reduce?-r.dir*31*(.5-.5*cos(r.t*11)):0
  const reach=r&&!reduce?cap(r.t/.18):1
  const hx=r?s.x*(1-reach)+reach*(146+(39+s.ox+pinchX)*cos(s.tilt)-(11+s.oy)*sin(s.tilt)+cue):
   flight?flight.x+s.ox+55:striking?s.tapX+s.ox+49-29*flick:s.x
  const hy=r?s.y*(1-reach)+reach*(408+s.oy+sin(s.tilt)*(39+s.ox+pinchX)-20*(1-load)):
   flight?flight.y+s.oy+11:striking?s.tapY+s.oy+11+12*flick:s.y-(lift?open*44:0)
  at(hand,hx,hy,r?167:124)
  hand.rotation.z=flight||striking?-.19-.25*flick:cap(-s.vx*.00052,-.27,.27)+(reduce?0:sin(t*2)*.036)
  hand.scale.setScalar(s.big?1.15:1)
  index.rotation.z=r?.21*load:flight||striking?-.14-flick*.4:lift?-open*.52:0
  thumb.rotation.z=r?-.24*load:flight||striking?.45:lift?open*.51:0
  wrist([hx+34,hy-41,125],[hx+91,hy-65,126])
  sleeve([hx+(s.big?78:68),hy-(s.big?65:57),126],[403,hy-114,105])
  fruits.forEach(({o,round,pulp,peel,leaf},i)=>{
   const b=s.balls[i]
   const inMouth=catching&&i===s.lastCatch
   o.visible=b?inMouth||!b.gone:!r&&!flight&&!striking&&i===s.balls.length&&!!s.left&&(!lift||!!s.held)
   if(!o.visible)return
   const bite=b?.eat||0
   const x=b?b.x+s.ox:hx,y=b?b.y+s.oy:s.y
   at(o,x,y,b?108+i:127)
   o.rotation.z=b?-b.a:-s.vx*.00054
   o.scale.setScalar((s.r/21)*(1-bite))
   if(blown&&b?.launched===s.sneezes&&!bite&&!stacked(b)&&x>0&&x<360&&y<335){
    // A short follow-through into the photo. Keep the stack's left-to-right
    // order and the real number of fruit; the score uses the physics frame.
    const px=cap(x+40*sin(x*PI/360),s.r+6,354-s.r)
    const lift=cap((y-179)*.34,0,38)
    at(o,x+(px-x)*spread,y-lift*spread,107+i)
    o.rotation.z-=b.spin*.08*spread
   }
   if(inMouth){
    at(o,221+s.ox,357+s.oy,105)
    o.rotation.z=.44
    o.scale.setScalar(volley?.86+.06*a:.9*cap((s.catchTime-.74)*7))
   }
   const press=b?.squash||0
   round.scale.set(1+press,1-press,1)
   pulp.material=s.big?gold:peel;leaf.visible=s.big
  })
  spray.forEach((o,i)=>{
   o.visible=howl
   if(!howl)return
   const d=1-s.blast,angle=(i-3.5)*.27,r=(44+((i*17)%33)+d*223)
   at(o,178+s.ox+sin(angle)*r,340+s.oy-cos(angle)*r,155)
   o.rotation.z=-angle
   o.scale.setScalar(.22+.89*s.blast)
  })
  stars.forEach((o,i)=>{
   o.visible=end&&(s.score>=3||s.volleys>0)&&!blown
   if(!o.visible)return
   const p=i*.49-1.9
   at(o,124+sin(p)*127,321-cos(p)*116,158)
   o.scale.setScalar(.58+.39*sin(1.73*i+a*4)+a*.25)
   o.rotation.z=.34*i+a
  })
 }
}
const lines={
 title:['寝顔にみかん','Mandarin Mischief','잠든 얼굴에 귤 쌓기'],
 bonus:['寝返り大みかん','Giant Mandarins','뒤척뒤척 왕귤'],
 guide:['みかんをつかんで、おでこへ！','Drag the orange to his forehead!','귤을 잡고 이마로 옮겨!'],
 grab:['みかんからドラッグしてね','Start on the orange and drag','귤을 잡고 끌어 봐!'],
 eaten:['食べられた！ おでこに積もう','He ate it! Stack on his forehead','먹어 버렸다! 이마에 쌓아 봐'],
 bigGuide:['金のみかんを6個、額へ！','Stack six gold ones on his head!','금귤 6개를 이마에 올려 봐!'],
 stop:['手を止めて、そっと離そう','Hold still and release','손을 멈추고 살며시 놓자'],
 rollLeft:['← ほっぺを左へ引いて！','← Drag his cheek left!','← 볼을 왼쪽으로 당겨!'],
 rollRight:['ほっぺを右へ引いて！ →','Drag his cheek right! →','볼을 오른쪽으로 당겨! →'],
 good:['そのまま押さえて！','Hold it there!','그대로 잡고 있어!'],
 turning:['寝返り…！','Rolling over!','뒤척뒤척…!'],
 saved:['すやぁ…','Zzz…','새근새근…'],
 shake:['手が震えてきた！','My hand’s shaking!','손이 떨려!'],
 ready:['次は寝返りに注意！','Watch for a roll!','이제 뒤척일 거야!'],
 fast:['その速さだと転がるよ！','Too fast! It’ll roll!','너무 빨라! 굴러가겠어!'],
 nose:['鼻がムズムズ…','His nose is ticklish!','코가 간질간질…'],
 mouth:['口が開いてる…','His mouth is open…','입을 벌리고 있네…'],
 bubble:['青い泡に落としてみる？','Try dropping one on the blue bubble','파란 거품에 떨어뜨려 볼까?'],
 tap:['跳ねたみかんをタップして口へ！','Tap the flying fruit into his mouth!','튀어 오른 귤을 눌러 입으로!'],
 return:['入るかな…？','Will it go in?','들어갈까…?'],
 hint:['ぷくぷく…','Bloop…','뽀글뽀글…'],
 up:['あーん…','Aaah…','아앙…'],
 volley:['寝てても取れる…','Caught it in my sleep!','자면서도 받지…'],
 resultvolley:['寝食いボレー！','Sleepy Volley!','잠결에 발리슛!'],
 retry:['落ちても次があるよ！','Try again a little slower!','떨어져도 또 올리면 돼!'],
 stack:['みかんの間を狙おう','Aim between two oranges','귤 사이를 노려 봐!'],
 wait:['このまま…！','Stay there…','그대로…!'],
 over:['高すぎる！ 横にも置こう','Too tall! Try the side','너무 높아! 옆에도 놓자'],
 idle:['すぴー…','Zzz…','쿨쿨…'],
 sleepy:['あと５分…','Five more minutes…','5분만 더…'],
 newyear:['お年玉は…？','My lucky money…','세뱃돈은…?'],
 sneeze:['へっくしょい！','ACHOO!','에취!'],
 sniff:['へっ…へっ…','Ah… ah…','에… 에…'],
 snack:['もぐもぐ…','Mmm…','냠냠…'],
 bonk:['むにゃっ！','Oof!','으앗!'],
 few:['なんか重い…','Feels heavy…','뭔가 무거워…'],
 tower:['重い布団だなぁ…','Heavy blanket…','이불이 무거워…'],
 full:['みかんの夢だ…','I dream of oranges…','귤 꿈이다…'],
 caught:['今、何した？','What did you do?!','지금 뭐 했어?'],
 resultfull:['みかん富士','Mount Mandarin','귤 동산 완성'],
 resulttower:['寝顔タワー','Sleepy Stack','잠꾸러기 탑'],
 resultfew:['ちょこんとのった','A Little Stack','살짝 올라갔다'],
 resultcaught:['バレちゃった！','Busted!','들켰다!'],
 resultsneeze:['くしゃみ発射！','Sneeze Launch!','재채기 발사!'],
 resultsnack:['寝ながらおやつ','Midnap Snack','자면서 먹었어!']
}
export function ui(s,lang='ja'){
 const i=lang==='en'?1:lang==='ko'?2:0
 const msg=k=>lines[k][i]
 const x=s.x-s.ox
 const fast=s.held&&(abs(s.vx)>153||s.vy>215)
 const rising=s.airIndex>=0
 const turn=s.phase==='play'&&s.turn&&!s.sniff&&!s.blast?s.turn:null
 const steady=turn&&balanced(turn)
 const hint=bubbleHint(s)>.07
 const guide=turn?steady?'good':effort(turn)>0?'rollLeft':'rollRight':
  rising?'tap':s.tap&&!s.held?'return':!s.left?'wait':s.flash>0?'over':s.grabHint?'grab':s.held&&!s.held.drag?'guide':s.held?
  fast?'fast':s.held.age>1.9?'shake':bubbleReady(s)&&onBubble(s,x)?'bubble':x>=150&&x<=190?'nose':x>201&&x<242?'mouth':'stop':
  s.chew&&!s.catchTime?'eaten':s.miss?'retry':s.score&&s.left%2?'ready':hint?'bubble':s.score>=2?'stack':s.big?'bigGuide':'guide'
 const say=s.ending||(turn?steady?'saved':'turning':rising||s.tap?'up':s.blast>0?'sneeze':s.sniff?'sniff':s.catchTime?'volley':s.chew?'snack':
  s.bonk?'bonk':guide==='bubble'?'hint':s.score>=3?'few':['idle','sleepy','idle','newyear'][Math.floor(s.age/2.4)%4])
 const n=s.score,e=s.eaten,r=s.left,v=s.volleys
 return {
  title:msg('title'),bonus:msg('bonus'),guide:msg(guide),speech:msg(say),
  speaker:rising||s.tap||(s.held&&s.x>185)||s.ending==='sneeze'?115:238,alert:!!(s.grabHint||s.sniff||s.blast||fast||rising||turn&&!steady),
  go:!!steady,
  outcome:s.ending?msg('result'+s.ending):'',
  score:s.ending==='sneeze'&&s.lost&&s.beforeBlast>n?
   [s.beforeBlast+'個 → '+n+'個',s.beforeBlast+' → '+n+' left',s.beforeBlast+'개 → '+n+'개'][i]:
   v?[n+'個積み　'+e+'個食べた　ボレー'+v+'回',n+' stacked · '+e+' eaten · '+v+' volley'+(v>1?'s':''),n+'개 쌓고 '+e+'개 꿀꺽 · 발리 '+v+'회'][i]:
   [n+'個のった　'+e+'個食べた',n+' stacked · '+e+' eaten',n+'개 쌓고 '+e+'개 꿀꺽'][i],
  tag:['積んだ '+n+'/6　残り'+r+'個',n+'/6 up · '+r+' left',n+'/6 쌓음 · 남은 귤 '+r][i],
  meter:turn?cap(1-turn.t/(releaseTime(s)+.35)):null
 }
}
