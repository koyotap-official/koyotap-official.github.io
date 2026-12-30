export const tau=Math.PI*2,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const colors=[[1,.475,.055],[1,.063,.16],[.045,.65,1],[.56,.18,1],[.83,.9,1]];
export function space(w,h){
 const u=Math.min(w,h*.89);
 return {x:w*.5,y:h*(h<400?.417:.436),u}
}
export function sample(raw,count){
 const arc=[0];
 for(let i=1;i<raw.length;i++)arc.push(arc.at(-1)+dist(raw[i-1],raw[i]));
 const length=arc.at(-1);
 if(!length)return raw.slice(0,1);
 const n=count||Math.max(2,Math.ceil(length/.0043)),pts=[];
 let i=1;
 for(let k=0;k<=n;k++){
  const s=k*length/n;
  while(i<arc.length-1&&s>arc[i])i++;
  const a=raw[i-1],b=raw[i],f=clamp((s-arc[i-1])/(arc[i]-arc[i-1]||1));
  pts.push({x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f})
 }
 return pts
}
export function stroke(points,ink){
 const raw=sample(points);return {ink,dots:raw.length>1600?sample(raw,1599):raw}
}
// Text comes from the local system font. No value is added to a URL or sent to a server.
export function lettering(text,ink,w,h,ratio=.79){
 const paper=document.createElement('canvas'),c=paper.getContext('2d',{willReadFrequently:true});
 const font='bold 160px "Segoe UI","Yu Gothic","Hiragino Kaku Gothic ProN","Malgun Gothic",sans-serif';
 c.font=font;
 paper.width=Math.ceil(c.measureText(text).width)+64;paper.height=254;
 c.font=font;c.textBaseline='middle';c.fillStyle='white';c.fillText(text,32,121);
 const a=c.getImageData(0,0,paper.width,paper.height).data;
 let l=paper.width,r=0,t=paper.height,b=0,total=0;
 for(let j=3;j<a.length;j+=4)if(a[j]>96){
  const x=(j>>2)%paper.width,y=Math.floor((j>>2)/paper.width);
  l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);total++;
 }
 if(!total||r<=l||b<=t)return null;
 const {u}=space(w,h),unit=Math.min(Math.min(1.32,w/u)*ratio/(r-l),Math.min(.34,.277*h/u)*ratio/.79/(b-t));
 const step=Math.max(1.5,Math.sqrt(total/4600),.0024/unit);
 const dots=[];
 for(let y=t;y<=b;y+=step)for(let x=l;x<=r;x+=step){
  if(a[4*(Math.round(y)*paper.width+Math.round(x))+3]<96)continue;
  dots.push({x:(x-(l+r)*.5)*unit,y:(y-(t+b)*.5)*unit})
 }
 if(!dots.length)return null;
 return {ink,dots,type:true,dx:0,dy:0,width:(r-l)*unit,height:(b-t)*unit,grain:step*unit}
}
export function bounds(parts){
 let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;
 for(const part of parts)for(const p of part.dots){
  const x=p.x+(part.dx||0),y=p.y+(part.dy||0);
  l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)
 }
 return {x:(l+r)*.5,y:(t+b)*.5,w:Math.max(.015,r-l),h:Math.max(.015,b-t)}
}
export function fit(box,w,h){
 const u=Math.min(w*.845/box.w,h*.47/box.h,Math.min(w,h)*2.42);
 return {x:w*.5-box.x*u,y:h*.391-box.y*u,u}
}
export function build(parts){
 if(!parts.length)return null;
 const box=bounds(parts);
 const count=parts.reduce((s,p)=>s+p.dots.length,0), stride=Math.max(1,count/11400);
 const seeds=[];
 for(const part of parts){
  const dots=part.dots;
  const n=Math.max(1,Math.floor(dots.length/stride));
  for(let k=0;k<n;k++){
   const d=dots[Math.floor(k*dots.length/n)];
   seeds.push({x:d.x+(part.dx||0),y:d.y+(part.dy||0),ink:part.ink,letter:part.type,grain:part.grain||.0043,solo:dots.length<4})
  }
 }
 return {seeds,box,parts}
}
export function example(){
 const heart=[],twinkles=[];
 for(let i=0;i<=200;i++){
  const a=i*tau/200;
  heart.push({x:.296*Math.sin(a)**3,y:-(13*Math.cos(a)-5*Math.cos(a*2)-2*Math.cos(3*a)-Math.cos(4*a))*.016-.014})
 }
 for(const [x,y,col] of [[-.344,-.226,1],[.328,.17,2]]){
  const p=[];for(let i=0;i<=100;i++){const t=i*tau/100;p.push({x:x+.043*Math.cos(t)**3,y:y+.061*Math.sin(t)**3})}
  twinkles.push(stroke(p,col))
 }
 return build([stroke(heart,0),...twinkles])
}
