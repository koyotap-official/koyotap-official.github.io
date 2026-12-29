import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';
import {cap,TAU} from './dough.mjs';
const {cos,sin,pow,PI,sqrt}=Math;
export function group(parent,x=0,y=0,z=0){
 const o=new T.Group();o.position.set(x,y,z);parent.add(o);return o
}
export const paint=(color,opts={})=>new T.MeshPhongMaterial({color,specular:0x272222,shininess:34,...opts});
export function mesh(root,geometry,material,x=0,y=0,z=0){
 const o=new T.Mesh(geometry,material);o.position.set(x,y,z);root.add(o);o.receiveShadow=true;return o
}
const unit=new T.SphereGeometry(1,36,26);
export function oval(root,mat,x,y,z,w,h,d){
 const o=mesh(root,unit,mat,x,y,z);o.scale.set(w,h,d);return o
}
function curved(root,mat,points,width){
 const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
 return mesh(root,new T.TubeGeometry(curve,18,width,7,false),mat)
}
export function param(cols,rows,get){
 const g=new T.BufferGeometry(),points=[],uv=[],idx=[];
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
  const [x,y,z,u=i/cols,v=j/rows]=get(i/cols,j/rows);
  points.push(x,y,z);uv.push(u,v);
  if(i<cols&&j<rows){
   const a=j*(cols+1)+i,b=a+cols+1;idx.push(a,b,a+1,a+1,b,b+1)
  }
 }
 g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g
}
export function satsuma(container,tiles){
 const root=group(container);
 const skin=paint(0xffab76,{map:tiles[1],bumpMap:tiles[1],bumpScale:.006,shininess:25,specular:0x473526,side:T.DoubleSide});
 const form=param(96,52,(u,v)=>{
  const a=u*TAU,b=(v-.5)*PI;
  const radius=.368*pow(Math.max(0,cos(b)),.88)*(1+.007*sin(11*a)+.006*sin(5*a));
  return [radius*cos(a),.319*sin(b)-.057*Math.exp(-radius*radius*75)*Math.sign(b),radius*sin(a),u,v]
 });
 const globe=mesh(root,form,skin);globe.castShadow=true;
 const green=paint(0x80922e),bud=paint(0x70531a);
 for(let i=0;i<6;i++){
  const a=i*TAU/6;
  const tip=oval(root,green,.047*cos(a),.287,.047*sin(a),.059,.014,.024);
  tip.rotation.y=-a;tip.rotation.z=.23
 }
 curved(root,bud,[[0,.274,0],[.006,.334,0],[.046,.392,.013]],.021);
 const leaf=group(root,.022,.353,0);
 const blade=paint(0xd6f198,{map:tiles[3],side:T.DoubleSide,shininess:45});
 const shape=(u,v)=>[u*.447,.142*sin(u*2.8)+.06*u+sin(PI*u)*(.042*Math.abs(2*v-1)-.022),sin(PI*u)**.86*(v-.5)*.251+.065*u];
 const panel=mesh(leaf,param(34,13,shape),blade);panel.castShadow=true;
 curved(leaf,green,Array.from({length:12},(_,i)=>shape(i/11,.5)),.0062);
 leaf.rotation.z=.09;leaf.rotation.x=-.55;
 return {root,leaf}
}
// A single batch of tapered strands covers each animal's coat.
function fluff(parent,parts,seed){
 const pos=[],col=[];let s=seed;
 const random=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
 for(const [o,count,len] of parts){
  const {position:p,scale:h,quaternion:q}=o;
  for(let i=0;i<count;i++){
   const y=random()*2-1,a=random()*TAU,d=sqrt(1-y*y);
   const m=new T.Vector3(cos(a)*d,y,sin(a)*d).applyQuaternion(q);
   const base=new T.Vector3(cos(a)*d*h.x,y*h.y,sin(a)*d*h.z).applyQuaternion(q).add(p).addScaledVector(m,-.003);
   const outer=base.clone().addScaledVector(m,len*(.42+random()*.78));outer.y-=.003;
   const w=.0016+random()*.002;
   pos.push(base.x-w,base.y,base.z-w,base.x+w,base.y,base.z+w,outer.x+.005*(random()-.5),outer.y,outer.z);
   const shade=(.8+.25*random())*(.7+.26*m.y+.13*m.z-.17*m.x);
   for(let j=0;j<3;j++){
    const c=o.material.color.clone().multiplyScalar(shade*(j===2?1.32:.93));col.push(c.r,c.g,c.b)
   }
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
 return mesh(parent,geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
}
export function friend(parent,k){
 const root=group(parent),body=group(root),face=group(body,0,.336,.068);
 const chick=k===1,rabbit=k===3;
 const coat=paint(chick?0xffd24b:rabbit?0xfff4e2:0xd78b45);
 const white=paint(chick?0xffeda0:0xfff4df),pink=paint(rabbit?0xffb4ab:0xffb996),beak=paint(0xff8323);
 const pupils=paint(0x27130f,{specular:0x7f755d,shininess:58}),shine=new T.MeshBasicMaterial({color:0xffffff});
 const snout=paint(0x76372c),dark=paint(0x40171a),feet=[],eyes=[],ears=[],wings=[];
 const belly=oval(body,coat,0,.245,0,.296,.27,.246);belly.castShadow=true;
 oval(body,white,0,.245,.092,.242,.248,.197);
 const dome=oval(face,coat,0,.018,0,.334,.291,.293);dome.castShadow=true;
 const tufts=[[dome,6100,.019]];
 for(const sign of [-1,1]){
  const foot=oval(body,chick?beak:pink,sign*.156,.041,.164,.089,.049,.105);feet.push(foot);
  const arm=oval(body,coat,sign*.266,.224,.107,.094,.142,.099);
  arm.rotation.z=.38*sign;wings.push(arm);
  if(!chick)oval(body,white,sign*.205,.162,.212,.078,.057,.069);
  const eye=group(face,sign*(chick?.142:.151),.043,.264);
  const bead=oval(eye,pupils,0,0,0,.045,.054,.034);
  oval(eye,shine,-.013,.018,.03,.012,.012,.008);
  oval(eye,shine,.011,-.014,.031,.005,.005,.004);eyes.push(eye);
  if(!chick){
   const pad=oval(face,white,sign*.12,-.076,.181,.199,.146,.132);
   tufts.push([pad,2100,.014]);
   const ear=group(face,sign*(rabbit?.139:.234),rabbit?.22:.205,-.045);
   const outer=oval(ear,coat,0,rabbit?.155:.034,0,rabbit?.094:.107,rabbit?.246:.107,.073);
   oval(ear,pink,0,rabbit?.179:.038,.045,rabbit?.055:.069,rabbit?.193:.069,.033);
   ear.rotation.z=-sign*(rabbit?.236:.382);ears.push(ear);
   fluff(ear,[[outer,1350,.012]],546+sign)
  }
  oval(face,pink,sign*(chick?.195:.205),-.052,chick?.231:.302,.044,.018,.01);
  if(!chick)curved(face,dark,[[0,-.054,.322],[sign*.012,-.072,.32],[sign*.043,-.087,.32],[sign*.062,-.072,.316]],.0055)
 }
 if(chick){
  oval(face,beak,0,-.051,.303,.081,.029,.067);
  oval(face,beak,0,-.027,.308,.077,.033,.077);
  for(let i=-1;i<=1;i++){
   const hair=oval(face,coat,.03*i,.293,-.03,.035,.088-.016*Math.abs(i),.041);
   hair.rotation.z=-.22-i*.45;tufts.push([hair,360,.013])
  }
 }else{
  oval(face,rabbit?pink:snout,0,-.024,.316,.043,.029,.02);
  if(!rabbit)oval(face,white,0,.172,.164,.069,.136,.033).rotation.x=-.56
 }
 fluff(face,tufts,k*12123);fluff(body,[[belly,3000,.014]],165+k);
 return {root,animate(w,t,tilt,still){
  t=still?0:t;
  body.rotation.set(0,w.turn,w.roll);
  face.rotation.x=-tilt*.72+.048*sin(t*4);
  face.rotation.z=sin(t*1.74)*.093;
  const f=still?1:cap(Math.abs(t%3.63-2.4)*11,.076,1);
  eyes.forEach(eye=>eye.scale.y=f);
  feet.forEach((foot,i)=>{foot.position.y=.04+(chick?.058:.016)*Math.max(0,sin(8*t+i*PI))});
  wings.forEach((wing,i)=>{wing.rotation.z=(i?1:-1)*(.45+(chick?.41:.1)*sin(t*9))});
  ears.forEach((ear,i)=>{ear.rotation.z=(i?1:-1)*((rabbit?-.235:-.39)+.09*sin(4*t+i)-.39*w.hop)})
 }}
}
