import * as T from '../vendor/three.module.min.js'
import {clamp,ease,edge} from './logic.js'
import {makeReach} from './reach.js'

const PI=Math.PI,TAU=2*PI
const {sin,cos,sqrt}=Math
export function makeWorld(fx=true,quality=false) {
 const scene=new T.Scene(),camera=new T.OrthographicCamera(0,360,-136,-552,1,2000)
 camera.position.z=1000
 const renderer=new T.WebGLRenderer({alpha:true,antialias:quality,preserveDrawingBuffer:true,powerPreference:'low-power'})
 renderer.setClearColor(0,0);renderer.setSize(quality?720:540,quality?832:624,false)
 const sun=(x,y,z,h,p)=>{const l=new T.DirectionalLight(h,p);l.position.set(x,y,z);scene.add(l)}
 scene.add(new T.HemisphereLight(0xfff8f1,0xdba8b7,1.71))
 sun(-4,6,5,0xffebcd,1.78);sun(5,2,4,0xfff3ee,.76);sun(2,4,-4,0xffdfb5,1.7)
 const cache=new Map(),unit=new T.SphereGeometry(1,18,12),tiny=new T.SphereGeometry(1,10,8)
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
      outgoingLight*=1.+n*${type==='cloth'?'0.19':'0.06'};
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

 const cloud=mat('#fff1da','cloth'),red=mat('#d32c42','cloth'),mint=mat('#42d5cf','cloth'),banana=mat('#ffb820','cloth'),butter=mat('#ffe077','cloth')
 function shadow(parent,x,y,z,w,h,opacity=.32){
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{opacity:{value:opacity}},
    vertexShader:'varying vec2 coord;void main(){coord=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 coord;uniform float opacity;void main(){vec2 v=2.*(coord-.5); float r=dot(v,v);gl_FragColor=vec4(.09,.029,.14,opacity*pow(max(0.,1.-r),1.55));}'})
  return mesh(parent,new T.PlaneGeometry(2*w,2*h),m,x,y,z)
 }
 // The body and wrap share the same center of rotation, even halfway through the roll.
 function arc(r,s){
  return (s.duo?36:71)*r+(s.duo?9:17)*sin(PI*r)
 }
 function lean(r,dir){return -dir*(.17*r+.09*sin(PI*r))}
 // The yellow sleeper braces with one arm and leg. The other two limbs
 // reach out of the bedding, bending at the elbow and knee as it gathers.
 function pullRig(){
  const root=group(scene)
  const upper=limb(root,banana,13.4),fore=limb(root,banana,12.7)
  const thigh=limb(root,banana,17.3),shin=limb(root,banana,15.8)
  const wrist=limb(root,butter,13.3),ankle=limb(root,butter,16.4)
  const palm=fist(root,skin,1).o
  const sock=group(root)
  ball(sock,0,1,0,16.6,21,15.5,cloud)
  ball(sock,2,13,1,16,12,15,banana,.08)
  ball(sock,-9,-4,1,9,11,11,cloud)
  ball(sock,0,-12,1,16,5,15,cloud)
  for(let k=-1;k<=1;k++)ball(sock,k*6,1,14,2.1,2.1,1.7,butter)
  const palmShade=shadow(root,0,0,0,25,20,.52)
  const toeShade=shadow(root,0,0,0,30,24,.5)
  const along=(a,b,r)=>a.map((v,j)=>mix(v,b[j],r))
  return (pose,x,t)=>{
   root.visible=!!pose&&pose.fade>0
   if(!root.visible)return
   const [hand,foot]=pose.points,fade=pose.fade
   const z=(v)=>mix(35,v,fade)
   const shoulder=[x+29,333,58]
   const palmAt=[mix(x+12,hand.x,fade),mix(352,hand.y,fade),z(134+hand.lift)]
   const elbow=[mix(shoulder[0],palmAt[0],.44)-10,
    Math.max(356,(333+palmAt[1])*.5+26+6*hand.reach),z(108+hand.lift)]
   const handBase=along(elbow,palmAt,.80)
   upper(shoulder,elbow);fore(elbow,handBase)
   wrist(along(elbow,palmAt,.55),along(elbow,palmAt,.69))
   at(palm,...palmAt);palm.scale.setScalar(.91+.07*hand.reach)
   palm.rotation.z=.22+.45*hand.reach+.2*clamp((hand.x-138)/34)
   at(palmShade,palmAt[0]+1,palmAt[1]+7,z(124+hand.lift))

   const hip=[x+19,392,40]
   const footAt=[mix(x+20,foot.x,fade),mix(491,foot.y,fade),z(137+foot.lift)]
   const knee=[mix(hip[0],footAt[0],.42)-14-11*foot.reach,
    mix(hip[1],footAt[1],.54)+10+7*foot.reach,z(87+foot.lift+28*foot.reach)]
   const toeAngle=.75+foot.reach*.73+.14*pose.tug+clamp((465-footAt[1])/100,-.22,.35)
   const heel=[footAt[0]-11*sin(toeAngle),footAt[1]-11*cos(toeAngle),footAt[2]-4]
   thigh(hip,knee);shin(knee,heel)
   ankle(along(knee,heel,.64),along(knee,heel,.8))
   at(sock,...footAt);sock.rotation.z=toeAngle;sock.rotation.x=-.16-.28*foot.reach
   at(toeShade,footAt[0]+2,footAt[1]+8,z(125+foot.lift))
  }
 }
 const poseFor=makeReach(),pull=pullRig()
 function person(i){
  const derm=i?skinB:skin,pj=i?(i===1?red:mint):banana
  const base=group(scene),bodyRig=group(base),head=group(bodyRig,0,0,59),open=group(head),closed=group(head),eyes=[],brows=[],ears=[]
  const pillow=group(scene)
  shadow(pillow,2,12,0,103,84,.48)
  const soft=new T.BoxGeometry(2,2,2,15,12,6),pos=soft.attributes.position
  for(let k=0;k<pos.count;k++){
   const x=pos.getX(k),y=pos.getY(k),z=pos.getZ(k)
   pos.setXYZ(k,76*x*(1-.15*y*y-.08*z*z),56*y*(1-.16*x*x-.11*z*z),14*z*(1.44-.52*x*x-.53*y*y))
  }
  soft.computeVertexNormals();mesh(pillow,soft,cloud,0,3,18)
  shadow(pillow,3,17,39,77,69,.46)
  shadow(base,4,150,1,90,178,.39)
  ball(bodyRig,0,99,30,46,60,26,pj)
  ball(bodyRig,0,133,32,43,14,22,i?cloud:butter)
  ball(bodyRig,0,59,44,25,12,12,cloud)
  for(let j=0;j<3;j++)ball(bodyRig,0,76+j*23,56-j,5,5,4,cloud)
  const legs=[],clutch=[],grip=[]
  for(const d of [-1,1]){
   const leg=group(bodyRig,d*21,128,20);legs.push(leg)
   ball(leg,0,37,0,20,50,19,pj)
   ball(leg,0,77,0,20,11,20,i?cloud:butter)
   ball(leg,0,98,-1,15,24,14,cloud)
   ball(leg,0,112,1,15,13,14,i?pj:banana)
   const arm=group(bodyRig,0,0,0)
   ball(arm,34*d,83,44,16,31,16,pj,.36*d)
   ball(arm,6*d,88,71+d*4,17,39,14,pj,d*1.06)
   ball(arm,-19*d,72,75+d*5,13,12,11,derm)
   for(let j=0;j<3;j++)ball(arm,-24*d,67+j*4,81+d*5,9,3,5,derm,-.13*d)
   clutch.push(arm)
   if(i){
    const fistRig=fist(base,derm,d).o
    const sockRig=group(base)
    ball(sockRig,0,0,0,16,23,15,cloud)
    ball(sockRig,0,-12,4,16,14,14,pj)
    for(let j=0;j<3;j++)ball(sockRig,-7+j*7,6,14,2.5,2.5,2,butter)
    grip.push({fistRig,sockRig,d})
   }
  }
  if(!i){
   ball(head,0,-4,-20,72,65,54,hair)
   for(const d of [-1,1])for(let j=0;j<3;j++)
    ball(head,d*(44+j*7),13+j*3,-13+j*4,19-j*2,47-j*4,28,j%2?shine:hair,d*(.22+j*.057))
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
   ball(head,0,-48,13,60,31,31,pj)
   ball(head,27,-61,-1,44,19,24,pj,-.28)
   ball(head,59,-42,9,16,29,17,pj,.66)
   ball(head,68,-24,29,14,14,14,cloud)
   ball(head,-3,-49,35,59,12,20,cloud,.05)
   for(let j=0;j<10;j++)ball(head,-53+j*11,-49+3*Math.sin(.6*j),46-Math.abs(5-j)*1.9,10.5,9.4,10.6,cloud)
  }else{
   ball(head,-10,-44,38,13,28,9,hair,-.56)
   const pin=group(head,-41,-25,38);pin.rotation.z=-.45
   ball(pin,0,0,0,15,7,5,gold)
  }

  for(const d of [-1,1]){
   const a=d*22
   ball(open,a,4,46,13,15,4,white)
   const eye=group(open,a,4,50);eyes.push(eye)
   ball(eye,0,0,0,7.8,10,3,pupil)
   ball(eye,-2,-4,3,2.3,2.3,1,white)
   tube(open,hair,1.85,[[a-13,-1,-3+50],[a-8,-8,49],[a,-11,49],[a+8,-8,49],[a+13,-1,47]])
   const brow=group(open,a,-16,45);brows.push(brow)
   tube(brow,hair,2.15,[[-9,0,1],[0,-2,1],[9,0,1]])
   tube(closed,hair,2.5,[[a-11,1,46],[a-6,6,48],[a,7,49],[a+7,5,48],[a+11,1,46]])
   ball(head,34*d,16,38,11,6.7,5,mat('#ff816f','skin'),d*.1)
  }
  ball(head,0,12,49,3,2.6,2,derm)
  const mouth=group(head,0,26,49)
  ball(mouth,0,0,0,10,11,2,lip);ball(mouth,0,0,1,8.8,10,1,'#601819')
  ball(mouth,4,5,2,4.4,3.8,1,'#ff6776')
  const smile=tube(head,dark,1.9,[[-11,21,46],[0,27,47],[11,21,46]])
  const tear=ball(head,-47,-3,38,5,9,4,mat('#69cfee','glaze'),-.23)
  return (s,x,t,b,slot,reduce,pose)=>{
   const win=s.ending==='win',lost=s.ending&&!win,hit=b?.hit||0,roll=b?.roll||0
   const wake=i&&s.ending==='wake'&&s.loser===slot
   const tense=(s.held?.i===slot&&s.heat>.68)||hit>.05
   const scale=s.duo?.72:.995,exposed=i?0:1-(s.sides.reduce((n,b)=>n+b.view[0]+b.view[1],0)/(2*s.sides.length))
   const jit=reduce?0:exposed*(lost?3:1.85)*sin(t*37)
   const other=s.sides.find(q=>q.roll>0),o=other?.roll||0
   const bump=s.duo?12:22
   const effort=pose?pose.fade*pose.points[pose.free].reach:0
   const shift=b?arc(roll,s)*b.dir:jit+(other?.dir||0)*bump*o+(pose?pose.fade*5-effort*9:0)
   const y=s.duo?263:259
   at(base,x+shift,y+roll*16,roll*18);at(pillow,x,y-13,0)
   base.rotation.z=b?lean(roll,b.dir):other?-.13*other.dir*o:0
   pillow.rotation.z=roll*.23
   pillow.position.x+=roll*12
   pillow.scale.set(s.duo?.69:1,s.duo?.9:1,1)
   base.scale.set(scale,s.duo?.965:1,1)
   bodyRig.rotation.y=0
   head.rotation.y=0
   bodyRig.position.z=roll*12;bodyRig.position.x=sin(roll*PI)*(b?.dir||0)*2
   head.scale.setScalar(s.duo?1.015:1)
   head.rotation.z=i?-.05-.07*sin(t*2)-.24*roll+hit*.21:.08+jit*.012
   head.rotation.y=i?((b.pin?.2:-.08)*b.dir*(1-roll)+roll*(reduce?0:TAU*b.dir)):-.12+sin(t*1.6)*.05
   head.position.y=sin(t*(i?3.4:2.7))*1.8
   const asleep=i?!wake&&!tense||roll>.72:win
   const grinning=win||roll>.85
   open.visible=!asleep;closed.visible=!!asleep
   eyes.forEach((e,k)=>{e.position.x=(k?22:-22)+(i?-4:4);e.scale.y=lost&&!i?.64:1})
   brows.forEach((m,k)=>m.rotation.z=(k?1:-1)*(wake||lost?.38:-.48))
   if(!i){
    pull(pose,x+shift,t)
    const reaching=!!pose&&pose.fade>0
    legs[1].visible=clutch[1].visible=!reaching
    const looking=reaching?pose.fade:0
    const target=looking?pose.points[pose.free]:null
    const gaze=target?clamp((target.x-x)/60,-1,1):0
    head.rotation.y+=looking*(.16+.22*gaze)
    head.rotation.z+=looking*(-.18*gaze+.09*effort)
    eyes.forEach((e,k)=>{
     e.position.x=(k?22:-22)+mix(4,5.3*gaze,looking)
     e.position.y=-4-looking*(pose?.free?4.2:2.2)
     e.scale.y*=1-.35*effort
    })
    if(looking)brows.forEach((m,k)=>m.rotation.z=(k?1:-1)*(-.1+.58*effort))
   }
   tear.visible=!i&&!win
   smile.visible=grinning;mouth.visible=!grinning
   mouth.scale.set(i?(wake?1.3:.62):lost?1.3:1.05,i?(wake?1.3:.58+.21*sin(t*4)):lost?1.47:.76,1)
   for(let k=0;k<2;k++){
    legs[k].rotation.z=(k?-1:1)*(.04+.082*exposed)+(i?0:jit*.027)
    legs[k].position.y=-128+exposed*sin(t*13+k*3)*5
   }
   // Draw the knees up before the kick, then flick one foot across the quilt.
   const kick=!reduce&&i&&!s.duo&&b.pin===1&&!roll
   const wind=kick&&s.held?.i===slot?clamp(s.held.grip*.65):0
   const flick=kick?sin(PI*clamp((1-hit)*2.5))*hit:0
   for(const {d,fistRig,sockRig} of grip){
    fistRig.visible=(b.pin===0||wake)&&!win&&roll<.12
    sockRig.visible=b.pin===1&&!win&&roll<.12
    const amt=hit*8+b.grab*5
    at(fistRig,d*(32-amt)+b.dir*amt,59+sin(t*3.4)*2-amt*.45,148)
    fistRig.rotation.z=d*.24;fistRig.scale.setScalar(.93+hit*.16)
    const snap=d<0?flick:0
    at(sockRig,d*23-snap*25,211+(reduce?0:sin(t*7+d)*4)-amt-wind*18+snap*23,146+wind*9)
    sockRig.rotation.z=d*(.34+wind*.35)-snap*.7
   }
  }
 }

 const cols=54,rows=48
 function duvet(slot){
  const g=new T.PlaneGeometry(1,1,cols,rows)
  const pos=g.attributes.position,tex=g.attributes.uv
  const cloth=mat('#d32343','cloth').clone()
  cloth.side=T.DoubleSide
  cloth.onBeforeCompile=p=>{
   p.vertexShader='varying vec2 vQuiltCoord;\n'+p.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvQuiltCoord=uv;')
   p.fragmentShader='varying vec2 vQuiltCoord;\n'+p.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 uv=vQuiltCoord;
    float grain=fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.745,72.138)))*3975.34)-.5;
    vec2 q=vec2(uv.x,1.-uv.y);
    float fluffy=min(min(q.y,1.-q.y),.88*min(q.x,1.-q.x));
    float trim=1.-smoothstep(.061,.068,fluffy+.005*grain);
    float seam=abs(sin((q.x*3.-q.y*3.)*3.14159)*sin((q.x*3.+q.y*3.)*3.14159));
    float line=1.-smoothstep(.015,.08,seam);
    vec2 tiles=q*vec2(2.,3.);
    tiles.x+=.5*mod(floor(tiles.y),2.);
    vec2 st=fract(tiles)-.5;
    st.x*=1.18;
    float a=atan(st.x,-st.y)+.35*floor(tiles.y);
    float ray=abs(mod(a+.6283185,1.256637)-.6283185);
    float dist=length(st)*(cos(ray)+1.67*sin(ray));
    float star=(1.-smoothstep(.287,.306,dist))*step(.09,fluffy);
    float raised=star*max(.0,1.-dist*3.);
    vec3 cream=vec3(1.,.845,.582);
    diffuseColor.rgb*=.98-.34*line;
    diffuseColor.rgb=mix(diffuseColor.rgb,cream*(.9+.22*raised-1.7*st.y),star);
    diffuseColor.rgb=mix(diffuseColor.rgb,cream,trim);
    `).replace('#include <opaque_fragment>',`
    ${fx?'outgoingLight*=1.+grain*(.17+.18*trim);outgoingLight+=vec3(.92,.60,.24)*pow(1.-abs(normal.z),3.)*.09;':''}
    #include <opaque_fragment>`)
  }
  cloth.customProgramCacheKey=()=> 'quilt'+fx
  const o=mesh(scene,g,cloth);o.frustumCulled=false
  const under=shadow(scene,0,0,94,1,1,.62)
  return (s,t,pose)=>{
   const b=s.sides[slot]
   o.visible=under.visible=!!b
   if(!b)return
   cloth.color.set(s.duo?slot?'#8f50ec':'#049991':'#dd233b')
   const r=b.roll,f=s.held?.i===slot?s.held:null
   const center=(s.duo?(slot?292:68):263)+b.dir*arc(r,s)
   const tilt=lean(r,b.dir)
   const outer=s.duo&&!slot?12:348
   const inner=edge(s,slot,.5)
   under.scale.set(mix(Math.abs(outer-inner)*.82,89,r),154,1);at(under,mix((outer+inner)/2,center+149*sin(tilt),r),427,97)
   const ulen=s.duo?48:63
   for(let v=0;v<=rows;v++){
    const q=v/rows
    const height=f?(pose?pose.points[f.row].q:(f.row?.81:.16)):0
    const grip=f?Math.exp(-(((q-height)/.26)**2)):0
    const own=f?clamp(f.pull/46):0
    const inside=edge(s,slot,q)+(pose?0:b.dir*grip*own*11)
    let pinchX=0,pinchY=0,ridge=0
    if(pose&&pose.fade){
     for(const point of pose.points){
      const w=pose.fade*Math.exp(-(((q-point.q)/.145)**2))
      pinchX+=w*clamp(point.x-12-edge(s,slot,point.q),-29,17)
      pinchY+=w*clamp(point.y-334-179*point.q,-44,44)
      ridge+=w*point.lift
     }
    }
    const x0=b.dir>0?outer:inside,x1=b.dir>0?inside:outer
    for(let u=0;u<=cols;u++){
     const p=u/cols,fringe=Math.min(p,1-p,q,1-q),bulk=sin(PI*p)
     const corner=Math.pow(2*p-1,7)*Math.pow(2*q-1,8)
     const wave=sin(PI*(3*p+3*q))*sin(PI*(3*p-3*q))
     const curl=9.9*Math.pow(Math.abs(wave),.47)
     const sidePull=b.dir<0?1-p:p
     const lift=grip*own*sidePull
     const taper=9*Math.pow(2*q-1,6)
     let x=mix(x0,x1,p)+(1-2*p)*taper+2.4*sin(9*q+3*p)+b.hit*6*sin(t*28+p*9)
     let y=312+201*q+6*sin(PI*p*2+q*2+t*.72)+22*Math.pow(2*p-1,4)*(1-q)
     const innerPull=sidePull**3
     x+=pinchX*innerPull
     y+=-corner*11*(2*p-1)-10*bulk*(1-q)+(pose?pinchY*innerPull:lift*(f?.shift||0)*.34)
     let z=106+10*bulk+curl+2.8*sin(PI*q)+2.4*sin(t*3.4+p*3)+(pose?ridge*innerPull:lift*22)
     z+=13*Math.exp(-(((fringe-.028)/.03)**2))-9*clamp(1-fringe/.026)
     z+=lift*5*sin(q*44+p*12)
     if(r){
      const a=(p-.5)*3.52
      const closing=ease(r*3.1)
      const rad=ulen-taper+curl*.64+9*sin(q*PI)
      const ax=sin(a)*rad,ay=(s.duo?40:43)+(s.duo?190:199)*q+6*sin(p*3+q*9)+5*cos(a)
      const X=center+ax*cos(tilt)+ay*sin(tilt)
      const Y=(s.duo?263:259)+r*16+ay*cos(tilt)-ax*sin(tilt)
      x=mix(x,X,closing)
      z=mix(z,91+r*18+cos(a)*(62+curl)+5*sin(q*26),closing)
      y=mix(y,Y,closing)
     }
     tex.setXY(v*(cols+1)+u,p,(1-q)+(r*.18*(p-.5)+sin(r*PI)*.085)*sin(q*PI))
     pos.setXYZ(v*(cols+1)+u,x,-y,z)
    }
   }
   pos.needsUpdate=tex.needsUpdate=true;g.computeVertexNormals()
  }
 }
 const play=person(0),right=person(1),left=person(2),a=duvet(0),b=duvet(1)
 return {canvas:renderer.domElement,draw(s,t,reduce=false){
  if(reduce)t=0
  const pose=poseFor(s,reduce)
  play(s,s.duo?180:94,t,null,-1,reduce,pose)
  right(s,s.duo?292:263,t,s.sides[s.duo?1:0],s.duo?1:0,reduce)
  left(s,s.duo?68:-450,t,s.sides[0],0,reduce)
  a(s,t,pose);b(s,t,pose);renderer.render(scene,camera)
 }}
}
