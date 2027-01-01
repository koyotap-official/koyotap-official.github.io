import * as T from '../vendor/three.module.min.js'
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)}

const PI=Math.PI,TAU=2*PI
const {sin,cos,sqrt}=Math
export function makeWorld(fx=true,quality=false) {
 const scene=new T.Scene(),camera=new T.OrthographicCamera(0,360,-126,-526,1,2000)
 camera.position.z=1000
 const renderer=new T.WebGLRenderer({alpha:true,antialias:quality,preserveDrawingBuffer:true,powerPreference:'low-power'})
 renderer.setClearColor(0,0);renderer.setSize(quality?720:540,quality?800:600,false)
 const sun=(x,y,z,h,p)=>{const l=new T.DirectionalLight(h,p);l.position.set(x,y,z);scene.add(l)}
 scene.add(new T.HemisphereLight(0xfff8f1,0xffc699,1.56))
 sun(-4,6,5,0xffebcd,1.78);sun(5,2,4,0xfff3ee,.76);sun(2,4,-4,0xffbd72,2.3)
 const cache=new Map(),unit=new T.SphereGeometry(1,18,12),tiny=new T.SphereGeometry(1,9,6)
 function mat(color,type='clay'){
  if(typeof color!=='string')return color
  const key=color+type;if(cache.has(key))return cache.get(key)
  let m
  if(type==='flat')m=new T.MeshBasicMaterial({color})
  else{
   const [specular,shininess]=({glaze:[0xac8971,65],skin:[0x251909,14],silk:[0x695146,32],broth:[0xffc882,85],cloth:[0x130d08,13],hair:[0x1b120d,37]})[type]||[0x2c211b,23]
   m=new T.MeshPhongMaterial({color,specular,shininess})
   if(fx){
    m.onBeforeCompile=p=>{
     p.fragmentShader=p.fragmentShader.replace('#include <opaque_fragment>',`
      float n=fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.745,72.138)))*4975.34)-.5;
      float edge=pow(1.-abs(normal.z),3.);
      outgoingLight*=1.+n*${type==='cloth'?'0.112':'0.046'};
      outgoingLight+=vec3(.99,.54,.18)*edge*(.034+.092*max(0.,normal.y));
      ${type==='broth'?`outgoingLight*=.91+.095*sin(vViewPosition.x*.126+sin(vViewPosition.y*.34)*3.)+.081*cos(vViewPosition.y*.23)+n*.09;`:''}
      #include <opaque_fragment>`)
    }
    m.customProgramCacheKey=()=>type
   }
  }
  cache.set(key,m);return m
 }
 function at(o,x,y,z){o.position.set(x,-y,z);return o}
 function group(parent,x=0,y=0,z=0){const g=new T.Group();parent.add(g);return at(g,x,y,z)}
 function mesh(p,geo,m,x=0,y=0,z=0){const o=new T.Mesh(geo,mat(m));p.add(o);return at(o,x,y,z)}
 function ball(p,x,y,z,a,b,c,m,rot=0){
  const o=mesh(p,Math.max(a,b,c)<8?tiny:unit,m,x,y,z)
  o.scale.set(a,b,c);o.rotation.z=rot;return o
 }
 function ring(p,x,y,z,r,thick,m,flat=false){
  const o=mesh(p,new T.TorusGeometry(r,thick,r<6?4:8,r<6?12:r>30?72:34),m,x,y,z)
  if(flat)o.rotation.x=PI/2
  return o
 }
 function tube(p,m,r,points){
  return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(([x,y,z])=>new T.Vector3(x,-y,z))),Math.max(12,points.length*3),r,8,false),m)
 }
 function body(p,m,profile,x,y,z){
  const o=mesh(p,new T.LatheGeometry(profile.map(([radius,y])=>new T.Vector2(radius,-y)),60),m,x,y,z)
  return o
 }
 const pupil=mat('#28161b','glaze'),white=mat('#fffefd','flat'),blush=mat('#fd8260','skin'),chin=mat('#d07a4a','skin')

 const hair=mat('#291c20','hair'),shine=mat('#402728','hair'),skin=mat('#ffb17c','skin'),skinB=mat('#ffa36b','skin')
 const gold=mat('#ffba23','glaze'),dark=mat('#281a1c'),lip=mat('#862b28','skin'),choc=mat('#623126','silk')
 const vector=new T.Vector3(0,1,0),diff=new T.Vector3(),cylinder=new T.CylinderGeometry(1,1,1,18)
 const mix=(a,b,t)=>a+(b-a)*t
 function limb(parent,m,r){
  const obj=mesh(parent,cylinder,m)
  const from=ball(parent,0,0,0,r,r,r,m),to=ball(parent,0,0,0,r,r,r,m)
  return (a,b)=>{
   const [x,y,z]=a,[X,Y,Z]=b
   diff.set(X-x,y-Y,Z-z)
   at(obj,(x+X)*.5,(y+Y)*.5,(z+Z)*.5)
   obj.scale.set(r,Math.max(.01,diff.length()),r)
   obj.quaternion.setFromUnitVectors(vector,diff.normalize())
   at(from,...a);at(to,...b)
  }
 }
 function arm(parent,derm,tee,r){
  const top=limb(parent,derm,r),fore=limb(parent,derm,r*.96),sleeve=limb(parent,tee,r*1.38)
  return (a,b,c)=>{
   top(a,b);fore(b,c);sleeve(a,a.map((v,i)=>mix(v,b[i],.35)))
  }
 }
 function fist(p,m,d,point=false){
  const o=group(p)
  ball(o,0,0,1,18,17,15,m)
  for(let j=0;j<3;j++)ball(o,d*(6-j*1.5),-8+j*8,9,12,5.7,8,m,-d*.26)
  ball(o,-d*7,-3,13,7,12,7,m,d*.54)
  const finger=ball(o,d*5,-19,2,6.8,18,7,m,-d*.03)
  finger.visible=point
  return {o,finger}
 }
return {T,scene,camera,renderer,canvas:renderer.domElement,group,at,mesh,ball,body,limb,arm,fist,mat,tube,ring,mix,clamp,ease,PI,TAU,cos,sin,sqrt,pupil,white,hair,shine,skin,skinB,gold,dark,lip,blush,choc,tiny,unit,chin}
}
