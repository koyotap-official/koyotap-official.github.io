'use strict';
function lane(canvas,studio=false){
 const M=Walk,T=THREE,{sin,cos,PI}=Math;
 const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:studio||devicePixelRatio<1.4,preserveDrawingBuffer:studio,powerPreference:'high-performance'});
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,12);
 const add=(o,x=0,y=0,z=0)=>{o.position.set(x,y,z);scene.add(o);return o};
 add(new T.HemisphereLight(0xfceefa,0xffd5ac,1.38));
 add(new T.DirectionalLight(0xfff6ea,2.04),-3,5,4);
 add(new T.DirectionalLight(0xffbd74,3.1),3,2,-2);
 add(new T.DirectionalLight(0xb2ceff,1.4),-2,1,-3);
 const u={lane:{value:null},clock:{value:0},ratio:{value:1},shift:{value:0},finish:{value:0},fwd:{value:0},rain:{value:.55},alpha:{value:1}};
 const ready=new Promise((res,rej)=>new T.TextureLoader().load('lane.webp',tex=>{u.lane.value=tex;res()},undefined,rej));
 const town=add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,
   vertexShader:`varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,.999,1.);}`,
   fragmentShader:`varying vec2 p;uniform sampler2D lane;uniform float clock,ratio,shift,finish,fwd,rain;
    float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
    void main(){
     vec2 uv=(p-.5)*vec2(min(1.,2.*ratio),min(1.,.5/ratio))*(.96-finish*.13-.032*fwd)+.5;
     uv.x+=.014*shift;uv.y+=.014+.029*finish;
     float ground=1.-smoothstep(.25,.5,p.y);
     float x=uv.x;float t=clock;
     float n=sin(uv.y*340.+5.*sin(x*29.+.7*t)-2.3*t)+sin(uv.y*516.+2.3*sin(x*45.)+1.1*t);
     uv.y+=ground*(.0013*n+.0008*sin(912.*uv.y+x*13.-t*1.1))*rain;
     uv.x+=.0018*n*ground;
     vec3 c=texture2D(lane,uv).rgb;
     c=mix(c,vec3(.064,.104,.217),.20+ground*.16);
     c*=.88+.12*finish-.18*dot(p-.5,p-.5);
     c+=vec3(.009,.015,.04)*(1.-ground);
     // Wet stone seams and shifting reflections slide past the camera.
     float z=max(.1,.65-p.y);
     float depth=.475/z+fwd*10.;
     float seg=abs(fract(depth)-.5);
     float across=abs(fract((p.x-.5)*.9/z+mod(floor(depth+.5),2.)*.5)-.5);
     float seams=max(1.-smoothstep(.001,.012,seg),1.-smoothstep(.0003,.005,across));
     float underfoot=smoothstep(.266,.397,z);
     c*=1.-.46*seams*underfoot;
     c+=underfoot*vec3(.078,.062,.059)*smoothstep(.96,1.,sin(5.7*depth+sin(p.x*23.+sin(t))*1.6+n*.25));
     c+=vec3(.118,.088,.036)*smoothstep(.58,1.,c.r);
     c=mix(c,c*vec3(1.3,1.12,.99)+.026,finish);
     gl_FragColor=vec4(c,1.);
    }`
 })));town.renderOrder=-200;town.frustumCulled=false;
 const people=[rainWalker(T,0),rainWalker(T,1)];people.forEach(o=>add(o.group));
 const canopy=rainCanopy(T);add(canopy.group);
 function disc(color,order){
   const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{ink:{value:new T.Color(color)},strength:{value:1}},
    vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform vec3 ink;uniform float strength;
    void main(){float r=dot(v,v);float a=(1.-smoothstep(.01,1.,r))*exp(-1.9*r);gl_FragColor=vec4(ink,a*strength);}`});
   const o=add(new T.Mesh(new T.PlaneGeometry(1,1),mat));o.renderOrder=order;return o
 }
 const shadows=people.map((d,i)=>[disc(0x030510,-5),disc(i?0x171624:0x97643a,-6),disc(0x020310,-4)]);
 const shade=disc(0x020923,-9);
 let w,h,span=1.08,H=2;
 function resize(width,height,dpr=1){
   w=width;h=height;renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);u.ratio.value=w/h
 }
 // Single batched set of translucent rain streaks, with local glints and contact spray.
 function field(max,points){
   const geom=new T.BufferGeometry(),pos=new Float32Array(max*3),vals=new Float32Array(max*2);
   geom.setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage));
   geom.setAttribute('life',new T.BufferAttribute(vals,2).setUsage(T.DynamicDrawUsage));
   const mat=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,
    vertexShader:`attribute vec2 life;varying float strength;void main(){strength=life.y;gl_PointSize=life.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying float strength;void main(){`+(points?`
      vec2 v=gl_PointCoord-.5;float r=length(v);if(r>.5)discard;
      float light=1.-smoothstep(.08,.22,length(v+.16));
      gl_FragColor=vec4(mix(vec3(.52,.79,.98),vec3(1.),light+smoothstep(.24,.48,r)),strength*(.3+light+.55*smoothstep(.2,.5,r)));`:
     `gl_FragColor=vec4(.8,.912,1.,strength);`)+`}`
   });
   const o=add(points?new T.Points(geom,mat):new T.LineSegments(geom,mat));
   o.renderOrder=points?20:15;o.frustumCulled=false;
   let count=0;
   return {push:(x,y,z,a,r=1)=>{
     if(count>=max)return;
     const j=count++;pos[j*3]=x;pos[j*3+1]=y;pos[j*3+2]=z;vals[j*2]=r;vals[j*2+1]=a
   },finish:()=>{geom.setDrawRange(0,count);count=0;geom.attributes.position.needsUpdate=true;geom.attributes.life.needsUpdate=true}}
 }
 const lines=field(2580,false),spray=field(620,true),trail=field(2020,false);
 const hash=i=>{const a=sin(i*68.014+12.989)*45354.345;return a-Math.floor(a)};
 const drops=Array.from({length:1024},(_,i)=>[hash(i+.13),hash(i+1.22),hash(i+3.14),hash(i+.6)]);
 const arcs=[];
 function burst(t,x,y,z,num,power){
   for(let i=0;i<num;i++){
     let a=hash(i+t)*PI*2,b=hash(i*2+t),v=(.16+b*.57)*power;
     arcs.push({t,x,y,z,vx:v*cos(a),vz:v*sin(a)*.38,vy:(.46+.92*hash(t+i*3))*power,r:.003+.011*b})
   }
   if(arcs.length>330)arcs.splice(0,arcs.length-330)
 }
 function effects(s){
   for(const e of s.events){
     if(e.k==='hit')burst(e.t,e.x,e.y,.212,18,.49);
     if(e.k==='shake')burst(e.t,e.x,e.y,.18,43,.86);
     if(e.k==='land')burst(e.t,e.x,.012,.05,75,1.19);
     if(e.k==='step')burst(e.t,e.x+.058*sin(e.t*12),.004,.103,12,.54);
     if(e.k==='charm')for(let i=-1;i<=1;i+=2)burst(e.t,i*.245,.63,.27,38,1.36)
   }
 }
 function weather(s,finish){
   const t=s.t,rain=s.rain,wind=s.wind,scale=canvas.width/span;
   const c=cos(s.lean),b=sin(s.lean);
   const project=x=>{
     const l=Math.abs(x)/.5;
     const y=-.19*l*(.145+.455*l+.4*l*l*l);
     return [s.x+c*x-b*y,s.y+c*y+b*x]
   };
   const L=project(-.5),R=project(.5);
   for(let i=0;i<drops.length;i++){
     const [a,d,g,f]=drops[i];
     const field=i%8,back=field<2,outside=field===6;
     const z=back?-1.1-f:outside?.68+f:.26;
     const y=((a+t*(.94+.45*f))%1)*-3.18+2.14;
     const x=(d-.5)*2.78+wind*(1-y),len=(.082+.118*g)*(back?.76:1);
     const alpha=(.31+.55*f)*(back?.61:outside?.31:1)*rain;
     if(!back&&!outside&&s.open>.88){
       const xa=x-(L[1]-y)*wind,xb=x-(R[1]-y)*wind;
       const u=(x-s.x)*c+(y-s.y)*b,h=-(x-s.x)*b+(y-s.y)*c;
       const k=Math.min(1,Math.abs(u)*2);
       if(xa>L[0]&&xb<R[0]&&h<-.19*k*(.145+.455*k+.4*k*k*k))continue
     }
     if(!back&&!outside&&y<.02)continue;
     lines.push(x,y,z,alpha);lines.push(x-wind*len,y+len,z,alpha*.082)
   }
   // Fine splashes fan away from the canopy, wet rim and puddles.
   if(s.open>.91)for(let i=0;i<99;i++){
     const [a,b,g,f]=drops[i],cycle=t*(3+b*4)+a,age=cycle%1;
     const x=hash(Math.floor(cycle)*107+i)-.5,p=project(x);
     spray.push(p[0]+age*(g-.45)*.079,p[1]+.003+age*(1-age)*.11*f,.04,1.2*(1-age)*rain,Math.max(1,scale*(.002+g*.006)))
   }
   for(let e of [L,R]){
     if(s.open<.92)continue;
     for(let i=0;i<7;i++){
       const j=(i/7+t*1.9)%1;
       spray.push(e[0]+wind*.137*j*j,e[1]-j*j*.56,.02,rain*(1-j),scale*(.006+.01*(1-j)))
     }
   }
   for(let i=0;i<arcs.length;){
     const d=arcs[i],m=t-d.t,y=d.y+m*d.vy-3.32*m*m;
     if(m<0||y<0){arcs.splice(i,1);continue}
     spray.push(d.x+d.vx*m,y,d.z+m*d.vz,M.clamp((y+.02)*15)*.96,d.r*scale);i++
   }
   for(let i=0;i<49;i++){
     const [a,b,g]=drops[i],v=t*(1.2+g*.87)+b,life=v%1;
     const x=(hash(i*52+Math.floor(v))-.5)*1.4,y=-.48+.79*a-.12*life;
     const size=(.014+.07*b)*life,alpha=.58*(1-life)*rain;
     let px=x+size,py=y;
     for(let j=1;j<=15;j++){
       const angle=j*PI*2/15,qx=x+size*cos(angle),qy=y+.19*size*sin(angle);
       trail.push(px,py,-.48,alpha);trail.push(qx,qy,-.48,alpha);px=qx;py=qy
     }
   }
   lines.finish();spray.finish();trail.finish()
 }
 // Wet cobbles, travelling towards the walkers from the near edge. The same
 // time and centre control their dodges and the travelling reflections.
 const ponds=Array.from({length:3},()=>{
    const mat=new T.ShaderMaterial({uniforms:{clock:u.clock,alpha:{value:1}},depthWrite:false,transparent:true,
     vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
     fragmentShader:`varying vec2 v;uniform float clock,alpha;
     float wave(vec2 p,float st){float age=fract(clock*1.6+st);
      float a=length(p)-.42*age;return (1.-smoothstep(.009,.032,abs(a)))*(1.-age);}
     void main(){
       vec2 p=v;float a=atan(p.y,p.x);
       float rip=sin(7.*a+.27*sin(clock))+sin(a*4.+1.)+.4*sin(16.*a);
       float edge=length(v)*1.14+.035*rip+.011*sin(54.*v.y+clock*3.);
       if(edge>1.)discard;
       float glint=sin(p.y*39.+3.*sin(p.x*22.+clock)+clock*4.);
       float seam=.45*sin(p.y*23.+p.x*12.+clock*3.)+.28*glint;
       float lamp=smoothstep(.67,1.,sin(p.x*10.+.6*seam));
       vec3 col=mix(vec3(.047,.16,.28),vec3(.2,.69,.87),clamp(.36+.29*p.y+.4*seam,0.,1.));
       col+=lamp*vec3(.94,.44,.13)*(.73+.43*seam);
       float surf=wave(p-vec2(.21,.25),.31)+wave(p+vec2(.44,.02),.78)+wave(p-vec2(.33,-.36),.13);
       col+=vec3(.57,.96,1.)*(.98*surf+.72*smoothstep(.89,.96,edge));
       gl_FragColor=vec4(col,alpha*(1.-smoothstep(.96,1.,edge)));
     }`});
    const o=add(new T.Mesh(new T.PlaneGeometry(1,1),mat));o.renderOrder=-15;return o
 });
 let midY=0,theta=0;
 const grip=new T.Vector3();
 function paint(s,product=null){
   const t=s.t,home=s.state==='home',finish=home?M.smooth(s.age/.98):0;
   const idle=s.state==='idle'?1:1-M.smooth(s.time/.75);
   u.clock.value=t;u.shift.value=sin(t*.72)+s.x*.8;u.finish.value=finish;u.rain.value=s.rain;
   u.fwd.value=s.distance/28;
   span=product?product.span:Math.max(1.326-.239*idle,2.13*w/h)*(1-finish)+.898*finish;
   H=span*h/w;
   const y=midY=product?product.mid:.652*(1-finish)+finish*(.797-H*(.209-.018*M.clamp((h/w-1.54)*2)));
   theta=product?.085:.128-.035*finish;
   const drift=product?0:.028*sin(t*1.42)*finish;
   camera.left=-span*.5;camera.right=span*.5;camera.top=H*.5;camera.bottom=-H*.5;
   camera.position.set(drift,y+4*sin(theta),4*cos(theta));camera.lookAt(0,y,0);
   camera.updateProjectionMatrix();
   const umb=canopy.group,angle=product?product.angle:s.lean*(1-finish);
   umb.position.set(product?0:s.x,product?.807:s.y+.025*finish,product?-.068:.206);
   umb.rotation.set(product?product.pitch:.026+.012*sin(t*2.3)-.128*finish,product?product.turn:.012*sin(t*1.6),angle);
   canopy.shape(s.open,t,s.rain,angle);
   shade.visible=!product;shade.position.set(s.x+.13*s.wind,.012,-.35);shade.scale.set(1.64,.35,1);shade.material.uniforms.strength.value=.51;
   let j=0;
   for(const p of s.pools){
     const lead=p.t-s.time;
     if(product||lead<-.59||lead>1.66)continue;
     const o=ponds[j++];
     const growth=1+.28*lead;
     o.position.set(p.x*growth,-lead*.344-.006,-.08);
     o.scale.set(2.36*p.size*growth,.128*growth,1);
     o.material.uniforms.alpha.value=M.smooth((lead+.59)/.45)*M.smooth((1.66-lead)/.36)*.94;
     o.visible=true
   }
   for(;j<ponds.length;j++)ponds[j].visible=false;
   for(let i=0;i<2;i++){
     const person=people[i],o=person.group,d=s.people[i],sh=shadows[i];
     o.visible=!product;sh.forEach(a=>a.visible=!product);
     if(product)continue;
     const x=d.x*(1-.058*finish);
     o.position.set(x,.102*d.jump,d.z);
     o.rotation.y=.067*d.side-.16*finish*d.sign;
     if(i===1){
       grip.set(0,-.582,0).applyQuaternion(umb.quaternion).add(umb.position).sub(o.position);
       grip.applyAxisAngle(o.up,-o.rotation.y)
     }
     person.pose(d,t,i===1?grip:null);
     sh[0].position.set(x,-.008,.058);sh[0].scale.set(.48,.12,1);sh[0].material.uniforms.strength.value=.94-.42*d.jump;
     sh[1].position.set(x,-.143,.04);sh[1].scale.set(.33,.58,1);sh[1].material.uniforms.strength.value=.33;
     sh[2].position.set(x,-.009,.11);sh[2].scale.set(.264,.07,1);sh[2].material.uniforms.strength.value=.77-.58*d.jump
   }
   if(product){lines.finish();spray.finish();trail.finish()}else weather(s,finish);renderer.render(scene,camera)
 }
 return {ready,resize,paint,effects,width:()=>span,tag:d=>50-100*((d.sign<0?.883:1.023)+.102*d.jump-midY)/H}
}
