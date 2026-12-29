import * as T from '../vendor/three.module.min.js'
import {clamp,tip,stick,ramp} from './logic.js'

const PI=Math.PI,TAU=2*PI
const {sin,cos,sqrt}=Math
export function makeWorld(fx=true) {
 const scene=new T.Scene(),camera=new T.OrthographicCamera(0,360,-204,-512,1,2000)
 camera.position.z=1000
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'})
 renderer.localClippingEnabled=true;renderer.setClearColor(0,0);renderer?.setSize(720,616,false)
 const sun=(x,y,z,h,p)=>{const l=new T.DirectionalLight(h,p);l.position.set(x,y,z);scene.add(l)}
 scene.add(new T.HemisphereLight(0xfff8f1,0xffc699,1.56))
 sun(-4,6,5,0xffebcd,1.78);sun(5,2,4,0xfff3ee,.76);sun(2,4,-4,0xffbd72,2.3)
 const cache=new Map(),unit=new T.SphereGeometry(1,24,16),tiny=new T.SphereGeometry(1,12,10)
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
  const o=mesh(p,new T.TorusGeometry(r,thick,8,r>30?72:34),m,x,y,z)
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
  const shirt=body(torso,tee,[[60,160],[58,84],[58,44],[56,25],[50,14],[38,7],[24,6],[18,10]],0,0,1)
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

  const curves=group(head),spots=group(head,0,27,65),sides=[]
  for(const d of [-1,1]){
   tube(curves,dark,2.3,[[22*d-9,5,49],[22*d-5,0,50],[22*d,-2,50],[22*d+6,0,50],[22*d+9,5,49]])
   const cheek=ball(head,d*30,25,39,1,1,1,derm)
   sides.push(cheek)
   ball(spots,d*6,0,0,8,3.7,2,choc,d*.43)
   ball(spots,d*10,4,0,3,5,1.6,choc,d*.34)
   ball(spots,d*15,9,0,2,2.5,1.3,choc)
  }
  if(i===2){
   ball(head,0,-56,4,62,28,56,tee)
   ball(head,2,-39,39,62,8,34,trim);ball(head,0,-83,0,7,4,7,tee)
  }
  const zip=group(head,0,0,64)
  tube(zip,dark,1.8,[[-6,27,0],[0,25,0],[6,27,0]])
  function pose({x,y,base,scale,tilt,look,face,puff,open,grab,hand,t,flip,hero,small,aim,over}){
   const friend=!!i,angle=friend?look:look*.78
   at(torso,base,y+50*scale,friend?-6:0)
   torso.scale.setScalar(scale);torso.rotation.z=(base-x)*.003
   at(head,x,y,friend?36:21)
   head.scale.setScalar(scale)
   head.rotation.set(0,angle,tilt)
   const shock=face==='shock',mad=face==='mad',laugh=face==='laugh',go=face==='go'
   const blink=sin(t*2.8+i*3)>.996
   curves.visible=laugh
   const wide=go||shock
   whites.visible=wide
   eyes.forEach((e,j)=>{
    const d=j?1:-1
    e.visible=!laugh
    e.position.x=d*22+clamp((aim[0]-x)*.051,-4.9,4.9)
    e.position.y=-4-clamp((aim[1]-y)*.038,-2.2,3)
    e.position.z=wide?50:48
    e.scale.set(wide?.82:1,(blink&&!wide?.072:mad?.42:wide?.8:1),1)
    brows[j].rotation.z=go?d*.53:mad?d*.1:shock?-d*.32:0
    brows[j].position.y=go?17:shock?20:mad?10:14
    sides[j].visible=puff>.015
    sides[j].position.x=d*(22+16*puff)
    sides[j].scale.set(15+29*puff,11+22*puff,9+14*puff)
   })
   specs.position.y=go?4:laugh?1:-4;specs.rotation.z=go?.08*flip:0
   smile.visible=!friend&&(!shock&&!mad)
   sweat.visible=shock
   flat.visible=mad
   spots.visible=puff>.49
   zip.visible=puff>0
   mouth.visible=!(flat.visible||smile.visible||zip.visible)
   teeth.visible=go
   mouth.scale.set(1+1.86*open,1+1.46*open,1)
   mouth.position.y=-25-open*3
   const sc=scale
   arms.scale.setScalar(sc)
   at(arms,base,y+50*sc,0)
   const local=(x1,y1,z)=>[(x1-base)/sc,(y1-y)/sc-50,z/sc]
   if(!friend){
    const [hx,hy]=hand
    const hv=local(hx,hy,135),d=flip
    const elbow=local(mix(base-(small?-49:49)*d,hx-42*d,.27),Math.min(482,hy+39),74)
    left([small?d*43:-d*43,29,12],elbow,hv)
    at(lh.o,...hv);lh.o.rotation.z=d*.47
    rh.finger.visible=false
    if(small){
     const other=local(180-d*37,464,112)
     right([-d*42,30,6],local(base-57*d,489,80),other)
     at(rh.o,...other)
    }else{
     right([42,29,-8],[57,78,2],[56,136,10]);at(rh.o,56,136,10)
    }
   }else{
    const d=flip
    const handPos=(a,b)=>a.map((v,j)=>mix(v,b[j],grab))
    const l=handPos([-d*53,124,6],local(hand[0]-d*20,hand[1]-8,153))
    const r=handPos([d*36,over?34:56,77],local(hand[0]+d*4,hand[1]+17,158))
    const e=handPos([-d*56,73,1],local(hand[0]+d*46,hand[1]+27,109))
    const f=handPos([d*52,96,39],local(mix(hand[0],base,.61),hand[1]+49,140))
    left([-d*43,31,4],e,l);right([d*41,30,5],f,r)
    at(lh.o,...l);at(rh.o,...r)
    rh.finger.visible=grab<.17&&!go
    rh.o.rotation.z=d*(grab*.77+(over?.21:0))
    lh.o.rotation.z=d*-.67
   }
  }
  return {pose,show:b=>{head.visible=arms.visible=torso.visible=b}}
 }

 // An indexed chocolate shell. The ragged edge and vanilla under the
 // coating are made from the same 33 cross sections as the collision.
 function pop(){
  const pivot=group(scene),bar=group(pivot)
  const wood=mat('#efb268','cloth'),cream=mat('#fff1ca','cloth')
  ball(pivot,36,0,0,34,8,5,wood)
  const slat=mesh(pivot,new T.BoxGeometry(49,15,8),wood,33,0,0)
  const stamp=group(pivot,37,0,5)
  const label=document.createElement('canvas');label.width=192;label.height=64
  const labelMap=new T.CanvasTexture(label);labelMap.colorSpace=T.SRGBColorSpace
  const text=mesh(stamp,new T.PlaneGeometry(42,14),new T.MeshBasicMaterial({map:labelMap,transparent:true}))
  let prev=''
  function print(word){
   if(prev===word)return
   const ctx=label.getContext('2d')
   ctx.clearRect(0,0,192,64);ctx.textAlign='center';ctx.fillStyle='#6f361a'
   ctx.font='1000 50px system-ui';ctx.fillText(word,96,49,179);labelMap.needsUpdate=true;prev=word
  }
  const geo=new T.BufferGeometry(),positions=[],indices=[],coreIndices=[]
  const rows=33,count=19
  for(let r=0;r<rows;r++)for(let j=0;j<count;j++){
   positions.push(0,0,0)
   if(r<rows-1){
    const a=r*count+j,b=r*count+(j+1)%count
    const idx=j>=6&&j<=10?coreIndices:indices
    idx.push(a,b,a+count,b,b+count,a+count)
   }
  }
  const pos=new T.Float32BufferAttribute(positions,3);geo.setAttribute('position',pos)
  geo.setIndex([...indices,...coreIndices]);geo.addGroup(0,indices.length,0);geo.addGroup(indices.length,coreIndices.length,1)
  const shell=mat('#6b342b','clay'),pink=mat('#ff617d','clay')
  const mouthPlane=new T.Plane(new T.Vector3(-1,0,0),500)
  const matte=shell.clone(),berry=pink.clone(),center=cream.clone()
  for(const m of [matte,berry,center]){m.side=T.DoubleSide;m.clippingPlanes=[mouthPlane]}
  const candy=new T.Mesh(geo,[shell,shell]);bar.add(candy)
  const nuts=[]
  for(let j=0;j<16;j++){
   const spr=ball(bar,46+((j*13)%58),-14+(j*47)%29,13.4,3.4,1.6,1.6,j%3?gold:cream,j*9.1)
   nuts.push(spr)
  }
  let last
  function shape(len,bite,duo){
   const key=[len,duo,bite?.section?.join(',')].join(':')
   if(last===key)return
   last=key
   const coating=duo?berry:matte
   candy.material=[coating,bite?center:coating]
   for(let i=0;i<rows;i++){
    const y=(i-16)*22/16,ay=Math.abs(y)
    const curve=ay<12?0:10-sqrt(Math.max(0,100-(ay-12)**2))
    const z=ay>16?13*sqrt(Math.max(.001,1-((ay-16)/6)**2)):13
    const start=stick+curve,end=Math.min(len-curve,bite?.section[i]??len)
    const b=Math.max(start+.05,end),bevel=Math.min((b-start)*.35,7)
    const raw=b<len-curve-1.5
    const v=[[start,0],[start+.14*bevel,.59],[start+.48*bevel,.9],[start+bevel,.98],
     [mix(start,b,.47),1.03],[b-bevel,.98],[b-.38*bevel,.88],[b-.1*bevel,.55],
     [b,0],[b-.1*bevel,-.55],[b-.38*bevel,-.88],[b-bevel,-.98],
     [mix(start,b,.47),-1.03],[start+bevel,-.98],[start+.48*bevel,-.9],[start+.14*bevel,-.59],
     [start,-.4],[start,-.25],[start,-.1]]
    if(raw){
     v[5]=[Math.max(start,b-5),1];v[6]=[Math.max(start,b-3),.97];v[7]=[b+1.8,.86]
     v[8]=[b+2.1,.44];v[9]=[b+2.3,0];v[10]=[b+1.1,-.65]
    }
    for(let j=0;j<count;j++)pos.setXYZ(i*count+j,v[j][0],y,v[j][1]*z)
   }
   nuts.forEach((o,j)=>{o.visible=duo&&o.position.x<(bite?.section[Math.round(o.position.y/1.375+16)]??len)-7})
   pos.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere()
  }
  function show(x,y,a,d,len,bite,duo,word,z,limit=500){
   mouthPlane.normal.x=-d;mouthPlane.constant=limit-(d<0?360:0)
   pivot.visible=true;at(pivot,x,y,z)
   pivot.rotation.z=d>0?a:PI-a;pivot.rotation.x=-.27
   stamp.visible=bite?.amount===0
   if(stamp.visible){print(word);stamp.rotation.z=d>0?0:PI}
   bar.visible=!stamp.visible
   if(bar.visible){
    shape(len,bite,duo)
    nuts.forEach(o=>{o.visible=duo&&o.position.x<(bite?.section[Math.round(o.position.y/1.375+16)]??len)-7&&o.position.x*cos(a)+(d>0?x:360-x)<limit-1})
   }
  }
  return {show,hide(){pivot.visible=false}}
 }
 const girl=person(0),pal=person(1),second=person(2),main=pop(),other=pop()
 const flakes=[]
 for(let i=0;i<17;i++)flakes.push(mesh(scene,new T.DodecahedronGeometry(1,0),i%3?choc:'#fff3d2'))
 function draw(s,time,word,reduce,lite){
  if(renderer.domElement.width!==(lite?450:720))renderer.setSize(lite?450:720,lite?385:616,false)
  const t=reduce?0:time,d=s.dir,X=x=>d>0?x:360-x
  const end=!!s.bite,act=s.phase==='rush'||s.phase==='miss',awake=s.phase==='offer'
  const k=s.duo
  const hand=[X(s.x),s.y],target=tip(s);target[0]=X(target[0])
  const sag=end?ramp(s.age,.03,.3):0
  const fx=reduce?0:sin(t*2.7)
  const jolt=reduce?0:sin(s.grab*PI)*5
  const shocked=act||s.grab>.04||end&&s.age<.35
  const lost=end&&s.bite.amount<46
  const face=shocked?'shock':lost?'mad':'smile'
  const a=act?-.085:.03
  girl.pose({x:k?180:82-10*s.grab,y:k?296-14*s.lean:348+fx*1.6-jolt,base:k?180:84,scale:k?.92:1.22,tilt:a*d,look:.24*d,face,
    puff:0,open:0,grab:0,hand,t,flip:d,small:k,aim:end?[X(s.mx),s.my]:target,over:end})
  function diner(who,active){
   const flip=active?d:-d,go=active&&act,done=active?end:!!s.first
   const amount=active?s.bite?.amount:s.first?.amount
   const puff=done?(.14+.86*(1-amount/100))*(active?sag:1):0
   const open=active?s.jaw:0
   const scale=k?1.005:1.215
   const look=-flip*(go?.31:.15)
   const x=active?X(s.mx)+flip*(go?13:6):X(52)
   const y=active?s.my-(26+open*3)*scale+fx*(awake?1.6:0):345
   who.pose({x,y,base:active?X((k?302:273)-s.lean*27):X(52),
    scale,tilt:flip*(go?.135:done?-.075:.018),look,face:go?'go':done||!active||awake&&open<.1?'laugh':'smile',
    puff,open,grab:active?s.grab:0,hand,t:t+1,flip,aim:target,over:done})
  }
  second.show(k)
  diner(d===1?pal:second,true)
  if(k)diner(d===1?second:pal,false)
  const depth=s.mx+8
  const across=Math.abs((s.mx-s.x)*sin(s.a)+(s.my-s.y)*cos(s.a))
  const limit=act?mix(440,depth,ramp(s.p,.025,.30)*(1-ramp(across,31,63))):500
  main.show(hand[0],hand[1],s.a,d,s.len,s.bite,k,word,141,limit)
  if(k)other.show(180-d*37,464,.29,-d,s.len,s.first,true,word,119);else other.hide()
  flakes.forEach((flake,i)=>{
   const u=s.age/.45
   flake.visible=!reduce&&end&&u<1
   if(!flake.visible)return
   const rad=i*2.4,dist=28+u*(37+(i*17)%47)
   at(flake,X(s.contact.mx)+cos(rad)*dist,s.contact.my+sin(rad)*dist+40*u*u,208)
   flake.rotation.set(3*u,8*u,i);flake.scale.setScalar((1-u)*(2+i%4))
  })
  renderer.render(scene,camera)
 }
 return {canvas:renderer.domElement,draw}
}
