'use strict';
// All dimensions are in stage units. Local y is always the tool or food axis.
function makeGarnish(T){
 const {sin,cos,PI,pow,max,min,abs}=Math,tau=2*PI;
 const sat=x=>min(1,max(x,0)),smooth=x=>(x=sat(x),x*x*(3-2*x));
 const rgb=h=>new T.Color(h);
 const material=(color,roughness=.45,extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});
 const group=()=>new T.Group();
 function add(parent,geometry,mat,x=0,y=0,z=0){
  const part=new T.Mesh(geometry,mat);
  part.position.set(x,y,z);part.receiveShadow=true;part.castShadow=true;
  parent.add(part);return part
 }
 // Shared vertices at the seam keep the polished highlights continuous.
 function surface(parent,mat,n,m,wrap,sample){
  const geo=new T.BufferGeometry(),cols=wrap?n:n+1,count=(m+1)*cols;
  const xyz=new T.BufferAttribute(new Float32Array(3*count),3);
  const dye=new T.BufferAttribute(new Float32Array(3*count),3);
  const faces=[];
  for(let j=0;j<=m;j++)for(let i=0;i<cols;i++){
   const k=j*cols+i;
   if(sample){
    const [x,y,z,c]=sample(i/n,j/m,i,j);
    xyz.setXYZ(k,x,y,z);dye.setXYZ(k,c.r,c.g,c.b)
   }
   if(j<m&&i<n){
    const b=j*cols+(i+1)%cols;
    faces.push(k,k+cols,b,b,k+cols,b+cols)
   }
  }
  geo.setAttribute('position',xyz);geo.setAttribute('color',dye);geo.setIndex(faces);
  if(sample)geo.computeVertexNormals();
  return add(parent,geo,mat)
 }
 // Sweep an eight-tooth star nozzle around the pastry. The amount advances
 // along the path rather than changing the scale of a stack of identical rings.
 function cream(){
  const root=group(),n=40,m=168;
  const frosting=material(0xffffff,.39,{vertexColors:true,side:T.DoubleSide,emissive:0x322715});
  const coil=surface(root,frosting,n,m,true);
  const geo=coil.geometry,{position:p,color:c}=geo.attributes;
  p.setUsage(T.DynamicDrawUsage);c.setUsage(T.DynamicDrawUsage);
  coil.frustumCulled=false;
  const core=add(root,new T.SphereGeometry(1,36,18),material(0xffe6ae,.5,{emissive:0x38210d}));
  const sides=Array.from({length:n},(_,i)=>({a:tau*i/n,x:cos(tau*i/n),y:sin(tau*i/n)}));
  let oldW,oldH,oldG,tip;
  function update({width:w,height:h,amount:g}){
   if(w===oldW&&h===oldH&&g===oldG)return tip;
   oldW=w;oldH=h;oldG=g;
   root.visible=w>0&&h>0&&g>0;
   if(!root.visible)return tip={x:0,y:0,z:0};
   const turns=.48+g*.027;
   const pitch=h/(turns+.92),half=.82*pitch;
   const spread=smooth(turns/1.35);
   core.scale.set(w*(.435-.045*spread),h*.456,w*.82*(.435-.045*spread));
   core.position.y=h*.458;
   for(let j=0;j<=m;j++){
    const u=j/m,q=turns*u,rem=turns-q;
    const end=smooth(1-rem/.34),start=smooth(q/.15);
    const phase=-tau*q+2.18,ca=cos(phase),sa=sin(phase);
    const r=w*(.255+.029*spread-.026*u+.005*sin(phase*3+.45))*
     (.25+.75*smooth(q/.4))*(1-.38*end);
    const rise=pitch*(.44+q+(.082*sin(phase*2+.55)+.039*sin(phase*3+.47))*(1-end)+.48*end);
    const thickness=start*(1-end);
    const radius=(.228-.018*spread+.019*(1-u))*w*thickness;
    const twist=phase*2.95+.77*sin(phase*.83);
    const ao=.79+.21*smooth(q/.55);
    for(let i=0;i<n;i++){
     const s=sides[i];
     const ridge=.5+.5*cos(8*s.a+twist);
     const flute=.78+.255*pow(ridge,.69);
     const d=(r+radius*s.x*flute)*(1+.024*sin(phase*5+u)+.049*sin(phase*3+u*2.9));
     const y=rise+half*thickness*s.y*flute;
     const k=j*n+i;
     p.setXYZ(k,d*ca,max(0,y),d*.82*sa);
     const light=(.76+.24*ridge)*ao*(.89+.11*s.y);
     c.setXYZ(k,1.12*light,.855*light,.51*light)
    }
    if(j===m)tip={x:r*ca,y:rise,z:r*.82*sa}
   }
   p.needsUpdate=c.needsUpdate=true;geo.computeVertexNormals();
   geo.boundingBox=geo.boundingSphere=null;
   return tip
  }
  return {root,update}
 }
 function ring(parent,mat,y,r,wire){
  const t=add(parent,new T.TorusGeometry(r,wire,8,60),mat,0,y);
  t.rotation.x=PI/2;return t
 }
 function makeBag(){
  const b=group();
  // Alternating warm/cool strips emulate the reflections of a studio window in steel.
  const steel=material(0xffffff,.23,{metalness:.24,vertexColors:true,side:T.DoubleSide});
  const lip=material(0xd1d8dc,.23,{metalness:.35});
  const metal=(y0,h,r0,r1,tooth=false)=>surface(b,steel,96,8,true,(u,v)=>{
   const a=u*tau,k=cos(a*8),y=y0+v*h+(tooth?8*(1-k)*(1-v):0);
   const r=r0+(r1-r0)*v+(tooth?2.4*k*(1-v):0);
   const reflection=.49+.23*cos(6*a)+.17*sin(9*a)+.49*pow(max(0,cos(4*a-.52)),14);
   return [r*cos(a),y,r*sin(a),rgb(0xe1eeff).multiplyScalar(reflection)]
  });
  metal(0,105,20,47,true);
  metal(104,34,47,54);ring(b,lip,104,47,2);ring(b,lip,132,53,2.6);
  add(b,new T.CylinderGeometry(19,17,2,32),material(0x523c2a),0,10);
  const seal=material(0xc43827,.42),gold=material(0xf0b451,.29,{metalness:.22});
  const satin=material(0xffffff,.39,{vertexColors:true,side:T.DoubleSide});
  const profile=[[126,51],[142,55],[211,70],[320,91],[413,108],[475,115],[500,108],[529,86],[562,40],[577,35],[590,41],[630,73],[650,80]];
  surface(b,satin,80,80,true,(u,v)=>{
   const a=tau*u,y=126+524*v;
   let i=1;while(i<profile.length-1&&profile[i][0]<y)i++;
   const [y0,r0]=profile[i-1],[y1,r1]=profile[i];
   const pinch=smooth((y-460)/97),rim=smooth((y-604)/46);
   const pleat=sin(11*a+y*.008+1.7*sin(a*3+v))+.44*cos(17*a-y*.023)+.31*sin(7*a);
   const wrinkle=pow(max(0,cos(13*a+.011*y+sin(y*.034+4*a)*.52)),5);
   const r=r0+(r1-r0)*(y-y0)/(y1-y0)+(1.5+pinch*4.1+rim*6)*pleat-(1.8+pinch*4)*wrinkle;
   const val=.98-(.095+.18*pinch)*wrinkle+.037*pleat;
   return [r*cos(a),y+rim*(11*cos(a*3)+3*sin(7*a)),r*sin(a),rgb(0xffefd0).multiplyScalar(val)]
  });
  ring(b,gold,151,58,2.5);ring(b,seal,163,60,6);ring(b,gold,175,63,1.6);
  for(let i=0;i<3;i++)ring(b,seal,565+7*i,43,6.5);
  return b
 }
 const leafMat=material(0xffffff,.48,{vertexColors:true,side:T.DoubleSide,emissive:0x071500});
 function herb(parent,origin,angle,length,width,lift,curl,mint){
  const leaf=group();parent.add(leaf);leaf.position.copy(origin);leaf.rotation.y=angle;
  const dark=rgb(mint?0x1d7834:0x387622),light=rgb(mint?0x93c247:0x94ac27);
  surface(leaf,leafMat,mint?14:6,mint?36:9,false,(u,v)=>{
   const s=2*u-1,edge=abs(s),base=sin(PI*v);
   const tooth=mint ? .06*cos(v*tau*12) : 0;
   const w=width*pow(max(.0001,base),mint ? .71 : .83)*(1-.24*v+tooth);
   const vein=pow(max(0,cos((v-edge*.13)*tau*6)),5);
   const color=dark.clone().lerp(light,min(1,(s===0 ? .77 : .07)+vein*.32+edge*.17+.11*v));
   const y=lift*v+curl*base+(1-edge)*width*.25*base+.83*vein+2.4*s*v;
   return [s*w,y,v*length,color]
  });
  return leaf
 }
 function berry(){
  const b=group();
  // Seed recesses are cut into the fruit surface. The raised achenes share a draw call.
  const seedRows=[],seeds=[];
  const radius=t=>50*pow(max(.0001,sin(t*PI)),.48)*(.60+.75*t);
  for(let i=0;i<10;i++){
   const v=.095+i*.089,r=radius(v),count=Math.round(r*.45);
   const offset=.27*i;
   seedRows.push({v,r,count,offset});
   for(let k=0;k<count;k++)seeds.push([v,tau*k/count+offset,r])
  }
  const red=rgb(0xf22416),pink=rgb(0xff632e),plum=rgb(0xbd0a0e);
  const skin=material(0xffffff,.29,{vertexColors:true,emissive:0x280300});
  surface(b,skin,88,72,true,(u,v)=>{
   const a=tau*u;let pit=0;
   for(const row of seedRows){
    const dy=(v-row.v)*110;
    if(abs(dy)>6)continue;
    const rat=(a-row.offset)*row.count/tau;
    const dx=(rat-Math.round(rat))*tau*row.r/row.count;
    pit+=Math.exp(-dx*dx*.21-dy*dy*.088)
   }
   const col=plum.clone().lerp(red,.6+.32*sin(PI*v)+.08*sin(a*5+v*7));
   col.lerp(pink,smooth((v-.76)/.24)*.70).multiplyScalar(1-.32*pit);
   const r=radius(v)*(1+.016*cos(a*3+v*.9))-2.05*pit;
   return [r*cos(a),v*110,r*sin(a),col]
  });
  const spots=new T.InstancedMesh(new T.SphereGeometry(1,6,4),material(0xffbe56,.38),seeds.length);
  const dummy=new T.Object3D();
  seeds.forEach(([v,a,r],i)=>{
   const d=r*(1+.016*cos(a*3+v*.9))-.98;
   dummy.position.set(d*cos(a),v*110,d*sin(a));
   dummy.rotation.set(-Math.atan((radius(v+.01)-radius(v-.01))/2.2),PI/2-a,.23*sin(7*a),'YXZ');
   dummy.scale.set(.98,2.1,1.06);dummy.updateMatrix();spots.setMatrixAt(i,dummy.matrix)
  });
  b.add(spots);
  for(let i=0;i<7;i++)herb(b,new T.Vector3(0,109,0),tau*i/7,35+5*sin(i*5),12,-9+4*cos(i*3),7,false);
  add(b,new T.CylinderGeometry(2.4,4,15,8),material(0x619537),0,115).rotation.z=.19;
  return b
 }
 function chocolate(){
  const b=group(),base=material(0x52271b,.36),cap=material(0x683623,.31);
  function bevel(width,height,x,y,z,thickness,edge,mat){
   const shape=new T.Shape(),w=width*.5-edge,h=height*.5-edge;
   shape.moveTo(-w,-h);shape.lineTo(w,-h);shape.lineTo(w,h);shape.lineTo(-w,h);shape.closePath();
   const block=new T.ExtrudeGeometry(shape,{depth:thickness,bevelEnabled:true,bevelSegments:3,bevelSize:edge,bevelThickness:edge,curveSegments:2});
   add(b,block,mat,x,y,z)
  }
  bevel(100,79,0,39.5,-8,10,2,base);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
   bevel(46,35,-24+i*48,21+j*37,4,2,5,cap);
   bevel(32,21,-24+i*48,21+j*37,11,.5,1.1,base)
  }
  b.rotation.y=-.21;return b
 }
 function mint(){
  const b=group(),zero=new T.Vector3(0,0,0);
  herb(b,zero,1.65,51,18,33,6,true);
  herb(b,zero,-1.55,49,18,27,5,true);
  herb(b,zero,.36,24,22,63,7,true);
  return b
 }
 const models=[];
 function topping(i){
  const original=models[i]??=(i===0?berry():i===1?chocolate():mint());
  return original.clone()
 }
 let originalBag;
 function bag(){return (originalBag??=makeBag()).clone()}
 return {cream,bag,topping}
}
