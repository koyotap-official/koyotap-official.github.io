'use strict';
// Metres, seconds, +Y up. A point buoyant fish body with three sections, a
// suspended hoop, and a compliant bag. One fixed step per 1/120 second.
const Tamo=(()=>{
 const dt=1/120,TAU=Math.PI*2,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 const sizes=[46,53,57,64,72];
 function create(level=0,di=60){
    const length=sizes[level%sizes.length]/100;
    const s={level,length,d:di/100,t:0,age:0,state:'ready',tries:0,reason:'',message:0,
      x:0,y:.037,z:.363,vx:0,vy:0,vz:0,aimX:0,aimZ:.363,
      fx:-.04,fy:-.035,fz:-.312,heading:.49,roll:.85,phase:0,speed:0,fvx:0,fvz:0,fvy:0,
      load:0,inside:false,rebounded:false,submerged:false,first:-1,winTime:0,riseTime:0,events:[]};
    return s
 }
 function fire(s,id,x=s.x,z=s.z){s.events.push({id,t:s.t,x,z});if(s.events.length>24)s.events.shift()}
 function setSize(s,cm){
   if(s.state!=='ready'||(cm!==60&&cm!==80))return false;
   s.d=cm/100;s.message=0;fire(s,'size');return true
 }
 const depth=s=>s.d+.1;
 function move(s,x,z){s.aimX=clamp(x,-.55,.55);s.aimZ=clamp(z,-.78,.63)}
 function start(s,x,z){
   if(s.state!=='ready')return false;
   if(s.first<0)s.first=s.t;
   s.age=0;s.state='down';s.tries++;s.submerged=false;s.rebounded=false;s.message=0;
   move(s,x,z);fire(s,'drop');return true
 }
 function release(s){
   if(s.state!=='down')return false;
   s.state='lift';s.age=0;s.aimX=s.x+s.vx*.032;s.aimZ=s.z+s.vz*.032;
   fire(s,'raise');return true
 }
 // Clearance is taken at the rising plane of the hoop, not at button-up.
 function clearance(s){
   const co=Math.cos(s.heading),si=-Math.sin(s.heading),L=s.length;
   let max=-2,ox=0,oz=0;
   for(const [u,r] of [[-.456,.05],[-.24,.072],[.012,.103],[.29,.083],[.459,.043]]){
     const x=s.fx-s.x+u*L*co,z=s.fz-s.z+u*L*si;
     const size=Math.hypot(x,z)+r*L;
     if(size>max){max=size;ox=x;oz=z}
   }
   return {margin:s.d*.5-.005-max,ox,oz}
 }
 function free(s){
   const time=s.t*(.97+.13*(s.level%5)),sine=Math.sin,cos=Math.cos;
   // The hooked sea bass swims across the leader, alternately darting and tiring.
   const pull=.5+.5*sine(time*2.36-.83),quick=pull**5;
   const tx=.222*sine(1.49*time-.21)+.036*sine(time*4.68);
   const tz=-.255-.18*sine(1.13*time+.455)+.052*sine(2.73*time);
   s.fvx+=dt*((tx-s.fx)*43-9.8*s.fvx);
   s.fvz+=dt*((tz-s.fz)*43-9.8*s.fvz);
   s.fx+=dt*s.fvx;s.fz+=dt*s.fvz;
   const yy=-.036-.013*sine(3.86*time)+quick*.033;
   s.fvy+=dt*((yy-s.fy)*127-19*s.fvy);
   s.fy+=dt*s.fvy;
   s.heading=.34+.47*sine(time*1.49+.38)+.185*sine(3.2*time);
   s.roll=.96+.29*sine(time*2.35)+.12*sine(s.phase)*quick;
   s.speed=.34+quick*.56;
   if(quick>.76&&Math.floor(s.phase/TAU)!==Math.floor((s.phase+dt*(8+s.speed*14))/TAU))fire(s,'tail',s.fx-.37*s.length*cos(s.heading),s.fz+.37*s.length*sine(s.heading))
 }
 function contain(s){
   const L=s.length, floor=s.y-depth(s)*(.96+.04*s.load)+L*.109;
   // Above the surface, gravity seats the fish in the wet mesh. While submerged,
   // the buoyancy term supports it until the actual floor reaches its underside.
   if(s.fy<-.015)s.fvy+=dt*((-.028-s.fy)*95-16*s.fvy);
   else s.fvy-=9.81*dt;
   s.fy+=dt*s.fvy;
   if(s.fy<=floor){
     if(s.load<.01)fire(s,'seat');
     s.fy=floor;s.fvy=s.vy;s.load=clamp(s.load+dt*5);
   }
   const fullness=clamp((s.y-s.fy)/depth(s));
   s.speed=.72-.46*s.load+.18*Math.sin(s.age*14);
   s.fvx+=dt*(3.5*Math.sin(s.phase)*s.speed-4*s.fvx);
   s.fvz+=dt*(3*Math.cos(s.phase)*s.speed-4*s.fvz);
   s.fx+=s.fvx*dt;s.fz+=s.fvz*dt;
   const rx=Math.max(.004,s.d*.5-L*.5-.004)*Math.max(.075,1-fullness*1.16);
   const rz=(s.d*.5-L*.112)*Math.max(.07,1-fullness*1.1);
   // Bag contact projects the displaced body back inside the narrowing sidewalls.
   if(Math.abs(s.fx-s.x)>rx){s.fx=s.x+Math.sign(s.fx-s.x)*rx;s.fvx*=-.17}
   if(Math.abs(s.fz-s.z)>rz){s.fz=s.z+Math.sign(s.fz-s.z)*rz;s.fvz*=-.2}
   s.heading+=(.04*Math.sin(s.phase)-s.heading)*dt*(2+9*fullness);
   s.roll+=(1.28+.11*Math.cos(s.phase)-s.roll)*dt*5
 }
 function step(s){
   const oldY=s.y,oldFY=s.fy;
   s.t+=dt;s.age+=dt;s.message=Math.max(0,s.message-dt);
   if(s.inside)contain(s);else free(s);
   s.phase+=dt*(8+14*s.speed);
   if(s.state==='ready'){
     s.aimX=.021*Math.sin(s.t*1.7);s.aimZ=.356+.017*Math.sin(2.02*s.t)
   }
   const down=s.state==='down',lifting=s.state==='lift',under=s.y<0;
   const ballast=s.d===.8?.81:1,k=(down?198:64)*ballast;
   const damping=2*Math.sqrt(k)*(under?.83:.69);
   s.vx+=dt*(k*(s.aimX-s.x)-damping*s.vx);
   s.vz+=dt*(k*(s.aimZ-s.z)-damping*s.vz);
   const v=Math.hypot(s.vx,s.vz),cap=down?2.05*ballast:1.95;
   if(v>cap){s.vx*=cap/v;s.vz*=cap/v}
   s.x+=dt*s.vx;s.z+=dt*s.vz;
   if(down){
     s.vy+=dt*((-.199-s.y)*145-s.vy*21);s.vy=Math.max(s.vy,-.98);
   }else if(lifting||s.inside){
     const goal=s.inside?depth(s)+.206:.17;
     s.vy+=dt*(Math.min((goal-s.y)*6,s.load?.69:1.17)-s.vy)*26
   }else s.vy+=dt*((.041+.008*Math.sin(s.t*3)-s.y)*69-s.vy*14);
   s.y+=dt*s.vy;
   if(oldY>=0&&s.y<0)fire(s,'splash');
   if(down&&s.y<s.fy-s.length*.11)s.submerged=true;
   if(lifting&&s.submerged&&oldY<oldFY&&s.y>=s.fy){
     const c=clearance(s);
     if(c.margin>=0){
       s.inside=true;s.state='carry';s.age=0;s.riseTime=s.t;fire(s,'rim')
     }else{
       s.rebounded=true;
       if(c.margin>-.155){
         const len=Math.max(.04,Math.hypot(c.ox,c.oz));
         s.fvx+=.42*c.ox/len;s.fvz+=.42*c.oz/len;s.fvy=.16;
         fire(s,'deflect',s.fx,s.fz)
       }
     }
   }
   if(oldY<0&&s.y>=0)fire(s,'surface');
   if(s.state==='lift'&&s.y>.085){
     s.reason=!s.submerged?'deep':s.length+.01>=s.d?'wide':s.rebounded?'rim':'track';
     s.state='ready';s.message=1.7;s.age=0;fire(s,'miss')
   }
   if(s.state==='carry'&&s.fy>.071&&s.load>.18){
     s.state='won';s.winTime=s.t-s.first;s.age=0;fire(s,'land')
   }
 }
 function frames(s,n){for(let i=0;i<n;i++)step(s);return s}
 return {dt,clamp,smooth,sizes,create,start,move,release,setSize,depth,clearance,step,frames}
})();
if(typeof module!=='undefined')module.exports=Tamo;
