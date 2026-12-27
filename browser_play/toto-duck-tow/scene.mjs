import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';

const pi=Math.PI,TAU=2*pi;
const waterShader=`
varying vec2 vUv;
uniform float time;
void main(){
 vec2 uv=vUv;
 vec2 p=uv*12.;
 float t=time*.62;
 vec2 u=p+vec2(sin(p.y*1.4+t)+cos(p.x*2.4-t),cos(p.x*1.2+t)+sin(p.y*1.9+t))*.053;
 vec2 tile=smoothstep(vec2(.46),vec2(.5),abs(fract(u)-.5));
 vec2 q=p*.82+vec2(.1*sin(t+p.y),.08*cos(t+p.x));
 float caustic=5.;
 vec2 id=floor(q),f=fract(q);
 float mx=6.;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
  vec2 g=vec2(float(x),float(y));vec2 k=g+id;
  vec2 rand=fract(sin(vec2(dot(k,vec2(12.7,31.17)),dot(k,vec2(26.95,18.33))))*4375.45);
  vec2 j=g+.50+.39*sin(t+rand*6.28)-f;float l=dot(j,j);
  caustic=min(caustic,max(l,mx));mx=min(mx,l);
 }
 float light=.42*pow(1.-clamp(caustic-mx,0.,1.),11.);
 float rim=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
 vec3 col=mix(vec3(.05,.84,.85),vec3(.00,.58,.76),uv.y);
 col+=.036*sin(t+u.x*1.55+sin(u.y*2.7))+.028*sin(1.5*t+u.y*2.3);
 col+=vec3(.55,.9,1.)*(light*.46+(tile.x+tile.y)*.073);
 col*=.71+.29*smoothstep(.014,.1,rim);
 if(rim<.018){
  float grout=min(abs(fract((rim==uv.x||rim==1.-uv.x?uv.y:uv.x)*12.)-.5)*24.,1.);
  col=vec3(.9,.98,.99)*(.88+.12*grout)*(.84+.16*sin(148.*rim));
 }
 gl_FragColor=vec4(col,1.);
}`;
export function counter(canvas,reduce=false){
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-50,50,50,-50,1,180);
 const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
 cam.position.set(50,-50,96);
 const water=new T.Mesh(new T.PlaneGeometry(100,100),new T.ShaderMaterial({
  vertexShader:'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:waterShader,uniforms:{time:{value:0}}
 }));water.position.set(50,-50,-3);scene.add(water);
 const key=new T.DirectionalLight(0xfff1d5,2.16);key.position.set(-40,80,60);
 const rim=new T.DirectionalLight(0xfffadd,1.75);rim.position.set(52,48,-25);
 scene.add(key,rim,new T.HemisphereLight(0xfffaff,0x95c7ff,1.9));
 const palette=new Map(),sphere=new T.SphereGeometry(1,16,11),unit=new T.TorusGeometry(1,.052,6,36);
 function mat(c){
  if(typeof c==='object')return c;
  if(!palette.has(c))palette.set(c,new T.MeshPhongMaterial({color:c,specular:0x888888,shininess:42}));
  return palette.get(c);
 }
 function group(parent=scene){const o=new T.Group();parent.add(o);return o}
 function mesh(parent,geom,c,x,y,z){
  const m=new T.Mesh(geom,mat(c));parent.add(m);m.position.set(x,y,z);return m;
 }
 function ball(p,c,x,y,z,w,h=w,d=w){let o=mesh(p,sphere,c,x,y,z);o.scale.set(w,h,d);return o}
 function flat(color,opacity=1){return new T.MeshBasicMaterial({color,transparent:opacity<1,opacity,depthWrite:opacity===1})}
 function ring(p,c,r,z=0){const m=mesh(p,unit,c,0,0,z);m.scale.setScalar(r);return m}
 function arc(p,c,x,y,z,r,thick,start,len){
  const m=mesh(p,new T.TorusGeometry(r,thick,7,14,len),c,x,y,z);m.rotation.z=start;return m;
 }
 const red=0xf73339,ink=0x201831,white=0xfffafa,gold=0xffc314,blush=0xff8476;
 const foam=flat(0xf0ffff,.69),glint=flat(0xffffff),shade=flat(0x06516c,.29),light=flat(0xaffffe,.54);
 function shadow(p,r){
   ball(p,shade,.14*r,-.28*r,-1.85,r,r*.91,.07);
   ball(p,shade,0,-.15*r,-1.65,.85*r,.8*r,.05);
   arc(p,foam,0,0,-.9,r*1.09,.105,3.5,1.84);arc(p,light,0,0,-.9,r*1.13,.11,.13,1.39);
 }
 function eye(p,x,y,z,r){
  const o=group(p);o.position.set(x,y,z);ball(o,ink,0,0,0,r,r*1.1,.72*r);
  ball(o,glint,-r*.25,r*.4,r*.75,r*.29);return o;
 }
 function duck(big){
  const root=group(),o=group(root);
  shadow(root,6.9);ball(o,gold,-.8,-1.3,3,7.15,6.32,3.9);
  ball(o,gold,-6.3,.62,3.4,2.8,1.8,1.65).rotation.z=-.32;
  ball(o,0xffb408,-2.7,-3.26,5.75,4.08,2.22,1.6).rotation.z=-.28;
  ball(o,0xffd329,-2.8,-2.8,6.28,3.72,1.96,1.6).rotation.z=-.28;
  ball(o,0xffce1a,1.15,2.16,6.7,5.37,5.3,4.56);
  ball(o,0xff680c,6.02,1.77,7.64,2.87,1,.94).rotation.z=.12;
  ball(o,0xff8d0a,6.23,2.52,8.31,2.76,1.26,1.21).rotation.z=.31;
  const e=eye(o,3.65,2.88,10.67,.91);
  ball(o,blush,2.75,.8,10.82,1.15,.78,.29);
  if(big){
    const hat=group(o);hat.position.set(-.18,6.15,9.1);hat.rotation.z=.36;
    ball(hat,0x19295a,0,-.21,.3,4.28,1.66,1.35);
    ball(hat,white,0,.42,.89,4.15,1.84,1.53);
    ball(hat,0x1d4184,0,.93,1.35,4.21,2.05,1.58);
    ball(hat,0xffc445,0,.6,2.99,.59);
  }else{
    ball(o,gold,-.38,6.81,7.32,1.05,1.65,.76).rotation.z=.53;
    root.scale.setScalar(.59);
  }
  const drop=ball(o,0x69dcff,3.65,1.8,11.7,.64,1,.55);
  return {root,o,e,drop};
 }
 function crab(){
   const root=group(),o=group(root);shadow(root,8.6);
   const zone=ring(root,flat(0xff9a98,.86),13.1,-1.5);
   const arms=[];
   for(const sign of [-1,1]){
    for(let i=0;i<3;i++){
      const leg=ball(o,0xe22c42,sign*(6.4+i*.99),-4.2+i*1.9,1,1.15,2.6,1);
      leg.rotation.z=sign*(.62-.13*i);
    }
    const arm=group(o);arm.position.set(sign*5.6,1.3,1);
    ball(arm,red,sign*1.35,1.65,0,1.37,3,1).rotation.z=-sign*.6;
    const claw=group(arm);claw.position.set(sign*2.97,4.8,1);
    arc(claw,red,0,0,0,2.11,1.49,2.43,4.55);
    ball(claw,red,0,-1,.23,3.2,2.59,1.74);
    for(let k of [-1,1])ball(claw,red,2.04*k,1.75,.21,1.15,1.8,1.09).rotation.z=.55*k;
    arms.push(arm);
   }
   ball(o,red,0,-1,2.4,7.21,5.49,3.62);
   ball(o,0xffaf6c,0,-4.58,4.35,3.95,1.7,1.04);
   ball(o,ink,0,.12,6.04,2.15,1.39,.47);
   ball(o,0xff6776,0,-.55,6.48,1.22,.56,.21);
   for(const s of [-1,1]){
     ball(o,white,s*2.34,4,4.73,2.27);eye(o,s*2.18,4.12,6.79,1.12);
     ball(o,blush,s*4.3,.43,5.28,.87,.48,.38);
   }
   return {root,o,arms,zone};
 }
 const ducks=[duck(true),duck(false),duck(false),duck(false)],crabs=[crab(),crab(),crab()];
 const line=ducks.slice(1).map(()=>ball(scene,0xfff6dd,0,0,.39,1,.52,.49));
 const bubbleMat=new T.MeshPhongMaterial({color:0x86efff,transparent:true,opacity:.28,shininess:20,specular:0xffffff,depthWrite:false});
 function bubble(p,x,y,r){
  const b=group(p);b.position.set(x,y,1);b.scale.setScalar(r);
  ball(b,bubbleMat,0,0,0,1);arc(b,foam,0,0,.12,.97,.035,0,6.28);
  arc(b,glint,-.05,.05,.52,.77,.066,1.93,.74);ball(b,glint,.59,-.51,.68,.09);
 }
 for(const x of [5,95])for(const y of [5,95]){
   bubble(scene,x,y,2.5);bubble(scene,x+(x<50?4:-4),y,1.32);
   bubble(scene,x,y+(y<50?-4:4),1.1);
 }
 function extrude(points,c,parent,z,bevel=.42){
  const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)));
  return mesh(parent,new T.ExtrudeGeometry(shape,{depth:.5,bevelSegments:4,bevelSize:bevel,bevelThickness:bevel}),c,0,0,z)
 }
 const stars=crabs.map(()=>{
   const g=group();shadow(g,5.3);bubble(g,0,0,5.7);
   const star=extrude(Array.from({length:10},(_,i)=>{const r=i%2?2.1:4.05;return [r*Math.sin(pi*i/5),r*Math.cos(pi*i/5)]}),0xffb604,g,3,.47);
   return {g,star};
 });
 const buoy=group();shadow(buoy,9.6);
 for(let i=0;i<8;i++)arc(buoy,i%2?white:red,0,0,1.25,7.57,2.36,i*pi/4,pi/4+.018);
 const arrow=extrude([[-1.1,3],[-1.1,.2],[-3,.2],[0,-3.5],[3,.2],[1.1,.2],[1.1,3]],0x95ed28,buoy,4);
 const lock=group(buoy);arc(lock,ink,0,1,2,1.8,.57,0,pi);ball(lock,ink,0,-.7,2,3.1,2.1,1.35);
 const target=ring(scene,flat(0xffffff),3.8,.3);
 const wakes=Array.from({length:12},()=>ring(scene,flat(0xc6ffff,.5),1,-1.36));
 const conf=Array.from({length:38},(_,i)=>ball(scene,[0xffd528,0xff488c,0xfffcde,0x92f75b,0x42ebfb][i%5],0,0,15,.55,1.32,.32));
 const dots=Array.from({length:12},()=>ball(scene,flat(0xfffbea,.64),0,0,-.36,.54,.54,.22));
 const mark=group();for(const k of [-1,1])ball(mark,red,0,0,1,.62,2.4,.3).rotation.z=k*.785;
 function draw(a){
   const time=reduce?0:a.time,age=a.end?a.time-a.end.t:0,t=Math.min(1,age/.62),lift=1-(1-t)**3;
   const win=a.end?.kind==='home',open=!a.level||a.stars.every(v=>v!==false);
   water.material.uniforms.time.value=time;
   const [gx,gy]=a.cfg.goal;buoy.position.set(gx,-gy,0);
   arrow.visible=open&&!win;
   arrow.position.y=gy>15?Math.min(gy-6,14.5)+Math.sin(time*3)*.75:0;
   lock.visible=!open;
   target.visible=!!a.target; if(a.target)target.position.set(a.target.x,-a.target.y,.35);
   crabs.forEach(({root,o,arms,zone},i)=>{
    const p=a.cfg.crabs[i];root.visible=!!p;if(!p)return;
    root.position.set(p[0],-p[1],0);
    const caught=a.end?.crab===i;
    const close=a.ducks.some(d=>Math.hypot(d.x-p[0],d.y-p[1])<19);
    zone.material.color.setHex(close?0xff3257:0xffae91);
    zone.material.opacity=close?.95:.78;
    o.rotation.z=caught?.14*Math.sin(t*15):.04*Math.sin(time*2+i);
    arms.forEach((arm,k)=>arm.rotation.z=(k?1:-1)*(caught?.45*lift:close?.28*Math.sin(time*14):.12*Math.sin(time*3)));
   });
   stars.forEach(({g,star},i)=>{
     const p=a.cfg.stars[i],dt=a.time-a.stars[i];g.visible=!!p&&(a.stars[i]===false||dt<.35);if(!g.visible)return;
     const k=a.stars[i]===false?0:dt/.35;
     g.position.set(p[0],-p[1]+k*5,1);g.scale.setScalar(1-k*k);star.rotation.z=.12*Math.sin(time*2+i);
   });
   const positions=[];
   ducks.forEach(({root,o,e,drop},i)=>{
     const d=a.ducks[i];root.visible=!!d;if(!d)return;
     let x=d.x,y=d.y,z=0;
     const caught=a.end?.who===i;
     if(caught){
       const [cx,cy]=a.cfg.crabs[a.end.crab];
       x+=(cx+(x<cx?-10:10)-x)*lift;
       y+=(cy-10-y)*lift-6*Math.sin(pi*t);z=12*lift;
     }
     if(win){
       const m=i?i-(a.ducks.length)/2:0;
       const endY=i?gy+(gy>50?-16:16):gy;
       x+=((i?Math.min(78,Math.max(22,gx))+m*13:gx)-x)*lift;
       y+=(endY-y)*lift-4*Math.sin(pi*t);
     }
     root.scale.setScalar((i ? .59 : 1)*(caught ? 1+lift*.62 : 1)*(!i&&a.held&&!a.end ? 1.09 : 1));root.position.set(x,-y,z);positions.push([x,y]);
     const right=Math.cos(d.dir)>=0;
     o.scale.x=right?1:-1;
     o.rotation.z=(right?1:-1)*(-.51*Math.sin(d.dir)+.05*Math.sin(5*time+i)+(caught?.5*lift:0));
     o.position.y=.28*Math.sin(time*3+i)+.4*Number(a.target!=null);
     e.scale.y=win?.22:caught?1.4:1;drop.visible=caught;
   });
   line.forEach((s,i)=>{
    s.visible=i<positions.length-1&&!(a.end?.kind==='caught'&&a.end.who===i+1&&t>.28);
    if(!s.visible)return;
    const [x,y]=positions[i],[xx,yy]=positions[i+1];
    s.position.set((x+xx)/2,-(y+yy)/2,.25);s.rotation.z=Math.atan2(y-yy,xx-x);
    s.scale.x=Math.hypot(xx-x,yy-y)/2;
   });
   wakes.forEach((m,i)=>{
    const b=a.ripples.at(-1-i*2);m.visible=!!b&&a.time-b.t<.88&&!reduce;
    if(!m.visible)return;
    const age=a.time-b.t;m.position.set(b.x,-b.y,-1.36);m.scale.setScalar(3.4+age*6);m.material.opacity=Math.max(0,.47-age*.54)
   });
   dots.forEach((m,i)=>{const p=a.ghost?.[i*3];m.visible=!!p&&a.travel<40;if(m.visible)m.position.set(p[0],-p[1],-.38)});
   mark.visible=!!a.miss&&a.travel<40;if(mark.visible)mark.position.set(a.miss.x,-a.miss.y,3);
   conf.forEach((o,i)=>{
    o.visible=win&&i<(reduce?9:38);if(!o.visible)return;
    const dir=2.4*i,r=lift*(10+((i*13)%26));
    o.position.set(gx+Math.sin(dir)*r,-gy+Math.cos(dir)*r+8*Math.sin(t*pi),15);
    o.rotation.z=i+t*7;
   });
   renderer.render(scene,cam);
 }
 return {draw,renderer};
}
