'use strict';
// Side-on rain trajectories. World units in metres. Gameplay uses fixed 1/120 s steps.
const Walk=(()=>{
 const step=1/120,seconds=16,total=28,clamp=(a,b=0,c=1)=>Math.max(b,Math.min(a,c)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 const seq=[[0,0,0,.172],[1,0,.08,.18],[2.4,.16,-.26,.225],[3.4,.14,-.32,.27],[4.7,-.17,.25,.228],[5.4,-.16,.35,.268],[6.7,-.03,-.08,.195],[7.65,.12,-.45,.265],[8.8,.05,.37,.28],[10,-.195,.44,.203],[10.85,-.075,-.08,.32],[11.9,.17,-.38,.257],[12.95,.135,.48,.245],[14.25,-.12,.41,.301],[15.35,.08,-.25,.214],[16,0,0,.166]];
 function path(t,course){
   const r=course%2?-1:1;
   t+=course%3===2?.26*Math.sin(t*Math.PI/4):course%3===1?.36*Math.sin(t*Math.PI/2):0;
   const i=Math.max(1,seq.findIndex(a=>a[0]>=Math.min(16,t)));
   const a=seq[i-1],b=seq[i],w=smooth((t-a[0])/(b[0]-a[0])),mix=k=>a[k]+(b[k]-a[k])*w;
   const c=r*mix(1),space=mix(3),wind=mix(2)*r;
   return [c,space,wind]
 }
 function create(course=0){
   return {state:'idle',t:0,age:0,course,time:0,n:0,x:0,v:0,y:.807,lean:0,open:0,wind:.04,aim:0,rain:.64,
    dogs:[-1,1].map(sign=>({sign,x:.172*sign,z:.087,look:0,walk:0,pace:0,wet:0,shake:0,exposure:0,miss:0,shakeT:0,happy:0})),
    safe:0,best:0,streak:0,distance:0,events:[],nextStep:0,wetAt:-2}
 }
 function event(s,k,x=0){s.events.push({k,x,t:s.t});if(s.events.length>20)s.events.shift()}
 function start(s){
   if(s.state!=='idle')return false;
   s.state='walk';s.age=0;s.startOpen=s.open;event(s,'open');return true
 }
 function move(s,x){if(s.state==='walk')s.aim=clamp(x,-.56,.56)}
 // Project the two scalloped tips to the plane of a puppy's head along the falling rain.
 function shelter(s,h=.331){
   const a=s.lean,c=Math.cos(a),r=Math.sin(a);
   const half=.5*s.open,drop=.19+.339*(1-s.open);
   const center=s.x+r*drop+s.wind*(s.y-c*drop-h);
   const radius=half*(c+r*s.wind);
   return [center-radius,center+radius]
 }
 function tick(s){
   const dt=step;s.t+=dt;s.age+=dt;
   const run=s.state==='walk',end=s.state==='home';
   if(run){s.time=++s.n*step;s.distance=s.time*total/seconds;s.open=s.startOpen+(1-s.startOpen)*smooth(.11+s.age/.32)}
   if(!run){s.open=end?1:smooth(.27+s.age/.65);s.aim=end?0:.024*Math.sin(s.t*1.6)}
   const time=s.time,[center,span,gust]=path(time,s.course);
   s.wind=run?gust+.022*Math.sin(time*6):end?s.wind*.964:.098*Math.sin(s.t*1.4+.4);
   s.rain=end?clamp(1-s.age/.8):run?.68+.32*clamp(Math.abs(gust)*2.6):.61;
   s.v=clamp(s.v+dt*(268*(s.aim-s.x)-27*s.v),-2.1,2.1);s.x+=s.v*dt;
   s.lean+=(clamp(-s.v*.112+s.wind*.44,-.26,.26)-s.lean)*dt*13;
   s.y=.807+.008*Math.sin(4*s.t)+.014*Math.cos(time*14)*clamp(time)*(!end)+.038*Math.abs(s.lean);
   const [left,right]=shelter(s);
   let both=true;
   for(const d of s.dogs){
     const side=d.sign,old=d.x;
     const retreat=end?smooth(s.age/.9):0;
     d.x=(center+span*side)*(1-retreat)+side*.162*retreat;
     d.z=.085+.047*Math.sin(time*3+side*1.7)*(run?clamp(time)*clamp((16-time)*2):0);
     const stride=run?1-.65*clamp((span-.24)*13)*clamp(.5+2*side*center):0;
     d.pace+=(stride-d.pace)*dt*16;
     d.walk+=dt*(.43+.57*d.pace);
     d.look+=(clamp((d.x-old)/dt*1.87+Math.sin(s.t*2+side*2)*.225-(end?side*.32:0),-1,1)-d.look)*dt*8;
     d.exposure=run&&s.age>.37?clamp((Math.max(left-d.x,d.x-right)+.129)/.22):0;
     if(d.exposure>.055){
       both=false;d.miss+=dt;
       if(s.t-s.wetAt>.24){event(s,'hit',d.x);s.wetAt=s.t}
     }
     d.wet=clamp(d.wet+dt*(d.exposure*2.1-.032));
     d.shakeT-=dt;if(d.wet>.37&&d.shakeT<=0&&!end){d.shakeT=1.66;event(s,'shake',d.x)}
     d.shake=Math.sin(Math.PI*clamp((1.66-d.shakeT)/.55));
     d.happy=end?clamp(s.age*1.35)*(1-.44*d.wet):.43*clamp(1-d.wet*1.5)
   }
   if(run){
     if(time>s.nextStep){s.nextStep=time+.232;event(s,'step',s.dogs[Math.floor(time*4.24)%2].x)}
     if(both){s.safe++;s.streak++;s.best=Math.max(s.streak,s.best)}else s.streak=0;
     if(s.n===seconds*120){s.state='home';s.age=0;event(s,'charm')}
   }
 }
 function metres(s){return Math.round(s.safe*total/(seconds*120)*10)/10}
 function rank(s){return s.safe===seconds*120?0:metres(s)>=24?1:metres(s)>=16?2:3}
 function frames(s,n){for(let i=0;i<n;i++)tick(s);return s}
 return {step,seconds,total,clamp,smooth,path,create,start,move,shelter,tick,frames,metres,rank}
})();
if(typeof module!=='undefined')module.exports=Walk;
