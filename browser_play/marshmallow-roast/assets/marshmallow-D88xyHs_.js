import{e as _t,d as Zt,q as mt,C as b,w as jt,i as A,g as Ct,F as q,x as Dt,G as F,y as qt,T as Ht,S as Xt,R as Ot,a as N,P as Qt,I as Pt,c as Jt,b as B,B as Kt,z as St,L as $t,l as te,k as ee,M as ht,m as oe,j as ne,A as ut,V as et}from"./index-BIhhoV5G.js";const y=24,se=.08,zt=5,Z=5/1.5,re=Array.from({length:y},(g,i)=>i*Math.PI*2/y),T=g=>Math.min(1,Math.max(0,g));function ae(g){return g<.42?g/.42:T(1-Math.max(0,g-.64)/.34)}class ie{constructor(){this.color=new Float64Array(y),this.surface=new Float64Array(y),this.core=0,this.contactTime=0}get flare(){return this.ignitionAge!==void 0&&this.ignitionAge<Z}get flareStrength(){if(!this.flare)return 0;const i=this.ignitionAge,c=Math.exp(-i*2.1);return T(i/.075)*(.47+.62*c)*T((Z-i)/.42)}get blueFlame(){return this.flare?T((this.ignitionAge-.28)/.7):0}get charLevel(){return this.ignitionAge===void 0?0:T(this.ignitionAge/Z)}reset(){this.color.fill(0),this.surface.fill(0),this.core=0,this.contactTime=0,this.ignitionAge=void 0}step(i,c,v){if(!(i>0)||!Number.isFinite(i)||!Number.isFinite(c)||!Number.isFinite(v))return;if(this.ignitionAge===void 0)this.contactTime=v<=se?this.contactTime+i:0,this.contactTime>=zt-1e-8&&(this.ignitionAge=Math.max(0,this.contactTime-zt));else{const h=this.ignitionAge+i;this.ignitionAge=h>=Z-1e-8?Z:h}const d=this.charLevel*1.2,a=1-T(v),w=a*a,l=1-Math.exp(-i*1.36);let u=0;for(let h=0;h<y;h++){const m=Math.max(0,Math.cos(re[h]+c)),x=w*(.15+.85*Math.pow(m,1.6)),G=this.surface[h],S=G+(x-G)*l;this.surface[h]=S,u+=S;const _=Math.max(0,S-.026)*(.032+.19*S*S);this.color[h]=Math.max(d,Math.min(1.2,this.color[h]+i*_))}const M=T(u/y/.146),k=M>this.core?.024:.014;this.core+=(M-this.core)*(1-Math.exp(-i*k))}score(){let i=0,c=1;for(const v of this.color){const d=ae(v);i+=d,c=Math.min(c,d)}return Math.round(55*i/y+20*c+25*T(this.core/.8))}}function ce(g,i){const c=new _t(new Zt(37,24,12),new mt({side:jt,depthWrite:!1,uniforms:{horizon:{value:i},zenith:{value:new b(462113)},starlight:{value:new b(4343658)}},vertexShader:`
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
    `}));c.renderOrder=-1,g.add(c);const v=[],d=[],a=[],w=[new b(12637695),new b(16576986),new b(9480415)];let l=193;const u=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;for(let m=0;m<760;m++){const x=(u()-.5)*42,G=m<570?.65+16*u():6.5+x*.53+(u()+u()-1)*5;if(G<.65)continue;const S=u()**4,_=w[m%w.length],H=A.smoothstep(G,.65,3.8);v.push(x,G,-26),d.push(_.r,_.g,_.b),a.push(1.35+S*4.6,(.27+S*.66)*(.34+H*.66))}const M=new Ct;M.setAttribute("position",new q(v,3)),M.setAttribute("tint",new q(d,3)),M.setAttribute("appearance",new q(a,2));const k=new mt({transparent:!0,depthWrite:!1,uniforms:{pixelRatio:{value:1}},vertexShader:`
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
    `}),h=new Dt(M,k);h.onBeforeRender=m=>{k.uniforms.pixelRatio.value=m.getPixelRatio()},g.add(h)}const le=""+new URL("marshmallow-slate-DF7P2xxE.jpg",import.meta.url).href,he=Math.PI*2,j=-1.97,ue=.38,kt=1.18,D=A.clamp,me=new b(16774363),Ft=new b(14453560),Gt=new b(9189397),It=new b(723207),fe=new b(16747836),pe=new b(4357631),Tt=[[0,.55],[.13,.567],[.31,.58],[.46,.566],[.55,.53],[.61,.45],[.63,.34],[.639,.17],[.641,.001]];function ge(g){const i=[],c=[],v=y+1;for(const[a,[w,l]]of Tt.entries())for(let u=0;u<=y;u++){const M=he*u/y,k=1+.025*Math.sin(M*5+w*7)+.012*Math.cos(M*9-w*19);if(i.push(g*w,-Math.cos(M)*l*k,-Math.sin(M)*l*k),a===Tt.length-1||u===y)continue;const h=a*v+u,m=h+v;g>0?c.push(h,h+1,m,m,h+1,m+1):c.push(h,m,h+1,m,m+1,h+1)}const d=new Ct;return d.setAttribute("position",new q(i,3)),d.setAttribute("color",new q(new Float32Array(i.length),3)),d.setIndex(c),d.computeVertexNormals(),d}function we(g,i){const c=new F;g.add(c);const v=new b(2108742);g.background=v,g.fog=new qt(v,.079),ce(g,v),g.environmentIntensity=.3;const d=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches,a=new ie,w=(t,e=.8)=>new N({color:t,roughness:e});function l(t,e,n=c,o=0,s=0,f=0){const r=new _t(t,e);return r.position.set(o,s,f),n.add(r),r}const u=typeof document>"u"?null:new Ht().load(le);u&&(u.colorSpace=Xt,u.wrapS=u.wrapT=Ot,u.repeat.set(10.5,5.8));const M=l(new Qt(56,31),new N({color:u?9016746:3424341,map:u,roughness:.93}),c,0,0,-7.5);M.rotation.x=-Math.PI/2;const k=new N({color:5004664,roughness:.98}),h=new Pt(1,2),m=h.attributes.position;for(let t=0;t<m.count;t++){const e=m.getX(t),n=m.getY(t),o=m.getZ(t),s=1+.085*Math.sin(e*9+o*7)+.045*Math.cos(n*13-e*8);m.setXYZ(t,e*s,n*s,o*s)}h.computeVertexNormals();for(const[t,[e,n,o]]of[[-1.97,-3.6,.73],[1.7,-3.7,.86],[-2.08,-.5,.64],[2.14,-.82,.83],[-1.94,2.35,.71],[2.2,2.67,.96],[1.68,3.14,.57],[-2.2,3.2,.6]].entries()){const s=l(h,k,c,e,o*.21,n);s.scale.set(o,o*.48,o*.78),s.rotation.y=t*.96}const x=new F;x.position.z=j,x.scale.set(kt,1,kt),c.add(x);const G=new N({color:3681841,roughness:.58,metalness:.46}),S=new N({color:7496032,roughness:.47,metalness:.48}),_=l(new Jt(1.44,.068,9,8),S,x,0,.27,0);_.rotation.x=-Math.PI/2,l(new B(1.49,1.25,.32,8),G,x,0,.16,0),l(new B(1.35,1.13,.044,8),w(3154465),x,0,.323,0);const H=[w(5388333),w(6833455),w(3418667)],Lt=new B(.14,.21,1.68,8),Rt=w(10974536);for(let t=0;t<5;t++){const e=new F;e.position.set((t%2-.5)*.42,.47+t%3*.11,(t-2)*.15),e.rotation.set(Math.PI/2,0,.43+t*Math.PI/2),x.add(e),l(Lt,H[t%3],e),l(new B(.135,.135,.01,10),Rt,e,0,.845,0);for(let n=0;n<4;n++){const o=l(new Kt(.024,.75,.013),H[(t+1)%3],e,-.115+n*.065,.09,.123);o.rotation.z=(n-1.5)*.036}}const ft=new Pt(1,0),Vt=Array.from({length:22},(t,e)=>{const n=new N({color:e%3===0?7482137:3285794,emissive:14959632,emissiveIntensity:.22,roughness:1}),o=l(ft,n,x,Math.sin(e*2.399)*(.28+e*.043),.4+e%3*.034,Math.cos(e*2.399)*(.28+e*.043));return o.scale.set(.1+e%4*.022,.055+e%3*.016,.11+e%5*.014),o.rotation.set(e,e*.82,e*.31),n}),ot=new St(16742695,17,6,2);ot.position.set(0,1,j),c.add(ot);const X=new F;X.position.set(0,.51,j),c.add(X);const pt=new $t([[0,0],[.33,.1],[.53,.22],[.48,.43],[.29,.69],[.15,.87],[0,1.12]].map(([t,e])=>new te(t,e)),23),gt=Array.from({length:12},(t,e)=>{const n=new mt({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},seed:{value:e*1.47},strength:{value:1},blue:{value:0}},vertexShader:`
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
      `});return{mesh:l(pt,n,X,Math.sin(e*2.4)*(.17+e*.035),0,Math.cos(e*2.4)*(.19+e*.031)),mat:n}}),W=new F;W.scale.setScalar(.55),c.add(W);const Bt=gt.slice(0,7).map(({mat:t},e)=>{const n=t.clone();return{mesh:l(pt,n,W,Math.sin(e*2.4)*.36,0,Math.cos(e*2.4)*.34),mat:n}}),Wt=Array.from({length:26},(t,e)=>{const n=new ee({color:e%3===0?16697458:15489323,transparent:!0,depthWrite:!1}),o=l(ft,n);return o.scale.setScalar(.014+e%4*.005),{mesh:o,mat:n}}),O=new St(16747836,0,2.3,2);c.add(O);const C=new F;c.add(C);const Y=new F;C.add(Y);const Q=new F;Q.scale.setScalar(ue),Y.add(Q);const Et=w(12621152,.73),dt=l(new B(.014,.019,3.2,11),Et,Y,1.32,0,0);dt.rotation.z=Math.PI/2;const wt=l(new B(.041,.048,.45,14),w(7952452),Y,2.68,0,0);wt.rotation.z=Math.PI/2;const nt=new ht({vertexColors:!0,roughness:.8,clearcoat:.12}),st=new ht({color:16774367,side:oe,roughness:.88,clearcoat:.04}),vt=new ht({color:16772550,transparent:!0,roughness:.32,clearcoat:.67,depthWrite:!1}),Mt=[-1,1].map(t=>{const e=new F;Q.add(e);const n=l(ge(t),nt,e),o=new ne(.54,48).rotateY(Math.PI/2),s=o.attributes.position;for(let r=1;r<s.count;r++){const p=1+.026*Math.sin(r*1.177)+.014*Math.sin(r*2.407);s.setXYZ(r,.035*Math.sin(r*.68),s.getY(r)*p,s.getZ(r)*p)}o.computeVertexNormals();const f=l(o,st,e,t*.006,0,0);return{sign:t,group:e,skin:n,inner:f}}),Ut=new B(.024,.038,1,9),Nt=Array.from({length:7},()=>l(Ut,vt,Q)),L=new b,rt=new et,yt=new et,J=new et,Yt=new et(0,1,0);let R,P=1,K=1,I=0,at=0,V=0,z=-1,it=0,ct=.15,lt=!1,$=1,E=0;function tt(){nt.clearcoat=.12*(1-a.charLevel),nt.specularIntensity=1-a.charLevel*.77;for(const{skin:t,sign:e}of Mt){const n=t.geometry.attributes.color;for(let o=0;o<n.count;o++){const s=o%(y+1)%y,f=Math.floor(o/(y+1)),r=.92+.1*Math.sin(s*2.4+f*1.39+e*.21),p=a.color[s]*r*(1-f*.035);p<.53?L.copy(me).lerp(Ft,D(p/.53,0,1)):p<.79?L.copy(Ft).lerp(Gt,(p-.53)/.26):L.copy(Gt).lerp(It,D((p-.79)/.31,0,1)),L.lerp(It,a.charLevel*.95),n.setXYZ(o,L.r,L.g,L.b)}n.needsUpdate=!0}}function xt(){const t=z<0?0:A.smootherstep(z,.15,.8),e=t*.51;C.position.set(0,A.lerp(.97,.78,P)+t*.32,A.lerp(j+.03,1.77,P)+t*.08),C.rotation.y=-.67*(1-t),Y.rotation.x=I;const n=t*(.52+a.core*.17);for(const{sign:o,group:s,inner:f}of Mt)s.position.x=o*e,s.rotation.y=o*n,s.rotation.z=o*n*.29,f.visible=t>0;dt.visible=wt.visible=t<.08,st.roughness=A.lerp(.86,.3,a.core),st.clearcoat=a.core*.42,vt.opacity=D((a.core-.28)*1.55,0,.94),Nt.forEach((o,s)=>{if(o.visible=t>.05&&a.core>.32,!o.visible)return;const f=s*2.39996,r=.11+s%4*.067,p=Math.sin(f)*r,U=Math.cos(f)*r;rt.set(-e,p,U),yt.set(e,p*.86+(s%3-1)*.035,U*.79+(s%2-.5)*.07),J.subVectors(yt,rt),o.position.copy(rt).addScaledVector(J,.5),o.quaternion.setFromUnitVectors(Yt,J.clone().normalize());const At=(1+a.core)*(1-t*.55)*(1-s*.085);o.scale.set(At,J.length(),At)})}function bt(){const t=d?.2:V,e=a.flareStrength,n=a.blueFlame,o=e*(1-n);X.scale.set(1.12+o*.36,1+o*(d?.3:1.4),1.12+o*.36),gt.forEach(({mesh:s,mat:f},r)=>{const p=Math.sin(t*(3.3+r*.31)+r*1.56);s.scale.set(.54+r%3*.09+p*.047,.51+r%4*.21+p*.15,.49+r%3*.13),s.rotation.z=Math.sin(t*3.2+r*1.94)*.19,f.uniforms.time.value=t}),Vt.forEach((s,f)=>{s.emissiveIntensity=.17+(Math.sin(t*1.2+f*.6)+1)*.14}),ot.intensity=16+Math.sin(t*5.8)*2.7+Math.cos(t*8.3)*2.1+o*17,W.visible=e>0,W.position.copy(C.position),W.position.y-=.19,Bt.forEach(({mesh:s,mat:f},r)=>{const p=Math.sin(t*9.1+r*2.7);s.scale.set(.62+e*.62,.59+e*(d?.36:1.38)+n*.43+r%3*.15,.65+e*.44),s.rotation.z=p*.26,f.uniforms.time.value=t,f.uniforms.strength.value=Math.min(1,e*(.93+n*.74)),f.uniforms.blue.value=n}),O.position.copy(C.position),O.color.copy(fe).lerp(pe,n),O.intensity=e*11,Wt.forEach(({mesh:s,mat:f},r)=>{const p=(t*(.35+r%4*.055)+r*.168)%1,U=a.flare&&r%2===0;s.visible=!d,s.position.set((U?0:Math.sin(r*2.4)*.66)+p*.53,.63+p*(1.8+o*.63)+(U?.62:0),(U?C.position.z:j)+Math.cos(r*2.4)*.55+p*.22),f.opacity=D((1-p)*.78,0,1)})}return{reset(){a.reset(),R=void 0,P=K=$=1,I=at=E=0,V=it=0,ct=.15,z=-1,lt=!1,tt(),xt(),bt()},input(t,e){if(!(z>=0)){if(t==="down"){R=e,i("touch");return}R&&t!=="cancel"&&(K=D(K+(e.z-R.z)*.246,0,1),at+=(e.x-R.x)*2.28),R=t==="move"&&R?e:void 0}},tick(t){if(V+=t,z<0)P=A.damp(P,K,10,t),I=A.damp(I,at,12,t),a.step(t,I,P),a.flare&&!lt&&i("flare"),lt=a.flare,V>=it&&(tt(),it=V+.083);else if(a.flare)a.step(t,I,1),P=A.damp(P,1,8,t),$=P,tt();else{z+=t;const e=A.smootherstep(z,0,.67);P=A.lerp($,1,e),I=A.lerp(E,E+Math.atan2(Math.sin(.66-E),Math.cos(.66-E)),e)}V>=ct&&(ct=V+.09+Math.random()*.24,i("crackle")),xt(),bt()},finish(){$=P,E=I,z=d&&!a.flare?.94:0,tt()},singleAttemptFinished(){return z>=.94},finishLabel(t){return ut[t].finish},hint(t){return z<0?ut[t].hint:ut[t].split},score(){return a.score()}}}export{we as createMarshmallow};
