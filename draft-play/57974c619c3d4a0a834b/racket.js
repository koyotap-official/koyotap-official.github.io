/* Model units: the inside of the hoop measures 200 by 248. */
(() => {
  'use strict';
  const TAU = Math.PI * 2;
  const mains = Array.from({length:16}, (_, i) => (i - 7.5) * 11.2);
  const crosses = Array.from({length:19}, (_, i) => (i - 9) * 11.9);
  const span = x => 125 * Math.sqrt(1 - x * x / 10201);
  const breadth = y => 101 * Math.sqrt(1 - y * y / 15625);
  const sockets = [];
  for(const side of [-1,1]){
    mains.forEach(x => sockets.push([x, side * span(x)]));
    crosses.forEach(y => sockets.push([side * breadth(y), y]));
  }
  const stops = (c,x,y,u,v,...colors) => {
    const g = c.createLinearGradient(x,y,u,v);
    colors.forEach((color,i) => g.addColorStop(i / (colors.length - 1),color));
    return g;
  };
  function ink(c,color,width){
    c.lineWidth = width; c.strokeStyle = color; c.stroke();
  }
  function rim(c,width,color,start=0,end=TAU,rx=105,ry=129){
    c.beginPath(); c.ellipse(0,0,rx,ry,0,start,end); ink(c,color,width);
  }
  function grip(c){
    const wrap = stops(c,-13,0,13,0,'#687780','#d3dedf','#ffffff','#f7f8f5','#d6dbda','#b5c1c4','#677880');
    const band = stops(c,-15,0,15,0,'#08111a','#384656','#151d29','#0c151b','#06090f');
    c.fillStyle = band;
    c.fillRect(-10,207,20,48);
    c.fillRect(-13.6,237,27.2,165);
    c.fillStyle = wrap;
    c.fillRect(-13,238,26,160);
    c.save();
    c.beginPath(); c.rect(-13,238,26,160); c.clip();
    for(let y=232;y<=406;y+=14){
      c.beginPath(); c.moveTo(-14,y); c.quadraticCurveTo(1,y+2,14,y+10);
      ink(c,'#2d353c33',3.5); ink(c,'#49545c9c',1);
      c.beginPath(); c.moveTo(-14,y+1.3); c.quadraticCurveTo(1,y+3.3,14,y+11.3);
      ink(c,'#ffffffcd',1.2);
      c.fillStyle = '#65727950';
      for(let i=-9;i<=9;i+=4.5){
        c.fillRect(i,y+8+i*.32,.85,1.05); c.fillRect(i-1.5,y+12+i*.32,.85,1.05);
      }
    }
    c.restore();
    c.fillStyle=band;
    c.fillRect(-14,230,28,11); c.fillRect(-15,395,30,8);
    c.fillStyle='#3cdac5'; c.fillRect(-14,237,28,1.8); c.fillRect(-15,396,30,1.8);
    c.fillStyle='#c3ebeb'; c.fillRect(-14,236,28,.7);
  }
  function throat(c){
    // The two curved box sections join into a single graphite shaft.
    for(const side of [-1,1]){
      c.save(); c.scale(side,1);
      c.beginPath();
      c.moveTo(91,64); c.bezierCurveTo(68,110,13,165,11,223);
      c.lineTo(11,230); c.lineTo(-.6,230); c.lineTo(-.6,199);
      c.bezierCurveTo(2,164,57,103,80,64); c.closePath();
      c.fillStyle=stops(c,18,132,62,154,'#121d29','#00b4b0','#245053','#0b121e','#596976','#030913');
      c.fill(); ink(c,'#040a14',1.45);
      c.clip();
      c.beginPath(); c.moveTo(86,64); c.bezierCurveTo(67,104,6,164,6,219);
      ink(c,'#111e28',5);
      ink(c,stops(c,0,100,0,210,'#47e9da','#00a89a','#00454c','#1b343e'),2.7);
      c.beginPath(); c.moveTo(83,65); c.bezierCurveTo(60,105,3,161,1,208);
      ink(c,'#c7ffffcc',1.05);
      c.beginPath(); c.moveTo(91,64); c.bezierCurveTo(68,110,13,165,11,223);
      ink(c,side===1?'#2f505a':'#acdddb',3.6);
      for(let y=160;y<173;y+=5){
        c.beginPath(); c.moveTo(0,y-15);c.lineTo(49,y+7);
        ink(c,y===160?'#f2fcff':'#09c1b3',2);
      }
      c.restore();
    }
  }
  function frame(c){
    c.lineCap='butt'; c.lineJoin='round';
    grip(c); throat(c);
    const gloss=stops(c,-65,-121,73,118,
      '#080f1b','#536271','#152638','#0b101c','#273e47','#84a5af','#132430','#081018','#547078','#0b131f');
    rim(c,11.4,'#020711');
    rim(c,9.8,gloss);
    rim(c,6,'#0a1927');
    // Contrasting lacquer panels and fine carbon weave on both shoulders.
    for(const side of [-1,1]){
      c.save(); c.scale(side,1);
      rim(c,8.4,stops(c,0,-81,0,101,'#006877','#47f6d9','#00cabe','#008589','#20f5d3'),-.69,.66);
      rim(c,3.5,'#006e71',-.55,.49,107,131);
      rim(c,1.65,'#99fff2',-.63,.64,102.5,126.5);
      rim(c,1.2,'#f5ffff',-.77,-.43,107,131);
      for(const a of [-.74,-.70,.53,.60,.68,.78,.82]){
        c.beginPath();c.moveTo(101*Math.cos(a),125*Math.sin(a));
        c.lineTo(109*Math.cos(a+.045),133*Math.sin(a+.045));
        ink(c,a<.6?'#f2ffff':'#13bfb9',a===.60?4:1.9);
      }
      for(let a=.86;a<1.54;a+=.023){
        c.beginPath(); c.moveTo(103*Math.cos(a),127*Math.sin(a));
        c.lineTo(108*Math.cos(a+.026),132*Math.sin(a+.026)); ink(c,'#a5c0c337',.86);
      }
      c.restore();
    }
    // Raised head guard and molded edge.
    c.lineCap='round';
    rim(c,4.6,'#060b15',3.88,5.545,109.1,133.1);
    rim(c,1.45,'#41515f',3.895,5.53,109.2,133.2);
    for(let a=3.90;a<5.52;a+=.065)rim(c,1.65,'#060d16',a,a+.026,109.2,133.2);
    rim(c,1.0,'#bef4ff86',3.14,4.95,109.4,133.4);
    rim(c,1.0,'#c7fcff84',-.12,1.9,100.6,124.6);
    rim(c,1.45,'#efffffde',3.92,4.36,105,129);
    rim(c,1,'#cfffffd1',.86,1.23,105,129);
    for(const [x,y] of sockets){
      const a=Math.atan2(y/124,x/100);
      const u=1.5*Math.cos(a),v=1.5*Math.sin(a);
      c.beginPath(); c.ellipse(x+u,y+v,2.2,1.5,a,0,TAU);
      c.fillStyle='#040e17';c.fill();ink(c,'#91b4bd88',.6);
      c.beginPath(); c.moveTo(x-u*.6,y-v*.6); c.lineTo(x+u,y+v);
      ink(c,'#edf7fc',.87);
    }
  }
  let cache;
  function face(c){
    if(cache===undefined){
      cache=typeof OffscreenCanvas==='function'?new OffscreenCanvas(570,1360):
        (typeof document!=='undefined'?document.createElement('canvas'):null);
      if(cache){
        cache.width=570;cache.height=1360;
        const a=cache.getContext('2d');
        if(a){a.setTransform(2.5,0,0,2.5,285,345);frame(a)}
        else cache=null;
      }
    }
    if(cache)c.drawImage(cache,-114,-138,228,544);
    else frame(c);
  }
  function strings(c,kick,turn){
    c.beginPath();
    for(const x of mains){
      const h=span(x);
      c.moveTo(x,-h);
      c.quadraticCurveTo(x+kick*(turn*13-x*.16)*(h/125)**2,4*kick,x,h);
    }
    for(const y of crosses){
      const w=breadth(y);
      c.moveTo(-w,y); c.quadraticCurveTo(0,y+kick*(8-y*.14)*(w/101)**2,w,y);
    }
    ink(c,'rgba(20,35,40,.37)',2.15);
    ink(c,'rgba(255,255,246,.92)',1.13);
  }
  window.paintRacket=function paintRacket(c,x,y,r,tilt=0,kick=0,turn=0){
    if(!(r>0))return;
    kick=Math.max(0,Math.min(1,kick));turn=Math.max(-1,Math.min(1,turn));
    c.save();
    c.translate(x,y);c.rotate(tilt);
    c.scale((1-.065*turn*turn)*r/100,(1-.016*kick)*r/100);
    // Side wall of the hoop stays behind the strings as the face turns.
    const ox=turn*6,oy=3+1.5*kick;
    c.save();c.translate(ox,oy);
    rim(c,11.5,'#040c17');
    rim(c,9,stops(c,-106,-45,106,72,'#344a55','#0b141c','#1f3442','#05101a','#33515d'));
    rim(c,1.2,'#657c81',.44,2.66,109,133);
    c.restore();
    strings(c,kick,turn);
    face(c);
    c.restore();
  };
})();
