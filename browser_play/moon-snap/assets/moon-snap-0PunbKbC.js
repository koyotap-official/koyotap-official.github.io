import{e as b,P as X,q as y,V as g,ao as Q,m as U,k as R,_ as W,ap as Z,R as N,a0 as O,g as C,F as w,aq as j,x as K,d as J,G as I,n as L,f as $,I as G,O as tt,h as et,E as st,c as _,b as z,v as it,C as ot,B as rt,W as at,ar as k}from"./index-ZG7iYElJ.js";function A(n){let t=n;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function nt(){const n=A(63907),t=new Uint8Array(256*256);for(let l=0;l<t.length;l++)t[l]=n()*256;const e=new W(t,256,256,Z);return e.wrapS=e.wrapT=N,e.magFilter=e.minFilter=O,e.needsUpdate=!0,e}const S=`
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
`,ht=`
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
}`,lt=`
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
}`,ct=`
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
}`;function ut(n){const t=A(17368),e=[],l=[];for(let i=0;i<1250;i++){const o=t()*10-5,h=t()*5.9-.29;e.push(o,h,-6.5),l.push(.59+t()*.41,Math.pow(t(),6),.2+t()*.77)}const r=new C;r.setAttribute("position",new w(e,3)),r.setAttribute("spark",new w(l,3));const a=new y({vertexShader:`attribute vec3 spark; varying vec3 sp;uniform float time;
    void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     sp=vec3(spark.x,spark.y,spark.z*(.81+.19*sin(time*1.53+position.x*47.+position.y)));
     gl_PointSize=1.25+3.9*spark.y; }`,fragmentShader:`varying vec3 sp;void main(){
     vec2 p=gl_PointCoord.xy-.5;
     float a=(1.-smoothstep(.04+.1*sp.y,.5,length(p)))*.84;
     vec3 c=mix(vec3(.65,.83,1.),vec3(1.,.86,.63),smoothstep(.87,1.,sp.x));
     gl_FragColor=vec4(c,a*sp.z); }`,uniforms:{time:{value:0}},transparent:!0,depthWrite:!1,blending:j}),s=new K(r,a);return s.renderOrder=1,n.add(s),a.uniforms.time}function ft(n,t){const e=new b(new J(1,64,42),new y({uniforms:{mist:{value:t}},vertexShader:`varying vec3 norm;void main(){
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
    }`}));return e.position.z=-5,n.add(e),e}function mt(n){const t=nt(),e={value:0},l={value:new g},r={value:new Q},a={value:new g},s={value:new g},i={mist:{value:t},t:e,luna:l,crest:r,dinghy:a,touchRing:s},o=new b(new X(32,22),new y({uniforms:i,vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}",fragmentShader:S+ht}));o.position.z=-8,n.add(o);const h=new b(new X(25,2,280,66),new y({uniforms:i,side:U,vertexShader:S+lt,fragmentShader:S+ct}));h.frustumCulled=!1,n.add(h);const c=ut(n),d=ft(n,t),m=new b(new X(32,24),new R({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,color:16317439}));return m.frustumCulled=!1,m.renderOrder=15,n.add(m),u=>{m.visible=u.finishing&&u.finishAge<.24,m.visible&&(m.material.opacity=.73*(1-u.finishAge/.24)**2),e.value=c.value=u.time,s.value.set(u.waterX,u.waterY,u.ringAge),l.value.set(u.x,u.y,u.r);const p=Math.max(-.09,u.boatY+1.36-u.closeness*.14);r.value.set(u.boatX,p,u.currentX,u.vy),a.value.set(u.boatX,u.boatY,u.heel),d.position.set(u.x,u.y,u.pulling?6:-5),d.scale.setScalar(u.r)}}function f(n,t,e){return Math.min(e,Math.max(t,n))}const v=Math.hypot,q=.95;class dt{constructor(t){this.x=-1.45,this.y=2.76,this.time=0,this.held=!1,this.touched=!1,this.finishing=!1,this.finishAge=0,this.currentX=-1.57,this.currentY=0,this.vx=0,this.vy=0,this.boatX=-1.57,this.boatY=-1.36,this.heel=0,this.boatV=0,this.lift=0,this.spray=0,this.splash=0,this.wakePower=0,this.skimming=!1,this.movedMoon=!1,this.waterX=0,this.waterY=0,this.ringAge=3,this.skimX=0,this.skimY=0,this.steer=0,this.dx=0,this.dy=0,this.forceX=0,this.forceY=0,this.previousX=this.x,this.previousY=this.y,this.cool=0,this.crestX=-1.57,this.clock=0,this.launched=!1,this.dragged=!1,this.vxHand=0,this.sampleX=0,this.fromX=0,this.fromY=0,this.side=0,this.elapsed=0,this.duration=0,this.focused=!1,this.grabX=0,this.grabY=0,this.grabDX=0,this.grabDY=0,this.pauseFlight=!1,this.sound=t}get heartX(){return .51*Math.sin(1.72*this.clock)+.12*Math.sin(this.clock*3.4)+.07*this.heel}get heartY(){return q+.125*Math.sin(this.clock*2.61)+.05*this.currentY}get tilt(){return .074*Math.sin(this.clock*1.8)+this.heel*.13}get pulling(){return this.held&&!this.skimming}get flying(){return this.launched&&this.elapsed<this.duration&&!this.pulling}get ready(){return this.launched&&!this.held&&!this.finishing}get fresh(){return!this.launched||this.elapsed>=this.duration}get size(){return f((1.56-(this.flying?this.fromY:this.y))/2,0,1)}get liftProgress(){return this.flying?this.elapsed/this.duration:0}get focus(){return this.ready&&this.framed&&!this.photoBomb}release(){if(this.held=!1,!this.dragged){this.launched=this.pauseFlight;return}this.launched=!0,this.elapsed=0,this.fromX=this.x,this.fromY=this.y,this.side=f(this.vxHand*.19,-.92,.92),this.duration=1.06+.99*f((2.76-this.y)/3.3,0,1),this.sound("crackle")}rise(t){this.elapsed=Math.min(this.duration,this.elapsed+t);const e=this.elapsed/this.duration,l=f((e-.48)/.52,0,1),r=l*l*(3-2*l);this.x=f(this.fromX+this.side*Math.sin(e*Math.PI)*(1-r)+(-1.45-this.fromX)*r,-1.85,1.85),this.y=this.fromY+(2.76-this.fromY)*(.46*e+.54*e*e*(3-2*e))+.14*Math.sin(e*Math.PI)}get r(){return .425+.155*this.size*(1-f((this.liftProgress-.49)*2,0,1))}get closeness(){return f((2.54-this.y)/2.64,0,1)}get done(){return this.finishAge>=.38}input(t,e){if(this.finishing)return;if(t==="cancel"){this.pulling&&(this.x=this.previousX=this.grabX,this.y=this.previousY=this.grabY,this.launched=this.pauseFlight),this.held=!1,this.skimming=!1;return}const l=e.fingerX??e.x,r=-(e.fingerZ??e.z);if(t==="down"){const i=Math.min(v(l-this.x,r-this.y),v(e.x-this.x,-e.z-this.y))<this.r+.24,o=Math.abs(l-this.boatX)<.73&&Math.abs(r-this.boatY-.24)<.49;if(this.skimming=!i&&(o||r<-.74),this.held=i||this.skimming,!this.held)return;this.sound("touch"),this.skimming?(this.waterX=l,this.waterY=r,this.ringAge=0):(this.dx=this.x-e.x,this.dy=this.y+e.z,this.grabX=this.sampleX=this.x,this.grabY=this.y,this.grabDX=l,this.grabDY=r,this.vxHand=0,this.dragged=!1,this.pauseFlight=this.launched)}if(!this.held)return;if(this.skimming){const i=l-this.waterX,o=r-this.waterY;v(i,o)>5e-4&&(this.skimX+=i,this.skimY+=o,this.touched=!0,this.waterX=l,this.waterY=r,this.ringAge>.23&&(this.ringAge=0)),t==="up"&&(this.held=!1,this.skimming=!1);return}if(!this.dragged&&v(l-this.grabDX,r-this.grabDY)<.055){t==="up"&&this.release();return}this.dragged=!0;const a=v(e.x+this.dx-this.x,-e.z+this.dy-this.y);a>5e-4&&(this.touched=!0,this.movedMoon=!0);const s=Math.exp(-a*2.4);this.dx*=s,this.dy*=s,this.x=f(e.x+this.dx,-1.85,1.85),this.y=f(-e.z+this.dy,-.72,2.76),t==="up"&&this.release()}tick(t){if(this.finishing){this.finishAge+=t;return}if(t<=0)return;if(this.time+=t,this.cool-=t,this.ringAge+=t,this.movedMoon&&(this.clock+=t),this.pulling){const p=f((this.x-this.sampleX)/t,-8,8);this.vxHand+=(p-this.vxHand)*(1-Math.exp(-t*11)),this.sampleX=this.x}const e=this.x-this.previousX,l=this.y-this.previousY;this.flying&&this.rise(t),this.previousX=this.x,this.previousY=this.y;const r=v(e,l)/Math.max(.01,t),a=this.wakePower,s=v(e*.91,l)*f((r-.7)*.22,0,1);this.wakePower=f(this.wakePower*Math.exp(-t*1.36)+s*.78,0,1.65),s>.002&&(this.crestX=this.x,this.steer=0);const i=v(this.skimX,this.skimY);if(i>0){const p=f(i/Math.max(.01,t)*.21,.19,1);this.crestX=f(this.waterX,-1.84,1.84),this.steer=f(this.steer+i*1.75,0,1),this.wakePower=f(this.wakePower+p*(this.skimY*1.09+Math.abs(this.skimX)*.23),0,1.65),this.vy+=f(this.skimY*1.36,-4.6,3.4),this.vx+=f(this.skimX*.92,-2.4,2.4),this.skimX=this.skimY=0}this.skimming||(this.steer*=Math.exp(-t*1.21)),this.forceX+=e,this.forceY+=l;const o=-1.57+(this.x+1.57)*(.48*this.closeness),h=Math.max(this.steer,f(this.wakePower*2,0,1)),c=o+(this.crestX-o)*h;this.vx+=t*(23*(c-this.currentX)-6.1*this.vx)+this.forceX*.55,this.vy+=t*(29*(this.wakePower*2.1-this.currentY)-5.7*this.vy)-this.forceY*.34,this.forceX=0,this.forceY=0,this.currentX=f(this.currentX+t*this.vx,-1.9,1.9),this.currentY=f(this.currentY+t*this.vy,-.13,2.47);const d=this.currentY,u=-1.36+.17*this.closeness+.032*Math.sin(2.2*this.time)+d+.024*Math.sin(this.time*3.9);this.boatV+=t*(36*(this.currentX-this.boatX)-7.3*this.boatV),this.boatX=f(this.boatX+this.boatV*t,-1.9,1.9),this.lift+=t*(78*(u-this.boatY)-8*this.lift),this.boatY+=this.lift*t,this.heel+=(.055*Math.sin(1.82*this.time)-f(this.boatV*.16,-.57,.57)-this.heel)*(1-Math.exp(-t*8)),this.spray=Math.max(this.spray-t*1.2,f((Math.abs(this.lift)-.58)*.35,0,1)),this.splash=Math.max(0,this.splash-t),(this.lift>1.45||a<.8&&this.wakePower>=.8)&&this.cool<=0&&(this.splash=.95,this.cool=1.2,this.sound("flare")),this.focus&&!this.focused&&this.sound("success"),this.focused=this.focus}finish(){this.ready&&(this.finishing=!0,this.sound("extinguish"))}get offsetX(){return this.x-this.heartX}get offsetY(){return this.y-this.heartY}get distance(){return v(this.offsetX*.88,this.offsetY)}get framed(){return this.distance<.24}get separation(){return v(this.boatX-this.x,this.boatY+.24-this.y)}get photoBomb(){return this.separation<this.r+.27}get shipDistance(){return v(this.boatX-this.heartX,this.boatY+.24-this.heartY)}get boatQuality(){const t=f(1-Math.max(0,this.shipDistance-.09)/1.02,0,1),e=f((this.separation-this.r-.19)/.33,0,1);return t*e*f((this.distance-.45)/.56,0,1)}get subjectIsBoat(){return this.boatQuality>0&&this.boatQuality>this.portraitQuality}get label(){return this.subjectIsBoat?9:this.photoBomb?8:this.framed?7:10}get portraitQuality(){const t=f(1-Math.max(0,this.distance-.075)/1.13,0,1),e=f((this.r-.425)/.145,0,1),l=f((this.separation-this.r+.11)/.46,0,1);return t*(.52+.48*e)*(.48+.52*l)}get score(){return Math.round(100*Math.max(this.portraitQuality,this.boatQuality))}}function pt(n){const t=new L(n.map(([h,c,d])=>new g(h,c,d)),!1,"catmullrom",.35),e=new L(n.map(([,,,h,c])=>new g(h,c??h,0)),!1,"catmullrom",.42),l=[],r=[],a=[],s=(n.length-1)*5,i=20;for(let h=0;h<=s;h++){const c=h/s,d=t.getPoint(c),m=t.getTangent(c),u=e.getPoint(c),p=new g(-m.y,m.x,0).normalize(),M=m.clone().cross(p).normalize();for(let x=0;x<i;x++){const Y=2*Math.PI*x/i,F=d.clone().addScaledVector(p,Math.cos(Y)*u.x).addScaledVector(M,Math.sin(Y)*u.y);if(l.push(F.x,F.y,F.z),a.push(c,x/i),h===s)continue;const T=h*i+x,B=h*i+(x+1)%i;r.push(T,B,T+i,B,B+i,T+i)}}const o=new C;return o.setAttribute("position",new w(l,3)),o.setAttribute("uv",new w(a,2)),o.setIndex(r),o.computeVertexNormals(),o}function V(n,t){return new y({uniforms:{moon:{value:n},kind:{value:t}},vertexShader:`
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
   }`})}function vt(n){const t=new g,e=V(t,0),l=V(t,1),r=[];r.push([[[.001,.683,0,.006],[.03,.734,0,.081],[.103,.78,0,.134],[.19,.846,0,.15],[.276,.968,.01,.15],[.302,1,.01,.144],[.398,1.06,.025,.171],[.706,1.187,.045,.186],[.806,1.216,.035,.18],[.917,1.154,.03,.184],[1.28,.849,.005,.211],[1.483,.641,0,.233],[1.47,.245,0,.2],[1.48,.16,0,.001]],e]),r.push([[[0,-.899,.15,.003],[.017,-.866,.15,.074],[.105,-.81,.155,.159],[.25,-.716,.16,.177],[.381,-.647,.154,.179],[.473,-.622,.15,.167],[.554,-.599,.122,.183],[.865,-.54,.075,.226],[1.093,-.473,.065,.267],[1.46,-.254,.032,.325],[1.59,-.171,.01,.004]],e]),r.push([[[1.215,.816,-.015,.013],[1.403,.562,-.015,.228,.222],[1.519,.28,-.002,.323,.285],[1.55,-.015,.023,.405,.315],[1.653,-.297,.045,.537,.344],[1.935,-.581,.078,.496,.369],[2.296,-.861,.101,.46,.342],[2.535,-1.11,.12,.202]],e]);for(let s=0;s<3;s++){const i=s*.166,o=s*-.141;r.push([[[1.051+i,1.062+o,-.265,.006],[.927+i,1.185+o,-.262,.114],[.885+i,1.286+o,-.26,.15],[1.324+i,.907+o,-.239,.192],[1.57+i,.722+o,-.233,.18],[1.697+i,.477+o,-.227,.165],[1.796+i,.114+o,-.178,.135],[1.708+i,-.139+o,-.14,.005]],e])}r.push([[[1.882,-.581,.105,.37],[1.924,-.657,.117,.565,.5],[2.003,-.719,.118,.61,.546],[2.302,-.98,.135,.603,.529],[2.34,-1.03,.137,.578,.503],[2.415,-1.11,.14,.686,.579],[2.52,-1.302,.142,.708,.608],[3.05,-2.02,.16,.735,.621],[4.86,-3.75,.16,.777,.673],[10,-9,.2,.767,.722]],l]);const a=new I;for(const[s,i]of r){const o=pt(s);for(const h of[-1,1]){const c=new b(o,i);c.scale.x=h,a.add(c)}}return n.add(a),a.position.set(0,q,4.35),s=>{a.rotation.z=s.tilt,a.position.set(s.heartX,s.heartY,4.35),t.set(s.x,s.y,s.r)}}const gt=new g(0,1,0);class H{constructor(){this.v=[],this.n=[],this.c=[]}shape(t,e,l,r,a,s=0){const i=new ot(t).convertLinearToSRGB(),o=e.attributes.position,h=e.attributes.normal,c=e.index;for(let d=0;d<(c?c.count:o.count);d++){const m=c?c.getX(d):d;this.v.push(l+o.getX(m),r+o.getY(m),a+o.getZ(m)),this.n.push(h.getX(m),h.getY(m),h.getZ(m)),this.c.push(i.r,i.g,i.b,s)}e.dispose()}box(t,e,l,r,a,s,i,o=0,h=0){this.shape(t,new rt(a,s,i).rotateZ(o),e,l,r,h)}rod(t,e,l,r=.008){const a=new g(...e),s=new g(...l),i=s.clone().sub(a),o=new z(r,r,i.length(),6).applyQuaternion(new at().setFromUnitVectors(gt,i.normalize())),h=a.lerp(s,.5);this.shape(t,o,h.x,h.y,h.z)}finish(t){const e=new C;e.setAttribute("position",new w(this.v,3)),e.setAttribute("normal",new w(this.n,3)),e.setAttribute("tint",new w(this.c,4));const l=new y({uniforms:{moon:{value:t}},vertexShader:`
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
       }`});return new b(e,l)}}function P(n,t,e,l,r){const a=new b(new X(r,r),new y({transparent:!0,depthWrite:!1,blending:j,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v; void main(){
     vec2 d=v-.5;float r=length(d);
     float a=pow(max(0.,1.-r*2.),4.);
     a+=exp(-abs(d.x)*15.-abs(d.y)*105.)*.44;
     gl_FragColor=vec4(vec3(1.,.55,.19),a);
   }`}));return a.position.set(t,e,l),a.renderOrder=3,n.add(a),a}function xt(n){const t=new H,e=598841,l=1599355,r=15590337,a=16690500,s=12807999,i=[[-.63,.145],[-.54,-.019],[-.398,-.104],[.277,-.125],[.491,-.054],[.645,.082],[.692,.2],[.499,.147],[.232,.087],[-.3,.094]],o=new et;i.forEach(([c,d],m)=>m?o.lineTo(c,d):o.moveTo(c,d)),o.closePath(),t.shape(l,new st(o,{bevelEnabled:!0,bevelSegments:3,bevelThickness:.014,bevelSize:.014,depth:.362}),0,0,-.19),t.box(e,-.056,-.081,.18,.773,.032,.016,-.021),t.box(s,-.044,-.034,.185,.83,.028,.018),t.box(r,-.021,.06,.193,.988,.025,.02),t.box(r,.522,.105,.193,.215,.025,.02,.38),t.box(e,-.05,.109,.181,.91,.023,.048),t.box(r,.056,.227,-.02,.461,.275,.31),t.box(s,.079,.38,-.025,.499,.038,.39),t.box(e,.069,.308,.141,.421,.11,.027);for(let c=0;c<4;c++)t.box(16767620,-.082+.1*c,.306,.16,.081,.079,.019,0,.97);t.box(e,.258,.181,.15,.067,.127,.037),t.box(s,-.312,.148,-.004,.202,.093,.206),t.box(e,-.123,.442,.035,.071,.147,.09),t.box(14041654,-.123,.483,.035,.074,.047,.095),t.box(a,.07,.427,.076,.09,.066,.099,0,1),t.rod(e,[-.33,.091,0],[-.34,.852,0],.017),t.rod(e,[.389,.14,.06],[.44,.674,.06],.013),t.rod(r,[.176,.389,-.031],[.197,.639,-.031],.009),t.rod(e,[-.497,.716,0],[-.22,.716,0],.01),t.rod(r,[-.341,.806,0],[.435,.654,0],.0052),t.rod(r,[-.616,.167,0],[-.341,.802,0],.005),t.rod(r,[.432,.657,0],[.629,.182,0],.005);for(let c=0;c<6;c++){const d=c/5;t.box(16767630,-.29+.65*d,.779-.122*d-.04*Math.sin(Math.PI*d),0,.028,.028,.028,0,1)}for(const c of[-.443,-.353,.416,.501])t.rod(r,[c,.094,.132],[c,.21,.132],.01);t.box(r,-.429,.213,.12,.268,.013,.022),t.box(r,.466,.225,.12,.304,.013,.022,.14);for(const c of[-.42,-.21,.33])t.shape(e,new _(.045,.017,6,12),c,.05,.219);t.shape(15092268,new _(.052,.016,6,16),-.033,.153,.197),t.box(16236098,-.431,.798,.04,.15,.067,.024,.148,.62);const h=t.finish(n);return P(h,.063,.293,.26,.953),P(h,.081,.43,.284,.426),P(h,-.345,.826,.099,.191),h}function bt(n){const t=new H,e=A(411);for(let s=0;s<74;s++){const i=-.598+e()*2.43,o=Math.min(.335,(i+.65)*.62)*e(),h=new G(.171+e()*.146,0);h.rotateZ(e()*Math.PI).rotateX(e()*2).scale(1,.412+e()*.466,.8),t.shape(e()>.68?4347246:2439508,h,i,-.151+o,.049*e())}t.box(2635850,0,.329,.06,.402,.162,.45),t.shape(16773586,new z(.092,.167,.701,12),0,.693,.001),t.shape(14180163,new z(.119,.129,.092,12),0,.762,.001);for(let s=0;s<3;s++)t.box(1053730,.004,.525+s*.158,.138,.038,.057,.024);t.shape(2437966,new z(.152,.128,.072,12),0,1.043,.001),t.shape(16768142,new z(.076,.079,.132,12),0,1.142,.001,1),t.shape(14242085,new it(.133,.142,12),0,1.273,.001),t.rod(1646124,[0,1.26,0],[0,1.433,0],.009);const l=t.finish(n);l.position.set(1.361,-.943,-3.8),l.scale.setScalar(.833);const r=new b(new X(2.716,.366),new y({transparent:!0,blending:j,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;void main(){
     float w=.038+.46*(1.-v.x);
     float a=exp(-pow(abs(v.y-.5)/w,2.))*v.x*v.x;
     gl_FragColor=vec4(vec3(1.,.829,.627),a*.36);
   }`})),a=new I;return a.position.set(0,1.14,.15),r.position.x=-1.355,a.add(r),l.add(a),P(l,0,1.138,.21,1.306),{pier:l,sweep:a}}function yt(n){const t=new g,e=xt(t),{pier:l,sweep:r}=bt(t);n.add(l,e);const a=A(508),s=Array.from({length:270},()=>({delay:a(),dir:Math.sign(a()-.5),spread:.23+a()*.72,high:.08+a()**1.36*.84,r:.008+a()**3*.024})),i=new $(new G(1,0),new R({color:13760767,toneMapped:!1}),s.length);i.frustumCulled=!1;const o=new tt;return n.add(i),h=>{t.set(h.x,h.y,h.r),e.position.set(h.boatX,h.boatY,-.43),e.rotation.set(.053*Math.sin(h.time),.066*Math.sin(1.53*h.time),h.heel),r.rotation.z=.022+.105*Math.cos(.82*h.time),r.scale.x=.31+.62*(.5+.5*Math.sin(.836*h.time));const c=f(h.spray*.5+h.splash*.82+Math.max(0,h.boatY+.95)*.23,0,1);if(i.visible=c>.015,!!i.visible){for(let d=0;d<s.length;d++){const m=s[d],u=(h.time*(1.28+.72*m.spread)+m.delay)%1,p=d%3===0,M=m.dir*((p?.24:.13)+u*m.spread*(p?1.35:.83)),x=4*u*(1-u)*m.high*c*(p?.98:.57),Y=h.boatY-.12+x-.43*u*u-.05*Math.abs(M)+M*Math.sin(h.heel);o.position.set(h.boatX+M,Y,p?-.72:.11+.32*m.delay),o.scale.setScalar(.001+m.r*c*(1-u*u)),o.scale.y*=1+.85*Math.abs(u-.52),o.rotation.z=-m.dir*(.5+u),o.updateMatrix(),i.setMatrixAt(d,o.matrix)}i.instanceMatrix.needsUpdate=!0}}}function wt(){if(typeof document>"u")return;const n=document.querySelector('#game[data-game="moon-snap"]'),t=n?.querySelector(".board"),e=n?.querySelector("#advance");if(!t||!e)return;e.addEventListener("pointerdown",a=>{a.isPrimary&&a.button===0&&!e.disabled&&(a.preventDefault(),e.click())});const l=document.createElement("div");l.className="moon-path",l.setAttribute("aria-hidden","true");const r=Array.from({length:24},(a,s)=>{const i=document.createElement("i");return i.style.animationDelay=s*.048+"s",l.append(i),i});return t.append(l),new ResizeObserver(([a])=>{if(!a)return;const s=Math.min(a.contentRect.width/4.7,a.contentRect.height/6.8);for(let i=0;i<r.length;i++){const o=.13+.87*i/(r.length-1),h=-1.45*(1-o)**3,c=2.76-3.92*o**1.72;r[i].style.left="calc(50% + "+s*h+"px)",r[i].style.top="calc(50% - "+s*c+"px)"}}).observe(t),a=>{const s=a.fresh&&!a.held&&!a.finishing;l.hidden===s&&(l.hidden=!s);const i=a.focus||a.ready&&a.subjectIsBoat&&a.shipDistance<.25;i!==e.hasAttribute("data-lock")&&e.toggleAttribute("data-lock",i)}}const D={ja:[`月を海までドラッグして離す
ハートに入る瞬間を撮ろう`,"指を離すと、月が浮かぶよ","ハートに重なったら撮影！",`月をもう一度引く？
海を上に払えば漁船も狙えるよ`,"まだ月はハートの下","月、通り過ぎちゃった","惜しい、横にずれた！","もっと海まで引くと大きくなる","ハートに漁船、入った。","伝説の漁船カメラマン","波が来る！ 海を下になぞって抑える？"],en:[`Pull the moon to the sea.
Let go. Snap it in the heart.`,"Let go to launch the moon.","Snap as it crosses the heart!","Pull again or swipe up on the sea to frame the boat.","Too soon! Still below the heart.","The moon got away.","Just off to the side.","Pull lower for a bigger moon.","A boat in my heart!","Legendary Boat Spotter","Big wave! Swipe down on the sea to calm it."],ko:[`달을 바다까지 끌었다 놓고
하트에 들어올 때 찰칵!`,"손을 놓으면 달이 떠올라요","하트에 들어올 때 찰칵!","다시 당기거나 바다를 위로 쓸어 어선을 노려 봐요.","아직 하트 아래에 있어요","달이 지나갔어요","아깝다, 옆으로 빗나갔어요","더 아래로 당기면 달이 커져요","하트에 어선이 쏙!","전설의 어선 사진가","파도가 와요! 바다를 아래로 쓸어 보세요"],fr:["Tire la lune vers la mer, lâche-la et vise le cœur.","Lâche pour la faire monter.","Prends-la dans le cœur !","Tire encore avant la photo.","Trop tôt, sous le cœur !","La lune est passée !","Un peu de côté.","Plus bas, elle grossit.","Un bateau dans le cœur !","Photographe de bateaux","Glisse vers le bas sur la mer."],it:["Tira la luna al mare, lasciala e scatta nel cuore.","Lascia per farla salire.","Scatta dentro il cuore!","Puoi tirare ancora.","Troppo presto!","La luna è già passata!","Un po’ di lato.","Più in basso è più grande.","Una barca nel cuore!","Fotografo di barche","Scorri il mare verso il basso."],de:["Zieh den Mond zum Meer. Lass los und knipse im Herz.","Loslassen zum Aufsteigen.","Jetzt ins Herz!","Zieh den Mond erneut hinab.","Zu früh, noch darunter!","Der Mond ist vorbei.","Knapp daneben!","Tiefer wird er größer.","Ein Boot im Herzen!","Bootsfotograf","Wische auf dem Meer nach unten."],es:["Arrastra la luna al mar. Suelta y dispara en el corazón.","Suéltala para que suba.","¡Foto en el corazón!","Puedes volver a tirar.","¡Muy pronto, está debajo!","¡La luna ya pasó!","Se fue de lado.","Más abajo se hace grande.","¡Barco en el corazón!","Fotógrafo de barcos","Desliza el mar hacia abajo."],tr:["Ayı denize çekip bırak. Kalpteyken çek.","Yükselmesi için bırak.","Kalbe girince çek!","Ayı tekrar çekebilirsin.","Erken, hâlâ aşağıda.","Ay geçti.","Biraz yanda.","Daha aşağı çekersen büyür.","Kalbimde bir tekne!","Tekne fotoğrafçısı","Denizi aşağı kaydır."],"zh-CN":[`把月亮拖到海面再松手
进爱心时按快门`,"松手让月亮升起","进入爱心时快拍！","拍照前可以反复把月亮拉下来","太早了，还在下面","月亮已经飞过去了","差一点，偏到旁边了","再往下拉，月亮会更大","渔船入心！","传说中的渔船摄影师","大浪来了！向下滑动海面压住浪"],"pt-BR":["Puxe a lua até o mar e solte. Fotografe no coração.","Solte para ela subir.","Foto no coração!","Pode puxar de novo.","Cedo demais!","A lua já passou.","Foi um pouco pro lado.","Mais baixo, ela cresce.","Um barco no coração!","Fotógrafo de barcos","Deslize o mar para baixo."],ru:["Тяни луну к морю. Отпусти и сними её в сердце.","Отпусти, и луна взлетит.","Снимай в сердце!","Можно потянуть ещё раз.","Рано, луна внизу!","Луна уже пролетела!","Чуть в сторону.","Потяни ниже, луна вырастет.","В сердце лодка!","Фотограф лодок","Проведи по морю вниз."]};function kt(n,t){const e=D[t];return n.finishing?E(n,t):n.pulling?n.y<-.25?e[1]:e[0]:n.skimming?k[t][11]:n.ready?n.flying&&n.liftProgress<.64?n.wakePower>.78&&n.liftProgress<.27?k[t][5]:e[2]:e[3]:e[0]}function E(n,t){const e=D[t];return n.subjectIsBoat?n.score>=75?e[8]:k[t][9]:n.photoBomb?k[t][8]:n.framed?n.r<.54?e[7]:k[t][7]:n.fresh?e[5]:Math.abs(n.offsetX)*.88>Math.abs(n.offsetY)?e[6]:e[n.offsetY<0?4:5]}function zt(n,t){const e=mt(n),l=vt(n),r=yt(n),a=wt();let s;const i=()=>{e(s),l(s),r(s),a?.(s)};return{reset(){s=new dt(t),i()},projectSurface(o,h){h.set(o.origin.x,0,-o.origin.y)},input(o,h){s.input(o,h),a?.(s)},tick(o){s.tick(o),i()},canAdvance:()=>s.ready,finishLabel:o=>k[o][6],finish(){s.finish()},singleAttemptFinished:()=>s.done,score:()=>s.score,resultRank:o=>s.subjectIsBoat&&s.score>=88?D[o][9]:void 0,detail:o=>E(s,o),hint:o=>kt(s,o)}}export{zt as createMoon};
