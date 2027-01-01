import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';
import {mesh,pbr,mapped,makeTop,shavings,lathe} from './woodwork.mjs';
import {kitten} from './cat.mjs';
const {cos,sin,PI,min,max}=Math;
const mix=T.MathUtils.lerp;
function ease(a,b,t){const x=max(0,min(1,(t-a)/(b-a)));return x*x*(3-2*x)}
function ao(scene,w,h,opacity){
 const mat=new T.ShaderMaterial({uniforms:{alpha:{value:opacity}},transparent:true,depthWrite:false,
 vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 st;uniform float alpha;void main(){float r=length(st*2.-1.);gl_FragColor=vec4(.185,.060,.024,alpha*(1.-smoothstep(.0,1.,r)));}'});
 const obj=new T.Mesh(new T.PlaneGeometry(w,h),mat);obj.rotation.x=-PI/2;scene.add(obj);return obj
}
function roomSet(scene,tatami,room,wood){
 const straw=mapped(tatami);straw.wrapS=straw.wrapT=T.MirroredRepeatWrapping;straw.repeat.set(14,14);
 const mat=pbr(0xf2cc99,.9,{map:straw,bumpMap:straw,bumpScale:.006});
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 roomPt;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nroomPt=(modelMatrix*vec4(position,1.)).xyz;');
  shader.fragmentShader='varying vec3 roomPt;\n'+shader.fragmentShader.replace('#include <color_fragment>',[
   '#include <color_fragment>',
   'vec2 s=vec2(roomPt.x+.33*roomPt.z,roomPt.z-.24*roomPt.x);',
   'vec2 stripe=smoothstep(vec2(.28),vec2(.49),abs(fract((s+.21)/vec2(1.06,1.41))-.5));',
   'float lit=(1.-.77*max(stripe.x,stripe.y))*(1.-smoothstep(-1.35,.74,s.x));',
   'diffuseColor.rgb*=mix(vec3(.89,.84,.86), vec3(1.38,1.39,1.23),lit);'
  ].join('\n'))
 };
 const floor=mesh(scene,new T.PlaneGeometry(50,50),mat);floor.rotation.x=-PI/2;floor.castShadow=false;
 const background=mapped(room);background.repeat.set(2.25,2.25);background.offset.set(-.62,.124);
 const wall=mesh(scene,new T.PlaneGeometry(30,20),new T.MeshBasicMaterial({map:background}),0,9.986,-5.18);
 wall.castShadow=false;
 const border=pbr(0x274e43,.9),edge=pbr(0xdab369,.6);
 for(const z of [-3.47,3.47]){
  for(const [dx,w,m] of [[0,.126,border],[-.066,.009,edge],[.066,.009,edge]]){
   const trim=mesh(scene,new T.PlaneGeometry(40,w),m,0,.001,z+dx);trim.rotation.x=-PI/2;trim.castShadow=false
  }
 }
 const weave=mapped(room);weave.repeat.set(.25,.20);weave.offset.set(.715,.295);
 const blanket=mesh(scene,new T.SphereGeometry(1,64,48),pbr(0xffe3ce,.91,{map:weave,bumpMap:weave,bumpScale:.03}));
 const v=blanket.geometry.attributes.position;
 for(let i=0;i<v.count;i++){
  const x=v.getX(i),y=v.getY(i),z=v.getZ(i);
  v.setY(i,y*(1+.12*sin(x*26)+.074*cos(z*22)));v.setZ(i,z*(1+.027*sin(19*x)))
 }
 blanket.geometry.computeVertexNormals();
 const arena=new T.Group();scene.add(arena);
 const plate=mesh(arena,new T.CylinderGeometry(3.52,3.40,.156,120),pbr(0xa24d19,.53,{map:wood}),0,-.074,0);
 for(const [inner,outer,color] of [[3.31,3.52,0x8e140a],[3.284,3.333,0xffc138],[3.436,3.474,0xffe692],[2.962,2.974,0xf6b73f],[.73,.763,0xf5b93f],[.21,.23,0xf5b93f]]){
  const circle=mesh(arena,new T.RingGeometry(inner,outer,120),pbr(color,.32),0,.009+inner*.0008,0);
  circle.rotation.x=-PI/2;circle.castShadow=false
 }
 return {blanket,arena}
}
function contact(scene){
 const full=ao(scene,2.75,2.56,.52),tip=ao(scene,.58,.52,.61);
 return (pose,active=true)=>{
  full.visible=tip.visible=active&&pose.y>=0;
  if(!active)return;
  const {x,y,z}=pose;
  full.position.set(x+.081,.022,z+.11);tip.position.set(x,.024,z);
  full.material.uniforms.alpha.value=.51/(1+4*y);tip.material.uniforms.alpha.value=.67/(1+18*y)
 }
}
function sparkFan(scene){
 const rays=[],g=new T.ConeGeometry(1,1,5),gold=new T.MeshBasicMaterial({color:0xffd13c}),white=new T.MeshBasicMaterial({color:0xfffce5});
 for(let i=0;i<17;i++){
  const r=mesh(scene,g,i%3?white:gold);r.castShadow=false;r.visible=false;rays.push(r)
 }
 const axis=new T.Vector3(0,1,0),vec=new T.Vector3();
 return (t,x,y,z)=>{
  const u=t/.29;
  rays.forEach((s,i)=>{
   s.visible=u>=0&&u<1;if(!s.visible)return;
   const a=i*PI*2/rays.length+.18*cos(14*i);
   vec.set(cos(a),sin(a),.32*sin(i*22)).normalize();
   const r=.26+(1-(1-u)**3)*(1+.57*cos(i*5.4));
   s.position.set(x+r*vec.x,y+r*vec.y,z+r*vec.z);
   s.quaternion.setFromUnitVectors(axis,vec);
   s.scale.set(.052*(1-u),(.29+.16*sin(i*73))*(1-u*u),.048*(1-u))
  })
 }
}
export function makeStage(canvas,images,n,reduce=false){
 const gl=new T.WebGLRenderer({canvas,alpha:false,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
 gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(47,1,.065,80);
 scene.background=new T.Color(0xffe9c8);
 const key=new T.DirectionalLight(0xfff4de,2.17);
 key.position.set(-4.7,8.7,3.7);key.castShadow=true;
 Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.3,far:21});key.shadow.camera.updateProjectionMatrix();
 key.shadow.mapSize.set(768,768);key.shadow.bias=-.00019;key.shadow.normalBias=.014;key.shadow.radius=2;
 const fill=new T.HemisphereLight(0xfff7e6,0xffc293,1.39);
 const rim=new T.DirectionalLight(0xffddac,1.57);rim.position.set(3,3,-6);
 scene.add(key,fill,rim);
 const wood=mapped(images.wood),set=roomSet(scene,images.tatami,images.room,wood);
 const self=makeTop(scene,images.wood,wood,n),foe=makeTop(scene,images.wood,wood,n,true);
 const other=Array.from({length:n},(_,i)=>.90+.021*sin(6*PI*i/n)+.008*cos(2*PI*i/n));foe.update(other,false);
 const dust=shavings(scene,wood),cat=kitten(scene),flash=sparkFan(scene);
 const selfShade=contact(scene),foeShade=contact(scene),catShade=ao(scene,3.42,3.32,.85);
 const tool=new T.Group();scene.add(tool);
 const pad=mesh(tool,new T.BoxGeometry(.25,.112,.395),pbr(0x984c29,.89));
 mesh(tool,new T.BoxGeometry(.248,.042,.393),pbr(0x3f2720,.95),0,-.068,0);
 mesh(tool,new T.BoxGeometry(.10,.03,.397),pbr(0xf4c96d,.8,{map:wood}),.021,.06,0);
 const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),-1.026);
 const vector=new T.Vector3();
 function xy(x,y){
  ray.setFromCamera(new T.Vector2(x*2-1,1-y*2),cam);
  const p=ray.ray.intersectPlane(plane,vector);return p?{x:p.x,z:p.z}:null
 }
 // Project the same contact plane as xy(), including the off-center landscape camera.
 function screenPoint(x,z){
  vector.set(x,1.026,z).project(cam);
  return {x:(1+vector.x)/2,y:(1-vector.y)/2}
 }
 const zero={x:0,y:0,z:0,spin:0,tiltX:0,tiltZ:0};
 let editCat={x:1,z:-2,size:.43};
 function frame(w,h,t,run,special,contactPoint){
  if(canvas.width!==w||canvas.height!==h)gl.setSize(w,h,false);
  const wide=w>=h,ratio=w/h,unit=min(w*(wide?.196:.374),h*(wide?.334:.22));
  const k=run?(reduce?1:ease(.03,special?.94:.88,t)):0;
  const opening=special&&run?ease(0,.79,t):0;
  const hit=run?.hitTime,dt=hit!=null?t-hit:100;
  const fight=run&&special,impact=fight?t-(t<run.collisions[1]?run.collisions[0]:run.collisions[1]):dt;
  const shake=!reduce&&impact>0?.049*Math.exp(-impact*12)*sin(impact*66):0;
  const p=run?run.at(t):{self:zero,rival:null};
  const focus=run&&!fight?ease(.7,2.83,t):0;
  const track=run?.outcome==='cat'?focus:focus*.49;
  const distStart=h*1.075/unit;
  const distEnd=(fight?max(6.8,7.83/ratio):max(4.9,4.67/ratio));
  const distance=mix(distStart,distEnd*(1-.1*track),k);
  const elevation=mix(1.411,fight?.763:.237+.024*focus,k);
  const target=new T.Vector3(mix(0,fight?0:.32+.36*track,k)+shake,mix(1.03,fight?.54:.83,k),mix(0,fight?0:-.23-.76*track,k));
  cam.position.set(target.x,target.y+distance*sin(elevation),target.z+distance*cos(elevation));
  cam.lookAt(target);cam.aspect=ratio;cam.fov=49.88;cam.updateProjectionMatrix();
  const cy=mix(wide?.514:.585,fight?.485:.48,k);
  cam.projectionMatrix.elements[8]=1-2*mix(wide?.712:.5,.5,k);
  cam.projectionMatrix.elements[9]=2*cy-1;
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();cam.updateMatrixWorld();
  if(!run||k<.001){
   const q=xy(wide?.898:.834,wide?.19:.107);
   editCat={x:q.x+.06,z:q.z-.05,size:min(.71,(w/unit)*(wide?.085:.128))};
  }
  const {blanket,arena}=set;
  blanket.visible=k<.88;
  if(blanket.visible){
   const size=editCat.size;
   blanket.scale.set(size*3.15,size*1.56,size*2.47);
   blanket.position.set(editCat.x+size*.35,.08,editCat.z-size*2.93-k*6.1);
   blanket.rotation.y=-.4
  }
  cat.root.visible=!fight||k<.52;
  if(cat.root.visible){
   cat.pose(t,run,k,editCat,reduce);
   if(fight)cat.root.position.z-=k*9.4
  }
  catShade.visible=cat.root.visible;catShade.position.copy(cat.root.position);catShade.position.y=.02;catShade.scale.setScalar(cat.root.scale.x);
  arena.visible=!!fight;arena.position.y=-.193*(1-opening);
  foe.root.visible=!!fight;
  self.pose(p.self);selfShade(p.self);
  if(fight){
   self.root.position.multiplyScalar(opening);selfShade({...p.self,x:p.self.x*opening,z:p.self.z*opening});
   foe.pose(p.rival);foe.root.position.x+=5*(1-opening);foeShade({...p.rival,x:foe.root.position.x});
  }else foeShade(zero,false);
  dust.update(t,run?1:0);tool.visible=!run&&!!contactPoint;
  if(tool.visible){
   tool.position.set(contactPoint.x,1.117,contactPoint.z);
   tool.rotation.set(.086,-Math.atan2(contactPoint.z,contactPoint.x),-.18)
  }
  flash(impact,fight?0:1.03,fight?1.20:1.18,fight?.78:-.19);
  gl.render(scene,cam)
 }
 return {frame,xy,screenPoint,update:self.update,scatter:dust.scatter,reset:dust.clear}
}
