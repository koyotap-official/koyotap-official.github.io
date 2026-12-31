'use strict';
(function(root){
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), T=18*120,HW=53,HH=21.2;
const text=[
 {title:'すみっこまで、すいっ！',prep:'なでて毛束を起こそう',go:'そうじへ',hint:'床を軽くすべらせよう',cta:'ウェーブ 36枚入を公式で見る',ranks:['おそうじ見習い','床みがき名人','すみっこ達人','伝説のおそうじ職人'],unit:'秒'},
 {title:'Sweep every corner!',prep:'Swipe to fluff the fibers',go:'Sweep',hint:'Glide across the floor',cta:'Wave · 36 sheets (JP)',ranks:['First sweep','Neat & tidy','Corner expert','Sweeping legend'],unit:'s'},
 {title:'구석까지 쓱!',prep:'쓸어서 섬유를 세워요',go:'청소하기',hint:'가볍게 바닥을 쓸어요',cta:'웨이브 36매 보기 (일본어)',ranks:['청소 연습생','청소 고수','구석구석 달인','전설의 청소왕'],unit:'초'}
];
const layout=[
 [90,127],[149,102],[205,152,1],[251,107],[302,93,1],[278,177],
 [40,167,1],[91,204],[149,239],[224,223],[299,254,1],[312,305],
 [68,288,1],[109,332],[170,307,1],[218,350],[271,368,1],[367,363],
 [77,407],[124,397,1],[200,422],[293,430],[353,467,1],
 [35,489],[71,517,1],[139,486],[251,490,1],[303,533],
 [31,604,1],[94,633],[291,609,1],[356,629]
];
const crumbs=[2,6,10,14,18,21,26,28,32];
// Bottom cutaway is separate from the playable area. Coordinates are uniform at every size.
function band(h){return Math.min(111,h*.167)}
function pad(h){return Math.max(0,Math.min(42,76-(h-band(h))*.105))}
function init(){return {prep:true,prepTick:0,loft:Array(12).fill(0),finger:null,lastX:null,brushed:-100,noise:-100,puff:false,x:195,y:599,tx:195,ty:599,a:0,lean:0,t:0,down:false,started:false,done:false,
 dust:layout.map(([x,y,hair],i)=>({x,y,hair:!!hair,seed:i+1,crumb:crumbs.includes(i+1),at:-1})),marks:[],swipe:-50,pop:-20,combo:0,last:-110,end:0}}
function stroke(s,x){
 const old=s.lastX??x;
 if(s.lastX===null||Math.abs(x-old)>.002){
  const lo=Math.min(old,x),hi=Math.max(old,x);
  for(let i=0;i<12;i++){
    const mid=(i+.5)/12,dist=Math.max(0,lo-mid,mid-hi);
    if(dist<.119)s.loft[i]=Math.max(s.loft[i],clamp((.119-dist)*14,0,1))
  }
  s.brushed=s.prepTick;s.puff=true;s.lastX=x
 }
}
function move(s,x,y,ratio=694/390){
 if(s.prep){
   const h=390*ratio;
   s.finger=Math.abs((y-.5)*h)<102?clamp((x*390-20)/350,0,1):null;
   if(s.down&&s.finger!==null)stroke(s,s.finger);
   if(s.finger===null)s.lastX=null;
   return
 }
 const H=390*ratio;
 s.tx=clamp(x*390,HW,390-HW);s.ty=clamp((y*H-pad(H))*694/(H-pad(H)-band(H))-32,62,653)
}
function start(s){s.down=true;if(s.prep){if(s.finger!==null)stroke(s,s.finger);return}s.started=true}
function up(s){s.down=false;s.lastX=null;s.finger=null}
function prepare(s,se=()=>{}){if(!s.prep)return;up(s);s.prep=false;se('wipe',.9)}
function key(s,k,dt){
 const n=(a,b)=>+k.has('Arrow'+a)-k.has('Arrow'+b);
 if(s.prep){stroke(s,clamp((s.lastX??.5)+dt*n('Right','Left')*1.4,0,1));return}
 s.tx=clamp(s.tx+dt*410*n('Right','Left'),HW,390-HW);s.ty=clamp(s.ty+dt*440*n('Down','Up'),62,653)
}
// Horizontal footprint of the tabletop, planter and couch at the head's height.
function bounds(y,dy=HH,dx=HW){
 let h=Math.max(0,Math.abs(y-344)-dy),l=h<128?Math.max(0,54-54*(h/128)**2):0;
 return [dx+Math.max(l,y-dy<119?55:0),390-dx-(y-dy<341?64:0)]
}
function step(s,se=()=>{}){
 if(s.prep){s.prepTick++;if(s.puff&&s.prepTick-s.noise>=24){se('wipe',1.19);s.noise=s.prepTick;s.puff=false}return}
 if(!s.started||s.done)return;
 s.t++;
 let dx=s.tx-s.x,dy=s.ty-s.y,dist=Math.hypot(dx,dy),f=Math.min(.32,6.7/Math.max(dist,.01));
 let a=s.a+(.115*clamp(-dx/42,-1,1)-s.a)*.15;
 const si=Math.sin(a),co=Math.cos(a),ex=HW*co+HH*Math.abs(si),ey=HH*co+HW*Math.abs(si);
 let y=clamp(s.y+dy*f,62,653),x=s.x+dx*f,[left,right]=bounds(y,ey,ex);
 // Stop at the underside of furniture. Sliding sideways past its corner unblocks the next pass.
 if(dy<0 && ((s.y>=341+HH&&y<341+ey&&x>326-ex)||(s.y>=119+HH&&y<119+ey&&x<55+ex))){
   y=s.y>=341+HH?Math.max(y,341+ey):Math.max(y,119+ey);[left,right]=bounds(y,ey,ex)
 }
 x=clamp(x,left,right);let speed=Math.hypot(x-s.x,y-s.y);
 s.lean+=(clamp((195-x)*.0013+(s.x-x)*.019,-.29,.29)-s.lean)*.12;
 s.x=x;s.y=y;s.a=a;
 if(speed>.25&&s.t-s.swipe>=28){se('wipe',.97+Math.min(.103,speed*.014));s.swipe=s.t}
 for(const d of s.dust){
   if(d.at>=0)continue;
   const u=(d.x-x)*co+(d.y-y)*si,v=(d.y-y)*co-(d.x-x)*si;
   const lift=s.loft[clamp(Math.floor((u/106+.5)*12),0,11)];
   let my;
   if(d.crumb){
    // A grain enters an opening only when it actually crosses one of the three recessed seams.
    const seam=clamp(Math.round(v/10),-1,1);
    if(Math.abs(u)>48||Math.abs(v-seam*10)>3.9)continue;
    my=seam*.23
   }else{
    // Model the accessible span of the four fiber rows. These values are in game pixels.
    const row=clamp(Math.round(v/10-.5)+.5,-1.5,1.5);
    if(Math.abs(u)>37+17*lift||Math.abs(v-row*10)>4+lift*4.6)continue;
    my=row*.225
   }
   d.at=s.t;d.side=u;d.edge=v;
   s.marks.push({x:clamp(u/106,-.454,.454),y:my,hair:d.hair,crumb:d.crumb,seed:d.seed,at:s.t});
   s.combo=s.t-s.last<72?s.combo+1:1;s.last=s.t;
   if(s.t-s.pop>6){se('pickup',d.crumb?1.39:.91+Math.min(8,s.combo)*.047);s.pop=s.t}
 }
 if(s.t>=T||s.marks.length===s.dust.length){s.done=true;s.end=s.t;se('pickup',1.54)}
}
function stats(s,L){
 const n=s.marks.length,h=s.marks.filter(q=>q.hair).length,rank=text[L].ranks[n===32?3:n>=26?2:n>=15?1:0],score=n*100+(n===32?Math.floor((T-s.t)/12)*10:0);
 return {n,h,p:s.marks.filter(q=>q.crumb).length,score,rank,secs:Math.ceil((T-s.t)/120),elapsed:(s.t/120).toFixed(1)}
}
function summary(s,L){let {rank,n,score,elapsed}=stats(s,L);return rank+'　'+n+'/32　'+score+['点',' pts','점'][L]+'　'+elapsed+text[L].unit}
function status(s,L){return s.prep?text[L].prep:s.done?summary(s,L):s.started?s.marks.length+'/32　'+stats(s,L).secs+text[L].unit:text[L].hint}
const api={init,prepare,band,pad,start,move,key,step,up,text,stats,status,summary,bounds,sounds:{wipe:.72,pickup:.66},cue:'pickup'};
if(typeof module!=='undefined')module.exports=api;else root.Sim=api;
})(globalThis);
