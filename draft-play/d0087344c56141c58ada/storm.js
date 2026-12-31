'use strict';
// The gust first carries leaves across the street. Their curved wakes are
// behind the actors, so the direction remains legible even without colour.
function rainStorm(T,scene){
 const {sin,cos,PI,abs,min,max}=Math,clamp=x=>min(1,max(0,x));
 const verts=[],rgb=[],idx=[];
 // Folded blade with a pale raised midrib, a bent tip and a narrow stalk.
 for(let j=0;j<=12;j++){
   const u=j/12,w=.22*Math.pow(sin(PI*u),.79)*(1.13-.31*u);
   for(let i=0;i<4;i++){
     const edge=i===0||i===3;
     const y=edge?(i?1:-1)*w:(i===1?-.009:.009)*(1-u);
     verts.push(u-.5,y+.05*sin(4*u),.094*sin(4.9*u)-.39*abs(y)+y*(u-.4)*.6);
     const f=edge?(i?.62:.4):1;
     rgb.push(f,f,.89*f);
     if(j&&i){const n=4*j+i;idx.push(n-5,n-1,n-4,n-4,n-1,n)}
   }
 }
 const stem=verts.length/3;
 verts.push(-.49,-.012,0,-.49,.01,0,-.64,-.006,-.015,-.64,-.023,-.015);
 for(let i=0;i<4;i++)rgb.push(.54,.37,.18);
 idx.push(stem,stem+1,stem+2,stem,stem+2,stem+3);
 const blade=new T.BufferGeometry();
 blade.setAttribute('position',new T.Float32BufferAttribute(verts,3));
 blade.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 blade.setIndex(idx);blade.computeVertexNormals();
 // [screen height in world units, depth, phase, frequency, length, flutter, colour]
 // Only the low and the high tracks may cross in front of the walkers.
 const paths=[
   [.88,-.48,.02,.86,.092,.098,0xffd544],
   [.59,-.29,.41,.79,.101,.084,0xa3e34e],
   [1.03,-.62,.74,.91,.079,.074,0x98ee58],
   [.24,-.45,.16,.96,.073,.067,0xeccd3e],
   [.36,.51,.68,.99,.112,.089,0xaceb50],
   [1.35,.61,.33,1.09,.094,.052,0xffdc55]
 ];
 const leaves=new T.InstancedMesh(blade,new T.MeshPhongMaterial({
   vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,
   shininess:19,specular:0x373421,emissive:0x181702,forceSinglePass:true
 }),paths.length);
 leaves.instanceMatrix.setUsage(T.DynamicDrawUsage);
 paths.forEach((p,i)=>leaves.setColorAt(i,new T.Color(p[6])));
 // Three tapered brush marks, drawn in one pass. They follow the trajectory
 // of the leading leaves and thicken toward the downwind end.
 const segments=32,geometry=new T.BufferGeometry(),indices=[],cols=[];
 const pos=new T.BufferAttribute(new Float32Array(3*(segments+1)*2*3),3).setUsage(T.DynamicDrawUsage);
 for(let i=0;i<3;i++)for(let j=0;j<=segments;j++){
   const alpha=.79*Math.pow(j/segments,.76),n=2*(i*(segments+1)+j);
   cols.push(.72,.945,1,alpha,.72,.945,1,alpha);
   if(j)indices.push(n-2,n,n-1,n-1,n,n+1)
 }
 geometry.setAttribute('position',pos);geometry.setAttribute('color',new T.Float32BufferAttribute(cols,4));
 geometry.setIndex(indices);
 const ink=new T.MeshBasicMaterial({transparent:true,vertexColors:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true});
 const strokes=new T.Mesh(geometry,ink),leaf=new T.Object3D();
 strokes.frustumCulled=leaves.frustumCulled=false;
 strokes.renderOrder=4;leaves.renderOrder=5;
 strokes.visible=leaves.visible=false;scene.add(strokes,leaves);
 function paint(s,product,span,H){
   const b=s.breeze||0,d=b<0?-1:1,gain=clamp((abs(b)-.06)/.49);
   leaves.visible=strokes.visible=!product&&gain>0;
   if(!leaves.visible)return;
   const t=s.time,opacity=gain*gain*(3-2*gain);
   ink.opacity=.88*opacity;leaves.material.opacity=opacity;
   for(let i=0;i<paths.length;i++){
     const [y0,z0,start,rate,size,amp]=paths[i];
     const cycle=(start+t*rate)%1,u=cycle*1.6-.63;
     const offset=i*2.7+.54*sin(t*3+i),z=z0+.066*sin(6*t+i);
     const arc=x=>y0+amp*(.82*sin(x*8.8+offset)+.18*cos(x*19+offset));
     const slope=Math.atan((arc(u+.01)-arc(u-.01))/(.02*span));
     leaf.position.set(d*u*span,arc(u)+.129*z,z);
     leaf.rotation.set(t*(6+i*.8)+i*3,.57*sin(t*6.5+i),d*slope+(d<0?PI:0)+.29*sin(11*t+i),'ZYX');
     leaf.scale.setScalar(size*(.91+.09*gain));leaf.updateMatrix();leaves.setMatrixAt(i,leaf.matrix);
     if(i>=3)continue;
     for(let j=0;j<=segments;j++){
       const f=j/segments,r=u-.04-(1-f)*(.29+.052*i);
       const n=2*(i*(segments+1)+j),y=arc(r)+.129*z;
       const radius=(.0036+.0019*gain)*Math.pow(sin(PI*f),.48)*(.65+.7*f);
       pos.setXYZ(n,d*r*span,y-radius,z);pos.setXYZ(n+1,d*r*span,y+radius,z)
     }
   }
   pos.needsUpdate=true;leaves.instanceMatrix.needsUpdate=true
 }
 return {paint}
}
