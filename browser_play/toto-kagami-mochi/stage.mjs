import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';
import {cap,lerp,smooth,TAU,N,cx,cz,field,VIEW,idle,HOLD,animal} from './dough.mjs';
import {paint,mesh,oval,group,satsuma,friend} from './models.mjs';
const {sin,cos,sqrt,max,min,exp,pow,abs,PI}=Math;
function floor(root,tiles){
 const lac=paint(0xb8230e,{shininess:45,specular:0x77463b,side:T.DoubleSide});
 const outer=paint(0x841007,{shininess:68,specular:0x8d6455}),gold=paint(0xefaa3d,{shininess:27,specular:0xffefb6});
 const bowl=mesh(root,new T.LatheGeometry([[0,.017],[1.58,.017],[1.69,.021],[1.78,.055],[1.88,.135],[1.94,.179],[1.969,.183],[1.98,.158],[1.94,.092],[1.835,-.015],[1.73,-.064],[1.6,-.084],[0,-.086]].map(([r,y])=>new T.Vector2(r,y)),144),lac);
 function ring(r,d,y,mat){mesh(root,new T.TorusGeometry(r,d,12,156),mat,0,y,0).rotation.x=PI/2}
 ring(1.942,.026,.178,gold);ring(1.966,.012,.147,gold);ring(1.86,.015,.11,outer);
 ring(1.794,.008,.066,gold);
 const paper=paint(0xfff9fa,{map:tiles[2],bumpMap:tiles[2],bumpScale:.0022});
 for(const [size,y,mat] of [[2.61,.106,lac],[2.564,.116,paper]]){
  const sheet=mesh(root,new T.BoxGeometry(size,.012,size),mat,0,y,0);sheet.rotation.y=PI/4;sheet.castShadow=true
 }
}
function cake(root,texture,upper){
 // Closed rings share seam vertices to avoid a lighting line on the right cheek.
 const rows=30,count=(rows+1)*N,g=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(count*3),3),c=new T.BufferAttribute(new Float32Array(count*3),3),uv=new T.BufferAttribute(new Float32Array(count*2),2),index=[];
 const profile=[];
 for(let j=0;j<=rows;j++){
  const angle=(j/rows-.5)*PI,h=sin(angle);
  const r=pow(max(.000001,cos(angle)),.64)*(1-.04*h);
  profile.push([r,.5+.5*h]);
  for(let i=0;i<N;i++){
   const a=j*N+i,b=j*N+(i+1)%N;
   if(j<rows)index.push(a,a+N,b,b,a+N,b+N);
   uv.setXY(a,.5+.48*cx[i]*r,.5-.48*cz[i]*r);
  }
 }
 g.setAttribute('position',p);g.setAttribute('color',c);g.setAttribute('uv',uv);g.setIndex(index);
 const mat=paint(0xfff9f8,{map:texture,bumpMap:texture,bumpScale:.006,vertexColors:true,shininess:18,specular:0x35302a,side:T.DoubleSide});
 const body=mesh(root,g,mat);body.castShadow=true;body.frustumCulled=false;
 function update(radii,height,pressX,pressZ,load,contact,finger){
  for(let j=0;j<=rows;j++){
   const [rad,h]=profile[j];
   const bottom=upper?.565:.127;
   for(let i=0;i<N;i++){
    const a=N*j+i,r=(upper?radii[i]:1.37)*rad;
    const x=r*cx[i],z=r*cz[i];
    const underside=1-smooth(h*2.55);
    let y=bottom+h*height,shade=1;
    if(upper){
     const d=(x-pressX)**2+(z-pressZ)**2;
     y-=h*load*exp(-d*4.9);
     shade-=.6*contact*exp(-d*13);
     if(finger){
      const f=(x-finger.x)**2+(z-finger.z)**2;
      y-=h*.087*exp(-f*21);shade-=.13*exp(-f*21)
     }
    }else{
     shade-=.5*smooth((radii[i]+.29-r)*2.5)*h;
     y-=.038*h*exp(-rad*rad*3.5)
    }
    shade-=.35*underside;
    p.setXYZ(a,x,y,z);
    c.setXYZ(a,shade,shade*(1-.15*underside),shade*(1-.27*underside))
   }
  }
  p.needsUpdate=c.needsUpdate=true;g.computeVertexNormals()
 }
 return update
}
export function stage(canvas,fx,image,large=false){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
 const world=new T.Scene(),camera=new T.OrthographicCamera(-VIEW/2,VIEW/2,VIEW/2,-VIEW/2,.1,30);
 const key=new T.DirectionalLight(0xfff7ea,2.03);key.position.set(-3.5,6,2);
 key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.018;key.shadow.bias=-.00024;key.shadow.radius=3.1;
 Object.assign(key.shadow.camera,{left:-2.24,right:2.24,bottom:-2.24,top:2.24,near:.1,far:14});
 const back=new T.DirectionalLight(0xfff7ee,1.25);back.position.set(1.5,2,-5);
 world.add(key,back,new T.HemisphereLight(0xfffaff,0xf4b697,1.96));
 const tiles=Array.from({length:4},(_,i)=>{
  const map=new T.Texture(image);map.colorSpace=T.SRGBColorSpace;
  map.offset.set((i%2)*.5+.007,i<2?.507:.007);map.repeat.set(.486,.486);
  map.needsUpdate=true;map.anisotropy=2;return map
 });
 const board=group(world);floor(board,tiles);
 const base=cake(board,tiles[0],false),top=cake(board,tiles[0],true);
 const fruit=satsuma(board,tiles),pets={};
 const c=fx.getContext('2d'),radii=field(()=>1);
 let last=0,previous=null,prevSize=0,prevHeight=0,stale=-1;
 function draw(s){
  const {dough:d,time,still,fall,hit,view,spin,weight}=s;
  const t=still?0:time,done=hit>=0,mode=d.mode;
  const side=large?1024:Math.round(cap(canvas.clientWidth*devicePixelRatio*1.22,490,1120));
  if(prevSize!==side){renderer.setSize(side,side,false);prevSize=side}
  const theta=lerp(lerp(mode?1.015:1.155,.625,view),1.565,s.inspect),center=lerp(idle,mode?.84:.75,view);
  camera.position.set(sin(spin)*cos(theta)*8,center+sin(theta)*8,cos(spin)*cos(theta)*8);
  camera.lookAt(0,center,0);camera.updateMatrixWorld();
  const dt=cap(time-last,0,.09);last=time;
  const change=d!==previous;previous=d;
  const softness=change||still?1:1-exp(-dt*35);
  const wave=done&&!still?sin(hit*19)*exp(-hit*5.8):0;
  const blend=done?(still?1:smooth(hit/.16)):0;
  const spread=1+blend*.038+wave*.157;
  const place=mode?weight:null,load=mode?weight.load:(done?.09:0);
  const px=mode?weight.x:done?d.impact.x*blend:0,pz=mode?weight.z:done?d.impact.z*blend:0;
  const finger=d.active?.changed?{x:cos(d.active.angle)*d.active.r,z:sin(d.active.angle)*d.active.r}:null;
  let delta=0;
  for(let i=0;i<N;i++){
   let target=lerp(sqrt(d.a[i]),done?d.impact.after[i]:1,blend)*spread;
   if(mode&&!done)target+=weight.load*(cx[i]*weight.x+cz[i]*weight.z)*1.55;
   const next=lerp(radii[i],target,softness);
   delta=max(delta,abs(next-radii[i]));radii[i]=next
  }
  const contact=mode?cap(1-weight.hop*(1-blend)*2.1):done?1:smooth(fall);
  const height=.749-wave*.234-blend*.04;
  if(change||delta>.00002||mode||finger||abs(prevHeight-height)>.0001||fall>=0||stale!==d.pressCount){
   base(radii,.61,0,0,0,0,null);top(radii,height,px,pz,load,contact,finger);
   stale=d.pressCount;prevHeight=height
  }
  const ground=.565+height-load;
  fruit.root.visible=!mode&&fall>=0;
  if(fruit.root.visible){
   const arc=done?max(0,sin(hit*16))*.19*exp(-hit*4.2):1.94*(1-fall*fall);
   fruit.root.position.set(px,ground+.273+arc,pz);
   fruit.root.rotation.set(-pz-.16+.18*wave,.15,.24*(1-fall)-px*1.69+wave*.34);
   fruit.leaf.rotation.z=.11+wave*.4+.04*sin(3.15*t)
  }
  if(mode&&!pets[mode])pets[mode]=friend(board,mode);
  for(const [id,pet] of Object.entries(pets))pet.root.visible=+id===mode;
  if(mode){
   const pet=pets[mode];pet.root.scale.setScalar(1.17);pet.root.position.set(px,ground+weight.hop*(1-blend)-.024,pz);
   pet.animate(place,t,theta,still)
  }
  renderer.render(world,camera);
  c.clearRect(0,0,1024,1024);c.save();
  const scale=1024/VIEW;
  c.translate(512,512-scale*(HOLD-idle)*cos(theta));
  if(fall<0){
   c.save();c.scale(1,sin(theta));c.lineCap='round';
   c.beginPath();c.arc(0,0,scale,0,TAU);
   c.setLineDash([14,13]);c.strokeStyle='#fff7e9c9';c.lineWidth=8;c.stroke();c.strokeStyle='#dc4628ca';c.lineWidth=5.4;c.stroke();
   c.restore();
   const a=d.active;
   if(a){
    c.save();c.translate(a.r*cos(a.angle)*scale,a.r*sin(a.angle)*sin(theta)*scale);
    c.beginPath();c.arc(0,0,37,0,TAU);c.fillStyle='#ff9d5535';c.fill();c.lineWidth=6;c.strokeStyle='#fff9ed';c.stroke();
    c.restore()
   }
   if(!d.pressCount&&!a&&!s.hideHint){
    let m=0;for(let j=1;j<N;j++)if(radii[j]>radii[m])m=j;
    const phase=still?.5:.5+.5*cos(time*3.8),u=(radii[m]+.125+.115*phase)*scale;
    c.save();c.translate(u*cx[m],u*cz[m]*sin(theta));c.rotate(Math.atan2(cz[m]*sin(theta),cx[m]));
    c.beginPath();c.moveTo(24,-23);c.lineTo(-4,0);c.lineTo(24,23);
    c.lineJoin='round';c.lineCap='round';c.shadowBlur=10;c.shadowColor='#5e130f77';c.strokeStyle='#fff9e3';c.lineWidth=28;c.stroke();
    c.shadowBlur=0;c.strokeStyle='#df3b16';c.lineWidth=15;c.stroke();c.restore()
   }
   if(!still&&s.puff&&time-s.puff.t<.43){
    const {x,z,t:stamp}=s.puff,f=(time-stamp)/.43;
    c.globalAlpha=1-f;c.fillStyle='#fffef1';
    for(let i=0;i<14;i++){
     const k=i*2.4,v=22+f*(50+19*sin(17*i));
     c.beginPath();c.arc(scale*x+v*cos(k),scale*z*sin(theta)+v*sin(k)-78*f+70*f*f,1+(i%5),0,TAU);c.fill()
    }
   }
  }else if(done&&!still&&hit<1.55){
   c.translate(0,66);
   for(let i=0;i<22;i++){
    const f=cap((hit-i%5*.035)/1.19),k=i*TAU/22,r=210+202*f;
    c.save();c.translate(cos(k)*r,r*.69*sin(k)-127*f+193*f*f);
    c.rotate(f*6.2+i);c.scale(1.2*sin(f*PI),sin(f*PI)*(.15+abs(cos(i+f*10))));
    c.fillStyle=['#ffca43','#fff6c8','#f0522d'][i%3];
    c.fillRect(-9,-14,18,28);c.restore()
   }
  }
  c.restore()
 }
 return draw
}
