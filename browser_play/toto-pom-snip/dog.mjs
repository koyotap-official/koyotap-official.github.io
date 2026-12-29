import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';
import {clamp,tau} from './play.mjs?v=20261229-3d';
import {grid,piece,mix,cos,sin,pi,sqrt,max,min,abs,pow,ease,fibres,makeCoat,muzzle,clippings} from './groom.mjs?v=20261229-3d';

function ear(head,mat,strand,side,breed) {
 const root=new T.Group();root.position.set(196*side,195,-17);head.add(root);
 function shape(t){
  if(breed===1)return [355+26*sin(t*pi)-63*t,-245+408*t,108*pow(sin(pi*t),.43)];
  if(breed===3)return [388-150*t+21*sin(t*pi),100+278*t,(64+60*t)*pow(sin(pi*t),.59)];
  if(breed===2)return [228+51*t+13*sin(pi*t),143+t*328,123*pow(1-t,.65)*(.9+.58*sin(pi*t))];
  const width=138*pow(max(0,1-t),.49)*(.61+.54*sin(pi*(.10+t*.86)));
  return [195+95*t+28*sin(pi*t),125+t*327,width]
 }
 piece(root,grid(60,36).fill((u,v)=>{
  const a=u*tau,[center,y,w]=shape(v),x=center+cos(a)*w;
  const z=sin(a)*w*.61+sin(pi*v)*15-(breed===1?0:22)*max(0,sin(a))**6;
  return [(x-196)*side,y-195,z,512+side*(breed===1?min(424,x):x),710-y,.87+.19*v]
 }),mat);
 fibres(root,strand,1650,420+side,(rnd)=>{
  const t=rnd()*.98,[x,y,w]=shape(t),a=rnd()*pi;
  const dx=cos(a)*w,h=(x+dx)*side,edge=abs(cos(a));
  return [h-196*side,y-195,sin(a)*w*.57+sin(pi*t)*16,(breed===1||breed===3?-pi/2:pi/2)-side*(.32+cos(a)*.56)+rnd()*.45,
   9+rnd()*35,14*side,1.05+rnd()*1.27,512+h,710-y,.99+edge*.22,0]
 });
 return root
}
function bodyOfDog(root,mat,strands) {
 const torso=new T.Group();root.add(torso);
 function bodyPoint(t,a){
  const y=-593+t*453;
  const w=357-192*t*t+18*sin(t*pi);
  const x=cos(a)*w,z=sin(a)*w*.65-154;
  const v=710-y;
  return [x,y,z,512+x,max(889,v),.98-.5*ease(.48,.86,t)]
 }
 piece(torso,grid(100,58).fill((u,v)=>bodyPoint(v,tau*u)),mat);
 fibres(torso,strands,3700,57,rnd=>{
  const a=rnd()*pi,step=rnd()*.9+.1,[x,y,z,u,v]=bodyPoint(step,a);
  const side=Math.sign(x);
  return [x,y,z,1.5*pi+side*(.6+rnd()*.28),10+rnd()*43,side*27,1.2+rnd()*.57,u,v,.92,-2]
 });
 // Separate forepaws, toes curling over the lip of the wooden counter.
 for(const s of [-1,1]){
  const paw=new T.Group();paw.position.set(s*240,-531,140);root.add(paw);
  const p=(u,v)=>{
   const a=u*tau,b=(v-.5)*pi;
   const x=cos(a)*cos(b)*113,y=sin(b)*75,z=sin(a)*cos(b)*107;
   const toe=4.3*cos(x*.087)*ease(-12,-64,y);
   return [x,y+toe,z,512+s*240+x,1248-y,1-.08*ease(-30,-69,y)]
  };
  piece(paw,grid(60,30).fill(p),mat);
  fibres(paw,strands,810,170+s,rnd=>{
   const [x,y,z,u,v]=p(rnd()*.5,rnd());
   return [x,y,z,Math.atan2(y-25,x),6+12*rnd(),5,1.28,u,v,1.02,-4]
  },3);
 }
 // Sculpt the knot and the two folds of the ribbon above the ruff.
 const ribbon=grid(56,32).fill((u,v)=>{
  const x=(u-.5)*216,y=-369+(v-.5)*88+5*sin(u*5),a=abs(x)/108;
  const z=96+sin(pi*u)*8+sin(v*pi)*(a<.18?27:10+12*sin(a*3))+4*sin(v*13)*a;
  return [x,y,z,503+x,710-y,1]
 });
 piece(torso,ribbon,mat);return torso
}
function eyelid(head,mat,x,y){
 // Two arced lids follow the socket rather than scaling the eyeball.
 const lids=[-1,1].map(sign=>{
  const mesh=piece(head,grid(32,8),mat);
  return {mesh,sign}
 });
 return closure=>{
  for(const {mesh,sign} of lids){
   mesh.visible=closure>.01;
   if(!mesh.visible)continue;
   mesh.geometry.fill((s,t)=>{
    const a=(s*2-1),width=50,arc=sqrt(max(0,1-a*a));
    const b=sign*arc*(1-t*closure)*47;
    const X=x+width*a,Y=y+b-6*closure*arc;
    const depth=muzzle(X,Y)+3+sin(pi*t)*5;
    const sampleY=y+sign*(44+18*(1-t))-6*a;
    return [X,Y,depth,512+X,710-sampleY,1-.65*t**8]
   })
  }
 }
}
export function dogScene(canvas,maps,coat){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});
 if(!gl)return null;
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true});
 const world=new T.Scene(),camera=new T.OrthographicCamera(-512,512,608,-672,1,2700);camera.position.z=1400;
 const sky=new T.HemisphereLight(0xfff9f2,0xffdec4,2.33),key=new T.DirectionalLight(0xfffafa,1.13),rim=new T.DirectionalLight(0xfff5e2,1.34);
 key.position.set(-5,7,9);rim.position.set(4,5,-6);world.add(sky,key,rim);
 const atlas=new T.Texture(maps[0]);atlas.colorSpace=T.SRGBColorSpace;atlas.needsUpdate=true;
 const surface=new T.MeshLambertMaterial({map:atlas,side:T.DoubleSide,vertexColors:true});
 const strand=new T.MeshBasicMaterial({map:atlas,side:T.DoubleSide,vertexColors:true});
 const stand=new T.Group(),head=new T.Group();world.add(stand,head);
 const torso=bodyOfDog(stand,surface,strand);
 const earPair=k=>[-1,1].map(side=>ear(head,surface,strand,side,k));
 let breed=0,ears=earPair(0);
 function swapBreed(k){
  // All maps share a UV layout. Keep one GPU texture and dispose only ear geometry.
  if(k===breed)return;
  for(const root of ears){
   root.removeFromParent();
   root.traverse(part=>part.geometry?.dispose())
  }
  atlas.image=maps[k];atlas.needsUpdate=true;
  ears=earPair(k);breed=k
 }
 const setCut=makeCoat(head,surface,strand,coat);
 const lids=[eyelid(head,surface,-138,55),eyelid(head,surface,121,72)];
 // Glossy convex corneas: the small highlights move relative to the coat as the dog turns.
 const shine=new T.MeshPhongMaterial({color:0x000000,specular:0xffffff,shininess:52,transparent:true,opacity:.27,blending:T.AdditiveBlending,depthWrite:false});
 const gloss=[[-138,55,37,37],[121,72,37,36],[-2,6,40,27]].map(([x,y,w,h])=>{
  const g=grid(32,10).fill((u,v)=>{
   const X=x+w*cos(u*tau)*v,Y=y-h*sin(u*tau)*v;
   return [X,Y,muzzle(X,Y)+1.6+.75*(1-v*v)]
  });return piece(head,g,shine)
 });
 const shorn=clippings(world,strand);
 let lastCoat=coat,lastHit,blink=0,yaw=0,tilt=0,lastTime=0;
 const resize=()=>{
  const w=canvas.clientWidth;
  const scale=clamp(w*devicePixelRatio*1.14/1024,.50,1.15);
  renderer.setSize(Math.round(1024*scale),Math.round(1280*scale),false)
 };
 let lastWidth=0,lastRatio=0;
 return function draw(coat,s){
  const {o,hit,score,still,drag,time,look,spin,doneAt,clockStart}=s;
  const t=still?0:time/1000,dt=min(.068,t-lastTime);lastTime=t;
  if(!hit&&lastHit)shorn.clear();
  if(coat!==lastCoat){shorn.clear();lastCoat=coat;lastHit=null;yaw=0;tilt=0}
  if(gl.isContextLost())return;
  if(canvas.clientWidth!==lastWidth||lastRatio!==devicePixelRatio){lastWidth=canvas.clientWidth;lastRatio=devicePixelRatio;resize()}
  swapBreed(coat.breed||0);setCut(coat);
  if(hit&&hit!==lastHit&&!still){shorn.snip(hit)}lastHit=hit;shorn.update(time);
  // React once per stroke. Streaming clippings shouldn't hold the eyelids shut.
  const cutAt=hit&&!still?(time-hit.firstContact)/1000:4;
  const shiver=sin(cutAt*19)*Math.exp(-cutAt*6)*(drag?.22:1);
  const turn=score&&!still?clamp((time-doneAt)/2200):0;
  const swing=spin===null?sin(t*1.04)*.11+sin(turn*tau)*.46*sin(turn*pi):spin;
  const welcome=coat.changed?0:1-ease(0,1320,time-clockStart);
  const follow=still||drag?0:mix(look?.x!=null?look.x*.00036:.093*sin(t*1.26),-.42,welcome);
  const pitch=still||drag||score?0:look?.y!=null?look.y*.00016:.040*cos(t*1.4);
  const damping=still?1:1-Math.exp(-dt*(drag?21:9));
  yaw+=((score?(still&&spin===null?0:swing):follow)-yaw)*damping;
  tilt+=(pitch-tilt)*damping;
  const bob=(still||drag?0:3.2*sin(2.42*t))+shiver*7;
  head.position.set(o.x,-o.y+bob,0);
  head.rotation.set(tilt+.046*shiver,yaw,-o.a+(still||drag||score?0:.021*sin(1.35*t)),'ZXY');
  torso.scale.y=1+sin(t*2.42)*.004;
  const fold=ease(.10,.33,Math.abs(o.a));
  ears[0].rotation.x=fold*.57;ears[1].rotation.x=fold*.57;
  ears[0].rotation.z=.072*shiver+.025*sin(t*2.7);ears[1].rotation.z=-.09*shiver-.024*sin(t*3.1);
  const f=still?0:max(0,1-abs((t%4.6)-2.8)*10,1-abs(cutAt-.11)*10);
  if(f>0||blink>0){for(const close of lids)close(ease(0,.84,f));blink=f}
  gloss[0].visible=gloss[1].visible=f<.06;
  renderer.render(world,camera);
 }
}
