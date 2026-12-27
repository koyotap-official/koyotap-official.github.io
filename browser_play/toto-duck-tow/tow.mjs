/* Positions are percent of pool size. Integrate by distance so a swipe
   and a series of taps along the same path have the same collisions. */
export const pools=[
  {n:2,goal:[80,21],crabs:[[50,49]],stars:[[23,20]]},
  {n:2,goal:[79,78],crabs:[[49,64],[41,22]],stars:[[74,26]]},
  {n:3,goal:[80,21],crabs:[[49,30],[47,76]],stars:[[22,19],[79,65]]},
  {n:2,goal:[22,20],crabs:[[46,45],[81,49]],stars:[[76,76],[68,18]]},
  {n:3,goal:[81,76],crabs:[[38,44],[65,62]],stars:[[14,18],[84,24]]},
  {n:2,goal:[81,21],crabs:[[20,37],[53,62],[62,19]],stars:[[16,82],[82,67]]},
  {n:3,goal:[22,21],crabs:[[40,23],[39,80],[85,45]],stars:[[52,47],[78,79],[78,17]]},
  {n:3,goal:[81,22],crabs:[[36,42],[66,57],[48,84]],stars:[[12,19],[54,17],[86,81]]},
];
export const clamp=x=>Math.min(90,Math.max(10,x));
export function setup(level=0,saved=0){
 const cfg=pools[level],ducks=Array.from({length:cfg.n+1},(_,i)=>({
  x:23,y:(cfg.n===3?52:59)+(i?14+11.5*(i-1):0),dir:-.55,vy:0
 }));
 return {level,cfg,ducks,saved,time:0,stars:cfg.stars.map(()=>false),events:[],ripples:[],
  phase:'ready',target:null,end:null,near:false,travel:0,trail:[],lastStep:-1};
}
const dist=(p,x,y)=>Math.hypot(p.x-x,p.y-y);
export function steer(a,x,y){
 if(a.end||!Number.isFinite(x+y))return false;
 x=clamp(x);y=clamp(y);
 if(dist(a.ducks[0],x,y)<.12){a.target=null;return false}
 if(!a.travel&&!a.target)a.events.push(['pop',a.time]);
 a.target={x,y};a.phase='playing';return true;
}
function result(a,kind,who=-1,crab=-1){
 a.target=null;a.end={kind,who,crab,t:a.time};a.phase='splash';
 a.events.push([kind==='caught'?'click-hard':'pop',a.time]);
}
function step(a,dx,dy){
 const {ducks,cfg}=a,p=ducks[0];
 p.x+=dx;p.y+=dy;p.dir=Math.atan2(dy,dx);
 a.travel+=Math.hypot(dx,dy);
 if(a.travel-a.lastStep>2.6){
   a.lastStep=a.travel;a.ripples.push({x:p.x,y:p.y,t:a.time});
   if(a.ripples.length>18)a.ripples.shift();
   a.trail.push([p.x,p.y]);if(a.trail.length>35)a.trail.shift();
 }
 a.near=false;
 for(let i=0;i<ducks.length;i++){
  const d=ducks[i];
  if(i){
   const lead=ducks[i-1],gap=i===1?14:11.5;
   const u=lead.x-d.x,v=lead.y-d.y,r=Math.hypot(u,v);
   // A slack line cannot push the duckling. Keep it from sinking into the lead.
   if(r>gap||r<gap*.76){
    if(r<gap*.76){
     // On a U-turn let the follower swing around instead of piling up against a wall.
     const shift=Math.hypot(dx,dy)*1.7,flip=(i%2?1:-1);
     d.x+=flip*shift*v/(r||1);d.y-=flip*shift*u/(r||1);
    }
    const k=(r-Math.max(gap*.76,Math.min(r,gap)))/(r||1);
    d.x=Math.max(6.5,Math.min(93.5,d.x+u*k));
    d.y=Math.max(6.5,Math.min(93.5,d.y+v*k));
   }
   d.dir=Math.atan2(v,u);
  }
  for(const [c,[x,y]] of cfg.crabs.entries()){
    const reach=dist(d,x,y);
    if(reach<13.1)return result(a,'caught',i,c);
    if(reach<18)a.near=true;
  }
  cfg.stars.forEach(([x,y],k)=>{
   if(a.stars[k]===false&&dist(d,x,y)<7.7){
     a.stars[k]=a.time;a.events.push(['pop',a.time]);
   }
  })
 }
 if(dist(p,...cfg.goal)<=7.5&&(!a.level||a.stars.every(k=>k!==false)))result(a,'home');
}
export function tick(a,dt){
 if(a.phase==='result')return;
 a.time+=dt;
 if(a.end){
   if(a.time-a.end.t>.65)a.phase='result';
   return;
 }
 if(!a.target)return;
 const p=a.ducks[0],dx=a.target.x-p.x,dy=a.target.y-p.y,r=Math.hypot(dx,dy);
 const length=Math.min(r,dt*57),parts=Math.ceil(length/.25);
 for(let i=0;i<parts&&!a.end;i++)step(a,dx*length/(r*parts),dy*length/(r*parts));
 if(!a.end&&length>=r){a.target=null;a.phase='ready'}
}
