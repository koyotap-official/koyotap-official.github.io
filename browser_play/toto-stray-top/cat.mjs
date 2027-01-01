import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';
import {mesh,pbr} from './woodwork.mjs';
const {sin,cos,PI}=Math;
const clamp=x=>Math.min(1,Math.max(0,x));
function ease(a,b,x){const k=clamp((x-a)/(b-a));return k*k*(3-2*k)}
export function kitten(scene){
 const root=new T.Group(),head=new T.Group();root.add(head);scene.add(root);
 const snow=pbr(0xfff0d9),peach=pbr(0xff956e),ginger=pbr(0xda7125),dark=pbr(0x371e1c),ink=pbr(0x251415,.2),pink=pbr(0xed705f),chin=pbr(0xfac79a),stripe=pbr(0x9c4215);
 const shine=new T.MeshBasicMaterial({color:0xfffdf6});
 const whiskers=new T.MeshBasicMaterial({color:0xfffcd9,transparent:true,opacity:.76});
 const globe=new T.SphereGeometry(1,32,23);
 function ball(group,m,x,y,z,sx,sy,sz){
  const o=mesh(group,globe,m,x,y,z);o.scale.set(sx,sy,sz);return o
 }
 function arc(group,pts,r,mat){
  const curve=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)));
  const line=mesh(group,new T.TubeGeometry(curve,12,r,6,false),mat);line.castShadow=false;return line
 }
 const body=ball(root,ginger,.35,.59,-.77,1.12,.628,1.22);
 const breast=ball(root,snow,0,.52,.07,.72,.49,.67);
 const skull=new T.SphereGeometry(1,98,66);
 const vert=skull.attributes.position,rgb=[];
 const c0=new T.Color(0xfff5e4),c1=new T.Color(0xe98128),c2=new T.Color(0x9c4016);
 for(let i=0;i<vert.count;i++){
  const x=vert.getX(i),y=vert.getY(i),z=vert.getZ(i),abs=Math.abs(x);
  const beard=1-ease(.015,.075,y+.36-.71*Math.exp(-abs*5)-.048*cos(x*7));
  const brow=Math.max(0,1-Math.abs(abs-.31+.03*cos(y*7))/.08,1-abs/.083)*ease(.43,.74,y+abs*.41);
  const cheek=ease(.63,.89,abs)*(1-ease(.22,.35,Math.abs(y)))*ease(.18,.96,cos(y*25+abs*8));
  const dye=c1.clone().lerp(c2,Math.max(brow,cheek)).lerp(c0,beard*ease(-.2,.4,z));
  dye.multiplyScalar(1+.034*sin(i*41.73));rgb.push(dye.r,dye.g,dye.b);
  vert.setXYZ(i,x*(1+.13*Math.max(0,-y)),y,z)
 }
 skull.setAttribute('color',new T.Float32BufferAttribute(rgb,3));skull.computeVertexNormals();
 const face=mesh(head,skull,pbr(0xffffff,.87,{vertexColors:true}));face.scale.set(.94,.78,.784);
 const eyes=[],ears=[];
 for(const s of [-1,1]){
  const ear=new T.Group();head.add(ear);ear.position.set(.595*s,.47,.005);ear.rotation.z=-s*.39;ears.push(ear);
  const outline=new T.Shape();outline.moveTo(-.355,-.14);outline.quadraticCurveTo(-.285,.2,-.068,.578);
  outline.quadraticCurveTo(0,.686,.074,.578);outline.quadraticCurveTo(.283,.19,.355,-.14);outline.lineTo(-.355,-.14);
  const outer=mesh(ear,new T.ExtrudeGeometry(outline,{depth:.13,bevelThickness:.076,bevelSize:.06,bevelSegments:5,curveSegments:10}),ginger,0,0,-.11);
  const inner=mesh(ear,new T.ShapeGeometry(outline,20),peach,0,.016,.102);inner.scale.set(.77,.84,1);
  ear.rotation.y=.24*s;
  const eye=new T.Group();head.add(eye);eyes.push(eye);
  eye.position.set(s*.406,.035,.718);eye.rotation.y=s*.39;
  ball(eye,dark,0,0,0,.133,.16,.063);
  ball(eye,ink,-.008,-.008,.023,.105,.14,.068);
  ball(eye,shine,-.041,.052,.084,.038,.038,.016).castShadow=false;
  ball(eye,shine,.025,-.053,.091,.012,.012,.009).castShadow=false;
  const lid=arc(head,[[s*.24,.001,.764],[s*.39,-.033,.73],[s*.544,.028,.655]],.024,dark);eye.userData.lid=lid;
  const patch=ball(head,snow,s*.195,-.243,.677,.304,.235,.173);
  ball(head,chin,s*.553,-.155,.618,.126,.051,.021).rotation.y=s*.59;
  for(let j=0;j<3;j++){
   const h=-.224-.061*j;
   arc(head,[[.356*s,h,.808],[.72*s,h+.06-.046*j,.818],[s*(1.137-.032*j),h+.05-.118*j,.766]],.006,whiskers);
   ball(head,stripe,s*(.31+.035*Math.sin(j*4)),h,.835,.012,.012,.009)
  }
  arc(head,[[0,-.284,.869],[s*.048,-.333,.859],[s*.132,-.29,.852]],.012,dark)
 }
 ball(head,snow,0,-.434,.606,.264,.158,.189);
 const nose=ball(head,pink,0,-.187,.883,.105,.074,.055);
 ball(head,pink,0,-.231,.889,.055,.046,.037);
 arc(head,[[0,-.239,.893],[0,-.287,.877]],.011,dark);
 const paws=[];
 for(const side of [-1,1]){
  const hand=new T.Group();root.add(hand);
  const fore=ball(root,ginger,0,0,0,.245,.245,.245);
  ball(hand,snow,0,0,0,.326,.251,.346);
  for(let j=-1;j<=1;j++){
   ball(hand,snow,j*.15,-.012,.19+.036*(1-Math.abs(j)),.138,.169,.18);
   ball(hand,pink,j*.15,-.135,.22,.065,.044,.085)
  }
  ball(hand,peach,0,-.21,.036,.153,.058,.119);
  paws.push({hand,fore,side})
 }
 const shoulder=new T.Vector3(),vec=new T.Vector3(),forward=new T.Vector3(0,0,1);
 function pose(t,run,k,editor,reduce){
  const strike=run?.hitTime,contact=strike!=null,delta=contact?t-strike:-10;
  const alert=contact?ease(-1.08,-.71,delta):0;
  const wind=ease(-.51,-.128,delta),attack=ease(-.128,.10,delta),back=ease(.13,.72,delta);
  const breathe=reduce?0:cos(t*3.21);
  const f=1-k;
  root.position.set(T.MathUtils.lerp(editor.x,1.64,k),0,T.MathUtils.lerp(editor.z,-2.88,k));
  root.scale.setScalar(T.MathUtils.lerp(editor.size,1,k));
  root.rotation.y=-.24*k-.14*f;
  root.rotation.x=0;
  head.position.set(-.014,.783+.025*breathe+alert*.554,.066+.15*alert);
  head.rotation.set(-1.24*f-.084*k+.16*alert-.153*(wind-back),-.12*alert,-.12+.068*alert+.038*breathe+.16*(wind-attack));
  body.scale.y=.61+.031*breathe;breast.scale.y=.48+.135*alert;
  for(let i=0;i<2;i++){
   const eye=eyes[i];eye.visible=alert>.09;eye.userData.lid.visible=!eye.visible;
   eye.scale.y=Math.max(.026,alert*(1-.5*ease(-.04,.014,delta)*(1-ease(.016,.13,delta))));
   ears[i].rotation.z=(i?1:-1)*(-.44+.13*alert+.09*Math.pow(Math.max(0,cos(t*4+i)),12))
  }
  for(const {hand,fore,side:s} of paws){
   const moving=s===-1,w=moving?wind:0,a=moving?attack:0,b=moving?back:0;
   const swing=w-b;
   hand.position.set(.646*s+1.26*w-1.36*a+.10*b,
    .252+.19*f+1.15*w-.45*a-.70*b,
    .805+.21*f+.56*w+1.29*a-1.85*b);
   hand.rotation.set(-.63*swing,-.87*(a-b),-.28*swing);
   hand.scale.setScalar(1+.38*swing);
   shoulder.set(.54*s,.48+.20*alert,-.08);
   vec.subVectors(hand.position,shoulder);
   fore.position.lerpVectors(shoulder,hand.position,.495);
   fore.scale.z=.5*vec.length()+.09;fore.quaternion.setFromUnitVectors(forward,vec.normalize())
  }
 }
 return {root,pose}
}
