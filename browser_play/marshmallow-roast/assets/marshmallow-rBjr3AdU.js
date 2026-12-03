import{e as Rt,d as Yt,q as dt,C as P,w as Zt,i as b,g as Vt,F as N,x as jt,G as I,y as Nt,T as qt,S as Ht,R as Ot,a as Z,P as Qt,I as kt,c as Jt,b as U,B as Kt,z as Ft,L as $t,l as te,k as ee,M as pt,m as oe,j as ne,A as gt,V as at}from"./index-BTYgk34W.js";const y=24,se=.08,Gt=5,H=5/1.5,re=Array.from({length:y},(h,i)=>i*Math.PI*2/y),R=h=>Math.min(1,Math.max(0,h));function ae(h){return h<.42?h/.42:R(1-Math.max(0,h-.64)/.34)}class ie{constructor(){this.color=new Float64Array(y),this.surface=new Float64Array(y),this.core=0,this.contactTime=0}get flare(){return this.ignitionAge!==void 0&&this.ignitionAge<H}get flareStrength(){if(!this.flare)return 0;const i=this.ignitionAge,c=Math.exp(-i*2.1);return R(i/.075)*(.47+.62*c)*R((H-i)/.42)}get blueFlame(){return this.flare?R((this.ignitionAge-.28)/.7):0}get charLevel(){return this.ignitionAge===void 0?0:R(this.ignitionAge/H)}reset(){this.color.fill(0),this.surface.fill(0),this.core=0,this.contactTime=0,this.ignitionAge=void 0}step(i,c,d){if(!(i>0)||!Number.isFinite(i)||!Number.isFinite(c)||!Number.isFinite(d))return;if(this.ignitionAge===void 0)this.contactTime=d<=se?this.contactTime+i:0,this.contactTime>=Gt-1e-8&&(this.ignitionAge=Math.max(0,this.contactTime-Gt));else{const f=this.ignitionAge+i;this.ignitionAge=f>=H-1e-8?H:f}const w=this.charLevel*1.2,a=1-R(d),p=a*a,l=1-Math.exp(-i*1.36);let u=0;for(let f=0;f<y;f++){const v=Math.max(0,Math.cos(re[f]+c)),g=p*(.15+.85*Math.pow(v,1.6)),z=this.surface[f],x=z+(g-z)*l;this.surface[f]=x,u+=x;const A=Math.max(0,x-.026)*(.032+.19*x*x);this.color[f]=Math.max(w,Math.min(1.2,this.color[f]+i*A))}const S=R(u/y/.146),T=S>this.core?.024:.014;this.core+=(S-this.core)*(1-Math.exp(-i*T))}score(){let i=0,c=1;for(const d of this.color){const w=ae(d);i+=w,c=Math.min(c,w)}return Math.round(55*i/y+20*c+25*R(this.core/.8))}}function ce(h,i){const c=new Rt(new Yt(37,24,12),new dt({side:Zt,depthWrite:!1,uniforms:{horizon:{value:i},zenith:{value:new P(462113)},starlight:{value:new P(4343658)}},vertexShader:`
      varying vec3 skyPosition;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        skyPosition = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      uniform vec3 horizon;
      uniform vec3 zenith;
      uniform vec3 starlight;
      varying vec3 skyPosition;
      void main() {
        vec3 direction = normalize(skyPosition - cameraPosition);
        float twilight = smoothstep(-.15, .17, direction.y);
        float ribbon = 1.0 - smoothstep(.014, .11, abs(direction.y - .095 - .53 * direction.x));
        vec3 sky = mix(horizon, zenith, twilight) + starlight * ribbon * twilight * .30;
        gl_FragColor = vec4(sky, 1.0);
        #include <colorspace_fragment>
      }
    `}));c.renderOrder=-1,h.add(c);const d=[],w=[],a=[],p=[new P(12637695),new P(16576986),new P(9480415)];let l=193;const u=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;for(let v=0;v<760;v++){const g=(u()-.5)*42,z=v<570?.65+16*u():6.5+g*.53+(u()+u()-1)*5;if(z<.65)continue;const x=u()**4,A=p[v%p.length],V=b.smoothstep(z,.65,3.8);d.push(g,z,-26),w.push(A.r,A.g,A.b),a.push(1.35+x*4.6,(.27+x*.66)*(.34+V*.66))}const S=new Vt;S.setAttribute("position",new N(d,3)),S.setAttribute("tint",new N(w,3)),S.setAttribute("appearance",new N(a,2));const T=new dt({transparent:!0,depthWrite:!1,uniforms:{pixelRatio:{value:1}},vertexShader:`
      uniform float pixelRatio;
      attribute vec3 tint;
      attribute vec2 appearance;
      varying vec3 starTint;
      varying float brightness;
      void main() {
        starTint = tint;
        brightness = appearance.y;
        gl_PointSize = appearance.x * pixelRatio;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 starTint;
      varying float brightness;
      void main() {
        float radius = length(gl_PointCoord - .5);
        float core = 1.0 - smoothstep(.06, .29, radius);
        float halo = (1.0 - smoothstep(.13, .50, radius)) * .22;
        gl_FragColor = vec4(starTint, brightness * (core + halo));
        #include <colorspace_fragment>
      }
    `}),f=new jt(S,T);f.onBeforeRender=v=>{T.uniforms.pixelRatio.value=v.getPixelRatio()},h.add(f)}const le=""+new URL("marshmallow-slate-DF7P2xxE.jpg",import.meta.url).href,he=Math.PI*2,O=-1.97,ue=.38,It=1.18,Q=b.clamp,me=new P(16774363),Tt=new P(14453560),_t=new P(9189397),Ct=new P(723207),fe=new P(16747836),pe=new P(4357631),j=[[0,.58],[.15,.58],[.31,.578],[.46,.566],[.55,.53],[.61,.45],[.63,.34],[.639,.17],[.641,0]];function ge(h){const i=[],c=[],d=[],w=y+1;for(const[p,[l,u]]of j.entries()){const[S,T]=j[Math.max(0,p-1)],[f,v]=j[Math.min(j.length-1,p+1)],g=u===0?0:f-S,z=v-T,x=Math.hypot(g,z);for(let A=0;A<=y;A++){const V=he*(A%y)/y,J=-Math.cos(V),K=-Math.sin(V);if(i.push(h*l,J*u,K*u),c.push(-h*z/x,J*g/x,K*g/x),p===j.length-1||A===y)continue;const F=p*w+A,_=F+w;h>0?d.push(F,F+1,_,_,F+1,_+1):d.push(F,_,F+1,_,_+1,F+1)}}const a=new Vt;return a.setAttribute("position",new N(i,3)),a.setAttribute("normal",new N(c,3)),a.setAttribute("color",new N(new Float32Array(i.length),3)),a.setIndex(d),a}function we(h,i){const c=new I;h.add(c);const d=new P(2108742);h.background=d,h.fog=new Nt(d,.079),ce(h,d),h.environmentIntensity=.3;const w=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches,a=new ie,p=(e,t=.8)=>new Z({color:e,roughness:t});function l(e,t,n=c,o=0,r=0,m=0){const s=new Rt(e,t);return s.position.set(o,r,m),n.add(s),s}const u=typeof document>"u"?null:new qt().load(le);u&&(u.colorSpace=Ht,u.wrapS=u.wrapT=Ot,u.repeat.set(10.5,5.8));const S=l(new Qt(56,31),new Z({color:u?9016746:3424341,map:u,roughness:.93}),c,0,0,-7.5);S.rotation.x=-Math.PI/2;const T=new Z({color:5004664,roughness:.98}),f=new kt(1,2),v=f.attributes.position;for(let e=0;e<v.count;e++){const t=v.getX(e),n=v.getY(e),o=v.getZ(e),r=1+.085*Math.sin(t*9+o*7)+.045*Math.cos(n*13-t*8);v.setXYZ(e,t*r,n*r,o*r)}f.computeVertexNormals();for(const[e,[t,n,o]]of[[-1.97,-3.6,.73],[1.7,-3.7,.86],[-2.08,-.5,.64],[2.14,-.82,.83],[-1.94,2.35,.71],[2.2,2.67,.96],[1.68,3.14,.57],[-2.2,3.2,.6]].entries()){const r=l(f,T,c,t,o*.21,n);r.scale.set(o,o*.48,o*.78),r.rotation.y=e*.96}const g=new I;g.position.z=O,g.scale.set(It,1,It),c.add(g);const z=new Z({color:3681841,roughness:.58,metalness:.46}),x=new Z({color:7496032,roughness:.47,metalness:.48}),A=l(new Jt(1.44,.068,9,8),x,g,0,.27,0);A.rotation.x=-Math.PI/2,l(new U(1.49,1.25,.32,8),z,g,0,.16,0),l(new U(1.35,1.13,.044,8),p(3154465),g,0,.323,0);const V=[p(5388333),p(6833455),p(3418667)],J=new U(.14,.21,1.68,8),K=p(10974536);for(let e=0;e<5;e++){const t=new I;t.position.set((e%2-.5)*.42,.47+e%3*.11,(e-2)*.15),t.rotation.set(Math.PI/2,0,.43+e*Math.PI/2),g.add(t),l(J,V[e%3],t),l(new U(.135,.135,.01,10),K,t,0,.845,0);for(let n=0;n<4;n++){const o=l(new Kt(.024,.75,.013),V[(e+1)%3],t,-.115+n*.065,.09,.123);o.rotation.z=(n-1.5)*.036}}const F=new kt(1,0),_=Array.from({length:22},(e,t)=>{const n=new Z({color:t%3===0?7482137:3285794,emissive:14959632,emissiveIntensity:.22,roughness:1}),o=l(F,n,g,Math.sin(t*2.399)*(.28+t*.043),.4+t%3*.034,Math.cos(t*2.399)*(.28+t*.043));return o.scale.set(.1+t%4*.022,.055+t%3*.016,.11+t%5*.014),o.rotation.set(t,t*.82,t*.31),n}),it=new Ft(16742695,17,6,2);it.position.set(0,1,O),c.add(it);const $=new I;$.position.set(0,.51,O),c.add($);const wt=new $t([[0,0],[.33,.1],[.53,.22],[.48,.43],[.29,.69],[.15,.87],[0,1.12]].map(([e,t])=>new te(e,t)),23),vt=Array.from({length:12},(e,t)=>{const n=new dt({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},seed:{value:t*1.47},strength:{value:1},blue:{value:0}},vertexShader:`
        varying vec2 uvPoint;
        varying float facing;
        void main(){
          uvPoint=uv;
          vec4 view=modelViewMatrix*vec4(position,1.0);
          facing=abs(dot(normalize(normalMatrix*normal),normalize(-view.xyz)));
          gl_Position=projectionMatrix*view;
        }
      `,fragmentShader:`
        uniform float time;
        uniform float seed;
        uniform float strength;
        uniform float blue;
        varying vec2 uvPoint;
        varying float facing;
        void main(){
          float y=uvPoint.y;
          float ripple=.55+.27*sin(uvPoint.x*18.85-y*8.0+time*3.5+seed)+.18*sin(y*17.0-time*6.0+seed);
          float soft=smoothstep(.07,.69,facing)*smoothstep(.00,.15,y)*(1.0-smoothstep(.42,.98,y));
          float colorHeight=smoothstep(.11,.80,y);
          vec3 warm=mix(vec3(1.0,.62,.19),vec3(.87,.12,.014),colorHeight);
          vec3 cool=mix(vec3(.41,.79,1.0),vec3(.03,.13,.98),colorHeight);
          gl_FragColor=vec4(mix(warm,cool,blue),soft*(.31+ripple*.49)*strength);
          #include <colorspace_fragment>
        }
      `});return{mesh:l(wt,n,$,Math.sin(t*2.4)*(.17+t*.035),0,Math.cos(t*2.4)*(.19+t*.031)),mat:n}}),D=new I;D.scale.setScalar(.55),c.add(D);const Lt=vt.slice(0,7).map(({mat:e},t)=>{const n=e.clone();return{mesh:l(wt,n,D,Math.sin(t*2.4)*.36,0,Math.cos(t*2.4)*.34),mat:n}}),Bt=Array.from({length:26},(e,t)=>{const n=new ee({color:t%3===0?16697458:15489323,transparent:!0,depthWrite:!1}),o=l(F,n);return o.scale.setScalar(.014+t%4*.005),{mesh:o,mat:n}}),tt=new Ft(16747836,0,2.3,2);c.add(tt);const L=new I;c.add(L);const q=new I;L.add(q);const et=new I;et.scale.setScalar(ue),q.add(et);const Wt=p(12621152,.73),yt=l(new U(.014,.019,3.2,11),Wt,q,1.32,0,0);yt.rotation.z=Math.PI/2;const Mt=l(new U(.041,.048,.45,14),p(7952452),q,2.68,0,0);Mt.rotation.z=Math.PI/2;const Et=new pt({vertexColors:!0,roughness:.95,specularIntensity:.13}),ct=new pt({color:16774367,side:oe,roughness:.88,clearcoat:.04}),xt=new pt({color:16772550,transparent:!0,roughness:.32,clearcoat:.67,depthWrite:!1}),bt=[-1,1].map(e=>{const t=new I;et.add(t);const n=l(ge(e),Et,t),o=new ne(.54,48).rotateY(Math.PI/2),r=o.attributes.position;for(let s=1;s<r.count;s++){const M=1+.026*Math.sin(s*1.177)+.014*Math.sin(s*2.407);r.setXYZ(s,.035*Math.sin(s*.68),r.getY(s)*M,r.getZ(s)*M)}o.computeVertexNormals();const m=l(o,ct,t,e*.006,0,0);return{sign:e,group:t,skin:n,inner:m}}),Ut=new U(.024,.038,1,9),Dt=Array.from({length:7},()=>l(Ut,xt,et)),B=new P,lt=new at,At=new at,ot=new at,Xt=new at(0,1,0);let W,k=1,nt=1,C=0,ht=0,E=0,G=-1,ut=0,mt=.15,ft=!1,st=1,X=0;function rt(){const e=a.color.reduce((t,n)=>t+n,0)/y;for(const{skin:t}of bt){const n=t.geometry.attributes.color;for(let o=0;o<n.count;o++){const r=o%(y+1)%y,m=j[Math.floor(o/(y+1))][1],s=b.lerp(e,a.color[r],b.smoothstep(m,0,.58));s<.53?B.copy(me).lerp(Tt,Q(s/.53,0,1)):s<.79?B.copy(Tt).lerp(_t,(s-.53)/.26):B.copy(_t).lerp(Ct,Q((s-.79)/.31,0,1)),B.lerp(Ct,a.charLevel*.95),n.setXYZ(o,B.r,B.g,B.b)}n.needsUpdate=!0}}function Pt(){const e=G<0?0:b.smootherstep(G,.15,.8),t=e*.51;L.position.set(0,b.lerp(.97,.78,k)+e*.32,b.lerp(O+.03,1.77,k)+e*.08),L.rotation.y=-.67*(1-e),q.rotation.x=C;const n=e*(.52+a.core*.17);for(const{sign:o,group:r,inner:m}of bt)r.position.x=o*t,r.rotation.y=o*n,r.rotation.z=o*n*.29,m.visible=e>0;yt.visible=Mt.visible=e<.08,ct.roughness=b.lerp(.86,.3,a.core),ct.clearcoat=a.core*.42,xt.opacity=Q((a.core-.28)*1.55,0,.94),Dt.forEach((o,r)=>{if(o.visible=e>.05&&a.core>.32,!o.visible)return;const m=r*2.39996,s=.11+r%4*.067,M=Math.sin(m)*s,Y=Math.cos(m)*s;lt.set(-t,M,Y),At.set(t,M*.86+(r%3-1)*.035,Y*.79+(r%2-.5)*.07),ot.subVectors(At,lt),o.position.copy(lt).addScaledVector(ot,.5),o.quaternion.setFromUnitVectors(Xt,ot.clone().normalize());const zt=(1+a.core)*(1-e*.55)*(1-r*.085);o.scale.set(zt,ot.length(),zt)})}function St(){const e=w?.2:E,t=a.flareStrength,n=a.blueFlame,o=t*(1-n);$.scale.set(1.12+o*.36,1+o*(w?.3:1.4),1.12+o*.36),vt.forEach(({mesh:r,mat:m},s)=>{const M=Math.sin(e*(3.3+s*.31)+s*1.56);r.scale.set(.54+s%3*.09+M*.047,.51+s%4*.21+M*.15,.49+s%3*.13),r.rotation.z=Math.sin(e*3.2+s*1.94)*.19,m.uniforms.time.value=e}),_.forEach((r,m)=>{r.emissiveIntensity=.17+(Math.sin(e*1.2+m*.6)+1)*.14}),it.intensity=16+Math.sin(e*5.8)*2.7+Math.cos(e*8.3)*2.1+o*17,D.visible=t>0,D.position.copy(L.position),D.position.y-=.19,Lt.forEach(({mesh:r,mat:m},s)=>{const M=Math.sin(e*9.1+s*2.7);r.scale.set(.62+t*.62,.59+t*(w?.36:1.38)+n*.43+s%3*.15,.65+t*.44),r.rotation.z=M*.26,m.uniforms.time.value=e,m.uniforms.strength.value=Math.min(1,t*(.93+n*.74)),m.uniforms.blue.value=n}),tt.position.copy(L.position),tt.color.copy(fe).lerp(pe,n),tt.intensity=t*11,Bt.forEach(({mesh:r,mat:m},s)=>{const M=(e*(.35+s%4*.055)+s*.168)%1,Y=a.flare&&s%2===0;r.visible=!w,r.position.set((Y?0:Math.sin(s*2.4)*.66)+M*.53,.63+M*(1.8+o*.63)+(Y?.62:0),(Y?L.position.z:O)+Math.cos(s*2.4)*.55+M*.22),m.opacity=Q((1-M)*.78,0,1)})}return{reset(){a.reset(),W=void 0,k=nt=st=1,C=ht=X=0,E=ut=0,mt=.15,G=-1,ft=!1,rt(),Pt(),St()},input(e,t){if(!(G>=0)){if(e==="down"){W=t,i("touch");return}W&&e!=="cancel"&&(nt=Q(nt+(t.z-W.z)*.246,0,1),ht+=(t.x-W.x)*2.28),W=e==="move"&&W?t:void 0}},tick(e){if(E+=e,G<0)k=b.damp(k,nt,10,e),C=b.damp(C,ht,12,e),a.step(e,C,k),a.flare&&!ft&&i("flare"),ft=a.flare,E>=ut&&(rt(),ut=E+.083);else if(a.flare)a.step(e,C,1),k=b.damp(k,1,8,e),st=k,rt();else{G+=e;const t=b.smootherstep(G,0,.67);k=b.lerp(st,1,t),C=b.lerp(X,X+Math.atan2(Math.sin(.66-X),Math.cos(.66-X)),t)}E>=mt&&(mt=E+.09+Math.random()*.24,i("crackle")),Pt(),St()},finish(){st=k,X=C,G=w&&!a.flare?.94:0,rt()},singleAttemptFinished(){return G>=.94},finishLabel(e){return gt[e].finish},hint(e){return G<0?gt[e].hint:gt[e].split},score(){return a.score()}}}export{we as createMarshmallow};
