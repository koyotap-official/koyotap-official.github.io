import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';
import {tau,clamp,fit,colors,space,example} from './shape.mjs';
const {sin,cos,exp,abs,min,max,sqrt,pow,floor}=Math;
function seed(i){
 return ()=>{i=(Math.imul(i,1664525)+1013904223)>>>0;return i/4294967296}
}
const rng=seed(92731),noise=Array.from({length:16384},rng),R=i=>noise[i&16383];
const ivory=[1,.81,.46],bright=[1,.95,.78],honey=[1,.5,.13],ember=[1,.22,.048],blush=[1,.135,.225],rose=[1,.31,.46],ice=[.23,.65,1],moon=[.58,.88,1];
const guide=example();
export const CLIMB=2.12,PAIR=3.65,SHOW=1.3;
const vertex=`
 attribute vec3 lightRGB;
 attribute vec2 style;
 varying vec3 color;
 varying float kind;
 uniform float ratio;
 void main(){
  vec4 mv=modelViewMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*mv;
  color=lightRGB;
  kind=style.y;
  gl_PointSize=max(1.,style.x*ratio*projectionMatrix[1][1]/-mv.z);
 }`;
const fragment=`
 varying vec3 color;
 varying float kind;
 void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float d=dot(p,p);
  if(d>1.)discard;
  float f;
  if(kind<.5){
   f=exp(-d*5.)*.45+exp(-d*27.)*.7;
  }else if(kind<1.5){
   f=exp(-d*4.)*(1.-d);
  }else{
   vec2 b=abs(p);
   float rays=pow(max(0.,1.-min(b.x,b.y)*94.),2.)+.41*pow(max(0.,1.-abs(b.x-b.y)*75.),2.);
   f=(exp(-d*95.)+rays*pow(1.-sqrt(d),2.)+.088*exp(-d*3.))*(1.-d);
  }
  gl_FragColor=vec4(color*f,1.);
 }`;
// Sample the current burst on the water. The city plate below is constant.
const water=`
 varying vec2 v;
 uniform sampler2D stars;
 uniform float waterline,clock,aspect;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 void main(){
  vec3 rgb=texture2D(stars,v).rgb;
  float h=(waterline-v.y)/waterline;
  if(h>0.&&h<1.){
   float row=v.y*520.;
   float ripple=sin(row*2.3+clock*2.5+sin(28.*v.x+clock*1.3)*2.);
   float grain=hash(vec2(floor(v.x*34.+ripple*1.7),floor(row*1.45)));
   float x=v.x+(ripple*.019+sin(804.*v.y-clock*1.9)*.013+(grain-.5)*.055)/aspect;
   float y=waterline+.075+h*.69+.061*ripple+.085*(grain-.5);
   vec3 lit=vec3(0.);
   for(int i=-3;i<=3;i++){
    float o=float(i)*.029;
    lit+=texture2D(stars,vec2(x+o*.13,y+o)).rgb;
   }
   rgb+=lit*(.075+.44*grain*grain)*(.7+.3*ripple)*smoothstep(0.,.17,h);
  }
  gl_FragColor=vec4(rgb,1.);
 }`;
export function stage(canvas,studio){
 const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:false,preserveDrawingBuffer:studio,powerPreference:'high-performance'});
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(41,1,.1,8000);
 const maxP=56000,geo=new T.BufferGeometry();
 const attr=(name,n)=>{
  const a=new T.BufferAttribute(new Float32Array(maxP*n),n).setUsage(T.DynamicDrawUsage);
  geo.setAttribute(name,a);return a
 };
 const pos=attr('position',3),color=attr('lightRGB',3),size=attr('style',2);
 const material=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,transparent:true,blending:T.AdditiveBlending,depthTest:false,depthWrite:false,uniforms:{ratio:{value:1}}});
 const stars=new T.Points(geo,material);stars.frustumCulled=false;scene.add(stars);
 const rt=new T.WebGLRenderTarget(4,4,{depthBuffer:false,stencilBuffer:false});
 const post=new T.Scene(), ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const uniforms={stars:{value:rt.texture},waterline:{value:.166},clock:{value:0},aspect:{value:1}};
 const ripples=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:water,depthTest:false,depthWrite:false}));
 ripples.frustumCulled=false;post.add(ripples);
 let W,H,S,D,U=1,X,Y,B,top,n=0,scale=1,wide=false;
 const put=(x,y,z,diam,c,intensity=1,type=0)=>{
  if(intensity<.007||n>=maxP)return;
  const f=1-z/D;
  pos.setXYZ(n,(x-X)*f,(H*.5-y)*f,z);
  color.setXYZ(n,c[0]*intensity,c[1]*intensity,c[2]*intensity);
  size.setXY(n++,diam*f,type)
 };
 function resize(w,h){
  W=w;H=h;S=min(w,h*.82);X=w*.5;Y=h*.436;wide=w/h>1.04;
  B=min(w*.835,h*(h<420?.409:.51));top=h*.391;
  U=max(.52,S/400);
  D=h/(2*Math.tan(camera.fov*Math.PI/360));camera.position.z=D;
  camera.aspect=w/h;camera.far=D*4;camera.updateProjectionMatrix();
  scale=studio?1:min(devicePixelRatio||1,2.35,1740/max(w,h));
  renderer.setSize(Math.round(w*scale),Math.round(h*scale),false);
  rt.setSize(canvas.width,canvas.height);
  material.uniforms.ratio.value=scale*h*.5;uniforms.aspect.value=w/h;uniforms.waterline.value=wide?.15:.164
 }
 function sparkle(x,y,sz,mag){
  put(x,y,0,sz*2.8,honey,.18*mag,1);
  put(x,y,0,sz,ivory,1.9*mag,2);
  put(x,y,0,sz*.24,bright,2.8*mag)
 }

 function rise(t,span,index){
  function path(f){
   const h=1-(1-f)**2.08;
   const off=index?-1:1;
   return [X+off*B*((1-h)*.095+.01*sin(f*13)*sin(f*3.14)+sin(f*6.28)*.017),H*.826-(H*.826-top)*h]
  }
  const f=clamp(t/(span-.15));
  const [x,y]=path(f);
  const fade=clamp((span-t)/.22);
  const cloud=clamp(t*2.7)*clamp((span+.15-t)/1.55);
  if(t<span+.22){
   const [foot]=path(0);
   for(let i=0;i<39;i++){
    const drift=R(i)*2-1,dt=t*U;
    put(foot+drift*(9*U+dt*26),H*.823-(6+R(i+37)*22)*dt,-S*.16,U*(12+t*24),ivory,.024*cloud,1)
   }
   put(foot,H*.822,0,U*94,honey,.72*exp(-t*8),1)
  }
  // The core decelerates independently of each fragment. Hot fragments fall and cool as they drift away.
  for(let i=0;i<720;i++){
   const age=.97*(i/720)**1.46,at=t-age;
   if(at<0||at>span-.13)continue;
   const [sx,sy]=path(clamp(at/(span-.15)));
   const q=i*14,ratio=age/.97,shade=pow(1-ratio,2.35)*clamp((span+.2-t)/.37);
   const d=(.6+age*(12+R(q+4)*21))*U;
   const a=R(q+15)*tau,spread=.18+R(q+1)**3;
   const xx=sx+cos(a)*d*spread-age*age*13*U,yy=sy+sin(a)*d*spread+age*age*62*U;
   put(xx,yy,d*sin(a),(1.6+R(q+18)**3*5.2)*U,ratio<.09?bright:ratio<.36?honey:ember,shade*(.5+R(q+2)));
   if(i%10===0)put(xx,yy,0,(10+age*27)*U,honey,.18*shade,1)
  }
  if(t<span){
   sparkle(x,y,U*(26+13*abs(sin(5*t))+.18*B/U*exp(-t*6)),(.48+fade)*1.35);
   put(x,y,0,U*78,honey,.085+.115*fade,1)
  }
 }
 function artwork(art,view,t,age,amp,fixed=false,hint=false){
  if(!art||!amp)return;
  const {x,y,u}=view;
  const seeds=art.seeds,count=seeds.length;
  const launch=age>=0;
  const remaining=launch?clamp(1-age/1.01):0;
  const visible=launch?clamp(age/.21):1;
  const flash=launch?exp(-age*13):0;
  // Only a momentary core at ignition. When the drawing is legible there are no rays or connected strokes.
  if(flash>.008&&!fixed){
   put(X,top,0,.92*B,honey,.55*flash,1);sparkle(X,top,B*.48,1.55*flash);
  }
  const sparse=count<2300;
  const spots=clamp(floor(12400/count),1,4);
  for(let i=0;i<count;i++){
   const seed=seeds[i],q=(i+91)*43,ink=colors[seed.ink];
   const delay=R(q+7)*.112;
   const k=remaining?clamp((age-delay)/.985):1;
   if(launch&&k<=0)continue;
   const rad=remaining?1-(1-k)**3.55:1;
   const drift=seed.letter?seed.grain*.32:0;
   const dstX=x+(seed.x+(R(q+2)-.5)*drift)*u,dstY=y+(seed.y+(R(q+13)-.5)*drift)*u;
   const twist=(R(q+5)-.5)*k*(1-k)**2;
   const z=(R(q+3)-.5)*S*1.06*k*(1-k);
   const px=launch?X+(dstX-X)*rad+twist*S*.37:dstX;
   const py=launch?top+(dstY-top)*rad+twist*S*.18-13*U*sin(k*Math.PI):dstY;
   const phase=t*3.1+R(q+111)*tau;
   const pulse=fixed?1:.91+.17*sin(phase)+.1*cos(5.42*t+q);
   const density=seed.letter?min(1.65,max(1.04,seed.grain*u/(1.95*U))):1;
   const lum=amp*visible*pulse*density;
   const size=seed.solo?15*U:seed.letter?clamp(seed.grain*u*3.35,3.5*U,12*U):clamp(seed.grain*u*2.18,5.8*U,17*U);
   put(px,py,z,size,ink,lum*(launch?1.12:1.16));
   if(!seed.letter||i%2===0)put(px,py,z,size*.46,bright,lum*(.24+R(q+71)**5*1.24));
   if(i%(seed.letter?6:2)===0)put(px,py,z,seed.letter?size*2.55:21*U,ink,(seed.letter?.097:.16)*lum,1);
   if(remaining&&k<.8&&i%2===0){
    const before=1-pow(1-max(0,k-.038),3.55);
    put(X+(dstX-X)*before+twist*S*.37,top+(dstY-top)*before+twist*S*.18-13*U*sin(k*Math.PI),z,4.2*U,ink,lum*(1-k)*.46)
   }
   if(seed.letter&&i%3!==0)continue;
   for(let j=0;j<spots;j++){
    const key=q+j*296,angle=R(key+4)*tau;
    const speed=R(key+9);
    const localR=U*(seed.letter?4.3:hint?7:6.6);
    const d=localR*(.17+speed**2)*(launch?1+.77*remaining:1);
    const xx=px+cos(angle)*d,yy=py+sin(angle)*d;
    put(xx,yy,z+d, U*(1.18+R(key+12)**3*3.4),j%3===1?bright:ink,lum*(.36+.94*R(key+99)));
   }
   const flick=R(q+43);
   if(i%19===0&&flick>.46)sparkle(px,py,(8+flick*13)*U,(.32+.34*sin(phase*2))*lum);
   if(launch&&!fixed&&R(q+12)<(sparse?.18:.05)){
    const life=.6+1.02*R(q+1),d=age-.22-R(q+10)*.53;
    if(d<0||d>life)continue;
    const f=d/life;
    put(px+(R(q+66)-.5)*21*U*d,py+(11+R(q+3)*27)*U*d*d,z,3.6*U,i%3?ink:ivory,lum*.79*(1-f)**2)
   }
  }
 }
 function draw({w,h,time,still,sketch,tip,show,elapsed,transform}){
  if(w<2||h<2)return;
  if(w!==W||h!==H)resize(w,h);
  n=0;
  const t=still?0:time;
  if(!sketch&&!show){
   for(let i=0;i<min(96,57*w/h);i++){
    const v=.52+.4*cos(i*4.2+t*(.4+R(i*3+814)));
    put(R(i*3+811)*w,R(i*3+812)*h*.652,-16,(1.1+R(i*3+813)**4*3.2)*U,moon,v*.46)
   }
  }
  if(show){
   const duration=still?.12:CLIMB,sep=still?1.5:PAIR;
   for(let i=0;i<show.length;i++){
    const local=elapsed-i*sep,age=local-duration;
    if(local<0)continue;
    const amp=i===show.length-1?1:clamp((sep-local+.26)/.62);
    if(!still&&age<.24)rise(local,duration,i);
    if(age>=0)artwork(show[i],fit(show[i].box,w,h),t,still?3:age,amp,still)
   }
  }else if(sketch){
   artwork(sketch,transform||space(w,h),t,-1,1,still);
   if(tip){const v=transform||space(w,h);sparkle(v.x+tip.x*v.u,v.y+tip.y*v.u,35*U,1.22)}
  }else{
   const u=min(w,h*.795);
   const view={u,x:w*.5,y:h*.43};
   artwork(guide,view,t,-1,.91,still,true);
   if(!still){
    const p=guide.seeds[floor(((t*.225)%1)*guide.parts[0].dots.length)];
    sparkle(view.x+p.x*u,view.y+p.y*u,U*33,1.34)
   }
  }
  geo.setDrawRange(0,n);
  for(const a of [pos,size,color]){a.clearUpdateRanges();a.addUpdateRange(0,n*a.itemSize);a.needsUpdate=true}
  uniforms.clock.value=t%1500;
  renderer.setRenderTarget(rt);renderer.render(scene,camera);
  renderer.setRenderTarget(null);renderer.render(post,ortho)
 }
 return draw
}
