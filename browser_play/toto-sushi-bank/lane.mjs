// Length units are tenths of the width. Angles are dx/dy on the playing surface.
export const rail=3.62, start=-3.27, line=3.37, limit=2.6;
export const courses=[
 {plate:0, cats:[[0,.22,1]]},
 {plate:-1.42, cats:[[-.55,.25,.95]], cups:[[2.84,-.35]]},
 {plate:1.68, cats:[[-2.25,.42,.81],[2.84,-.23,.81]]},
 {plate:0, wave:1.9, cats:[[0,.22,.97]]},
 {plate:-1.52, cats:[[-2.74,.93,.79],[.32,-.92,.74]],cups:[[-3.55,-1.87]]},
 {plate:-.9, wave:1.48, cats:[[-.32,.1,.86]], cups:[[-3.44,.58],[3.64,-2.53]]},
 {plate:0, cats:[[-3.38,.05,.68],[3.38,.05,.68]],cups:[[0,-1.59]]}
];
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const slide=dx=>clamp(dx*5.8,-limit,limit);
export const dish=(c,t)=>c.plate+(c.wave||0)*Math.sin(t*2.05);
export function setup(level=0,ghost=[]){
 const c=courses[level];
 return {level,c,ghost,slope:0,phase:'ready',x:0,y:start,t:0,paths:[[0,start]],bounces:[],flip:null,events:[],plate:dish(c,0)};
}
export function aim(s,value){
 if(s.phase==='ready'||s.phase==='aim'){
  s.phase='aim';s.slope=clamp(value,-limit,limit);
 }
}
export function shoot(s){
 if(!['ready','aim'].includes(s.phase))return;
 s.phase='slide';s.dy=7.8/Math.hypot(1,s.slope);
 s.dx=s.slope*s.dy;s.launch=s.t;s.events.push(['pop',s.t]);
}
export function flick(s){
 if(s.phase!=='slide'||s.level<3||s.flip||Math.abs(s.dx)<.05)return;
 s.dx=-s.dx;s.flip=[s.x,s.y,s.t];s.paths.push([s.x,s.y]);
 s.events.push(['pop',s.t]);
}
function stop(s,kind,index=-1){
 s.end={kind,index,t:s.t,x:s.x,y:s.y};s.paths.push([s.x,s.y]);
 s.hit=kind==='dish';s.phase='settle';s.events.push([s.hit||kind==='cat'?'pop':'click-hard',s.t]);
 s.center=s.hit&&Math.abs(s.x-s.plate)<.32;
}
function step(s,h){
 s.t+=h;
 if(s.end){
   if(s.t-s.end.t>=.38)s.phase='result';
   return;
 }
 s.plate=dish(s.c,s.t);
 if(s.phase!=='slide')return;
 const d=Math.min(h,(line-s.y)/s.dy);
 s.x+=s.dx*d;s.y+=s.dy*d;
 if(Math.abs(s.x)>rail){
   const edge=rail*Math.sign(s.x);
   const mark=[edge,s.y-(s.x-edge)*s.dy/s.dx,s.t];
   s.paths.push(mark.slice(0,2));s.bounces.push(mark);
   s.dx=-s.dx;s.x=2*edge-s.x;s.events.push(['click-hard',s.t]);
 }
 for(const [i,[x,y,r]] of s.c.cats.entries()){
   if(Math.hypot((s.x-x)/(1.27*r+.72),(s.y-y)/(1.19*r+.41))<1)return stop(s,'cat',i);
 }
 for(const [x,y] of s.c.cups||[]){
   if(Math.hypot((s.x-x)/1.29,(s.y-y)/.97)<1)return stop(s,'tea');
 }
 if(s.y>=line-1e-6)stop(s,Math.abs(s.x-s.plate)<=1.08?'dish':'miss');
}
export function tick(s,dt){
 if(s.phase==='result')return;
 if(s.phase==='ready'||s.phase==='aim'){s.t+=dt;s.plate=dish(s.c,s.t);return}
 while(dt>1e-9&&s.phase!=='result'){
   const h=Math.min(dt,1/240);step(s,h);dt-=h;
 }
}
// Only preview part of the path. The player judges the rest and any motion of the goal.
export function guide(s){
 const dots=[];
 const length=s.phase==='ready'?1.46:Math.min(8.1,4.96*Math.hypot(1,s.slope));
 for(let i=.83;i<length;i+=.35){
  const d=i/Math.hypot(1,s.slope),x=s.slope*d;
  dots.push([Math.abs(x)>rail?2*rail*Math.sign(x)-x:x,start+d]);
 }
 return dots;
}
