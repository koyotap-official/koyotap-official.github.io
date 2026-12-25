import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';
import {courses,guide,start,line,clamp} from './lane.mjs';

export function counter(canvas,reduce=false){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,5,-5,.1,40);
 const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
 camera.position.z=16;
 const sun=new T.DirectionalLight(0xfff2dc,2.25),rim=new T.DirectionalLight(0xa3e8ff,2.4);
 sun.position.set(-3,5,7);rim.position.set(4,5,-2);
 scene.add(sun,rim,new T.HemisphereLight(0xfff9ee,0xffcaad,1.65));
 const tau=2*Math.PI,sin=Math.sin,cos=Math.cos;
 const mats=new Map(),gloss=(color,shine=34,spec=0x342721)=>{
  if(color.isMaterial)return color;
  const id=color+'-'+shine+'-'+spec;
  if(!mats.has(id))mats.set(id,new T.MeshPhongMaterial({color,specular:spec,shininess:shine}));
  return mats.get(id);
 };
 const solid=color=>new T.MeshBasicMaterial({color});
 function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
 const group=(p,...v)=>add(p,new T.Group(),...v);
 function mesh(p,geo,c,...v){return add(p,new T.Mesh(geo,gloss(c)),...v)}
 const sphere=new T.SphereGeometry(1,22,14),bead=new T.SphereGeometry(1,10,7);
 function ball(p,c,x,y,z,w,h=w,d=w){const o=mesh(p,w>.22?sphere:bead,c,x,y,z);o.scale.set(w,h,d);return o}
 function tube(p,c,points,r,n=16){
   const curve=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));
   const o=mesh(p,new T.TubeGeometry(curve,n,r,7),c);
   for(const a of [points[0],points.at(-1)])ball(p,c,...a,r);
   return o;
 }
 function ring(p,c,x,y,z,r,t){return mesh(p,new T.TorusGeometry(r,t,9,48),c,x,y,z)}
 function relief(path,deep=.07,bevel=.035){return new T.ExtrudeGeometry(path,{depth:deep,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,curveSegments:9})}
 const ink=gloss(0x30191a,50,0x20120d),cream=gloss(0xfff3e2,22,0x251e14),white=solid(0xfffbea);
 const gold=gloss(0xffad09,48,0xffdf9c),navy=0x13364a,pea=0xdbff91;
 const shaderVertex='varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const shade=new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:shaderVertex,
   fragmentShader:'varying vec2 u;void main(){float a=length(u-.5)*2.;gl_FragColor=vec4(.014,.066,.080,.62*(1.-smoothstep(.35,1.,a)));}'});
 const plane=new T.PlaneGeometry(1,1);
 function shadow(p,x,y,z,w,h){const o=mesh(p,plane,shade,x+.055,y-.14,z);o.scale.set(w*2.7,h*2.7,1);return o}
 // Printed seigaiha arcs in the lacquer, with a slightly darker edge under the rails.
 const mat=new T.ShaderMaterial({vertexShader:shaderVertex,fragmentShader:`
 varying vec2 u;
 void main(){
  vec2 v=u*vec2(6.,12.);
  float mark=0.;
  for(int i=0;i<2;i++){
    vec2 q=vec2(fract(v.x+.5*mod(floor(v.y)-float(i),2.))-.5,(fract(v.y)+float(i))*.5);
    float r=length(q);
    mark=max(mark,(1.-smoothstep(.011,.024,abs(fract(r*7.+.08)-.5)/7.))*(1.-smoothstep(.54,.58,r)));
  }
  float light=clamp(1.-length((u-.51)*1.38),0.,1.);
  vec3 paint=mix(vec3(.022,.376,.379),vec3(.097,.60,.567),light)+mark*.035;
  paint*=.72+.28*smoothstep(.04,.12,min(u.x,1.-u.x));
  gl_FragColor=vec4(paint,1.);
 }`});
 mesh(scene,new T.PlaneGeometry(10,10),mat,0,0,-.12);
 const maple=gloss(0xd47722,47,0x98572a);
 for(const side of [-1,1]){
  const x=side*4.76;
  tube(scene,navy,[[-4.78,side*5,.02],[0,side*5,.02],[4.78,side*5,.02]],.123);
  tube(scene,maple,[[x,-4.75,.1],[x,0,.1],[x,4.75,.1]],.245);
  for(let k=0;k<3;k++){
   const a=(k-1)*.119;
   tube(scene,k===2?0xa9551d:0xf1943a,Array.from({length:15},(_,j)=>[x+a+.008*sin(j*3+k),-4.66+.66*j,.1+Math.sqrt(.245**2-a*a)]),.009,38)
  }
  for(const y of [-3.93,3.93])ball(scene,gold,x,y,.36,.092,.092,.041);
 }
 const starPath=new T.Shape();
 for(let j=0;j<10;j++){let a=tau*j/10,r=j%2?.51:1;starPath[j?'lineTo':'moveTo'](r*sin(a),r*cos(a))}
 starPath.closePath();const starGeo=relief(starPath,.15,.058);
 const heartPath=new T.Shape();heartPath.moveTo(0,-.93);heartPath.bezierCurveTo(-2, .37,-.54,1.58,0,.56);heartPath.bezierCurveTo(.54,1.58,2,.37,0,-.93);
 const heartGeo=relief(heartPath,.15,.07);
 function icon(p,geo,c,x,y,z,r){const m=mesh(p,geo,c,x,y,z);m.scale.setScalar(r);return m}
 const plate=group(scene,0,line);
 shadow(plate,0,0,0,1.53,1.48);
 ball(plate,0xb56204,0,-.03,.09,1.405,1.38,.09);
 ball(plate,gloss(0xffb619,22,0xd7831b),0,0,.16,1.35,1.33,.14);
 ring(plate,gold,0,0,.31,1.301,.095);
 ring(plate,0xffe775,0,0,.355,1.215,.023);
 icon(plate,starGeo,0xfff9c8,0,0,.31,.47);
 const glints=[];
 for(const [x,y] of [[-.94,.75],[.96,-.62]]){
  const g=group(plate,x,y,.6);glints.push(g);
  ball(g,white,0,0,0,.042,.235,.025);ball(g,white,0,0,0,.19,.039,.025);
 }
 // Deform real ellipsoids, keeping the markings tangent to the curved surface.
 function sculpt(p,x,y,z,w,h,d,paint,shape=1,shine=24,spec=0x292022){
  const geo=new T.SphereGeometry(1,68,40),pos=geo.attributes.position,cols=[],s=t=>Math.sign(t)*Math.abs(t)**shape;
  for(let i=0;i<pos.count;i++){
   const a=s(pos.getX(i)),b=s(pos.getY(i)),c=s(pos.getZ(i));
   pos.setXYZ(i,a*w,b*h,c*d);cols.push(...new T.Color(paint(a,b,c)).toArray());
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals();
  return mesh(p,geo,new T.MeshPhongMaterial({vertexColors:true,shininess:shine,specular:spec}),x,y,z)
 }
 const earShape=new T.Shape();earShape.moveTo(-.47,0);earShape.bezierCurveTo(-.55,.32,-.31,1.02,0,.93);earShape.bezierCurveTo(.28,.89,.56,.24,.47,0);earShape.closePath();
 const outer=relief(earShape,.25,.10),inside=relief(earShape,.04,.043);
 function kitten(index){
  const cat=group(scene),body=group(cat),face=group(body,0,.07,.8);
  const orange=index?0x656785:0xf99427,black=index?0xc97a37:0x463533;
  shadow(cat,0,-.12,0,1.48,1.3);
  ball(body,cream,0,-.19,.52,1.38,1.09,.5);
  const tail=group(body,0,.524,.34);
  tube(tail,orange,[[-.28,0,0],[-.17,.78,0],[.05,1.04,0]],.185);
  tube(tail,cream,[[.05,1.04,.02],[.24,1.07,.02],[.32,1.04,.02]],.191);
  tube(tail,black,[[.41,1.002,.046],[.48,.96,.046],[.52,.87,.046]],.164);
  for(const side of [-1,1]){
    const ear=group(face,side*.71,.48,.16);ear.rotation.z=-side*.38;
    mesh(ear,outer,cream);const mid=mesh(ear,inside,0xff8c95,0,.085,.37);mid.scale.set(.79,.76,1);
  }
  const eyes=[],smiles=[],paws=[];
  ball(body,0xce2224,0,-.81,.93,1,.33,.19);
  ball(body,gold,0,-1.11,1.26,.215);
  ball(body,ink,0,-1.16,1.478,.045);
  ball(body,gold,0,-1.08,1.475,.234,.024,.016);
  sculpt(face,0,0,.45,1.29,.96,.77,(a,b)=>b>.33+Math.pow(a+.71,2)*1.22&&a<0?orange:b>.39+(a-.73)**2*1.11&&a>=0?black:0xfff5e6,.86);
  for(const side of [-1,1]){
    const eye=group(face,side*.51,.02,1.18);eyes.push(eye);
    ball(eye,ink,0,0,0,.194,.211,.108);
    ball(eye,white,-.052,.077,.097,.054);
    const smile=group(face,side*.51,.025,1.24);smiles.push(smile);
    tube(smile,ink,[[-.15,-.025,0],[0,.065,0],[.15,-.025,0]],.037);
    const cheek=ball(face,0xff9e88,side*.772,-.254,1.108,.167,.105,.042);cheek.rotation.y=side*.4;
    for(const a of [-1,1]){
      tube(face,0xffe0b4,[[side*.993,a*.09-.14,.99],[side*1.18,a*.135-.14,.89]],.036);
    }
    tube(face,ink,[[0,-.14,1.24],[side*.09,-.241,1.25],[side*.19,-.22,1.24],[side*.216,-.16,1.24]],.029);
    const paw=group(body,side*.84,-1,1.2);paws.push(paw);
    ball(paw,cream,0,0,0,.39,.398,.32);
    for(let i=-1;i<=1;i++)ball(paw,cream,i*.175,-.176+Math.abs(i)*.04,.129,.136,.208,.147);
  }
  ball(face,0xff7865,0,-.113,1.297,.091,.065,.05);
  return {cat,face,eyes,smiles,paws,tail};
 }
 const cats=[kitten(0),kitten(1)];
 function tea(){
  const p=group(scene);shadow(p,0,0,0,.68,.63);
  ball(p,0xffffff,0,0,.37,.66,.66,.39);
  ring(p,0x314c86,0,0,.59,.61,.047);
  ring(p,cream,0,0,.68,.566,.058);
  ball(p,0x86b32a,0,0,.69,.526,.526,.08);
  ball(p,pea,-.24,.19,.758,.142,.066,.027).rotation.z=.7;
  return p;
 }
 const cups=[tea(),tea()];
 const sushi=group(scene),base=group(sushi),drop=shadow(scene,0,start,.035,1.06,.61);
 sculpt(base,0,-.136,.16,.839,.465,.32,()=>0xfff9ec,.7);
 for(let i=0;i<12;i++){
   const a=(i%6-2.5)*.24+.045*sin(8*i);
   ball(base,i%3?cream:0xfffce8,a,-.462+.21*Math.floor(i/6)+.19*a*a,.269,.143,.154,.095).rotation.z=sin(i*5.9)*.8;
 }
 const fish=sculpt(base,0,.082,.494,.953,.469,.296,(a,b,c)=>{
   const f=Math.sin(14.2*(a-.27*b-.16*b*b-.24*c));
   return f>.82?0xffcc93:f<-.61?0xf54418:0xff621c;
 },.77,38,0x995444);
 const arrow=group(scene);
 for(const side of [-1,1])for(let i=0;i<2;i++){
  const x=side*(1.29+i*.31);
  tube(arrow,0xffde41,[[x,start+.19,.46],[x+side*.19,start,.46],[x,start-.19,.46]],.066,7);
 }
 const stick=group(scene,0,-4.175,.39);
 const bar=mesh(stick,new T.BoxGeometry(1,.054,.046),aimColorMat(),0,0,0);
 function aimColorMat(){return solid(0xffeda8)}
 const grip=ball(stick,white,0,0,.04,.135);
 const flash=group(scene);
 for(let j=0;j<8;j++){const a=tau*j/8;ball(flash,white,.52*cos(a),.52*sin(a),2.32,.22,.046,.06).rotation.z=a}
 const dots=Array.from({length:68},()=>ball(scene,white,0,0,0,.07));
 const traceMat=solid(0x74cec3),aimColor=solid(0xffef99),trail=solid(0xfffbdb);
 const hearts=gloss(0xff3c61,26,0xffc6b6);
 const particles=Array.from({length:12},()=>icon(scene,starGeo,gold,0,0,3.28,.14));
 const marks=Array.from({length:courses.length},(_,i)=>ball(scene,0x10585a,(i-3)*.445,-4.59,.195,.108,.108,.069));
 function draw(s){
  const t=reduce?0:s.t,end=s.end,dt=end?s.t-end.t:0,done=!!end,
   pull=reduce?Number(done):1-(1-clamp(dt/.32,0,1))**3,pre=['ready','aim'].includes(s.phase);
  plate.position.x=s.plate;
  glints.forEach((o,i)=>o.scale.setScalar(.81+.43*sin(5*t+3*i)));
  marks.forEach((o,i)=>{o.material=i<s.level+Number(!!s.hit)?gold:i===s.level?white:gloss(0x10585a)});
  arrow.visible=s.phase==='ready';arrow.position.y=sin(t*5)*.039;
  cups.forEach((o,i)=>{const spot=s.c.cups?.[i];o.visible=!!spot;if(spot)o.position.set(...spot,0)});
  let x=s.x,y=s.y,z=.61;
  cats.forEach(({cat,face,eyes,smiles,paws,tail},i)=>{
    const p=s.c.cats[i];cat.visible=!!p;if(!p)return;
    const [cx,cy,r]=p,got=end?.kind==='cat'&&end.index===i;
    cat.position.set(cx,cy,.08);cat.scale.setScalar(r);
    const close=got&&pull>.39;
    tail.rotation.z=.24*sin(4*t+i);
    face.rotation.z=clamp((s.x-cx)*.054,-.16,.16);
    face.position.y=.068+.036*sin(t*3+i)+(got?.16*pull:0);
    eyes.forEach((o,j)=>{o.visible=!close;o.position.x=(2*j-1)*.51+clamp((s.x-cx)*.027,-.063,.063);o.scale.y=sin(2.33*t+i)>.994?.13:1;smiles[j].visible=close});
    paws.forEach((o,j)=>{
      const a=j*2-1;
      o.position.set(a*(.84+(got?pull*.124:0)),-1+(got?.135*pull:.023*sin(t*3+j)),got?1.19+pull*1.99:1.19);
    });
    if(got){x+=(cx-x)*pull;y+=(cy-.902*r-y)*pull;z+=pull*1.53}
  });
  if(s.hit){x+=(s.plate-x)*pull;y+=.065*pull;z+=.13*pull}
  if(end?.kind==='miss')y+=.706*pull;
  const tapping=s.phase==='aim';
  stick.visible=tapping;
  grip.position.x=s.slope*10/5.8;
  bar.scale.x=Math.max(.002,Math.abs(grip.position.x));bar.position.x=grip.position.x/2;
  sushi.position.set(x,y,z);
  base.rotation.z=tapping?-.092*s.slope:s.phase==='slide'?-.028*s.dx:end?.kind==='tea'?-.3*pull:0;
  base.scale.setScalar(1+(tapping?.075:0)+(reduce?0:Math.sin(Math.min(dt*10,Math.PI))*.111));
  fish.scale.y=1+.032*sin(4*t);
  drop.position.x=x+.075;drop.position.y=y-.135;drop.visible=!s.hit&&!(end?.kind==='cat'&&pull>.55);
  let n=0;
  function dot(x,y,m,z,size){
    if(n>=dots.length)return;
    const o=dots[n++];o.visible=true;o.material=m;o.position.set(x,y,z);o.scale.setScalar(size);
  }
  function track(paths,c){
   for(let i=1;i<paths.length;i++){
    const [a,b]=paths[i-1],[u,v]=paths[i],d=Math.hypot(u-a,v-b);
    for(let f=.18;f<d;f+=.34)dot(a+(u-a)*f/d,b+(v-b)*f/d,c,.077,.052);
   }
  }
  if(pre){
   if(s.ghost.length)track(s.ghost,traceMat);
   const aim=guide(s);aim.forEach(([a,b],i)=>dot(a,b,aimColor,.337,i===aim.length-1?.104:.071));
  }else track([...s.paths,[s.x,s.y]],trail);
  for(;n<dots.length;n++)dots[n].visible=false;
  const kick=[s.bounces.at(-1),s.flip].filter(Boolean).sort((a,b)=>b[2]-a[2])[0];
  flash.visible=!reduce&&!!kick&&s.t-kick[2]<.18;
  if(flash.visible){flash.position.set(clamp(kick[0]*1.18,-4.34,4.34),kick[1],0);flash.scale.setScalar(.42+4*(s.t-kick[2]))}
  particles.forEach((o,i)=>{
   const got=end?.kind==='cat',a=tau*i/12+1.1;
   o.visible=done&&(s.hit||got)&&i%2===0;
   if(!o.visible)return;
   const cat=got?s.c.cats[end.index]:null;
   o.geometry=got?heartGeo:starGeo;o.material=got?hearts:i%4?gold:white;
   const radius=(.52+pull*1.26)*(got?cat[2]:1);
   o.position.set((got?cat[0]:s.plate)+cos(a)*radius,(got?cat[1]:line)+sin(a)*radius*.78,3.4);
   o.scale.setScalar((i%4?.17:.145)*pull);o.rotation.z=.37*sin(a*8+t*6);
  });
  renderer.render(scene,camera);
 }
 return {draw,renderer};
}
