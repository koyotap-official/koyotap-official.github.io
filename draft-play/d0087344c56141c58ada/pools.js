'use strict';
// Road reflections use the same event clock as the walkers. Keep water behind
// the boots and depth-test the near and far sides of the landing splash.
function rainPools(T,scene){
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
 const panel=new T.PlaneGeometry(1,1);
 const flat=`varying vec2 p;
   void main(){p=2.*uv-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
 function layer(name,geometry,uniforms,vertexShader,fragmentShader,order){
   const mat=new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,
     transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true});
   const o=new T.Mesh(geometry,mat);
   o.name=name;o.renderOrder=order;o.visible=false;o.frustumCulled=false;scene.add(o);return o
 }
 const clock={value:0},opacity={value:0};
 const pool=layer('Rain on blue cobblestones',panel,{clock,opacity},flat,`
   varying vec2 p;
   uniform float clock,opacity;
   float wave(vec2 q,float age){
     float t=fract(age);
     float d=abs(length(q)-.46*t);
     return (1.-smoothstep(.006,.044,d))*(1.-t*t);
   }
   void main(){
     float a=atan(p.y,p.x);
     float coast=.049*sin(5.*a+.3)+.036*cos(8.*a)+.021*sin(13.*a+.2);
     float r=length(p)*(1.18+coast)+.022*sin(22.*p.y+2.*p.x);
     if(r>1.04)discard;
     float t=clock;
     float waves=wave(p-vec2(.23,.22),1.53*t)+wave(p+vec2(.38,.24),1.71*t+.4)
       +wave(p-vec2(.51,-.23),1.21*t+.67)+wave(p+vec2(.45,-.36),1.85*t+.9);
     float d=.48*sin(33.*p.y+17.*p.x+t*2.1)+.36*cos(52.*p.y-11.*p.x+t*2.6);
     float light=.45+.27*p.y+.3*d+.13*sin(p.x*12.+.68*d);
     vec3 water=mix(vec3(.028,.138,.39),vec3(.06,.82,.99),light);
     float lamp=smoothstep(.68,.99,sin(10.*p.x+.78*d+.39*waves));
     water+=vec3(.88,.41,.09)*lamp*(.39+.16*d);
     water+=vec3(.83,1.,1.)*.77*waves;
     // A broken bright edge against a dark wet bank is legible without hue.
     float rim=.54+.19*sin(11.*a+t)+.26*sin(7.*a-t*.76);
     water=mix(water,vec3(.57,.96,1.),smoothstep(.76,.865,r));
     water=mix(water,vec3(1.),rim*smoothstep(.84,.91,r));
     water=mix(water,vec3(.005,.053,.129),smoothstep(.91,.965,r));
     gl_FragColor=vec4(water,opacity*(1.-smoothstep(.99,1.04,r)));
   }`,-15);

 const age={value:0};
 const ring=layer('Landing ripples',panel,{age},flat,`
   varying vec2 p;uniform float age;
   void main(){
     float r=length(p)+.014*sin(p.x*21.+p.y*13.);
     float w=1.-(1.-age)*(1.-age);
     float k=1.-smoothstep(.008,.057,abs(r-.94*w));
     k+=.66*(1.-smoothstep(.013,.066,abs(r-.69*w)));
     gl_FragColor=vec4(.81,.97,1.,min(1.,k)*(1.-age*age));
   }`,-3);
 const splash=layer('Water crown',new T.PlaneGeometry(1,1,96,3),{age},`
   varying vec2 v;uniform float age;
   void main(){
     float a=6.2831853*uv.x;
     float q=min(1.,age*1.55);
     float lift=4.*q*(1.-q);
     float h=.52+.18*sin(7.*a)+.21*cos(11.*a)+.1*cos(18.*a);
     float r=.046+.15*q+uv.y*lift*(.043+.062*h);
     vec3 pos=vec3(cos(a)*r,uv.y*lift*(.02+.198*h*h),sin(a)*r*1.17);
     v=vec2(h,uv.y);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
   }`,`
   varying vec2 v;uniform float age;
   void main(){
     float tip=smoothstep(.57,.96,v.y);
     gl_FragColor=vec4(mix(vec3(.16,.72,.99),vec3(1.),tip+.13*v.x),
       (.16+.26*v.x+.52*tip)*(1.-smoothstep(.24,.62,age)));
   }`,17);
 // Each free droplet leaves the rim on its own ballistic arc.
 const geo=new T.InstancedBufferGeometry();geo.index=panel.index;
 geo.setAttribute('position',panel.attributes.position);geo.setAttribute('uv',panel.attributes.uv);
 const count=42,launch=new Float32Array(4*count);
 for(let i=0;i<count;i++){
   const a=i*2.39996323;
   launch.set([Math.cos(a),Math.sin(a),.51+.49*(i*37%41)/40,.005+.011*(i*13%37)/36],4*i)
 }
 geo.setAttribute('launch',new T.InstancedBufferAttribute(launch,4));geo.instanceCount=count;
 const spray=layer('Water spray',geo,{age},`
   attribute vec4 launch;uniform float age;varying vec2 p;varying float fade;
   void main(){
     float t=age*.74;
     float r=.093+t*(.21+.46*launch.z);
     float h=.04+1.93*launch.z*t-3.73*t*t;
     p=uv*2.-1.;fade=smoothstep(-.01,.027,h);
     vec3 pos=vec3(r*launch.x,h,.065+r*launch.y);
     pos.xy+=p*launch.w*vec2(1.,1.28);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
   }`,`
   varying vec2 p;varying float fade;
   void main(){
     float k=length(p);
     float glint=1.-smoothstep(.05,.55,length(p-vec2(-.26,.32)));
     vec3 c=mix(vec3(.37,.85,1.),vec3(1.),max(glint,smoothstep(.51,.83,k)));
     gl_FragColor=vec4(c,fade*(1.-smoothstep(.77,1.,k)));
   }`,18);
 let impact=-2;
 function effects(s){
   for(const e of s.events)if(e.k==='land'){
     impact=e.t;
     splash.position.set(e.x,.003,.04);spray.position.set(e.x,.003,.04);
     ring.position.set(e.x,-.014,-.09);ring.scale.set(.73,.145,1)
   }
 }
 function paint(s,product,span,H){
   if(s.state==='idle'||s.t<impact)impact=-2;
   pool.visible=ring.visible=splash.visible=spray.visible=false;
   if(product||s.state!=='walk')return;
   clock.value=s.t;
   // The camera is front-facing. Keep the leading edge in view on short screens.
   const depth=Math.min(.94,Math.max(.37,H*.5-.65));
   for(const item of s.pools){
     const lead=item.t-s.time;
     if(lead>2.44||lead<-.85)continue;
     const far=clamp(lead/2.35);
     const growth=1+.39*far;
     const travel=.135*lead+far*far*(depth-.303);
     pool.position.set(item.x*(1+.16*far),-.055-travel,-.27);
     pool.scale.set(item.size*2.48*growth,(.132+.35*item.size)*growth,1);
     opacity.value=.98*ease((2.44-lead)/.48)*ease((lead+.85)/.64);
     pool.visible=true;break
   }
   age.value=(s.t-impact)/.74;
   ring.visible=age.value<1;
   splash.visible=age.value<.62;
   spray.visible=age.value<.78
 }
 return {paint,effects}
}
