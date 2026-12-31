'use strict';
(function(root){
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), HW=53,HH=21.2;
const text=[
 {title:'倒すな！ドミノそうじ',prep:'なでて毛束を起こそう',go:'そうじへ',hint:'倒さずに全部取ろう',cta:'ウェーブ 36枚入を公式で見る',ranks:['おそうじ見習い','床みがき名人','すみっこ達人','伝説のおそうじ職人'],unit:'秒'},
 {title:'Domino Sweep',prep:'Swipe to fluff the fibers',go:'Sweep',hint:'Clean without tipping a tile',cta:'Wave · 36 sheets (JP)',ranks:['First sweep','Neat & tidy','Corner expert','Sweeping legend'],unit:'s'},
 {title:'도미노 청소!',prep:'쓸어서 섬유를 세워요',go:'청소하기',hint:'쓰러뜨리지 말고 청소해요',cta:'웨이브 36매 보기 (일본어)',ranks:['청소 연습생','청소 고수','구석구석 달인','전설의 청소왕'],unit:'초'}
];
const Q=Math.PI/2,dt=1/120,critical=Math.atan(5/21),sleep=()=>{};
const boards=[
 {start:[195,594],rows:[[135,440,-Q,9,0],[255,440,-Q,9,1]],
  piles:[[186,495,0],[195,395,2],[188,302,1],[195,208,2],[205,144,2]]},
 {start:[110,596],rows:[[53,475,-Q,6,1],[167,475,-Q,6,3],[184,176,0,7,0],[184,290,0,7,2]],
  piles:[[118,526,1],[101,385,0],[109,235,2],[209,232,1],[282,242,2],[336,226,0]]},
 {start:[195,599],rows:[[47,493,-Q,6,2],[153,493,-Q,6,0],[237,493,-Q,6,1],[343,493,-Q,6,4],[129,123,0,6,3],[129,229,0,6,2]],
  piles:[[101,565,2],[291,565,0],[195,554,1],[93,295,0],[298,289,1],[248,176,2],[162,176,2]]}
];
function band(h){return Math.min(111,h*.172)}
function pad(h){return Math.max(0,85-(h-band(h))*.118)}
function block(x,y,dir,color,row,i){return {x,y,dir,color,row,i,tilt:0,omega:0,near:0,hit:false,struck:false,announce:false}}
function room(s,n){
 const spec=boards[n], [x,y]=spec.start;
 const rows=spec.rows.map(([x,y,d,count,col],r)=>Array.from({length:count},(_,i)=>block(x+26*i*Math.cos(d),y+26*i*Math.sin(d),d,col,r,i)));
 const dust=spec.piles.map(([x,y,k],i)=>({x,y,seed:10*n+i+1,hair:k===1,crumb:k===2,at:-1}));
 Object.assign(s,{n,x,y,tx:x,ty:y,rows,blocks:rows.flat(),dust,a:0,goal:0,lean:0,down:false,mode:'play',ticks:0,moved:false,inside:false,touched:false,impact:null,broken:0,last:-150,combo:0,bump:-100,done:false});
}
function init(){
 const s={prep:false,prepTick:0,loft:Array(12).fill(0),finger:null,lastX:null,brushed:-100,noise:-100,puff:false,t:0,started:false,marks:[],bank:0,perfect:0,retries:0,tries:0,turns:0,swipe:-50,pop:-20,cleared:0};
 room(s,0);return s
}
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

 if(s.mode!=='play')return;
 const h=390*ratio;
 s.tx=clamp(x*390,23,367);s.ty=clamp((y*h-pad(h))*694/(h-pad(h)-band(h)),87,658)
}
function start(s){if(s.mode!=='play')return;s.down=true;if(s.prep){if(s.finger!==null)stroke(s,s.finger);return}s.started=true;s.moved=true}
function up(s){s.down=false;s.lastX=null;s.finger=null}
function openSheet(s){if(!s.started&&!s.moved&&s.mode==='play'){up(s);s.prep=true}}
function prepare(s,se=sleep){if(!s.prep)return;up(s);s.prep=false;se('wipe',.9)}
function turn(s,se=sleep){
 if(s.mode!=='play'||s.prep||s.a!==s.goal)return;
 s.goal=s.goal===0?Q:0;s.turns++;se('tilt',s.goal?1:1.13)
}
function retry(s,se=sleep){
 if(s.mode!=='fail')return;
 s.retries++;s.tries++;if(!s.n)s.started=false;s.marks.length=s.bank;room(s,s.n);se('tilt',.88)
}
function result(s){if(s.mode==='fail'){s.mode='done';s.done=true}}
function key(s,k,dt){
 const n=(a,b)=>+k.has('Arrow'+a)-k.has('Arrow'+b);
 if(s.prep){stroke(s,clamp((s.lastX??.5)+dt*n('Right','Left')*1.4,0,1));return}
 if(s.mode!=='play')return;
 s.tx=clamp(s.tx+dt*270*n('Right','Left'),23,367);s.ty=clamp(s.ty+dt*310*n('Down','Up'),80,658)
}
// Separating axes of the rotated shoe and each upright tile's footprint.
function gap(x,y,co,si,b){
 const dx=b.x-x,dy=b.y-y,w=b.dir===0?5:17,h=b.dir===0?17:5;
 return Math.max(Math.abs(dx)-w-HW*co-HH*si,Math.abs(dy)-h-HW*si-HH*co,
   Math.abs(dx*co+dy*si)-HW-w*co-h*si,Math.abs(dy*co-dx*si)-HH-w*si-h*co)
}
// Tiles rock about their bottom edge. Gravity acts through the centre of mass.
// Coupling only occurs when one tile's upper corner contacts the next face.
function rocks(s,se){
 for(const b of s.blocks){
   if(!b.omega&&!b.tilt)continue;
   const side=Math.sign(b.tilt||b.omega),a=Math.abs(b.tilt);
   let rate=b.omega*side;
   rate+=(3200*(21*Math.sin(a)-5*Math.cos(a))/((42*42+100)/3)-rate*1.32)*dt;
   const next=a+rate*dt;
   if(next<0){b.omega=0;b.tilt=0;b.hit=false;continue}
   b.omega=next>=Q?0:rate*side;b.tilt=side*Math.min(Q,next);
 }
 for(let j=0;j<5;j++)for(const row of s.rows)for(const b of row){
   if(Math.abs(b.tilt)<.34)continue;
   const side=Math.sign(b.tilt),n=row[b.i+side];if(!n)continue;
   const a=b.tilt*side,z=n.tilt*side;
   if(z<0||a<z-.26)continue;
   const d=42*Math.sin(a-z)-26*Math.cos(z)+10;
   if(d<=0)continue;
   const l=42*Math.cos(a-z),m=Math.max(1,l-26*Math.sin(z)),den=l*l+m*m;
   const push=side*(l*b.omega-m*n.omega);
   b.tilt-=side*l*d/den;n.tilt=side*Math.min(Q,z+m*d/den);
   if(push>0){
     const impulse=side*1.18*push/den;
     b.omega-=l*impulse;n.omega+=m*impulse;
     if(!n.struck&&Math.abs(n.omega)>.8){n.struck=true;se('domino',.9+(n.i%5)*.052)}
   }
 }
 let fallen=0;
 for(const b of s.blocks){
   if(Math.abs(b.tilt)>critical)fallen++;
   if(Math.abs(b.tilt)>.8&&!b.announce){s.broken++;b.announce=true}
 }
 if(fallen&&s.mode==='play'){
   s.mode='fall';s.ticks=0;up(s);s.tx=s.x;s.ty=s.y
 }
}
function advance(s,se){
 const dist=Math.hypot(s.tx-s.x,s.ty-s.y),f=Math.min(.28,4.7/Math.max(.01,dist));
 let dx=(s.tx-s.x)*f,dy=(s.ty-s.y)*f,da=clamp(s.goal-s.a,-.054,.054);
 const a=s.a+da,si=Math.sin(a),co=Math.cos(a),ex=HW*co+HH*si,ey=HW*si+HH*co;
 const x=clamp(s.x+dx,ex+1,389-ex),y=clamp(s.y+dy,60+ey,692-ey);
 let collide=false;
 for(const b of s.blocks){
   const g=gap(x,y,co,si,b);b.near=clamp(1-g/22,0,1);if(g>.05)continue;
   const closing=Math.max(0,gap(s.x,s.y,Math.cos(s.a),Math.sin(s.a),b)-g);
   if(closing<.001)continue;
   collide=true;
   let along=b.dir===0?dx:-dy;
   const side=Math.sign(Math.abs(along)>.1?along:b.dir===0?b.x-s.x:s.y-b.y)||1;
   if(b.tilt===0&&!b.omega){
    b.omega=side*(1+closing*1.52);b.struck=true;
    s.impact={x:b.x,y:b.y,turn:!!da,sideways:s.a>.78,at:s.t};
    se('domino',.85);s.bump=s.t;
   }else b.omega+=side*Math.min(.43,closing*.13);
   b.hit=true
 }
 if(collide){
   s.touched=true;
   if(da)s.goal=s.goal===Q?0:Q;
   if(!s.down){s.tx=s.x;s.ty=s.y}
   return
 }
 s.lean+=(clamp((195-x)*.0011-dx*.016,-.28,.28)-s.lean)*.17;
 const speed=Math.hypot(s.x-x,s.y-y);
 s.x=x;s.y=y;s.a=a;
 if(speed>.25&&s.t-s.swipe>=28){se('wipe',.97+speed*.017);s.swipe=s.t}
 for(const d of s.dust){
   if(d.at>=0)continue;
   const u=(d.x-x)*co+(d.y-y)*si,v=(d.y-y)*co-(d.x-x)*si;
   const lift=s.loft[clamp(Math.floor((u/106+.5)*12),0,11)];
   let my;
   if(d.crumb){
    // A grain enters an opening only when it actually crosses one of the three recessed seams.
    const seam=clamp(Math.round(v/10),-1,1);
    if(Math.abs(u)>48||Math.abs(v-seam*10)>4.2+lift*.9)continue;
    my=seam*.23
   }else{
    // Model the accessible span of the four fiber rows. These values are in game pixels.
    const row=clamp(Math.round(v/10-.5)+.5,-1.5,1.5);
    if(Math.abs(u)>37+17*lift||Math.abs(v-row*10)>5.1+lift*3.6)continue;
    my=row*.225
   }
   d.at=s.t;d.side=u;d.edge=v;
   s.marks.push({x:clamp(u/106,-.454,.454),y:my,hair:d.hair,crumb:d.crumb,seed:d.seed,at:s.t});
   s.combo=s.t-s.last<72?s.combo+1:1;s.last=s.t;
   if(s.t-s.pop>6){se('pickup',d.crumb?1.39:.91+Math.min(8,s.combo)*.047);s.pop=s.t}
 }

}
function step(s,se=sleep){
 if(s.done)return;
 if(s.prep){s.prepTick++;if(s.puff&&s.prepTick-s.noise>=24){se('wipe',1.2);s.noise=s.prepTick;s.puff=false}return}
 s.t++;s.ticks++;
 if(s.mode==='play')advance(s,se);
 if(s.mode==='play'||s.mode==='fall'||s.mode==='fail')rocks(s,se);
 if(s.mode==='fall'&&s.ticks>129)s.mode='fail';
 if(s.mode==='play'&&s.moved&&s.dust.every(d=>d.at>=0)&&!s.blocks.some(b=>Math.abs(b.omega)>.1)){
   s.mode='win';s.ticks=0;up(s);s.cleared=s.n+1;if(!s.tries)s.perfect++;
   s.bank=s.marks.length;se('clear',1+s.n*.08)
 }
 if(s.mode==='win'&&s.ticks>=127){
   s.tries=0;
   if(s.n===2){s.done=true;s.mode='done'}else room(s,s.n+1)
 }
}
function stats(s,L=0){
 const n=s.marks.length,p=s.marks.filter(m=>m.crumb).length,h=s.marks.filter(m=>m.hair).length;
 const rank=[['すき間見習い','すき間名人','ドミノの達人','伝説の無傷クリア'],['Sweeper','Gap finder','Domino master','Perfect sweep'],['청소 초보','틈새 전문가','도미노 달인','무실수 달인']][L][s.perfect===3?3:s.cleared===3?2:s.cleared?1:0];
 return {n,p,h,rank,score:100*n+300*s.perfect,taken:s.dust.filter(d=>d.at>=0).length}
}
function summary(s,L=0){let {rank,score,n}=stats(s,L);return rank+'　'+s.cleared+'/3　'+n+'/18　'+score+['点',' pts','점'][L]}
function status(s,L){let z=stats(s,L);return s.done?summary(s,L):s.prep?text[L].prep:(s.n+1)+'/3　'+z.taken+'/'+s.dust.length+'　'+(s.mode==='fall'||s.mode==='fail'?['倒れた','Fell','넘어짐'][L]+s.broken:text[L].hint)}
const api={init,start,move,up,prepare,openSheet,turn,retry,result,step,key,stats,summary,status,band,pad,text,gap,sounds:{wipe:.72,pickup:.66,tilt:.7,domino:.65,clear:.65},cue:'pickup'};
if(typeof module!=='undefined')module.exports=api;else root.Sim=api;
})(globalThis);
