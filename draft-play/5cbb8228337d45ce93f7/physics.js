'use strict';
// Lengths are decimetres to share units with the cabinet meshes, masses kg, times s.
// Only the empty XY gantry is kinematic. The hoist, two arms and prize are dynamic.
const Prize=(()=>{
 const R=typeof module!=='undefined'?require('./rapier.js'):RAPIER;
 const {abs,min,max,cos,sin,PI,atan2,hypot,round}=Math;
 const vec=(x=0,y=0,z=0)=>({x,y,z}),rz=a=>({x:0,y:0,z:sin(a/2),w:cos(a/2)});
 const clamp=(x,a=0,b=1)=>min(b,max(a,x)),smooth=t=>(t=clamp(t),t*t*(3-2*t)),mix=(a,b,t)=>a+(b-a)*t;
 const hz=180,dt=1/hz,g=98.1,top=6.52,home=[-1.78,1.5],limit=[1.78,-1.55],speed=[1.56,-1.36];
 const hinge=[.602,-.316],armShape=[[0,0],[.742,-.856],[.417,-2.028],[.034,-2.262]];
 const lip=[1.453,1.418];
 const open=.292,park=.093,close=-.132;
 const defaults={x:.94,z:.58,heading:-.048,torque:14,friction:.68,bed:.57,pad:.72,lower:3.035,roll:2.18};
 let promise;
 const init=()=>promise||=R.init();
 const layer=(group,mask)=>(group<<16)|mask;
 const FLOOR=1,TOY=2,JAW=4,HEAD=8,BEAM=16;
 function ellipsoid(a,b,c){
   const pts=[];
   for(let i=0;i<=10;i++)for(let j=0;j<(i===0||i===10?1:18);j++){
     let u=i*PI/10,v=j*PI/9;
     pts.push((a-.023)*sin(u)*cos(v),(b-.023)*cos(u),(c-.023)*sin(u)*sin(v))
   }
   return R.ColliderDesc.roundConvexHull(new Float32Array(pts),.023)
 }
 function ready(options={}){
   const cfg={...defaults,...options};
   const world=new R.World(vec(0,-g)),queue=new R.EventQueue(true);
   world.timestep=dt;world.numSolverIterations=8;world.maxCcdSubsteps=3;
   const B=R.RigidBodyDesc,C=R.ColliderDesc,body=d=>world.createRigidBody(d);
   function block(x,y,z,w,h,d,fr=cfg.bed){
     return world.createCollider(C.cuboid(w/2,h/2,d/2).setTranslation(x,y,z)
       .setFriction(fr).setRestitution(.045).setCollisionGroups(layer(FLOOR,TOY|JAW)))
   }
   // Split floor at the front-left opening, solid walls and four narrow ledges.
   block(0,-.25,-1.46,7,.5,3.08);
   block(1.585,-.25,1.54,3.83,.5,2.92);
   block(-3.37,-.25,1.54,.28,.5,2.92);
   block(-1.78,-.25,2.97,2.92,.5,.10);
   for(const i of [-1,1]){
     block(3.56*i,2.3,0,.14,5.9,6.4,.38);block(0,2.3,3.07*i,7.2,5.9,.14,.38);
     for(const k of [0,1]){
       const x=home[0]+(k?i*lip[0]:0),z=home[1]+(k?0:i*lip[1]);
       block(x,-1.89,z,k?.124:3.02,3.96,k?2.96:.124,.23)
     }
   }
   block(0,3.29,-2.655,6.83,.064,.77);
   block(home[0],-3.82,home[1],2.82,.28,2.64);
   // The beam lies well below the lip. Only a falling prize in the shaft can trip it.
   const sensor=world.createCollider(C.cuboid(1.362,.044,1.34).setTranslation(home[0],-2.86,home[1])
     .setSensor(true).setCollisionGroups(layer(BEAM,TOY)).setActiveEvents(R.ActiveEvents.COLLISION_EVENTS));
   const toy=body(B.dynamic().setTranslation(cfg.x,.062,cfg.z)
     .setRotation({x:0,y:sin(cfg.heading/2),z:0,w:cos(cfg.heading/2)})
     .setLinearDamping(.32).setAngularDamping(cfg.roll).setCcdEnabled(true));
   // Compound inertia from a weighted belly, two flippers, tail, cap and toppings.
   const pieces=new Set();
   function part(desc,x,y,z,mass,fr=cfg.friction,angle=0){
     const c=world.createCollider(desc.setMass(mass).setTranslation(x,y,z).setRotation(rz(angle))
        .setFriction(fr).setRestitution(.065).setCollisionGroups(layer(TOY,FLOOR|JAW|HEAD|BEAM)),toy);
     pieces.add(c.handle)
   }
   part(ellipsoid(1.024,.927,.89),0,.938,0,.115);
   part(ellipsoid(.757,.411,.67),0,.392,0,.058);
   part(ellipsoid(.948,.431,.838),0,1.466,0,.034,.43,-.095);
   part(ellipsoid(.57,.291,.507),0,1.964,0,.013,.58);
   part(C.ball(.172),.24,2.259,.142,.004,.42);
   for(let i of [-1,1]){
     part(ellipsoid(.235,.326,.258),i*.729,.322,.562,.0075,.7,.56*i);
     part(ellipsoid(.228,.161,.356),i*.225,.195,-.925,.0035)
   }
   const carriage=body(B.kinematicPositionBased().setTranslation(home[0],top,home[1]));
   const head=body(B.dynamic().setTranslation(home[0],top,home[1]).setCanSleep(false).setCcdEnabled(true));
   world.createCollider(ellipsoid(.813,.558,.714).setTranslation(0,-.034,0).setMass(.57).setFriction(.385)
     .setCollisionGroups(layer(HEAD,TOY)),head);
   const guide=world.createImpulseJoint(R.JointData.prismatic(vec(),vec(),vec(0,1,0)),carriage,head,true);
   guide.setLimits(-3.8,.007);
   const arms=[],jaws=new Map();
   for(let i of [-1,1]){
     const offset=vec(i*hinge[0],hinge[1],0);
     const arm=body(B.dynamic().setTranslation(home[0]+offset.x,top+offset.y,home[1])
       .setCanSleep(false).setCcdEnabled(true));
     for(let j=0;j<3;j++){
       const [ax,ay]=armShape[j],[bx,by]=armShape[j+1];
       const length=hypot(bx-ax,by-ay),radius=j===2?.035:.036;
       const desc=C.roundCuboid(length/2-radius+.013,[.09,.084,.052][j]-radius,[.115,.11,.142][j]-radius,radius);
       const c=world.createCollider(desc.setTranslation(i*(ax+bx)/2,(ay+by)/2,0).setRotation(rz(atan2(by-ay,i*(bx-ax))))
        .setMass([.028,.029,.016][j]).setFriction(j===2?cfg.pad:.34).setRestitution(.015)
        .setCollisionGroups(layer(JAW,TOY|FLOOR)).setActiveEvents(R.ActiveEvents.COLLISION_EVENTS),arm);
       jaws.set(c.handle,i===-1?1:2)
     }
     const pin=world.createImpulseJoint(R.JointData.revolute(offset,vec(),vec(0,0,1)),head,arm,true);
     pin.setLimits(i===1?-.19:-.337,i===1?.337:.19);
     arms.push({arm,i})
   }
   const s={world,queue,cfg,carriage,head,arms,toy,pieces,jaws,sensor,phase:0,held:false,side:0,time:0,attempts:0,
     x:home[0],z:home[1],cycle:0,won:false,done:false,beamTick:-1,tick:0,touched:0,contacts:new Set(),
     driveY:top,base:top,angle:park,peak:0,firstContact:0,sim:0};
   for(let i=0;i<160;i++)step(s);
   s.start=toy.worldCom();
   return s
 }
 // Force-limited cable servo. A resisting load physically stalls the descent.
 function step(s){
   const {head,arms,carriage,world,queue,contacts,toy}=s;
   s.tick++;
   carriage.setNextKinematicTranslation(vec(s.x,top,s.z));
   const v=head.linvel(),dy=s.driveY-head.translation().y;
   const force=clamp(490*dy+30*(s.vy||0)-30*v.y,-12,75);
   head.resetForces(true);
   head.addForce(vec(0,(.57+2*.073)*g+force),true);
   for(const {arm,i} of arms){
     const q=arm.rotation(),a=2*atan2(q.z,q.w)*i;
     const brake=arm.angvel().z*i;
     // Limited spring torque around a pin. Account for gravity on the long jaw itself.
     const com=arm.worldCom(),weight=.073*g*(com.x-arm.translation().x);
     const cap=s.angle<park?s.cfg.torque:22;
     const tau=clamp((s.angle-a)*115-6.4*brake,-cap,cap);
     arm.resetTorques(true);arm.addTorque(vec(0,0,tau*i+weight),true)
   }
   world.step(queue);
   queue.drainCollisionEvents((a,b,on)=>{
     if(!s.pieces.has(a)&&!s.pieces.has(b))return;
     const other=s.pieces.has(a)?b:a;
     if(other===s.sensor.handle&&on&&!s.won){
       s.won=true;s.beamTick=s.tick;s.event={step:s.tick,turn:s.attempts,at:s.time,com:toy.worldCom(),velocity:toy.linvel()};
       return
     }
     const bit=s.jaws.get(other);if(!bit)return;
     const id=a+':'+b;
     if(on){contacts.add(id);s.touched|=bit;if(!s.firstContact)s.firstContact=s.tick}
     else contacts.delete(id)
   });
   s.peak=max(s.peak,toy.worldCom().y);
 }
 function press(s,axis){
   if(axis!==s.phase||s.held||s.won||axis>1||s.done)return false;
   s.held=true;s.heldTicks=0;s.fraction=0;return true
 }
 function release(s){
   if(!s.held)return false;
   s.held=false;s.phase++;s.fraction=0;
   if(s.phase===2){
     s.attempts++;s.cycle=0;s.time=0;s.ax=s.x;s.az=s.z;s.touched=0;s.firstContact=0;
     s.start=s.toy.worldCom();s.peak=s.start.y;s.bottom=null
   }
   return true
 }
 function run(s){
   if(s.phase<2){
     if(!s.held)return;
     s.heldTicks++;
     if(s.phase===0)s.x=min(limit[0],home[0]+speed[0]*s.heldTicks/hz);
     else s.z=max(limit[1],home[1]+speed[1]*s.heldTicks/hz);
     step(s);return
   }
   if(s.done)return;
   const t=s.time=++s.cycle/hz;
   const seg=(a,b)=>smooth((t-a)/(b-a)),travel=seg(3.19,4.78);
   s.x=mix(s.ax,home[0],travel);s.z=mix(s.az,home[1],travel);
   // Identical trajectory for every attempt, loaded or empty.
   const old=s.driveY;
   let down=mix(top,s.cfg.lower,seg(.15,1.46));
   if(t<1.54&&s.bottom===null&&s.head.translation().y-down>.096)s.bottom=s.head.translation().y;
   const low=s.bottom??s.cfg.lower;
   s.driveY=t<1.54?(s.bottom??down):mix(low,top,seg(2.07,3.14));
   s.vy=(s.driveY-old)*hz;
   s.angle=park+(open-park)*seg(.005,.36)+(close-open)*seg(1.51,1.96)+(open-close)*seg(4.86,5.21)+(park-open)*seg(5.32,5.72);
   step(s);
   if((s.won&&s.tick-s.beamTick>=hz*.53)||(t>=5.8&&s.toy.isSleeping())){
     s.done=true;s.stop=s.toy.worldCom()
   }
 }
 function advance(s,dt){
   if(dt<=0||s.done)return;
   if(s.phase===1)s.side=min(1,s.side+dt/.43);
   if(!s.held&&s.phase<2)return;
   s.fraction=(s.fraction||0)+dt*hz;
   let n=Math.floor(s.fraction+1e-8);s.fraction-=n;
   while(n-->0&&!s.done)run(s)
 }
 const pose=s=>{
   const h=s.head.translation(),b=s.toy.translation(),t=s.time;
   return {x:h.x,y:h.y,z:h.z,px:b.x,py:b.y,pz:b.z,q:s.toy.rotation(),
    side:smooth(s.side)*(1-smooth((t-.1)/.57)),zoom:smooth((t-.61)/.86)*(1-smooth((t-2.42)/.7))}
 };
 function next(s){
   if(!s.done||s.won)return false;
   s.phase=0;s.side=s.time=s.cycle=s.fraction=0;s.done=false;s.firstContact=0;s.touched=0;s.peak=s.stop.y;
   return true
 }
 function free(s){s.queue.free();s.world.free()}
 return {init,ready,step,press,release,advance,run,pose,next,free,home,limit,top,hz,dt,speed,clamp,smooth,armShape,hinge,lip}
})();
if(typeof module!=='undefined')module.exports=Prize;
