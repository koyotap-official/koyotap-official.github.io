'use strict';
(()=>{
const tau=2*Math.PI,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
function disk(c,x,y,r,color,ratio=1){c.beginPath();c.ellipse(x,y,r,r*ratio,0,0,tau);c.fillStyle=color;c.fill()}
function line(c,x,y,u,v,w,col){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function type(c,txt,x,y,z,color='#fff'){c.save();c.font='1000 '+z+'px "Arial","Yu Gothic UI",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.shadowColor='#061c34bd';c.shadowBlur=6;c.shadowOffsetY=2;c.lineWidth=Math.max(1,z/13);c.strokeStyle='#12243566';c.strokeText(txt,x,y,348);c.fillText(txt,x,y,348);c.restore()}
function strip(c,y,b,a,d){let g=c.createLinearGradient(0,y,0,b);g.addColorStop(0,a);g.addColorStop(1,d);c.fillStyle=g;c.fillRect(0,y,390,b-y)}
let field,lastH;
function court(h,img){
 if(field&&lastH===h)return field;
 lastH=h;let can=field=document.createElement('canvas');can.width=780;can.height=Math.round(h*2);let c=can.getContext('2d');c.scale(2,2);let base=h*.363,n=h*.485;
 c.drawImage(img,0,0,390,base+1);strip(c,0,h*.18,'#081d4590','#12243100');strip(c,base,h,'#db8059','#b94f28');
 let seed=7;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 for(let i=0;i<47000;i++){
   let x=rand()*390,y=lerp(base,h,rand()),sz=rand()*.8+.18;
   c.fillStyle=i%2?'#ffd29936':'#53231e42';c.fillRect(x,y,sz*1.8,sz*.9)
 }
 // Rough clay swept by the court brush, and lateral sun shadows.
 for(let i=0;i<150;i++){let x=rand()*390,y=lerp(base,h,rand());line(c,x,y,x+rand()*160-80,y+rand()*3-1.5,rand()*1.7,'#ffcd9f1b')}
 const near=h*.98,far=h*.39;
 for(let k of [-1,1])for(let i of [0,1]){
    let a=195+k*(i?122:94),d=195+k*(i?737:570);c.beginPath();c.moveTo(a,far);c.lineTo(d,near);c.lineTo(d+k*9,near);c.lineTo(a+k*1.8,far);c.fillStyle='#fff8e7';c.fill()
 }
 line(c,73,far,317,far,2,'#fff9ef');line(c,63,.425*h,327,.425*h,2,'#fff4da');line(c,195,.425*h,195,h*.64,2.9,'#fff7e9');line(c,0,.64*h,390,.64*h,4,'#fffdfa');line(c,0,n+9,390,n+15,7,'#68292061');
 for(let i=0;i<110;i++){let x=rand()*150-40;disk(c,i%2?x:390-x,n+h*.045+rand()*h*.13,5+rand()*26,'#351b2a10',.34)}
 // Ball basket and wheels. The live ball is drawn in front of the throat.
 let y=h*.379;c.fillStyle='#0d2430';c.fillRect(181,y-20,28,21);disk(c,182,y,4,'#15141b');disk(c,207,y,4,'#191721');c.fillStyle='#a9bdd2';c.fillRect(179,y-32,32,13);
 for(let i=0;i<11;i++)disk(c,183+(i%5)*5.9+(i>=5?1:0),y-23-(i%2)-5*Math.floor(i/5),3.1,'#e6f343');
 for(let i=0;i<7;i++)line(c,180+i*5,y-32,182+i*4.4,y-20,1,'#303c49b0');
 line(c,178,y-32,212,y-32,2,'#161e28');disk(c,195,y-10,8,'#869392');disk(c,195,y-10,6,'#071223');
 c.fillStyle='#321a151f';c.fillRect(0,n-.078*h,390,.078*h);
 for(let x=1;x<390;x+=5)line(c,x,n-.078*h,x,n,1,'#130f18c7');
 let top=x=>h*(.41-.010*((x-195)/195)**2);
 for(let dy=3;dy<n-top(0);dy+=4.8){let yy=top(0)+dy;if(yy>n)break;c.beginPath();c.moveTo(0,yy);c.quadraticCurveTo(195,Math.min(n,yy+h*.02),390,yy);c.strokeStyle='#201820cc';c.lineWidth=.92;c.stroke()}
 c.beginPath();c.moveTo(0,top(0));c.quadraticCurveTo(195,h*.42,390,top(0));c.strokeStyle='#633825';c.lineWidth=7;c.stroke();c.strokeStyle='#fff8ee';c.lineWidth=5.3;c.stroke();
 line(c,195,n,195,top(195),3.6,'#ffedd2');line(c,0,n,390,n,2,'#3b2217');strip(c,h*.81,h,'#300e1400','#1a0c1d70');return can
}
let orb;
function ball(c,x,y,r,t){
 if(!orb){let a=orb=document.createElement('canvas');a.width=a.height=196;let d=a.getContext('2d');let g=d.createRadialGradient(67,50,6,98,98,93);g.addColorStop(0,'#fffda1');g.addColorStop(.43,'#f3fa16');g.addColorStop(.76,'#c3dc08');g.addColorStop(1,'#6c7a00');
 disk(d,98,98,91,g);
 for(let i=0;i<2700;i++){let ang=i*2.4001,n=93*Math.sqrt(i/2700);let u=98+n*Math.cos(ang),v=98+n*Math.sin(ang);line(d,u,v,u+3*Math.cos(17*i),v+4*Math.sin(17*i),.84,i%3?'#fbfe8059':'#345a003d')}}
 c.save();c.translate(x,y);c.scale(r/91,r/91);c.shadowBlur=6;c.shadowColor='#19260ca6';c.drawImage(orb,-98,-98);c.shadowBlur=0;c.rotate(t);c.beginPath();c.arc(0,0,90,0,tau);c.clip();for(let k of [-1,1]){c.beginPath();c.moveTo(-96,k*7);c.bezierCurveTo(-30,-k*19,-33,125*k,98,k*2);c.lineWidth=10;c.strokeStyle='#91a25285';c.stroke();c.lineWidth=6.7;c.strokeStyle='#fffee7';c.stroke()}c.restore()
}
function flare(c,x,y,v,strong){
 c.save();c.globalAlpha=clamp(1-v);c.globalCompositeOperation='lighter';c.lineWidth=4;c.strokeStyle=strong?'#ffbc27':'#b0e2ff';c.beginPath();c.ellipse(x,y,15+v*67,8+v*31,-.4,.15+v,5+v);c.stroke();
 for(let k=0;k<14;k++){let a=k*2.4,u=33+(k%4)*8+v*60,X=x+u*Math.cos(a),Y=y+u*Math.sin(a)*.8;let z=1+(k%4);line(c,X-z,Y,X+z,Y,1.5,'#ffda65');line(c,X,Y-z*1.6,X,Y+z*1.6,1.5,'#ffffba')}c.restore()
}
function dots(c,s,x,y){
 for(let i=0;i<8;i++){let a=x-84+i*24,k=s.hits[i]?.kind;disk(c,a,y,8.4,'#08243999');c.beginPath();c.arc(a,y,6.2,0,tau);c.strokeStyle='#fff';c.lineWidth=1.5;c.stroke();
 if(k>=3)disk(c,a,y,5.4,k===4?'#ffed48':'white');else if(k!=null){for(let j of [-1,1])line(c,a-3.3,y+j*3.3,a+3.3,y-j*3.3,2,'#ffaba3')}
 else if(s.i===i)disk(c,a,y,2.5,'white')}
}
window.scene=function(c,s,w,h,img,L,time,opt){
 const T=Sim.text[L],a=s.i,t=s.t/Sim.beats[a],D=s.t-Sim.beats[a],shot=s.shot,lift=opt.reduce?0:1,ry=h*.733,R=Sim.r*w;
 c.save();c.drawImage(court(h,img),0,0,w,h);
 if(s.done){
  strip(c,0,h,'#04243275','#021b28f5');let room=opt.room-opt.safe,cy=opt.safe;let rad=Math.min(88,room*.185);
  type(c,Sim.scoreName(s,L),195,cy+room*.125,Math.min(27,room*.10),'#fff7db');
  type(c,s.score+' '+T.pts,195,cy+room*.29,Math.min(64,room*.235),'#ffef62');
  let Y=cy+room*.623;paintRacket(c,195,Y,rad,-.79,0,0);
  for(let i=0;i<s.hits.length;i++){let hit=s.hits[i],x=195+clamp(hit.delta,-1.52,1.52)*rad,y=Y+(hit.vertical+(i%3-1)*.056)*rad;
    disk(c,x,y,7.5,'#092533bc');if(!hit.kind){line(c,x-4,y-4,x+4,y+4,2,'#ffb7a0');line(c,x-4,y+4,x+4,y-4,2,'#ffb7a0')}else disk(c,x,y,5.7,hit.kind===4?'#ffec3d':hit.kind===3?'#ceffff':'#ff7349')}
  type(c,T.hits+' '+s.success+'/8    '+T.sweet+' '+s.sweet+T.unit,195,cy+room*.906,Math.min(22,room*.088));c.restore();return
 }
 let gap=opt.safe+Math.min(43,h*.073);type(c,s.success+' '+T.count,195,gap,Math.min(37,.079*h));dots(c,s,195,gap+Math.min(37,h*.07));
 let kick=shot&&shot.kind?clamp(1-D/29):0;
 let x=s.x*w,y=ry+(!s.started?Math.sin(time*3)*4*lift:0)+kick*9;
 let step=clamp(t),ix=Sim.aim(a)*w,vy=[.03,-.16,.09,.18,-.07,.12,-.05,.03][a];
 let bx,by,br,shad,ground;
 if(!s.started){
   bx=x-17;by=y-R*1.3-16-Math.abs(Math.sin(time*2.5))*h*.057*lift;br=24;
 }else if(!shot){
   let p=step;bx=lerp(195,ix,p*(1.34-.34*p));by=lerp(h*.379-10,ry+vy*R,p)-h*.295*p*(1-p)*3;br=7+17*step*step;
   ground=lerp(h*.4,ry+R*.99,step);shad=br*.91;

 }else if(shot.kind===0){bx=ix+(ix-195)*D*.015;by=ry+vy*R+D*8;br=24+D*.76}
 else{
   let p=clamp((D-6)/51),extra=clamp((D-57)/46),net=shot.kind===1;
   let tx=net?195+clamp(shot.land*196,-165,165):195+shot.land*190,ty=net?h*.475:h*(.43-.034*shot.range);
   bx=lerp(ix,tx,1-(1-p)**2)+(net?0:extra*(tx-195)*.3);
   by=lerp(ry+vy*R,ty,p)-h*.93*p*(1-p)+(net?extra*h*.075:-extra*(1-extra)*h*.285);br=6+(1-p)**2*18;
   ground=lerp(ry+R,ty+7,p)+(net?.07:-.02)*h*extra;shad=br*.9;
 }
 if(shad)disk(c,bx,ground,shad,'#2916127b',.29);
 if(s.started&&(!shot||shot.kind&&D<57)){
   c.save();c.globalAlpha=.58;let dir=shot?-1:1;
   for(let j=1;j<=7;j++)disk(c,bx-(bx-195)*j*.018*dir,by-j*br*.47*dir*(shot?D<29?1:-.4:t>.32?1:-.35),br*(1-j*.1),'#fff56731');c.restore()
 }
 const turn=clamp(s.v*.27+(s.x-.5)*1.35,-1,1);
 paintRacket(c,x,y,R,-.36+(s.x-.5)*.29+lift*(turn*.11-kick*.2),kick,turn);
   if(!shot&&s.started&&t>.08){c.save();c.globalAlpha=clamp(t*4)*.93;disk(c,ix,ry+vy*R,12,'#34240e66');c.beginPath();c.arc(ix,ry+vy*R,11+22*(1-step),0,tau);c.lineWidth=5;c.strokeStyle='#203038b8';c.stroke();c.lineWidth=2.6;c.strokeStyle='#ffec65';c.stroke();disk(c,ix,ry+vy*R,4,'#fff988');c.restore()}
 if(!shot||D<88)ball(c,bx,by,br,time*6);
 if(shot&&shot.kind&&D<42&&lift)flare(c,ix,ry+vy*R,D/42,shot.kind===4);
 if(shot&&D>=57&&D<96&&shot.kind>=2)flare(c,bx,h*.406,(D-57)/39,shot.kind===4);
 if(shot&&D>5){let z=Math.min(1,(D-5)/12);c.globalAlpha=clamp((122-D)/22)*z;type(c,T.types[shot.kind],195,h*.53,Math.min(38,h*.074)*(1+.09*Math.sin(z*Math.PI)),shot.kind===4?'#fff363':shot.kind===3?'white':'#ffd5bd')}
 if(!s.started){
   strip(c,h*.815,h,'#1e182400','#10192dbb');type(c,T.hint,195,h*.902,22);
   let mid=195+Math.sin(3*time)*18*lift;line(c,137,h*.951,253,h*.951,2,'#fff9');for(let j of [-1,1]){type(c,j<0?'‹':'›',195+j*62,h*.948,36)}disk(c,mid,h*.951,12,'#fff9');disk(c,mid,h*.951,7,'white')
 }
 c.restore()
};
})();
