// 600 x 276 work area. Only static cotton and fibre swatches are rasterized.
(() => {
  'use strict';
  const tau=Math.PI*2, rows=[-94,-31.5,31.5,94];
  function rng(seed){
    let v=(seed|0)^0x78515af;
    return ()=>((v=Math.imul(v,1664525)+1013904223|0)>>>0)/4294967296;
  }
  function tint(g,...stops){
    stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g;
  }
  const wash=(c,y,h,...stops)=>tint(c.createLinearGradient(0,y,0,y+h),...stops);
  function dot(c,x,y,w,h,p,a=0){
    c.fillStyle=p;c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fill();
  }
  function stroke(c,col,w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}
  function strand(c,x,y,m,n,u,v,col,w){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(m,n,u,v);stroke(c,col,w);
  }
  function layer(w,h,draw){
    const m=typeof OffscreenCanvas==='function'?new OffscreenCanvas(w,h):document.createElement('canvas');
    m.width=w;m.height=h;
    const a=m.getContext('2d');
    a.scale(2,2);a.lineCap='round';a.lineJoin='round';
    draw(a);return m;
  }
  function sheet(c){
    const rand=rng(29);
    c.translate(330,164);
    c.shadowColor='#1e191965';c.shadowBlur=21;c.shadowOffsetY=15;c.shadowOffsetX=5;
    c.fillStyle=wash(c,-127,254,'#fbfbf8','#c0cdd2','#dce4e5','#d2dbdf','#ecf1f0','#9daeb5');
    c.beginPath();c.moveTo(-295,-125);
    for(let i=-294;i<295;i+=4)c.lineTo(i,-124-rand()*3);
    for(let i=-122;i<123;i+=4)c.lineTo(295+rand()*3,i);
    for(let i=294;i>=-295;i-=4)c.lineTo(i,124+rand()*3);
    for(let i=122;i>-123;i-=4)c.lineTo(-295-rand()*3,i);
    c.closePath();c.fill();c.shadowColor='transparent';
    // Top-stitching and broken fibres at the hem.
    for(const s of [-1,1]){
      for(let i=-294;i<294;i+=1.1){
        const v=s*(125+rand()*4);
        strand(c,i,s*120,i+rand()*12-5,v+s*rand()*6,i+4,v,'#f7fbf9ab',.91);
        if(Math.round(i)%4===0)dot(c,i,s*121,1.3,.9,'#8999a8a8');
      }
      for(let y=-124;y<=124;y+=.84){
        const x=s*(297+rand()*5);
        strand(c,s*290,y,x+s*7,y+rand()*14-7,x,y+5,'#e9f0f1da',1);
      }
    }
    // Three open tracks of folded mesh. A dark hollow is visible through each loop.
    for(let row=-1;row<=1;row++){
      const y=63*row;
      c.fillStyle=wash(c,y-18,36,'#637484','#a4b0b5','#71848f','#c2cfd2','#9caeb7');
      c.fillRect(-296,y-18,592,36);
      for(let i=-27;i<=27;i++){
        const x=i*10.65,dy=y+rand()*2-1;
        const h=6+rand()*2;
        dot(c,x+1,dy+1,5.2,h,'#455a6982',.29);
        dot(c,x,dy,5.2,h,wash(c,dy-h,2*h,'#b1c1c9','#69818d','#a6b9c1'),.23);
        stroke(c,'#dfe8e9',2.3);
        strand(c,x-5,dy+4,x-3,dy-10,x+4,dy-5,'#ffffffec',1.5);
        strand(c,x-4,dy+4,x+2,dy+10,x+6,dy-3,'#fdfffcab',1.55);
        strand(c,x-6,dy-9,x,dy-13,x+5,dy-10,'#e4ebea',2);
      }
    }
    for(let i=0;i<3600;i++){
      const x=rand()*592-296,y=rand()*250-125;
      strand(c,x,y,x+rand()*9-4,y+rand()*12-6,x+rand()*11-5,y+rand()*10-5,
        rand()<.35?'#62819635':'#ffffff60',rand()*.8+.28);
    }
  }
  // A fan of long individual filaments. Taller tufts overhang the edge and shade
  // the next line of pockets. Both directions share the same anchor.
  function fan(c,seed){
    const rand=rng(seed);
    const bend=rand()*7-3.5;
    const g=wash(c,-34,68,'#ffffff00','#e1e8e9d6','#f7faf7','#ecf3f5','#c3d2d7','#99adb53a','#738b9800');
    dot(c,0,0,13.8,33,g,.08);
    for(let side of [-1,1]){
      for(let i=0;i<44;i++){
        const t=rand()*2-1,x=8.5*t;
        const h=(20+rand()*14-5*t*t)*side;
        const u=x*1.61+bend+rand()*6-3;
        const v=.7+rand()*1.15;
        const mid=(u+x)*.5+rand()*9-4;
        const shade=i<13?'#596f7e6f':i<25?'#b2c2c8bf':i%2?'#eaf1f2ee':'#ffffffec';
        strand(c,x,-side*2,mid,h*.73,u,h,shade,v);
        if(i%3===0)strand(c,x-.7,0,mid-1,h*.7,u+.6,h-3*side,'#ffffffc2',.6);
      }
    }
    for(let i=0;i<13;i++){
      const x=16*rand()-8;
      strand(c,x,rand()*7+2,x-7*rand(),-16,x+rand()*5,-6,'#ffffffae',rand()+.62);
    }
  }
  function swatches(c){
    for(let k=0;k<12;k++){
      c.save();c.translate(24+48*k,38);fan(c,71+13*k);c.restore();
    }
  }
  function brush(c,loft){
    const heights=[];
    for(let i=0;i<36;i++){
      const t=(i-1)/3,k=Math.floor(t),s=t-k;
      const at=j=>loft[Math.max(0,Math.min(11,j))]||0;
      heights.push(Math.max(0,Math.min(1,at(k)*(1-s)+s*at(k+1))));
    }
    for(let j=0;j<4;j++){
      const y=rows[j];
      for(let i=0;i<36;i++){
        const u=heights[i],h=12+u*13;
        const x=(i-17.5)*16.39;
        dot(c,x+u*4,y+h*.58,16,5+h*.66,'rgba(35,60,79,'+(.06+u*.19)+')');
        dot(c,x+u*5,y+h*.82,18,6+h*.57,'rgba(61,79,87,'+(.06+u*.12)+')');
      }
      for(let i=0;i<36;i++){
        const u=heights[i];
        const x=(i-17.5)*16.39,edge=(i===0?-1:i===35?1:0);
        const outer=(j===0?-1:j===3?1:0);
        const h=(.40+.40*u+.18*u*Math.abs(outer))*(1+Math.sin(i*11+j*20)*.052);
        const w=1+u*.12;
        const m=(i*7+j*5+Math.floor(i/4))%12;
        c.save();
        c.translate(x+edge*u*5,y+outer*u*10);
        c.transform(w,0,.28*(1-u)+Math.sin(i*9+j)*u*.14,h,0,0);
        c.globalAlpha*=.65+.35*u;
        c.drawImage(atlas,m*96,0,96,152,-24,-38,48,76);
        c.restore();
      }
    }
  }
  function particle(c,r){
    // Half-hidden golden crumb, with a folded lip crossing its near edge.
    const w=6+r()*4;
    dot(c,1.4,2.4,w*1.29,w*.94,'#534130a0');
    c.beginPath();
    for(let i=0;i<11;i++){
      const a=tau*i/11,d=w*(.76+.34*r());
      c.lineTo(d*Math.cos(a),d*.92*Math.sin(a));
    }
    c.closePath();c.fillStyle=wash(c,-w,w*2,'#ffd789','#d98c38','#a9581b','#71441b');c.fill();
    stroke(c,'#814515',1.1);
    for(let i=0;i<11;i++)dot(c,(r()-.5)*w*1.25,(r()-.5)*w*1.2,.5+r()*1.44,1,i%3?'#f9d689':'#9a571f');
    strand(c,-w-3,2,0,13,w+2,3,'#536c7ca5',4);
    strand(c,-w-3,1,.5,11,w+2,2,'#f4f8f6',3);
    strand(c,-w,6,1,10,w,0,'#eff2edc7',1.1);
  }
  function dirt(c,marks){
    for(const m of marks){
      const r=rng(m.seed);
      c.save();c.translate(600*m.x,276*m.y);
      if(m.crumb)particle(c,r);
      else{
        c.rotate((r()-.5)*1.6);
        if(m.hair){
          const l=r()*32+35,k=r()*20+18;
          c.beginPath();c.moveTo(-l,k*.61);c.bezierCurveTo(-l*.55,-k*1.21,-l*.33,k*.37,0,0);
          c.bezierCurveTo(l*.48,-k*.82,l*.46,k*1.12,l,-k*.22);
          stroke(c,'#3a261f31',4.4);stroke(c,'#42322adf',2.1);
          if(r()<.4)strand(c,-l*.74,-k*.38,l*.6,k,.6*l,-.33*k,'#2d231ddf',1.35);
        }else{
          const w=12+r()*12;
          dot(c,0,0,w*1.54,w*1.2,tint(c.createRadialGradient(0,0,0,0,0,w*1.53),'#453e38b6','#796e6197','#91774f00'));
          for(let k=0;k<47;k++){
            const a=r()*tau,d=r()*w,x=d*Math.cos(a),y=.68*d*Math.sin(a);
            dot(c,x,y,1+r()*3,.9+r()*1.96,['#635f59ae','#3e3a35bc','#8b8075cc','#aaa49e91'][k%4],a);
            if(k%4===0)strand(c,x,y,x+11*r()-7,y-9,x+12*r()-6,y+r()*12-6,'#483f37ba',1);
          }
        }
        for(let i=0;i<6;i++){
          const x=(r()-.5)*38;
          strand(c,x,10,x-5,-8,x+r()*8,-9,'#f6faf8a2',.66+r()*.84);
        }
      }
      c.restore();
    }
  }
  let back,atlas,composite,last;
  window.paintTufts=function(c,x,y,width,angle=0,loft=[],marks=[]){
    if(!(width>0))return;
    if(!back){
      back=layer(1320,656,sheet);
      atlas=layer(1152,152,swatches);
      composite=layer(1320,656,a=>a.translate(330,164));
    }
    const key=loft.join(',')+';'+marks.map(m=>[m.x,m.y,m.seed,!!m.hair,!!m.crumb].join(',')).join(';');
    if(key!==last){
      const a=composite.getContext('2d');
      a.clearRect(-330,-164,660,328);
      a.drawImage(back,-330,-164,660,328);brush(a,loft);
      a.save();a.beginPath();a.rect(-307,-137,614,274);a.clip();dirt(a,marks);a.restore();
      last=key;
    }
    c.save();c.translate(x,y);c.rotate(angle);c.scale(width/600,width/600);
    c.drawImage(composite,-330,-164,660,328);c.restore();
  };
})();
