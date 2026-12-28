import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';
import {N,TAU,clamp,angle} from './play.mjs';
export const X=493,Y=512;
const ca=Array.from({length:N},(_,i)=>Math.cos(angle(i))),sa=ca.map((_,i)=>Math.sin(angle(i)));
function outline(ctx,r){
 ctx.beginPath();for(let i=0;i<N;i++)ctx.lineTo(ca[i]*r[i],sa[i]*r[i]);ctx.closePath();
}
export function scene(canvas,img){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});
 if(!gl)return flat(canvas,img);
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true,preserveDrawingBuffer:true});
 renderer.setSize(1024,1024,false);
 const world=new T.Scene(),camera=new T.OrthographicCamera(-X,1024-X,Y,Y-1024,1,2600);
 camera.position.z=1260;
 const group=new T.Group();world.add(group);
 const hemi=new T.HemisphereLight(0xfff9e9,0xffcc93,1.88);
 const key=new T.DirectionalLight(0xfff6e8,1.46);key.position.set(-4,6,8);
 const bounce=new T.DirectionalLight(0xffedd4,1.75);bounce.position.set(0,-1,-4);
 world.add(hemi,key,bounce);
 const tex=new T.Texture(img);tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;
 // Each ring follows the same measured contour. The two faces meet at a puffed edge.
 const rings=[[0,17],[.63,15],[.92,13],[.975,11],[.995,7],[1,1],[1,-5],[.987,-12],[.969,-15],[.91,-17],[.63,-18],[0,-19]];
 const g=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(N*rings.length*3),3),
 uv=new T.BufferAttribute(new Float32Array(N*rings.length*2),2),rgb=new T.BufferAttribute(new Float32Array(N*rings.length*3),3);
 const idx=[],pal=[0xffffff,0xffffff,0xfffcf6,0xfff8db,0xffdc92,0xffb959,0xf8a551,0xffc471,0xffda9c,0xfff9ef,0xffffff,0xffffff];
 for(let j=0;j<rings.length;j++){
  let c=new T.Color(pal[j]);
  for(let i=0;i<N;i++){
   const n=j*N+i,m=j*N+(i+1)%N;
   rgb.setXYZ(n,c.r,c.g,c.b);
   if(j)idx.push(n-N,m,n,m-N,m,n-N);
  }
 }
 g.setIndex(idx);g.setAttribute('position',pos);g.setAttribute('uv',uv);g.setAttribute('color',rgb);
 const mat=new T.MeshPhongMaterial({map:tex,vertexColors:true,specular:0x211305,shininess:25,side:T.DoubleSide});
 const mesh=new T.Mesh(g,mat);mesh.frustumCulled=false;group.add(mesh);
 return (r,t,update,skin=img)=>{
  if(tex.image!==skin){tex.image=skin;tex.needsUpdate=true}
  if(update){
   for(let j=0;j<rings.length;j++){
    const [s,z]=rings[j];for(let i=0;i<N;i++){
     const n=N*j+i,x=ca[i]*r[i]*s,y=-sa[i]*r[i]*s;
     pos.setXYZ(n,x,y,z);uv.setXY(n,(j>7?.75:.25)+x/1810,.5+y/905);
    }
   }
   pos.needsUpdate=true;uv.needsUpdate=true;g.computeVertexNormals();
  }
  const lift=Math.sin(t*Math.PI);
  group.rotation.x=t*Math.PI;
  group.position.y=lift*90;group.scale.setScalar(1+lift*.1);
  renderer.render(world,camera);
 }
}
function flat(canvas,img){
 canvas.width=canvas.height=1024;
 const c=canvas.getContext('2d');
 return (r,t,update,skin=img)=>{
  c.clearRect(0,0,1024,1024);c.save();c.translate(X,Y-90*Math.sin(Math.PI*t));c.scale(1,Math.cos(t*Math.PI)||.001);
  outline(c,r);c.fillStyle='#e19238';c.fill();c.clip();const h=skin.height;
  c.drawImage(skin,t>.5?h:0,0,h,h,-440,-440,880,880);
  c.strokeStyle='#ffd289';c.lineWidth=18;c.stroke();c.restore()
 }
}
const circle=(c,x,y,r,fill,h=r)=>{
 c.fillStyle=fill;c.beginPath();c.ellipse(x,y,Math.max(.1,r),Math.max(.1,h),0,0,TAU);c.fill()
};
function sparkle(c,x,y,s){
 c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,-1);
 for(let i=0;i<4;i++){c.quadraticCurveTo(0,0,1,0);c.rotate(Math.PI/2)}
 c.fillStyle='#fff7ac';c.fill();c.restore()
}
function face(c,time,held,score,still){
 c.save();c.translate(0,1);
 const blink=!still&&time%3600<120;
 const blush=score? '#f56b3799':'#ff917899';
 for(let d of [-1,1]){
  circle(c,d*86,14,25,blush,13);
  if((held&&d>0)||(score>=93)||blink){
   c.beginPath();c.moveTo(58*d-14,-7);c.quadraticCurveTo(d*58,-30,d*58+14,-7);c.strokeStyle='#522716';c.lineCap='round';c.lineWidth=8;c.stroke();
  }else{
   circle(c,d*57,-13,13,'#502215',18);circle(c,d*57-4,-20,4.7,'#fff7df')
  }
 }
 if(held||(score&&score<76))circle(c,0,13,10,'#632a18',held?13:8);
 else{c.beginPath();c.moveTo(-18,6);c.bezierCurveTo(-17,30,17,30,18,6);c.lineCap='round';c.strokeStyle='#592418';c.lineWidth=7;c.stroke()}
 c.restore()
}
function scoop(c,x,y,ladle,left,tilt){
 c.save();c.translate(x,y);c.rotate(tilt);c.shadowColor='#220f0d77';c.shadowBlur=16;c.shadowOffsetY=13;
 c.drawImage(ladle,-102,-256,358,358);c.shadowColor='transparent';
 if(left>.003){
  const b=84*Math.sqrt(left),yy=82-b;
  const g=c.createRadialGradient(-15,yy-24,1,0,yy,b);g.addColorStop(0,'#fff4bc');g.addColorStop(.88,'#ffdb7b');g.addColorStop(1,'#e09332');circle(c,0,yy,b,g);
  c.beginPath();c.arc(0,yy,b*.82,3.52,4.52);c.strokeStyle='#fff9db';c.lineCap='round';c.lineWidth=6;c.stroke();
 }
 c.restore()
}
function drop(c,x,y,s){
 c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,-34);c.bezierCurveTo(-5,-23,-21,-8,-21,2);c.bezierCurveTo(-21,31,21,31,21,2);c.bezierCurveTo(21,-8,5,-23,0,-34);
 c.fillStyle='#ffe685';c.strokeStyle='#a7571c';c.lineWidth=3;c.fill();c.stroke();circle(c,-8,-1,4,'#fffbd4',7);c.restore();
}
export function overlay(c,ladle,state){
 const {r,held,time,left,tip,trail,hit,score,flip,still,first,guide,aim,keyboard}=state;
 c.clearRect(0,0,1024,1024);c.save();c.translate(X,Y);
 if(flip>0&&flip<1){c.restore();return}
 if(!score&&!still){
  for(let i=0;i<17;i++){
   const j=(29+83*i)%N,d=(.62+.051*(i%6))*r[j],x=ca[j]*d,y=sa[j]*d;
   const size=(4+i%5)*Math.sin(Math.PI*((time/(1870+37*i)+i*.23)%1));
   circle(c,x,y,size,'#c5812370');circle(c,x,y-1,size*.76,'#fff3ac');circle(c,x-2,y-2,size*.28,'#ffffff')
  }
 }
 if(state.gold){
  if(score){
   const glow=c.createRadialGradient(0,0,12,0,0,143);
   glow.addColorStop(0,'#ffcc65dc');glow.addColorStop(.57,'#ffc34caf');glow.addColorStop(1,'#ffc34c00');
   c.save();c.scale(1,.57);circle(c,0,0,143,glow);c.restore();
  }
  // Draw light on the moving contour itself, leaving the scoring edge visible.
  if(!score)for(const h of state.heat){
   c.save();c.globalAlpha=1-h.progress*.85;c.lineCap='round';c.lineWidth=9;
   c.shadowBlur=18;c.shadowColor='#ffb12c';c.strokeStyle='#fffbb6';c.beginPath();
   for(let k=-9;k<=9;k++){
    const j=(Math.round(h.a*N/TAU)+N+k)%N;
    c.lineTo(ca[j]*(r[j]-6),sa[j]*(r[j]-6));
   }
   c.stroke();c.restore();
  }
  if(!still)for(let i=0;i<10;i++){
   const j=(12+71*i)%N,d=(.63+.091*(i%4))*r[j];
   const size=19*Math.max(0,Math.sin(time/310+i*2.4))**4;
   if(size>1)sparkle(c,ca[j]*d,sa[j]*d,size);
  }
 }
 face(c,time,held,score?.score,still);
 if(score){
  const {cx,cy,mean,index}=score;
  if(guide){
   c.beginPath();c.arc(cx,-cy,mean,0,TAU);c.setLineDash([16,11]);c.lineWidth=9;c.strokeStyle='#612d1b9c';c.stroke();c.lineWidth=5;c.strokeStyle='#fffbe4';c.stroke();c.setLineDash([]);
   const x=r[index]*ca[index],y=-r[index]*sa[index];
   if(score.score<97){
    const out=Math.hypot(x-cx,y+cy)>mean;
    const tint=out?'#ed422a':'#008f83';
    c.beginPath();c.moveTo(x,y);c.lineTo(cx+(x-cx)*mean/Math.hypot(x-cx,y+cy),-cy+(y+cy)*mean/Math.hypot(x-cx,y+cy));c.strokeStyle=tint;c.lineWidth=7;c.stroke();
    circle(c,x,y,18,'white');circle(c,x,y,12,tint)
   }
  }
  for(let i=0;i<7;i++){
   const a=TAU*i/7-.48,d=370+i%2*17; sparkle(c,Math.cos(a)*d,Math.sin(a)*d,17+(!still?7*Math.sin(time/350+i):0));
  }
 }else{
  const dt=time-hit.when;
  if(dt<440&&!still){
   const k=dt/440;c.globalAlpha=1-k;c.strokeStyle='#fff8dc';c.lineWidth=7;c.beginPath();c.arc(hit.x,hit.y,17+54*k,0,TAU);c.stroke();
   for(let i=0;i<6;i++)circle(c,hit.x+Math.cos(i*1.047)*63*k,hit.y+Math.sin(i*1.047)*55*k-32*Math.sin(k*Math.PI),7*(1-k),'#ffdf8d');c.globalAlpha=1
  }
  if(held){
   c.lineCap='round';c.strokeStyle='#db942c';c.lineWidth=27;
   c.beginPath();c.moveTo(tip.x,tip.y+20);c.quadraticCurveTo(aim.x,aim.y-65,aim.x,aim.y);c.stroke();
   c.lineWidth=21;c.strokeStyle='#ffeaa3';c.stroke();circle(c,aim.x,aim.y,19,'#fff0ad');
  }
  if(left>0||held||trail.length)scoop(c,tip.x,tip.y,ladle,left,held?-.22:0);
  if(first&&!held&&!keyboard){
   c.strokeStyle='#fffdf1';c.lineWidth=4;c.setLineDash([8,7]);c.beginPath();c.arc(aim.x,aim.y,38,0,TAU);c.stroke();c.setLineDash([]);
   drop(c,aim.x,aim.y-(still?0:Math.sin(time/300)*8),.90)
  }
  if(keyboard){c.strokeStyle='#f7492b';c.lineWidth=6;c.beginPath();c.arc(aim.x,aim.y,22,0,TAU);c.stroke()}
  for(const d of trail){
   const k=clamp((time-d.start)/d.length);
   drop(c,d.x+(d.fromX-d.x)*(1-k),d.y+(d.fromY-d.y)*(1-k)-34*Math.sin(k*Math.PI),.8+k*.36)
  }
 }
 c.restore();
}
