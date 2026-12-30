'use strict';
// Units are shared with the meshes. Front = +z. One attempt locks each axis once.
const Prize=(()=>{
 const {hypot,max,min,abs,sin,cos,PI,sqrt}=Math;
 const clamp=(x,a=0,b=1)=>min(b,max(a,x)), smooth=t=>(t=clamp(t),t*t*(3-2*t)),mix=(a,b,t)=>a+(b-a)*t;
 const home=[-1.78,1.5], limit=[1.78,-1.55], speed=[1.56,-1.36],top=6.52;
 const setups=[[.52,-.12],[1.1,-.87],[-.33,-.94],[.82,.53],[.04,-.55]];
 const ready=round=>({round,phase:0,x:home[0],z:home[1],target:setups[round%setups.length],held:false,time:0,side:0});
 function press(s,i){if(s.held||s.phase!==i||i<0||i>1)return false;s.held=true;return true}
 function advance(s,dt){
   if(!(dt>0))return;
   if(s.phase===1)s.side=min(1,s.side+dt/.48);
   if(s.phase===2)s.time+=dt;
   if(!s.held)return;
   if(!s.phase)s.x=min(limit[0],s.x+dt*speed[0]);else s.z=max(limit[1],s.z+dt*speed[1])
 }
 function release(s){
   if(!s.held)return false;
   s.held=false;s.phase++;
   if(s.phase===2)s.grab=resolve(s);
   return true
 }
 // Supported width at the line through the two paddles, and eccentric load.
 // Success ellipse corresponds to an actual two-sided hold, with no random payout.
 function resolve(s){
   const dx=s.x-s.target[0],dz=s.z-s.target[1];
   const width=sqrt(max(0,1-(dz/.92)**2))*1.035;
   const padReach=.64, xMargin=width-padReach-abs(dx);
   const strain=hypot(dx/.42,dz/.475),won=xMargin>=-1e-9&&strain<=1+1e-9;
   const touches=abs(dz)<1.04&&abs(dx)<1.55+width;
   const hook=touches&&strain<1.79;
   const score=won?100-Math.round(18*strain**1.45):Math.round(79*clamp(1-(strain-1)/3));
   const cause=won?(score>=96?'ace':'win'):abs(dx/.42)>abs(dz/.475)?dx<0?'left':'right':dz>0?'front':'back';
   const slip=hook&&!won;
   const height=won?3.26:slip?mix(3.26,3.82,smooth((strain-1)/.79)):2.81+max(0,1-hypot((abs(dx)-1.46)*.77,dz))*1.58;
   return {dx,dz,score,won,slip,touches,cause,height,strain}
 }
 // Rigid travel along the rail, spring closing and a constrained payload. The
 // suspended toy follows inertial lag. On loss of support it falls ballistically.
 function pose(s){
   let [px,pz]=s.target,x=s.x,z=s.z,y=top,py=0,open=.22,roll=0,tilt=0,squash=0,side=smooth(s.side),step='aim',zoom=0;
   const t=s.time,r=s.grab;
   if(r){
     const {dx,dz,won,slip,touches,height,strain}=r;
     const seg=(a,b)=>smooth((t-a)/(b-a));
     side*=1-seg(.1,.72);
     const down=seg(.25,1.49),lift=seg(2.12,3.26),close=seg(1.51,2.04),travel=seg(3.34,4.67),unload=seg(4.73,5.12);
     const returnPath=won?travel:seg(3.24,4.31);
     step=t<1.51?'down':t<2.12?'close':t<3.34?'lift':t<4.73?'carry':'drop';
     x=mix(s.x,home[0],returnPath);z=mix(s.z,home[1],returnPath);
     y=top-(top-height)*down*(1-lift);
     const spread=won?.05:slip?.11:0;
     open=mix(.22,1,seg(.04,.49))-(1-spread)*close+.79*unload;
     zoom=seg(.52,1.43)*(1-seg(2.5,3.41));
     if(won||slip){
       const lose=slip?2.31+clamp((1.79-strain)/.79)*.74:4.93;
       const weight=close*(1-seg(lose,lose+.24));
       const sway=sin((t-2.1)*7)*Math.exp(-max(0,t-2.1)*1.35);
       const lag=sin(2*PI*travel)*.16;
       const carrying=1-(slip?seg(lose,lose+.26):unload);
       px+=dx*.86*close+(x-s.x)+lag;
       pz+=dz*.75*close+(z-s.z)-lag*.65;
       roll=(dx*.58+sway*.072+lag*.82)*weight;
       tilt=(-dz*.39+lag*.38)*weight;
       squash=weight*.082;
       py=(top-height)*lift;
       if(t>=lose){
         const d=t-lose,at=clamp((lose-2.12)/1.14),start=(top-height)*smooth(at),v=(top-height)*6*at*(1-at)/1.14;
         const flight=start+d*v-15*d*d;
         if(slip){
           const impact=(v+sqrt(v*v+60*start))/30,bounce=max(0,d-impact);
           py=max(0,flight)+max(0,bounce*(1.8-12*bounce));
           px=s.target[0]+dx*(.86-.45*smooth(d/.53));pz=s.target[1]+dz*(.75-.34*smooth(d/.53));
           roll+=sin(d*6.5)*dx*.92*(1-smooth(bounce/.5));squash-=.14*sin(PI*clamp(bounce/.18));
           open=clamp(open+.24*(1-carrying));step='slip'
         }else{
           py=flight;roll+=.58*d;tilt-=.38*d;
           px+=dx*.14*smooth(d/.26);pz+=dz*.25*smooth(d/.26)
         }
       }
     }else if(touches){
       const nudge=close*(1-.34*lift);px+=.14*Math.sign(dx)*nudge;pz+=.09*Math.sign(dz)*nudge;
       roll=.14*Math.sign(dx)*sin(PI*lift);squash=-.045*close*(1-lift)
     }
   }
   return {x,z,y,px,py,pz,open,roll,tilt,squash,side,step,zoom}
 }
 function attempt(round,a,b){
   const s=ready(round);press(s,0);advance(s,a);release(s);advance(s,.52);press(s,1);advance(s,b);release(s);return s
 }
 return {press,release,advance,pose,attempt,ready,home,top,speed,limit,setups,clamp,smooth,mix}
})();
if(typeof module!=='undefined')module.exports=Prize;
