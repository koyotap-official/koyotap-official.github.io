import{h as H0}from"./handmade-reward-BsGdkIef.js";import{al as J0,C as R,g as l0,r as w0,e as s0,s as z0,t as S0,am as S,an as D,ao as A0,ap as L,q as E,d as U0,F as K0,ag as Q0,af as tt,P as a0,b as V0,k as $0,aq as x0,f as L0,ar as et,O as N0,as as b0,at as M0,G as ot,n as nt,V as st,o as at,a as rt,c as it,M as R0,m as W0,i as e0,au as j0,av as ct,aw as lt,ax as pt,ay as ft,E as dt,h as ut}from"./index-DoYm1vHp.js";import{R as ht}from"./RoundedBoxGeometry-Hov5Oqwo.js";import"./niko-reward-offer-B1JFU-Ni.js";const z=r=>{const o=Math.sin(r*127.1+311.7)*43758.5453123;return o-Math.floor(o)},O=J0.map(r=>new R(r).lerp(new R(16775156),.115)),H=Math.PI*2,{sin:Y,cos:$}=Math,mt=`
float h(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float n(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);
}
`;function p0(r,o,c=!1){return new E({vertexColors:c,transparent:r,depthWrite:!r,uniforms:{tint:{value:o},iridescent:{value:0},fuzz:{value:r?.061:0}},vertexShader:`
   uniform float fuzz;uniform vec3 tint;
   varying vec3 N,C,P;
   void main(){
     P=position;N=normalize(normalMatrix*normal);
     C=tint;
     #ifdef USE_COLOR
       C*=color;
     #endif
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*fuzz,1.);
   }`,fragmentShader:mt+`
   uniform float iridescent,fuzz;
   varying vec3 N,C,P;
   void main(){
     ${c?"if (length(P.xz)<.028) discard;":""}
     vec3 v=normalize(N);
     vec2 q=vec2(P.x+.68*P.z,P.y+.08*P.z);
     float large=n(q*4.);
     float wisps=n(q*18.+large*2.);
     float strand=n(q*vec2(24.,91.)+large*4.+wisps*4.+1.42*sin(q.x*14.));
     float grain=h(floor(q*370.));
     float fibre=smoothstep(.53,.8,strand+.25*grain-.1);
     float glimmer=pow(1.-clamp(v.z,.0,1.),1.95);
     float area=dot(v,normalize(vec3(-.58,.82,.3)));
     float light=.33+.61*(.5+.5*area)+.19*max(v.y,0.);
     vec3 shift=.5+.5*cos(vec3(1.,3.,5.)+P.y*5.+P.z*2.+glimmer*6.);
     vec3 c=mix(C,.28+.76*shift,iridescent*.79);
     c*=light*mix(.83,1.15,large)*mix(.93,1.07,wisps);
     c=mix(c,vec3(1.,.973,.97),.116*fibre+.093*grain+.39*glimmer);
     c+=vec3(1.,.79,.5)*max(.0,v.x-.25)*.18;
     float alpha=1.;
     if(fuzz>.0){
       alpha=clamp(.14+fibre*.31+.21*grain-.31*glimmer,.02,.9);
       c+=.1;
     }
     gl_FragColor=vec4(c,alpha);
     #include <colorspace_fragment>
   }`})}const o0=new R(16777215);function vt(r,o){const c=new U0(1,24,18),s=c.getAttribute("position");for(let t=0;t<s.count;t++){const h=s.getX(t),u=s.getY(t),a=s.getZ(t),y=1+.024*Y(h*6+u*11)*$(a*8+u*4)+.009*$(24*a-5*h);s.setXYZ(t,h*y,u*y,a*y)}const i=(O[o]??o0).clone(),e=p0(!1,i),d=p0(!0,i),l=new s0(c,e),p=new s0(c,d);p.renderOrder=2,r.add(l,p);const n=[];for(let t=0;t<152;t++){const h=z(t)*H,u=z(t+870)*Math.PI-.5*Math.PI,a=1+z(788+t)*.08;let y=0,g=0,P=0;for(let b=0;b<=8;b++){const f=h+.065*b,w=u+.036*Y(b*.72+h*8)+.024*b,m=a+.012*Y(b*2.5+h*6),M=$(f)*$(w)*m,F=Y(w)*m,j=Y(f)*$(w)*m;b&&n.push(y,g,P,M,F,j),y=M,g=F,P=j}}const v=new l0;v.setAttribute("position",new K0(n,3));const x=new z0(v,new S0({color:16775656,transparent:!0,opacity:.21,depthWrite:!1}));return x.renderOrder=3,r.add(x),{tint:i,aurora:t=>{e.uniforms.iridescent.value=d.uniforms.iridescent.value=t?1:0}}}function gt(r){const o=new l0,c=(D+1)*S,s=new w0(new Float32Array(c*3),3),i=s.clone(),e=[];for(let f=0;f<D;f++)for(let w=0;w<S;w++){const m=f*S+w,M=f*S+(w+1)%S;e.push(m,m+S,M,M,m+S,M+S)}o.setIndex(e),o.setAttribute("position",s),o.setAttribute("color",i);const d=p0(!1,o0,!0),l=p0(!0,o0,!0),p=new s0(o,d),n=new s0(o,l);p.frustumCulled=n.frustumCulled=!1,n.renderOrder=2,r.add(p,n);const v=new l0,x=780,t=8,h=new w0(new Float32Array(x*t*6),3);v.setAttribute("position",h);const u=new z0(v,new S0({color:16774128,transparent:!0,opacity:.18,depthWrite:!1}));u.renderOrder=3,u.frustumCulled=!1,r.add(u);const a=new R,y=Float32Array.from({length:c},(f,w)=>.985+z(w)*.025),g=Array.from({length:x},(f,w)=>({i:1+z(w*3)*(D-6),j:z(w*3+1)*S,r:.015+z(w*3+2)**3*.091,a:z(8900+w)*H}));let P=-1,b;return f=>{if(b===f&&P===f.revision)return;b=f,P=f.revision,d.uniforms.iridescent.value=l.uniforms.iridescent.value=f.reward===0?f.rainbowFeed>0?.34:1:0;for(let m=0;m<=D;m++)for(let M=0;M<S;M++){const F=m*S+M,j=f.strands[F],_=M/S*H,G=j.r*y[F]*(1-j.crush*.89),X=A0(m)+.017*Y(_*3+m*.73)-.11*j.crush;s.setXYZ(F,$(_)*G,X,Y(_)*G),a.setRGB(0,0,0);let V=0;for(let Z=0;Z<O.length;Z++){const I=j.shade[Z];a.r+=O[Z].r*I,a.g+=O[Z].g*I,a.b+=O[Z].b*I,V+=I}V<.01?a.copy(O[m===D&&f.rainbowFeed>0?4:f.threadTone]??o0):a.multiplyScalar(1/V),i.setXYZ(F,a.r,a.g,a.b)}s.needsUpdate=i.needsUpdate=!0,o.computeVertexNormals();let w=0;for(const m of g){let M=0,F=0,j=0;for(let _=0;_<=t;_++){const G=m.j+_*.51+m.a*.07*$(m.a+_),X=m.i+_*.27+.54*Y(G+_*.54+m.a),V=L(Math.floor(X),0,D-1),Z=Math.floor(G+S)%S,I=V*S+Z,P0=V*S+(Z+1)%S,C0=X-V,r0=G-Math.floor(G),u0=(f.strands[I].r*(1-r0)+f.strands[P0].r*r0)*(1-C0)+(f.strands[I+S].r*(1-r0)+f.strands[P0+S].r*r0)*C0,F0=f.strands[I].crush,_0=u0*(1-F0*.89)+(m.r+.019*$(m.a+_*.71))*L((u0-.027)*7),h0=$(G/S*H)*_0,m0=A0(X)+.013*Y(m.a+_*1.35)-.11*F0,v0=Y(G/S*H)*_0;_&&(u0<=.032?h.setXYZ(w++,h0,m0,v0):h.setXYZ(w++,M,F,j),h.setXYZ(w++,h0,m0,v0)),M=h0,F=m0,j=v0}}h.needsUpdate=!0}}function yt(r){const s=new l0,i=new w0(new Float32Array(780*6),3);s.setAttribute("position",i);const e=new S0({transparent:!0,opacity:.16,depthWrite:!1}),d=new z0(s,e);d.frustumCulled=!1,d.renderOrder=1,r.add(d);const l=Array.from({length:52},(p,n)=>({w:z(n),phase:z(n+383)*H,a:z(n+202)*.86}));return(p,n,v,x)=>{if(d.visible=p.tone>=0&&p.phase===0,!d.visible)return;e.color.copy(O[p.threadTone]).lerp(o0,.62);const t=p.rainbowFeed>0?(1.33-2.66*p.ribbonLength)*1.06:-.52;let h=0;for(const u of l){let a=0,y=0,g=0;const P=p.tx>.4?1:-1,b=(1.65+.4*u.w)*P,f=-1.03+.16*Y(u.phase+p.t*5),w=v+(p.rainbowFeed>0?t+(.05+.49*u.a)*p.ribbonLength:-.52+.76*u.a),m=n+x*(u.a-.94);for(let M=0;M<=15;M++){const F=M/15,j=b+(m-b)*F+.036*Y(u.phase+F*15+p.t*6),_=f+(w-f)*F+.065*Y(u.phase+F*7+p.t*6),G=.19+u.w*.57+.44*F;M&&(i.setXYZ(h++,a,y,g),i.setXYZ(h++,j,_,G)),a=j,y=_,g=G}}i.needsUpdate=!0}}const{PI:k0,sin:W,cos:B0}=Math,O0=k0*2,C=(r,o=0,c=0,s=0)=>{const i=new ot;return r.add(i),i.position.set(o,c,s),i},d0=r=>new $0({color:r,toneMapped:!1}),k=(r,o=.42,c=0)=>new rt({color:r,roughness:o,metalness:c});function q(r,o,c,s,i,e,d=1,l=d,p=d){const n=new s0(o,c);return n.position.set(s,i,e),n.scale.set(d,l,p),r.add(n),n}const wt=new U0(1,24,18),xt=new V0(1,1,1,48),bt=new ht(1,1,1,2,.076),A=(r,o,c,s,i,e,d=e,l=e)=>q(r,wt,o,c,s,i,e,d,l),T=(r,o,c,s,i,e,d)=>q(r,xt,o,c,s,i,e,d,e),B=(r,o,c,s,i,e,d,l)=>q(r,bt,o,c,s,i,e,d,l);function U(r,o,c,s,i,e,d){const l=q(r,new it(e,d,8,72),o,c,s,i);return l.rotation.x=k0/2,l}function J(r,o,c,s){const i=new nt(c.map(e=>new st(e[0],e[1],e[2])));return q(r,new at(i,c.length*6,s,8,!1),o,0,0,0)}const K=(r,o,c,s,i,e,d=.85)=>{const l=q(r,new a0(1,1),new E({uniforms:{tint:{value:new R(e)},alpha:{value:d}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 tc; void main(){tc=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 tc;uniform vec3 tint;uniform float alpha;
    void main(){float f=length(tc-.5)*2.;
     gl_FragColor=vec4(tint,alpha*(pow(max(0.,1.-f*f),5.)*.53+.47*(1.-smoothstep(.20,.32,f))));
     #include <colorspace_fragment>
    }`}),o,c,s,i,i,1);return l.renderOrder=-4,l};function Mt(r){r.background=new R(1053481);const[o,c]=r.children.filter(n=>n instanceof Q0);o&&(o.position.set(-3,5,4.5),o.intensity=1.95,o.color.set(16773862)),c&&(c.position.set(6,4,1),c.intensity=1.55,c.color.set(16763038)),r.children.forEach(n=>{n instanceof tt&&(n.color.set(16772848),n.groundColor.set(5590153),n.intensity=1.58)}),r.environmentIntensity=.53;const s=C(r,0,0,-6),i=new E({vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
    float lamp(float x,float y,float r){return 1.-smoothstep(.0,r,length(v.xy-vec2(x,y)));}
    float bands(float t){return smoothstep(-.3,.3,sin(10.*t));}
    void main(){
      vec2 p=v.xy;
      vec3 c=mix(vec3(.08,.04,.038),vec3(.004,.009,.045),smoothstep(-1.,2.2,p.y));
      float top=1.73+.23*p.x,dx=p.x+(p.y-2.)*.32;
      float tent=smoothstep(.2,.4,p.x+.4-.22*p.y);
      float awning=smoothstep(top+.07,top+.23,p.y)*0.+(1.-smoothstep(top-.04,top+.08,p.y))*smoothstep(.88,1.02,p.y)*tent;
      c=mix(c,mix(vec3(.23,.014,.02),vec3(.46,.26,.19),bands(dx+.35*smoothstep(1.1,2.5,p.y))),awning*.83);
      c=mix(c,mix(vec3(.19,.011,.017),vec3(.34,.177,.13),bands(p.x)),(1.-smoothstep(-.47,-.31,p.y))*tent);
      c+=lamp(1.64,1.02,1.13)*vec3(.42,.157,.021)+lamp(-2.1,.91,.99)*vec3(.17,.062,.017);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});q(s,new a0(28,18),i,0,0,0);const e=d0(3744283),d=new E({vertexShader:`varying vec3 v; varying vec2 st;
    void main(){v=position;st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 v; varying vec2 st;
    void main(){
      float rib=cos(73.*v.y);
      vec3 red=vec3(.95,.053,.012);
      float light=smoothstep(.72,.82,abs(v.z));
      float stripe=1.-smoothstep(.16,.23,abs(v.x+.09));
      vec3 c=mix(red,vec3(1.,.72,.29),stripe);
      c*=(.88+.21*light+.039*rib)*(.9+.17*v.y);
      c+=vec3(.18,.17,.08)*smoothstep(.38,.92,v.y+.36*v.z);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}),l=n=>3.31+.35*W(.91*n);J(s,e,[-10,-7,-5,-3,-2,-1,0,1,2,3,5,7,10].map(n=>[n,l(n),1.11]),.029);for(let n=-4;n<=4;n++){const v=-.48+1.62*n,x=l(v)-.51,t=C(s,v,x,1.14);t.rotation.z=.08*W(7+n*4),T(t,e,0,0,0,.192,1.06),A(t,d,0,0,0,.48,.519,.48),K(s,v,x,1.68,2.04,16746527,.22)}for(let n=0;n<26;n++){const v=n%2===0?-1:1,x=v*(.87+z(n+20)*2.04),t=n<10?.32+z(12+n)*.72:-.32+z(22+n)*.31;K(s,x,t,.3+z(n+2)*.56,.17+z(n+11)*.8,z(n+5)>.5?16746307:16767621,.33+z(n+400)*.54)}for(const[n,v,x]of[[-1.24,2.03,.82],[-2.15,1.44,.69],[1.87,.99,1.04],[2.28,.64,.57]])K(s,n,v,1,x*1.4,16747543,.4),K(s,n,v,1.1,x,16771759),K(s,n,v,1.2,x*.86,16775924);const p=new E({vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;void main(){
      float b=sin(v.y*18.+sin(v.x)*3.+sin(v.y*17.)*.6);
      float streak=sin(v.y*130.+b*4.+v.x)*.013+sin(v.y*249.+b+v.x*.5)*.012;
      vec3 color=vec3(.145,.045,.025)*(.78+.06*b+streak*2.+.27*cos(v.x*.43));
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`});q(r,new a0(30,7),p,0,-4.93,-3.97),B(r,k(12151350),0,-1.46,-3.88,28,.07,.1)}const G0=new E({side:W0,vertexShader:`varying vec3 v;varying vec3 N;
  void main(){N=normalize(normalMatrix*normal);v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 v,N;
 void main(){
   vec3 a=normalize(N);float angle=atan(a.x,abs(a.z)+.02);
   float s=.14+.26*sin(angle*14.)+.076*cos(angle*48.+.5)+.031*sin(angle*178.)+.028*sin(v.y*516.);
   s+=.65*pow(abs(cos(angle*10.+.45)),20.);
   vec3 c=mix(vec3(.087,.048,.035),vec3(.94,.82,.77),max(s,0.));
   c*=mix(vec3(.72,.78,.89),vec3(1.,.69,.47),.5+.5*sin(angle*6.3-.2));
   c*=.56+.39*max(0.,v.y+.45);
   if(!gl_FrontFacing)c=mix(c,vec3(.41,.31,.26),.18);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
 }`}),i0=new R0({color:16774381,roughness:.16,metalness:.38,transparent:!0,opacity:.24,depthWrite:!1}),n0=new R0({color:16638922,roughness:.22,metalness:.76}),N=k(12695223,.21,.78),zt=k(16766893),St=new $0({color:16749472,transparent:!0,opacity:.39,depthWrite:!1}),E0=new et(1);function kt(r,o){const{x:c,tone:s}=x0[o],i=Y0(r,c,-2.675,3.04);i.rotation.x=.16;const e=T(i,i0,0,0,0,.359,.79);e.renderOrder=6,U(i,n0,0,.394,0,.344,.023),U(i,N,0,-.38,0,.335,.026),U(i,i0,0,.31,0,.36,.019),U(i,i0,0,-.31,0,.36,.019);const d=Y0(i,0,.426,0);A(d,i0,0,0,0,.344,.132,.344),U(d,n0,0,.079,0,.262,.015),T(d,N,0,.133,0,.034,.105),A(d,n0,0,.188,0,.092);const l=s===b0,p=k(l?16777215:15854314,.47);l?M0.forEach((t,h)=>{const u=k(16777215,.6);u.color.copy(O[t]).multiplyScalar(.67),T(i,u,0,.205-h*.128,0,.319,.129)}):(p.color.copy(O[s]).multiplyScalar(.77),T(i,p,0,-.088,0,.319,.55));const n=new L0(E0,p,389),v=new N0;i.add(n);for(let t=0;t<389;t++){const h=t*2.399,u=z(t+13),a=t<200?.31*z(t+201)**.5:.316;v.position.set(B0(h)*a,t<200?(l?.262:.183)+.09*(1-a/.31)+u*.042:u*(l?.63:.57)-.361,W(h)*a),v.rotation.set(h,t*1.85,-h*.27),v.scale.setScalar(.019+z(127+t)*.031),v.updateMatrix(),n.setMatrixAt(t,v.matrix);const y=new R().setScalar(.69+z(t+390)*.55);l&&y.multiply(O[M0[L(Math.floor((.269-v.position.y)/.128),0,4)]]),n.setColorAt(t,y)}const x=d0(16774638);return x.transparent=!0,x.opacity=.69,A(i,x,-.263,.012,.251,.015,.273,.019).renderOrder=7,A(i,x,.318,.062,.17,.009,.21,.014).renderOrder=7,{g:i,lid:d}}const Y0=C;function Pt(r){const o=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,c=C(r),s=C(c,0,-1.22,-.59);s.rotation.x=.346;const i=q(s,new V0(2.68,2.43,1.25,80,1,!0),G0,0,-.27,0);i.renderOrder=-3,T(s,N,0,-.89,0,2.44,.08),U(s,n0,0,.35,0,2.68,.061),U(s,N,0,.38,0,2.676,.025);const e=C(s,0,-.14,0),d=St.clone();for(let a=0;a<6;a++)U(s,d,0,-.34+.035*a,0,1.05+a*.19,.063+a*.012);T(e,G0,0,0,0,.674,.48),T(e,N,0,.25,0,.659,.026);for(let a=0;a<5;a++)U(e,N,0,.27,0,.4+a*.055,.016);U(e,n0,0,.26,0,.27,.062);const l=k(9657693,.64,.35);T(e,l,0,.264,0,.255,.034);for(let a=0;a<14;a++)T(e,N,.427*B0(O0*a/14),.273,.427*W(O0*a/14),.018,.016);const p=x0.map((a,y)=>kt(c,y)),n=C(c,0,0,3.9);n.rotation.z=-.77,A(n,N,0,0,0,.209,.313,.058),A(n,zt,0,.58,-.05,.044,.528,.025);const v=k(16777215,.51),x=A(n,v,0,.01,.05,.161,.25,.083),t=new R(16777215),h=new L0(E0,v,56),u=new N0;return h.frustumCulled=!1,c.add(h),a=>{if(c.visible=a.phase===0,!c.visible)return;e.rotation.y=a.tone>=0?a.t*8:a.t,d.color.copy(O[a.threadTone]??O[0]),d.opacity=a.tone<0?.053:.28+.05*W(a.t*12),p.forEach(({g,lid:P},b)=>{const f=a.tone===x0[b].tone,w=a.tone<0&&!o?Math.max(0,Math.cos(3*a.t-b*.48))**8:0;g.position.y=-2.675+(f?.112:0)+a.dash*.095*W(a.t*14+b)+.093*w,P.position.set(f?.29:0,f?.542:.426,0),P.rotation.z=f?-.68:0}),l.color.set(8868180),a.tone>=0&&l.color.lerp(O[a.threadTone],a.scoopProgress>=0?.88:.48);const y=a.scoopProgress;if(n.visible=y>=0,h.visible=y>.24,y>=0){const g=L(y/.46),P=a.scoopX*(1-g),b=a.scoopY*(1-g)+1.13*W(k0*g*.73);n.position.set(P,b,3.96),n.rotation.set(g*.67,0,-.9+1.7*g),n.scale.setScalar(1-L((y-.73)*3.7)),x.scale.z=.086*(1-L((y-.28)*2.7)),a.tone===b0?v.color.set(16777215):v.color.copy(O[a.threadTone]);for(let f=0;f<56;f++){h.setColorAt(f,a.tone===b0?O[M0[f%5]]:t);const w=L((y-.29-z(f)*.35)*2.86);u.position.set(P*(1-w)+(z(f+20)-.5)*.36,b-(b+1.16)*w*w,3.19-w*3.34),u.scale.setScalar(w>0&&w<1?.02+z(f+137)*.021:0),u.rotation.set(f+y,y*12,f),u.updateMatrix(),h.setMatrixAt(f,u.matrix)}h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0}}}const{PI:Ct,sin:t0}=Math,D0=new E({uniforms:{knot:{value:0}},transparent:!0,depthWrite:!1,side:W0,vertexShader:`varying vec2 v;
 void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec2 v; uniform float knot;
 float streak(float distance,float width){return 1.-smoothstep(.0,width,abs(distance));}
 void main(){
   float u=v.x*2.-1.,y=v.y;
   float end=abs(u);
   float ripple=.009*sin(u*31.+y*13.)+.004*sin(y*41.+u*21.);
   float crease=0.;
   float limit=(1.-smoothstep(.06,.40,y))*(1.+knot)*.48;
   float x=u+ripple+.046*sin(5.*y+1.8);
   crease+=streak(x+.82-.07*sin(y*8.),.043)*.43;
   crease+=streak(x+.71+.06*y,.010)*.65;
   crease+=streak(x-.91+.12*y,.076)*.37;
   crease+=streak(x-.71-.19*sin(y*3.),.011)*.43;
   crease+=streak(x+.44+y*1.3,.027)*.55;
   crease+=streak(x-.98+(.94-y)*.96,.019)*.53;
   crease+=streak(x-.39-1.55*y,.04)*.37;
   crease+=streak(x-.21+1.52*y,.016)*.46;
   crease+=streak(y-.973,.007)*.7+streak(y-.989,.004)*.64;
   crease+=streak(y-.953,.002)*.52+streak(y-.047,.006)*.46;
   crease+=streak(y-.002,.009)+streak(end-.981,.016)*.74;
   crease+=.32*limit*pow(.51+.49*cos(x*32.+y*13.),5.);
   float shadow=.16*smoothstep(.62,.98,end)+limit*.19;
   float alpha=.055+.72*crease+shadow;
   vec3 col=mix(vec3(.35,.59,.92),vec3(1.,.96,.92),smoothstep(.0,.55,crease));
   gl_FragColor=vec4(col,min(.92,alpha));
   #include <colorspace_fragment>
 }`}),g0=32,c0=28;function X0(r,o){const c=new a0(2,3,c0,g0),s=c.getAttribute("position"),i=q(r,c,D0.clone(),0,0,0);return i.renderOrder=o?7:-3,i.frustumCulled=!1,(e,d,l)=>{i.material.uniforms.knot.value=e;for(let p=0;p<=g0;p++){const n=1-p/g0,v=1-.155*e0.smoothstep(n,.81,1),x=l?e:0,t=e0.smoothstep(n,.025-.02*x,.27-.108*x),h=1-.805*e*(1-e0.smoothstep(n,.03-.02*x,.255-.136*x)),u=(1.08+.915*t)*v*h;for(let a=0;a<=c0;a++){const y=a/c0*2-1,g=Math.sqrt(1-y*y),P=y*(u+.039*t0(13*n)+.029*t0(21*n+y*2)),b=(3.08+(l?.15:0))*n-(o?1:-1)*.17*g*(1-t)*h*d+.042*t0(6*y+4*n),f=(o?1:-1)*(2.46+g*.16+.041*t0(12*y+7*n));s.setXYZ(p*(c0+1)+a,P,b,f)}}s.needsUpdate=!0}}function Ft(r){const o=C(r),c=X0(o,!0),s=X0(o,!1),i=C(o,0,0,2.93),e=k(11066346,.19,.17);e.transparent=!0,e.opacity=.64,e.depthWrite=!1;const d=J(i,e,[[-1.08,0,0],[-.7,-.13,0],[0,-.18,0],[.7,-.13,0],[1.08,0,0]],.016);d.renderOrder=8;const l=C(o,0,.083,3.04),p=k(12392249,.32,.12),n=B(l,p,0,0,0,1.26,.085,.096),v=C(l,0,0,.084);for(const g of[-1,1])J(v,p,[[0,0,0],[.32*g,.197,.06],[.49*g,.165,-.01],[.44*g,.025,0],[.23*g,-.025,.04],[0,0,0]],.046),J(v,p,[[0,0,0],[g*.18,-.17,.031],[g*.24,-.37,.052],[g*.37,-.51,.015]],.057);A(v,k(16397907,.26),0,0,.1,.132,.091,.064);const x=C(r,1.875,1.32,-2.07),t=q(x,new a0(.78,1.27),D0.clone(),0,0,0);t.renderOrder=-1,x.rotation.z=-.13;const h=k(11765840);J(x,h,[[0,.62,.04],[.039,1.23,.01],[-.25,2.82,.03]],.015),B(x,k(12666417),0,.65,.035,.136,.242,.065);let u=-1,a=-1,y=!1;return(g,P)=>{if(x.visible=g.phase===0&&g.tone<0,o.visible=g.phase>=2,!o.visible)return;const b=g.phase===4?1:g.tied,f=g.rainbowFeed>0;(b!==u||a!==g.phase||y!==f)&&(u=b,a=g.phase,y=f,c(b,1,f),s(b,1,f)),o.position.y=P,i.scale.x=1-.81*b,l.visible=g.phase>=3,n.scale.x=2.35-1.76*b,n.rotation.z=t0(b*2*Ct)*.12,v.scale.setScalar(Math.max(.012,e0.smoothstep(b,.36,1)))}}const{sin:Z0,cos:I0,PI:T0}=Math,y0=k(3543835,.21),Q=d0(16773851),_t=k(16734315,.3),f0=new ut;for(let r=0;r<10;r++){const o=T0*.5+T0*.2*r,c=r%2===0?.202:.132;r?f0.lineTo(c*I0(o),c*Z0(o)):f0.moveTo(c*I0(o),c*Z0(o))}f0.closePath();const At=new dt(f0,{depth:.036,bevelSize:.029,bevelThickness:.03,bevelSegments:3});function q0(r,o){const c=C(r),s=C(c);let i;if(o===0||o===1){const e=C(s);i=vt(e,0),e.scale.set(o===0?.36:.405,o===0?.76:.405,.39);const d=C(s,0,0,.264);d.scale.set(o===0?.166:.226,o===0?.54:.22,.14),A(d,k(16760525,.88),0,0,0,1)}else if(o===2)A(s,y0,0,0,.032,.132,.162,.092),A(s,Q,-.044,.068,.105,.033),A(s,Q,.037,.021,.12,.014);else if(o===3){for(const e of[-1,1])J(s,y0,[[0,.034,.018],[e*.07,-.063,.05],[e*.159,-.055,.036],[e*.21,.022,.023]],.034);A(s,y0,0,.073,.052,.094,.07,.062),A(s,Q,-.022,.096,.111,.018)}else o===4?(A(s,_t,0,0,0,.213,.101,.085),A(s,Q,-.088,.035,.078,.041,.018,.014)):(q(s,At,k(16761379,.32,.4),0,0,0),A(s,Q,-.073,.067,.076,.026));return{root:c,part:s,floss:i}}function jt(r){const o=C(r),c=k(16102518,.51),s=T(o,c,0,-.72,-.08,.045,3.72),i=C(o);for(let t=0;t<9;t++)T(i,d0(t%2?16709821:6616570),0,-1.217-t*.147,-.08,.053,.151);const e=C(o),d=gt(e),l=yt(r),p=C(r,0,-2.6,2.9);B(p,k(4724772),0,0,0,4.81,1.16,.21),B(p,k(15380595,.38,.28),0,0,.093,4.75,1.103,.085),B(p,k(16574402),0,0,.138,4.68,1.043,.072),ft.forEach((t,h)=>{const u=q0(p,h);h&&B(p,k(12750948),t-.465,0,.184,.012,.94,.03),u.root.position.set(t,0,.28),u.root.scale.setScalar(h===0?.51:h===1?.81:1.51),h||(u.root.rotation.z=-.32)});const n=Array.from({length:6},()=>[]),v=[0,0,0,0,0,0],x=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return(t,h)=>{const u=t.phase===0;p.visible=t.phase===1,e.visible=t.tone!==-1&&t.volume>.017,d(t);const a=t.scale*t.maxRadius,y=u?t.rainbowFeed>0?.065+.58*t.pitch:.42+t.pitch:0,g=L((a-.83)/1.15),P=u?t.scale*(1-.082*g):t.phase===1?t.scale:t.bagZoom,b=u?t.tx*(1-.68*g):t.phase===1?0:t.shift,f=u?t.ty*(1-g)+.86*g:t.phase===1?.12:t.bagY+h-t.midY*P;o.position.set(b,f,.3),o.rotation.set(0,t.phase===0?t.spin:t.yaw,y,"ZXY"),o.scale.setScalar(P),u?e.scale.y=t.rainbowFeed>0?1.06:.7+.28*L(a):e.scale.y=1,s.scale.y=u?3.46:3.61,s.position.y=u?-.67:-.76,s.position.z=t.rainbowFeed>0?0:-.08,i.position.z=t.rainbowFeed>0?.08:0,i.visible=t.reward===2,l(t,b,f,a),v.fill(0);for(let w=0;w<t.charms.length;w++){const m=t.charms[w],M=v[m.k],F=n[m.k];v[m.k]=M+1;const{root:j,part:_,floss:G}=F[M]??(F[M]=q0(o,m.k));j.visible=!0;const X=m.pressure,V=m.x<0?-1:1,Z=m===t.picked;j.position.set(m.x*(1-.26*X),m.y-(m.k<2?.54:.12)*X,m.z+.02*w+(Z?.19:0)),_.rotation.z=m.angle+V*(m.y<0?1:-1)*(m.k===0?1.14:.32)*X;const I=Z&&!x?1.076:1;j.scale.set(I*(1-.25*X),I*(1-.36*X),I*(1+.09*X)).multiplyScalar(m.stretch),G&&(G.tint.copy(O[m.tint]??O[0]),G.aurora(t.reward===0))}n.forEach((w,m)=>{for(let M=v[m];M<w.length;M++)w[M].root.visible=!1})}}function Zt(r,o){Mt(r);const c=Pt(r),s=Ft(r),i=jt(r);let e=new j0(o);function d(){const p=-1.395*(e.phase===3?e0.smoothstep(e.intro,0,1):e.phase===4?1:0);c(e),i(e,p),s(e,p)}return{installReward:H0("floss-bag",()=>e,()=>e.room&&e.reward===-1,l=>e.grant(l)),projectSurface(l,p){p.set(l.origin.x,0,-l.origin.y)},reset(){e=new j0(o),e.ty=.71,d()},input(l,p){e.input(l,p)},tick(l,p){e.tick(l),p||d()},hint:l=>pt(e,l),finishLabel:l=>lt(e,l),finish(){e.finish(),d()},canAdvance:()=>e.ready,singleAttemptFinished:()=>e.phase===4&&e.shot>.26,score:()=>e.score,detail:l=>ct(e,l)}}export{Zt as createFloss};
