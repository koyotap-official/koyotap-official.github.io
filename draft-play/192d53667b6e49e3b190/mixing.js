'use strict';
// World space in millimetre-like stage units. The whisk and the batter share the
// same 3-D contact point. The retained wake is sampled in bowl coordinates.
function makeMix(T,turn,shade){
 const root=new T.Group(),whisk=new T.Group(),V=T.Vector3;
 const glaze=(color,shine=91)=>new T.MeshPhongMaterial({color,shininess:shine,specular:0x666057});
 const milk=glaze(0xfff6e2),ink=glaze(0x162c6d),red=glaze(0xb61124);
 const clay=turn(root,[[0,0],[139,0],[149,3],[152,16],[182,26],[209,37],[244,55],[282,80],[316,109],[345,142],[372,183],[396,233],[417,290],[429,342],[430,356],[428,365],[410,364],[406,338],[392,291],[370,239],[344,195],[312,153],[272,115],[225,85],[171,64],[108,53],[0,51]],milk);
 // Gentle ambient occlusion in the foot and inside lip.
 const pos=clay.geometry.attributes.position,col=new T.Color(),colors=[];
 for(let i=0;i<pos.count;i++){
  const y=pos.getY(i),a=clay.geometry.attributes.normal.getY(i),k=Math.min(1,.52+.48*y/126);
  col.setRGB(k,k,k).multiplyScalar(a>.03?.80+.20*Math.max(0,Math.min(1,(y-260)/105)):1);
  colors.push(col.r,col.g,col.b)
 }
 clay.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));milk.vertexColors=true;
 turn(root,[[429,347],[434,353],[435,360],[433,366],[429,370],[422,373],[414,373],[407,369],[404,363],[404,352],[410,350]],ink);
 turn(root,[[311,99],[324,112],[323,114],[309,101]],ink);
 turn(root,[[329,119],[335,126],[335,129],[326,120]],ink);
 turn(root,[[144,1],[152,2],[153,10],[150,12]],ink);
 root.add(whisk);
 // The wires reflect vertical window lights on both sides of the worktop.
 const steel=new T.ShaderMaterial({
  vertexShader:`varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 n;
  void main(){
    vec3 d=reflect(vec3(0.,0.,-1.),normalize(n));
    float stripe=abs(sin(3.8*d.x+1.4*d.y-.7*d.z));
    float s=0.32+0.54*smoothstep(.31,.87,stripe)+.27*d.y;
    s+=.7*pow(max(0.,dot(d,normalize(vec3(-.49,.8,.3)))),18.);
    gl_FragColor=vec4(vec3(1.,.965,.925)*clamp(s,.14,1.)+vec3(.02,.016,.015),1.);
  }`});
 const wires=[];
 for(let i=0;i<8;i++){
  const phi=i*Math.PI/8,pts=[];
  for(let j=0;j<=48;j++){
   const a=j*Math.PI/48,h=.5-.5*Math.cos(2*a);
   const radius=(13+240*Math.pow(h,.97))*Math.cos(a);
   pts.push(new V(radius*Math.cos(phi),319-(309-2*i)*h,radius*Math.sin(phi)));
  }
  wires.push(pts);
  const geo=new T.TubeGeometry(new T.CatmullRomCurve3(pts),58,4.45,9,false);
  whisk.add(new T.Mesh(geo,steel));
 }
 turn(whisk,[[0,305],[39,305],[42,309],[42,357],[39,361],[0,361]],steel);
 turn(whisk,[[0,353],[42,353],[47,359],[48,373],[46,404],[45,560],[52,659],[50,680],[42,696],[29,705],[0,709]],red);
 turn(whisk,[[46,371],[49,372],[49,377],[46,377]],steel);
 const history=Array.from({length:14},()=>new V(0,0,0));
 const u={progress:{value:0},spin:{value:0},head:{value:new T.Vector2()},track:{value:history},dir:{value:new T.Vector2()}};
 const dough=new T.ShaderMaterial({uniforms:u,
 vertexShader:`
 uniform float progress,spin;uniform vec2 head,dir;uniform vec3 track[14];
 varying vec3 normalW;varying vec2 pt;varying float fold,swirl;
 // The xyz return is height and gradient (dy/dx,dy/dz). Normal follows the
 // same displacement as the surface, including the lingering whisk trail.
 vec3 surface(vec2 p){
  float r=length(p)+.001; vec2 dr=p/r;
  float a=atan(p.y,p.x+.0001);
  vec2 da=vec2(-dr.y,dr.x)/r;
  float l=smoothstep(0.,95.,r), m=smoothstep(300.,385.,r);
  float s=3.*a+.044*r-spin+.92*sin(2.*a+.013*r+spin*.22)+.42*sin(.021*p.x+.012*p.y);
  vec2 ds=3.*da+.044*dr+.92*cos(2.*a+.013*r+spin*.22)*(2.*da+.013*dr)+.42*cos(.021*p.x+.012*p.y)*vec2(.021,.012);
  float s2=5.*a+.073*r-spin*1.54;
  float h=240.+.000153*r*r+17.*m;
  vec2 grad=.000306*p+.23*m*dr;
  float amp=l*(1.-m)*(1.27-.15*progress);
  h+=amp*(12.*sin(s)+4.4*sin(s2)+1.6*sin(2.8*s2-6.*a));
  grad+=amp*(12.*cos(s)*ds+4.4*cos(s2)*(5.*da+.073*dr)+1.6*cos(2.8*s2-6.*a)*(8.*da+.2044*dr));
  for(int i=0;i<14;i++){
    vec2 d=p-track[i].xy;
    float r2=dot(d,d)*.00021;
    float f=exp(-r2)*track[i].z*(1.-m);
    h+=f*(r2-.84);
    grad+=.00042*d*f*(1.84-r2);
  }
  vec2 q=p-head;
  vec2 front=q-44.*dir;
  float peak=53.*exp(-dot(front,front)*.00018);
  float furrow=-32.*exp(-dot(q,q)*.00042);
  // Sticky strands form between adjacent whisk loops.
  float ripple=sin(.122*q.x+.039*q.y+.77*sin(.051*q.y));
  float grip=exp(-dot(q,q)*.000114);
  float cling=grip*(48.+15.*ripple);
  grad+=grip*15.*cos(.122*q.x+.039*q.y+.77*sin(.051*q.y))*vec2(.122,.039+.039*cos(.051*q.y))-.000228*q*cling;
  h+=peak+furrow+cling;
  grad-=.00036*front*peak+.00084*q*furrow;
  swirl=s;fold=h;
  return vec3(h,grad);
 }
 void main(){
   pt=position.xz;
   vec3 hg=surface(pt);
   normalW=normalize(vec3(-hg.y,1.,-hg.z));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(pt.x,hg.x,pt.y,1.);
 }`,
 fragmentShader:`
 uniform float progress,spin; uniform vec2 head;varying vec3 normalW;varying vec2 pt;varying float fold,swirl;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float noise(vec2 p){
   vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }
 void main(){
   float r=length(pt);vec2 d=pt-head;
   float marbling=noise(pt*.013+vec2(.25*sin(swirl),.09*spin))+.11*sin(swirl)+.11*noise(pt*.19);
   float flour=smoothstep(.59,.905,marbling)*(1.-smoothstep(.0,.9,progress));
   vec3 n=normalize(normalW+(.11+.23*flour)*vec3(noise(pt*.45)-.5,0.,noise(pt*.35)-.5));
   vec3 light=normalize(vec3(-.58,.84,.27)),eye=normalize(vec3(.0,.67,.74));
   vec3 gold=mix(vec3(1.,.68,.211),vec3(1.,.759,.288),progress);
   vec3 base=mix(gold,vec3(1.,.95,.80),flour);
   float lightness=.615+.47*max(0.,dot(n,light));
   float ao=1.-.32*smoothstep(270.,393.,r)-.18*exp(-dot(d,d)*.000073);
   float shadow=smoothstep(211.,269.,fold);
   float spec=max(dot(normalize(light+eye),n),0.);
   vec3 shine=vec3(1.,.98,.86)*(.50*pow(spec,123.)+.092*pow(spec,25.));
   shine+=vec3(.28,.225,.121)*pow(max(0.,dot(n,normalize(vec3(.38,.89,.14)))),110.);
   vec3 rgb=base*lightness*mix(vec3(.95,.75,.56),vec3(1.),shadow)+shine*(1.-.79*flour);
   rgb=rgb*ao+vec3(.041)*(noise(pt*.39)-.5);
   gl_FragColor=vec4(rgb,1.);
 }`});
 const surf=new T.BufferGeometry();
 // Shared concentric mesh, center fan followed by rings.
 const pts=[0,0,0],idx=[],N=192,L=76;
 for(let j=1;j<=L;j++)for(let i=0;i<N;i++){
  let r=j*393/L,a=i*2*Math.PI/N,k=(j-1)*N+1;
  pts.push(r*Math.cos(a),0,r*Math.sin(a));
  const next=k+(i+1)%N,cur=k+i;
  if(j===1)idx.push(0,next,cur);
  else idx.push(cur-N,next,cur,cur-N,next-N,next);
 }
 surf.setAttribute('position',new T.Float32BufferAttribute(pts,3));surf.deleteAttribute('uv');surf.deleteAttribute('normal');surf.setIndex(idx);
 const batter=new T.Mesh(surf,dough);batter.frustumCulled=false;root.add(batter);
 shade(root,0,-2,18,366,338,.59);shade(root,49,-3,29,441,372,.29);
 // Ribbons of dough cling to the rising wires. Their tips stay on the
 // rotating balloon, but their feet lag behind the direction of travel.
 const strandGeo=new T.BufferGeometry(),strandIdx=[],rows=11,sides=9,total=10;
 const strandPos=new T.BufferAttribute(new Float32Array(total*rows*sides*3),3);
 for(let s=0;s<total;s++)for(let j=1;j<rows;j++)for(let i=0;i<sides;i++){
  const k=(s*rows+j)*sides,a=k+i,b=k+(i+1)%sides;
  strandIdx.push(a-sides,a,b,b,b-sides,a-sides)
 }
 strandGeo.setAttribute('position',strandPos);strandGeo.setIndex(strandIdx);
 const film=new T.MeshPhongMaterial({color:0xf7ae36,shininess:58,specular:0x605643,side:T.DoubleSide});
 const strands=new T.Mesh(strandGeo,film);strands.frustumCulled=false;root.add(strands);
 const anchor=new V(),direction=new V(),tmp=new V(),lag=new V(),coord=new V();
 function cling(){
  lag.set(u.dir.value.x,0,u.dir.value.y);
  for(let s=0;s<total;s++){
   const wire=wires[(s*3+2)%8],end=s<6?0:48,step=s<6?1:-1;
   let k=end;
   for(let j=0;j<20;j++){
    anchor.copy(wire[k]).applyQuaternion(whisk.quaternion).add(whisk.position);
    if(anchor.y<320+23*Math.sin(3.7*s))break;
    k+=step
   }
   k=Math.min(47,Math.max(1,k));direction.copy(wire[k+step]).sub(wire[k]).applyQuaternion(whisk.quaternion);
   direction.normalize();
   for(let j=0;j<rows;j++){
    let f=j/(rows-1),r=4.7+21*f*f;
    coord.copy(anchor).addScaledVector(direction,Math.min(51,105*f)).addScaledVector(lag,-33*f*f);
    coord.y+=f*(192-coord.y);
    for(let i=0;i<sides;i++){
     let a=2*Math.PI*i/sides;
     tmp.set(r*Math.cos(a),0,r*Math.sin(a));
     strandPos.setXYZ((s*rows+j)*sides+i,coord.x+tmp.x,coord.y,coord.z+tmp.z)
    }
   }
  }
  strandPos.needsUpdate=true;strandGeo.computeVertexNormals()
 }
 const vertical=new V(0,1,0),axis=new V();
 let prev=null,clock=0,spin=0,counter=0;
 function update(v,time){
  const dt=Math.min(.09,Math.max(0,(time-clock)/1000));clock=time;
  const t=v.pointer;
  let angle=5.86+(v.turns??v.mix)*5.5*Math.PI;
  let x=163*Math.cos(angle),z=146*Math.sin(angle);
  if(t){
   x=t.x-500;z=(t.y-560)/.67;
   const f=Math.max(1,Math.hypot(x,z)/224);x/=f;z/=f;
  }
  if(!prev||v.mix===0&&!v.stirring){
   for(let k of history)k.z=0;
   prev={x,z};spin=0;counter=0;u.dir.value.set(0,0)
  }
  const dx=x-prev.x,dz=z-prev.z,dist=Math.hypot(dx,dz);
  spin+=Math.max(-.8,Math.min(.8,(z*prev.x-x*prev.z)/39000));
  u.spin.value=spin*.94;
  if(dist>.05){
   u.dir.value.set(dx/dist,dz/dist);
   const n=Math.min(12,Math.max(1,Math.ceil(dist/28)));
   for(let j=1;j<=n;j++){
    counter+=dist/n;
    if(counter>=15){
     history.unshift(history.pop().set(prev.x+dx*j/n,prev.z+dz*j/n,26));counter=0
    }
   }
  }else u.dir.value.multiplyScalar(Math.exp(-dt*3));
  for(let k of history)k.z*=Math.exp(-dt*2.24);
  u.progress.value=v.mix;u.head.value.set(x,z);
  axis.set(.89-x*.0018,1.,-.29-z*.0012).normalize();
  const lift=v.stirring?Math.min(dist*1.8,22):0;
  whisk.quaternion.setFromUnitVectors(vertical,axis);
  whisk.position.set(x-axis.x*125,134+lift+Math.hypot(x,z)*.113,z-axis.z*125);
  cling();prev={x,z}
 }
 return {root,update}
}
