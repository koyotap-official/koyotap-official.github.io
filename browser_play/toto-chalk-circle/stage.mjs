import * as T from '../../assets/toto-week-20261217/vendor/three.module.js';
import {opacity} from './physics.mjs';
const {cos,sin,PI}=Math,TAU=2*PI;
const clip=x=>Math.min(1,Math.max(0,x)),cream='#fff8db',honey='#ffe185',red='#ff8a80';
const point=(c,r,a)=>({x:c.x+r*cos(a),y:c.y+r*sin(a)});
const mid={x:360,y:530};
function tools(){
 const canvas=document.createElement('canvas'),gl=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});
 if(!gl)return null;
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
 renderer.setSize(864,1152,false);
 const scene=new T.Scene(),camera=new T.OrthographicCamera(0,720,960,0,.1,1600);
 camera.position.z=900;
 const light=new T.DirectionalLight(0xfff9ec,2.55);light.position.set(-130,300,225);
 scene.add(light,new T.HemisphereLight(0xfff9dd,0x97b9af,1.83));
 const stick=new T.Group(),legs=new T.Group();
 scene.add(stick,legs);
 const up=new T.Vector3(0,1,0);
 function rod(parent,r,R,col,metal=.03){
  const mesh=new T.Mesh(new T.CylinderGeometry(r,R,1,32),new T.MeshStandardMaterial({color:col,roughness:metal>.1?.33:.85,metalness:metal}));
  parent.add(mesh);
  return (a,b,color)=>{
   const p=new T.Vector3(...a),q=new T.Vector3(...b),dir=q.clone().sub(p);
   mesh.scale.y=dir.length();mesh.position.lerpVectors(p,q,.5);mesh.quaternion.setFromUnitVectors(up,dir.normalize());
   if(color)mesh.material.color.setHex(color)
  }
 }
 const body=rod(stick,13,13,0xfff8e0),tip=rod(stick,13,6,0xfffbed),cap=rod(stick,12,13,0xfffbed);
 const fixed=rod(legs,9,8,0xadc1cf,.54),swing=rod(legs,9,8,0xffbd39,.24),pin=rod(legs,8,1,0xbfc4cf,.47),lead=rod(legs,8,6,0xff897c);
 const hinge=rod(legs,24,24,0x255582,.23),screw=rod(legs,11,11,0xffb927,.37),handle=rod(legs,11,12,0x1b4c78,.17);
 return (ctx,p,c,gold,angle)=>{
  stick.visible=!c;legs.visible=!!c;
  if(!c){
   const tone=gold?0xffbb25:0xfff8e1,dx=100*cos(angle),dy=-100*sin(angle);
   const along=t=>[p.x+dx*t,960-p.y+dy*t,6+58*t];
   tip(along(0),along(.15),tone);body(along(.15),along(.98),tone);cap(along(.98),along(1),gold?0xffe864:0xfffef5)
  }else{
   const pt=(u,z)=>[c.x+(p.x-c.x)*u,960-c.y+(c.y-p.y)*u,z];
   const h=pt(.5,202);
   fixed(pt(.05,20),h);pin(pt(0,1),pt(.05,20));swing(pt(.93,28),h);lead(pt(1,1),pt(.93,28));
   hinge(pt(.5,190),pt(.5,218));screw(pt(.5,218),pt(.5,225));handle(h,[h[0],h[1]+50,225])
  }
  renderer.render(scene,camera);ctx.save();ctx.shadowColor='#001609a6';ctx.shadowBlur=9;ctx.shadowOffsetX=8;ctx.shadowOffsetY=12;ctx.drawImage(canvas,0,0,720,960);ctx.restore()
 }
}
function segment(c,a,b,tone,w){
 c.strokeStyle=tone;c.lineWidth=w;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()
}
function arc(c,p,r,from,to,tone,w){
 c.beginPath();c.lineWidth=w;c.strokeStyle=tone;c.arc(p.x,p.y,r,from,to);c.stroke()
}
function stroke(c,path,limit,t,gold,show){
 const tip=path[limit];if(!tip)return;
 for(let i=1;i<=limit;i++){
  const p=path[i],q=path[i-1],fade=show?1:opacity(p,tip,t,gold);
  if(!fade)continue;
  c.globalAlpha=fade*.22;segment(c,q,p,gold?'#ffcb47':'#e7f4fe',11+1.7*sin(i));
  c.globalAlpha=fade*.91;segment(c,q,p,gold?'#ffdf69':'#fffef7',6+sin(i*8.73));
  c.fillStyle=gold?'#ba831c':'#285240';
  for(let j=0;j<5;j++){
   const f=(j+.5)/5;
   c.globalAlpha=fade*.43;c.fillRect(q.x+(p.x-q.x)*f+3*cos(i*21+j*9),q.y+(p.y-q.y)*f+3*sin(i+j*17),1.15,1.3)
  }
 }
 c.globalAlpha=1
}
function dust(c,p,t,gold){
 c.save();c.fillStyle=gold?honey:cream;
 for(let i=0;i<23;i++){
  let age=(t*1.6+i*.236)%1;
  c.globalAlpha=(1-age)*.77;c.fillRect(p.x+sin(i*234)*age*57,p.y+age*age*65-age*48*cos(i*72),1+(i%3),2.2)
 }
 c.restore()
}
function text(c,s,x,y,max,size,color,weight=850){
 c.save();c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.shadowColor='#10281c';c.shadowOffsetY=3;
 const font=z=>weight+' '+z+'px "Hiragino Maru Gothic ProN","Yu Gothic",Meiryo,"Malgun Gothic",system-ui,sans-serif';
 c.font=font(size);
 if(c.measureText(s).width>max)c.font=font(Math.max(30,size*max/c.measureText(s).width));
 c.fillText(s,x,y,max);c.restore()
}
function feedback(c,r,f){
 const p=r.mark;
 c.save();c.globalAlpha=clip(f*4);
 if(r.outcome==='perfect'){
  for(let k=0;k<12;k++){
   const a=k*TAU/12,q=point(r.center,r.radius+27+f*17,a);
   segment(c,q,point(q,k%2?10:19,a),honey,6)
  }
  arc(c,r.center,37,0,TAU*f,red,6);arc(c,r.center,25,0,TAU*f,red,4)
 }else{
  const h=Math.min(47,Math.max(26,r.radius*.16));
  arc(c,p,h,-1.89,-1.89+TAU*1.11*f,red,6);
  if(r.outcome==='open'){c.setLineDash([4,11]);segment(c,p,r.path[0],red,4);c.setLineDash([])}
  if(f>.5){
   const a=p.x>360?2.65:.5,b=point(p,h+44,a),e=point(p,h+9,a);
   segment(c,b,e,red,6);for(const d of [-.63,.63])segment(c,e,point(e,16,a+d),red,5)
  }
 }
 c.restore()
}
export function makeStage(board){
 const mesh=tools();
 return function paint(c,w,h,l,{mode=false,path=[],elapsed=0,r=null,judgeTime=-1,quiet=false,keyboard=null,demo=false}){
  c.save();c.scale(w/720,h/960);c.drawImage(board,0,0,720,960);c.lineCap='round';c.lineJoin='round';
  const visible=judgeTime>=0,marked=visible&&(quiet||judgeTime>=1.1),tone=mode?honey:cream;
  if(c.canvas?.id!=='desk'){
  if(marked){
   text(c,l[r.outcome],260,66,416,43,cream);
   text(c,l.round,138,135,185,32,honey);text(c,r.score.toFixed(1)+'%',350,130,212,64,honey,950)
  }else{
   const title=mode?l.gold:l.title,hint=mode?l.goldHint:l.hint;
   text(c,title,252,69,416,49,honey);
   text(c,hint,253,130,428,33,cream,720);
   segment(c,{x:87,y:99},{x:422,y:94},'#ffc252b0',3)
  }
  }
  const implement=(p,center=null)=>{
   const a=-.76+sin(elapsed*3)*.07;
   if(mesh)mesh(c,p,center,mode,a);
   else{
    if(center){segment(c,center,p,honey,12);arc(c,center,9,0,TAU,red,12)}
    else segment(c,p,point(p,91,a),tone,18)
   }
  };
  const idx=path.length-1;
  if(demo){
   const start=-PI*.91,u=quiet?.68:Math.min(1,(elapsed%3.1)/1.9),a=start+u*PI*.92;
   c.save();c.globalAlpha=quiet?.8:clip((3.1-elapsed%3.1)*2);
   c.setLineDash([5,15]);arc(c,mid,217,start,a,tone,5);c.setLineDash([]);
   const tip=point(mid,217,a);implement(tip);if(!quiet&&u<1)dust(c,tip,elapsed,mode);
   c.restore()
  }else if(idx>=0){
   stroke(c,path,idx,elapsed,mode,visible);
   if(!visible){
    const tip=path[idx];
    if(!mode){arc(c,path[0],12,0,TAU,'#ffd372',3)}
    if(!quiet&&elapsed-tip.t<.17)dust(c,tip,elapsed,mode);implement(tip)
   }else{
    const u=quiet?1:clip(judgeTime/1.06),start=-PI*.5,a=start+TAU*(u*u*(3-2*u));
    c.save();c.beginPath();c.rect(17,180,686,704);c.clip();
    c.setLineDash([12,13]);arc(c,r.center,r.radius,start,a,mode?'#ffffffad':'#ffd57cd9',4);c.setLineDash([]);
    if(!marked)implement(point(r.center,r.radius,a),r.center);
    if(marked)feedback(c,r,quiet?1:clip((judgeTime-1.1)/.26));
    c.restore()
   }
  }
  if(keyboard&&!visible)arc(c,keyboard,9,0,TAU,honey,4);
  c.restore()
 }
}
