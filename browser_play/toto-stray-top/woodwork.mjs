import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';
import {BAND,BAND_WIDTH} from './physics.mjs';
const {PI,cos,sin}=Math;
export function mesh(parent,g,m,x=0,y=0,z=0){
 const obj=new T.Mesh(g,m);parent.add(obj);obj.position.set(x,y,z);obj.castShadow=obj.receiveShadow=true;return obj
}
export function mapped(image){
 const t=new T.Texture(image);t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;t.anisotropy=4;return t
}
export function pbr(color,roughness=.6,extra={}){return new T.MeshStandardMaterial({color,roughness,...extra})}
function ringPaint(wood,variant){
 const paint=document.createElement('canvas'),n=paint.width=paint.height=1024,c=paint.getContext('2d');
 c.drawImage(wood,0,0,n,n);
 const palette=[['#b51608','#083e3b','#271810','#e9460b'],['#cf7110','#73200e','#231620','#ffdf60'],['#2038a0','#16739c','#150d36','#73dcfd']][variant];
 c.translate(512,512);c.scale(420,420);
 for(const [r,width,key] of [[.84,.008,2],[BAND,BAND_WIDTH,0],[.659,.098,1],[.46,.072,2],[.382,.075,0],[.285,.051,1],[.206,.009,2],[.81,.007,3],[.559,.004,0]]){
  c.globalAlpha=.982;c.strokeStyle=palette[key];c.beginPath();c.lineWidth=width;c.arc(0,0,r,0,2*PI);c.stroke()
 }
 c.globalCompositeOperation='overlay';c.globalAlpha=.36;c.drawImage(wood,-512/420,-512/420,1024/420,1024/420);
 return mapped(paint)
}
export function lathe(root,outline,material){
 return mesh(root,new T.LatheGeometry(outline.map(p=>new T.Vector2(...p)),64),material)
}
// All rim vertices come from the live tool path, including the underside and bevels.
// UVs are planar on top, so sanding into a stripe removes it instead of shrinking it.
export function makeTop(scene,wood,woodMap,n,foe=false){
 const root=new T.Group();scene.add(root);
 const grain=pbr(0xe7b377,.48,{map:woodMap,bumpMap:woodMap,bumpScale:.008});
 const red=pbr(0xc01e0b,.24),gold=pbr(0xffbc2b,.24,{metalness:.34}),jade=pbr(0x114443,.36),dark=pbr(0x2d1d15,.51),blue=pbr(0x113487,.25);
 const plain=pbr(0xffebc7,.42,{map:woodMap,bumpMap:woodMap,bumpScale:.009});
 const paints=(foe?[2]:[0,1]).map(i=>pbr(0xfffaf5,.37,{map:ringPaint(wood,i),bumpMap:woodMap,bumpScale:.013}));
 const profile=[
  // nominal radial scale, height, fixed radius offset, material of the next band
  [0,.08,.056,2],[0,.133,.073,2],[0,.171,.11,1],[.42,.34,0,1],[.59,.438,0,4],
  [.72,.53,0,3],[.79,.575,0,1],[.93,.665,0,2],[.97,.726,0,3],[1,.79,0,3],
  [1,.855,0,1],[1,.959,0,1],[1,.99,-.008,1],[1,1.016,-.036,0],
  [.84,1.031,0,0],[.62,1.047,0,0],[.36,1.062,0,0],[0,1.069,.098,0]];
 const geo=new T.BufferGeometry(),a=new Float32Array(profile.length*n*3),uv=new Float32Array(profile.length*n*2);
 const I=[];
 for(let j=0;j<profile.length-1;j++){
  const start=I.length;
  for(let i=0;i<n;i++){
   const k=i+j*n,next=(i+1)%n+j*n;
   I.push(k,k+n,next,next,k+n,next+n)
  }
  geo.addGroup(start,I.length-start,profile[j][3])
 }
 geo.setIndex(I);geo.setAttribute('position',new T.BufferAttribute(a,3).setUsage(T.DynamicDrawUsage));geo.setAttribute('uv',new T.BufferAttribute(uv,2).setUsage(T.DynamicDrawUsage));
 const body=mesh(root,geo,[paints[0],plain,dark,foe?blue:red,foe?blue:jade]);
 body.frustumCulled=false;
 const spindle=lathe(root,[[.038,.02],[.048,.038],[.055,.087],[.052,.19],[.112,.30],[.156,1.02],[.169,1.092],[.157,1.121],[.104,1.136],[.093,1.24],[.096,1.465],[.105,1.51],[.137,1.55],[.141,1.61],[.129,1.655],[.092,1.675],[0,1.675]],grain);
 const cap=lathe(root,[[.098,1.667],[.09,1.682],[.065,1.69],[0,1.695]],foe?blue:red);
 const collar=lathe(root,[[.109,1.119],[.116,1.126],[.117,1.155],[.099,1.158]],foe?blue:jade);
 const tip=lathe(root,[[0,.002],[.022,.005],[.042,.023],[.043,.116]],pbr(0x3c3030,.25,{metalness:.3}));
 function update(radii,special){
  body.material[0]=paints[special&&!foe?1:0];
  body.material[3]=cap.material=special?gold:foe?blue:red;
  body.material[4]=collar.material=special?red:foe?blue:jade;
  for(let i=0;i<n;i++){
   const theta=2*PI*i/n,c=cos(theta),s=sin(theta);
   for(let j=0;j<profile.length;j++){
    const [scale,y,margin]=profile[j],r=scale*radii[i]+margin;
    const k=i+j*n;
    a[k*3]=r*c;a[k*3+1]=y;a[k*3+2]=r*s;
    uv[k*2]=.5+r*c*420/1024;uv[k*2+1]=.5-r*s*420/1024
   }
  }
  geo.attributes.position.needsUpdate=geo.attributes.uv.needsUpdate=true;
  geo.computeVertexNormals()
 }
 function pose({x,y,z,spin,tiltX,tiltZ}){
  root.position.set(x,y,z);root.rotation.set(tiltX,spin,tiltZ,'ZXY')
 }
 return {root,pose,update}
}
function curlGeometry(){
 const a=[],uv=[],idx=[];
 for(let i=0;i<=29;i++){
  const t=i*.36,r=.025+.007*i;
  for(const side of [-1,1]){
   a.push(r*cos(t),.22+r*sin(t),.2*i/29+side*.074);
   uv.push(i/29,side<0?.2:.55)
  }
  if(i)idx.push(2*i-2,2*i-1,2*i,2*i,2*i-1,2*i+1)
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g
}
export function shavings(scene,wood){
 const root=new T.Group();scene.add(root);
 const ribbon=curlGeometry(),chip=new T.BoxGeometry(.13,.023,.06);
 const m=pbr(0xffdec0,.5,{map:wood,side:T.DoubleSide});
 const red=pbr(0xc51c0f,.39,{side:T.DoubleSide}),gold=pbr(0xffad00,.29,{side:T.DoubleSide});
 const group=Array.from({length:45},(_,i)=>{
  const obj=mesh(root,i%5===0?ribbon:chip,m);obj.visible=false;return obj
 });
 let index=0;
 function scatter(p,time,paint=false,special=false){
  const a=Math.atan2(p.z,p.x);
  for(let k=0;k<2;k++){
   const o=group[index++%group.length],seed=index*32.44;
   o.material=paint?(special?gold:red):m;
   const angle=a+.92*sin(seed);
   o.userData={t:time,x:p.x,z:p.z,angle,seed};o.visible=true;
   o.scale.setScalar(.25+.27*(1+sin(seed*.71)))
  }
 }
 function update(time,fade){
  root.visible=fade<1;if(!root.visible)return;
  root.scale.setScalar(1-.015*fade);
  for(const obj of group){
   if(!obj.visible)continue;
   const {t,angle,x,z,seed}=obj.userData,u=Math.min(.585,Math.max(0,time-t));
   const dist=(1.04+.48*cos(seed*.66))*u;
   obj.position.set(x+dist*cos(angle),Math.max(.026,1.02+1.6*u-6.1*u*u)-fade*.5,z+dist*sin(angle));
   obj.rotation.set(.23*sin(seed+u*22),angle+u*14,u<.56?u*11:0);
  }
 }
 const decor=[];
 for(const [x,z,s,a] of [[1,.83,.84,-.8],[.88,1.08,.46,.43],[1.26,.64,.48,-.1],[-1.16,.57,.34,2.7]]){
  const o=mesh(root,ribbon,m,x,0,z);o.scale.setScalar(s);o.rotation.y=a;decor.push(o)
 }
 function clear(){index=0;for(const obj of group)obj.visible=false}
 return {scatter,update,clear,root}
}
