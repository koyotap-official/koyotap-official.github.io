import {tau,clamp,ideal,guard,dx,dy} from './play.mjs?v=20261229-3d';
function shear(c,x,y,ang,open,s=1){
 c.save();c.translate(x,y);c.rotate(ang);c.scale(s,s);
 c.lineJoin='round';c.lineCap='round';c.shadowColor='#3e201f63';c.shadowBlur=8;c.shadowOffsetY=5;
 for(const sign of [-1,1]){
  c.save();c.rotate(open*sign*.205);c.scale(1,sign);
  const chrome=c.createLinearGradient(0,-5,0,18);
  ['#b5ccd1','#fff','#677b88','#dbe4e6','#fff'].forEach((a,i)=>chrome.addColorStop(i/4,a));
  c.fillStyle=chrome;c.lineWidth=3;c.strokeStyle='#40484b';c.beginPath();c.moveTo(136,0);
  c.bezierCurveTo(131,10,36,17,5,14);c.bezierCurveTo(-28,13,-36,-18,-61,-15);
  c.lineTo(-68,-29);c.quadraticCurveTo(-30,-36,2,-5);c.closePath();c.stroke();c.fill();
  c.shadowColor='transparent';c.beginPath();c.moveTo(5,0);c.lineTo(130,0);
  c.strokeStyle='white';c.lineWidth=3;c.stroke();
  c.beginPath();c.ellipse(-73,-25,33,24,.3,0,tau);
  c.lineWidth=16;c.strokeStyle='#08484b';c.stroke();c.lineWidth=11;c.strokeStyle='#10a59f';c.stroke();
  c.beginPath();c.ellipse(-73,-25,33,24,.3,Math.PI*.86,1.75*Math.PI);c.lineWidth=3;c.strokeStyle='#b6fff9';c.stroke();c.restore()
 }
 c.shadowColor='transparent';const screw=c.createRadialGradient(-3,-4,1,0,0,12);
 screw.addColorStop(0,'#fff9ea');screw.addColorStop(.55,'#dbc08c');screw.addColorStop(1,'#68513e');
 c.beginPath();c.arc(0,0,12,0,tau);c.strokeStyle='#392c20';c.lineWidth=3;c.stroke();c.fillStyle=screw;c.fill();c.restore()
}
function guide(c,r,off=0) {
 c.save();c.setLineDash([20,18]);c.lineDashOffset=off;c.lineCap='round';
 c.beginPath();c.arc(0,0,r,0,tau);
 c.lineWidth=11;c.strokeStyle='#59301c76';c.stroke();
 c.lineWidth=6.6;c.strokeStyle='#fffefa';c.stroke();c.restore()
}
function path(c,x,y,X,Y,colour){
 c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);
 c.strokeStyle='#38231892';c.lineWidth=13;c.stroke();c.strokeStyle=colour;c.lineWidth=7;c.stroke()
}
function sparkle(c,x,y,size){
 c.save();c.translate(x,y);c.scale(size,size);c.beginPath();c.moveTo(0,-1);
 for(let i=0;i<4;i++){c.quadraticCurveTo(.09,-.09,1,0);c.rotate(Math.PI*.5)}
 c.fillStyle='#fffbd5';c.fill();c.restore()
}
// Put the working part of the blades at the finger, tangent to the coat.
// Rotating around the head also keeps the handle out of the puppy's eyes.
function snipAt(c,x,y,a,open,scale=.83){
 const d=65*scale;
 shear(c,x-Math.cos(a)*d,y-Math.sin(a)*d,a,open,scale)
}
export function tools(c,coat,s){
 const {o,time,drag,score,hit,still}=s;
 c.clearRect(0,0,1024,1184);c.save();c.translate(512,512);
 const t=still?0:time*.001;
 if(coat.breed&&!still&&!drag&&!score&&time-s.clockStart<1150){
  const f=clamp((time-s.clockStart)/1150);
  c.save();c.shadowBlur=9;c.shadowColor='#f3a23b';
  for(let i=0;i<14;i++){
   const a=i*tau/14+.22*f,r=360+f*(104+20*Math.sin(i*3.5));
   sparkle(c,r*Math.cos(a),r*Math.sin(a),(16+12*(i%2))*Math.sin(Math.PI*f))
  }
  c.restore()
 }
 if(score){
  if(s.guide){
   guide(c,score.mean);
   const i=score.worst;
   if(score.score<95){
    const v=coat.r[i];path(c,dx[i]*score.mean,dy[i]*score.mean,dx[i]*v,dy[i]*v,'#ef6448');
    c.beginPath();c.arc(dx[i]*v,dy[i]*v,12,0,tau);c.fillStyle='#eb5a42';c.fill();c.strokeStyle='#fff';c.lineWidth=5;c.stroke()
   }
  }
  if(!still&&(time-s.doneAt)<2250){
   const k=clamp((time-s.doneAt)/2250);
   for(let i=0;i<13;i++){
    const a=tau*i/13+.24*k,r=363+54*Math.sin(4*i)+58*k;
    sparkle(c,Math.cos(a)*r,Math.sin(a)*r,(19+9*Math.sin(i+t*12))*Math.sin(Math.PI*k)**.6)
   }
  }
  c.restore();return
 }
 c.save();c.translate(o.x,o.y);c.rotate(o.a);guide(c,ideal);
 if(!drag&&!coat.changed&&time-s.clockStart>(still?0:700)){
  const side=coat.recipe===1?-1:1;
  c.scale(side,1);
  const p=still?.5:clamp((((time-s.clockStart-700)*.001)%2.85-.27)/1.8);
  const a=-.59+1.13*p*p*(3-2*p);
  const r=ideal+18;
  snipAt(c,r*Math.cos(a),r*Math.sin(a),a+Math.PI/2,.49+.46*Math.sin(19*t),.91)
 }
 c.restore();
 if(drag){
  const {x,y}=drag.p,vx=x-o.x,vy=y-o.y;
  const safe=Math.hypot(vx,vy)>=guard;
  const a=Math.atan2(vy,vx)+Math.PI/2;
  const open=still?.44:.51+.48*Math.cos((time-drag.started)*.038);
  if(!safe)c.globalAlpha=.46;
  snipAt(c,x,y,a,safe?open:0);
  c.globalAlpha=1;
 }
 if(hit&&!still&&time-hit.when<225){
  const f=(time-hit.when)/225;c.globalAlpha=1-f*f;
  const pt=hit.removed[Math.floor(hit.removed.length/2)];
  c.translate(hit.o.x,hit.o.y);c.rotate(hit.o.a);
  for(let i=0;i<4;i++){
   const z=(i+.5)*Math.PI/2;const d=13+31*f;
   sparkle(c,dx[pt.i]*pt.fresh+Math.cos(z)*d,dy[pt.i]*pt.fresh+Math.sin(z)*d,10-f*7)
  }
 }
 c.restore()
}
