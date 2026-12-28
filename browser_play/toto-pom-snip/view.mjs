import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';
import {N,dx,dy,tau,clamp} from './play.mjs';

export function scene(canvas,img){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});
 if(!gl)return flat(canvas,img);
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true,preserveDrawingBuffer:true});
 renderer.setSize(1024,1024,false);
 const world=new T.Scene(),camera=new T.OrthographicCamera(-512,512,512,-512,1,2000);camera.position.z=1110;
 const hemi=new T.HemisphereLight(0xfff9f3,0xffcda7,2.08);
 const sun=new T.DirectionalLight(0xfff9f0,1.35);sun.position.set(-4,5,8);
 const fill=new T.DirectionalLight(0xffe6c8,.48);fill.position.set(2,-1,1);
 world.add(hemi,sun,fill);
 const skin=new T.Texture(img);skin.colorSpace=T.SRGBColorSpace;skin.needsUpdate=true;
 const rings=18,total=N*(rings+1);
 const g=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(total*3),3);
 const uv=new T.BufferAttribute(new Float32Array(total*2),2),idx=[];
 for(let j=1;j<=rings;j++)for(let i=0;i<N;i++){
  const n=j*N+i,m=j*N+(i+1)%N;idx.push(n-N,m,n,m-N,m,n-N);
 }
 g.setIndex(idx);g.setAttribute('position',pos);g.setAttribute('uv',uv);
 const mesh=new T.Mesh(g,new T.MeshLambertMaterial({map:skin,side:T.DoubleSide}));
 world.add(mesh);mesh.frustumCulled=false;
 let previous=null,last=-1,lastPose;
 return (coat,o)=>{
  const update=previous!==coat||last!==coat.changed;
  if(!update&&o.x===lastPose.x&&o.y===lastPose.y&&o.a===lastPose.a)return;
  if(update){
   for(let j=0;j<=rings;j++)for(let i=0;i<N;i++){
    const n=j*N+i,phi=j*Math.PI/(2*rings),r=coat.r[i];
    const d=r*Math.sin(phi),x=dx[i]*d,y=-dy[i]*d;
    pos.setXYZ(n,x,y,213*Math.cos(phi)+Math.sin(phi)**3*(r-300)*.22);
    uv.setXY(n,.5+x/948,.5+y/948);
   }
   pos.needsUpdate=true;uv.needsUpdate=true;g.computeVertexNormals();
   previous=coat;last=coat.changed;
  }
  mesh.position.set(o.x,-o.y,0);mesh.rotation.z=-o.a;
  renderer.render(world,camera);lastPose=o;
 }
}
function contour(c,r){
 c.beginPath();for(let i=0;i<N;i++)c.lineTo(dx[i]*r[i],dy[i]*r[i]);c.closePath();
}
function move(c,o){c.translate(o.x,o.y);c.rotate(o.a)}
function flat(canvas,img){
 const c=canvas.getContext('2d');
 return (coat,o)=>{
  c.clearRect(0,0,1024,1024);c.save();c.translate(512,512);move(c,o);
  contour(c,coat.r);c.clip();c.drawImage(img,-474,-474,948,948);
  const shade=c.createRadialGradient(-57,-105,90,6,10,414);
  shade.addColorStop(0,'#fff7ed00');shade.addColorStop(1,'#9a40124d');
  c.fillStyle=shade;c.fill();c.restore()
 }
}
function star(c,x,y,s){
 c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,-1);
 for(let i=0;i<4;i++){c.quadraticCurveTo(0,0,1,0);c.rotate(Math.PI/2)}
 c.fillStyle='#fffdda';c.fill();c.restore()
}
function line(c,a,b,safe){
 c.save();c.strokeStyle='#452044';c.lineWidth=10;c.lineCap='round';c.setLineDash([19,16]);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();
 c.lineWidth=5;c.strokeStyle=safe?'#fffde5':'#ff5778';c.stroke();c.restore()
}
function tool(c,img,x,y,a){
 c.save();c.translate(x,y);c.rotate(a);c.shadowColor='#50254b66';c.shadowBlur=9;c.shadowOffsetY=6;c.drawImage(img,-98,-105,205,205);c.restore()
}
export function paint(c,img,coat,{o,time,drag,score,hit,still,guide}){
 c.clearRect(0,0,1024,1024);c.save();c.translate(512,512);c.save();move(c,o);
 const r=coat.r;
 // Short, individually shaded guard hairs follow the underlying geometric contour.
 c.lineCap='round';
 for(let i=0;i<N;i++){
  const e=r[i],len=4+6*Math.sin(i*40.9)**2,s=4*Math.cos(i*1.5);
  c.strokeStyle=['#d97f3daa','#ef9b47aa','#ffc969aa','#ffb453cc'][i%4];c.lineWidth=4.2;
  c.beginPath();c.moveTo(dx[i]*(e-7),dy[i]*(e-7));c.lineTo(dx[i]*(e+len)-dy[i]*s,dy[i]*(e+len)+dx[i]*s);c.stroke();
 }
 if(score){
  if(guide){
   const {mean,worst:i}=score;
   c.beginPath();c.arc(0,0,mean,0,tau);c.setLineDash([12,12]);c.lineWidth=8;c.strokeStyle='#653040a0';c.stroke();c.lineWidth=4;c.strokeStyle='#fffcdf';c.stroke();c.setLineDash([]);
   if(score.score<95){
    c.beginPath();c.moveTo(dx[i]*mean,dy[i]*mean);c.lineTo(dx[i]*r[i],dy[i]*r[i]);c.strokeStyle='#c13568';c.lineWidth=9;c.stroke();
    c.beginPath();c.arc(dx[i]*r[i],dy[i]*r[i],13,0,tau);c.fillStyle='#df3a65';c.fill();c.strokeStyle='white';c.lineWidth=6;c.stroke();
   }
  }
  for(let i=0;i<9;i++)star(c,Math.cos(i*tau/9)*391,Math.sin(i*tau/9)*387,19+(still?0:10*Math.cos(time/310+i)));
 }
 c.restore();
 if(hit&&!still){
  const f=clamp((time-hit.when)/620);
  if(f<1){
   c.save();move(c,hit.o);c.globalAlpha=1-f*f;
   for(const {i,old,fresh} of hit.removed){
    const v=(old-fresh),d=fresh+v*.5+f*(83+38*Math.sin(4*i));
    c.save();c.translate(dx[i]*d+f*34*Math.sin(i),dy[i]*d-145*f+545*f*f);
    c.rotate(i*tau/N+f*Math.sin(i*4.6)*1.6);
    c.beginPath();c.ellipse(0,0,Math.max(3,v*.5)*(1-.72*f),6,0,0,tau);
    c.fillStyle=['#ffaa4c','#ffe0a3','#f7a563','#ffbd62'][i%4];c.fill();c.restore();
   }
   c.restore();
  }
 }
 if(drag){
  const {a,b}=drag,u=Math.atan2(b.y-a.y,b.x-a.x);
  const h=Math.abs(Math.sin(u)*(a.x-o.x)-Math.cos(u)*(a.y-o.y));
  line(c,a,b,h>=181);tool(c,img,b.x,b.y,u+Math.PI);
 }else if(!coat.changed&&!score){
  const k=still?.68:(.5-.5*Math.cos(time/490));
  c.save();move(c,o);const rot=[0,-.74,.5][coat.recipe];c.rotate(rot);
  line(c,{x:-201,y:-321},{x:201,y:-321},true);
  tool(c,img,175-k*343,-321,0);c.restore()
 }
 c.restore()
}
