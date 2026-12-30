'use strict';
// SI-like coordinates, with the box width as unit. Positive angle tips right.
// The small upturned stop on the shelf is the pivot, not the carton centre.
const Prize=(()=>{
 const {min,max,sin,cos,atan2,abs,PI}=Math;
 const clamp=(x,a=0,b=1)=>min(b,max(a,x));
 const smooth=t=>clamp(t)**2*(3-2*clamp(t));
 const setups=[
   // inset of centre of mass, box height, travel after first contact, rubber force
   [.157,1.24,.152,2.78],[.182,1.18,.178,2.99],[.131,1.32,.117,2.65],
   [.205,1.26,.206,3.18],[.144,1.21,.138,2.56]
 ];
 const dt=1/240;
 function ready(round=0){
   const [d,H,stroke,force]=setups[round%setups.length];
   return {round,d,H,stroke,force,h:H*(round%2?.77:.36),a:0,v:0,maxA:0,t:0,phase:'aim',hold:0,
     contact:false,pressed:false,hit:0,arm:-.97,arrive:0,critical:atan2(d,H*.5),outcome:null}
 }
 function push(s){
   if(s.phase!=='aim')return false;
   s.phase='push';s.pressed=true;
   s.h=clamp(s.h,.205,s.H+.22);
   s.start=s.arm;s.maxA=s.a=0;return true
 }
 function release(s){s.pressed=false}
 function resolve(s,won){
   const gap=max(0,s.d*cos(s.maxA)-.5*s.H*sin(s.maxA));
   const over=max(0,s.launch||0);
   // Reward clearing with a light, well-aimed touch. A narrow miss reports
   // distance from the COM to the shelf edge in the game's 100 mm carton.
   const score=won?max(82,100-Math.floor(8*over+15*abs(s.h-.51*s.H))):
     Math.round(79*clamp(1-gap/s.d));
   const reason=won?(score>=96?'ace':'win'):!s.contact?'air':s.h<.38*s.H||s.hold>1.05&&s.h<s.H*.50?'low':
     s.h>.68*s.H||s.hold>1.05?'high':'short';
   s.outcome={score,won,reason,mm:Math.ceil(gap*1000)/10};
   s.phase=won?'drop':'miss';s.delay=0
 }
 function tick(s){
   if(s.phase!=='push')return;
   const H=s.H,d=s.d,L=.5+d,t=s.t+=dt,impact=.295,limit=1.19;
   if(s.pressed&&t<=limit)s.hold=t;
   const hold=clamp(s.hold,.505,limit);
   const a=s.a,co=cos(a),si=sin(a);
   const h=min(s.h,H*co+L*si-.003);
   const reach=min(t,hold),post=s.stroke*smooth((reach-impact)/.84);
   const target=-L+(s.start+L)*(1-smooth(reach/impact))+post;
   const forward=target+(s.start-target)*smooth((t-hold)/.25);
   // Intersect the rubber head with the rotating left face, including
   // the case where it slips below the lower corner.
   const onFace=h>=L*si-.022&&s.h<L*si+H*co+.188&&co>.18;
   const wall=onFace?(h*si-L)/co:Infinity;
   const compression=max(0,forward-wall);
   const torqueArm=max(0,(h-L*si)/max(.001,co*co));
   const force=onFace&&compression>0?clamp(126*compression-3.75*torqueArm*s.v,0,s.force):0;
   if(force>0&&!s.contact){s.contact=true;s.hit=t}
   s.arm=min(forward,wall);
   s.squeeze=clamp(compression/.051);
   const gravity=6.8*(H*.5*si-d*co);
   const I=1/12+H*H/3+d*d;
   s.v+=dt*((force*torqueArm+gravity)/I-(a<s.critical?1.08:.38)*s.v);
   s.a+=dt*s.v;
   if(s.a<0){
     if(s.v<-.12)s.knock=true;
     s.a=0;s.v=max(0,-s.v*.19-.03)
   }
   if(s.a>=s.critical&&s.launch==null)s.launch=s.v;
   s.maxA=max(s.maxA,s.a);
   if(s.a>1.47){resolve(s,true);return}
   if(t>hold+.28&&s.a<.0007&&s.v<.04){resolve(s,false);return}
   if(t>3.6)s.v+=(s.a>=s.critical?1:-1)*dt*1.5
 }
 function pose(s){
   const a=s.a;
   return {x:-s.d*cos(a)+s.H*.5*sin(a),y:s.d*sin(a)+s.H*.5*cos(a),a}
 }
 function test(round,y,hold){
   const s=ready(round);s.h=y*s.H;push(s);
   for(let n=0;n<1800&&!s.outcome;n++){if(s.t>=hold)release(s);tick(s)}
   return s
 }
 return {ready,push,release,tick,pose,clamp,smooth,dt,test,setups}
})();
if(typeof module!=='undefined')module.exports=Prize;
