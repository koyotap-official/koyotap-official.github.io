import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';
import {clamp,rad,branches,aperture} from './tilt.mjs';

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
 const sphere=new T.SphereGeometry(1,36,24),dot=new T.SphereGeometry(1,16,10);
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
 for(let i=-4;i<=4;i++){
   pine(trees,i,-2.94,.5,1+.65*(1+Math.sin(9*i)));
   ball(trees,snow,i,-2.9,1.6,1.4,.64,.48);
 }
 const front=group(scene);
 // Solid turned door with a bevelled, through-cut opening.
 const door=group(front);
 mesh(front,new T.RingGeometry(3.69,5.5,100),0x17665b,0,0,-.44);
 const {centre:R,half:h,radius:w}=aperture;
 const a=Math.asin(w/R),u=R*Math.cos(a);
 const cut=new T.Path();
 cut.moveTo(u,w);cut.absarc(0,0,R,a,Math.PI-a,false);
 cut.lineTo(-h,w);cut.absarc(-h,0,w,Math.PI/2,Math.PI*1.5,false);
 cut.lineTo(-u,-w);cut.absarc(0,0,R,Math.PI+a,tau-a,false);
 cut.lineTo(h,-w);cut.absarc(h,0,w,-Math.PI/2,Math.PI/2,false);cut.lineTo(u,w);
 const shell=new T.Shape();shell.absarc(0,0,3.73,0,tau,true);shell.holes.push(cut);
 const lacquer=mat(0xb51732,22,0x40212a);
 lacquer.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec2 plank;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nplank=position.xy;');
   shader.fragmentShader='varying vec2 plank;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     float k = plank.x*1.45+0.5;
     float grain = sin(115.0*k+2.2*sin(3.0*plank.y+k)+sin(23.0*k+plank.y));
     diffuseColor.rgb *= .96+.033*grain+.047*sin(floor(k)*13.3)-.27*smoothstep(.475,.50,abs(fract(k)-.5));`);
 };
 mesh(door,new T.ExtrudeGeometry(shell,{depth:.19,bevelSegments:3,bevelSize:.026,bevelThickness:.04,curveSegments:36}),lacquer,0,0,-.18);
 const trim=mat(0x72efcf,22,0x588571);
 const line=cut.getPoints(24).map(v=>[v.x,v.y,.065]).filter((p,i,all)=>!i||Math.hypot(p[0]-all[i-1][0],p[1]-all[i-1][1])>.001);
 if(Math.hypot(line.at(-1)[0]-u,line.at(-1)[1]-w)<.001)line.pop();
 tube(door,trim,line,.05,true,196);
 for(const side of [-1,1]){

   box(front,gold,side*3.91,0,-.2,.09,6.1,.15);
   star(front,gold,side*3.42,2.4,0,.225);
   pine(front,3.52*side,-2.95,.3,.96);
   pine(front,3*side,-3,.52,.57);
   ball(front,snow,side*3.42,-2.96,1,.9,.24,.28);
   ball(front,snow,side*3.62,2.98,.5,.68,.16,.24);
 }
 for(const [r,c] of [[3.66,0x8f122c],[3.74,gold]])
   mesh(front,new T.TorusGeometry(r,.046,8,100),c,0,0,.04);
 for(let i=0;i<16;i++){
   const th=(i+.5)*tau/16;
   ball(door,gold,3.5*Math.cos(th),3.5*Math.sin(th),.092,.085);
 }
 // Both antlers, the nose, bow and eyes are independent meshes.
 const head=group(scene,0,0,1.1),face=group(head),eyes=[],ornaments=[],lid=[];
 const lightInk=mat(0x361922,52,0x764c51);
 ball(face,0xd38951,0,-.01,.05,1.16,1.065,.81);
 for(const side of [-1,1]){
   const s=side;
   const ear=group(face,s*.9,.5,0);ear.rotation.z=-s*.98;
   ball(ear,0xc5723c,0,.18,0,.19,.39,.142);
   ball(ear,0xf6997b,0,.2,.07,.113,.25,.097);
   tube(head,wood,[[s*.65,0,0],[s*1.52,-.068,.02],[s*2.18,-.055,0],[s*2.85,0,0]],.184);
   for(const [x,y,r] of branches){
     ball(head,wood,s*x,y,0,r);
     if(y)tube(head,wood,[[s*(x-.32),-.039,0],[s*(x-.07),.078,0],[s*x,y,0]],r);
   }
   const eye=group(face,s*.53,.045,.759);eyes.push(eye);
   ball(eye,lightInk,0,0,0,.182,.214,.12);
   ball(eye,white,-.049,.065,.105,.056);ball(eye,white,.06,-.037,.109,.023);
   const shut=tube(face,ink,[[s*.36,.03,.8],[s*.52,.082,.82],[s*.68,.02,.76]],.036);lid.push(shut);
   tube(face,0x733629,[[s*.39,.38,.71],[s*.54,.47,.625],[s*.71,.36,.609]],.033);
   ball(face,0xff8877,s*.78,-.223,.633,.142,.071,.048).rotation.y=s*.54;
   for(const [x,y,z] of [[.17,.54,.718],[.25,.41,.766],[.8,.11,.626],[.9,-.018,.539]])
     ball(face,cream,s*x,y,z,.048,.058,.031);
   const wing=ball(face,mint,s*.235,-1.105,.37,.26,.166,.134);
   wing.rotation.z=s*.19;
   ball(face,0x048579,s*.145,-1.286,.32,.085,.164,.055).rotation.z=s*.54;
   for(const [i,x] of [1.54,2.13,2.7].entries()){
     const o=group(head,s*x,-.1,.18);ornaments.push(o);
     const len=i===1?.8:.55;
     tube(o,0x155c56,[[0,0,0],[0,-len*.5,0],[0,-len,0]],.018);
     ball(o,gold,0,-len+.1,0,.095,.115,.09);
     ball(o,[red,gold,mint][(i+(s>0?1:0))%3],0,-len-.116,0,.207,.236,.207);
     ball(o,white,-.07,-len-.048,.197,.038);
   }
 }
 ball(face,mint,0,-1.095,.5,.14,.129,.11);
 for(let i=-1;i<=1;i++)ball(face,0xffd59b,.16*i,.98-.04*Math.abs(i),.31,.114,.223,.097).rotation.z=i*.76+.36;
 ball(face,cream,0,-.405,.73,.758,.467,.25);
 const nose=ball(face,red,0,-.186,1,.305,.269,.22);
 ball(face,white,-.102,-.09,1.198,.058,.031,.012).rotation.z=.46;
 const grin=tube(face,ink,[[-.153,-.541,.98],[0,-.634,.978],[.153,-.541,.98]],.03);
 const gasp=ball(face,ink,0,-.569,.987,.099,.115,.02);
 const crown=group(head,0,1.13,.15);
 for(let i=-1;i<=1;i++)star(crown,gold,i*.38,.35-Math.abs(i)*.125,0,i?.177:.251);
 const cap=group(head,0,1,.32);
 ball(cap,red,.04,.21,0,.63,.51,.35).rotation.z=-.37;
 ball(cap,red,.47,.41,.03,.45,.24,.26).rotation.z=-.28;
 for(let i=-5;i<=5;i++)ball(cap,snow,i*.123,-.01-.32*(i*.123)**2,.33,.147,.14,.18);
 ball(cap,snow,.89,.22,.22,.226);
 const sparks=Array.from({length:36},(_,i)=>star(scene,[gold,white,mint,red][i%4],0,0,3,.1));

 function draw(f){
   const {age,impact,hit,locked}=f;
   const after=Math.max(0,age-.32),bump=reduce?0:Math.sin(after*21)*Math.exp(-after*5);
   const pass=impact&&hit;
   // The opening freezes on release, reaches the tips, then sweeps past or rebounds.
   const progress=clamp(age/.32);
   front.scale.setScalar(1+.032*(progress-1)+(pass?clamp(after/.55)**2*3:0));
   front.visible=!pass||after<.55;
   trees.position.y=pass?-3*(1-clamp(after/.66))**2:-3;
   door.rotation.z=f.gate*rad;
   trim.color.set(f.hit?0xa3ff96:0x76ead5);
   trim.emissive.set(f.hit?0x51ee60:0x052e32);
   const jump=pass&&!reduce?Math.sin(clamp(after/.68)*Math.PI):0;
   head.rotation.z=f.angle*rad*(pass?1-clamp(after/.48):1)+(hit?.06:.12)*bump;
   head.position.y=jump*.36;
   head.scale.setScalar((pass?1+.12*clamp(after*2):1)+.035*bump);
   face.scale.y=1-(pass?-.055:.27)*bump;
   nose.scale.z=.22+(locked&&!impact?.045*Math.sin(progress*Math.PI):0);
   const squint=impact&&(!hit||after<.18);
   eyes.forEach(o=>{o.visible=!squint});
   lid.forEach(o=>{o.visible=squint});
   grin.visible=!impact||hit;gasp.visible=!grin.visible;
   cap.visible=pass&&f.level===2;cap.scale.setScalar(clamp(after*3));
   crown.visible=pass&&f.level!==2;crown.scale.setScalar(clamp(after*3)+.1*bump);
   ornaments.forEach((o,i)=>{
     o.visible=impact&&!hit;
     o.rotation.z=-head.rotation.z+(reduce?0:.68*Math.sin(12*after+i*1.25)*Math.exp(-after*2.1));
     o.scale.setScalar(clamp(after*5));
   });
   sparks.forEach((o,i)=>{
     o.visible=impact&&!reduce&&(pass||i<12);
     if(!o.visible)return;
     const s=after*(1+i%7*.133),th=i*2.4;
     o.position.x=pass?Math.cos(th)*(1.25+s*2):Math.sign(i%2-.5)*2.44+.64*Math.cos(th)*s;
     o.position.y=pass?Math.sin(th)*(1.25+s*1.6)+s*2-s*s:Math.sign(i%2-.5)*2.44*Math.sin(f.angle*rad)+s*2.1-s*s*2;
     o.rotation.z=s*3+i;o.scale.setScalar((.055+(i%5)*.021)*clamp(1.7-s));
   });
   renderer.render(scene,camera);
 }
 return {renderer,draw};
}
