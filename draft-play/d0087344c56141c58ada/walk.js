'use strict';
// World coordinates use a one-metre reference canopy. Stylised proportions, not a coverage claim.
const Walk=(()=>{
 const step=1/120,seconds=16,total=28,clamp=(a,b=0,c=1)=>Math.max(b,Math.min(a,c)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 const {abs,min,max,PI,sin,cos}=Math;
 // Arrival time, wet cobble centre, radius, lateral detour, half-distance, gust, jumper.
 const pools=[
   [2.65,-.17,.169,.144,.239,-.36,-1],
   [5.02,.27,.174,-.164,.218,.52,1],
   [7.64,-.012,.196,.056,.315,-.56,0],
   [9.54,.221,.159,-.127,.269,.44,1],
   [11.72,-.177,.163,.164,.243,-.61,-1],
   [13.97,.046,.202,-.046,.316,.59,0]
 ];
 function coursePools(course){
   const r=course%2?-1:1,k=course%3;
   return pools.map(([t,x,size,turn,gap,wind,jump],i)=>({
     t:t+.24*sin(i*2.34)*k*.65,x:r*x,size,turn:turn*r,gap,wind:r*wind,jump:jump*r
   }))
 }
 function path(t,course=0,p=coursePools(course)){
   let center=.025*sin(3*t)*sin(PI*t/16),span=.177,wind=.112*sin(t*2.7)*sin(PI*t/16);
   for(const a of p){
     const d=t-a.t,curve=smooth((d+1.31)/1.03)*(1-smooth((d-.16)/.97));
     center+=a.turn*curve;span+=(a.gap-.177)*curve;
     wind+=a.wind*smooth((d+1.52)/.93)*(1-smooth((d-.32)/1.01))
   }
   return [center,span,wind]
 }
 function create(course=0){
   return {state:'idle',t:0,age:0,course,pools:coursePools(course),time:0,n:0,x:0,v:0,y:1.31,lean:0,open:1,wind:.04,aim:0,rain:.64,
    people:[-1,1].map(sign=>({sign,x:.177*sign,z:0,look:0,walk:0,pace:0,wet:0,hit:0,exposure:0,miss:0,hitT:0,happy:0,jump:0,side:0})),
    safe:0,best:0,streak:0,distance:0,events:[],nextStep:0,wetAt:-2}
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
   if(run){s.time=++s.n*step;s.distance=s.time*total/seconds;s.open=s.startOpen+(1-s.startOpen)*smooth(.11+s.age/.32)}
   if(!run){s.open=end?1:.972+.028*smooth(s.age/.47);s.aim=end?0:.024*sin(s.t*1.6)}
   const time=s.time,[center,span,gust]=path(time,s.course,s.pools);
   const moving=run?clamp(time*2)*clamp((16-time)*2):0;
   s.wind=run?gust:end?s.wind*.964:.098*sin(s.t*1.4+.4);
   s.rain=end?clamp(1-s.age/.8):run?.68+.32*clamp(abs(gust)*2.6):.61;
   const mid=center+.013+.045*clamp((span-.2)*10);
   const target=clamp(s.aim,mid-.281,mid+.254);
   s.v=clamp(s.v+dt*(327*(target-s.x)-30*s.v),-2.3,2.3);s.x+=s.v*dt;
   // The open umbrella rolls around the hand, leaving the handle within arm's reach.
   s.lean=Math.asin(clamp((mid-s.x)*(s.x>mid?1.73:1.55),-.47,.44));
   let both=true;
   const obstacle=s.pools.find(a=>abs(a.t-time)<.77);
   for(const d of s.people){
     const side=d.sign,old=d.x,oldJump=d.jump;
     const lag=side*.09*moving;
     const [c,g]=path(time+lag,s.course,s.pools);
     d.x=(c+g*side)+.009*sin(time*5+side)*moving;
     d.side=clamp((d.x-old)*120*2,-1,1);
     d.z=.035*sin(time*2.41+side*1.7)*moving;
     const stride=run?(1-side*.088+.19*sin(time*3.05+side*2)+.15*abs(d.side)):0;
     d.pace+=(stride-d.pace)*dt*16;
     d.walk+=dt*d.pace;
     const rel=obstacle?time-obstacle.t+lag*.62:2;
     d.jump=run&&obstacle?.jump===side?max(0,1-(rel/.27)**2):0;
     if(oldJump>0&&!d.jump)event(s,'land',d.x);
     d.look+=(clamp(d.side*.79+sin(s.t*2+side*2)*.18-(end?side*.59:side*.26*(1-moving))+(obstacle&&abs(rel)<.32?-side*.44:0),-1,1)-d.look)*dt*8;
   }
   s.y=1.315+.008*sin(4*s.t)+.009*cos(time*12)*moving+.029*abs(s.lean)+s.people[1].jump*.095;
   for(const d of s.people){
     const h=(d.sign<0?.777:.917)+d.jump*.102;
     const [left,right]=shelter(s,h);
     const edge=max(left-d.x,d.x-right)+.122;
     d.exposure=run&&s.age>.37?clamp(edge/.182):0;
     if(d.exposure>.04){
       both=false;d.miss+=dt;
       if(s.t-s.wetAt>.23){event(s,'hit',d.x,h);s.wetAt=s.t}
     }
     d.wet=clamp(d.wet+dt*(d.exposure*1.7-.035));
     d.hitT-=dt;
     if(d.exposure>.1&&d.hitT<=0){d.hitT=1.03;event(s,'shake',d.x,h)}
     d.hit=sin(PI*clamp((1.03-d.hitT)/.59));
     d.happy=end?clamp(s.age*1.42)*(1-.17*d.wet):(.74+.12*sin(s.t*2.3+d.sign))*clamp(1-d.wet*1.45)
   }
   if(run){
     if(time>s.nextStep){s.nextStep=time+.262;let d=s.people[Math.floor(time*3.8)%2];if(!d.jump)event(s,'step',d.x)}
     if(both){s.safe++;s.streak++;s.best=max(s.streak,s.best)}else s.streak=0;
     if(s.n===seconds*120){s.state='home';s.age=0;event(s,'charm')}
   }
 }
 function metres(s){return Math.round(s.safe*total/(seconds*120)*10)/10}
 function rank(s){return s.safe===seconds*120?0:metres(s)>=24?1:metres(s)>=16?2:3}
 function frames(s,n){for(let i=0;i<n;i++)tick(s);return s}
 return {step,seconds,total,clamp,smooth,path,create,start,move,shelter,tick,frames,metres,rank}
})();
if(typeof module!=='undefined')module.exports=Walk;
