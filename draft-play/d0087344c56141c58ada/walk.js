'use strict';
// World coordinates use a one-metre reference canopy. Stylised proportions, not a coverage claim.
const Walk=(()=>{
 const step=1/120,seconds=22,total=28,clamp=(a,b=0,c=1)=>Math.max(b,Math.min(a,c)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 const {abs,min,max,PI,sin,cos}=Math;
 // Teach one thing at a time. Each puddle is seen before either person
 // moves. There is open street between the first hop and the first gust.
 function coursePools(course){
   const r=course%2?-1:1,k=course%3;
   return [
    [3.86,-.134,.176,.176,.251,0,-1],
    [11.58,.005,.250,-.094,.335,0,0],
    [15.83,.154,.189,-.169,.245,.61,1],
    [19.67,.042,.252,.087,.321,-.68,0]
   ].map(([t,x,size,turn,gap,wind,jump],i)=>({
      t:t+(k-1)*.18*sin(i*4.2),x:r*x,size,turn:turn*r,gap,wind:r*wind,jump:jump*r
   }))
 }
 const ramp=(d,a,b,c,e)=>smooth((d-a)/(b-a))*(1-smooth((d-c)/(e-c)));
 function air(t,course,p){
   let g=(course%2?1:-1)*.87*ramp(t-7.58,-1.36,-.45,.4,1.45);
   for(const a of p)if(a.wind)g+=a.wind*ramp(t-a.t,-1.35,-.36,.39,1.27);
   return g
 }
 function path(t,course=0,p=coursePools(course)){
   let center=.009*sin(2.8*t)*sin(PI*t/seconds),span=.177;
   for(const a of p){
     const d=t-a.t,curve=ramp(d,-1.14,-.24,.34,1.38);
     center+=a.turn*curve;span+=(a.gap-.177)*curve
   }
   const g=air(t,course,p);
   return [center,span,g*(1+.046*sin(7*t))]
 }
 function create(course=0){
   return {state:'idle',t:0,age:0,course,pools:coursePools(course),time:0,n:0,x:0,v:0,y:1.31,lean:0,open:1,wind:.04,aim:0,rain:.64,
    people:[-1,1].map(sign=>({sign,x:.177*sign,z:0,look:0,walk:0,pace:0,wet:0,hit:0,exposure:0,miss:0,hitT:0,brake:0,lift:0,recover:0,guard:0,veer:0,glance:0,happy:0,jump:0,side:0})),
    safe:0,covered:0,dry:true,rescued:0,breeze:0,best:0,streak:0,distance:0,events:[],nextStep:0,wetAt:-2}
 }
 function event(s,k,x=0,y=0){s.events.push({k,x,y,t:s.t});if(s.events.length>20)s.events.shift()}
 function start(s){
   if(s.state!=='idle')return false;
   s.state='walk';s.age=0;s.startOpen=s.open;event(s,'open');return true
 }
 function move(s,x){if(s.state==='walk')s.aim=clamp(x,-.408,.408)}
 // Intersect the two rain rays at the rim with the height of each person's temples.
 function shelter(s,h=.85){
   const a=s.lean,c=cos(a),r=sin(a);
   const half=.5*s.open,drop=.19+.339*(1-s.open);
   const center=s.x+r*drop+s.wind*(s.y-c*drop-h);
   const radius=half*(c+r*s.wind);
   return [center-radius,center+radius]
 }
 function tick(s){
   const dt=step;s.t+=dt;s.age+=dt;
   const run=s.state==='walk',end=s.state==='home';
   if(run){s.time=++s.n*step;s.distance=total*(.68*s.time+.32*max(0,s.time-3)*seconds/(seconds-3))/seconds;s.open=s.startOpen+(1-s.startOpen)*smooth(.11+s.age/.32)}
   if(!run){s.open=end?1:.972+.028*smooth(s.age/.47);s.aim=end?0:.024*sin(s.t*1.6)}
   const time=s.time,[center,span,gust]=path(time,s.course,s.pools);
   const moving=run?clamp(time*2)*clamp((seconds-time)*2):0;
   s.wind=run?gust:end?s.wind*.964:.098*sin(s.t*1.4+.4);
   s.breeze=run?clamp(air(time+.66,s.course,s.pools)*1.4,-1,1):0;
   s.rain=end?clamp(1-s.age/.8):run?.48+.52*clamp(abs(gust)*1.48):.61;
   const mid=center+.013+.045*clamp((span-.2)*10);
   const press=.024*s.breeze+.048*s.wind+.012*sin(time*14)*s.wind;
   const target=clamp(s.aim+press,mid-.273,mid+.254);
   s.v=clamp(s.v+dt*(327*(target-s.x)-30*s.v),-2.3,2.3);s.x+=s.v*dt;
   // The open umbrella rolls around the hand, leaving the handle within arm's reach.
   s.lean=Math.asin(clamp((mid-s.x)*(s.x>mid?1.73:1.55),-.47,.44));
   let both=true;
   const obstacle=s.pools.find(a=>abs(a.t-time)<1.75);
   for(const d of s.people){
     const side=d.sign,old=d.x,oldJump=d.jump;
     const lag=side*.09*moving;
     const [c,g]=path(time+lag,s.course,s.pools);
     d.x=(c+g*side)+.009*sin(time*5+side)*moving;
     d.side=clamp((d.x-old)*120*2,-1,1);
     d.z=.035*sin(time*2.41+side*1.7)*moving;
     const rel=obstacle?time-obstacle.t:3;
     const jumper=obstacle?.jump===side;
     const splitting=obstacle?.jump===0;
     d.glance=ramp(rel,-1.67,-1.34,-.86,-.46);
     d.veer=splitting?ramp(rel,-1.46,-1.1,-.45,.45):0;
     d.brake=jumper?ramp(rel,-.98,-.55,-.47,-.345)+.61*ramp(rel,.43,.56,.59,.84):0;
     d.jump=run&&jumper?max(0,1-(rel/.43)**2):0;
     d.lift=(side<0?.179:.16)*d.jump;
     const stride=run?(.61+.39*smooth((time-.55)/2.8))*(1-side*.09+.12*sin(time*3+side)+.19*abs(d.side))*(1-.64*d.brake):0;
     d.pace+=(stride-d.pace)*dt*16;
     d.walk+=dt*d.pace;
     if(oldJump>0&&!d.jump)event(s,'land',d.x);
     const face=d.veer*side*.93+d.side*.65+sin(s.t*2+side*2)*.14-(end?side*.64:side*.21*(1-moving))+(obstacle?.jump&&!jumper?-side*.77*ramp(rel,-.92,-.5,.33,.68):0)-s.breeze*.29;
     d.look+=(clamp(face,-1,1)-d.look)*dt*9;
   }
   s.y=1.315+.008*sin(4*(run?time:s.t))+.009*cos(time*12)*moving+.029*abs(s.lean)+s.people[1].lift*.99+s.people[0].lift*.18+.012*abs(s.wind)*sin(time*9);
   for(const d of s.people){
     const h=(d.sign<0?.777:.917)+d.lift-.047*d.brake;
     const [left,right]=shelter(s,h);
     const edge=max(left-d.x,d.x-right)+.122;
     d.exposure=run&&s.age>.37?clamp(edge/.182):0;
     const out=d.exposure>.04;
     d.recover=max(0,d.recover-dt);
     if(!out&&run&&d.guard>.24)d.recover=.84;
     if(out)d.recover=0;
     d.guard=out?d.guard+dt:0;
     if(out){
       both=false;d.miss+=dt;
       if(s.t-s.wetAt>.23){event(s,'hit',d.x,h);s.wetAt=s.t}
     }
     d.wet=clamp(d.wet+dt*(d.exposure*1.7-.035));
     d.hitT=out?d.hitT-dt:0;
     if(out&&d.hitT<=0){d.hitT=1.03;event(s,'shake',d.x,h)}
     const recoil=out?min(1,.67*smooth(d.guard/.13)+.43*sin(PI*clamp((1.03-d.hitT)/.74))):0;
     d.hit+=(recoil-d.hit)*dt*(out?28:17);
     d.happy=end?clamp(s.age*1.42)*(1-.17*d.wet):d.recover>.04?.98:(.74+.12*sin(s.t*2.3+d.sign))*clamp(1-d.wet*1.45)
   }
   if(run){
     s.rescued=both?max(0,s.rescued-dt):0;
     if(!s.dry&&both&&s.people.some(d=>d.recover>.79)){s.rescued=.85;event(s,'save')}
     s.dry=both;
     if(time>s.nextStep){s.nextStep=time+.262;let d=s.people[Math.floor(time*3.8)%2];if(!d.jump)event(s,'step',d.x)}
     if(both){s.covered+=s.distance-(s.progress||0);s.safe++;s.streak++;s.best=max(s.streak,s.best)}else s.streak=0;
     s.progress=s.distance;
     if(s.n===seconds*120){s.state='home';s.age=0;event(s,'charm')}
   }
 }
 function metres(s){return s.safe===seconds*120?total:Math.min(27.9,Math.round(s.covered*10)/10)}
 function rank(s){return s.safe===seconds*120?0:metres(s)>=24?1:metres(s)>=16?2:3}
 function frames(s,n){for(let i=0;i<n;i++)tick(s);return s}
 return {step,seconds,total,clamp,smooth,path,create,start,move,shelter,tick,frames,metres,rank}
})();
if(typeof module!=='undefined')module.exports=Walk;
