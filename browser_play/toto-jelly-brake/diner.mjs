import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';
import {clamp} from './flight.mjs';

export function diner(canvas,reduce=false) {
 const scene=new T.Scene(),renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,preserveDrawingBuffer:true});
 const camera=new T.OrthographicCamera(-4.06,4.06,3.045,-3.045,.1,65);
 camera.position.set(0,9.57,17.7);camera.lookAt(0,1.13,0);
 const key=new T.DirectionalLight(0xffefd6,2.16);key.position.set(-5,8,4);
 const edge=new T.DirectionalLight(0xffdfc5,1.78);edge.position.set(1,4,-6);
 scene.add(key,edge,new T.HemisphereLight(0xf0faff,0xffb594,1.86));
 scene.background=new T.Color(0xffe6c9);
 const tau=Math.PI*2,materials=new Map();
 const silk=(color,shine=12)=>new T.MeshPhongMaterial({color,shininess:shine,specular:shine>30?0x7d5d68:0x111017});
 function material(c){if(c.isMaterial)return c;if(!materials.has(c))materials.set(c,silk(c));return materials.get(c)}
 function place(p,m,x=0,y=0,z=0){m.position.set(x,y,z);p.add(m);return m}
 const grp=(p,...v)=>place(p,new T.Group(),...v);
 const mesh=(p,g,c,...v)=>place(p,new T.Mesh(g,material(c)),...v);
 const bubble=new T.SphereGeometry(1,28,18),small=new T.SphereGeometry(1,14,10);
 const ball=(p,c,x,y,z,w,h=w,d=w)=>{const o=mesh(p,w<.15?small:bubble,c,x,y,z);o.scale.set(w,h,d);return o};
 const box=(p,c,x,y,z,w,h,d)=>mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z);
 const disk=(p,c,x,y,z,r,h,r2=r)=>mesh(p,new T.CylinderGeometry(r,r2,h,48),c,x,y,z);
 function ring(p,c,x,y,z,r,w){
   const o=mesh(p,new T.TorusGeometry(r,w,8,48),c,x,y,z);o.rotation.x=-Math.PI/2;return o;
 }
 function tube(p,c,points,r){
   const curve=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
   return mesh(p,new T.TubeGeometry(curve,22,r,8,false),c);
 }
 const shine=new T.MeshBasicMaterial({color:0xfffcee}),bread=0xffc778,cream=0xfff1d8,dark=0x382036,red=0xc92944;
 const shade=new T.MeshBasicMaterial({color:0x6b2844,transparent:true,opacity:.21,depthWrite:false});
 function shadow(p,x,y,z,w,d){
   const g=grp(p,x,y,z);
   for(const k of [.74,1]){const o=mesh(g,new T.CircleGeometry(1,36),shade);o.rotation.x=-Math.PI/2;o.scale.set(w*k,d*k,1)}
   return g;
 }
 // Sunny soda shop. Rounded booth back, window, awning and gingham cloth.
 box(scene,0x96e0ed,0,2.3,-4.12,18,9,.12);
 for(let i=0;i<14;i++) ball(scene,i%2?0x77c59a:0x62b197,-5+i*.78,.9+.29*Math.sin(i*5),-3.87,.78,.58,.23);
 for(const x of [-3.4,-.58,2.4]){
   box(scene,cream,x,2.2,-3.58,.13,5,.16);
   for(let i=0;i<2;i++)box(scene,shine,x+1+i*.20,2.03,-3.95,.07+i*.055,1.36,.02).rotation.z=-.52;
 }
 box(scene,0x954d39,0,.46,-3.39,12,.21,.58);
 box(scene,0x359690,0,.02,-2.66,11,1.48,.69);
 for(let i=0;i<13;i++)ball(scene,0x51bcb1,-4.8+i*.8,.47,-2.53,.49,.59,.34);
 for(let i=0;i<15;i++){
   const x=(i-7)*.68,c=i%2?cream:0xf06355;
   box(scene,c,x,3.55,-3.09,.682,1.7,.43);
   ball(scene,c,x,2.71,-3.09,.34,.28,.22);
 }
 box(scene,0x9c543c,0,-.31,.72,11,.59,5.37);
 box(scene,0xf3ad64,0,-.11,.72,11,.18,5.43);
 box(scene,cream,0,-.04,.70,11,.06,5.34);
 for(let j=0;j<7;j++)for(let i=0;i<12;i++){
   const col=j%2?(i%2?0xf5c19a:0xffdaac):(i%2?0xffdaac:0xffedca);
   box(scene,col,-4.4+i*.80,-.009,-1.53+j*.80,.801,.018,.801);
 }
 box(scene,0xf9955f,0,-.28,3.49,10,.42,.21);
 box(scene,cream,0,-.084,3.5,10,.068,.24);
 box(scene,0xfcc263,0,-.47,3.5,10,.061,.24);
 for(let i=0;i<20;i++)ball(scene,cream,-4+i*.45,-.29,3.62,.04,.045,.022);
 // Condiments on the far corner, kept behind the play line.
 function drink(x,z,c) {
   const g=grp(scene,x,0,z);shadow(g,.04,.012,.03,.40,.32);
   disk(g,c,0,.47,0,.34,.94,.26);ring(g,cream,0,.94,0,.335,.046);
   disk(g,0x85473d,0,.932,0,.293,.01);
   for(let i=0;i<3;i++)box(g,cream,0,.22+i*.11,.298,.33,.038,.055);
   const straw=disk(g,red,.07,1.17,0,.038,.61);straw.rotation.z=-.29;
   ball(g,cream,.16,1.46,0,.04);
 }
 drink(-3.66,-1.57,0x177c8f);
 for(let i=0;i<3;i++)disk(scene,i===1?0x1a7890:cream,-1.91,.071+i*.13,-1.39,.49,.12,.43);
 for(let i=0;i<3;i++)ball(scene,[red,0xff8b32,red][i],-2.2+i*.29,.49,-1.41,.17);
 const plate=grp(scene),blue=silk(0x126d98,52);
 shadow(plate,.03,.014,.06,1.09,.91);
 disk(plate,blue,0,.065,0,1.01,.106,.82);
 disk(plate,cream,0,.111,0,.943,.058,.89);
 ring(plate,blue,0,.167,0,.977,.056);
 ring(plate,0x47bbc2,0,.143,0,.701,.024);
 disk(plate,0xffcc77,0,.145,0,.372,.009);
 ring(plate,0xffac4d,0,.155,0,.376,.02);
 for(let i=0;i<12;i++)ball(plate,0xff9168,Math.sin(i*tau/12)*.846,.144,Math.cos(i*tau/12)*.846,.033,.011,.033);
 const sc=shadow(scene,0,.012,1.38,1,.61);
 const trolley=grp(scene,0,0,1.38),wheels=[];
 box(trolley,0xb52842,0,.381,0,1.66,.23,.98);
 box(trolley,0xf0524b,0,.5,0,1.75,.22,1.05);
 box(trolley,0xffc962,0,.604,0,1.82,.10,1.07);
 box(trolley,cream,0,.664,0,1.76,.038,1.04);
 for(const x of [-.54,.54])for(const z of [-.426,.426]){
    const g=grp(trolley,x,.241,z);
    disk(g,0x283152,0,0,0,.239,.15).rotation.x=Math.PI/2;
    disk(g,0xffb942,0,0,.085,.143,.042).rotation.x=Math.PI/2;
    ball(g,cream,0,0,.127,.061,.061,.02);
    ball(g,dark,.105,0,.11,.019);
    wheels.push(g);
 }
 for(let i=-1;i<=1;i++)tube(trolley,cream,[[i*.16-.046,.528,.535],[i*.16+.033,.476,.535],[i*.16-.046,.413,.535]],.021);
 const light=ball(trolley,0xa82228,.882,.488,.27,.067,.099,.13);
 const dash=grp(trolley);
 for(let i=0;i<3;i++)ball(dash,shine,-1.02-i*.077,.35+i*.156,.1,.255,.027,.038);
 // Inlaid brake strip, read against the front wheel. No numeric HUD.
 const strip=grp(scene,0,.016,2.18);
 box(strip,0x81403b,-1.29,0,0,4.87,.017,.22);
 box(strip,0x31b999,-1.26,.015,0,.64,.024,.226);
 for(let i=-1;i<=1;i++)box(strip,cream,-1.26+i*.199,.048,0,.045,.02,.2).rotation.y=.31;
 const pointer=mesh(trolley,new T.ConeGeometry(.116,.22,3),red,.54,.16,.669);pointer.rotation.x=1.65;
 // An impatient corgi peeking over the counter.
 const dog=grp(scene,2.64,0,-.49),fur=0xe58432;
 shadow(dog,0,.012,0,1.02,.75);
 ball(dog,fur,0,.26,0,.74,.56,.55);
 const head=grp(dog,0,.91,0);
 ball(head,fur,0,0,0,.96,.855,.768);
 ball(head,cream,0,-.251,.177,.905,.625,.693);
 ball(head,cream,0,.19,.687,.161,.54,.098);
 const eyes=[],brows=[],ears=[],cheeks=[];
 for(const side of [-1,1]){
    const ear=grp(head,side*.607,.52,-.117);ear.rotation.z=-side*.44;
    ball(ear,fur,0,.165,0,.326,.532,.21);
    ball(ear,0x9a433b,0,.217,.083,.238,.387,.17);
    ball(ear,0xee8c76,0,.19,.16,.165,.255,.112);
    ears.push(ear);
    const eye=grp(head,side*.398,.103,.712);
    ball(eye,dark,0,0,0,.102,.139,.077);
    ball(eye,shine,-.026,.052,.066,.037);eyes.push(eye);
    const brow=ball(head,cream,side*.392,.386,.57,.121,.067,.089);brows.push(brow);
    const cheek=ball(head,0xff9876,side*.63,-.047,.614,.144,.061,.086);cheeks.push(cheek);
    ball(dog,cream,side*.56,.153,.515,.274,.173,.273);
    for(let i=0;i<2;i++)ball(dog,bread,side*(.505+.114*i),.15,.786,.016,.045,.016);
    tube(head,dark,[[0,-.135,.88],[.09*side,-.216,.873],[.181*side,-.168,.855]],.024);
 }
 ball(head,dark,0,-.087,.861,.141,.096,.083);
 ball(head,shine,-.05,-.048,.935,.032,.016,.008);
 const tongue=ball(head,0xef6471,0,-.279,.85,.093,.119,.048);
 const shock=ball(head,dark,0,-.266,.845,.092,.118,.077);
 const bow=grp(dog,0,.141,.778);
 for(const side of [-1,1])ball(bow,red,side*.183,0,0,.155,.15,.092).rotation.z=side*.45;
 ball(bow,0xff6d52,0,0,.075,.101);
 // Fluted, glossy jelly with colour gradients across the actual mould surface.
 const jelly=grp(scene),fruit=grp(jelly);
 const profile=[[0,.01],[.47,.01],[.54,.065],[.55,.14],[.429,.701],[.401,.749],[.342,.798],[0,.80]];
 const mould=new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),96);
 const pos=mould.getAttribute('position'),colors=[];
 for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),m=1+.072*Math.cos(10*Math.atan2(x,z));
    pos.setXYZ(i,x*m,y,z*m);
    const value=.62+.34*y+.14*(m-1);
    colors.push(1,value,value);
 }
 mould.setAttribute('color',new T.Float32BufferAttribute(colors,3));mould.computeVertexNormals();
 const sugar=new T.MeshPhongMaterial({color:0xf53458,specular:0xef9c94,shininess:46,vertexColors:true});
 mesh(jelly,mould,sugar);
 for(let i=0;i<10;i++){
    const a=tau*i/10;
    const glint=ball(jelly,shine,Math.sin(a)*.475,.64,Math.cos(a)*.475,.043,.063,.021);
    glint.rotation.y=a;
 }
 for(let i=0;i<7;i++)ball(fruit,cream,.139*Math.cos(i*tau/7),.821,.128*Math.sin(i*tau/7),.12,.109,.127);
 ball(fruit,silk(0xc71438,49),.014,1.027,0,.178,.185,.17);
 ball(fruit,shine,-.043,1.113,.131,.037);
 tube(fruit,0x543132,[[.02,1.13,0],[.074,1.29,0],[.19,1.375,0]],.019);
 ball(fruit,0x297741,.17,1.237,0,.162,.039,.076).rotation.z=.30;
 const face=grp(jelly,0,.398,.515);
 for(const side of [-1,1]){
   ball(face,dark,side*.176,0,-.052,.046,.075,.051);
   ball(face,shine,side*.175,.026,-.004,.014);
   ball(face,0xffc38e,side*.265,-.068,-.083,.066,.031,.038);
 }
 tube(face,dark,[[-.065,-.02,.021],[0,-.075,.025],[.067,-.02,.021]],.016);
 const drop=shadow(scene,0,.027,0,.56,.34);
 const sprinkles=Array.from({length:28},(_,i)=>box(scene,[0xffd047,0x19b3ae,0xe84476,cream][i%4],0,0,0,.065,.152,.05));
 const rays=[-1,1].map(d=>tube(head,shine,[[d*.88,.33,.55],[d*1.12,.55,.55],[d*1.098,.33,.55],[d*1.26,.455,.55]],.038));
 function draw(s) {
   const t=s.t,u=s.age,hit=s.impact&&s.hit,hat=s.impact&&s.hat;
   const shockwave=u>=0?Math.exp(-u*7)*Math.cos(26*u):0;
   const jiggle=reduce?0:Math.sin(t*19)*.027;
   const wobble=clamp(s.air*4,0,1);
   trolley.position.x=sc.position.x=s.cartX;
   for(const w of wheels)w.rotation.z=-s.cartX/.24;
   strip.visible=s.level===0;
   dash.visible=!s.launched&&t>.28;
   light.material=material(s.launched?0xfc3a2e:s.hit?0x44ef96:0xffca54);
   plate.position.x=s.plateX;
   const sy=1-shockwave*.34+(s.launched&&!s.impact?.093:jiggle);
   const sx=1/Math.sqrt(sy);
   jelly.position.set(s.x,s.y+.018,s.z);
   jelly.scale.set(sx,sy,sx);
   jelly.rotation.z=s.impact?.18*shockwave:s.launched?-.27*Math.sin(s.air*5):.077*s.h+jiggle;
   sugar.color.set([0xff385e,0x0cd6ac,0xaa6df5][s.level]);
   fruit.rotation.z=reduce?0:jiggle*2+.083*shockwave;
   drop.position.set(s.x,s.impact&&s.hit?.164:.019,s.z);
   drop.visible=s.launched&&!hat;
   drop.scale.setScalar(1-.19*s.y);
   head.rotation.x=.12-.22*wobble+shockwave*.168;
   head.rotation.y=hat?0:clamp((s.x-2.4)*.063,-.295,.015);
   head.rotation.z=hat?-.125:hit?.07:Math.sin(t*2)*.042;
   head.position.y=.91+(hat?-.082-.11*shockwave:hit?.07*Math.sin(u*11):0);
   tongue.visible=!hat;shock.visible=hat;
   for(const [i,eye] of eyes.entries()){
      eye.scale.y=hit?.17:hat?1.28:1;
      brows[i].position.y=hat?.476:.393;
      ears[i].rotation.z=(i?1:-1)*(-.43+(hit?.13:hat?-.52:.04*Math.sin(t*7)));
      cheeks[i].visible=!hat;rays[i].visible=hat;
   }
   for(const [i,o] of sprinkles.entries()){
      o.visible=(hat||hit)&&u>=0&&u<.82&&(!reduce||i<7);
      if(!o.visible)continue;
      const a=i*2.4,r=.44+u*(.91+(i%5)*.53);
      o.position.set(s.x+Math.sin(a)*r,s.y+.25+u*(2.6+(i%7)*.56)-6*u*u,s.z+Math.cos(a)*r);
      o.rotation.set(a,t*3,a+u*6);
   }
   renderer.render(scene,camera);
 }
 return {draw,renderer};
}
