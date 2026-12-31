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
function showDust(c,d,s){
 let age=d.at<0?0:(s.t-d.at)/17;
 if(age>=1)return;
 let t=tufts[d.seed]??(tufts[d.seed]=makeDust(d));
 let x=d.x+(s.x+.76*((d.side||0)*cos(s.a)-(d.edge||0)*sin(s.a))-d.x)*age,y=d.y+(s.y+.75*((d.side||0)*sin(s.a)+(d.edge||0)*cos(s.a))-d.y)*age;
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
 const y=39+safe,z=Sim.stats(s,L);
 pill(c,118,y,211,44);
 txt(c,local(L,'部屋 ','Room ','방 ')+(s.n+1)+' / 3',64,y,18,91);
 c.fillStyle='#fff8de7b';c.fillRect(117,y-11,1,22);sparkle(c,138,y-2,9);
 txt(c,z.taken+' / '+s.dust.length,182,y,20,57,s.t-s.last<26?'#ffd87a':ivory);
 if(s.mode==='play'&&!s.moved&&!s.goal&&!s.a){
  const first=s.n===0,wide=s.n===1,y=h*(first?.778:wide?.7:.928);
  let label=first?local(L,'床をなぞれ。ドミノは倒すな！','Swipe to clean. Don’t tip a tile!','쓸어서 청소해요. 도미노 조심!'):wide?local(L,'曲がり角、どこで回す？','Where will you turn?','어디서 돌릴까요?'):local(L,'どのすき間を通る？','Which gap will you take?','어디로 들어갈까요?');
  pill(c,195,y,266,37);txt(c,label,195,y,17,249)
 }
 if(s.mode==='fall'||s.mode==='fail'){
   const label=local(L,s.broken?s.broken+'枚 倒れた！':'ぐらっ…！',s.broken?s.broken+' tiles down!':'Tipping…',s.broken?s.broken+'개 넘어졌어요':'휘청…!');
   const advice=s.impact.turn?local(L,'広い場所で回そう','Turn in open space','넓은 곳에서 돌려요'):s.n===0&&!s.impact.sideways?local(L,'手前で縦に回そう','Turn before the gap','앞에서 세로로 돌려요'):local(L,'ヘッドの端が当たった！','The edge clipped a tile!','끝이 도미노에 닿았어요!');
   const cy=h-48;
   c.fillStyle='#502016ed';c.beginPath();c.roundRect(57,cy-36,276,72,23);c.fill();
   txt(c,label,195,cy-11,22,238,'#ffdd7f');txt(c,advice,195,cy+15,16,249,'white')
 }else if(s.mode==='win'){
   pill(c,195,h*.5,255,57);
   txt(c,s.tries?local(L,'すっきり！','Spotless!','깨끗해요!'):local(L,'一発クリア！ +300','First try! +300','첫 성공! +300'),195,h*.5,24,225);
   if(!reduced)for(let j=0;j<28;j++)sparkle(c,194+Math.sin(j*6.84)*(90+s.ticks*.85),h*.5+Math.cos(j*6.84)*(72+s.ticks*.66),Math.max(0,9*Math.sin(s.ticks/127*Math.PI)))
 }
}
function result(c,s,L,opt,t,h){
 if(endState!==s){endState=s;at=t}
 let p=opt.reduce?1:Math.min(1,(t-at)*1.8),z=Sim.stats(s,L),v=Sim.text[L],r=opt.room,u=opt.safe,top=Math.max(55,u+51),av=r-top-6;
 let stats=[s.cleared+'/3室　回収 '+z.n+'×100 ＋ 一発 '+s.perfect+'×300',s.cleared+'/3 · '+z.n+'×100 + '+s.perfect+' first try ×300',s.cleared+'/3방 · 회수 '+z.n+'×100 + 첫 성공 '+s.perfect+'×300'][L];
 c.fillStyle='#0f2f29a6';c.fillRect(0,0,390,h);
 let scale=Math.min(1.15,Math.max(.6,av/244)),cy=top+av*.51;
 let y1=cy-94*scale,y2=cy-58*scale,sy=cy+21*scale;
 txt(c,z.rank,195,y1,Math.max(17,23*scale),350,'#ffe88d');
 txt(c,z.score+['点',' pts','점'][L],195,y2,Math.max(20,30*scale),349,'white');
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
 const cut=Sim.band(h),top=h-cut,cy=top+cut*.5,dw=Math.min(185,cut*1.68),cx=113;
 c.save();c.fillStyle='#083839';c.fillRect(0,top,390,cut);c.fillStyle='#8bd5bc';c.fillRect(0,top,390,2);
 const button=(x,y,w,txt1)=>{pill(c,x,y,w,44,'#fff6dd');txt(c,txt1,x,y,18,w-16,green)};
 if(s.mode==='fail'||s.mode==='fall'){
  if(s.mode==='fail'&&opt.guide){button(114,cy,200,'この面をやり直す');button(304,cy,145,'結果を見る')}
  else if(s.mode==='fall')txt(c,local(L,'連鎖中…','Watch them fall…','넘어지는 중…'),195,cy,20,299);
  c.restore();return
 }
 if(s.started||s.n||s.loft.some(Boolean))paintTufts(c,cx,cy,dw,0,s.loft,s.marks);
 const m=s.marks.at(-1),age=m?s.t-m.at:999;
 if(m&&age<79&&s.moved){
  let u=cx+dw*m.x,v=cy+dw*.46*m.y,p=Math.min(1,age/30);
  if(!opt.reduce){
   c.strokeStyle='#0b8879';c.lineWidth=2.1;c.beginPath();c.arc(u,v,10+(1-p)*9,0,tau);c.stroke();
   if(m.crumb&&p<1){
    const im=tufts[m.seed];if(im)c.drawImage(im,u-19,v-19-47*(1-p)**2,38,38)
   }
  }
  const title=m.crumb?local(L,'ポケットに入った！','In the pocket!','포켓에 쏙!'):m.hair?local(L,'毛束に髪の毛！','Hair in the fibers','섬유에 머리카락!'):local(L,'毛束にホコリ！','Dust in the fibers','섬유에 먼지!');
  pill(c,112,top-20,176,30);txt(c,title,112,top-20,16,158)
 }
 if(opt.guide){if(!s.started&&!s.n&&!s.loft.some(Boolean))button(112,cy,196,'毛束を起こす');button(302,cy,134,'↻ 回す')}
 c.restore()
}
window.scene=function(c,s,w,h,img,L,t,opt){
 if(!floor)floor=img;
 let active=!s.done&&!s.prep,H=active?h-Sim.band(h):h;
 let pad=active?Sim.pad(h):0;
 c.save();if(pad)c.drawImage(floor,0,0,w,pad+2);
 c.translate(0,pad);c.scale(1,(H-pad)/694);c.drawImage(floor,0,0,w,694);
 if(s.prep){c.restore();intro(c,s,h,L,t,opt);return}
 if(!s.done){
  for(let d of s.dust){
   showDust(c,d,s);
   let dt=(s.t-d.at)/52;
   if(!opt.reduce&&d.at>=0&&dt<1){
    for(let j=0;j<4;j++){let r=j*1.57+d.seed;let q=9+dt*37;sparkle(c,d.x+cos(r)*q,d.y+sin(r)*q-12*dt,8*sin(Math.PI*dt))}
   }
   if(d.at<0&&(d.crumb||s.t-s.last>240)){
    c.strokeStyle=d.crumb?'#fffceccc':'#fffdebbd';c.lineWidth=1.8;c.beginPath();c.arc(d.x,d.y,20+(opt.reduce?0:3*sin(t*6)),0,tau);c.stroke()
   }
  }
  paintBlocks(c,s.blocks,t);
  c.save();
  if(s.mode==='fall'||s.mode==='fail')c.globalAlpha=.56;
  paintWiper(c,s.x,s.y,106,s.a,s.marks,s.lean,694,s.loft);
  c.restore();
  if(s.impact&&(s.mode==='fall'||s.mode==='fail')){
   const q=s.impact;
   c.strokeStyle='white';c.lineWidth=6;c.beginPath();c.arc(q.x,q.y,23,0,tau);c.stroke();
   c.strokeStyle='#e43820';c.lineWidth=3;c.stroke();
  }
  if(s.down&&s.mode==='play'&&Math.hypot(s.tx-s.x,s.ty-s.y)>30){
    c.strokeStyle='#fff9';c.lineWidth=2;c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.tx,s.ty);c.setLineDash([5,6]);c.stroke();c.setLineDash([])
  }
 }
 c.restore();
 if(s.done)result(c,s,L,opt,t,h);else if(!opt.ad){inner(c,s,h,L,t,opt);hud(c,s,L,t,opt.safe,H,opt.reduce)}
}
})();
