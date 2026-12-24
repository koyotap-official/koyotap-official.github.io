import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';


export function workshop(canvas,reduce=false) {
 const scene=new T.Scene(),renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
 const camera=new T.OrthographicCamera(-4,4,3,-3,.1,45);
 camera.position.set(0,0,12);
 const key=new T.DirectionalLight(0xfff0cc,2.25);key.position.set(-3,5,6);
 const rim=new T.DirectionalLight(0xd2fbff,2.9);rim.position.set(3,4,-2);
 scene.add(key,rim,new T.HemisphereLight(0xfffaff,0xffbcc6,1.64));
 scene.background=new T.Color(0x104964);
 const mats=new Map(),tau=Math.PI*2;
 function mat(c,gloss=30,spec=0x26201d) {
   if(c.isMaterial)return c;
   const id=[c,gloss,spec].join('.');
   if(!mats.has(id))mats.set(id,new T.MeshPhongMaterial({color:c,shininess:gloss,specular:spec}));
   return mats.get(id);
 }
 function pos(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
 const group=(p,...v)=>pos(p,new T.Group(),...v);
 const mesh=(p,g,c,...v)=>pos(p,new T.Mesh(g,mat(c)),...v);
 const sphere=new T.SphereGeometry(1,30,20),dot=new T.SphereGeometry(1,16,10);
 function ball(p,c,x,y,z,w,h=w,d=w){const b=mesh(p,w>.26?sphere:dot,c,x,y,z);b.scale.set(w,h,d);return b}
 const box=(p,c,x,y,z,w,h,d)=>mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z);
 function tube(p,c,pts,r,closed=false,n=20) {
   const path=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)),closed);
   return mesh(p,new T.TubeGeometry(path,n,r,10,closed),c)
 }
 const gold=mat(0xffb432,50,0xe7c98a),wood=mat(0xcd772a,34,0x694431),cream=0xffedce,
 mint=0x00b397,ink=0x401e24,snow=0xedf7ff,white=new T.MeshBasicMaterial({color:0xfffbee});
 const red=mat(0xe3092d,66,0xf89995);
 const starShape=new T.Shape();
 for(let i=0;i<10;i++){const a=i*tau/10,r=i%2?.52:1;starShape[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}
 starShape.closePath();
 const starGeo=new T.ExtrudeGeometry(starShape,{depth:.21,bevelSegments:3,bevelSize:.09,bevelThickness:.08});
 function star(p,c,x,y,z,r){const o=mesh(p,starGeo,c,x,y,z);o.scale.setScalar(r);return o}
 const sky=group(scene,0,0,-4);
 const dusk=new T.ShaderMaterial({
   vertexShader:'varying vec2 v; void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 v;
   void main(){
     float aurora=.4+.45*sin(6.4*v.x+1.6*sin(2.7*v.y));
     vec3 col=mix(vec3(.012,.035,.127),vec3(.015,.285,.31),1.-v.y);
     col+=vec3(.006,.20,.126)*aurora*exp(-5.*abs(v.y-.39-.13*sin(4.*v.x)));
     gl_FragColor=vec4(col,1.);
     #include <colorspace_fragment>
   }`
 });
 mesh(sky,new T.PlaneGeometry(8.1,6.1),dusk,0,0,-.2);
 const trees=group(sky);
 for(let i=0;i<64;i++) {
   const x=3.95*Math.sin(43*i+.3),y=2.9*Math.cos(7.3*i);
   if(i%6===0)star(sky,0xffe493,x,y,0,.088);else ball(sky,white,x,y,0,.012+(i%4)*.01);
 }
 function pine(p,x,y,z,s){
   const tree=group(p,x,y,z);tree.scale.setScalar(s);
   for(let j=0;j<3;j++) {
     const w=.52-j*.10;
     mesh(tree,new T.ConeGeometry(w,.92,24),j%2?0x218575:0x147562,0,.48+j*.38,0);
     mesh(tree,new T.ConeGeometry(w*.82,.74,24),snow,0,.625+j*.38,0);
     ball(tree,snow,0,.28+j*.38,0,w*.83,.09,w*.83);
   }
   star(tree,gold,0,1.78,0,.105);
 }
 for(let i=-4;i<=4;i++)pine(trees,i*.94,-1.96,.55,1.7+.44*Math.sin(i*4));
 const cabin=group(sky,3.0,.13,1.95);
 box(cabin,0x933d25,0,0,0,1.36,1.6,.65);
 for(const side of [-1,1]){
   box(cabin,snow,side*.39,.87,.41,1.17,.16,.34).rotation.z=-side*.63;
   for(const y of [-.14,.15])box(cabin,new T.MeshBasicMaterial({color:0xffce53}),side*.14,y,.36,.23,.23,.1);
 }
 const bulbs=[];
 const yCord=x=>2.9-.23*Math.cos(3*x);
 tube(sky,0x83513c,Array.from({length:41},(_,i)=>[i*.2-4,yCord(i*.2-4),2.5]),.025);
 for(let j=-4;j<=4;j++){
   const x=j*.85,y=yCord(x)-.17;
   box(sky,0x713f2a,x,y+.1,2.53,.105,.24,.1);
   const b=group(sky,x,y,2.6);
   ball(b,new T.MeshBasicMaterial({color:0xffca37}),0,0,0,.124);
   ball(b,white,-.018,.02,.105,.077);
   for(let i=0;i<4;i++)mesh(b,new T.CircleGeometry(.15+i*.05,22),new T.MeshBasicMaterial({color:0xffce51,transparent:true,opacity:.115,depthWrite:false}),0,0,-.145);
   bulbs.push(b);
 }
 const dark=0x341a29,navy=0x222947,face=0xffecdc,peach=0xffac83,berry=0xcb0922;
 const bubbleMat=new T.MeshPhongMaterial({color:0x75d4ff,transparent:true,opacity:.85,shininess:58,specular:0xffffff});
 function model(i) {
   const santa=i===1,penguin=i===0,bear=i===2;
   const x=[-2.46,0,2.48][i],y=[-.94,-.32,-.83][i],z=santa?-.4:.65;
   const body=group(scene,x,y,z),head=group(body);
   const coat=santa?berry:penguin?navy:face;
   ball(body,coat,0,-1.79,0,santa?1.85:1.35,1.52,.85);
   if(penguin) {
     ball(body,face,0,-1.94,.37,.84,1,.63);
     for(const d of [-1,1])ball(body,navy,d*.96,-1.61,.62,.32,.73,.32).rotation.z=d*.43;
   }
   if(bear){
     for(const d of [-1,1]){
       ball(head,face,d*.96,.93,0,.46,.48,.26);
       ball(head,0xff8881,d*.96,.93,.17,.32,.33,.15);
     }
     const scarf=group(body,0,-1.13,.34);
     ball(scarf,berry,.56,-.65,.55,.275,.74,.22).rotation.z=.28;
     for(let j=0;j<24;j++){
       const a=tau*j/24;
       ball(scarf,j%2?0xec1423:berry,1.13*Math.cos(a),.10*Math.cos(a),.71*Math.sin(a),.27,.35,.23).rotation.z=-.52;
     }
   }
   if(santa){
     ball(head,face,0,-.46,0,1.55,1.53,.86);
     ball(head,berry,0,1.05,-.15,1.47,1.43,.85);
     tube(head,berry,[[-.4,1.75,0],[.48,2.0,-.01],[1.13,1.72,0],[1.55,1.22,.12]],.48);
     ball(head,face,1.57,1.27,.5,.47);
     ball(head,peach,0,.12,.31,1.29,1.16,.78);
     ball(head,face,0,-1.03,.56,1.3,.99,.55);
     for(let j=-4;j<=4;j++){
       const a=j*.355;
       ball(head,face,1.35*Math.sin(a),.31+.84*Math.cos(a),.56,.45,.41,.46);
       ball(head,face,1.16*Math.sin(a),-.55-1.1*Math.cos(a),.71,.48,.46,.4);
     }
     for(const d of [-1,1]){
       ball(head,face,.52*d,.48,1,.35,.14,.13).rotation.z=-d*.31;
       ball(head,face,.46*d,-.48,1.27,.56,.24,.18).rotation.z=-d*.19;
     }
   }else {
     ball(head,coat,0,0,0,1.34,1.29,.96);
     if(penguin){
       ball(head,face,0,-.49,.55,1.09,.69,.45);
       const band=Array.from({length:21},(_,k)=>[1.35*Math.cos(k*Math.PI/20),1.33*Math.sin(k*Math.PI/20),.12]);
       tube(head,gold,band,.105);
       for(const d of [-1,1]){
         ball(head,face,.52*d,-.165,.565,.63,.76,.49);
         ball(head,0xff990a,d*1.22,-.06,.31,.31,.57,.43);
       }
     }
   }
   const eyes=[];
   for(const d of [-1,1]){
     const ex=d*(santa?.52:.55),ey=penguin?-.14:.014;
     const awake=group(head,ex,ey,1.086);
     ball(awake,dark,0,0,0,.131,.195,.088);
     ball(awake,white,-.032,.074,.08,.046);
     ball(awake,white,.052,-.056,.083,.022);
     const closed=group(head,ex,ey,1.105);
     tube(closed,dark,[[-.19,.02,0],[0,-.066,.01],[.19,.02,0]],.047);
     for(const e of [-1,1])ball(closed,dark,.19*e,.02,0,.047);
     eyes.push({awake,closed});
     ball(head,0xff807b,d*.78,ey-.247,penguin?.975:.87,.194,.116,.047);
   }
   const noseY=santa?-.19:penguin?-.29:-.13;
   const nose=ball(head,santa?0xff6856:penguin?0xff8500:dark,0,noseY,1.29,santa?.29:penguin?.23:.19,santa?.218:.122,.176);
   const smile=group(head,0,santa?-.6:penguin?-.45:-.394,1.12);
   ball(smile,0x7b1521,0,0,0,.214,.223,.108);
   ball(smile,0xff6257,0,-.112,.067,.146,.096,.047);
   if(penguin)smile.scale.setScalar(.62);
   const snooze=ball(head,0x882032,0,smile.position.y-.04,1.151,.085,.12,.07);
   const bubble=group(head,0,noseY,1.6);
   const d=i===0?-1:1;
   ball(bubble,bubbleMat,d*.43,-.29,0,.4,.33,.3);
   ball(bubble,white,d*.44-.09,-.127,.244,.092,.05,.024).rotation.z=.44;
   ball(bubble,bubbleMat,d*.14,-.09,-.04,.145,.108,.09);
   const ring=mesh(body,new T.RingGeometry(.93,1,56),new T.MeshBasicMaterial({color:0xffdc65,transparent:true}),0,.05,2.16);
   const sparks=[-1,1].map(d=>star(body,gold,d*.72,.94,2,.19));
   return {body,head,nose,eyes,smile,snooze,bubble,ring,sparks,x,y};
 }
 const trio=[0,1,2].map(model);
 for(let i=0;i<=23;i++)ball(scene,snow,-4+i*.36,-3.28+.066*Math.sin(i*3),2.52,.61,.45,.33);
 for(const x of [-1,1])for(const y of [-1,1]){
   box(scene,white,3.72*x,2.58*y,3.4,.058,.365,.064);
   box(scene,white,3.565*x,2.733*y,3.4,.365,.058,.064);
 }
 const puff=Array.from({length:12},(_,i)=>ball(scene,i%2?white:snow,0,0,3,.06));
 const confetti=Array.from({length:40},(_,i)=>box(scene,[gold,mint,red,white][i%4],0,0,3,.078,.155,.05));
 const flash=mesh(scene,new T.PlaneGeometry(8,6),new T.MeshBasicMaterial({color:0xfff9ee,transparent:true,depthTest:false}),0,0,3.9);
 flash.renderOrder=10;
 function draw(f) {
   const {people,t,age,locked,hit}=f;
   const time=reduce?0:t;
   bulbs.forEach((b,i)=>b.scale.setScalar(1+.15*Math.sin(2.9*time+i)));
   trio.forEach(({body,head,eyes,smile,snooze,bubble,nose,sparks,ring,y},i)=>{
     const p=people[i],asleep=!p.open,blink=asleep?1:0;
     const pop=reduce?0:Math.max(0,1-p.since/.48),bounce=Math.sin(pop*Math.PI);
     const slump=locked?blink:asleep?p.sleep:0;
     const react=p.bumped?Math.sin(slump*Math.PI):0;
     body.position.y=y+.21*bounce+.038*Math.sin(3*time+i*2)-.127*slump;
     head.rotation.z=slump*[.24,-.09,-.21][i]+.043*Math.sin(time*3+i)+.15*bounce*(i-1)+.21*react;
     head.rotation.x=.094*slump-.075*bounce;
     head.scale.set(1-.035*bounce,1+.06*bounce,1);
     for(const {awake,closed} of eyes){
       awake.visible=p.open;closed.visible=asleep;awake.scale.y=.31+.69*p.lid;
     }
     nose.scale.y=(i===1?.218:.122)*(1+.3*bounce);
     smile.visible=p.open;snooze.visible=asleep;bubble.visible=asleep;
     bubble.scale.setScalar(locked?1.44+.25*Math.sin(age*5):(.88+.2*Math.sin(4*time+i))*slump);
     ring.visible=pop>0&&!locked;
     ring.scale.setScalar(.4+1.01*(1-pop));ring.material.opacity=pop;
     sparks.forEach((o,k)=>{
       o.visible=p.open&&(bounce>.02||locked&&hit);
       o.position.y=1.01+.22*bounce+(locked?.11*Math.cos(age*10+k):0);
       o.rotation.z=time+k;
     });
   });
   const sneeze=f.level>0&&f.source===1;
   const yawn=f.level===2&&f.source===2;
   const out=f.source<0?2:people[f.source].since/.51;
   puff.forEach((o,i)=>{
     o.visible=!reduce&&!locked&&(sneeze||yawn)&&out<1;
     if(!o.visible)return;
     const sign=i%2&&f.level===1?1:-1;
     const reach=out*(1.85+.56*Math.sin(6.8*i));
     o.position.x=(yawn?2.48:0)+sign*(.29+reach);
     o.position.y=(yawn?-1.17:-.54)+reach*((yawn?.34:-.18)+.22*Math.sin(i*12.3));
     o.scale.setScalar((.12+.08*Math.sin(i*16))*Math.sin(Math.PI*out));
   });
   confetti.forEach((o,i)=>{
     o.visible=hit&&locked;
     if(!o.visible)return;
     o.position.x=3.85*Math.sin(i*51.2)+.09*Math.sin(age*9+i);
     o.position.y=3.5-((i*2.394+age*4)%6.7);o.rotation.z=age*7+i;
     if(Math.abs(o.position.x)<3.35&&o.position.y<.7&&o.position.y>-2)o.visible=false;
   });
   flash.material.opacity=reduce||!locked?0:Math.max(0,.88-age*5);
   renderer.render(scene,camera);
 }
 return {draw,renderer};
}
