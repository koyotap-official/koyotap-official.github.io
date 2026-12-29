import {dogScene} from './dog.mjs?v=20261229-3d';
import {dx,dy,N} from './play.mjs?v=20261229-3d';
import {tools} from './tools.mjs?v=20261229-3d';

// Compatibility only for devices without WebGL2. Keep play and scoring available.
function posterScene(canvas,maps){
 const c=canvas.getContext('2d');
 return (coat,{o})=>{
  const img=maps[coat.breed||0];
  c.clearRect(0,0,1024,1280);c.save();c.translate(512,608);
  c.save();c.beginPath();c.ellipse(0,549,359,356,0,0,Math.PI*2);c.clip();
  c.drawImage(img,0,900,1024,415,-512,190,1024,415);c.restore();
  c.translate(o.x,o.y);c.rotate(o.a);c.beginPath();
  for(let i=0;i<N;i++)c.lineTo(dx[i]*coat.r[i],dy[i]*coat.r[i]);c.closePath();
  const [x,y,w,h,a]=[[225,-300,98,164,-.49],[342,10,105,198,.12],[252,-293,97,171,.18],[322,-248,96,163,-.55]][coat.breed||0];
  for(const s of [-1,1]){c.moveTo(x*s,y);c.ellipse(x*s,y,w,h,a*s,0,Math.PI*2);c.closePath()}
  c.clip();c.drawImage(img,-512,-710);c.restore()
 }
}
export function scene(canvas,overlay,image,first){
 const model=dogScene(canvas,image,first),draw=model||posterScene(canvas,image);
 const c=overlay.getContext('2d');
 const play=(coat,s)=>{draw(coat,s);tools(c,coat,s)};
 play.spatial=!!model;return play
}
