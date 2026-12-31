// A solid block uses the travel, transverse, and upright axes, in that order.
(() => {
  'use strict';
  const tau=Math.PI*2, halves=[5,17,21];
  const lacquer=[
    ['#ffa07d','#f15847','#a31d25'],
    ['#6de4c8','#0aa996','#00645e'],
    ['#9addff','#3c9cea','#2059a3'],
    ['#fff39a','#ffc139','#d5740a'],
    ['#e4c6ff','#af83ef','#6b4fac']
  ];
  const cache=new Map();
  function gradient(c,x,y,u,v,...colors){
    const g=c.createLinearGradient(x,y,u,v);
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
    return g;
  }
  function stroke(c,col,w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}
  function pip(c,x,y,bright){
    // The lower rim catches light, while the upper edge is recessed.
    const r=2.54;
    c.beginPath();c.arc(x,y,r,0,tau);
    c.fillStyle=gradient(c,x,y-r,x,y+r,'#442202ac','#5a301270','#fffaccf7');c.fill();
    c.beginPath();c.arc(x,y-.12,r-.55,0,tau);
    c.fillStyle=bright?gradient(c,x,y-2,x,y+1,'#a29474','#f3ead4','#fffdf1'):
      gradient(c,x,y-2,x,y+1,'#281600','#5e3215','#825436');
    c.fill();
  }
  const patterns=[
    [[0,0]], [[-1,-1],[1,1]], [[-1,-1],[0,0],[1,1]],
    [[-1,-1],[-1,1],[1,-1],[1,1]], [[-1,-1],[-1,1],[0,0],[1,-1],[1,1]],
    [[-1,-1],[-1,1],[0,-1],[0,1],[1,-1],[1,1]]
  ];
  function skin(color,axis,index){
    const face=axis===0,edge=axis===1;
    const key=axis*100+color*10+(face?index:0);
    if(cache.has(key))return cache.get(key);
    const w=edge?10:34,h=axis===2?10:42;
    const tex=typeof OffscreenCanvas==='function'?new OffscreenCanvas(w*4,h*4):document.createElement('canvas');
    tex.width=w*4;tex.height=h*4;
    const a=tex.getContext('2d');
    a.scale(4,4);
    const [pale,body,dark]=lacquer[color];
    a.fillStyle=gradient(a,0,0,w*.31,h,pale,body,body,dark);
    a.fillRect(0,0,w,h);
    // The thin maple stripe wraps the edge of each painted slab.
    if(!face){
      a.save();
      if(!edge){a.translate(0,10);a.rotate(-Math.PI/2)}
      const length=edge?42:34;
      a.fillStyle=gradient(a,0,0,10,0,dark,body,pale,body,dark);
      a.fillRect(0,0,10,length);
      a.fillStyle=gradient(a,0,0,0,length,'#d1884b','#ffe0a2','#ffeacc','#dea86d');
      a.fillRect(4.6,0,1.5,length);
      a.fillStyle='#7a451d73';a.fillRect(6.1,0,.28,length);a.restore();
    }
    let s=key*9547+71;
    const rand=()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296;
    a.save();
    if(axis!==2){a.translate(0,h);a.rotate(-Math.PI/2)}
    const len=axis===2?w:h,across=axis===2?h:w;
    for(let i=0;i<across*2.4;i++){
      const v=rand()*across;
      a.beginPath();a.moveTo(0,v);
      a.bezierCurveTo(len*.35,v-.84*rand(),len*.74,v+1.32*rand(),len,v+.4);
      stroke(a,i%2?'#612e0b20':'#fff6dc3b',.13+rand()*.33);
    }
    a.restore();
    if(face){
      a.fillStyle='#46261383';a.fillRect(3,20.2,28,1.31);
      a.fillStyle='#ffeeddad';a.fillRect(3,21.5,28,.65);
      for(let end=0;end<2;end++){
        for(const [u,v] of patterns[(index+2*end+color)%6]){
          pip(a,w/2+u*8.5,10.8+end*20.4+v*4.55,color!==3);
        }
      }
    }
    a.fillStyle=gradient(a,0,0,0,1.6,'#fff7cac9','#ffffff00');a.fillRect(0,0,w,1.6);
    a.fillStyle=gradient(a,0,0,1.4,0,'#fff3b98f','#ffffff00');a.fillRect(0,0,1.4,h);
    a.fillStyle=gradient(a,0,h-1.5,0,h,'#47100000','#42160071');a.fillRect(0,h-1.5,w,1.5);
    a.fillStyle='#4b1c1748';a.fillRect(w-.9,0,.9,h);
    cache.set(key,tex);return tex;
  }
  function hull(points){
    points.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
    const out=[];
    function add(p,base){
      while(out.length>base+1){
        const a=out[out.length-2],b=out[out.length-1];
        if((b[0]-a[0])*(p[1]-b[1])>(b[1]-a[1])*(p[0]-b[0])+1e-7)break;
        out.pop();
      }
      out.push(p);
    }
    for(const p of points)add(p,0);
    const base=out.length-1;
    for(let j=points.length-2;j>=0;j--)add(points[j],base);
    out.pop();return out;
  }
  function trace(c,pts){
    c.beginPath();c.moveTo(...pts[0]);
    for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);
    c.closePath();
  }
  function setup(b,index){
    const dx=Math.cos(b.dir),dy=Math.sin(b.dir);
    const t=b.tilt||0,f=Math.sin(t),g=Math.cos(t),q=Math.sign(t)*5;
    const axes=[[dx*g,dy*g,-f],[-dy,dx,0],[dx*f,dy*f,g]];
    // Hold the outside bottom edge fixed for either direction of fall.
    const offset=q*(1-g)+21*f;
    const X=b.x+dx*offset,Y=b.y+dy*offset,Z=q*f+21*g;
    const u=X-.1*Z,v=Y-.4*Z;
    const basis=axes.map(([x,y,z])=>[x-.10*z,y-.40*z,.1*x+.4*y+z]);
    const light=[],body=[];
    for(const i of [-5,5])for(const j of [-17,17])for(const k of [-21,21]){
      const d=g*i+f*k,x=X+dx*d-dy*j,y=Y+dy*d+dx*j,z=Z-i*f+k*g;
      body.push([x-.10*z,y-.40*z]);
      light.push([x-.31*z,y+.48*z]);
    }
    return {b,index,axes,basis,u,v,body:hull(body),light:hull(light),depth:.1*X+.4*Y+Z};
  }
  function shadow(c,obj){
    const {b,light}=obj;
    trace(c,light);
    stroke(c,'#572c1110',7);stroke(c,'#42180018',3.5);
    c.fillStyle='#3c160736';c.fill();
    const f=Math.sin(b.tilt||0),g=Math.cos(b.tilt||0);
    c.save();c.translate(b.x,b.y);c.rotate(b.dir);
    c.beginPath();c.rect(Math.sign(f)*5*(1-g)+Math.min(0,42*f)-5*g,-17,
      10*g+42*Math.abs(f),34);
    stroke(c,'#4118001b',3.8);stroke(c,'#3e170124',1.8);
    c.fillStyle='#3d130f25';c.fill();c.restore();
  }
  function face(c,obj,k){
    const {basis,axes,b,index}=obj;
    const [px,py,d]=basis[k];
    if(Math.abs(d)<.012)return;
    const sign=d>0?1:-1;
    const row=k===1?0:1,col=k===2?0:2;
    const across=(k===1?1:-1)*sign,down=k===2?1:-1;
    const A=basis[row][0]*across,B=basis[row][1]*across;
    const C=basis[col][0]*down,D=basis[col][1]*down;
    const w=2*halves[row],h=2*halves[col];
    const x=obj.u+px*sign*halves[k]-(A*w+C*h)/2;
    const y=obj.v+py*sign*halves[k]-(B*w+D*h)/2;
    c.save();c.transform(A,B,C,D,x,y);
    c.drawImage(skin(b.color|0,k,index%6),0,0,w,h);
    const [nx,ny,nz]=axes[k],brilliance=(.30*nx-.45*ny+.82*nz)*sign;
    if(brilliance<.42){
      c.fillStyle='rgba(49,14,9,'+((.42-brilliance)*.285)+')';
      c.fillRect(0,0,w,h);
    }else{
      c.fillStyle='rgba(255,252,200,'+((brilliance-.42)*.35)+')';
      c.fillRect(0,0,w,h);
    }
    c.restore();
  }
  function render(c,obj,t){
    const {body,b}=obj;
    // Trim the corners in screen space, even on an almost edge-on face.
    c.save();c.beginPath();
    const end=body[body.length-1];
    c.moveTo((body[0][0]+end[0])/2,(body[0][1]+end[1])/2);
    body.forEach(([x,y],i)=>{
      const next=body[(i+1)%body.length],prev=body[(i+body.length-1)%body.length];
      const a=Math.min(.48,1.58/Math.max(.01,Math.hypot(prev[0]-x,prev[1]-y)));
      const b=Math.min(.48,1.58/Math.max(.01,Math.hypot(next[0]-x,next[1]-y)));
      c.lineTo(x+a*(prev[0]-x),y+a*(prev[1]-y));
      c.quadraticCurveTo(x,y,x+b*(next[0]-x),y+b*(next[1]-y));
    });
    c.closePath();c.fillStyle=lacquer[b.color|0][2];c.fill();stroke(c,'#462615ae',1.22);
    c.clip();
    face(c,obj,0);face(c,obj,1);face(c,obj,2);
    c.restore();
    const near=Math.min(1,b.near||0);
    if(near>.025||b.hit){
      const intensity=b.hit?1:near*(.8+.2*Math.sin(t*8));
      c.save();c.globalAlpha*=intensity;trace(c,body);
      stroke(c,b.hit?'#f73922b2':'#ffb41078',5.2);
      stroke(c,b.hit?'#ffede2':'#fff492',1.85);
      if(b.hit){
        // Mark the actual point of contact even when the first tile lies flat.
        c.translate(b.x,b.y);
        for(let i=0;i<6;i++){
          c.rotate(tau/6);
          c.beginPath();c.moveTo(7,0);c.lineTo(12,0);
          stroke(c,'#af2816',4.3);stroke(c,'#fff6bc',2.1);
        }
      }
      c.restore();
    }
  }
  window.paintBlocks=function(c,blocks,clock=0){
    if(!blocks?.length)return;
    const models=blocks.map(setup).sort((a,b)=>a.depth-b.depth);
    c.save();c.lineJoin='round';c.lineCap='round';
    for(const m of models)shadow(c,m);
    for(const m of models)render(c,m,clock);
    c.restore();
  };
})();
