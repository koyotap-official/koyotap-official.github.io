// A plate moves as a unit. A cherry pops only the kernels already in that cheek.
export const trays=[
 [3,'rr','b','rrr'],
 [4,'bb','r','rrr','bb'],
 [5,'bbb','rr','bb','rrr'],
 [3,'yy','r','rr'],
 [4,'y','bb','r','bb','b'],
 [5,'r','yy','bbb','rrr','b'],
 [6,'yy','rr','bbb','rr','yy']
];
export function setup(level=0){
 const [capacity,...plates]=trays[level];
 return {level,capacity,plates,t:0,phase:'ready',held:-1,food:[[],[]],moves:[],events:[],end:null};
}
export function hold(a,side){
 if(a.phase!=='ready'||![-1,0,1].includes(side))return;
 a.held=side;
}
export function feed(a,side){
 if(a.phase!=='ready'||![0,1].includes(side))return false;
 const plate=a.plates[a.moves.length],old=a.food[side],pops=plate.includes('r')&&old.includes('y');
 const next=pops?old.flatMap(f=>f==='y'?['p','p']:[f]):old.slice();
 next.push(...plate);
 const hit=next.length<=a.capacity;
 a.moves.push({side,plate,old,next,t:a.t,pops,hit});
 a.events.push(['click-hard',a.t]);
 a.held=-1;a.phase='bite';return true;
}
export function tick(a,dt){
 if(a.phase==='result')return;
 a.t+=dt;
 if(a.phase==='ready')return;
 const m=a.moves.at(-1),age=a.t-m.t;
 if(a.phase==='bite'&&age>=.21){
  a.food[m.side]=m.next;
  a.events.push(['pop',m.t+.21]);if(m.pops)a.events.push(['pop',m.t+.33]);
  a.phase='chew';
  if(!m.hit||a.moves.length===a.plates.length){
   a.end={kind:m.hit?'full':m.pops?'burst':'spill',t:m.t+.21};
   a.hit=m.hit;
  }
 }
 const delay=a.end ? (a.hit ? .71 : .89) : (m.pops ? .5 : .32);
 if(a.phase==='chew'&&age>=delay){
  a.phase=a.end?'result':'ready';
 }
}
export function undo(a){
 if(a.phase!=='ready'||!a.moves.length||a.held>=0)return false;
 const m=a.moves.pop();a.food[m.side]=m.old;a.events.push(['click-hard',a.t]);
 return true;
}
