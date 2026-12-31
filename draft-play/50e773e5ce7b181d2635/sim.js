'use strict';
(function(root){
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), T=18*120,HW=53,HH=21.2;
const text=[
 {title:'すみっこまで、すいっ！',hint:'指でなぞって集めよう',cta:'花王公式でドライシートを見る',ranks:['おそうじ見習い','床みがき名人','すみっこ達人','伝説のおそうじ職人'],unit:'秒'},
 {title:'Sweep every corner!',hint:'Drag to collect hair & dust',cta:'See dry sheets at Kao (JP)',ranks:['First sweep','Neat & tidy','Corner expert','Sweeping legend'],unit:'s'},
 {title:'구석까지 쓱!',hint:'손으로 쓸어 모으세요',cta:'카오 드라이 시트 보기 (일본어)',ranks:['청소 연습생','청소 고수','구석구석 달인','전설의 청소왕'],unit:'초'}
];
const layout=[
 [90,127],[149,102,1],[205,152,1],[251,107],[302,93,1],[278,177],
 [40,167,1],[91,204],[149,239],[224,223],[299,254,1],[312,305],
 [68,288,1],[109,332],[170,307,1],[218,350],[271,368,1],[367,363],
 [77,407],[124,397,1],[200,422],[293,430],[353,467,1],
 [35,489],[71,517,1],[139,486],[251,490,1],[303,533],
 [31,604,1],[94,633],[291,609,1],[356,629]
];
function init(){return {x:195,y:599,tx:195,ty:599,a:0,lean:0,t:0,down:false,started:false,done:false,
 dust:layout.map(([x,y,hair],i)=>({x,y,hair:!!hair,seed:i+1,at:-1})),marks:[],swipe:-50,pop:-20,combo:0,last:-110,end:0}}
function move(s,x,y){s.tx=clamp(x*390,HW,390-HW);s.ty=clamp(y*694-32,62,653)}
function start(s){s.started=true;s.down=true}
function up(s){s.down=false}
function key(s,k,dt){const n=(a,b)=>+k.has('Arrow'+a)-k.has('Arrow'+b);s.tx=clamp(s.tx+dt*410*n('Right','Left'),HW,390-HW);s.ty=clamp(s.ty+dt*440*n('Down','Up'),62,653)}
// Horizontal footprint of the tabletop, planter and couch at the head's height.
function bounds(y,dy=HH,dx=HW){
 let h=Math.max(0,Math.abs(y-344)-dy),l=h<128?Math.max(0,54-54*(h/128)**2):0;
 return [dx+Math.max(l,y-dy<119?55:0),390-dx-(y-dy<341?64:0)]
}
function step(s,se=()=>{}){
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
   if(Math.abs(u)>HW+2||Math.abs(v)>HH+2||Math.hypot(Math.max(0,Math.abs(u)-47),Math.max(0,Math.abs(v)-15))>8)continue;
   d.at=s.t;d.side=u;d.edge=v;
   s.marks.push({x:clamp(u/110,-.446,.446),y:clamp(v/53,-.4,.4),hair:d.hair,seed:d.seed});
   s.combo=s.t-s.last<72?s.combo+1:1;s.last=s.t;
   if(s.t-s.pop>6){se('pickup',.91+Math.min(8,s.combo)*.047);s.pop=s.t}
 }
 if(s.t>=T||s.marks.length===s.dust.length){s.done=true;s.end=s.t;se('pickup',1.54)}
}
function stats(s,L){
 const n=s.marks.length,h=s.marks.filter(q=>q.hair).length,rank=text[L].ranks[n===32?3:n>=26?2:n>=15?1:0],score=n*100+(n===32?Math.floor((T-s.t)/12)*10:0);
 return {n,h,score,rank,secs:Math.ceil((T-s.t)/120),elapsed:(s.t/120).toFixed(1)}
}
function summary(s,L){let {rank,n,score,elapsed}=stats(s,L);return rank+'　'+n+'/32　'+score+['点',' pts','점'][L]+'　'+elapsed+text[L].unit}
function status(s,L){return s.done?summary(s,L):s.started?s.marks.length+'/32　'+stats(s,L).secs+text[L].unit:text[L].hint}
const api={init,start,move,key,step,up,text,stats,status,summary,bounds,sounds:{wipe:.72,pickup:.66},cue:'pickup'};
if(typeof module!=='undefined')module.exports=api;else root.Sim=api;
})(globalThis);
