import * as T from '../vendor/three.module.min.js'
import {clamp,ease} from './logic.js'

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
 function person(i){
  const derm=i?skinB:skin
  const tee=mat(['#ffb410','#129598','#fe5360'][i],'cloth'),trim=mat(['#ed9408','#087576','#c03547'][i],'cloth')
  const torso=group(scene)
  const shirt=body(torso,tee,[[68,212],[65,147],[58,84],[58,44],[56,25],[50,14],[38,7],[24,6],[18,10]],0,0,1)
  shirt.scale.z=.69
  ball(torso,0,14,7,26,11,26,trim)
  ball(torso,0,11,11,23,10,25,tee)
  ball(torso,0,-1,16,17,24,19,derm)
  const arms=group(scene),left=arm(arms,derm,tee,15),right=arm(arms,derm,tee,15)
  const lh=fist(arms,derm,-1),rh=fist(arms,derm,1,true)
  const head=group(scene,0,0,24)
  const eyes=[],brows=[],ears=[]
  const specs=group(head,0,4,53),cheeks=group(head),whites=group(head),flush=group(head)
  cheeks.visible=whites.visible=flush.visible=false
  if(!i){
   ball(head,0,-4,-20,72,65,54,hair)
   for(const d of [-1,1])for(let j=0;j<3;j++)
    ball(head,d*(47+j*7),13+j*3,-13+j*4,19-j*2,47-j*4,28,j%2?shine:hair,d*(.22+j*.057))
  }
  for(const d of [-1,1]){
   ears.push(ball(head,d*55,11,1,13,15,10,derm))
   ball(head,d*57,12,9,6,8,2.4,blush)
  }
  ball(head,0,1,0,59,55,50,derm)
  ball(head,0,-24,-7,60,46,51,hair)
  // Overlapping hand-shaped hair locks follow the curvature of the cranium.
  for(const d of [-1,1]){
   ball(head,49*d,-14,11,9.2,32,16,hair,d*.2)
   const m=i?4:3
   for(let j=0;j<m;j++){
    const a=(j+.52)/m,xx=d*(a*49),yy=-41+a*a*16
    ball(head,xx,yy,31-12*a,13+i*2,31-5*a,13,j%2?shine:hair,-d*(.42+a*.42)+(i?-.46:.06))
   }
  }
  if(i){
   for(let j=0;j<6;j++)ball(head,-43+j*16,-52+Math.abs(j-3)*4,10,13,24,21,j%2?hair:shine,-.88)
   ball(head,-2,-42,36,29,11,12,hair,.56)
  }else{
   ball(head,-10,-44,38,13,28,9,hair,-.56)
   const pin=group(head,-41,-25,38);pin.rotation.z=-.45
   ball(pin,0,0,0,13,6,4,gold);ball(pin,0,0,4,8,1.35,1.1,hair)
  }
  for(const d of [-1,1]){
   const a=d*22
   // With the head facing forward z grows towards the viewer.
   const eye=group(head,a,4,48);eyes.push(eye)
   ball(eye,0,0,0,5.7,8.1,3,pupil)
   ball(eye,-1.4,-3.7,2.9,1.45,1.45,.5,white)
   if(!i)tube(eye,dark,1.06,[[d*2,-6,1],[d*6,-7,1],[d*7,-9,1]])
   const brow=group(head,a,-12,47);brows.push(brow)
   tube(brow,hair,1.7,[[-7,1,-3],[-3,-1,0],[3,-1,0],[7,1,-3]])
   for(let j=-1;j<=1;j++){
    const xx=34*d+j*4
    const z=50*sqrt(Math.max(.01,1-(xx/57)**2-(15/55)**2))
    ball(head,xx,16,z+.25,1.63,3.7,2.5,blush,-.31)
   }
   if(i){
    const glass=ring(specs,d*23,0,0,18,2.1,dark);glass.rotation.y=d*.13
    tube(specs,dark,1.8,[[d*40,-2,-2],[d*54,-5,-27],[d*58,-3,-49]])
    ball(cheeks,d*19,21,40,18,14,11,derm)
    ball(cheeks,d*25,20,51,5,2.7,1,blush,-d*.2)
    ball(whites,d*22,4,45,12,13,3.2,white)
    ball(flush,d*31,18,40,10.5,6,3,mat('#fb6143','skin'),d*.16)
    ball(flush,d*43,-11,42,2.7,5.7,3,mat('#83d9eb','glaze'),d*.42)
   }
  }
  if(i)tube(specs,dark,1.65,[[-6,-2,0],[0,-4,2],[6,-2,0]])
  ball(head,0,11,49,2.6,2.7,2.8,derm)
  const mouth=group(head,0,26,52)
  ball(mouth,0,0,0,10.8,11.9,1,lip);ball(mouth,0,0,1,10,11,1,'#4c171c')
  ball(mouth,0,5.5,2,7.4,4.7,.58,'#e75254')
  const teeth=ball(mouth,0,-8.7,2,6.1,2.1,.44,white)
  const smile=tube(head,dark,1.4,[[-10,23,46],[-5,26,47],[2,27,47],[10,23,46]])
  const flat=tube(head,dark,1.65,[[-8,27,46],[0,26,47],[8,27,46]])
  const sweat=ball(head,44,-6,41,3.3,6.4,3.8,mat('#8ad4f1','glaze'),.29)

  const joy=group(head),beard=group(head,0,0,65)
  const foamMat=mat('#fffbf6','silk')
  for(const d of [-1,1]){
   tube(joy,dark,2.4,[[d*22-10,4,48],[d*22,-3,51],[d*22+10,4,48]])
   ball(beard,d*11,20,-2,15,8,8,foamMat,-d*.32)
   ball(beard,32*d,34,-6,14,15,11,foamMat)
   ball(beard,37*d,-38,-15,20,15,11,foamMat)
  }
  for(let j=0;j<12;j++){
   const a=j*2.4,xx=sin(a)*(33-j*1.4)
   ball(beard,xx,46+j*2.2-Math.abs(xx)*.4,4*cos(a),13,12,11,foamMat)
   ball(beard,41*cos(a),-51+10*sin(a),-20+12*sin(a),18,17,16,foamMat)
  }
  const drop=group(beard,30,36,4)
  ball(drop,0,0,0,4,12,5,foamMat)
  const gem=mat('#fff4bf','glaze')
  for(let k=0;k<3;k++)ball(torso,0,40+k*32,43,3.5,3.5,2,gem)
  const party=group(head,-20,-49,12)
  const hat=mesh(party,new T.ConeGeometry(24,49,24),i?gold:mat('#1e99ff','silk'),0,-16,0)
  party.rotation.z=.28
  ball(party,0,-41,0,7,7,7,white)
  ring(party,0,-8,0,15.2,2.3,white,true)
  return (s,t,bottle,blast)=>{
   const bad=s.ending==='burst',win=s.ending==='win',out=s.ending!=null
   const big=s.big,coat=bad&&(i||big)?ease((s.age-.18)/.28):0
   const cock=s.warning?ease((.73-s.nextHit)/.48):0
   const punch=out?0:ease((.24-s.hitAge)/.24)
   const sway=s.hitAge<.34?sin(s.hitAge*16)*Math.exp(-7*s.hitAge):0
   const lean=i?(-12*cock+6*sway):s.opened*6
   const sc=i?1.04:1.065
   const base=i?285:74
   const x=base+(i?-4:5)+lean+(i?9:-5)*blast
   const y=(i?265:268)+sin(t*3.4+i)*1.9-(i?11:4)*blast+(win?sin(s.age*10+i)*3:0)
   at(torso,base,y+47,0);torso.scale.setScalar(sc)
   torso.rotation.z=(base-x)*.002
   at(head,x,y,40);head.scale.setScalar(sc)
   head.rotation.set(0,(i?-.17:.17)*(1-coat),i?-.04+.08*cock-.24*blast:.025-.09*s.opened+.11*blast)
   party.visible=big
   const laugh=win||i&&!bad&&!s.warning,shock=bad||!i&&(!s.active||s.foam>.64)
   joy.visible=!!laugh;whites.visible=!laugh;flush.visible=!!(!i&&shock)
   beard.visible=coat>0;beard.scale.setScalar(coat)
   drop.position.y=-ease((s.age-.5)/.55)*18
   specs.rotation.z=coat*.24;specs.position.y=coat?4:-4
   sweat.visible=!!(!i&&!win||i&&bad)
   smile.visible=!!win;mouth.visible=!win&&(i||shock)
   flat.visible=!win&&!shock&&!i
   teeth.visible=!bad
   mouth.scale.setScalar(shock?1.19:i?1.27:.89)
   eyes.forEach((e,k)=>{
    e.visible=!laugh;e.position.x=(k?22:-22)+(i?-3.9:3.9)*(1-coat)
    e.position.y=-6+coat*3;e.position.z=53
    e.scale.set(.94,(shock?.92:.82),1)
    brows[k].rotation.z=(k?1:-1)*(shock?-.5:i?.24:.39)
   })
   if(!i){
    const turn=s.opened*TAU*1.3
    const idle=!s.active?sin(t*3.3):0
    const hx=mix(bottle.x-16-10*sin(turn)+idle*3,bad?96:106,blast)
    const hy=mix(bottle.y-8-6*cos(turn)-3*idle,bad?329:351,blast)
    const p=[hx,hy,206]
    right([45,346,31],[57,398+s.opened*3,95],p)
    at(rh.o,...p);rh.finger.visible=false;rh.o.rotation.z=.4+sin(turn)*.44
    const other=[180-bottle.r+4,454,183]
    left([112,346,24],[109,438,69],other);at(lh.o,...other);lh.o.rotation.z=.67
   }else{
    const hx=180+bottle.r+51+23*cock-18*punch+15*blast+3*sin(t*4)
    const hy=391-25*cock+10*punch-(win?65:24)*blast+4*sin(t*2.6)
    const p=[hx,hy,191]
    right([322,346,26],[331,442-21*cock,115],p)
    at(rh.o,...p);rh.finger.visible=!out
    rh.finger.position.y=22;rh.finger.scale.y=21
    rh.o.rotation.z=1.45+.68*cock-.15*punch
    const l=[256+14*blast,464-41*blast,77]
    left([246,341,11],[237,438,48],l);at(lh.o,...l)
   }
  }
 }
 // The background table starts at y=488. Mask only the bodies behind it.
 const table=mesh(scene,new T.PlaneGeometry(360,80),new T.MeshBasicMaterial({colorWrite:false}),180,528,64)
 table.renderOrder=-10
 const pink=mat('#fa2459','glaze'),lime=mat('#13cb78','glaze')
 const fizz=mat('#fffdf6','glaze'),pearl=mat('#ffdfea','glaze'),mint=mat('#bfffc7','glaze')
 const shade=new T.ShaderMaterial({transparent:true,depthWrite:false,
  vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 p;void main(){vec2 q=2.*p-1.;gl_FragColor=vec4(.3,.04,.08,.56*pow(max(0.,1.-dot(q,q)),1.2));}'})
 mesh(scene,new T.PlaneGeometry(176,29),shade,180,510,111)
 const bottle=group(scene,180,507,120)
 const glass=new T.MeshPhongMaterial({color:'#c4faff',specular:0xffffff,shininess:63,transparent:true,opacity:.20,depthWrite:false,side:T.DoubleSide})
 const outline=new T.MeshPhongMaterial({color:'#fff9ff',transparent:true,opacity:.62,depthWrite:false})
 const profile=[[0,0],[31,0],[42,-1],[47,-7],[48,-17],[46,-48],[45,-83],[48,-115],[47,-127],[43,-138],[35,-149],[23,-159],[20,-165],[20,-185]]
 const shell=body(bottle,glass,profile,0,0,0)
 shell.renderOrder=2
 const pop=body(bottle,pink,[[0,-4],[37,-4],[43,-8],[44,-25],[42,-85],[45,-115],[44,-120],[0,-120]],0,0,0)
 const radius=y=>y<125?44:y<154?44-(y-125)*.73:Math.max(17,23-(y-154)*.62)
 for(const d of [-1,1]){
  tube(bottle,outline,1.45,profile.slice(2).map(([r,y])=>[d*r*.975,y,r*.23]))
  tube(bottle,outline,1.45,[[d*39,-105,25],[d*39,-124,25],[d*33,-141,20],[d*19,-156,14]])
  ball(bottle,d*38,-96,25,1.4,6,1.6,fizz)
 }
 for(const y of [-183,-175,-168])ring(bottle,0,y,0,21,2.4,outline,true)
 ring(bottle,0,-173,0,22.5,2.6,gold,true)
 const ridges=[]
 for(let n=0;n<5;n++)ridges.push(ball(bottle,(n-2)*16,-10,29-Math.abs(n-2)*5,13,11,14,pink))
 const foam=group(bottle),bubbles=[],froth=[]
 const head=body(foam,pearl,[[0,0],[1,0],[1,-.35],[1,-.6],[1,-.8],[1,-1],[0,-1]],0,0,0)
 const disk=ball(foam,0,0,0,1,6,1,fizz)
 for(let j=0;j<30;j++){
  const a=j*2.39996
  const radius=2+((j*7)%13)*.23
  const bub=group(bottle)
  const rim=ring(bub,0,0,0,radius,.49,outline)
  ball(bub,-radius*.4,-radius*.5,.5,.78,.76,.5,fizz)
  bubbles.push({bub,a})
 }
 for(let j=0;j<25;j++){
  const a=j*2.39996
  const bead=ball(foam,0,0,0,6,8,7,fizz)
  froth.push({bead,a})
 }
 const lid=group(scene,180,307,126)
 const cap=body(lid,gold,[[0,13],[24,13],[26,11],[26,-8],[24,-11],[20,-12],[0,-12]],0,0,0)
 const stripe=mat('#ffd830','glaze')
 for(let k=0;k<32;k++){
  const a=TAU*k/32
  ball(lid,25.3*sin(a),1,25.3*cos(a),1.22,10,1.25,stripe)
 }
 ring(lid,0,11,0,25.6,1.8,gold,true)
 const tickMark=ball(lid,0,0,26.7,3,8,1.6,mat('#fc5319','silk'))
 const impact=group(scene)
 for(const d of [-1,0,1])ball(impact,0,d*14,0,9,3,2,stripe,-.6*d)
 function drink(s,t,blast,reduce){
  const r=s.big?1.33:1,boost=s.big?1.12:1
  const hit=s.hitAge,shake=reduce?0:Math.exp(-6*hit)*sin(32*hit)
  const angle=.135*shake+(reduce?0:.025*s.wave*sin(t*32))
  bottle.rotation.z=angle;bottle.scale.set(r,boost,r)
  const color=s.big?lime:pink
  pop.material=color
  for(const o of ridges)o.material=color
  const rise=119+s.foam*64*(s.ending==='burst'?1-ease(s.age/.89):1),eff=radius(rise)
  head.material=s.big?mint:pearl
  head.position.y=118;head.scale.set(1,Math.max(2,rise-118),1)
  const verts=head.geometry.attributes.position
  for(let n=0;n<verts.count;n++){
   const a=TAU*Math.floor(n/8)/60
   const width=n%8===0||n%8===7?0:radius(118+verts.getY(n)*(rise-118))-.5
   verts.setX(n,width*sin(a));verts.setZ(n,width*cos(a))
  }
  verts.needsUpdate=true
  disk.position.y=rise;disk.scale.set(eff,5,eff)
  for(let j=0;j<froth.length;j++){
   const {bead,a}=froth[j],y=rise-(j%3)*3+sin(t*8+a)*2
   const k=radius(y)*(j<16?.84:.42)
   at(bead,k*sin(a),-y,k*cos(a))
   bead.scale.setScalar(4.3+(j%4)*1.15+s.foam)
  }
  for(let j=0;j<bubbles.length;j++){
   const {bub,a}=bubbles[j],p=(j*.618+t*(.18+.22*s.gas+.3*s.opened)*(1+(j%4)*.27))%1
   const x=sin(a+j*1.84)*36+sin(t*4+j)*2,y=16+p*103
   at(bub,x,-y,sqrt(45*45-x*x)+1.3)
   bub.scale.setScalar((.62+.4*s.gas)*Math.min(1,6*(1-p)))
  }
  const bad=s.ending==='burst',fly=ease(s.age/(bad?.52:.34))
  const up=(198+16*s.opened)*boost
  const x=180-up*sin(angle),y=507-up*cos(angle)
  const lidX=mix(x,bad?275:119,fly),lidY=mix(y,bad?177:341,fly)-sin(PI*fly)*(bad?95:17)
  at(lid,lidX,lidY,fly>0?225:128)
  lid.rotation.set(.12,s.opened*7.6,angle+fly*(bad?6.55:1.27))
  lid.scale.setScalar(r*(bad?1-.28*fly:1))
  impact.visible=!s.ending&&(s.warning||hit<.17)
  at(impact,180+48*r+13,hit<.17?397:351,213)
  impact.scale.setScalar(1+.2*sin(t*29))
  return {x,y,r:48*r}
 }
 const jets=[],drops=[],paper=[]
 for(let i=0;i<32;i++){
  jets.push(ball(scene,0,0,0,1,1,1,fizz))
  drops.push(ball(scene,0,0,0,1,1,1,i%3?fizz:pearl))
  paper.push(mesh(scene,new T.BoxGeometry(6,13,1.6),[gold,lime,pink,fizz,mat('#50beff')][i%5]))
 }
 function spray(s,t,cap){
  const bad=s.ending==='burst',a=s.age,big=s.big
  for(let i=0;i<32;i++){
   const p=i/31,dir=big&&i%2?-1:1
   const blob=jets[i],dot=drops[i],sheet=paper[i]
   const q=big?Math.floor(i/2)/15:p
   const r=(10+7*sin(i*3.81+t*21)**2)*(1-ease((a-.49-q*.21)/.25))
   blob.visible=bad&&a>q*.22&&r>.03
   if(blob.visible){
    at(blob,mix(cap.x,cap.x+dir*100,q)+5*sin(23*q+t*27),mix(cap.y+19,267,q)-64*sin(q*PI),202)
    blob.scale.set(r,r*1.24,r)
   }
   const f=(i*.618)%1
   const u=a-.13-f*.31
   dot.visible=bad&&u>=0&&u<1.15&&a<1.03
   if(dot.visible){
    at(dot,180+dir*(92+(f-.62)*410*u),245+u*(-260+156*sin(i*4))+540*u*u,218)
    dot.scale.set(4+f*4,8+f*6,6);dot.rotation.z=sin(i*94+u*4)
   }
   sheet.visible=s.ending==='win'
   if(sheet.visible){
    const z=Math.min(a,1.12)
    at(sheet,180+(f-.5)*380*ease(z/.59),307-z*(362+158*sin(i))+z*z*327,229)
    sheet.rotation.set(z*8+i,z*9+f,z*11+i)
   }
  }
 }
 const girl=person(0),boy=person(1)
 return {canvas:renderer.domElement,draw(s,reduce=false){
  const t=reduce?0:s.time
  const blast=s.ending?ease(s.age/.28):0
  const cap=drink(s,t,blast,reduce)
  girl(s,t,cap,blast);boy(s,t,cap,blast)
  spray(s,t,cap)
  renderer.render(scene,camera)
 }}
}
