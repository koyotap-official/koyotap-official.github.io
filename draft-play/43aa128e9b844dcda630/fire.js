'use strict';
function makeGrill(canvas,wake){
 const T=THREE, M=Grill,{PI,sin,cos,max,min,hypot}=Math;
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,32);
 const gl=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
 const add=(p,o,x=0,y=0,z=0)=>{p.add(o);o.position.set(x,y,z);return o};
 const group=(p,...v)=>add(p,new T.Group(),...v);
 const ph=(color,shine=32,specular=0x444444)=>new T.MeshPhongMaterial({color,shininess:shine,specular});
 const flat=color=>new T.MeshBasicMaterial({color});
 const mesh=(p,g,m,...v)=>add(p,new T.Mesh(g,m),...v);
 const ball=(p,m,x,y,z,s,t,u)=>{let o=mesh(p,new T.SphereGeometry(1,16,10),m,x,y,z);o.scale.set(s,t,u);return o};
 const pole=(p,m,x,y,z,r,len,n=16,top=r)=>mesh(p,new T.CylinderGeometry(top,r,len,n),m,x,y,z);
 const ring=(p,m,r,y,t)=>{let o=mesh(p,new T.TorusGeometry(r,t,12,112),m,0,y,0);o.rotation.x=PI/2;return o};
 const disk=(p,m,r,y)=>{let o=mesh(p,new T.CircleGeometry(r,112),m,0,y,0);o.rotation.x=-PI/2;return o};
 const load=name=>new T.TextureLoader().load(name+'.webp',wake);
 const atlas=load('beef'),fire=load('coal');atlas.anisotropy=4;fire.colorSpace=T.SRGBColorSpace;
 add(scene,new T.HemisphereLight(0xfff5e9,0xc7785a,1.08));
 add(scene,new T.DirectionalLight(0xfff3de,2.14),-3,6,-4);
 add(scene,new T.DirectionalLight(0xffd4ac,.78),5,2,3);
 const steel=new T.ShaderMaterial({
   vertexShader:`varying vec3 N; void main(){N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 N;void main(){vec3 n=normalize(N);vec3 r=reflect(vec3(0.,0.,-1.),n);
     float a=dot(r,normalize(vec3(.8,.2,.35)));
     float b=dot(r,normalize(vec3(-.48,-.6,.41)));
     vec3 tint=mix(vec3(.51,.31,.22),vec3(.96,.83,.69),smoothstep(-.6,.6,r.y));
     vec3 c=tint*(.22+.48*abs(a)+.25*smoothstep(-.1,.25,b)+.18*sin(16.*a));
     c+=vec3(1.,.93,.82)*(.95*pow(abs(b),18.)+.62*pow(abs(a),42.)+.5*exp(-abs(r.y-.54)*22.));
     gl_FragColor=vec4(c,1.);}`
 });
 const dark=ph(0x291f1b),black=ph(0x191617,18,0x323232),gold=ph(0xbb803b);
 const board=group(scene),grate=group(board),dish=group(board),tray=group(scene);
 function shadow(parent,r,depth,alpha,y){
   const material=new T.ShaderMaterial({transparent:true,depthWrite:false,
     uniforms:{alpha:{value:alpha}},
     vertexShader:`varying vec2 U;void main(){U=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
     fragmentShader:`varying vec2 U;uniform float alpha;void main(){vec2 p=abs(2.*U-1.);float d=pow(p.x,4.)+pow(p.y,4.);gl_FragColor=vec4(.045,.01,0.,alpha*(1.-smoothstep(.22,1.,d)));}`});
   const o=mesh(parent,new T.PlaneGeometry(r*2,depth*2),material,.012,y,.022);o.rotation.x=-PI/2;return o
 }
 const coalMat=new T.MeshBasicMaterial({map:fire});
 disk(grate,flat(0x120802),1.012,-.23);disk(grate,coalMat,.91,-.128);
 const wall=pole(grate,dark,0,-.098,0,.93,.21,112);wall.material=new T.MeshPhongMaterial({side:T.BackSide,color:0x392319});
 ring(grate,steel,.969,-.037,.066);ring(grate,black,.907,-.018,.018);
 ring(grate,steel,.884,-.008,.013);ring(grate,steel,1.022,-.054,.015);
 const wire=ph(0x594540,52,0xd8c6af);
 for(let i=-11;i<=11;i++){
   let x=i*.075,d=2*Math.sqrt(.88**2-x*x);
   pole(grate,wire,x,-.025,0,.008,d,8).rotation.x=PI/2;
   pole(grate,wire,0,-.009,x,.008,d,8).rotation.z=PI/2;
 }
 for(let i=0;i<64;i++){
   let a=i*PI/32;
   const slit=mesh(grate,new T.BoxGeometry(.043,.091,.009),black,.897*sin(a),-.066,.897*cos(a));slit.rotation.y=a;
 }
 function slab(p,w,d,r,y,h,m){
   const s=new T.Shape(),a=w/2,b=d/2;
   s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);
   s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);
   s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);
   const o=mesh(p,new T.ExtrudeGeometry(s,{depth:h,bevelSegments:4,bevelThickness:.012,bevelSize:.012}),m,0,y,0);
   o.rotation.x=-PI/2;return o
 }
 shadow(tray,1.23,.61,.88,-.13);
 slab(tray,1.977,.895,.075,-.111,.086,black);
 slab(tray,1.946,.872,.072,-.033,.009,ph(0x654235,28));
 slab(tray,1.928,.855,.065,-.025,.01,ph(0x211914,18,0x111111));
 slab(tray,1.874,.811,.053,-.016,.004,black);
 const china=ph(0xffefcf,58,0x656565),indigo=ph(0x162b43,35);
 const profile=[[0,-.13],[.65,-.13],[.95,-.035],[1,.038],[1.003,.067],[.989,.077],[.947,.065],[.879,.012],[.815,0],[0,0]].map(([x,y])=>new T.Vector2(x,y));
 const ceramic=mesh(dish,new T.LatheGeometry(profile,128),china);ceramic.material.side=T.DoubleSide;
 ring(dish,indigo,.992,.076,.01);ring(dish,gold,.975,.075,.004);
 ring(dish,indigo,.861,.012,.006);ring(dish,indigo,.845,.008,.0035);
 for(let i=0;i<100;i++){
   const a=i*PI/50;
   const o=ball(dish,indigo,sin(a)*.923,.046,cos(a)*.923,.006,.004,.052);
   o.rotation.order='YXZ';o.rotation.y=a;o.rotation.x=-.66;
 }
 const food=group(board);
 function meat(id){
   const root=group(food),pivot=group(root);
   const shade=shadow(root,.309,.189,.46,.004);
   const geom=new T.BoxGeometry(1,1,1,26,4,16),pts=geom.attributes.position;
   const uv=new Float32Array(pts.count*2);
   for(let i=0;i<pts.count;i++){
     const x=2*pts.getX(i),z=2*pts.getZ(i),y=2*pts.getY(i);
     uv[i*2]=x;uv[i*2+1]=z;
     const edge=1-.061*Math.pow(x*z,4)-.03*y*y;
     pts.setXYZ(i,.273*(x*edge+.025*sin(7*z+id)+.045*z),
       .034*y*(1-.15*(x*x+z*z)+.089*sin(11*x+z*3+id)+.04*sin(16*z))+.009*sin(6*x+id)*cos(2*z),
       .163*(z*edge+.045*sin(8*x+id)+.028*cos(4*x-7*z+id)))
   }
   geom.setAttribute('coord',new T.BufferAttribute(uv,2));geom.computeVertexNormals();
   const u={map:{value:atlas},heat:{value:new T.Vector2()},seed:{value:id+1}};
   const mat=new T.ShaderMaterial({uniforms:u,vertexShader:`
     attribute vec2 coord; uniform vec2 heat; varying vec2 q; varying float side;varying vec3 N;
     void main(){vec3 p=position; q=coord;side=p.y*23.;
       float s=clamp(.4*(heat.x+heat.y),0.,1.);
       p.y+=s*(.016*q.x*q.x+.007*sin(7.*q.y+q.x*8.)+.012*q.x*q.y);
       N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
   fragmentShader:`
     varying vec2 q; varying float side;varying vec3 N; uniform sampler2D map;uniform vec2 heat;uniform float seed;
     vec3 tex(vec2 c,vec2 cell){return texture2D(map,(cell+c)*.5).rgb;}
     void main(){
       float f=smoothstep(-.4,.4,side);vec2 c=.5+vec2(q.x,-q.y)*.353;
       c+=.105*vec2(cos(seed*4.),sin(seed+f*2.));if(mod(seed,2.)==1.)c.y=1.-c.y;
       vec3 red=tex(c,vec2(0.,1.)),pink=tex(c,vec2(1.,1.)),brown=tex(c,vec2(0.,0.)),black=tex(c,vec2(1.,0.));
       float edge=smoothstep(.52,1.,max(abs(q.x),abs(q.y)));
       float h=mix(heat.y,heat.x,f)+(.12+.43*edge)*min(1.25,mix(heat.x,heat.y,f))+.06*sin(9.*q.x+2.*q.y)+.09*(.6-red.g);
       vec3 rgb=mix(red,pink,smoothstep(.08,.52,h));rgb=mix(rgb,brown,smoothstep(.4,.91,h));
       float burn=smoothstep(1.16,1.82,h);rgb=mix(rgb,black,burn)*mix(1.,.28,smoothstep(1.8,2.55,h));
       float crossbar=abs(sin(q.x*10.+q.y*4.+brown.g*.6));
       rgb*=1.-.37*smoothstep(.62,1.22,h)*(1.-smoothstep(.015,.31,crossbar));
       vec3 n=normalize(N);rgb*=.59+.45*max(0.,n.z)+.12*max(0.,dot(n,normalize(vec3(-.3,.7,.4))));
       rgb+=vec3(1.,.91,.62)*pow(max(dot(n,normalize(vec3(-.06,.28,1.))),0.),55.)*.15*brown.r*(1.-burn);
       gl_FragColor=vec4(rgb,1.);}`});
   const cut=mesh(pivot,geom,mat);
   return {root,pivot,cut,shade,u}
 }
 const meatArt=Array.from({length:6},(_,i)=>meat(i));
 const tongs=group(scene);
 for(let sign of [-1,1]){
   const arm=group(tongs,0,sign*.024,0);arm.rotation.z=sign*.044;
   const shaft=mesh(arm,new T.BoxGeometry(1.24,.023,.066),steel,.73,.01,0);
   ball(arm,steel,.092,0,0,.166,.023,.061);
   for(let j=0;j<4;j++)ball(arm,steel,-.042,.001,(j-1.5)*.021,.03,.021,.017);
 }
 tongs.rotation.order='YXZ';tongs.rotation.y=.52;tongs.rotation.z=.31;
 const bottle=group(scene),tare=ph(0x732302,41,0x723005);
 const pour=group(bottle);pour.rotation.z=-.87;
 pole(pour,indigo,0,.072,0,.024,.132,24,.05);
 pole(pour,gold,0,.023,0,.034,.013,24);
 ball(pour,indigo,0,.297,0,.153,.234,.153);
 pole(pour,gold,0,.474,0,.109,.03,32);
 pole(pour,indigo,0,.528,0,.075,.101,32,.092);
 const stream=pole(scene,tare,0,0,0,.014,1,10,.011);
 const spoon=group(scene),handle=mesh(spoon,new T.BoxGeometry(.75,.034,.056),gold,.446,.089,0);
 handle.rotation.z=.176;
 ball(spoon,steel,0,0,0,.162,.057,.124);
 spoon.rotation.order='YXZ';spoon.rotation.y=.59;spoon.rotation.x=.69;
 const onion=ph(0x509611,22,0x161f0a),lime=ph(0x8ec832),seed=ph(0xf2ce85);
 const tubular=new T.TorusGeometry(.024,.0075,6,11),ellipse=new T.SphereGeometry(1,10,6);
 for(let i=0;i<29;i++){
   const d=.115*Math.sqrt(i/29);
   mesh(spoon,tubular,i%2?onion:lime,d*cos(2.4*i),.09-d*.53,d*.82*sin(2.4*i)).rotation.x=1.38+i*.59
 }
 // Keep settled toppings in expandable instance buffers. Further pours over the same
 // spot deepen its glaze, while chives spring out and settle on the existing pile.
 const dummy=new T.Object3D(),scatter=new Map(),falling=[];
 function batch(g,m){
   let count=0,size=128,o;
   function grow(){
     const b=new T.InstancedMesh(g,m,size);b.frustumCulled=false;b.count=count;
     if(o){b.instanceMatrix.array.set(o.instanceMatrix.array);food.remove(o);o.dispose()}
     food.add(b);o=b
   }
   grow();
   return {add(){if(count===size){size*=2;grow()}o.count=++count;return count-1},
    set(i,x,y,z,a,b,w,h,d){
      dummy.position.set(x,y,z);dummy.rotation.set(a,b,0,'YXZ');dummy.scale.set(w,h,d);dummy.updateMatrix();
      o.setMatrixAt(i,dummy.matrix);o.instanceMatrix.needsUpdate=true
    },reset(){o.count=count=0}}
 }
 // A continuous film follows the ceramic and the ridges of the meat.
 // Each sample spreads radially, merging with previous strokes. Only touched
 // vertices and triangles are uploaded. No history of pointer paths is retained.
 const N=192,L=N+1,level=new Float32Array(L*L),wet=new Uint8Array(L*L);
 const positions=new Float32Array(L*L*3),idx=new Uint16Array(N*N*6);
 for(let j=0;j<L;j++)for(let i=0;i<L;i++){
   const k=j*L+i;positions[3*k]=2*i/N-1;positions[3*k+2]=2*j/N-1
 }
 const glaze=new T.BufferGeometry();
 const pos=new T.BufferAttribute(positions,3),tri=new T.BufferAttribute(idx,1);
 glaze.setAttribute('position',pos);glaze.setIndex(tri);glaze.setDrawRange(0,0);
 const sauce=mesh(food,glaze,new T.ShaderMaterial({
   side:T.DoubleSide,vertexShader:`varying vec3 vPos;
    void main(){vPos=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(vPos,1.);}`,
   fragmentShader:`varying vec3 vPos;
    void main(){vec3 n=normalize(cross(dFdx(vPos),dFdy(vPos)));n=n.z<0.?-n:n;
    float e=pow(max(dot(n,normalize(vec3(-.26,.46,1.))),0.),36.);
    vec3 col=mix(vec3(.25,.037,.008),vec3(.56,.17,.023),abs(n.z))+.026*sin(28.*vPos.x+21.*vPos.y);
    col+=vec3(.43,.32,.17)*e;gl_FragColor=vec4(col,.91);}`,
   transparent:true
 }));
 sauce.frustumCulled=false;sauce.renderOrder=2;
 const rings=[batch(tubular,onion),batch(tubular,lime),batch(ellipse,seed)];
 function surface(list,p,key){
   let b=key?M.garnish(list,p,key):null;
   if(!key)for(let o of list)if(o.active&&(!b||b.layer<o.layer)&&M.contains(o,p,.94))b=o;
   if(b){
     const x=((p.x-b.x)*cos(b.a)+(p.z-b.z)*sin(b.a))/.267;
     const z=((p.z-b.z)*cos(b.a)-(p.x-b.x)*sin(b.a))/.155;
     return b.y+.086+.006*sin(6*x+b.id)*cos(z*2)+.009*x*x
   }
   return max(.003,(hypot(p.x,p.z)-.84)*.59)
 }
 function drip(list,p){
   const y=surface(list,p,'sauce'),x=(1+p.x)*N/2,z=(1+p.z)*N/2;
   const radius=3.24+.42*sin(19*p.x+13*p.z);
   for(let j=Math.floor(z)-4;j<=z+4;j++)for(let i=Math.floor(x)-4;i<=x+4;i++){
     let d=1-((x-i)**2+(z-j)**2)/radius**2;
     if(d<=0)continue;
     let k=j*L+i;
     if(!wet[k]){
       wet[k]=1;
       const a=glaze.drawRange.count;
       idx.set([k,k+L,k+1,k+1,k+L,k+L+1],a);glaze.drawRange.count=a+6
     }
     level[k]=min(6,level[k]+d*.76);
     for(const v of [k,k+1,k+L,k+1+L]){
       let q={x:positions[3*v],z:positions[3*v+2]};
       positions[3*v+1]=surface(list,q)+.017*(1-Math.exp(-level[v]));
     }
   }
   pos.needsUpdate=true;tri.needsUpdate=true;
   return y
 }
 function sprinkle(list,p,now){
   for(let i=0;i<9;i++){
     const angle=Math.random()*2*PI,d=i?Math.random()*.165:0;
     const q=M.circle(p.x+cos(angle)*d,p.z+sin(angle)*d,.91);
     const type=i%3,key=Math.round(q.x*31)+Math.round(q.z*31)*128+type*16384;
     const h=surface(list,q,'green');
     let o=scatter.get(key);
     if(!o){o={batch:rings[type],index:rings[type].add(),doses:0};scatter.set(key,o)}
     o.doses++;
     Object.assign(o,{from:p,x:q.x,z:q.z,h:h+.017+.066*(1-Math.exp(-o.doses*.18)),
       a:angle,b:1.2+Math.random()*.65,type,when:now+i*8});
     if(!o.live){o.live=true;falling.push(o)}
   }
 }
 function rain(now){
   for(let i=falling.length-1;i>=0;i--){
     const o=falling[i],t=M.clamp((now-o.when)/320),s=t**2;
     const h=o.h+(1-s)*.39+.036*Math.sin(PI*t);
     const w=o.type===2?[.011,.006,.019]:[.92,1.08,1.37];
     o.batch.set(o.index,o.from.x+(o.x-o.from.x)*t,h,o.from.z+(o.z-o.from.z)*t,o.b+(1-t)*4,o.a,...w);
     if(t===1){o.live=false;falling.splice(i,1)}
   }
 }
 const under=shadow(board,1.15,1.13,.84,-.199);
 function resize(w,h){
    gl.setPixelRatio(min(2,devicePixelRatio||1,1920/max(w,h)));gl.setSize(w,h,false)
 }
 function draw(view,list,step,held,aim,now,pitch,yaw,reduced){
   const {width,height,cx,cy,r,tx,tz}=view;
   cam.left=-cx/r;cam.right=(width-cx)/r;cam.top=cy/r;cam.bottom=(cy-height)/r;
   cam.position.set(0,7*sin(pitch),7*cos(pitch));cam.lookAt(0,0,0);cam.updateProjectionMatrix();
   board.rotation.y=yaw;
   tray.visible=step<3;tray.position.set(tx,0,tz);
   grate.visible=step<2;dish.visible=!grate.visible;
   const glow=reduced?0:sin(.006*now)*.045+.017*sin(.0023*now);
   coalMat.color.setRGB(.96+glow,.86+glow,.83+glow);
   let tongAt=null,anim=step===1;
   for(const b of list){
     const {root,pivot,cut,shade,u}=meatArt[b.id];
     root.visible=b.active||step<3&&(step!==2||b.used);
     if(!root.visible)continue;
     const p=M.at(b,view);
     let x=p.x,z=p.z,y=b.active?b.y:0,a=p.a,lift=0,angle=b.turns*PI;
     if(held?.b===b){x=held.p.x;z=held.p.z;lift=.19;tongAt={x,y:y+lift,z}}
     else if(b.flight&&!reduced){
        let f=b.flight,u=M.clamp((now-f.t)/345),t=u*u*(3-2*u);
        x+=(f.x-x)*(1-t);z+=(f.z-z)*(1-t);y+=(f.y-y)*(1-t);
        angle-=f.flip?(1-t)*PI:0;lift=sin(PI*u)*.235;
        if(u===1)b.flight=null;else{anim=true;tongAt={x,z,y:y+lift}}
     }
     root.position.set(x,y,z);root.rotation.y=-a;
     pivot.position.y=.048+lift;pivot.rotation.x=angle;
     const shrink=1-.075*M.clamp((b.heat[0]+b.heat[1])*.43);
     cut.scale.set(shrink,b.thick,shrink);
     shade.material.uniforms.alpha.value=.41-lift*1.4;u.heat.value.set(...b.heat)
   }
   if(!tongAt&&step===0&&!list.some(b=>b.active)){
     const a=M.tray(list[2],view);
     tongAt={x:a.x+.065,z:a.z+.015,y:.048+(reduced?0:.026*sin(now*.004))};anim=true
   }
   tongs.visible=!!tongAt&&step<3;
   if(tongs.visible)tongs.position.set(tongAt.x+.058,tongAt.y+.092,tongAt.z);
   const p=aim.p,live=now-aim.when;
   const hint=step>=3&&step<=4&&aim.when===-Infinity;
   bottle.visible=step===3&&(hint||live<234);
   stream.visible=step===3&&live<112;
   spoon.visible=step===4&&(hint||live<475);
   if(bottle.visible){
     bottle.position.set(p.x,.42+aim.height,p.z);stream.position.set(p.x,.21+aim.height,p.z);stream.scale.y=.43;
     pour.rotation.z=stream.visible?-.84:-1.17
   }
   if(spoon.visible)spoon.position.set(p.x,.39+.064*sin(PI*M.clamp(live/244)),p.z);
   if(!hint&&step>=3&&live<490)anim=true;
   rain(reduced||step===5?Infinity:now);
   gl.render(scene,cam);return anim||falling.length>0
 }
 function reset(){glaze.drawRange.count=0;level.fill(0);wet.fill(0);scatter.clear();falling.length=0;for(const b of rings)b.reset()}
 return {resize,draw,drip,sprinkle,reset}
}
