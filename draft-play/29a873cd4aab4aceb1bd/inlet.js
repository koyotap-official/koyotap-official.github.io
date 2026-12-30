'use strict';
// Shared presentation layer for the playable page and the two camera edits.
function inlet(canvas,record=false){
 const T=THREE,M=Tamo,pi=Math.PI,{sin,cos}=Math;
 const renderer=new T.WebGLRenderer({canvas,antialias:record||window.devicePixelRatio<1.4,alpha:false,preserveDrawingBuffer:record,powerPreference:'high-performance'});
 renderer.outputColorSpace=T.SRGBColorSpace;
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,20);
 const add=(o,x=0,y=0,z=0)=>{o.position.set(x,y,z);scene.add(o);return o};
 const mesh=(g,m)=>add(new T.Mesh(g,m));
 const basic=(color)=>new T.MeshBasicMaterial({color});
 add(new T.HemisphereLight(0xf2fbff,0x688c98,1.1));
 add(new T.DirectionalLight(0xfff9e8,1.45),-3,6,2);
 add(new T.DirectionalLight(0xd3edff,1),2,2,-4);
 let width,height,span=1,H=2,theta=.44,centerZ=0,centerY=0;
 const loader=new T.TextureLoader();
 const load=name=>new Promise((resolve,reject)=>loader.load(name,tex=>{tex.minFilter=T.LinearFilter;resolve(tex)},undefined,reject));
 const u={reef:{value:null},jetty:{value:null},clock:{value:0},ratio:{value:.5},screen:{value:new T.Vector2()},fish:{value:new T.Vector3()},ring:{value:new T.Vector4()},pulse:{value:new T.Vector4()},focus:{value:0},shoal:{value:new T.Vector3()},trend:{value:0}};
 const ready=Promise.all([load('reef.webp'),load('jetty.webp')]).then(([reef,jetty])=>{u.reef.value=reef;u.jetty.value=jetty});
 const vert=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.9998,1.);}`;
 const waves=`
  uniform float clock,ratio,focus,trend;
  uniform vec2 screen;
  uniform vec3 fish,shoal;
  uniform vec4 ring,pulse;
  float h(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
  float noise(vec2 p){
   vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1)),f.x),f.y);
  }
  float sq(float a){return a*a;}
  float bump(float a,float k){return exp(-a*a*k);}
  vec2 slopes(vec2 p){
   float t=clock;
   vec2 a=vec2(.13*t,.24*t);
   float r=noise(p*vec2(5.,9.)+a);
   float x=noise(p*vec2(8.,25.)+r*1.86+a);
   float z=noise(p.yx*vec2(15.,8.)+x*.67-a);
   return vec2(r*.57+x*.64-.6,z+.21*x-.6);
  }
 `;
 const sea=mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:vert,
 fragmentShader:`varying vec2 v;uniform sampler2D reef;`+waves+`
 void main(){
   vec2 p=vec2(v.x,v.y/ratio);
   vec2 n=slopes(p);
   vec2 q=vec2(.5)+((v-.5)*vec2(min(1.,ratio*2.),min(1.,.5/ratio)))*(.97-.15*focus);
   q+=n*.021+vec2(.0,.019*trend);
   vec3 base=texture2D(reef,clamp(q,.001,.999)).rgb;
   base*=.93+.16*noise(p*6.+clock*.23);
   base=mix(base,vec3(.008,.195,.34),.20+.21*v.y);
   float caustic=bump(n.x+.4*n.y-.06,261.);
   base+=vec3(.09,.215,.197)*caustic*max(.13,1.-v.y*1.2);
   vec2 a=v-fish.xy-vec2(.032,-.053);
   a.y/=ratio;
   vec2 mark=vec2(dot(a,vec2(cos(shoal.z),sin(shoal.z))),dot(a,vec2(-sin(shoal.z),cos(shoal.z))));
   float shade=exp(-sq(mark.x/(fish.z*.45))-sq(mark.y/(fish.z*.117)));
   float basket=length((v-ring.xy-vec2(.023,-.068))*vec2(1.,-1./ratio));
   base*=1.-(shade*.58+.25*bump(basket,5.3)+.31*bump(basket-ring.z,640.))*(1.-focus*.88);
   gl_FragColor=vec4(base,1.);
 }`}));
 sea.frustumCulled=false;sea.renderOrder=-100;
 const surface=mesh(new T.PlaneGeometry(10,10),new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,
 vertexShader:`varying vec3 P;void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
 fragmentShader:`varying vec3 P;`+waves+`
 void main(){
   vec2 v=gl_FragCoord.xy/screen;
   vec2 p=P.xz;
   vec2 n=slopes(p*.95);
   vec2 d=p-shoal.xy;
   float a=length(d);
   float c=length(p-pulse.xy);
   float wr=sin(131.*c-11.*clock)*bump(c-pulse.z,134.)*pulse.w;
   vec2 dir=vec2(cos(shoal.z),-sin(shoal.z));
   vec2 q=vec2(dot(d,dir),dot(d,vec2(-dir.y,dir.x)));
   float rem=length(q*vec2(.54,1.));
   float row=sin(175.*rem-9.*clock)*exp(-rem*10.)*(1.-focus);
   n+=.15*wr*(p-pulse.xy)/max(.01,c)+row*d/max(.01,a)*.21;
   float small=noise(p*vec2(33.,71.)+n*2.+clock*.61);
   float r=small*.26+n.y+.42*n.x;
   float sky=smoothstep(.12,.61,r);
   float edge=.27+.73*smoothstep(.22,1.,abs(v.x-.7)+v.y*.82);
   float hit=pow(max(0.,1.-17.*sq(r-.54)-5.*sq(n.x-.18)),5.)*edge;
   float glare=smoothstep(.84,1.,small)*edge;
   float foam=(smoothstep(.61,.94,small+.18*abs(wr))*.68*abs(wr)+smoothstep(.48,.91,small)*bump(rem-.073,354.)*.55*(1.-focus));
   float shine=clamp(.53*hit+.26*glare+foam,0.,1.);
   vec3 color=mix(vec3(.015,.45,.62),vec3(.51,.89,.97),sky);
   color=mix(color,vec3(1.,1.,.98),smoothstep(.03,.6,shine));
   float veil=.058+.26*sky+.052*n.x+.042*sin(122.*p.y+n.y*4.+clock);
   gl_FragColor=vec4(color,clamp(veil+shine+.16*abs(wr),.025,1.)*(1.-.72*focus));
 }`}));
 surface.rotation.x=-pi*.5;surface.renderOrder=10;
 const dock=mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:u,transparent:true,depthTest:false,depthWrite:false,vertexShader:vert,
 fragmentShader:`varying vec2 v;uniform sampler2D jetty;uniform float ratio,focus,trend;
 void main(){
   vec2 a=vec2(v.x,v.y/(ratio*.49));
   if(a.y>1.)discard;
   vec4 j=texture2D(jetty,a);j.a*=1.-smoothstep(.0,.46,focus);
   gl_FragColor=j;
 }`}));
 dock.frustumCulled=false;dock.renderOrder=70;
 const nets=[dropNet(T,.60),dropNet(T,.80)];nets.forEach(b=>add(b.group));
 const shoal=new Map();
 const leader=mesh(new T.CylinderGeometry(.00077,.00077,1,5),new T.MeshBasicMaterial({color:0xfaffff,transparent:true,opacity:.62,depthWrite:false}));
 leader.renderOrder=19;
 function cylinder(radius,mat,n=10){
   const o=mesh(new T.CylinderGeometry(radius,radius,1,n),mat);return o
 }
 const rope=cylinder(.0056,new T.MeshPhongMaterial({color:0x141a22,shininess:31}));
 const braidMat=new T.MeshPhongMaterial({color:0xfbbd21,shininess:37});
 const bands=Array.from({length:7},()=>cylinder(.0081,braidMat));
 const v1=new T.Vector3(),v2=new T.Vector3(),up=new T.Vector3(0,1,0),vec=new T.Vector3();
 function link(o,A,B,offset=.5,size=1){
    vec.subVectors(B,A);o.position.lerpVectors(A,B,offset);
    o.scale.y=vec.length()*size;o.quaternion.setFromUnitVectors(up,vec.normalize())
 }
 const sprayG=new T.BufferGeometry(),drops=196,coords=new Float32Array(3*drops),lifes=new Float32Array(2*drops);
 sprayG.setAttribute('position',new T.BufferAttribute(coords,3));sprayG.setAttribute('state',new T.BufferAttribute(lifes,2));
 const spray=add(new T.Points(sprayG,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,
 vertexShader:`attribute vec2 state;varying float opacity;uniform vec2 screen;
 void main(){opacity=state.y;gl_PointSize=state.x*screen.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying float opacity;
 void main(){vec2 v=gl_PointCoord-.5;float d=length(v);if(d>.5)discard;
 float light=1.-smoothstep(.08,.25,length(v+vec2(.14,.175)));float rim=smoothstep(.28,.48,d);
 gl_FragColor=vec4(mix(vec3(.36,.83,.98),vec3(1.),rim+light),opacity*(.28+rim*.61+light));}`
 })));spray.frustumCulled=false;spray.renderOrder=30;
 const arc=[];
 let pulseTime=-10,pulseStrength=0,lastTail=-1;
 function burst(t,x,z,count,r,force){
   u.pulse.value.set(x,z,r,0);pulseTime=t;pulseStrength=force;
   for(let i=0;i<count;i++){
     const a=i*2.4+2*t,rn=.5+.5*sin(41.17*i+t*13.4),v=.087+rn*.49;
     arc.push({x:x+r*cos(a),z:z+r*sin(a),t,vx:v*cos(a),vz:v*sin(a),vy:(.32+1.44*(.5+.5*cos(i*22.38)))*force,size:.003+rn*.009})
   }
   if(arc.length>drops)arc.splice(0,arc.length-drops)
 }
 function effects(s){
   for(const e of s.events){
     if(e.id==='tail')burst(e.t,e.x,e.z,21,.025,.66);
     if(e.id==='surface'||e.id==='splash')burst(e.t,e.x,e.z,58,s.d/2,.91);
     if(e.id==='deflect'||e.id==='land')burst(e.t,e.x,e.z,65,.09,1.07)
   }
 }
 function resize(w,h,r=1.5){
   width=w;height=h;renderer.setPixelRatio(r);renderer.setSize(w,h,false);
   u.ratio.value=w/h;u.screen.value.set(canvas.width,canvas.height)
 }
 function view(s){
   const goal=s.state==='won'?M.smooth(s.age/.82):0;
   const follow=s.inside?M.smooth((s.y-.1)/(.13+s.d)):0;
   const swing=goal*.118*sin(1.6*s.age);
   theta=.46-.31*follow+.069*goal*sin(s.age*1.8);centerY=follow*(s.fy+.08);centerZ=follow*s.z+goal*.161;
   span=Math.max(1.006,(s.length+.495)*.97,1.655*width/height)*(1-goal)+Math.max(.76,s.length*1.38)*goal;
   H=span*height/width;
   camera.left=-span/2;camera.right=span/2;camera.top=H*.5;camera.bottom=-H*.5;
   centerZ+=goal*(.238*H-.161);
   const x=follow*s.x;
   camera.position.set(x+5*sin(swing)*sin(theta),centerY+5*cos(theta),centerZ+5*cos(swing)*sin(theta));
   camera.up.set(-sin(swing)*cos(theta),sin(theta),-cos(swing)*cos(theta));
   camera.lookAt(x,centerY,centerZ);camera.updateProjectionMatrix();camera.updateMatrixWorld();
   u.focus.value=Math.max(follow,goal);u.trend.value=follow;
   return goal
 }
 function input(x,y){return [span*(x-.5),(H*(y-.5)-.038*sin(theta))/cos(theta)]}
 function paint(s){
   const t=s.t,goal=view(s);u.clock.value=t;
   if(!shoal.has(s.length)){const f=seaBass(T,s.length,s.level%5);shoal.set(s.length,f);add(f.group)}
   const fish=shoal.get(s.length);
   for(const o of shoal.values())o.group.visible=o===fish;
   fish.group.position.set(s.fx,s.fy,s.fz);fish.group.rotation.y=s.heading;
   fish.swim(s.phase,s.speed,-s.roll);
   const n=nets[s.d>.7?1:0];
   for(const o of nets)o.group.visible=o===n;
   n.group.position.set(s.x,s.y,s.z);
   n.group.rotation.set(M.clamp(s.vz*.059,-.08,.08),.35+1.286*u.focus.value+sin(t*1.7)*.036,M.clamp(-s.vx*.061,-.08,.08));
   n.shape(s.load,t,M.clamp(1-s.y*.7));
   v1.set(0,n.joinY,0).applyQuaternion(n.group.quaternion).add(n.group.position);
   v2.set(.68,1.22+s.y,2.4);
   link(rope,v1,v2);
   bands.forEach((o,i)=>link(o,v1,v2,.075+i*.133,.0135));
   const snout=fish.group.position;
   v1.set(snout.x+.47*s.length*cos(s.heading),snout.y,snout.z-.47*s.length*sin(s.heading));
   v2.set(1.1,1.65,.2);link(leader,v1,v2);leader.visible=!s.inside;
   // Keep the guide rope out of the close-up after the camera has passed its knot.
   rope.visible=goal<.41;bands.forEach(o=>o.visible=rope.visible);
   vec.copy(snout).project(camera);u.fish.value.set(.5+vec.x*.5,.5+vec.y*.5,s.length/span);
   u.shoal.value.set(s.fx,s.fz,s.heading);
   vec.set(s.x,s.y,s.z).project(camera);u.ring.value.set(.5+vec.x*.5,.5+vec.y*.5,.5*s.d/span,s.y);
   if(lastTail>t){arc.length=0;pulseTime=-5}lastTail=t;
   let p=u.pulse.value;p.z+=.34*Math.max(0,t-(paint.last||t));p.w=pulseStrength*M.clamp(1-(t-pulseTime)*1.62);
   paint.last=t;
   let count=0;
   for(const d of arc){
     const a=t-d.t,y=d.vy*a-4.905*a*a;if(a<0||y<-.014)continue;
     coords[count*3]=d.x+a*d.vx;coords[count*3+1]=y+.016;coords[count*3+2]=d.z+a*d.vz;
     lifes[count*2]=d.size;lifes[count*2+1]=M.clamp((y+.03)*13);count++
   }
   sprayG.setDrawRange(0,count);sprayG.attributes.position.needsUpdate=true;sprayG.attributes.state.needsUpdate=true;
   renderer.render(scene,camera)
 }
 return {ready,paint,effects,resize,input,view}
}
