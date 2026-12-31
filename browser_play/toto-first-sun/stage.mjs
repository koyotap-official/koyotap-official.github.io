import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';
const {PI,cos,sin}=Math,clamp=n=>Math.max(0,Math.min(1,n));
export function ease(x,a,b){const z=clamp((x-a)/(b-a));return z*z*(3-2*z)}
function pathOf(pts,gold){
 const path=new Path2D();
 for(const p of pts)path.lineTo(p.x,p.y);
 if(gold)path.lineTo(0,0);
 path.closePath();return path
}
// The same fibres and crease are visible on both sides of the hinge.
function paperSurface(photo,gold){
 const paper=document.createElement('canvas'),w=paper.width=840,h=paper.height=gold?w:w*1.6;
 const c=paper.getContext('2d');
 c.drawImage(photo,0,0,w,w*1.6);
 if(gold){
  const pixels=c.getImageData(0,0,w,h),b=pixels.data;
  for(let i=0;i<b.length;i+=4){
   const tint=.48*b[i]+.97*b[i+1]+.18*b[i+2];
   b[i]=84+tint;b[i+1]=Math.max(35,1.26*tint-24);b[i+2]=tint*.94-87
  }
  c.putImageData(pixels,0,0);
  const goldLight=c.createLinearGradient(0,0,w,h*.6);
  for(const [p,k] of [[0,'#c2660844'],[.17,'#fff1a994'],[.4,'#b0510011'],[.73,'#fff9aa91'],[1,'#ba4f0022']])goldLight.addColorStop(p,k);
  c.fillStyle=goldLight;c.fillRect(0,0,w,h)
 }
 for(let k=0;k<1+gold;k++){
  const g=c.createLinearGradient(0,0,k?0:w*.092,k?w*.092:0);
  for(const [pos,color] of [[0,'#fff7cf'],[.055,'#ffa522'],[.17,'#ffe3986e'],[.36,'#47060154'],[1,'#51000000']])g.addColorStop(pos,color);
  c.fillStyle=g;c.fillRect(0,0,w,h)
 }
 c.lineWidth=2;c.strokeStyle='#ffedb34d';c.strokeRect(1,1,w-2,h-2);
 return paper
}
function models(){
 const canvas=document.createElement('canvas'),gl=canvas.getContext('webgl2',{alpha:true,antialias:true});
 if(!gl)return null;
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-100,100,100,-100,.1,800);
 camera.position.z=400;
 const light=(color,x,y,z,power)=>{const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l)};
 scene.add(new T.AmbientLight(0xfff2df,1.06));
 light(0xfff6e4,-1,2,3,1.97);light(0xffd782,2,-1,1,.84);light(0xfff5eb,-1,0,-2,1.83);
 const scissors=new T.Group(),fold=new T.Group();scene.add(scissors,fold);
 const metal=(color,shine=36)=>new T.MeshPhongMaterial({color,shininess:shine,specular:0xeee2cb,side:T.DoubleSide});
 const brass=metal(0xbb7829),bright=metal(0xffe9a9),bronze=metal(0x5b3218),steel=metal(0x918f8b),edge=metal(0xf0e5d3),deep=metal(0x423f3e);
 function mesh(g,m,parent,x=0,y=0,z=0){
  const o=new T.Mesh(g,m);parent.add(o);o.position.set(x,y,z);return o
 }
 function die(points,material,parent,z,d=1,bevel=.45){
  const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)));
  const geom=new T.ExtrudeGeometry(shape,{depth:d,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3});
  return mesh(geom,material,parent,0,0,z)
 }
 const arms=[];
 for(let n of [1,-1]){
  const p=new T.Group();arms.push(p);scissors.add(p);p.scale.y=n;p.position.z=n*1.9;
  die([[-24,-10],[-4,-7],[9,-6],[33,-4],[64,0],[9,1],[-12,-1]],steel,p,0,1.25);
  die([[-8,-.5],[6,-2.5],[64,0],[6,.6]],edge,p,1.68,.1,.04);
  die([[-20,-8],[13,-5.9],[61,-.6],[21,-3.6]],deep,p,1.68,.08,.025);
  die([[-12,-2],[-30,3],[-46,10],[-56,9],[-44,1],[-29,-6],[-15,-8]],bronze,p,0,1.5,1);
  die([[-11,-3],[-40,7],[-32,-1],[-45,3],[-29,-6],[-16,-8]],brass,p,1.72,1,.57);
  for(const [r,t,z,m] of [[15,3.25,0,brass],[17.15,.58,1.65,bright],[13.3,.6,2,bronze]]){
   const loop=mesh(new T.TorusGeometry(r,t,14,52),m,p,-60,14,z);
   loop.scale.x=1.47;loop.rotation.z=-.18
  }
  for(let j=0;j<6;j++){
   const a=j*PI/3,petal=mesh(new T.SphereGeometry(1.65,10,8),bright,p,-26+3*cos(a),-2+3*sin(a),3.2);
   petal.scale.y=.64;petal.rotation.z=a
  }
  mesh(new T.SphereGeometry(2,12,10),bronze,p,-26,-2,3.4)
 }
 mesh(new T.SphereGeometry(6.2,32,14),bronze,scissors,0,0,3.2).scale.z=.52;
 mesh(new T.SphereGeometry(5.3,32,14),brass,scissors,0,0,4.6).scale.z=.48;
 mesh(new T.BoxGeometry(8,.96,.32),bronze,scissors,0,0,7).rotation.z=.3;
 let last,texture,mat,geo,wings;
 function projection(w,h,W,H){
  if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false);
  Object.assign(camera,{left:0,right:W,bottom:0,top:H});camera.updateProjectionMatrix()
 }
 function tool(ctx,x,y,angle,z,gape){
  projection(408,216,204,108);
  scissors.visible=true;fold.visible=false;scissors.position.set(110,54,0);
  arms[0].rotation.z=-gape;arms[1].rotation.z=gape;
  scissors.rotation.x=-.14;scissors.rotation.y=-.07;
  renderer.render(scene,camera);
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(z,z);
  ctx.shadowColor='#13050dbd';ctx.shadowOffsetY=5*z;ctx.shadowBlur=6*z;
  ctx.drawImage(canvas,-174,-54,204,108);ctx.restore()
 }
 function paper(ctx,photo,result,pos){
  const {x,y,w,h,u,a,b,mid}=pos;
  if(last!==result){
   last=result;fold.clear();geo?.dispose();mat?.dispose();texture?.dispose();
   const points=result.cut.map(p=>new T.Vector2(p.x,-p.y+mid));
   if(result.gold)points.push(new T.Vector2(0,0));
   geo=new T.ShapeGeometry(new T.Shape(points));
   const {position,uv}=geo.attributes;
   for(let i=0;i<uv.count;i++)uv.setXY(i,position.getX(i),1-(mid-position.getY(i))/(result.gold?1:1.6));
   texture=new T.CanvasTexture(photo);texture.colorSpace=T.SRGBColorSpace;
   mat=new T.MeshLambertMaterial({map:texture,side:T.DoubleSide});
   wings=[0,1].map(()=>{
    const wing=new T.Group();fold.add(wing);mesh(geo,mat,wing);
    if(result.gold)mesh(geo,mat,wing,0,0,.0009);
    return wing
   })
  }
  const dpr=Math.min(2,1440/Math.max(w,h));
  projection(Math.round(w*dpr),Math.round(h*dpr),w,h);
  scissors.visible=false;fold.visible=true;
  fold.position.set(x,h-y,0);fold.scale.setScalar(u);
  // Change the frustum so the raised wing never meets the camera.
  camera.position.z=1800;camera.far=3600;camera.updateProjectionMatrix();
  wings[1].rotation.y=-a;wings[1].position.z=.0017;
  if(result.gold)for(const wing of wings)wing.children[1].rotation.x=-b;
  renderer.render(scene,camera);
  ctx.save();ctx.shadowColor='#0400088f';ctx.shadowBlur=17;ctx.shadowOffsetY=12;ctx.drawImage(canvas,0,0,w,h);ctx.restore()
 }
 return {tool,paper,gl}
}
function flatTool(ctx,x,y,theta,z,gape){
 ctx.save();ctx.translate(x,y);ctx.rotate(theta);ctx.scale(z,z);ctx.translate(-64,0);
 for(let k=0;k<2;k++){
  ctx.save();ctx.scale(1,k?-1:1);ctx.rotate(-gape);
  const metal=ctx.createLinearGradient(0,-6,0,1);metal.addColorStop(0,'#655750');metal.addColorStop(.5,'#dfdcd4');metal.addColorStop(1,'#fff');
  ctx.beginPath();ctx.moveTo(64,0);ctx.lineTo(-5,-7);ctx.lineTo(-49,6);ctx.lineTo(-8,0);ctx.closePath();ctx.fillStyle=metal;ctx.fill();
  ctx.lineWidth=5;ctx.strokeStyle='#ffd388';ctx.beginPath();ctx.ellipse(-60,14,22,15,-.2,0,7);ctx.stroke();ctx.restore()
 }
 ctx.fillStyle='#cf8828';ctx.beginPath();ctx.arc(0,0,5,0,7);ctx.fill();ctx.restore()
}
export function makeStage(canvas,photo){
 const c=canvas.getContext('2d'),stock=[paperSurface(photo,false)],model=models();
 function draw({box,gold,points,tip,angle,snipped,drag,now,result,elapsed,reduce}){
  const {x,y,u,w,h,max}=box,full=u*max,px=canvas.width/w;
  const sheet=stock[+gold]??=paperSurface(photo,true);
  const unfolded=result&&elapsed>=0,webGL=model&&!model.gl.isContextLost();
  c.setTransform(px,0,0,canvas.height/h,0,0);c.clearRect(0,0,w,h);
  c.save();
  if(unfolded){
   const fall=ease(elapsed,0,.57);
   c.translate(x+fall*.32*u,y+fall*(full*.48));c.rotate(fall*.24);c.globalAlpha=1-fall;
   c.save();c.scale(u,u);const hole=pathOf(result.cut,gold);hole.rect(-.04,-.04,1.08,max+.08);c.clip(hole,'evenodd');c.scale(1/u,1/u)
  }else c.translate(x,y);
  c.shadowColor='#04020bd9';c.shadowOffsetX=4;c.shadowOffsetY=10;c.shadowBlur=13;
  c.fillStyle=gold?'#ad6917':'#7b130e';c.fillRect(1,3,u,full);
  c.shadowColor='transparent';c.drawImage(sheet,0,0,u,full);
  if(unfolded)c.restore();
  if(!unfolded&&points.length>=2){
   c.scale(u,u);c.beginPath();
   for(const p of points)c.lineTo(p.x,p.y);
   c.lineCap='round';c.lineJoin='round';
   c.shadowColor='#3a0b02b8';c.shadowBlur=8;c.shadowOffsetY=-2;
   c.strokeStyle=gold?'#fffbda':'#ffc29a';c.lineWidth=5.5/u;c.stroke();
   c.shadowColor='transparent';c.strokeStyle='#151525';c.lineWidth=3.1/u;c.stroke()
  }
  c.restore();
  if(unfolded){
   const pts=result.outline,top=Math.min(...pts.map(p=>p.y)),low=Math.max(...pts.map(p=>p.y)),right=Math.max(...pts.map(p=>p.x));
   const mid=(top+low)/2,zoom=Math.min(.73*w/(2*right),.66*h/(low-top));
   const t=ease(elapsed,.02,gold?.84:.79);
   const pos={w,h,mid,x:x+(w*.5-x)*t,y:y+mid*u+(h*.5-y-mid*u)*t,u:u+(zoom-u)*t,
    a:(PI-.055)*ease(elapsed,gold?.43:.16,1.08),b:(PI-.03)*ease(elapsed,.08,.71)};
   if(webGL)model.paper(c,sheet,result,pos);
   else for(const flip of [1,cos(pos.a)])for(const v of (gold?[1,cos(pos.b)]:[1])){
    c.save();c.translate(pos.x,pos.y);c.scale(pos.u*flip,pos.u*v);c.translate(0,-mid);c.clip(pathOf(result.cut,gold));c.drawImage(sheet,0,0,1,max);c.restore()
   }
   return
  }
  const tx=x+tip.x*u,ty=y+tip.y*u;
  const pulse=reduce?0:(sin(now*4.8)+1)*.5;
  if(!drag){
   c.lineWidth=1.7;c.strokeStyle='rgba(255,235,168,'+(.35+.62*pulse)+')';
   c.beginPath();c.arc(tx,ty,10+pulse*4,0,7);c.stroke()
  }
  const act=clamp((now-snipped)/.17);
  let size=Math.min(1.34,Math.max(.55,u/299));
  const gape=.009+(drag?.136*act:.054+pulse*.042);
  // Leave space for both finger rings on short and wide screens.
  if(!points.length){
   if(w>=h){
    angle=-.257;size=Math.min(size,(h-ty-4)/77)
   }else{
    size=Math.min(size,(h-ty-10)/154,tx/46);
    angle=-Math.acos(Math.min(.72,Math.max(0,(tx/size-40)/147)))
   }
  }
  if(act<1&&!reduce){
   c.save();c.translate(tx,ty);c.rotate(angle);
   c.fillStyle='#fff09b';c.globalAlpha=1-act;
   for(const k of [0,1,2,3]){c.rotate(1.53);c.fillRect(5+act*23,1+act*9,4,1.8)}
   c.restore()
  }
  const drawTool=webGL?model.tool:flatTool;
  drawTool(c,tx-(drag?0:8)*cos(angle),ty-(drag?0:8)*sin(angle),angle,size,gape);
  c.fillStyle='#fff8d8';c.shadowColor='#ffb135';c.shadowBlur=9;c.beginPath();c.arc(tx,ty,drag?3.8:6,0,7);c.fill();c.shadowBlur=0
 }
 return {draw,backend:model?'webgl2':'canvas2d'}
}
