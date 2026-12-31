// Local units: the folded sheet is one unit wide. Its creases are x=0
// (both sheets) and y=0 (gold only). The outline never snaps to a circle.
const EPS=1e-9;
const dist=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y);
const turn=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
function side(a,b,c){
 const t=turn(a,b,c);
 return Math.abs(t)<=EPS*dist(a,b)?0:Math.sign(t)
}
const invalid=error=>({ok:false,error});

// Detect proper intersections, tangencies, overlaps and immediate retracing
// before smoothing. Adjacent segments are allowed to share one endpoint.
function crosses(points){
 const segments=[];
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i];
  if(i>1){
   const p=points[i-2];
   const reversing=(a.x-p.x)*(b.x-a.x)+(a.y-p.y)*(b.y-a.y)<0;
   if(reversing&&Math.abs(turn(p,a,b))<=EPS*dist(p,a))return true
  }
  segments.push({i,a,b,left:Math.min(a.x,b.x),right:Math.max(a.x,b.x),
   top:Math.min(a.y,b.y),bottom:Math.max(a.y,b.y)})
 }
 segments.sort((u,v)=>u.left-v.left);
 for(let i=0;i<segments.length;i++){
  const u=segments[i];
  for(let k=i+1;k<segments.length;k++){
   const v=segments[k];
   if(v.left>u.right+EPS)break;
   if(Math.abs(v.i-u.i)===1||v.bottom<u.top-EPS||v.top>u.bottom+EPS)continue;
   if(side(u.a,u.b,v.a)*side(u.a,u.b,v.b)<=0&&side(v.a,v.b,u.a)*side(v.a,v.b,u.b)<=0)return true
  }
 }
 return false
}

// Spatial sampling keeps a pause or a change of pointer frequency from
// affecting the score. Two short smoothing passes take out touch jitter.
function clean(points){
 const arc=[0];
 for(let i=1;i<points.length;i++)arc.push(arc[i-1]+dist(points[i-1],points[i]));
 const length=arc.at(-1),steps=Math.min(1200,Math.max(16,Math.ceil(length/.009)));
 let cut=[points[0]],j=1;
 for(let i=1;i<steps;i++){
  const s=length*i/steps;
  while(j<points.length-1&&s>arc[j])j++;
  const a=points[j-1],b=points[j],t=(s-arc[j-1])/(arc[j]-arc[j-1]);
  cut.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t})
 }
 cut.push(points.at(-1));
 for(let pass=0;pass<2;pass++){
  cut=cut.map((p,i)=>{
   if(i===0||i===steps)return p;
   const a=cut[i-1],b=cut[i+1];
   return {x:(a.x+2*p.x+b.x)/4,y:(a.y+2*p.y+b.y)/4}
  })
 }
 return cut
}

function unfold(cut,gold){
 // Traversal starts at the first cut point. Fold endpoints are shared
 // vertices, not extra edges. The caller closes the loop with closePath().
 const half=cut.slice();
 if(gold)for(let i=cut.length-2;i>=0;i--)half.push({x:cut[i].x,y:-cut[i].y});
 const outline=half.slice();
 for(let i=half.length-2;i>0;i--)outline.push({x:-half[i].x,y:half[i].y});
 return outline
}

export function cutShape(points,gold=false){
 if(!Array.isArray(points)||points.length<2)return invalid('open');
 const raw=[],height=gold?1:1.6;
 for(const p of points){
  if(!Number.isFinite(p?.x)||!Number.isFinite(p?.y)||p.x<0||p.x>=1||
    p.y<0||p.y>=height||(!gold&&p.y===0))return invalid('edge');
  if(!raw.length||dist(raw.at(-1),p)>EPS)raw.push({x:p.x,y:p.y})
 }
 if(raw.length<2)return invalid('small');
 const first=raw[0],last=raw.at(-1);
 if(first.x!==0||(gold?last.y:last.x)!==0)return invalid('open');
 if(gold?(first.y===0||last.x===0):Math.abs(last.y-first.y)<EPS)return invalid('small');
 if(!gold&&raw.length<3)return invalid('small');
 // Reflections cannot cross when each cut is simple and lies strictly
 // inside its own half/quadrant. Touching a fold earlier makes a pinch.
 if(raw.slice(1,-1).some(p=>p.x===0||(gold&&p.y===0))||crosses(raw))return invalid('cross');
 const cut=clean(raw);
 if(crosses(cut))return invalid('cross');
 const outline=unfold(cut,gold);
 let twiceArea=0,perimeter=0,a=outline.at(-1);
 for(const b of outline){
  twiceArea+=a.x*b.y-b.x*a.y;
  perimeter+=dist(a,b);a=b
 }
 const area=Math.abs(twiceArea)/2;
 if(area<.05||perimeter<EPS)return invalid('small');
 const score=Math.min(100,Math.round(1000*4*Math.PI*area/(perimeter*perimeter))/10);
 return {ok:true,outline,score,gold,area,perimeter,cut}
}

// Only the last third differs between each pair of sample gestures.
export function demoPath(gold=false,flawed=false){
 return Array.from({length:97},(_,i)=>{
  const t=i/96,angle=t*Math.PI/(gold?2:1),bend=flawed?Math.max(0,3*t-2):0;
  if(i===96)return gold ? {x:flawed ? .49 : .83,y:0} : {x:0,y:flawed ? .55 : .16};
  if(gold)return {x:.83*Math.sin(angle)-.34*bend*bend*(3-2*bend),y:.83*Math.cos(angle)};
  return {x:.64*Math.sin(angle),y:.8+.64*Math.cos(angle)+.39*bend*bend}
 })
}
