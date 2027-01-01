const {abs,sin,cos,hypot,min,max,PI}=Math
const clip=(x,l=0,h=1)=>min(h,max(l,x))
const mix=(a,b,u)=>a+(b-a)*u
const smooth=x=>clip(x)**2*(3-2*clip(x))
const portrait=s=>s.mode==='end'?smooth(s.timer/.48):0
const startX=189,startY=427
export function fresh(big=false){
 return {big,phase:'play',ending:null,age:0,time:0,started:false,events:[],win:false,
   hand:null,x:startX,y:startY,vx:0,vy:0,tilt:0,tx:startX,ty:startY,dx:0,dy:0,
   mode:'ready',timer:0,turn:0,ate:0,pranks:0,faceX:141,faceY:291,backX:277,backY:239,
   rearAte:0,rearTurns:0,lean:0,chew:0,hungry:0,rearBite:null,frontBite:null,
   rage:0,recoil:1,blow:0,hit:'',since:9,marks:[],food:[],drops:[],splash:0,
   lift:0,limit:0,side:1,gust:0,wind:0,puff:0,slip:false,late:false,
   qx:0,qy:0,ux:0,uy:0,leanIn:0,warn:0,badGrab:0}
}
function setMode(s,m){s.mode=m;s.timer=0}
function ready(s){return s.phase==='play'&&s.mode==='ready'}
export function take(s,x,y,id){
 if(!ready(s)||s.hand!==null)return
 // Grab the bowl of the spoon, stem or hand. Keep the offset to the finger.
 const a=x-s.x,b=y-s.y
 if(hypot(a/(s.big?77:51),b/39)>1 && !(a>15&&a<132&&abs(b-13-a*.34)<34)){
   s.badGrab=.85;s.events.push('pop-down');return
 }
 s.started=true;s.badGrab=0;s.hand=id;s.events.push('click-soft')
 s.dx=-a;s.dy=-b
 move(s,x,y,id)
}
export function move(s,x,y,id){
 if(id!==s.hand||id===null||!ready(s))return
 s.tx=clip(x+s.dx,26,323);s.ty=clip(y+s.dy,202,474)
 if(!s.lift&&(s.ty<startY-21||abs(s.tx-startX)>38)){
   s.lift=.0001
   s.limit=[3.9,3.5,3.2][s.turn]-(s.big?.25:0)
   s.side=(s.faceX>141?1:-1)*(s.turn===1?-1:1)
   s.events.push('pop')
 }
}
function spray(s,x,y,count,seed=0,vx=0,vy=0){
 for(let j=0;j<count;j++){
   const a=seed+2.4*j,sp=74+(j*37)%126
   if(s.drops.length>=35)s.drops.shift()
   s.drops.push({x,y,vx:vx+cos(a)*sp,vy:vy-115+sin(a)*sp,life:.35+.09*(j%4),size:2.7+2*sin(a)**2})
 }
}
function stow(s){
 s.tx=startX;s.ty=startY;s.lift=s.gust=s.wind=s.puff=s.blow=s.leanIn=0
 s.qx=s.qy=s.ux=s.uy=s.warn=0;s.slip=s.late=false
}
export function release(s,id,cancel=false){
 if(!ready(s)||id!==s.hand||id===null)return
 if(cancel||!s.lift){
   s.hand=null;stow(s);s.events.push('pop-down')
   if(cancel){s.x=startX;s.y=startY;s.vx=s.vy=0}
   return
 }
 toss(s)
}
function aim(s){
 // The topping has its own momentum relative to the spoon.
 return [s.x+s.qx+.095*clip(s.vx+s.ux,-810,810),
         s.y+s.qy+.094*clip(s.vy+s.uy,-860,860)]
}
function toss(s){
 s.hand=null
 setMode(s,'throw');s.turn++;s.events.push('swipe')
 s.rx=s.x;s.ry=s.y;s.finalTilt=s.tilt;s.atRelease=s.rage
 const count=s.big?3:1,[ax,ay]=aim(s)
 for(let j=0;j<count;j++){
   const side=[0,-1,1][j],duration=.175+.038*j,spread=side*(18+abs(s.tilt)*17)
   const x=s.x+s.qx+side*31,y=s.y+s.qy+abs(side)*6+side*13*s.tilt
   const X=ax+spread+(s.slip?1.65*s.qx:0)
   const Y=ay+side*s.tilt*29+abs(side)*4+(s.late?89:s.slip?1.6*s.qy:0)
   s.food.push({kind:(s.turn-1+j)%3,x,y,ox:x,oy:y,X,Y,duration,spin:0,scale:1,active:true})
 }
 spray(s,s.x,s.y,9,s.turn,s.vx*.28,s.vy*.23)
}
// The same reaching pose locates the visible mouth and its moving collision ellipse.
function rearPose(s){
 const lean=s.lean,chew=s.chew
 const takeBite=s.rearAte?portrait(s):0
 const scale=mix(.665+.10*lean+.052*chew,.81,takeBite)
 const angle=mix(.22-.18*lean+.072*chew*sin(s.time*18),-.103,takeBite)
 return {scale,angle,x:s.backX+44*scale*sin(angle),y:s.backY+44*scale*cos(angle)}
}
// The winning gag may have happened on an earlier serving. Preserve its actual
// ingredient even if the remaining food hit a cheek, or missed completely.
function highlight(s){
 if(s.mode==='end')return s.rearBite||(s.win||!s.pranks?s.frontBite:null)
 if(s.turn===3&&s.mode==='throw'){
   if(s.rearBite?.turn===3)return s.rearBite
   if(s.frontBite?.turn===3&&!s.rearAte)return s.frontBite
 }
 return null
}
function mouthTarget(s,bite){
 if(bite===s.rearBite)return rearPose(s)
 return {x:s.faceX,y:s.faceY+44}
}
function liftSpoon(s,bite,u){
 const rear=bite===s.rearBite,mouth=mouthTarget(s,bite)
 const x=mouth.x+(rear?s.big?-14:-9:15)
 const y=mouth.y+(s.big?43:35)
 s.x=mix(s.rx,x,u);s.y=mix(s.ry,y,u)
 s.tilt=mix(s.finalTilt,rear?.53:.34,u)
}
function impact(s,f){
 const x=f.X-s.faceX,y=f.Y-s.faceY,bx=f.X-s.backX,by=f.Y-s.backY
 const mouth=rearPose(s)
 const mouthHit=hypot((f.X-mouth.x)/(mouth.scale*35),(f.Y-mouth.y)/(mouth.scale*29))<1
 const meal=s.puff<.48&&hypot(x/(s.big?28:25),(y-44)/21)<1
 const zone=mouthHit?'rear':meal?'eat':hypot(x/94,y/93)<1?
   y < -20?'brow':abs(x)<24&&y<27?'nose':x<0?'left':'right':
   hypot(bx/59,by/59)<1?'back':'miss'
 f.active=false;f.zone=zone
 const first=!s.food.some(q=>q!==f&&!q.active)
 if(zone==='rear'){
   if(!s.food.some(q=>q!==f&&q.zone==='rear'))s.rearTurns++
   s.rearBite={kind:f.kind,turn:s.turn}
   s.rearAte++;s.chew=1;s.lean=1
   s.events.push('eat','coin-soft')
 }else if(zone==='eat'){
   s.frontBite={kind:f.kind,turn:s.turn}
   s.ate++;s.events.push('eat')
   if(first)s.rage=max(0,s.rage-1)
 }else if(zone!=='miss'){
   s.pranks++
   if(first||s.food.every(q=>q===f||!q.zone||q.zone==='eat'||q.zone==='rear'||q.zone==='miss')){
     s.rage++;s.recoil=zone==='back'?-1:(x<0?1:-1);s.events.push('punch')
   }
   const back=zone==='back'
   s.marks.push({kind:f.kind,zone,x:back?bx:x,y:back?by:y,spin:s.turn*2.3+f.ox*.035,born:s.time})
   spray(s,f.X,f.Y,7,f.kind)
 }else if(first)s.events.push('pop-down')
 // In triple mode a stray side topping must not erase a bite.
 if(first||zone==='rear'||(s.hit!=='rear'&&zone!=='miss'&&(s.hit==='miss'||s.hit==='eat')))s.hit=zone
 s.since=0
}
function finish(s){
 s.win=s.ate+s.rearAte>=(s.big?6:3)
 const seen=new Set(s.marks.map(m=>m.zone))
 s.ending=s.rearTurns===3&&!s.ate?(s.rearAte===(s.big?9:3)?'solo':'allBack'):s.rearAte&&s.ate?(s.ate+s.rearAte===(s.big?9:3)?'together':'share'):
   s.rearAte?'sneak':s.win?'full':seen.has('back')?'chef':seen.size>=3?'art':seen.has('nose')?'sneeze':
   seen.has('brow')?'crown':s.pranks?'paint':s.ate?'half':'lost'
 s.rx=s.x;s.ry=s.y;s.finalTilt=s.tilt
 s.phase='ending';setMode(s,'end')
 s.events.push(s.win?'coin-soft':'spring')
}
// A child blows on every hot spoonful. The cheeks and head lead the shove.
// Repeated bites invite a second puff; the other child reaches across too.
function breath(s,dt){
 s.badGrab=max(0,s.badGrab-dt)
 if(s.mode!=='ready'||s.hand===null||!s.lift){
   if(s.mode==='throw'&&s.timer>.24){s.puff=max(0,s.puff-dt*9);s.blow=max(0,s.blow-dt*7)}
   return
 }
 const t=s.lift+=dt,second=s.turn===2||s.big||s.rage>0
 const beat=s.big?1.28:1.54
 const turn=second&&t>=beat
 const a=turn?t-beat:t
 s.gust=(turn?-1:1)*s.side
 const start=turn?.29:.42
 const active=a-start
 s.puff=smooth(a/.16)*(1-smooth((active-.28)/.24))
 const prev=s.blow
 s.blow=smooth(active/.18)*(1-smooth((active-.22)/.32))
 if(!prev&&s.blow>0)s.events.push('spring')
 const strength=34+8*s.turn+min(s.rage,2)*4+(s.big?5:0)
 // The wrist is pulled off-centre by the force, even after the puff.
 s.wind=s.gust*strength*(s.blow+smooth(active/.30)*.61)*
   (second&&!turn?1-smooth((a-beat+.33)/.33):1)
 const grab=s.turn>0||s.big
 s.leanIn=grab?smooth((t-.68)/.45)*(1-smooth((t-1.5)/.63)):0
}
function carry(s,dt){
 const holding=s.hand!==null,lifted=holding&&s.lift
 const jiggle=holding?3+s.turn*1.4+(s.big?4:0):1.4
 const k=s.big?103:141,damp=s.big?13:16,t=s.age
 const X=s.tx+s.wind+jiggle*(sin(t*11.9)+.58*cos(t*6.3))
 const Y=s.ty+18*s.blow-26*s.leanIn+jiggle*.75*cos(t*9)
 const ax=(X-s.x)*k-damp*s.vx,ay=(Y-s.y)*k-damp*s.vy
 s.vx+=ax*dt;s.vy+=ay*dt
 s.x=clip(s.x+s.vx*dt,20,333);s.y=clip(s.y+s.vy*dt,190,476)
 // A damped mass slides along the dish. A slow hand can still catch it.
 if(lifted){
   s.ux+=(-.56*ax-94*s.qx-8.2*s.ux+400*s.gust*s.blow)*dt
   s.uy+=(-.51*ay-100*s.qy-8*s.uy)*dt
   s.qx+=s.ux*dt;s.qy+=s.uy*dt
 }
 s.tilt+=(clip(s.vx*.0011-.012*s.qx+.10*sin(t*7)+s.wind*.004,-.86,.86)-s.tilt)*dt*13
 s.splash-=dt
 if(!lifted)return
 s.warn=hypot(s.qx/(s.big?28:25),s.qy/14)
 if((s.warn>.62||hypot(s.vx,s.vy)>315||s.blow>.6)&&s.splash<=0){
   s.splash=.09;spray(s,s.x+s.qx,s.y+s.qy,3,t,s.vx*.23+s.gust*s.blow*80,s.vy*.2)
 }
 if(s.warn>=1||s.lift>=s.limit){
   s.slip=s.warn>=1;s.late=!s.slip
   s.events.push('pop-down');toss(s)
 }
}
function moveHeads(s,dt){
 const t=s.age
 const inFlight=s.mode==='throw'&&s.timer<.28
 const dodge=clip(inFlight?s.atRelease:s.rage,0,3),shock=inFlight?0:max(0,1-s.since/.48),tilt=s.recoil
 const follow=s.hand!==null?clip((410-s.y)/90):0
 const serving=min(2,s.turn-(s.mode==='throw'?1:0))
 const evasion=s.phase==='play'&&s.lift?([21,31,37][serving]+(s.big?4:0))*smooth(s.lift/.75):0
 const reaching=s.hand!==null&&s.tx>207&&s.ty<343
 const asking=s.hand===null&&ready(s)&&s.age%5.5>4
 // Keep the target in the same pose until the last piece reaches the raised spoon.
 const airborne=s.mode==='throw'&&s.timer<.28&&s.rx>207&&s.ry<343
 const eating=s.chew>0
 const final=s.phase==='ending'
 // A stolen bite changes the next serving. The front child follows the ladle.
 const hungry=s.rearAte&&!s.ate&&(final||s.mode==='fill'||s.mode==='ready'||s.since>.33)
 const want=final?(s.rearAte?1:0):s.leanIn>.24||reaching||eating||airborne?1:asking?.69:0
 s.lean+=(want-s.lean)*(1-Math.exp(-12*dt))
 s.hungry+=((hungry?1:0)-s.hungry)*(1-Math.exp(-7.5*dt))
 s.chew=max(0,s.chew-1.22*dt)
 const chase=clip((s.x-142)/118)*follow*s.hungry
 s.faceX=clip(141+18*chase+(5+dodge*2+evasion)*sin(t*2.35)-s.gust*s.puff*8+
   tilt*(shock*18+follow*dodge*6)+min(0,s.x-148)*.036*follow,96,192)
 s.faceY=291-15*chase+sin(t*3.5)*(3+dodge*3+evasion*.38)-shock*12
 const knocked=s.hit==='back'?shock:0
 s.backX=277+(8+evasion*.42)*sin(t*2.78)-12*knocked-5*s.lean-23*s.leanIn
 s.backY=242+cos(t*2.4)*(6+evasion*.28)+16*s.leanIn+14*knocked+3*s.lean+4*s.chew*sin(t*18)
 if(final){
   const u=portrait(s)
   s.faceX=mix(s.faceX,s.rearAte?120:137,u)
   s.faceY=mix(s.faceY,s.rearAte?310:290,u)
   s.backX=mix(s.backX,s.rearAte?265:278,u)
   s.backY=mix(s.backY,s.rearAte?249:239,u)
 }
}
// Read the same moving targets as the impact a fraction of a second ahead.
// A cue must never be generated just because the spoon covers a closed mouth.
function canFeed(s){
 const dt=.175,[x,y]=aim(s)
 const next={...s,mode:'throw',hand:null,rx:s.x,ry:s.y,atRelease:s.rage,
   age:s.age+dt,time:s.time+dt,timer:dt,turn:s.turn+1}
 moveHeads(next,dt)
 const rear=rearPose(next)
 return s.puff<.35&&hypot((x-next.faceX)/22,(y-next.faceY-44)/18)<1||
   hypot((x-rear.x)/(rear.scale*30),(y-rear.y)/(rear.scale*24))<1
}
function step(s,dt){
 s.age+=dt
 if(s.started)s.time+=dt
 breath(s,dt)
 s.timer+=dt;s.since+=dt
 moveHeads(s,dt)
 if(s.phase==='ending'&&s.timer>=1.05){s.phase='result';return}
 if(s.mode==='ready'){
   carry(s,dt)
 }else if(s.mode==='throw'){
   for(const f of s.food){
     if(!f.active)continue
     const u=clip(s.timer/f.duration)
     f.x=mix(f.ox,f.X,u);f.y=mix(f.oy,f.Y,u)-32*sin(PI*u)
     f.spin=u*PI*1.5;f.scale=1+.38*sin(PI*u)
     if(u>=1)impact(s,f)
   }
   const bite=highlight(s)
   if(bite){
     liftSpoon(s,bite,smooth((s.timer-.17)/.38))
   }else{
     const u=clip(s.turn===3?(s.timer-.174)/.4:s.timer/.44)
     s.x=mix(s.rx,156,u);s.y=mix(s.ry,456,u)+44*sin(PI*u)
     s.tilt*=1-7*dt
   }
   if(s.timer>.6){
     stow(s)
     if(s.turn===3)finish(s)
     else{setMode(s,'fill');s.events.push('pop')}
   }
 }else if(s.mode==='end'){
   const bite=highlight(s),u=portrait(s)
   if(bite)liftSpoon(s,bite,u)
   else{
     s.x=mix(s.rx,209,u);s.y=mix(s.ry,425,u)-23*sin(PI*u)
     s.tilt=mix(s.finalTilt,-.2,u)
   }
 }else if(s.mode==='fill'){
   const u=clip(s.timer/.39)
   s.x=mix(156,startX,u)-42*sin(PI*u);s.y=mix(456,startY,u)+9*sin(PI*u)
   if(u>=1){
     setMode(s,'ready');s.vx=s.vy=0;s.tx=startX;s.ty=startY
     s.food.length=0
     if(s.rage)spray(s,s.faceX,s.faceY+45,5,3,90*s.recoil)
   }
 }
 for(let j=s.drops.length-1;j>=0;j--){
   const p=s.drops[j];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=720*dt;p.life-=dt
   if(p.life<=0)s.drops.splice(j,1)
 }
}
export function tick(s,dt){
 while(dt>1e-8&&s.phase!=='result'){const d=min(dt,1/120);step(s,d);dt-=d}
}
export function demo(s,mode){
 // Rehearsed drags for the local photo gallery. Go through the same spring,
 // gusts, spills and mouth collisions as a player, including all side pieces.
 for(let i=0;i<3;i++){
   const rear=mode==='secret'||(mode==='share'&&i===1)
   const [dx,dy]=mode==='lose'?[[-52,18],[14,-39],[0,6]][i]:[0,44]
   take(s,s.x,s.y,9)
   for(let j=1;j<=88;j++){
     const t=smooth(j/(60*.84))
     move(s,mix(startX,rear?s.backX+1:s.faceX+dx,t)-s.wind,
       mix(startY,rear?s.backY+34:s.faceY+dy,t)+26*s.leanIn-18*s.blow,9)
     tick(s,1/60)
   }
   release(s,9);tick(s,.26);tick(s,i===2?1.8:.88)
 }
 return s
}
const strings={
 title:['二人羽織でお雑煮','A Helping Hand','둘이서 떡국 먹기'],
 bonus:['特大おたま三連発','Triple ladle','왕국자 삼연발'],
 ready:['れんげを持って、口へ運ぼう','Drag the spoon to a mouth','숟가락을 잡고 입으로 옮겨 봐'],
 grab:['れんげか手をつかんで！','Grab the spoon or hand!','숟가락이나 손을 잡아!'],
 hot:['あっつい！','Too hot!','앗 뜨거!'],
 again:['もうひと吹き！','One more puff!','한 번 더!'],
 counterRight:['右へ押し返して！ →','Push back to the right! →','오른쪽으로 밀어! →'],
 counterLeft:['← 左へ押し返して！','← Push back to the left!','← 왼쪽으로 밀어!'],
 steady:['縁から落ちる！ ゆっくり','Easy, it’s slipping!','떨어지겠어! 천천히'],
 spilled:['あっ、こぼれた！','Oops, a spill!','앗, 쏟았다!'],
 late:['手が限界…！','Arm’s giving out!','팔이 떨려…!'],
 hold:['手が震える前に離して！','Let go before it drops!','떨어지기 전에 놓아!'],
 release:['今だ、離して！','Let go now!','지금 놓아!'],
 align:['口に合わせて離そう','Line up and let go','입에 맞춰서 놓아 봐'],
 slow:['勢いがあると飛びすぎるよ','A fast flick sends it flying!','너무 빠르면 멀리 날아가!'],
 chefGuide:['おたまを運んで離すと３つ飛ぶ','Drag and release to toss three!','국자를 끌다 놓으면 세 개가 휙!'],
 start:['あーん！','Open wide!','아~!'],
 wait:['お口はこっち！','Over here!','입은 여기야!'],
 eat:['おいし〜！','Yum!','맛있다!'],
 nose:['鼻で食べろと！？','With my nose?!','코로 먹으라고?!'],
 left:['ほっぺだよ！','My cheek!','볼이잖아!'],
 right:['そこもほっぺ！','Still my cheek!','여기도 볼이야!'],
 brow:['おでこでしょ！','My forehead!','이마잖아!'],
 back:['ぼくの顔だ！','That’s MY face!','내 얼굴이잖아!'],
 miss:['どこ投げたの？','Where did it go?','어디로 던졌어?'],
 blow:['ふーーーっ！！','Pffft!!','후우우!!'],
 full:['ごちそうさま！','All gobbled up!','잘 먹었습니다!'],
 chef:['後ろの顔に命中','Right in his face!','뒤에 있는 얼굴에 명중'],
 hungry:['ぼくも、あーん！','My turn!','나도 아~!'],
 rear:['もぐもぐ…！','Nom nom!','냠냠!'],
 more:['もうひとくち！','Another bite!','한 입 더!'],
 hey:['私の分は！？','Where’s mine?!','내 건?!'],
 share:['ひとくち交換','Sharing is caring','사이좋게 나눠 먹기'],
 together:['ふたりで完食！','Both fed!','둘이서 다 먹었다!'],
 sneak:['まさかの横取り','Stolen bites','새치기 한입'],
 solo:['後ろが全部食べた！','He ate it all!','뒤에서 다 먹었어!'],
 allBack:['後ろが３連続！','Three in a row!','뒤에서 세 번 연속!'],
 caught:['食べたでしょ！','Did you just eat it?!','너 혼자 먹었지!'],
 cheers:['ごちそうさま！','That hit the spot!','잘 먹었어!'],
 art:['お雑煮福笑い','Soup portrait','떡국 초상화'],
 sneeze:['鼻からお正月','A nose for soup','콧구멍에 새해가'],
 crown:['おでこに鏡餅','Forehead feast','이마 위의 만찬'],
 paint:['お雑煮パック','Soup facial','떡국 팩'],
 half:['つまみ食い','Just a nibble','한입만'],
 lost:['お雑煮はどこへ','Soup has left the chat','떡국 어디 갔어?']
}
export function ui(s,lang){
 const i=lang==='ko'?2:lang==='en'?1:0,t=k=>strings[k][i]
 const flash=s.since<.89||s.ending,b=s.blow>.12&&!flash
 const lift=!!s.lift&&ready(s),puff=lift&&s.puff>.16
 const match=lift&&canFeed(s)
 const danger=lift&&s.limit-s.lift<.65
 const fast=s.hand!==null&&hypot(s.vx,s.vy)>285
 const offering=ready(s)&&s.lean>.52&&!s.chew
 const protest=s.hungry>.7&&!s.ate&&(s.ending||s.mode==='fill'||s.mode==='ready'&&!offering)
 const said=s.ending&&s.rearAte?(s.ate?'cheers':s.rearTurns===3?'hey':'caught'):
  s.ending&&s.win?'eat':
  flash?s.hit:s.slip?'spilled':s.late||danger?'late':b?'blow':puff?s.lift>1.4?'again':'hot':offering?s.rearAte?'more':'hungry':protest?'hey':
  s.hand!==null&&s.y<300?'wait':'start'
 const rearVoice=['rear','back','more','hungry'].includes(said)
 const counts=[`前 ${s.ate}口　後ろ ${s.rearAte}口`,`Front ${s.ate} · Back ${s.rearAte}`,`앞 ${s.ate}입 · 뒤 ${s.rearAte}입`][i]
 return {title:t('title'),bonus:t('bonus'),guide:t(s.badGrab?'grab':s.slip?'spilled':s.late?'late':match?'release':danger?'hold':
     s.warn>.7?'steady':puff&&b&&s.gust*(s.x-s.faceX)>16?s.gust===1?'counterLeft':'counterRight':fast?'slow':
     lift?'align':s.big?'chefGuide':'ready'),
   go:match,meter:lift?clip(1-s.lift/s.limit):undefined,
   speech:t(said),
   speaker:rearVoice?s.backX:s.faceX,alert:!!(puff||s.badGrab||s.slip||s.late||danger||s.warn>.7)||!!b||!!protest||!!(flash&&!s.win&&s.hit!=='eat'&&s.hit!=='rear'),
   outcome:s.ending?t(s.ending):'',score:s.rearAte?counts:[`ぱくっ ${s.ate}　いたずら ${s.pranks}`,`Bites ${s.ate} · Pranks ${s.pranks}`,`냠 ${s.ate} · 장난 ${s.pranks}`][i],
   tag:[`${min(3,s.turn+(+ready(s)))}口目 / 3`,`Spoon ${min(3,s.turn+(+ready(s)))}/3`,`${min(3,s.turn+(+ready(s)))}/3 숟갈`][i]}
}

export function createScene(k){
 const {T,scene,group,at,mat,mesh,ball,tube,ring,body,limb,fist,skin,skinB,hair,shine,pupil,white,chin,dark,blush,gold}=k
 const red=mat('#d42028','cloth'),burgundy=mat('#86142b','cloth'),navy=mat('#113b58','cloth')
 const pink=mat('#fb315a','silk'),cream=mat('#fff4cc','silk'),coral=mat('#fd493e','glaze')
 const glaze=mat('#fff8e8','glaze'),lacquer=mat('#a3160f','glaze'),ink=mat('#251620','glaze')
 const broth=mat('#ef7911','broth'),sauce=mat('#feaa20','glaze'),leaf=mat('#409531','glaze')
 const ume=(parent,x,y,z,r,m)=>{
   const g=group(parent,x,y,z)
   for(let j=0;j<5;j++){
     const a=j*PI*.4
     ball(g,r*.54*sin(a),-r*.54*cos(a),0,r*.45,r*.5,r*.32,m,-a)
   }
   ball(g,0,0,r*.22,r*.26,r*.26,r*.24,gold)
   return g
 }
 // The two children share a padded coat. The sleeves belong to the child in back.
 const coat=group(scene,160,378,0)
 ball(coat,24,53,-22,140,131,74,burgundy)
 ball(coat,-4,81,13,120,123,69,red)
 ball(coat,86,11,-42,90,95,59,red)
 ball(coat,-8,-6,3,55,35,48,navy)
 for(const d of [-1,1]){
   const z=d===1?8:0
   tube(coat,burgundy,19,[[d*60,-19,30],[d*32,8,67],[-d*5,51,83+z],[-d*26,82,81]])
   tube(coat,cream,7,[[d*57,-21,59],[d*27,11,89],[-d*8,51,105+z],[-d*26,82,106]])
   tube(coat,gold,3,[[d*71,-17,58],[d*43,14,88],[d*7,55,104+z],[-d*19,93,104]])
 }
 ume(coat,56,20,99,13,cream)
 ume(coat,46,93,82,12,gold)
 ume(coat,-49,16,73,12,pink)
 const upper=limb(scene,burgundy,35),lower=limb(scene,red,30),cuff=limb(scene,cream,26),wrist=limb(scene,skinB,15)
 const hand=fist(scene,skinB,-1).o
 hand.scale.setScalar(1.24)
 const lArm=limb(scene,red,32)
 lArm([62,401,0],[40,452,85])
 function face(back){
   const g=group(scene),derm=back?skinB:skin,eyeParts=[],brow=[],blinks=[],flush=[],tears=[]
   g.scale.setScalar(back?.665:1)
   const hairM=back?mat('#3a2020','hair'):hair
   ball(g,0,-13,-18,101,98,71,hairM)
   if(!back){
     for(const d of [-1,1]){
       ball(g,d*76,20,-19,31,67,42,hair,d*.17)
       ball(g,d*84,-52,-27,32,31,32,hair)
       ball(g,d*90,-61,-10,20,14,20,shine,d*.39)
     }
   }
   for(const d of [-1,1]){
     ball(g,d*89,14,3,18,22,16,derm)
     ball(g,d*94,15,17,8.5,12,5,blush)
   }
   ball(g,0,2,0,92,89,76,derm)
   ball(g,0,-48,0,93,61,64,hairM)
   for(const d of [-1,1]){
     ball(g,d*78,-26,26,14,43,21,hairM,d*.28)
     for(let j=0;j<3;j++){
       const a=(j+.6)/3
       ball(g,d*(8+a*60),-78+31*a*a,48-15*a,24-a*6,42-a*4,21,
         j%2?shine:hairM,-d*(back?.31:.23+a*.68)+(back?.47:0))
     }
   }
   ball(g,-6,-75,50,20,39,19,hairM,back?-.55:.49)
   if(back){
     const band=[[-94,-34,15],[-64,-47,56],[0,-54,76],[65,-46,56],[94,-33,15]]
     tube(g,cream,13,band)
     ball(g,1,-54,89,10,11,3,red)
     ball(g,87,-52,3,35,10,8,cream,.72)
   }else{
     ball(g,65,-56,57,27,10,10,gold,-.22)
     ume(g,70,-53,65,21,coral);ume(g,87,-31,48,12,cream)
     for(let j=0;j<3;j++)ball(g,83,-21+j*8,53,4,5,4,gold)
   }
   const angry=group(g),laugh=group(g)
   for(const d of [-1,1]){
     const eye=group(g,d*36,-3,71);eyeParts.push(eye)
     ball(eye,0,0,-3,15,19,6,glaze)
     const dot=group(eye,0,0,3)
     ball(dot,0,0,0,10,14,5,pupil)
     ball(dot,-3,-5,5,3.8,4,1.4,white)
     ball(dot,3,5,5,1.6,1.7,.7,gold)
     blinks.push(dot)
     const b=group(g,d*36,-28,69)
     tube(b,hairM,3,[[-13,2,-2],[-6,-2,1],[4,-2,1],[13,1,-2]])
     brow.push(b)
     tube(angry,dark,3.3,[[d*48,-13,70],[d*24,-4,76],[d*50,2,70]])
     tube(laugh,dark,3.5,[[d*49,1,67],[d*37,-10,73],[d*23,1,76]])
     flush.push(ball(g,d*56,22,58,17,9,6,blush,-d*.15))
     for(let i=-1;i<=1;i++)ball(g,d*56+i*6,22,64-d*i*2,1.7,4,1.7,coral,-.25)
     tears.push(ball(g,d*64,-14,58,5,10,5,mat('#72daff','glaze'),d*.28))
   }
   ball(g,0,9,76,9,7,7,back?blush:skinB)
   ball(g,-2,6,82,3,1.4,1,cream)
   const mouth=group(g,0,44,70)
   ball(mouth,0,0,-2,31,27,7,chin)
   ball(mouth,0,0,1,30,26,6,'#4d111c')
   ball(mouth,0,11,6,23,12,3,'#ed4553')
   ball(mouth,0,-17,5,19,6,3,glaze)
   const puff=group(g)
   for(const d of [-1,1])ball(puff,20*d,39,62,25,20,17,derm)
   ball(puff,0,42,80,13,11,9,coral)
   ball(puff,0,42,88,6,7,3,dark)
   const stuffed=group(g)
   for(const d of [-1,1]){
     ball(stuffed,56*d,34,59,34,29,20,derm)
     ball(stuffed,63*d,32,78,14,8,2,blush,-d*.2)
     for(const j of [-1,0,1])ball(stuffed,d*63+j*6,32,80,1.4,4,1.1,coral,-.28)
   }
   return {g,pose(s,reduce){
     const win=s.ending&&s.win,final=s.phase!=='play'
     const hitBack=s.hit==='back',chewing=back&&s.chew>0
     const feast=back&&final&&s.rearAte>0
     const sulk=!back&&s.hungry>.6&&!s.ate
     const surprised=sulk&&final
     const bite=highlight(s)
     const posing=bite&&back===(bite===s.rearBite)
     const pose=rearPose(s)
     const opening=back&&s.lean>.33&&!chewing&&!final
     const mad=back?!feast&&hitBack&&(final||s.since<.93):
       (sulk&&final)||!win&&(s.since<.68&&s.hit!=='eat'&&s.hit!=='rear'&&!hitBack||final&&s.pranks>0&&!s.rearAte)
     const blowing=!back&&!final&&s.puff>.46
     const joy=!mad&&!blowing&&(back?feast||chewing||!opening&&(s.pranks>0||win):(s.since<.61&&s.hit==='eat'||win&&!sulk))
     const pulse=sin(s.time*23)
     at(g,back?s.backX:s.faceX,back?s.backY:s.faceY,back?-108:44)
     g.rotation.z=back?pose.angle:
       mix((.033*sin(s.age*2.1)+s.recoil*(mad?.135:.01)-(sulk?.09:0))*(reduce?.4:1),
           surprised?.16:posing?0:s.recoil*.068,portrait(s))
     if(back)g.scale.setScalar(pose.scale)
     stuffed.visible=!!(chewing||feast)
     if(stuffed.visible)stuffed.scale.setScalar(1+.028*pulse+.024*min(3,s.rearAte))
     const blink=sin(s.age*2.4+(back?2:0))>.993
     angry.visible=!!mad&&!surprised;laugh.visible=!!joy||(!mad&&blink)
     for(let i=0;i<2;i++){
       eyeParts[i].visible=surprised||!(mad||joy||blink)
       eyeParts[i].scale.setScalar(surprised?1.17:1)
       blinks[i].scale.setScalar(surprised?.78:1)
       at(blinks[i],surprised?6:sulk?5:clip((s.x-(back?s.backX:s.faceX))*.056,-5,5),surprised?-1:clip((s.y-(back?s.backY:s.faceY))*.05,-4,5),3)
       brow[i].rotation.z=(i?1:-1)*(sulk?.48:mad?.45:blowing?.25:joy?-.19:-.067)
       flush[i].scale.y=mad?14:9
       tears[i].visible=!!mad
       tears[i].position.y=10+sin(s.age*17+i)*4
     }
     mouth.visible=!blowing;puff.visible=blowing
     if(blowing){
       puff.scale.set(1+.20*s.puff-.2*s.blow,1+.16*s.blow,1)
       at(puff,7*s.gust,-5*s.blow,0)
     }
     const reach=back?s.lean:0
     mouth.scale.set(mad?.78:joy?.84:back?.72+.44*reach:sulk?1.09:1,
       mad?.38:joy?final?.71:.21+.14*pulse:back?.49+.68*reach:1+sin(s.age*5)*.061,1)
     if(surprised)mouth.scale.set(1.18,1.29,1)
     else if(posing)mouth.scale.set(back?1.27:1.08,back?1.23:1.09,1)
   }}
 }
 const front=face(false),rear=face(true)
 const hat=group(front.g,-66,-78,74)
 hat.rotation.z=.31
 hat.scale.setScalar(.86)
 ball(hat,0,0,0,46,17,32,glaze)
 ball(hat,0,-19,0,33,17,27,glaze)
 ball(hat,0,-39,0,15,13,14,coral)
 ball(hat,8,-53,3,11,4,6,leaf,.52)
 ball(hat,0,7,30,37,5,7,coral)
 ume(hat,0,8,37,12,gold)
 // Grilled mochi, a plum-cut carrot and a spiral fish cake.
 const cut=new T.Shape()
 cut.moveTo(-13,-10);cut.lineTo(13,-10);cut.quadraticCurveTo(16,-10,16,-7);cut.lineTo(16,7)
 cut.quadraticCurveTo(16,10,13,10);cut.lineTo(-13,10);cut.quadraticCurveTo(-16,10,-16,7)
 cut.lineTo(-16,-7);cut.quadraticCurveTo(-16,-10,-13,-10)
 const rice=new T.ExtrudeGeometry(cut,{depth:5,bevelThickness:4,bevelSize:4,bevelSegments:3,curveSegments:3})
 const spiral=Array.from({length:30},(_,i)=>{
   const a=i*.38,r=1+i*.425
   return [cos(a)*r,sin(a)*r,6]
 })
 function ingredient(parent,kind){
   const g=group(parent)
   if(kind===0){
     mesh(g,rice,glaze,0,0,-2)
     for(let j=0;j<3;j++)ball(g,-8+7*j,-2+j,7,1.85,7,1.7,broth,-.53)
     ball(g,9,-9,9,4,3,2,sauce)
   }else if(kind===1){
     ume(g,0,0,0,21,mat('#fb510c','broth'))
     for(let j=0;j<5;j++)ball(g,10*sin(j*1.257),-10*cos(j*1.257),6,2,4,1.3,sauce,-1.257*j)
   }else{
     ball(g,0,0,0,17,17,6,glaze)
     for(let j=0;j<11;j++)ball(g,14*sin(j*.571),14*cos(j*.571),0,4,4,4,glaze)
     tube(g,pink,2,spiral)
   }
   return g
 }
 const bowl=group(scene,83,444,175)
 bowl.rotation.x=.40
 body(bowl,ink,[[0,63],[28,63],[28,54],[44,46],[57,32],[65,11],[66,0],[64,-2],[61,1],[56,20],[30,43],[0,44]],0,0,0)
 ring(bowl,0,-1,0,64,3.5,lacquer,true)
 ring(bowl,0,7,0,65,1.4,gold,true)
 const soup=ball(bowl,0,5,0,61,4,61,broth)
 const inside=body(bowl,lacquer,[[64,-1],[59,9],[51,24],[30,39],[0,40]],0,0,0)
 const portions=[],greens=[]
 for(let j=0;j<3;j++){
   const o=ingredient(bowl,j)
   portions.push(o)
   at(o,[-22,22,3][j],-4,[1,4,-33][j])
   o.rotation.set(-.92,0,j-.6);o.scale.setScalar(.81)
 }
 for(let j=0;j<7;j++){
   const a=2.39*j
   greens.push(ball(bowl,42*sin(a),-2,40*cos(a),5,3,12,leaf,a))
 }
 ume(bowl,0,29,58,12,gold)
 const lh=fist(scene,skinB,1).o
 at(lh,30,473,232);lh.scale.setScalar(1.15)
 const spoon=group(scene),dish=group(spoon,0,9,0)
 dish.rotation.x=.55
 const cup=body(dish,glaze,[[0,25],[18,23],[31,16],[41,4],[42,0],[40,-2],[37,0],[30,11],[20,17],[0,17]],0,0,0)
 const rim=ring(dish,0,0,0,40,2.6,glaze,true)
 ball(dish,0,2,0,38,4,38,broth)
 for(let j=0;j<5;j++){
   const a=j*2.4
   ring(dish,29*cos(a),-3,28*sin(a),4,2,leaf,true)
 }
 const stem=limb(scene,glaze,10)
 const decor=limb(scene,gold,4)
 const markPools=[0,1,2].map(kind=>Array.from({length:3},()=>{
   const g=group(scene)
   ingredient(g,kind)
   ball(g,1,3,-5,20,17,3,broth)
   for(let i=0;i<4;i++)ball(g,19*sin(2.4*i),16*cos(2.4*i),-4,3+i*.7,5+i,2,sauce)
   ball(g,-7,19,-6,3,12,3,broth)
   ball(g,-7,30,-6,4,5,3,sauce)
   return g
 }))
 const load=[0,1,2].map(kind=>ingredient(scene,kind))
 const droplets=Array.from({length:35},(_,i)=>ball(scene,0,0,0,4,4,4,i%4?sauce:broth))
 // Each stolen serving earns one small heart beside the rear child's head.
 const hearts=Array.from({length:3},()=>{
   const heart=group(scene)
   for(const d of [-1,1])ball(heart,d*4,0,0,5.7,9.5,5,pink,d*-.6)
   ball(heart,-5,-5,5,2,2,1,white)
   return heart
 })
 // Three short arcs travel outwards from the pursed lips.
 const wisps=Array.from({length:3},(_,i)=>{
   const g=group(scene)
   tube(g,white,2.1,[[0,0,0],[14,-2,0],[34,4,0],[48,3,0],[52,-3,0],[48,-6,0]])
   ball(g,-7,0,0,3,2,2,cream)
   return g
 })
 const stars=Array.from({length:9},(_,i)=>{
   const g=group(scene)
   ball(g,0,0,0,3,13,3,gold);ball(g,0,0,0,10,3,3,cream)
   return g
 })
 return (s,reduce)=>{
   front.pose(s,reduce);rear.pose(s,reduce);hat.visible=s.big
   const t=s.age
   for(let j=0;j<3;j++){
     const g=wisps[j]
     g.visible=s.blow>.04&&s.phase==='play'
     if(g.visible){
       const p=(s.lift*2.3+j*.36)%1
       at(g,s.faceX+s.gust*(18+42*p),s.faceY+40+(j-1)*(9+18*p)+10*p,232)
       g.scale.set(s.gust*s.blow*(.58+.39*p),s.blow,1)
       g.rotation.z=s.gust*(-.16-.21*(j-1))
     }
   }
   const spent=s.turn-(s.mode==='throw'&&s.timer<.17?1:0)
   for(let i=0;i<3;i++)portions[i].visible=i>=spent
   for(let i=0;i<7;i++)greens[i].visible=spent<3&&i<7-spent*2
   const snap=portrait(s)
   soup.visible=spent<3
   inside.visible=spent===3
   bowl.rotation.x=.4+.20*snap
   bowl.position.y=-444+19*snap
   lh.position.y=-473+19*snap
   const spoonX=s.x,spoonY=s.y
   const gripX=clip(spoonX+(s.big?110:92),42,327)
   const gripY=clip(spoonY+45+22*s.tilt+max(0,spoonX-231)*.59,170,488)
   const a=[gripX,gripY,269],b=[gripX+7,gripY+15,238],c=[gripX+12,gripY+21,219]
   const elbow=[clip(271+(gripX-255)*.25,201,311),clip(401+(gripY-380)*.6,320,474),115]
   upper([245,387,11],elbow);lower(elbow,c);cuff(c,b);wrist(b,a)
   at(hand,...a);hand.rotation.z=-.42-.5*s.tilt
   at(spoon,spoonX,spoonY,267);spoon.rotation.z=-s.tilt*.42
   dish.scale.set(s.big?1.75:1,s.big?1.28:1,s.big?1.32:1)
   cup.material=s.big?gold:glaze;rim.material=s.big?lacquer:glaze
   stem([spoonX,spoonY+13,252],[gripX,gripY,263])
   decor([spoonX+min(31,(gripX-spoonX)*.4),mix(spoonY+13,gripY,.4),264],[gripX,gripY,274])
   for(const g of load)g.visible=false
   for(let j=0;j<(s.big?3:1);j++){
     const flying=s.mode==='throw',side=[0,-1,1][j]
     const f=s.food[j],kind=flying?f.kind:(s.turn+j)%3
     const g=load[kind]
     g.visible=s.mode==='ready'||s.mode==='fill'&&s.timer>.15||flying&&f.active
     if(!g.visible)continue
     at(g,flying?f.x:spoonX+s.qx+side*31,flying?f.y:spoonY+s.qy+side*13*s.tilt+abs(side)*6,301)
     g.rotation.z=flying?f.spin:-.17-.8*s.tilt+side*.49
     g.scale.setScalar(flying?f.scale:s.mode==='fill'?clip((s.timer-.15)*6):1)
   }
   const bite=highlight(s)
   if(bite){
     const g=load[bite.kind],rearMeal=bite===s.rearBite
     const mouth=mouthTarget(s,bite)
     const pop=s.mode==='throw'?smooth((s.timer-.17)/.17):1
     const reveal=bite.turn===3?1:snap
     const bob=reduce?0:5*sin(PI*pop)
     g.visible=reveal>0
     at(g,mouth.x+(rearMeal?-4:4),mouth.y+7-bob,316)
     g.rotation.z=rearMeal?-.36:.24
     g.scale.setScalar((1.06+.12*pop)*reveal)
   }
   for(const row of markPools)for(const g of row)g.visible=false
   const used=[0,0,0]
   for(const m of s.marks){
     const g=markPools[m.kind][used[m.kind]++]
     const back=m.zone==='back',head=back?rear.g:front.g
     const r=head.rotation.z,ox=m.x*cos(r)+m.y*sin(r),oy=m.y*cos(r)-m.x*sin(r)
     at(g,(back?s.backX:s.faceX)+ox,(back?s.backY:s.faceY)+oy,(back?-41:141)+used[m.kind]*4+m.kind*3)
     g.rotation.z=m.spin+r;g.visible=true
     g.scale.setScalar((back?.81:1)+.42*max(0,1-(s.time-m.born)*5))
   }
   for(let j=0;j<droplets.length;j++){
     const p=s.drops[j],o=droplets[j]
     o.visible=!!p
     if(p){
       at(o,p.x,p.y,322)
       const size=p.size*clip(p.life*7)
       o.scale.set(size,size*(1+abs(p.vy)*.003),size)
       o.rotation.z=Math.atan2(p.vx,p.vy)
     }
   }
   for(let j=0;j<hearts.length;j++){
     const o=hearts[j]
     o.visible=j<s.rearTurns&&(s.chew>0||s.phase!=='play')
     if(!o.visible)continue
     const pop=!reduce&&s.chew>0?sin(s.chew*PI):0
     at(o,303+19*j,201+11*j+5*sin(4*t+j)-12*pop,164)
     o.rotation.z=-.32+j*.18
     o.scale.setScalar(.96+pop*.40)
   }
   for(let j=0;j<stars.length;j++){
     const o=stars[j],a=3.7+j*.64
     o.visible=s.since<.38||s.phase!=='play'
     if(!o.visible)continue
     at(o,s.faceX+116*sin(a),s.faceY-112*cos(a),180)
     o.rotation.z=j+sin(t*4+j)*.36
     o.scale.setScalar(.7+.25*cos(t*10+j))
   }
 }
}
