import{e as w,P as z,q as b,V as x,an as D,m as N,k as L,_ as O,ao as Z,R as E,a0 as U,g as T,F as y,ap as j,x as Q,d as H,G as q,n as G,f as J,I,O as K,h as $,E as tt,c as B,b as M,v as et,C as st,B as it,W as ot,aq as F}from"./index-GOfp_0UA.js";function A(l){let t=l;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function nt(){const l=A(63907),t=new Uint8Array(256*256);for(let h=0;h<t.length;h++)t[h]=l()*256;const e=new O(t,256,256,Z);return e.wrapS=e.wrapT=E,e.magFilter=e.minFilter=U,e.needsUpdate=!0,e}const S=`
uniform sampler2D mist;
uniform float t;
uniform vec3 luna;
uniform vec4 crest;
uniform vec3 dinghy;
varying vec3 v;
float n(vec2 p){return texture2D(mist,(p+.5)/256.).r;}
float smoke(vec2 p){
  return .50*n(p)+.25*n(p*2.12)+.15*n(p*4.34)+.07*n(p*8.52)+.03*n(p*16.56);
}
float bell(float d){return exp(-d*d);}
`,at=`
void main(){
  vec2 p=v.xy;
  float altitude=max(0.,p.y+.925);
  vec3 c=mix(vec3(.016,.043,.106),vec3(.086,.265,.428),exp(-.79*altitude));
  c+=vec3(.31,.17,.116)*exp(-3.4*altitude);
  float gal=bell((p.x-.67*p.y+1.08)*1.1);
  float band=smoke(p*3.+5.);
  float flicker=n(p*137.);
  c+=vec3(.09,.10,.15)*gal*(.55*band+flicker*band+pow(band,4.)*2.6);
  c+=.045*(smoke(p*4.)-.5);
  vec2 cc=p*vec2(1.48,7.35);
  float puff=smoke(cc-vec2(.016*t,0.));
  float layer=smoothstep(.59,.78,puff)*(1.-smoothstep(.01,2.55,altitude));
  c=mix(c,vec3(.155,.19,.35)+vec3(.84,.44,.23)*smoothstep(.57,.75,puff)*exp(-2.*altitude),layer*.66);
  float glow=length(p-luna.xy)/luna.z;
  c+=vec3(.94,.77,.48)*(.75*exp(-max(0.,glow-1.)*8.)+.32*exp(-1.25*max(0.,glow-1.)));
  c+=vec3(.12,.13,.18)*exp(-glow*.46);
  float coast=.025+(.18+.25*smoothstep(.8,2.7,abs(p.x)))*smoke(vec2(p.x*2.,22.));
  coast*=smoothstep(.17,1.8,abs(p.x));
  c=mix(c,vec3(.105,.17,.27),1.-smoothstep(coast-.012,coast+.004,altitude));
  c=mix(c,vec3(.067,.116,.225),1.-smoothstep(coast*.55-.005,coast*.55+.004,altitude));
  float houseLight=step(.84,n(vec2(p.x*60.,25.)))*smoothstep(.65,2.,abs(p.x));
  c+=vec3(.85,.55,.27)*bell((altitude-.02)*107.)*houseLight;
  c+=.026*(flicker-.5);
  gl_FragColor=vec4(c,1.);
}`,rt=`
varying vec2 st;
varying float slope;
void main(){
  st=uv;
  float x=position.x;
  float z=1.-uv.y;
  float surge=smoothstep(.04,1.95,crest.y);
  float curl=sin((z-.126)*9.85);
  float drift=surge*curl*(.46+.14*sin(4.*t)+.05*crest.w);
  float dist=(x-crest.x-drift)*1.63;
  float body=bell(dist)*bell((z-.18)*3.22);
  float lace=n(vec2(x*6.8+2.*t,z*44.-t*6.));
  float swell=(.086*sin(14.*z+dist*4.9-t*4.)+.085*(lace-.5))*surge;
  float h=body*crest.y*(1.+swell);
  h+=.34*surge*bell((z-.18)*5.6)*bell((dist-1.22)*1.41);
  x+=.067*body*surge*sin(z*28.+t*1.76);
  float motion=.033*sin(x*5.5+z*22.-t*1.92)+.035*sin(x*1.7-z*14.+t*1.39);
  float rise=.09*(luna.z-.425)*5.;
  float y=-.925-z*(1.+4.93*z)+h+motion*smoothstep(0.,.24,z)+rise*bell((z-.2)*3.75);
  slope=h;
  v=vec3(x,y,-2.+5.15*z);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
}`,ht=`
uniform vec3 touchRing;
varying vec2 st;
varying float slope;
void main(){
  float x=v.x;
  float u=1.-st.y;
  float z=u*1.15;
  float span=1./(.42+z);
  vec2 p=vec2(x*span,-8.*span);
  float g=n(vec2(x,v.y)*194.);
  vec2 ripple=vec2(x*19.,v.y*42.)-vec2(.31,3.18)*t;
  float skin=n(ripple);
  float shimmer=n(ripple*vec2(2.5,4.3)+t*.94);
  float turb=n(p*vec2(5.,26.)+t*vec2(-.61,-3.5));
  float tex=n(p*vec2(3.25,11.)+vec2(t*.29,-1.27*t));
  float wind=n(p*vec2(11.,36.)-vec2(1.,6.)*t);
  float wave=turb*.39+tex*.42+wind*.19;
  float high=smoothstep(.63,.81,wave);
  vec3 c=mix(vec3(.071,.224,.355),vec3(.014,.084,.147),smoothstep(0.,.62,u));
  c+=vec3(.16,.31,.33)*(wave-.48);
  c+=vec3(.14,.28,.34)*high;
  float reflectX=x-luna.x+(.5-tex)*(.71+u*.9);
  float refl=bell(reflectX/(.24+.59*u));
  float core=bell(reflectX/(.065+.39*u));
  vec3 light=mix(vec3(1.,.77,.48),vec3(.84,.93,1.),z);
  float stars=smoothstep(.57,.78,skin*.54+shimmer*.46);
  c+=light*(refl*.96+high*.59)*stars;
  c+=light*(skin+shimmer-1.)*.13*refl;
  c+=light*(.22*refl+.23*core+.78*refl*smoothstep(.38,.79,wave)+core*high*.64)*(1.-.6*u);
  float h=smoothstep(.01,.95,slope);
  c=mix(c,vec3(.07,.75,.82),h*(.24+wave*.43));
  c+=vec3(.25,.34,.43)*h*high;
  float peak=smoothstep(.04,.33,slope)*bell((u-.119)*9.);
  vec2 curl=vec2((x-crest.x)*6.4+3.1*sin(v.y*1.83+crest.y),v.y*3.4+t*2.71);
  float froth=n(curl)*.57+n(curl*vec2(1.62,3.84))*.26+skin*.17;
  float strands=smoothstep(.48,.76,froth+.04*g);
  vec3 teal=mix(vec3(.006,.105,.19),vec3(.12,.72,.78),froth);
  vec3 ice=teal*vec3(.63,.69,.77)+vec3(.17,.41,.48)*strands;
  ice+=vec3(.45,.59,.60)*stars*(.42+strands);
  c=mix(c,ice,h*.88);
  float lace=clamp((peak*.68+h*.72*strands)*(.52+skin*.87+shimmer*.36),0.,1.);
  c=mix(c,vec3(.85,.98,1.),lace*smoothstep(.36,.74,froth));
  c+=vec3(.92,.97,1.)*peak*stars*.52;
  float hull=bell((x-dinghy.x)*2.4)*bell((v.y-dinghy.y+.04)*9.);
  c*=1.-hull*.48;
  float aft=abs(x-dinghy.x);
  float wakes=bell((v.y-dinghy.y+.16-.15*aft+.04*turb)*24.);
  c+=vec3(.55,.79,.90)*wakes*bell(aft*1.88)*(.34+.54*wave);
  c+=vec3(1.,.55,.20)*bell((x-dinghy.x+.075+.17*(turb-.5))*7.)*bell((v.y-dinghy.y+.26)*2.3)*wave*.75;
  float foamLine=.626+.028*sin(2.8*x+.8*t)+.011*sin(1.6*t-x*5.)+.018*turb+.011*tex+.046*crest.y;
  float distanceToShore=u-foamLine;
  vec3 sand=mix(vec3(.23,.265,.345),vec3(.078,.117,.18),smoothstep(-.01,.24,distanceToShore));
  sand+=vec3(.42,.33,.26)*refl*(1.-smoothstep(.01,.17,distanceToShore));
  sand+=.106*(g-.5);
  c=mix(c,sand,smoothstep(-.008,.002,distanceToShore));
  float foam=bell((distanceToShore+.016*tex)*102.);
  float surf=bell((distanceToShore+.049)*22.)*smoothstep(.46,.88,wave);
  c=mix(c,vec3(.79,.92,1.),clamp((foam+surf)*(.14+.57*turb+.57*skin+.34*shimmer),0.,1.));
  c+=vec3(.42,.59,.74)*stars*bell(distanceToShore*16.);
  if(touchRing.z<.94){
    float radius=length((v.xy-touchRing.xy)*vec2(1.,1.92));
    float front=radius-.89*touchRing.z+.034*skin;
    float ring=bell((front-.15)*28.)+.54*bell((front+.025)*31.);
    c+=vec3(.54,.91,1.)*ring*(.51+shimmer*.44)*(1.-smoothstep(.02,.94,touchRing.z));
  }
  c+=.025*(g-.5);
  gl_FragColor=vec4(c,1.);
}`;function ct(l){const t=A(17368),e=[],h=[];for(let s=0;s<1250;s++){const o=t()*10-5,n=t()*5.9-.29;e.push(o,n,-6.5),h.push(.59+t()*.41,Math.pow(t(),6),.2+t()*.77)}const a=new T;a.setAttribute("position",new y(e,3)),a.setAttribute("spark",new y(h,3));const i=new b({vertexShader:`attribute vec3 spark; varying vec3 sp;uniform float time;
    void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     sp=vec3(spark.x,spark.y,spark.z*(.81+.19*sin(time*1.53+position.x*47.+position.y)));
     gl_PointSize=1.25+3.9*spark.y; }`,fragmentShader:`varying vec3 sp;void main(){
     vec2 p=gl_PointCoord.xy-.5;
     float a=(1.-smoothstep(.04+.1*sp.y,.5,length(p)))*.84;
     vec3 c=mix(vec3(.65,.83,1.),vec3(1.,.86,.63),smoothstep(.87,1.,sp.x));
     gl_FragColor=vec4(c,a*sp.z); }`,uniforms:{time:{value:0}},transparent:!0,depthWrite:!1,blending:j}),r=new Q(a,i);return r.renderOrder=1,l.add(r),i.uniforms.time}function lt(l,t){const e=new w(new H(1,64,42),new b({uniforms:{mist:{value:t}},vertexShader:`varying vec3 norm;void main(){
    norm=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:S+`
    varying vec3 norm;
    void main(){
      vec3 q=normalize(norm);
      vec2 p=q.xy*1.17/(1.+q.z*.31);
      float grain=n(p*129.);
      float textureMoon=smoke(p*10.);
      float offset=(textureMoon-.5)*.38;
      float mare=1.-smoothstep(.39,.82,length(vec2((p.x+.35)*.97,(p.y-.25)*1.12))+offset);
      mare+=1.-smoothstep(.14,.43,length(p-vec2(.45,.28))+offset);
      mare+=1.-smoothstep(.042,.26,length(p-vec2(.09,-.14))+offset);
      mare+=1.-smoothstep(.03,.15,length(p-vec2(.73,-.16))+offset*.25);
      mare+=1.-smoothstep(.05,.19,length(p-vec2(-.22,-.45))+offset);
      float crater=length(p-vec2(-.15,-.49));
      float rays=pow(abs(sin(atan(p.x+.15,p.y+.49)*9.31)),19.)*exp(-3.95*crater);
      float rugged=clamp(mare+.22,0.,1.)*smoothstep(.15,.68,textureMoon);
      vec3 c=mix(vec3(1.09,.983,.765),vec3(.72,.466,.317),rugged*.85);
      c+=(.23*(grain-.5)+.18*rays+.22*bell((crater-.036)*108.));
      c+=vec3(.3,.31,.23)*pow(1.-q.z,4.);
      gl_FragColor=vec4(c,1.);
    }`}));return e.position.z=-5,l.add(e),e}function mt(l){const t=nt(),e={value:0},h={value:new x},a={value:new D},i={value:new x},r={value:new x},s={mist:{value:t},t:e,luna:h,crest:a,dinghy:i,touchRing:r},o=new w(new z(32,22),new b({uniforms:s,vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}",fragmentShader:S+at}));o.position.z=-8,l.add(o);const n=new w(new z(25,2,280,66),new b({uniforms:s,side:N,vertexShader:S+rt,fragmentShader:S+ht}));n.frustumCulled=!1,l.add(n);const c=ct(l),f=lt(l,t),v=new w(new z(32,24),new L({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,color:16317439}));return v.frustumCulled=!1,v.renderOrder=15,l.add(v),m=>{v.visible=m.finishing&&m.finishAge<.24,v.visible&&(v.material.opacity=.73*(1-m.finishAge/.24)**2),e.value=c.value=m.time,r.value.set(m.waterX,m.waterY,m.ringAge),h.value.set(m.x,m.y,m.r);const d=Math.max(-.09,m.boatY+1.36-m.closeness*.14);a.value.set(m.boatX,d,m.currentX,m.vy),i.value.set(m.boatX,m.boatY,m.heel),f.position.set(m.x,m.y,-5),f.scale.setScalar(m.r)}}function p(l,t,e){return Math.min(e,Math.max(t,l))}const u=Math.hypot,X=.95;class vt{constructor(t){this.sound=t,this.x=-1.45,this.y=2.76,this.time=0,this.held=!1,this.touched=!1,this.finishing=!1,this.finishAge=0,this.currentX=-1.57,this.currentY=0,this.vx=0,this.vy=0,this.boatX=-1.57,this.boatY=-1.36,this.heel=0,this.boatV=0,this.lift=0,this.spray=0,this.splash=0,this.wakePower=0,this.skimming=!1,this.movedMoon=!1,this.waterX=0,this.waterY=0,this.ringAge=3,this.skimX=0,this.skimY=0,this.steer=0,this.dx=0,this.dy=0,this.forceX=0,this.forceY=0,this.previousX=this.x,this.previousY=this.y,this.cool=0,this.crestX=-1.57}get r(){return .425+.215*p((2.47-this.y)/3.32,0,1)}get closeness(){return p((2.54-this.y)/2.64,0,1)}get done(){return this.finishAge>=.38}input(t,e){if(this.finishing)return;if(t==="cancel"){this.held=!1,this.skimming=!1;return}const h=e.fingerX??e.x,a=-(e.fingerZ??e.z);if(t==="down"){const s=Math.min(u(h-this.x,a-this.y),u(e.x-this.x,-e.z-this.y))<this.r+.24,o=Math.abs(h-this.boatX)<.73&&Math.abs(a-this.boatY-.24)<.49;if(this.skimming=!s&&(o||a<-.74),this.held=s||this.skimming,!this.held)return;this.sound("touch"),this.skimming?(this.waterX=h,this.waterY=a,this.ringAge=0):(this.dx=this.x-e.x,this.dy=this.y+e.z)}if(!this.held)return;if(this.skimming){const s=h-this.waterX,o=a-this.waterY;u(s,o)>5e-4&&(this.skimX+=s,this.skimY+=o,this.touched=!0,this.waterX=h,this.waterY=a,this.ringAge>.23&&(this.ringAge=0)),t==="up"&&(this.held=!1,this.skimming=!1);return}const i=u(e.x+this.dx-this.x,-e.z+this.dy-this.y);i>5e-4&&(this.touched=!0,this.movedMoon=!0);const r=Math.exp(-i*2.4);this.dx*=r,this.dy*=r,this.x=p(e.x+this.dx,-1.85,1.85),this.y=p(-e.z+this.dy,-.55,2.79),t==="up"&&(this.held=!1)}tick(t){if(this.finishing){this.finishAge+=t;return}if(t<=0)return;this.time+=t,this.cool-=t,this.ringAge+=t;const e=this.x-this.previousX,h=this.y-this.previousY;this.previousX=this.x,this.previousY=this.y;const a=u(e,h)/Math.max(.01,t),i=this.wakePower,r=u(e*.91,h)*p((a-.7)*.22,0,1);this.wakePower=p(this.wakePower*Math.exp(-t*1.36)+r*.78,0,1.65),r>.002&&(this.crestX=this.x,this.steer=0);const s=u(this.skimX,this.skimY);if(s>0){const d=p(s/Math.max(.01,t)*.21,.19,1);this.crestX=p(this.waterX,-1.84,1.84),this.steer=p(this.steer+s*1.75,0,1),this.wakePower=p(this.wakePower+d*(this.skimY*1.09+Math.abs(this.skimX)*.23),0,1.65),this.vy+=p(this.skimY*1.36,-4.6,3.4),this.vx+=p(this.skimX*.92,-2.4,2.4),this.skimX=this.skimY=0}this.skimming||(this.steer*=Math.exp(-t*1.21)),this.forceX+=e,this.forceY+=h;const o=-1.57+(this.x+1.57)*(.48*this.closeness),n=Math.max(this.steer,p(this.wakePower*2,0,1)),c=o+(this.crestX-o)*n;this.vx+=t*(23*(c-this.currentX)-6.1*this.vx)+this.forceX*.55,this.vy+=t*(29*(this.wakePower*2.1-this.currentY)-5.7*this.vy)-this.forceY*.34,this.forceX=0,this.forceY=0,this.currentX=p(this.currentX+t*this.vx,-1.9,1.9),this.currentY=p(this.currentY+t*this.vy,-.13,2.47);const f=this.currentY,m=-1.36+.17*this.closeness+.032*Math.sin(2.2*this.time)+f+.024*Math.sin(this.time*3.9);this.boatV+=t*(36*(this.currentX-this.boatX)-7.3*this.boatV),this.boatX=p(this.boatX+this.boatV*t,-1.9,1.9),this.lift+=t*(78*(m-this.boatY)-8*this.lift),this.boatY+=this.lift*t,this.heel+=(.055*Math.sin(1.82*this.time)-p(this.boatV*.16,-.57,.57)-this.heel)*(1-Math.exp(-t*8)),this.spray=Math.max(this.spray-t*1.2,p((Math.abs(this.lift)-.58)*.35,0,1)),this.splash=Math.max(0,this.splash-t),(this.lift>1.45||i<.8&&this.wakePower>=.8)&&this.cool<=0&&(this.splash=.95,this.cool=1.2,this.sound("flare")),this.splash===0&&this.cool<=0&&this.framed&&this.held&&!this.skimming&&(this.sound("success"),this.cool=1.5)}finish(){this.touched&&!this.finishing&&(this.held=!1,this.finishing=!0,this.sound("extinguish"))}get framed(){return u(this.x,this.y-X)<.21}get photoBomb(){return u(this.boatX-this.x,this.boatY+.24-this.y)<this.r+.24}get label(){return this.photoBomb?8:this.framed?7:this.boatY>-.4?9:10}get score(){const t=u(this.x*.86,this.y-X),e=u(this.boatX,this.boatY+.24-X),h=p(1-t*.94,0,1),a=p(1-e,0,1),i=u(this.boatX-this.x,this.boatY+.24-this.y),r=p((i-.18)/.67,0,1),s=p(1-Math.abs(i-.89)*1.45,0,1),o=p(1-Math.abs(this.lift)*.28-Math.abs(this.boatV)*.15,0,1),n=h*(.46+.48*r+.06*o),c=a*(.54+.23*o+.23*s);return Math.round(p(12+88*Math.max(n,c),0,100))}}function ft(l){const t=new G(l.map(([n,c,f])=>new x(n,c,f)),!1,"catmullrom",.35),e=new G(l.map(([,,,n,c])=>new x(n,c??n,0)),!1,"catmullrom",.42),h=[],a=[],i=[],r=(l.length-1)*5,s=20;for(let n=0;n<=r;n++){const c=n/r,f=t.getPoint(c),v=t.getTangent(c),m=e.getPoint(c),d=new x(-v.y,v.x,0).normalize(),k=v.clone().cross(d).normalize();for(let g=0;g<s;g++){const Y=2*Math.PI*g/s,C=f.clone().addScaledVector(d,Math.cos(Y)*m.x).addScaledVector(k,Math.sin(Y)*m.y);if(h.push(C.x,C.y,C.z),i.push(c,g/s),n===r)continue;const V=n*s+g,_=n*s+(g+1)%s;a.push(V,_,V+s,_,_+s,V+s)}}const o=new T;return o.setAttribute("position",new y(h,3)),o.setAttribute("uv",new y(i,2)),o.setIndex(a),o.computeVertexNormals(),o}function R(l,t){return new b({uniforms:{moon:{value:l},kind:{value:t}},vertexShader:`
    varying vec3 outNormal;
    varying vec3 pos;
    varying vec2 textile;
    void main(){
      textile=uv;pos=(modelMatrix*vec4(position,1.)).xyz;
      outNormal=normalize(normalMatrix*normal);
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
    }`,fragmentShader:`
   varying vec3 pos;
   varying vec2 textile;
   varying vec3 outNormal;
   uniform vec3 moon;
   uniform float kind;
   float n(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
   void main(){
     vec3 norm=normalize(outNormal);
     vec2 delta=moon.xy-pos.xy;
     float d=length(delta);
     float strength=.13+.87*(.5+.5*dot(normalize(delta+.0001),normalize(norm.xy+.0001)));
     float rim=pow(1.-abs(norm.z),1.94);
     float light=clamp(1.4/(.58+d),.19,1.6)*strength;
     float speck=n(gl_FragCoord.xy)-.5;
     float weave=.5+.5*sin(textile.y*163.36+sin(textile.x*21.)*.5);
     vec3 dusk=vec3(.064,.050,.081)+vec3(.033,.034,.039)*norm.z;
     dusk+=vec3(.046,.037,.029)*(norm.y+.2);
     vec3 rimColor=vec3(1.28,.71,.39);
     float sheen=.14+.92*pow(1.-abs(norm.z),.44);
     if(kind>.5){
       dusk=vec3(.022,.039,.072)+vec3(.035,.068,.119)*(.49+.37*norm.y+.18*norm.z);
       dusk*=.74+.32*weave+.16*sin(203.*textile.x);
       rimColor=vec3(.46,.59,.76);
     }
     vec3 c=dusk+vec3(.068,.052,.043)*light*sheen+rimColor*light*(1.45*rim+.051*sheen);
     c+=speck*(kind>.5?.054:.016);
     gl_FragColor=vec4(c,1.);
   }`})}function pt(l){const t=new x,e=R(t,0),h=R(t,1),a=[];a.push([[[.001,.683,0,.006],[.03,.734,0,.081],[.103,.78,0,.134],[.19,.846,0,.15],[.276,.968,.01,.15],[.302,1,.01,.144],[.398,1.06,.025,.171],[.706,1.187,.045,.186],[.806,1.216,.035,.18],[.917,1.154,.03,.184],[1.28,.849,.005,.211],[1.483,.641,0,.233],[1.47,.245,0,.2],[1.48,.16,0,.001]],e]),a.push([[[0,-.899,.15,.003],[.017,-.866,.15,.074],[.105,-.81,.155,.159],[.25,-.716,.16,.177],[.381,-.647,.154,.179],[.473,-.622,.15,.167],[.554,-.599,.122,.183],[.865,-.54,.075,.226],[1.093,-.473,.065,.267],[1.46,-.254,.032,.325],[1.59,-.171,.01,.004]],e]),a.push([[[1.215,.816,-.015,.013],[1.403,.562,-.015,.228,.222],[1.519,.28,-.002,.323,.285],[1.55,-.015,.023,.405,.315],[1.653,-.297,.045,.537,.344],[1.935,-.581,.078,.496,.369],[2.296,-.861,.101,.46,.342],[2.535,-1.11,.12,.202]],e]);for(let r=0;r<3;r++){const s=r*.166,o=r*-.141;a.push([[[1.051+s,1.062+o,-.265,.006],[.927+s,1.185+o,-.262,.114],[.885+s,1.286+o,-.26,.15],[1.324+s,.907+o,-.239,.192],[1.57+s,.722+o,-.233,.18],[1.697+s,.477+o,-.227,.165],[1.796+s,.114+o,-.178,.135],[1.708+s,-.139+o,-.14,.005]],e])}a.push([[[1.882,-.581,.105,.37],[1.924,-.657,.117,.565,.5],[2.003,-.719,.118,.61,.546],[2.302,-.98,.135,.603,.529],[2.34,-1.03,.137,.578,.503],[2.415,-1.11,.14,.686,.579],[2.52,-1.302,.142,.708,.608],[3.05,-2.02,.16,.735,.621],[4.86,-3.75,.16,.777,.673],[10,-9,.2,.767,.722]],h]);const i=new q;for(const[r,s]of a){const o=ft(r);for(const n of[-1,1]){const c=new w(o,s);c.scale.x=n,i.add(c)}}return l.add(i),i.position.set(0,X,4.35),r=>{i.rotation.z=.012*Math.sin(r.time*.95),i.position.y=X+.012*Math.sin(r.time*1.69),t.set(r.x,r.y,r.r)}}const ut=new x(0,1,0);class W{constructor(){this.v=[],this.n=[],this.c=[]}shape(t,e,h,a,i,r=0){const s=new st(t).convertLinearToSRGB(),o=e.attributes.position,n=e.attributes.normal,c=e.index;for(let f=0;f<(c?c.count:o.count);f++){const v=c?c.getX(f):f;this.v.push(h+o.getX(v),a+o.getY(v),i+o.getZ(v)),this.n.push(n.getX(v),n.getY(v),n.getZ(v)),this.c.push(s.r,s.g,s.b,r)}e.dispose()}box(t,e,h,a,i,r,s,o=0,n=0){this.shape(t,new it(i,r,s).rotateZ(o),e,h,a,n)}rod(t,e,h,a=.008){const i=new x(...e),r=new x(...h),s=r.clone().sub(i),o=new M(a,a,s.length(),6).applyQuaternion(new ot().setFromUnitVectors(ut,s.normalize())),n=i.lerp(r,.5);this.shape(t,o,n.x,n.y,n.z)}finish(t){const e=new T;e.setAttribute("position",new y(this.v,3)),e.setAttribute("normal",new y(this.n,3)),e.setAttribute("tint",new y(this.c,4));const h=new b({uniforms:{moon:{value:t}},vertexShader:`
       attribute vec4 tint;
       varying vec4 ink;
       varying vec3 p;
       varying vec3 nm;
       void main(){
         ink=tint;nm=normalMatrix*normal;
         p=(modelMatrix*vec4(position,1.)).xyz;
         gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
       }`,fragmentShader:`
       varying vec4 ink;
       varying vec3 p;
       varying vec3 nm;
       uniform vec3 moon;
       void main(){
         vec3 normal=normalize(nm);
         vec3 L=normalize(vec3(moon.xy-p.xy,.49));
         float lambert=max(0.,dot(normal,L));
         float reflection=pow(max(0.,dot(normal,normalize(L+vec3(0.,0.,1.)))),16.);
         float w=.25+.65*lambert+.21*max(normal.y,0.);
         vec3 c=ink.rgb*vec3(.61,.76,1.)*w+vec3(.35,.32,.24)*reflection;
         c+=vec3(.036,.071,.094)*max(0.,normal.z);
         gl_FragColor=vec4(mix(c,ink.rgb,ink.w),1.);
       }`});return new w(e,h)}}function P(l,t,e,h,a){const i=new w(new z(a,a),new b({transparent:!0,depthWrite:!1,blending:j,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v; void main(){
     vec2 d=v-.5;float r=length(d);
     float a=pow(max(0.,1.-r*2.),4.);
     a+=exp(-abs(d.x)*15.-abs(d.y)*105.)*.44;
     gl_FragColor=vec4(vec3(1.,.55,.19),a);
   }`}));return i.position.set(t,e,h),i.renderOrder=3,l.add(i),i}function dt(l){const t=new W,e=598841,h=1599355,a=15590337,i=16690500,r=12807999,s=[[-.63,.145],[-.54,-.019],[-.398,-.104],[.277,-.125],[.491,-.054],[.645,.082],[.692,.2],[.499,.147],[.232,.087],[-.3,.094]],o=new $;s.forEach(([c,f],v)=>v?o.lineTo(c,f):o.moveTo(c,f)),o.closePath(),t.shape(h,new tt(o,{bevelEnabled:!0,bevelSegments:3,bevelThickness:.014,bevelSize:.014,depth:.362}),0,0,-.19),t.box(e,-.056,-.081,.18,.773,.032,.016,-.021),t.box(r,-.044,-.034,.185,.83,.028,.018),t.box(a,-.021,.06,.193,.988,.025,.02),t.box(a,.522,.105,.193,.215,.025,.02,.38),t.box(e,-.05,.109,.181,.91,.023,.048),t.box(a,.056,.227,-.02,.461,.275,.31),t.box(r,.079,.38,-.025,.499,.038,.39),t.box(e,.069,.308,.141,.421,.11,.027);for(let c=0;c<4;c++)t.box(16767620,-.082+.1*c,.306,.16,.081,.079,.019,0,.97);t.box(e,.258,.181,.15,.067,.127,.037),t.box(r,-.312,.148,-.004,.202,.093,.206),t.box(e,-.123,.442,.035,.071,.147,.09),t.box(14041654,-.123,.483,.035,.074,.047,.095),t.box(i,.07,.427,.076,.09,.066,.099,0,1),t.rod(e,[-.33,.091,0],[-.34,.852,0],.017),t.rod(e,[.389,.14,.06],[.44,.674,.06],.013),t.rod(a,[.176,.389,-.031],[.197,.639,-.031],.009),t.rod(e,[-.497,.716,0],[-.22,.716,0],.01),t.rod(a,[-.341,.806,0],[.435,.654,0],.0052),t.rod(a,[-.616,.167,0],[-.341,.802,0],.005),t.rod(a,[.432,.657,0],[.629,.182,0],.005);for(let c=0;c<6;c++){const f=c/5;t.box(16767630,-.29+.65*f,.779-.122*f-.04*Math.sin(Math.PI*f),0,.028,.028,.028,0,1)}for(const c of[-.443,-.353,.416,.501])t.rod(a,[c,.094,.132],[c,.21,.132],.01);t.box(a,-.429,.213,.12,.268,.013,.022),t.box(a,.466,.225,.12,.304,.013,.022,.14);for(const c of[-.42,-.21,.33])t.shape(e,new B(.045,.017,6,12),c,.05,.219);t.shape(15092268,new B(.052,.016,6,16),-.033,.153,.197),t.box(16236098,-.431,.798,.04,.15,.067,.024,.148,.62);const n=t.finish(l);return P(n,.063,.293,.26,.953),P(n,.081,.43,.284,.426),P(n,-.345,.826,.099,.191),n}function xt(l){const t=new W,e=A(411);for(let r=0;r<74;r++){const s=-.598+e()*2.43,o=Math.min(.335,(s+.65)*.62)*e(),n=new I(.171+e()*.146,0);n.rotateZ(e()*Math.PI).rotateX(e()*2).scale(1,.412+e()*.466,.8),t.shape(e()>.68?4347246:2439508,n,s,-.151+o,.049*e())}t.box(2635850,0,.329,.06,.402,.162,.45),t.shape(16773586,new M(.092,.167,.701,12),0,.693,.001),t.shape(14180163,new M(.119,.129,.092,12),0,.762,.001);for(let r=0;r<3;r++)t.box(1053730,.004,.525+r*.158,.138,.038,.057,.024);t.shape(2437966,new M(.152,.128,.072,12),0,1.043,.001),t.shape(16768142,new M(.076,.079,.132,12),0,1.142,.001,1),t.shape(14242085,new et(.133,.142,12),0,1.273,.001),t.rod(1646124,[0,1.26,0],[0,1.433,0],.009);const h=t.finish(l);h.position.set(1.361,-.943,-3.8),h.scale.setScalar(.833);const a=new w(new z(2.716,.366),new b({transparent:!0,blending:j,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;void main(){
     float w=.038+.46*(1.-v.x);
     float a=exp(-pow(abs(v.y-.5)/w,2.))*v.x*v.x;
     gl_FragColor=vec4(vec3(1.,.829,.627),a*.36);
   }`})),i=new q;return i.position.set(0,1.14,.15),a.position.x=-1.355,i.add(a),h.add(i),P(h,0,1.138,.21,1.306),{pier:h,sweep:i}}function gt(l){const t=new x,e=dt(t),{pier:h,sweep:a}=xt(t);l.add(h,e);const i=A(508),r=Array.from({length:270},()=>({delay:i(),dir:Math.sign(i()-.5),spread:.23+i()*.72,high:.08+i()**1.36*.84,r:.008+i()**3*.024})),s=new J(new I(1,0),new L({color:13760767,toneMapped:!1}),r.length);s.frustumCulled=!1;const o=new K;return l.add(s),n=>{t.set(n.x,n.y,n.r),e.position.set(n.boatX,n.boatY,-.43),e.rotation.set(.053*Math.sin(n.time),.066*Math.sin(1.53*n.time),n.heel),a.rotation.z=.022+.105*Math.cos(.82*n.time),a.scale.x=.31+.62*(.5+.5*Math.sin(.836*n.time));const c=p(n.spray*.5+n.splash*.82+Math.max(0,n.boatY+.95)*.23,0,1);if(s.visible=c>.015,!!s.visible){for(let f=0;f<r.length;f++){const v=r[f],m=(n.time*(1.28+.72*v.spread)+v.delay)%1,d=f%3===0,k=v.dir*((d?.24:.13)+m*v.spread*(d?1.35:.83)),g=4*m*(1-m)*v.high*c*(d?.98:.57),Y=n.boatY-.12+g-.43*m*m-.05*Math.abs(k)+k*Math.sin(n.heel);o.position.set(n.boatX+k,Y,d?-.72:.11+.32*v.delay),o.scale.setScalar(.001+v.r*c*(1-m*m)),o.scale.y*=1+.85*Math.abs(m-.52),o.rotation.z=-v.dir*(.5+m),o.updateMatrix(),s.setMatrixAt(f,o.matrix)}s.instanceMatrix.needsUpdate=!0}}}function bt(l,t){const e=mt(l),h=pt(l),a=gt(l);let i;const r=()=>{e(i),h(i),a(i)};return{reset(){i=new vt(t),r()},projectSurface(s,o){o.set(s.origin.x,0,-s.origin.y)},input(s,o){i.input(s,o)},tick(s){i.tick(s),r()},canAdvance:()=>i.touched&&!i.held&&!i.finishing,finishLabel:s=>F[s][6],finish(){i.finish()},singleAttemptFinished:()=>i.done,score:()=>i.score,detail:s=>F[s][i.label],hint:s=>F[s][i.skimming||i.movedMoon&&!i.held?11:i.splash>.05?5:4]}}export{bt as createMoon};
