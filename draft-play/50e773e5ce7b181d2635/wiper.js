// All sheet coordinates use a 500 x 200 work surface centred on the swivel.
(() => {
  'use strict';
  const PI=Math.PI, tau=2*PI;
  function random(seed) {
    let s=(seed|0) ^ 0x5da7cce;
    return () => ((s=Math.imul(1664525,s)+1013904223|0)>>>0)/4294967296;
  }
  function stops(g,colors){
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
    return g;
  }
  function grad(c,x,y,u,v,...colors){return stops(c.createLinearGradient(x,y,u,v),colors)}
  function spot(c,x,y,r,...colors){return stops(c.createRadialGradient(x,y,0,x,y,r),colors)}
  function fill(c,paint){c.fillStyle=paint;c.fill()}
  function stroke(c,color,width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
  function oval(c,x,y,w,h,paint,a=0){
    c.beginPath();c.ellipse(x,y,w,h,a,0,tau);fill(c,paint);
  }
  function box(c,x,y,w,h,r,paint){
    c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);
    c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);
    c.closePath();fill(c,paint);
  }
  function curve(c,x,y,a,b,u,v,color,width){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,u,v);stroke(c,color,width);
  }
  function outline(c,seed){
    const rand=random(seed);
    c.beginPath();c.moveTo(-238,-98);
    for(let i=-232;i<=236;i+=4)c.lineTo(i,-98+Math.sin(i*.106)*.85+rand()*2-1);
    c.quadraticCurveTo(249,-100,248,-86);
    for(let i=-82;i<=86;i+=4)c.lineTo(248+rand()*2-1,i);
    c.quadraticCurveTo(248,99,235,98);
    for(let i=233;i>=-235;i-=4)c.lineTo(i,98+Math.sin(i*.09)*.89+rand()*2-1);
    c.quadraticCurveTo(-248,98,-248,86);
    for(let i=82;i>=-86;i-=4)c.lineTo(-248+rand()*2-1,i);
    c.quadraticCurveTo(-248,-98,-238,-98);c.closePath();
  }
  function fringe(c){
    const rand=random(73);
    for(let side=0;side<4;side++){
      const half=side%2?100:250;
      c.save();c.rotate(PI*side/2);
      c.lineCap='round';
      for(let n=0;n<half*3;n++){
        const x=(half-8)*(2*rand()-1),y=-(350-half),length=1+rand()**3*7;
        const slant=rand()*9-4;
        curve(c,x,y+5,x+slant,y-length,x+2*slant,y+rand()*2-1,
          rand()<.55?'#fffef5d6':'#cad1d1a1',rand()*.95+.3);
      }
      c.restore();
    }
  }
  function fibers(c,seed,count){
    const rand=random(seed);
    c.lineCap='round';
    for(let i=0;i<count;i++){
      const x=rand()*510-255,y=rand()*210-105,dx=rand()*26-13,dy=rand()*10-5;
      curve(c,x,y,x+dx*.5+rand()*5-2,y+dy*.5+rand()*5-2,x+dx,y+dy,
        rand()<.67?'#ffffff85':'#6c7d8d34',.28+rand()*.85);
    }
  }
  // Tufts pressed into staggered lozenges; a faint low edge is visible between them.
  function quilting(c){
    const rand=random(899);
    for(let row=-6;row<=6;row++){
      for(let k=-13;k<=13;k++){
        const x=k*21+(row%2)*10.5,y=row*16;
        const a=((row+k)%2?.49:-.49)+.07*(rand()-.5);
        const r=8+rand()*1.2;
        oval(c,x+.3,y+.6,r+1,6.8,'#71828b19',a);
        oval(c,x+.2,y,r,6.1,'#b0bdc08c',a);
        oval(c,x-.5,y-1,r-.1,6,'#e7edeb',a);
        oval(c,x-1,y-1.9,r-1,4.6,'#f9fbf7',a);
        oval(c,x-2,y-3,r-2,2.9,'#fff',a);
        oval(c,x+10.5,y,1.8,1.4,'#8190987c',a);
        oval(c,x+10.8,y+.55,1.7,.9,'#fbfffdbf',a);
      }
    }
  }
  function underside(c){
    const rand=random(21);
    c.save();
    outline(c,43);
    fill(c,grad(c,0,-99,0,99,'#e2e6e2','#f2f6f1','#e9edea','#eef2ed','#c1cacb'));
    c.clip();
    quilting(c);
    c.fillStyle=grad(c,-220,-85,200,80,'#ffffff43','#ffffff08','#7c90880c','#fffae533','#85979f18');
    c.fillRect(-250,-100,500,200);
    for(const s of [-1,1]){
      c.save();c.scale(s,s);
      c.fillStyle=grad(c,0,-100,0,-84,'#859599a0','#f9fffce0','#f2f5ee10');
      c.fillRect(-250,-100,500,18);
      c.fillStyle=grad(c,-250,0,-228,0,'#61717c80','#ffffff8c','#ffffff01');
      c.fillRect(-250,-100,22,200);
      for(let x=-245;x<245;x+=4){
        oval(c,x,-90+rand()*.7,1.38,.95,'#bac9c87c');
        oval(c,x,-89.3,1.4,.55,'#ffffffda');
      }
      c.restore();
    }
    fibers(c,85,8300);
    c.restore();fringe(c);
  }
  function clasp(c,x,y){
    // Radial creases where rolled-up cloth is pushed into a flexible slit.
    const rand=random(Math.floor(x+360+y));
    c.save(); c.translate(x,y);
    for(let k=0;k<21;k++){
      const a=rand()*tau,L=21+rand()*27;
      c.save();c.rotate(a);
      c.beginPath();c.moveTo(7,-4);c.quadraticCurveTo(19,0,L,rand()*6-3);
      c.quadraticCurveTo(19,4,8,4);c.closePath();
      fill(c,grad(c,0,-4,0,4,'#69757e29','#ffffffc4','#70828566','#62787a0a'));
      c.restore();
    }
    oval(c,0,1,18,15,grad(c,0,-13,0,16,'#adb7b8','#fff','#e6e9e6'));
    oval(c,0,0,15.8,13.3,spot(c,-3,-3,20,'#364850','#747f80','#c6cccb','#eee'));
    for(let i=0;i<6;i++){
      c.rotate(PI/3);
      c.beginPath();c.moveTo(3,1);c.lineTo(11,.7);
      c.quadraticCurveTo(15,6,6,10.1);c.lineTo(2,3);c.closePath();
      fill(c,grad(c,1,1,11,4,'#68757c','#bac1c2','#e5e7e5'));
      stroke(c,'#f9f9f5b8',.8);
    }
    oval(c,0,0,4.1,3.3,'#687276');
    c.restore();
  }
  function head(c){
    c.save();
    outline(c,43);fill(c,grad(c,0,-100,0,100,'#f8f7f1','#e8ecea','#dadfdf','#bac6c6'));
    c.clip();
    for(const s of [-1,1]){
      c.save();c.scale(s,s);
      c.fillStyle=grad(c,0,40,0,99,'#96a4a7','#edf1ed','#ffffff','#f2f4ed','#b7c2c4');
      c.fillRect(-250,40,500,60);
      c.fillStyle=grad(c,235,0,250,0,'#ebeeed00','#fafcf9','#919fa6');
      c.fillRect(232,-100,18,200);
      c.restore();
    }
    fibers(c,1199,4900);
    c.restore();fringe(c);
    // Under the two folded margins, only the white middle of the deck is exposed.
    box(c,-240,-49,480,103,19,grad(c,0,-48,0,54,
      '#64757a','#b0bfc0','#eef1ef','#fafbf8','#e8eeed','#b7c2c0','#869399'));
    box(c,-235,-42,470,85,15,grad(c,0,-42,0,42,'#fff','#f5f8f5','#e6eceb','#cdd8d8'));
    for(const s of [-1,1]){
      c.save();c.scale(s,s);
      c.beginPath();c.moveTo(-245,-59);c.lineTo(-230,-78);c.lineTo(230,-78);
      c.lineTo(245,-59);c.bezierCurveTo(227,-16,161,-19,107,-33);
      c.quadraticCurveTo(0,-49,-107,-33);
      c.bezierCurveTo(-152,-20,-226,-15,-245,-59);
      c.closePath();
      c.shadowColor='#263e4d69';c.shadowBlur=8;c.shadowOffsetY=4;
      fill(c,grad(c,0,-77,0,-24,'#fafbf7','#eceeea','#f5f8f6','#fcfff9','#d6dede'));
      c.shadowColor='transparent';c.clip();
      clasp(c,178,-53);clasp(c,-178,-53);
      fibers(c,11+s,2450);
      c.restore();
    }
    // Sloping moulded ribs beside the universal joint.
    for(const s of [-1,1]){
      c.save();c.scale(s,1);
      box(c,39,-13,77,26,13,grad(c,0,-13,0,13,'#fefefe','#fff','#e4eceb','#c1cccc'));
      c.restore();
    }
    oval(c,4,6,51,40,'#52636b44');
    oval(c,0,0,50,40,grad(c,-20,-37,20,37,'#fff','#e3e7e7','#b7c2c6','#71838b'));
    oval(c,0,-1,44,34,grad(c,-8,-33,0,32,'#adb9bd','#f4f6f3','#fff','#d6dede'));
    oval(c,0,0,34,30,'#6a7a7e');
    oval(c,0,-2,32,29,spot(c,-14,-19,54,'#fff','#d9e1e1','#65787f'));
  }
  function still(render){
    let canvas;
    return c=>{
      if(canvas===undefined){
        canvas=typeof OffscreenCanvas==='function'?new OffscreenCanvas(1040,448):
          (typeof document!=='undefined'?document.createElement('canvas'):null);
        if(canvas){
          canvas.width=1040;canvas.height=448;
          const a=canvas.getContext('2d',{willReadFrequently:true});
          if(a){a.setTransform(2,0,0,2,520,224);render(a)}
          else canvas=null;
        }
      }
      if(canvas)c.drawImage(canvas,-260,-112,520,224);
      else render(c);
    };
  }
  const showDeck=still(head),showCloth=still(underside);
  function lint(c,rand){
    const size=12+rand()*10;
    oval(c,0,0,size*1.7,size*1.4,spot(c,0,0,size*1.73,'#483f34aa','#6f64597e','#7a746a32','#998d7600'));
    for(let j=0;j<47;j++){
      const a=tau*rand(),d=size*rand()**1.5;
      const x=d*Math.cos(a)*1.24,y=d*Math.sin(a);
      const r=.5+rand()*2.6;
      oval(c,x,y,r*1.45,r,['#505054b8','#75695b96','#978b78aa','#3f372caf','#47433f78','#b4ada0c2'][j%6],a);
    }
    for(let k=0;k<18;k++){
      const x=(rand()-.5)*size*1.8,y=(rand()-.5)*size*1.22;
      curve(c,x,y,x-19*rand()+7,y-17*rand(),x+rand()*20-7,y+rand()*17-8,
        k%3?'#49423dab':'#ddd9ca9a',.5+rand()*.85);
    }
  }
  function strand(c,rand){
    const L=31+rand()*34,d=17+rand()*21,sign=rand()>.5?1:-1;
    c.scale(1,sign);
    c.beginPath();
    c.moveTo(-L,d*.66);c.bezierCurveTo(-L*.16,-d*1.65,-L*.43,d*.58,0,0);
    c.bezierCurveTo(L*.48,-d*.8,L*.95,d,L*1.12,-d*.37);
    stroke(c,'#3a291b22',4);
    stroke(c,grad(c,-L,0,L*1.1,0,'#6353419b','#3d3027','#2d231e','#544232','#53342ba8'),1.75);
    if(rand()<.62){
      c.beginPath();c.moveTo(-L*.72,-d*.6);
      c.bezierCurveTo(L*.36,d*1.1,L*.19,-d*.76,L*.44,d*.8);
      stroke(c,'#3e302bab',1.3);
    }
  }
  function debris(c,marks,top){
    if(!marks.length)return;
    c.save();c.lineCap='round';
    if(!top){outline(c,43);c.clip()}
    for(const m of marks){
      const rand=random(m.seed);
      c.save();
      const x=m.x*500,y=m.y*200;
      if(top){
        // Dust is caught under the rolled margin. Only the projecting edges show.
        const longitudinal=100-Math.abs(y)<=250-Math.abs(x);
        if(longitudinal) c.translate(x,(y>=0?1:-1)*97);
        else {c.translate((x>=0?1:-1)*247,y);c.rotate(PI/2)}
        c.scale(.7,.46);
        c.rotate((rand()-.5)*.62);
        if(m.crumb){c.restore();continue}
        if(m.hair){
          c.scale(.85,1.12);strand(c,rand);
        }else{
          oval(c,0,0,18,16,spot(c,0,0,18,'#44382bcc','#90857699','#826e5100'));
          for(let j=0;j<7;j++)oval(c,(rand()-.5)*25,(rand()-.5)*11,2+rand()*4,2+rand()*4,'#675b4d96');
        }
      }else{
        c.translate(x,y);
        c.rotate((rand()-.5)*PI);
        if(m.hair)strand(c,rand);
        else lint(c,rand);
      }
      c.restore();
    }
    c.restore();
  }
  function tufts(c,loft){
    if(!loft)return;
    const rng=random(228);
    for(const sign of [-1,1]){
      c.save();c.scale(1,sign);
      for(let col=0;col<12;col++){
        let t=loft[col],h=4+t*13;
        for(let j=0;j<18;j++){
          const x=-246+(col+rng())*41;
          curve(c,x,91,x+6,97+h,x+2+rng()*6,97+h*(.4+rng()*.66),j%3?'#fffef3e0':'#cbd1cdb8',3.9)
        }
      }
      c.restore()
    }
  }
  function shaft(c,length){
    c.save();
    // Hinge axis, axle end caps and the polished aluminium tube on its own pivot.
    c.fillStyle='#1f35423b';
    c.beginPath();c.moveTo(-10,9);c.lineTo(16,9);c.lineTo(48,length+12);c.lineTo(22,length+12);c.closePath();c.fill();
    box(c,-30,-18,60,36,10,grad(c,0,-18,0,18,'#fff','#dce4e4','#faffff','#83939b','#475e69'));
    for(const x of [-30,20]){
      box(c,x,-17,10,34,4,grad(c,0,-17,0,17,'#a1b4ba','#fcffff','#c0cecf','#677b85'));
    }
    c.fillStyle=grad(c,-10,0,10,0,'#758891','#cbd9df','#fff','#eff6fa','#d6dfe0','#a4b2b8','#829298','#d4dee2');
    c.fillRect(-10,12,20,Math.max(1,length));
    box(c,-16,-16,32,76,12,grad(c,-16,0,16,0,'#9fadb0','#fff','#fafbf9','#cbd5d6','#687d88'));
    oval(c,0,-4,14.8,11.3,grad(c,-4,-15,0,8,'#fff','#e7eceb','#cbd2d2'));
    box(c,-14,52,28,36,6,grad(c,-14,0,14,0,'#8c9ca4','#f3f8f8','#fff','#c7d3d4','#8c999e'));
    box(c,-14,60,28,6,1,grad(c,-14,0,14,0,'#45616f','#9fb6be','#6d8a95','#496571'));
    c.restore();
  }
  function place(c,x,y,w,angle){
    c.translate(x,y);c.rotate(angle);c.scale(w/500,w/500);
  }
  function shadow(c){
    for(let i=0;i<7;i++)box(c,-241-i*2,-87-i*2,495+i*4,197+i*4,16+i*2,'#281a1013');
    box(c,-246,-90,498,195,13,'#331a1022');
  }
  window.paintWiper=function(c,x,y,width,angle=0,marks=[],lean=0,bottom,loft){
    if(!(width>0))return;
    c.save();
    place(c,x,y,width,angle);
    shadow(c);tufts(c,loft);showDeck(c);debris(c,marks,true);
    c.rotate(-angle-lean);c.scale(1.48,1);
    const edge=bottom??(c.canvas?.height||y+width*4);
    shaft(c,Math.max(86,(edge-y+width*.12)/Math.cos(lean)*500/width));
    c.restore();
  };
  let sheetFor,renderSheet;window.paintSheet=function(c,x,y,width,angle=0,marks=[]){
    if(!(width>0))return;
    c.save();place(c,x,y,width,angle);
    shadow(c);if(sheetFor!==marks||!renderSheet){
      sheetFor=marks;renderSheet=still(a=>{showCloth(a);debris(a,marks,false)});
    }renderSheet(c);
    c.restore();
  };
})();
