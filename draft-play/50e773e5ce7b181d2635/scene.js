'use strict';
(()=>{
const tau=2*Math.PI,cos=Math.cos,sin=Math.sin,green='#034e50',ivory='#fff8de';
let floor,tufts=[],endState,at;
function rng(n){return ()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296}}
function stamp(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;return a}
function oval(c,x,y,a,b,color,r=0){c.beginPath();c.ellipse(x,y,a,b,r,0,tau);c.fillStyle=color;c.fill()}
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
function sparkle(c,x,y,z){
 c.beginPath();c.moveTo(x,y-z);c.quadraticCurveTo(x,y,x+z*.76,y);c.quadraticCurveTo(x,y,x,y+z);c.quadraticCurveTo(x,y,x-z*.76,y);c.quadraticCurveTo(x,y,x,y-z);c.fillStyle='#ffffeb';c.shadowColor='#fff7a5';c.shadowBlur=3;c.fill();c.shadowBlur=0
}
function pill(c,x,y,w,h,color=green){
 c.save();c.fillStyle=color;c.shadowColor='#361f144f';c.shadowBlur=9;c.shadowOffsetY=4;c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,h*.5);c.fill();c.shadowColor='transparent';c.strokeStyle='#fff9dfe8';c.lineWidth=1.4;c.stroke();c.restore()
}
function txt(c,str,x,y,z,m,col=ivory){
 c.textAlign='center';c.textBaseline='middle';c.font='bold '+z+'px system-ui, "Yu Gothic", sans-serif';c.fillStyle=col;c.fillText(str,x,y,m)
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
 }else if(!s.readyToSweep&&!opt.ad){
  let u=opt.reduce?248:132+123*(.5-.5*cos(t*3.15)),y=mid+21;
  c.lineCap='round';c.lineJoin='round';c.lineWidth=5;c.strokeStyle='#007369';c.shadowColor='#fff';c.shadowBlur=6;
  c.beginPath();c.moveTo(u-56,y);c.lineTo(u,y);c.lineTo(u-10,y-10);c.moveTo(u,y);c.lineTo(u-10,y+10);c.stroke()
 }
 if(opt.guide&&s.readyToSweep){pill(c,x,mid+141,160,48);txt(c,w.go,x,mid+141,20,149)}
 c.restore()
}

const lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=q=>1-(1-lim(q))**3;
const cells=[[0,4,313,307],[328,15,275,291],[642,22,287,285],[964,23,278,287],[17,342,287,268],[329,332,280,277],[641,330,275,283],[954,325,290,288],[4,639,301,290],[326,634,264,295],[627,648,307,263],[950,640,290,279],[7,947,298,302],[314,970,311,250],[632,946,294,302],[950,953,294,285]];
function icon(c,k,x,y,w,a=0){
 const [i,j,b,d]=cells[k];const r=w/Math.max(b,d);
 c.save();c.translate(x,y);c.rotate(a);c.drawImage(loot,i,j,b,d,-b*r/2,-d*r/2,b*r,d*r);c.restore()
}
function light(c,x,y,r,color='#ffcb46cc'){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');oval(c,x,y,r,r,g)
}
function number(c,v,x,y,z,max=240,small=false){
 c.save();c.translate(x,y);c.rotate(-.055);c.font='1000 '+z+'px "Arial Black",system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
 c.lineWidth=z*.29;c.strokeStyle='#fffcdb';c.strokeText(v,0,0,max);c.lineWidth=z*.175;c.strokeStyle=small?'#164041':'#783000';c.strokeText(v,0,0,max);
 const g=c.createLinearGradient(0,-z*.39,0,z*.32);g.addColorStop(0,'#ffffed');g.addColorStop(.48,small?'#ffffff':'#fff36b');g.addColorStop(.51,small?'#cafffc':'#ffda18');g.addColorStop(1,small?'#a3f9ff':'#ffaf08');c.fillStyle=g;c.fillText(v,0,0,max);c.restore()
}
function burst(c,x,y,w,t,power=1){
 c.save();c.translate(x,y);c.rotate(t*.33);
 for(let j=0;j<14;j++){c.rotate(tau/14);let r=w*(j%2?.88:.71);
  let g=c.createLinearGradient(0,0,0,r);g.addColorStop(0,'#fff6a7d5');g.addColorStop(1,'#ffbb3800');c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.lineTo(-r*.112,r);c.lineTo(r*.112,r);c.fill()
 }
 c.restore();light(c,x,y,w*.65,'#fff3a595');
 for(let i=0;i<9;i++){let a=t*.48+tau*i*.618,r=w*(.41+.1*sin(i*4+t*4));sparkle(c,x+cos(a)*r,y+sin(a)*r,power*(4+4*Math.abs(sin(2*i+t*4))))}
}
let haze,mask,night;
function textures(){
 const r=rng(11771);haze=stamp(390,694);let g=haze.getContext('2d');g.fillStyle='#7d685439';g.fillRect(0,0,390,694);
 for(let i=0;i<3100;i++){let x=r()*390,y=r()*694;oval(g,x,y,.18+r()*.79,.29+r()*.73,i%3?'#f5ede08f':'#573e2577')}
 for(let i=0;i<66;i++)light(g,r()*390,r()*694,12+r()*46,'#f1e8d553');
 night=stamp(585,1041);g=night.getContext('2d');g.scale(1.5,1.5);g.fillStyle='#0b123e';g.fillRect(0,0,390,694);
 for(let i=0;i<42;i++){
  let x=r()*390,y=r()*694,z=r()*115+41;
  for(let y0 of [y-694,y,y+694])light(g,x,y0,z,['#3265df81','#932cb440','#37e4fc29','#383fe556'][i%4])
 }
 for(let i=0;i<990;i++){let y=r()*694,x=r()*390;oval(g,x,y,r()*.72+.11,r()*.69+.1,i%4?'#dae8ffd5':'#fff5b9')}
 for(let i=0;i<23;i++)sparkle(g,r()*390,r()*690,1+2.7*r());
 mask=stamp(390,694)
}
function ground(c,s,h,t,ad){
 if(!haze)textures();
 const dy=s.y+s.pos,offset=dy-551,upper=Math.floor(offset/694);
 let space=ad?0:lim((s.pos-2310)/415);
 for(let i=upper;i<=upper+1;i++){
  let y=offset-i*694;
  if(space<1){c.save();c.translate(0,y);if(i%2){c.translate(0,694);c.scale(1,-1)}c.drawImage(floor,0,-.5,390,695);c.restore()}
  if(space){c.save();c.globalAlpha=space;c.drawImage(night,0,y-1,390,696);c.restore()}
 }
 if(space<1){
  let m=mask.getContext('2d');m.globalCompositeOperation='source-over';m.clearRect(0,0,390,694);
  for(let i=upper;i<=upper+1;i++)m.drawImage(haze,0,offset-i*694);
  m.globalCompositeOperation='destination-out';m.fillStyle='black';m.beginPath();
  for(let i=s.path.length-1;i>=0;i--){let pt=s.path[i],y=dy-pt.z;if(y>738)break;m.rect(pt.x-56,y-21,112,42)}
  m.fill();c.save();c.globalAlpha=1-space;c.drawImage(mask,0,0);c.restore();
  const sunlight=c.createLinearGradient(0,0,0,275);sunlight.addColorStop(0,'#ffbd5229');sunlight.addColorStop(1,'#ffdd6900');c.fillStyle=sunlight;c.fillRect(0,0,390,275);
 }
 if(space){
  c.save();c.globalAlpha=space;
  for(let i=0;i<40;i++){
    let a=i*71%390,b=(i*137+s.pos*1.4+t*16)%708;
    oval(c,a,b,i%3?.67:1.17,1+lim((s.pos-2350)/130)*lim((2870-s.pos)/255)*14,'#caf0ffc7');
  }c.restore()
 }
}
function object(c,s,d,t,y,sc,reduced,ad){
 const k=d.k;if(ad&&k>0&&k<16)return;
 let x=d.x,w=d.w*sc;
 const dt=d.at<0?-1:s.t-d.at;
 if(d.z===Sim.END&&d.at<0&&s.show?.k===14&&s.t-s.show.at<97)return;
 if(dt>=0&&(dt>23||d.major))return;
 if(d.bonus&&d.at<0){
   const origin=s.all.find(a=>a.k===d.bonus),p=lim((s.t-origin.at-((k===2)?(d.z-1117)/6:0))/(d.bonus===14?98:42));
   if(!p)return;
   x=origin.x+(x-origin.x)*ease(p);
   y=y+(d.z-origin.z)*(1-ease(p))-sin(Math.PI*p)*38;w*=ease(p);
 }
 c.save();
 if(dt>=0){
   const p=lim(dt/22);x+=(s.x-x)*p*.5;y+=(s.y-y)*p;
   w*=1-p*.9;c.globalAlpha=1-p*p;
 }
 c.translate(x,y);c.scale(1,1/sc);
 if(k===16||k===17){
   const tile=tufts[d.seed]??(tufts[d.seed]=makeDust(d));
   c.rotate(dt>0?dt*.063:0);c.drawImage(tile,-w*.62,-w*.62,w*1.24,w*1.24);
 }else if(!k){
   const q=reduced?0:t*2+d.seed;
   oval(c,1,w*.24,w*.4,w*.24,'#5337175c');c.scale(1+.035*sin(q),1-.046*sin(q));icon(c,0,0,0,w*(1+.08*sin(q)),.12*sin(q*.6)+d.seed);
 }else{
   const big=d.major,fly=reduced?0:sin(t*3.45+d.seed)*2.4;
   c.translate(0,fly);const gem=[2,4,15].includes(k);
   if(!gem&&k!==11)oval(c,w*.04,.42*w,w*.37,w*.1,'#280c293b');
   if(big||gem){
    const r=w*(big?.57:.73);
    light(c,0,0,r*1.49,k===14?'#a4fbffcf':'#ffbf2388');
    if(big){
     let a=c.createRadialGradient(0,0,r*.54,0,0,r);a.addColorStop(0,'#ffffff05');a.addColorStop(.88,'#ffc6284a');a.addColorStop(1,'#fff6a4dd');
     c.beginPath();c.arc(0,0,r,0,tau);c.fillStyle=a;c.fill();c.strokeStyle='#fff8bc';c.lineWidth=2.4;c.stroke();
     for(let i=0;i<4;i++){let j=i*2.31+t*.42;sparkle(c,cos(j)*r,sin(j)*r,5+3*sin(j*3+t*4))}
    }
   }
   if(k===2)c.scale(.75+.25*cos(t*6+d.seed*.3),1);
   icon(c,k,0,0,w,(k===11||k===14?t*.13:fly*.019));
   if(k===2||k===4)sparkle(c,-w*.21,-w*.32,2+2*sin(t*7+d.seed))
 }
 c.restore()
}
function gains(c,s,L,t,sy,smallMotion){
 const f=Sim.format,drawn=[];
 for(const d of s.points){
  const age=s.t-d.at;if(age<0||age>(d.major?138:78))continue;
  c.save();
  if(d.major){
   let duration=d.z===Sim.END?138:d.k===14?117:101;
   if(age>duration){c.restore();continue}
   let q=age/duration,p=ease(q*4),out=lim((q-.72)/.28);
   let y=s.y*sy,x=lim(d.x,88,302);
   if(s.show!==d){c.restore();continue}
   let lift=sy*lim(y*.52,92,147),cx=x+(195-x)*p,cy=y-18-lift*p;
   c.globalAlpha=1-out;
   let w=lim(d.w*1.12,70,148)*Math.min(1,sy*1.32)*(1+.12*sin(q*6))*(1-out*.5);
   if(!smallMotion)burst(c,cx,cy,w*1.42,t,1.12);
   if(d.k===9&&q>.3)cy-=q*q*310;
   if(d.k===14&&q>.27){cx+=(q-.27)*173;cy+=q*q*90;icon(c,1,179,cy-41*q,68*ease((q-.27)*3),-.18)}
   if(d.z===Sim.END&&s.socks===2){
    icon(c,1,195-w*.32,cy,w*.82,-.27);icon(c,1,195+w*.32,cy,w*.82,.27)
   }else if(d.k===6&&s.unlocked){
      icon(c,6,cx,cy,w);
      // The door opens around the right hinge. Show the key going into the lock first.
      const open=ease((q-.20)*2.5);
      c.save();c.translate(cx,cy);c.scale(w/104,w/104);
      if(open>0){
       c.beginPath();c.roundRect(-39,-26,62,62,5);c.fillStyle='#172137';c.fill();c.lineWidth=3;c.strokeStyle='#8896b0';c.stroke();
       light(c,-8,5,46,'#ffd03bed');icon(c,2,-21,12,25);icon(c,4,2,8,26);icon(c,2,-11,-1,24);
       c.save();c.translate(21,-24);c.transform(cos(open*2.49),.10*sin(open*2.49),0,1,0,0);
       let metal=c.createLinearGradient(0,0,0,58);metal.addColorStop(0,'#c9cedb');metal.addColorStop(.48,'#677489');metal.addColorStop(1,'#333850');
       c.fillStyle=metal;c.beginPath();c.roundRect(-59,0,59,61,5);c.fill();c.strokeStyle='#4e596b';c.lineWidth=2;c.stroke();
       for(let i=0;i<3;i++)oval(c,-53,12+17*i,3,3,'#d8e5f5');
       oval(c,-32,30,14,14,'#323d4f');oval(c,-32,30,10,10,'#bccade');c.restore()
      }
      if(q<.39)icon(c,3,-24,13,44,-q*2.9);
      else for(let i=0;i<3;i++){let v=lim((q-.35)*2);icon(c,i===1?4:2,(-1+i)*v*70,4-64*v-21*sin(v*3.14),24,3*v)}
      c.restore()
   }else icon(c,d.k,cx,cy,w,smallMotion?0:sin(q*6)*.144-(d.k===9?q*.67:0));
   const middle=lim(y+39,165,sy*694-40);
   number(c,'+'+f(d.pts),195,middle,lim(36*sy,26,38),298);
   let name=Sim.label(s,d,L);pill(c,195,middle+33,lim(name.length*(L===1?9.6:17)+42,120,327),31,'#472241ee');
   txt(c,name,195,middle+33,17,289,'#fff7cf');
  }else{
   let p=age/78,q=ease(age/12),x=lim(d.x+sin(p*3)*((d.seed%3)-1)*11,50,340);if(s.show&&s.t-s.show.at<81&&Math.abs(x-195)<92)x=x>=195?308:82;
   let y=lim(d.from*sy-53-d.lane*36-(smallMotion?8:15*p),56,sy*694-24);
   // Keep independently awarded points legible even while the camera pans up.
   const room=d.pts>999?59:35;
   for(let j=0;j<6&&drawn.some(q=>Math.abs(x-q.x)<room+q.room&&Math.abs(y-q.y)<30);j++){
     if(y<95)x=x>195?76:314;else y-=32
   }
   drawn.push({x,y,room});
   c.globalAlpha=lim((1-p)*2.6);
   if(!smallMotion)for(let j=0;j<5;j++){let a=j*tau/5+d.seed;let r=(24+45*p);sparkle(c,d.x+cos(a)*r,d.from*sy+sin(a)*r,6*(1-p))}
   const z=(d.pts<1000?22:24)*(1+.15*sin(Math.PI*q))*(.68+.32*q);
   number(c,'+'+f(d.pts),x,y,z,116,d.pts<100)
  }
  c.restore()
 }
}
function hud(c,s,h,L,t,opt){
 let H=h-Sim.band(h),sy=H/694,cy=(H+h)*.5,dw=Math.min(158,(h-H)*1.77);
 let y=opt.safe+37;
 c.save();
 const value=Sim.format(s.display),w=Math.max(113,71+15*value.length);
 pill(c,13+w*.5,y,w,45,'#083b42f5');icon(c,15,38,y,32+(opt.reduce?0:8*lim(1-(s.t-s.last)/19)));
 txt(c,value,31+w*.5,y,25,w-58,'white');
 if(!s.started){
  const yy=H*.907;
  pill(c,195,yy,253,39,'#083b42ee');txt(c,Sim.text[L].hint,195,yy,17,235);
  if(!opt.reduce){
   const q=.5-.5*cos(t*3),x=195+sin(q*4.5)*15,y0=sy*(559-76*q);
   oval(c,x,y0,14,14,'#ffffffad');c.strokeStyle='#00776d';c.lineWidth=2;c.stroke();
  }
 }else if(s.stuck&&s.stuck.at<0){
   pill(c,195,H-34,239,34,'#16323feb');txt(c,local(L,'お宝の方へなぞろう','Slide to the treasure','보물 쪽으로 쓸어요'),195,H-34,16,211)
 }else if(!s.down&&s.speed<1&&s.t-s.last>240&&s.mode==='play'){
   pill(c,195,H-29,180,32,'#083b42de');txt(c,local(L,'なぞって奥へ','Swipe to advance','쓸어서 앞으로'),195,H-29,16,158)
 }
 c.fillStyle='#07363b';c.fillRect(0,H,390,h-H);c.fillStyle='#7bc4b1';c.fillRect(0,H,390,2);
 if(s.started||s.loft.some(Boolean)){
   paintTufts(c,98,cy,dw,0,s.loft,s.marks);
   let m=s.marks.at(-1);if(m&&s.t-m.at<66){
     let x=98+dw*m.x,y0=cy+dw*.46*m.y;
     c.lineWidth=2;c.beginPath();c.arc(x,y0,11+lim(1-(s.t-m.at)/37)*20,0,tau);c.strokeStyle='#067169';c.stroke()
   }
 }else if(opt.guide){pill(c,100,cy,160,42);txt(c,'毛束を起こす',100,cy,18,140)}
 if(s.pos<319){
  const q=s.marks.at(-1);
  let top=q?q.crumb?local(L,'ポケットにパンくず！','Crumbs in a pocket','포켓에 빵 부스러기'):q.hair?local(L,'毛束に髪の毛！','Hair in the fibers','섬유에 머리카락'):local(L,'毛束にホコリ！','Lint in the fibers','섬유에 먼지'):local(L,'奥の光は…？','What’s shining?','저 빛은 뭐지?');
  txt(c,top,277,cy-10,17,172);txt(c,local(L,'お宝を探そう','Find the treasure','보물을 찾아요'),277,cy+14,16,157,'#ffda80')
 }else{
  const found=Sim.main.filter(v=>s.book.includes(v));
  const unit=lim((h-H)*.47,28,43);
  txt(c,local(L,'空想のお宝','Fantasy finds','상상의 보물')+'  '+found.length+'/'+Sim.main.length,281,cy-unit*.54,16,184,'#ffdd8b');
  let items=found.slice(-4);
  for(let i=0;i<4;i++){
   let x=218+42*i;
   if(items[i])icon(c,items[i],x,cy+unit*.32,unit*.82);
   else txt(c,'?',x,cy+unit*.32,18,30,'#71aca9')
  }
 }
 c.restore()
}
function result(c,s,L,t,opt,h){
 if(endState!==s){endState=s;at=t}
 const z=Sim.stats(s,L),top=opt.safe+52,sy=lim((opt.room-top)/324,.57,1.35),y=top+(opt.room-top)*.495;
 const p=opt.reduce?1:ease((t-at)*1.8);
 c.fillStyle='#041432ab';c.fillRect(0,0,390,h);
 txt(c,z.rank,195,y-132*sy,lim(25*sy,20,30),347,'#fffade');
 number(c,Sim.format(s.score)+['点',' pts','점'][L],195,y-91*sy,lim(37*sy,24,42),330);
 c.save();c.translate(195,y+1*sy);c.scale(sy*p,sy*p);
 if(!opt.reduce)burst(c,0,0,146,t);
 icon(c,14,0,0,128,t*.057);
 icon(c,1,s.socks===2?-52:0,9,85,-.31);
 if(s.socks===2)icon(c,1,52,9,85,.23);
 c.restore();
 const row=y+92*sy;
 let size=Math.min(29,sy*34);
 for(let i=0;i<Sim.main.length;i++){
   const id=Sim.main[i],x=195+(i-5)*31;
   if(s.book.includes(id))icon(c,id,x,row,size);
   else{oval(c,x,row,size*.46,size*.46,'#314465');txt(c,'?',x,row,16,20,'#abc6e0')}
 }
 const tip=s.socks<2?local(L,'最初のくつ下を探そう','Find the first sock','첫 양말을 찾아요'):!s.unlocked?local(L,'カギで金庫が開くかも','Find the key to the safe','열쇠로 금고를 열어봐요'):z.a===z.total?local(L,'全種類発見！','Collection complete!','모두 발견!'):local(L,'まだ見ぬお宝がある！','More to discover!','보물이 더 있어요!');
 txt(c,local(L,'お宝 ','Finds ','보물 ')+z.a+'/'+z.total+'　'+tip,195,y+130*sy,lim(17*sy,15,20),352,'#ffe497');
}
window.scene=function(c,s,w,h,img,L,t,opt){
 if(!floor)floor=img;
 const H=s.prep||s.done?h:h-Sim.band(h),sy=H/694,sc=lim(sy,.69,1.08),t0=opt.reduce?0:t;
 c.save();c.scale(1,sy);ground(c,s,H,t0,opt.ad);
 if(s.prep){c.restore();intro(c,s,h,L,t,opt);return}
 if(s.done){c.restore();result(c,s,L,t0,opt,h);return}
 if(s.book.includes(9)&&!opt.reduce){
   light(c,s.x,s.y,139,'#49f5ff86');
   for(let j=0;j<15;j++){let a=(t*1.65+j*.061)%1;
    oval(c,s.x+sin(j*3.82)*54,s.y+25+a*126,(1-a)*2+.4,(1-a)*10+2,j%2?'#82ffdd':'#fdcbfe')
   }
 }
 for(const d of s.all){
  let y=s.y+s.pos-d.z;
  if(y>880||y< -155||!Sim.active(s,d))continue;
  object(c,s,d,t0,y,sc,opt.reduce,opt.ad)
 }
 c.restore();
 c.save();c.translate(0,sy*s.y);c.scale(1,lim(sy,.81,1.07));
 paintWiper(c,s.x,0,114,s.a,s.marks,s.lean,(H-sy*s.y)/lim(sy,.81,1.07)+30,s.loft);
 c.restore();
 if(!opt.ad){gains(c,s,L,t0,sy,opt.reduce);hud(c,s,h,L,t,opt)}
}
})();
