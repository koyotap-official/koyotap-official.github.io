'use strict';
(()=>{
const tau=2*Math.PI,cos=Math.cos,sin=Math.sin,green='#034e50',ivory='#fff8de';
let floor,tufts=[],endState,at;
function rng(n){return ()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296}}
function stamp(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;return a}
function oval(c,x,y,a,b,color,r=0){c.beginPath();c.ellipse(x,y,a,b,r,0,tau);c.fillStyle=color;c.fill()}
function makeFloor(img){
 let art=stamp(780,1388),c=art.getContext('2d',{willReadFrequently:true}),src=window.roomImage;
 c.drawImage(img,0,0,780,1388);c.scale(2,2);
 if(src?.naturalWidth){
  function decor(path,x,y,w,h,px,py,pw,ph){
   c.save();let line=new Path2D(path);c.shadowColor='#3b230c88';c.shadowOffsetY=15;c.shadowOffsetX=-6;c.shadowBlur=25;c.fillStyle='#ad7137';c.fill(line);c.shadowColor='transparent';c.clip(line);c.drawImage(src,x,y,w,h,px,py,pw,ph);c.restore()
  }
  decor('M0 219 Q50 266 53 328 Q58 385 31 430 L32 459 Q28 476 15 469 L11 457 L0 470Z',0,523,134,627,0,217,55.5,260);
  decor('M390 0 L328 0 Q321 89 329 161 Q333 200 342 234 L356 314 Q357 325 369 325 L370 337 Q383 352 387 325 H390Z',798,125,143,710,319,-2,72,350)
 }
 c.save();c.shadowColor='#3620006b';c.shadowBlur=20;c.shadowOffsetY=14;oval(c,7,58,43,47,'#ece3ce');c.shadowColor='transparent';oval(c,7,58,39,42,'#594727');
 let random=rng(411);
 for(let i=0;i<23;i++){
  c.save();let r=i*2.36,len=24+random()*22;c.translate(6+cos(r)*24,55+sin(r)*27);c.rotate(r);
  let grad=c.createLinearGradient(0,-12,0,13);grad.addColorStop(0,'#3a5319');grad.addColorStop(.45,'#647927');grad.addColorStop(.53,'#9bae38');grad.addColorStop(1,'#466021');
  c.shadowColor='#1f240880';c.shadowBlur=11;c.shadowOffsetY=6;c.fillStyle=grad;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(0,-15,len*.6,-13,len,0);c.bezierCurveTo(len*.45,15,1,13,0,0);c.fill();c.restore()
 }
 c.restore();return art
}
function makeDust(d){
 let art=stamp(168,168),c=art.getContext('2d',{willReadFrequently:true}),random=rng(d.seed*3061);
 c.scale(3,3);c.translate(28,28);c.rotate(random()*tau);
 if(d.crumb){
   for(let i=0;i<6;i++){
    let x=i===0?0:random()*24-12,y=i===0?0:random()*19-9,r=i===0?6.4:1.3+random()*2.25;
    c.save();c.translate(x,y);c.rotate(random()*tau);
    c.shadowColor='#6d3d11a6';c.shadowBlur=4;c.shadowOffsetY=3;
    c.beginPath();c.moveTo(-r,r*.25);c.lineTo(-r*.47,-r);c.lineTo(r*.53,-r*.8);
    c.quadraticCurveTo(r*1.3,-r*.4,r*.9,r*.56);c.lineTo(r*.17,r);c.closePath();
    c.fillStyle='#aa5417';c.strokeStyle='#954817';c.lineWidth=.62;c.stroke();c.fill();
    c.shadowColor='transparent';oval(c,-.09*r,-r*.21,r*.82,r*.64,'#ffd26b',.5);
    for(let j=0;j<6;j++)oval(c,(random()-.5)*r,(random()-.5)*r-.9,.14*r,.15*r,j%2?'#fff5c5':'#db7a20');
    c.restore()
   }
 }else if(d.hair){
   c.beginPath();let type=(d.seed*7)%4;
   if(type===0){c.moveTo(-21,5);c.bezierCurveTo(-11,5+random()*22,21,9+random()*4,15,-7);c.bezierCurveTo(10,-20,-11,-12,-5,-4)}
   if(type===1){c.moveTo(-24,-8);c.bezierCurveTo(-2,-17,-19,18,24,5)}
   if(type===2){c.moveTo(-18,-9);c.bezierCurveTo(-11,12,11,13,20,-7)}
   if(type===3){c.moveTo(-21,2);c.bezierCurveTo(0,12,2,-13,22,-7)}
   c.strokeStyle='#562f1b47';c.lineWidth=1.9;c.stroke();c.lineWidth=.84;c.strokeStyle='#332425';c.stroke()
 }else{
   let size=.67+random()*.57;c.scale(size,size);
   let g=c.createRadialGradient(0,1,.1,0,1,12);g.addColorStop(0,'#5e5047');g.addColorStop(.62,'#938980d8');g.addColorStop(1,'#958d8500');oval(c,0,1,14,12,g);
   for(let j=0;j<165;j++){
    let r=random()*tau,l=Math.sqrt(random()),x=cos(r)*l*9,y=sin(r)*l*8;
    c.strokeStyle=['#624c3c8c','#4c46448e','#f9f5e59b','#fff8ebba','#7b7473c4'][j%5];c.lineWidth=.25+random()*.67;
    c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x-9+random()*16,y+8-random()*16,x-6+random()*12,y+random()*9-6,x+random()*11-5,y+random()*10-5);c.stroke()
   }
 }
 return art
}
function showDust(c,d,s){
 let age=d.at<0?0:(s.t-d.at)/17;
 if(age>=1)return;
 let t=tufts[d.seed]??(tufts[d.seed]=makeDust(d));
 let x=d.x+(s.x+.76*(d.side||0)-d.x)*age,y=d.y+(s.y+.75*(d.edge||0)-d.y)*age;
 c.save();c.translate(x,y);c.rotate(age*1.2);c.scale(1-age*.88,1-age*.88);
 if(!d.hair&&!d.crumb)oval(c,-2,4,10,7,'#6a401d40');
 c.drawImage(t,-28,-28,56,56);c.restore()
}
function sparkle(c,x,y,z){
 c.beginPath();c.moveTo(x,y-z);c.quadraticCurveTo(x,y,x+z*.76,y);c.quadraticCurveTo(x,y,x,y+z);c.quadraticCurveTo(x,y,x-z*.76,y);c.quadraticCurveTo(x,y,x,y-z);c.fillStyle='#ffffeb';c.shadowColor='#fff7a5';c.shadowBlur=3;c.fill();c.shadowBlur=0
}
function pill(c,x,y,w,h,color=green){
 c.save();c.fillStyle=color;c.shadowColor='#361f144f';c.shadowBlur=9;c.shadowOffsetY=4;c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,h*.5);c.fill();c.shadowColor='transparent';c.strokeStyle='#fff9dfe8';c.lineWidth=1.4;c.stroke();c.restore()
}
function txt(c,str,x,y,z,m,col=ivory){
 c.textAlign='center';c.textBaseline='middle';c.font='bold '+z+'px system-ui, "Yu Gothic", sans-serif';c.fillStyle=col;c.fillText(str,x,y,m)
}
function hud(c,s,L,t,safe,h,reduced){
 const w=Sim.text[L],z=Sim.stats(s,L),y=38+safe;
 pill(c,111,y,201,45);sparkle(c,34,y-3,10);sparkle(c,25,y+5,4);
 txt(c,z.n+' / 32',78,y,20,69,s.t-s.last<24?'#ffe269':ivory);
 c.fillStyle='#fff8de6a';c.fillRect(121,y-12,1,24);c.strokeStyle=ivory;c.lineWidth=2;c.beginPath();c.arc(141,y+1,8,0,tau);c.moveTo(141,y-8);c.lineTo(141,y-11);c.moveTo(141,y-4);c.lineTo(141,y+1);c.lineTo(145,y+3);c.stroke();
 txt(c,z.secs+w.unit,178,y,20,46,z.secs<5?'#ffd477':ivory);
 if(!s.started){
  const y=h*525/694+(reduced?0:Math.sin(t*3)*3);
  pill(c,195,y,L?238:206,38);txt(c,w.hint,195,y,17,L?217:189);
 }else if(s.t-s.last<51&&s.combo>=3){
  let x=Math.max(47,Math.min(343,s.x)),cy=Math.max(y+45,h*s.y/694-52);
  pill(c,x,cy,81,29);txt(c,s.combo+[' 連続',' combo',' 연속'][L],x,cy,16,70,'#ffe880')
 }
}
function result(c,s,L,opt,t,h){
 if(endState!==s){endState=s;at=t}
 let p=opt.reduce?1:Math.min(1,(t-at)*1.8),z=Sim.stats(s,L),v=Sim.text[L],r=opt.room,u=opt.safe,top=Math.max(55,u+51),av=r-top-6;
 let stats=['髪 '+z.h+'本　ホコリ '+(z.n-z.h-z.p)+'　パンくず '+z.p+' / 9',z.h+' hairs  ·  '+(z.n-z.h-z.p)+' dust  ·  '+z.p+'/9 crumbs','머리카락 '+z.h+'　먼지 '+(z.n-z.h-z.p)+'　빵가루 '+z.p+'/9'][L];
 c.fillStyle='#0f2f29a6';c.fillRect(0,0,390,h);
 let scale=Math.min(1.15,Math.max(.6,av/244)),cy=top+av*.51;
 let y1=cy-94*scale,y2=cy-58*scale,sy=cy+21*scale;
 txt(c,z.rank,195,y1,Math.max(17,23*scale),350,'#ffe88d');
 txt(c,z.n+' / 32　'+z.score+['点',' pts','점'][L],195,y2,Math.max(20,30*scale),349,'white');
 c.save();c.translate(195,sy);c.scale(1,.04+.96*Math.sin(Math.PI*.5*p));paintTufts(c,0,0,Math.min(300,256*scale),-.035-(1-p)*.13,s.loft,s.marks);c.restore();
 txt(c,stats,195,cy+103*scale,Math.max(15,16*scale),346,'white');
 if(!opt.reduce&&z.n)for(let i=0;i<10;i++){let t0=(t*.75+i*.7)%1;sparkle(c,195+cos(i*2.5)*143*scale,sy+sin(i*2.5)*65*scale,9*Math.sin(t0*Math.PI))}
}
const local=(L,...labels)=>labels[L];
function intro(c,s,h,L,t,opt){
 const mid=h*.5,w=Sim.text[L],x=195,visited=s.loft.filter(q=>q>.55).length;
 c.save();c.fillStyle='#4f280727';c.fillRect(0,0,390,h);
 const caption=visited===12?local(L,'毛束がふわっ！','Fluffed up!','보송보송!'):w.prep;
 pill(c,x,mid-122,L===1?289:245,43);
 txt(c,caption,x,mid-122,20,242,'white');
 c.save();c.shadowColor='#492a20a0';c.shadowOffsetY=8;c.shadowBlur=14;paintTufts(c,195,mid,350,0,s.loft,[]);c.restore();
 if(s.finger!=null){
  let u=20+s.finger*350;
  c.fillStyle='#fffb';c.strokeStyle='#147667';c.lineWidth=2;c.beginPath();c.arc(u,mid,14,0,tau);c.fill();c.stroke();
  for(let j=0;j<5;j++)sparkle(c,u+cos(j*1.86)*31,mid+sin(j*1.86)*27,5+sin(t*10+j)*2)
 }else if(!visited&&!opt.ad){
  let u=opt.reduce?248:132+123*(.5-.5*cos(t*3.15)),y=mid+21;
  c.lineCap='round';c.lineJoin='round';c.lineWidth=5;c.strokeStyle='#007369';c.shadowColor='#fff';c.shadowBlur=6;
  c.beginPath();c.moveTo(u-56,y);c.lineTo(u,y);c.lineTo(u-10,y-10);c.moveTo(u,y);c.lineTo(u-10,y+10);c.stroke()
 }
 if(opt.guide){pill(c,x,mid+141,160,48);txt(c,w.go,x,mid+141,20,149)}
 c.restore()
}
function inner(c,s,h,L,t,opt){
 const cut=Sim.band(h),start=h-cut,cy=start+cut*.48,dw=Math.min(190,cut*1.86),cx=109;
 c.save();c.fillStyle='#073e40';c.fillRect(0,start,390,cut);c.fillStyle='#8bd5bc';c.fillRect(0,start,390,2);
 const m=s.marks.at(-1),age=m?s.t-m.at:100000,z=Sim.stats(s,L);
 paintTufts(c,cx,cy,dw,0,s.loft,s.marks);
 let caption=local(L,'シートの裏側','Under the sheet','시트 뒷면');
 if(m)caption=m.crumb?local(L,'ポケットに入った！','In the pocket!','포켓에 쏙!'):m.hair?local(L,'毛束に髪の毛！','Hair in the fibers','섬유에 머리카락!'):local(L,'毛束にホコリ！','Dust in the fibers','섬유에 먼지!');
 if(m&&age<70&&!opt.reduce){
  let u=cx+dw*m.x,v=cy+dw*.46*m.y,p=Math.min(1,age/30);
  c.strokeStyle='#00877d';c.lineWidth=2.2;c.beginPath();c.arc(u,v,11+(1-p)*9,0,tau);c.stroke();
  if(m.crumb&&p<1){
   let item=s.dust[m.seed-1],im=tufts[item.seed]??(tufts[item.seed]=makeDust(item));
   c.drawImage(im,u-19,v-19-55*(1-p)**2,38,38)
  }
 }
 txt(c,caption,293,cy-cut*.139,17,168,'white');
 txt(c,local(L,'パンくず','Crumbs','빵가루')+'  '+z.p+' / 9',293,cy+cut*.153,17,161,'#ffda83');c.restore()
}
window.scene=function(c,s,w,h,img,L,t,opt){
 if(!floor)floor=makeFloor(img);
 let active=!s.done&&!s.prep,H=active?h-Sim.band(h):h;
 let pad=active?Sim.pad(h):0;
 c.save();if(pad)c.drawImage(floor,0,0,w*2,pad*2,0,0,w,pad);
 c.translate(0,pad);c.scale(1,(H-pad)/694);c.drawImage(floor,0,0,w,694);
 if(s.prep){for(let d of s.dust)if(d.crumb)showDust(c,d,s);c.restore();intro(c,s,h,L,t,opt);return}
 if(!s.done){
  for(let d of s.dust){
   showDust(c,d,s);
   let dt=(s.t-d.at)/52;
   if(!opt.reduce&&d.at>=0&&dt<1){
    for(let j=0;j<4;j++){let r=j*1.57+d.seed;let q=9+dt*37;sparkle(c,d.x+cos(r)*q,d.y+sin(r)*q-12*dt,8*sin(Math.PI*dt))}
   }
   if(d.at<0&&s.started&&(s.marks.length>=28||s.t>1740)){
    c.strokeStyle='#fffef2';c.lineWidth=2;c.beginPath();c.arc(d.x,d.y,20+(opt.reduce?0:3*sin(t*6)),0,tau);c.stroke()
   }
  }
  paintWiper(c,s.x,s.y,106,s.a,s.marks,s.lean,694,s.loft)
 }
 c.restore();
 if(s.done)result(c,s,L,opt,t,h);else if(!opt.ad){inner(c,s,h,L,t,opt);hud(c,s,L,t,opt.safe,H,opt.reduce)}
}
})();
