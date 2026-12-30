const Au=(function(){const e=typeof document<"u"&&document.createElement("link").relList;return e&&e.supports&&e.supports("modulepreload")?"modulepreload":"preload"})(),Tu=function(i,e){return new URL(i,e).href},el={},wu=function(e,t,n){let a=Promise.resolve();if(t&&t.length>0){let l=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(c=>({status:"fulfilled",value:c}),c=>({status:"rejected",reason:c}))))};const s=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),u=o?.nonce||o?.getAttribute("nonce");a=l(t.map(d=>{if(d=Tu(d,n),d in el)return;el[d]=!0;const h=d.endsWith(".css"),c=h?'[rel="stylesheet"]':"";if(!!n)for(let x=s.length-1;x>=0;x--){const m=s[x];if(m.href===d&&(!h||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${c}`))return;const v=document.createElement("link");if(v.rel=h?"stylesheet":Au,h||(v.as="script"),v.crossOrigin="",v.href=d,u&&v.setAttribute("nonce",u),document.head.appendChild(v),h)return new Promise((x,m)=>{v.addEventListener("load",x),v.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return a.then(s=>{for(const o of s||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},tl=new WeakMap;function Ru(i,e,t,n){if(n==="success"&&(t===7||t===3)||t<0||t>6)return!1;let a=tl.get(i);if(!a){a=i.createBuffer(1,i.sampleRate,i.sampleRate);let o=7211;const u=a.getChannelData(0);for(let l=0;l<u.length;l++)o=Math.imul(o,1664525)+1013904223>>>0,u[l]=o/2147483648-1;tl.set(i,a)}const r=(o,u,l,d,h=.001)=>{const c=i.createBufferSource(),p=i.createBiquadFilter(),v=i.createGain();c.buffer=a,p.type="bandpass",p.frequency.value=d,p.Q.value=.77,v.gain.setValueAtTime(1e-4,o),v.gain.exponentialRampToValueAtTime(l,o+h),v.gain.exponentialRampToValueAtTime(1e-4,o+u),c.connect(p).connect(v).connect(i.destination),c.start(o,o*.173%.25,u)},s=(o,u,l,d,h)=>{const c=i.createOscillator(),p=i.createGain();c.frequency.setValueAtTime(u,o),c.frequency.exponentialRampToValueAtTime(l,o+d),p.gain.setValueAtTime(1e-5,o),p.gain.exponentialRampToValueAtTime(h,o+.002),p.gain.exponentialRampToValueAtTime(1e-5,o+d),c.connect(p).connect(i.destination),c.start(o),c.stop(o+d)};if(t===0&&n==="crackle")r(e,.058,.24,4200),r(e+.023,.078,.33,1100),s(e+.022,337,140,.094,.16),s(e+.028,620,507,.059,.068);else if(t===1&&n==="crackle"){r(e,.52,.1,5100,.027),r(e+.05,.24,.086,1850,.011);for(let o=0;o<6;o++)r(e+o*.049,.019,.075,3250+1500*Math.sin(o+e*100))}else t>=2&&t<=5&&(t!==4||n==="crackle")?(r(e,.36,.075,t===2?2020:660,.025),s(e,t===2?405:182,t===2?730:303,.091,.046),s(e+.104,259,547,.087,.037)):(s(e,278,149,.086,.098),r(e,.059,.14,1320));return!0}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const co="186",Cu=0,nl=1,Pu=2,_a=1,yc=2,pa=3,_i=0,Vt=1,Jt=2,Gn=0,va=1,il=2,al=3,rl=4,Lu=5,Vi=100,Du=101,Iu=102,Uu=103,Nu=104,Fu=200,ku=201,Ou=202,zu=203,bc=204,Ec=205,Bu=206,Gu=207,Vu=208,Hu=209,Wu=210,Xu=211,qu=212,Yu=213,Ku=214,ps=0,ms=1,gs=2,Ea=3,_s=4,vs=5,xs=6,Ms=7,uo=0,Zu=1,$u=2,Tn=0,Ac=1,Tc=2,wc=3,ho=4,Rc=5,Cc=6,Pc=7,Lc=300,vi=301,$i=302,Lr=303,Dr=304,br=306,Ss=1e3,zn=1001,ys=1002,Pt=1003,Ju=1004,Fa=1005,kt=1006,Ir=1007,fi=1008,Yt=1009,Dc=1010,Ic=1011,Aa=1012,fo=1013,Cn=1014,gn=1015,Pn=1016,po=1017,mo=1018,Ta=1020,Uc=35902,Nc=35899,Fc=1021,kc=1022,_n=1023,Hn=1026,pi=1027,go=1028,_o=1029,xi=1030,vo=1031,xo=1033,lr=33776,cr=33777,ur=33778,dr=33779,bs=35840,Es=35841,As=35842,Ts=35843,ws=36196,Rs=37492,Cs=37496,Ps=37488,Ls=37489,mr=37490,Ds=37491,Is=37808,Us=37809,Ns=37810,Fs=37811,ks=37812,Os=37813,zs=37814,Bs=37815,Gs=37816,Vs=37817,Hs=37818,Ws=37819,Xs=37820,qs=37821,Ys=36492,Ks=36494,Zs=36495,$s=36283,Js=36284,gr=36285,Qs=36286,Qu=3200,_r=0,ju=1,ti="",Wt="srgb",vr="srgb-linear",xr="linear",at="srgb",Ur=7680,ed=519,td=512,nd=513,id=514,Mo=515,ad=516,rd=517,So=518,sd=519,od=35044,ld=35048,sl="300 es",An=2e3,wa=2001;function cd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){const i=Ra("canvas");return i.style.display="block",i}const ol={};function ll(...i){const e="THREE."+i.shift();console.log(e,...i)}function Oc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ie(...i){i=Oc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=Oc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Yi(...i){const e=i.join(" ");e in ol||(ol[e]=!0,Ie(...i))}function dd(i,e,t){return new Promise(function(n,a){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const hd={[ps]:ms,[gs]:xs,[_s]:Ms,[Ea]:vs,[ms]:ps,[xs]:gs,[Ms]:_s,[vs]:Ea};class Si{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const a=n[e];if(a!==void 0){const r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const a=n.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,e);e.target=null}}}const It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cl=1234567;const xa=Math.PI/180,Ca=180/Math.PI;function Qi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function yo(i,e){return(i%e+e)%e}function fd(i,e,t,n,a){return n+(i-e)*(a-n)/(t-e)}function pd(i,e,t){return i!==e?(t-i)/(e-i):0}function Ma(i,e,t){return(1-t)*i+t*e}function md(i,e,t,n){return Ma(i,e,1-Math.exp(-t*n))}function gd(i,e=1){return e-Math.abs(yo(i,e*2)-e)}function _d(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Md(i,e){return i+Math.random()*(e-i)}function Sd(i){return i*(.5-Math.random())}function yd(i){i!==void 0&&(cl=i);let e=cl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bd(i){return i*xa}function Ed(i){return i*Ca}function Ad(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Td(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rd(i,e,t,n,a){const r=Math.cos,s=Math.sin,o=r(t/2),u=s(t/2),l=r((e+n)/2),d=s((e+n)/2),h=r((e-n)/2),c=s((e-n)/2),p=r((n-e)/2),v=s((n-e)/2);switch(a){case"XYX":i.set(o*d,u*h,u*c,o*l);break;case"YZY":i.set(u*c,o*d,u*h,o*l);break;case"ZXZ":i.set(u*h,u*c,o*d,o*l);break;case"XZX":i.set(o*d,u*v,u*p,o*l);break;case"YXY":i.set(u*p,o*d,u*v,o*l);break;case"ZYZ":i.set(u*v,u*p,o*d,o*l);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const mi={DEG2RAD:xa,RAD2DEG:Ca,generateUUID:Qi,clamp:Xe,euclideanModulo:yo,mapLinear:fd,inverseLerp:pd,lerp:Ma,damp:md,pingpong:gd,smoothstep:_d,smootherstep:vd,randInt:xd,randFloat:Md,randFloatSpread:Sd,seededRandom:yd,degToRad:bd,radToDeg:Ed,isPowerOfTwo:Ad,ceilPowerOfTwo:Td,floorPowerOfTwo:wd,setQuaternionFromProperEuler:Rd,normalize:Bt,denormalize:Hi},zo=class zo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),a=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*a+e.x,this.y=r*a+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zo.prototype.isVector2=!0;let Le=zo;class ji{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,r,s,o){let u=n[a+0],l=n[a+1],d=n[a+2],h=n[a+3],c=r[s+0],p=r[s+1],v=r[s+2],x=r[s+3];if(h!==x||u!==c||l!==p||d!==v){let m=u*c+l*p+d*v+h*x;m<0&&(c=-c,p=-p,v=-v,x=-x,m=-m);let f=1-o;if(m<.9995){const M=Math.acos(m),w=Math.sin(M);f=Math.sin(f*M)/w,o=Math.sin(o*M)/w,u=u*f+c*o,l=l*f+p*o,d=d*f+v*o,h=h*f+x*o}else{u=u*f+c*o,l=l*f+p*o,d=d*f+v*o,h=h*f+x*o;const M=1/Math.sqrt(u*u+l*l+d*d+h*h);u*=M,l*=M,d*=M,h*=M}}e[t]=u,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,a,r,s){const o=n[a],u=n[a+1],l=n[a+2],d=n[a+3],h=r[s],c=r[s+1],p=r[s+2],v=r[s+3];return e[t]=o*v+d*h+u*p-l*c,e[t+1]=u*v+d*c+l*h-o*p,e[t+2]=l*v+d*p+o*c-u*h,e[t+3]=d*v-o*h-u*c-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,a=e._y,r=e._z,s=e._order,o=Math.cos,u=Math.sin,l=o(n/2),d=o(a/2),h=o(r/2),c=u(n/2),p=u(a/2),v=u(r/2);switch(s){case"XYZ":this._x=c*d*h+l*p*v,this._y=l*p*h-c*d*v,this._z=l*d*v+c*p*h,this._w=l*d*h-c*p*v;break;case"YXZ":this._x=c*d*h+l*p*v,this._y=l*p*h-c*d*v,this._z=l*d*v-c*p*h,this._w=l*d*h+c*p*v;break;case"ZXY":this._x=c*d*h-l*p*v,this._y=l*p*h+c*d*v,this._z=l*d*v+c*p*h,this._w=l*d*h-c*p*v;break;case"ZYX":this._x=c*d*h-l*p*v,this._y=l*p*h+c*d*v,this._z=l*d*v-c*p*h,this._w=l*d*h+c*p*v;break;case"YZX":this._x=c*d*h+l*p*v,this._y=l*p*h+c*d*v,this._z=l*d*v-c*p*h,this._w=l*d*h-c*p*v;break;case"XZY":this._x=c*d*h-l*p*v,this._y=l*p*h-c*d*v,this._z=l*d*v+c*p*h,this._w=l*d*h+c*p*v;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],a=t[4],r=t[8],s=t[1],o=t[5],u=t[9],l=t[2],d=t[6],h=t[10],c=n+o+h;if(c>0){const p=.5/Math.sqrt(c+1);this._w=.25/p,this._x=(d-u)*p,this._y=(r-l)*p,this._z=(s-a)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(d-u)/p,this._x=.25*p,this._y=(a+s)/p,this._z=(r+l)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(a+s)/p,this._y=.25*p,this._z=(u+d)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(s-a)/p,this._x=(r+l)/p,this._y=(u+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,a=e._y,r=e._z,s=e._w,o=t._x,u=t._y,l=t._z,d=t._w;return this._x=n*d+s*o+a*l-r*u,this._y=a*d+s*u+r*o-n*l,this._z=r*d+s*l+n*u-a*o,this._w=s*d-n*o-a*u-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,a=e._y,r=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,a=-a,r=-r,s=-s,o=-o);let u=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);u=Math.sin(u*l)/d,t=Math.sin(t*l)/d,this._x=this._x*u+n*t,this._y=this._y*u+a*t,this._z=this._z*u+r*t,this._w=this._w*u+s*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+a*t,this._z=this._z*u+r*t,this._w=this._w*u+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Bo=class Bo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ul.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ul.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*a,this.y=r[1]*t+r[4]*n+r[7]*a,this.z=r[2]*t+r[5]*n+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*a+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*a+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*a+r[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,a=this.z,r=e.x,s=e.y,o=e.z,u=e.w,l=2*(s*a-o*n),d=2*(o*t-r*a),h=2*(r*n-s*t);return this.x=t+u*l+s*h-o*d,this.y=n+u*d+o*l-r*h,this.z=a+u*h+r*d-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a,this.y=r[1]*t+r[5]*n+r[9]*a,this.z=r[2]*t+r[6]*n+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,a=e.y,r=e.z,s=t.x,o=t.y,u=t.z;return this.x=a*u-r*o,this.y=r*s-n*u,this.z=n*o-a*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nr.copy(this).projectOnVector(e),this.sub(Nr)}reflect(e){return this.sub(Nr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bo.prototype.isVector3=!0;let z=Bo;const Nr=new z,ul=new ji,Go=class Go{constructor(e,t,n,a,r,s,o,u,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,u,l)}set(e,t,n,a,r,s,o,u,l){const d=this.elements;return d[0]=e,d[1]=a,d[2]=o,d[3]=t,d[4]=r,d[5]=u,d[6]=n,d[7]=s,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[3],u=n[6],l=n[1],d=n[4],h=n[7],c=n[2],p=n[5],v=n[8],x=a[0],m=a[3],f=a[6],M=a[1],w=a[4],S=a[7],A=a[2],y=a[5],R=a[8];return r[0]=s*x+o*M+u*A,r[3]=s*m+o*w+u*y,r[6]=s*f+o*S+u*R,r[1]=l*x+d*M+h*A,r[4]=l*m+d*w+h*y,r[7]=l*f+d*S+h*R,r[2]=c*x+p*M+v*A,r[5]=c*m+p*w+v*y,r[8]=c*f+p*S+v*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],u=e[6],l=e[7],d=e[8];return t*s*d-t*o*l-n*r*d+n*o*u+a*r*l-a*s*u}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],u=e[6],l=e[7],d=e[8],h=d*s-o*l,c=o*u-d*r,p=l*r-s*u,v=t*h+n*c+a*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return e[0]=h*x,e[1]=(a*l-d*n)*x,e[2]=(o*n-a*s)*x,e[3]=c*x,e[4]=(d*t-a*u)*x,e[5]=(a*r-o*t)*x,e[6]=p*x,e[7]=(n*u-l*t)*x,e[8]=(s*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,r,s,o){const u=Math.cos(r),l=Math.sin(r);return this.set(n*u,n*l,-n*(u*s+l*o)+s+e,-a*l,a*u,-a*(-l*s+u*o)+o+t,0,0,1),this}scale(e,t){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fr.makeScale(e,t)),this}rotate(e){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fr.makeRotation(-e)),this}translate(e,t){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Go.prototype.isMatrix3=!0;let Ne=Go;const Fr=new Ne,dl=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hl=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cd(){const i={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(a,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===at&&(a.r=Vn(a.r),a.g=Vn(a.g),a.b=Vn(a.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===at&&(a.r=Ki(a.r),a.g=Ki(a.g),a.b=Ki(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ti?xr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,s){return a.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,r){return Yi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(a,r)},toWorkingColorSpace:function(a,r){return Yi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(a,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vr]:{primaries:e,whitePoint:n,transfer:xr,toXYZ:dl,fromXYZ:hl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:at,toXYZ:dl,fromXYZ:hl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}const Ze=Cd();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ti;class Pd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ti===void 0&&(Ti=Ra("canvas")),Ti.width=e.width,Ti.height=e.height;const a=Ti.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=Ti}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ra("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const a=n.getImageData(0,0,e.width,e.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=Vn(r[s]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ld=0;class bo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(kr(a[s].image)):r.push(kr(a[s]))}else r=kr(a);n.url=r}return t||(e.images[this.uuid]=n),n}}function kr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}let Dd=0;const Or=new z;class Ot extends Si{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,n=zn,a=zn,r=kt,s=fi,o=_n,u=Yt,l=Ot.DEFAULT_ANISOTROPY,d=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Qi(),this.name="",this.source=new bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=u,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Or).x}get height(){return this.source.getSize(Or).y}get depth(){return this.source.getSize(Or).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ss:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case ys:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ss:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case ys:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Lc;Ot.DEFAULT_ANISOTROPY=1;const Vo=class Vo{constructor(e=0,t=0,n=0,a=1){this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*a+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*a+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*a+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,r;const u=e.elements,l=u[0],d=u[4],h=u[8],c=u[1],p=u[5],v=u[9],x=u[2],m=u[6],f=u[10];if(Math.abs(d-c)<.01&&Math.abs(h-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(d+c)<.1&&Math.abs(h+x)<.1&&Math.abs(v+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(l+1)/2,S=(p+1)/2,A=(f+1)/2,y=(d+c)/4,R=(h+x)/4,_=(v+m)/4;return w>S&&w>A?w<.01?(n=0,a=.707106781,r=.707106781):(n=Math.sqrt(w),a=y/n,r=R/n):S>A?S<.01?(n=.707106781,a=0,r=.707106781):(a=Math.sqrt(S),n=y/a,r=_/a):A<.01?(n=.707106781,a=.707106781,r=0):(r=Math.sqrt(A),n=R/r,a=_/r),this.set(n,a,r,t),this}let M=Math.sqrt((m-v)*(m-v)+(h-x)*(h-x)+(c-d)*(c-d));return Math.abs(M)<.001&&(M=1),this.x=(m-v)/M,this.y=(h-x)/M,this.z=(c-d)/M,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vo.prototype.isVector4=!0;let pt=Vo;class Id extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];const a={width:e,height:t,depth:n.depth},r=new Ot(a),s=n.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new bo(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vn extends Id{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class zc extends Ot{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ud extends Ot{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const yr=class yr{constructor(e,t,n,a,r,s,o,u,l,d,h,c,p,v,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,u,l,d,h,c,p,v,x,m)}set(e,t,n,a,r,s,o,u,l,d,h,c,p,v,x,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=a,f[1]=r,f[5]=s,f[9]=o,f[13]=u,f[2]=l,f[6]=d,f[10]=h,f[14]=c,f[3]=p,f[7]=v,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,a=1/wi.setFromMatrixColumn(e,0).length(),r=1/wi.setFromMatrixColumn(e,1).length(),s=1/wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,a=e.y,r=e.z,s=Math.cos(n),o=Math.sin(n),u=Math.cos(a),l=Math.sin(a),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const c=s*d,p=s*h,v=o*d,x=o*h;t[0]=u*d,t[4]=-u*h,t[8]=l,t[1]=p+v*l,t[5]=c-x*l,t[9]=-o*u,t[2]=x-c*l,t[6]=v+p*l,t[10]=s*u}else if(e.order==="YXZ"){const c=u*d,p=u*h,v=l*d,x=l*h;t[0]=c+x*o,t[4]=v*o-p,t[8]=s*l,t[1]=s*h,t[5]=s*d,t[9]=-o,t[2]=p*o-v,t[6]=x+c*o,t[10]=s*u}else if(e.order==="ZXY"){const c=u*d,p=u*h,v=l*d,x=l*h;t[0]=c-x*o,t[4]=-s*h,t[8]=v+p*o,t[1]=p+v*o,t[5]=s*d,t[9]=x-c*o,t[2]=-s*l,t[6]=o,t[10]=s*u}else if(e.order==="ZYX"){const c=s*d,p=s*h,v=o*d,x=o*h;t[0]=u*d,t[4]=v*l-p,t[8]=c*l+x,t[1]=u*h,t[5]=x*l+c,t[9]=p*l-v,t[2]=-l,t[6]=o*u,t[10]=s*u}else if(e.order==="YZX"){const c=s*u,p=s*l,v=o*u,x=o*l;t[0]=u*d,t[4]=x-c*h,t[8]=v*h+p,t[1]=h,t[5]=s*d,t[9]=-o*d,t[2]=-l*d,t[6]=p*h+v,t[10]=c-x*h}else if(e.order==="XZY"){const c=s*u,p=s*l,v=o*u,x=o*l;t[0]=u*d,t[4]=-h,t[8]=l*d,t[1]=c*h+x,t[5]=s*d,t[9]=p*h-v,t[2]=v*h-p,t[6]=o*d,t[10]=x*h+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nd,e,Fd)}lookAt(e,t,n){const a=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Zn.crossVectors(n,Xt),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Zn.crossVectors(n,Xt)),Zn.normalize(),ka.crossVectors(Xt,Zn),a[0]=Zn.x,a[4]=ka.x,a[8]=Xt.x,a[1]=Zn.y,a[5]=ka.y,a[9]=Xt.y,a[2]=Zn.z,a[6]=ka.z,a[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[4],u=n[8],l=n[12],d=n[1],h=n[5],c=n[9],p=n[13],v=n[2],x=n[6],m=n[10],f=n[14],M=n[3],w=n[7],S=n[11],A=n[15],y=a[0],R=a[4],_=a[8],T=a[12],P=a[1],k=a[5],C=a[9],G=a[13],L=a[2],V=a[6],Q=a[10],$=a[14],te=a[3],Y=a[7],j=a[11],ie=a[15];return r[0]=s*y+o*P+u*L+l*te,r[4]=s*R+o*k+u*V+l*Y,r[8]=s*_+o*C+u*Q+l*j,r[12]=s*T+o*G+u*$+l*ie,r[1]=d*y+h*P+c*L+p*te,r[5]=d*R+h*k+c*V+p*Y,r[9]=d*_+h*C+c*Q+p*j,r[13]=d*T+h*G+c*$+p*ie,r[2]=v*y+x*P+m*L+f*te,r[6]=v*R+x*k+m*V+f*Y,r[10]=v*_+x*C+m*Q+f*j,r[14]=v*T+x*G+m*$+f*ie,r[3]=M*y+w*P+S*L+A*te,r[7]=M*R+w*k+S*V+A*Y,r[11]=M*_+w*C+S*Q+A*j,r[15]=M*T+w*G+S*$+A*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],a=e[8],r=e[12],s=e[1],o=e[5],u=e[9],l=e[13],d=e[2],h=e[6],c=e[10],p=e[14],v=e[3],x=e[7],m=e[11],f=e[15],M=u*p-l*c,w=o*p-l*h,S=o*c-u*h,A=s*p-l*d,y=s*c-u*d,R=s*h-o*d;return t*(x*M-m*w+f*S)-n*(v*M-m*A+f*y)+a*(v*w-x*A+f*R)-r*(v*S-x*y+m*R)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],a=e[8],r=e[1],s=e[5],o=e[9],u=e[2],l=e[6],d=e[10];return t*(s*d-o*l)-n*(r*d-o*u)+a*(r*l-s*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],u=e[6],l=e[7],d=e[8],h=e[9],c=e[10],p=e[11],v=e[12],x=e[13],m=e[14],f=e[15],M=t*o-n*s,w=t*u-a*s,S=t*l-r*s,A=n*u-a*o,y=n*l-r*o,R=a*l-r*u,_=d*x-h*v,T=d*m-c*v,P=d*f-p*v,k=h*m-c*x,C=h*f-p*x,G=c*f-p*m,L=M*G-w*C+S*k+A*P-y*T+R*_;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/L;return e[0]=(o*G-u*C+l*k)*V,e[1]=(a*C-n*G-r*k)*V,e[2]=(x*R-m*y+f*A)*V,e[3]=(c*y-h*R-p*A)*V,e[4]=(u*P-s*G-l*T)*V,e[5]=(t*G-a*P+r*T)*V,e[6]=(m*S-v*R-f*w)*V,e[7]=(d*R-c*S+p*w)*V,e[8]=(s*C-o*P+l*_)*V,e[9]=(n*P-t*C-r*_)*V,e[10]=(v*y-x*S+f*M)*V,e[11]=(h*S-d*y-p*M)*V,e[12]=(o*T-s*k-u*_)*V,e[13]=(t*k-n*T+a*_)*V,e[14]=(x*w-v*A-m*M)*V,e[15]=(d*A-h*w+c*M)*V,this}scale(e){const t=this.elements,n=e.x,a=e.y,r=e.z;return t[0]*=n,t[4]*=a,t[8]*=r,t[1]*=n,t[5]*=a,t[9]*=r,t[2]*=n,t[6]*=a,t[10]*=r,t[3]*=n,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),a=Math.sin(t),r=1-n,s=e.x,o=e.y,u=e.z,l=r*s,d=r*o;return this.set(l*s+n,l*o-a*u,l*u+a*o,0,l*o+a*u,d*o+n,d*u-a*s,0,l*u-a*o,d*u+a*s,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,r,s){return this.set(1,n,r,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){const a=this.elements,r=t._x,s=t._y,o=t._z,u=t._w,l=r+r,d=s+s,h=o+o,c=r*l,p=r*d,v=r*h,x=s*d,m=s*h,f=o*h,M=u*l,w=u*d,S=u*h,A=n.x,y=n.y,R=n.z;return a[0]=(1-(x+f))*A,a[1]=(p+S)*A,a[2]=(v-w)*A,a[3]=0,a[4]=(p-S)*y,a[5]=(1-(c+f))*y,a[6]=(m+M)*y,a[7]=0,a[8]=(v+w)*R,a[9]=(m-M)*R,a[10]=(1-(c+x))*R,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let s=wi.set(a[0],a[1],a[2]).length();const o=wi.set(a[4],a[5],a[6]).length(),u=wi.set(a[8],a[9],a[10]).length();r<0&&(s=-s),tn.copy(this);const l=1/s,d=1/o,h=1/u;return tn.elements[0]*=l,tn.elements[1]*=l,tn.elements[2]*=l,tn.elements[4]*=d,tn.elements[5]*=d,tn.elements[6]*=d,tn.elements[8]*=h,tn.elements[9]*=h,tn.elements[10]*=h,t.setFromRotationMatrix(tn),n.x=s,n.y=o,n.z=u,this}makePerspective(e,t,n,a,r,s,o=An,u=!1){const l=this.elements,d=2*r/(t-e),h=2*r/(n-a),c=(t+e)/(t-e),p=(n+a)/(n-a);let v,x;if(u)v=r/(s-r),x=s*r/(s-r);else if(o===An)v=-(s+r)/(s-r),x=-2*s*r/(s-r);else if(o===wa)v=-s/(s-r),x=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,a,r,s,o=An,u=!1){const l=this.elements,d=2/(t-e),h=2/(n-a),c=-(t+e)/(t-e),p=-(n+a)/(n-a);let v,x;if(u)v=1/(s-r),x=s/(s-r);else if(o===An)v=-2/(s-r),x=-(s+r)/(s-r);else if(o===wa)v=-1/(s-r),x=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=c,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};yr.prototype.isMatrix4=!0;let ht=yr;const wi=new z,tn=new ht,Nd=new z(0,0,0),Fd=new z(1,1,1),Zn=new z,ka=new z,Xt=new z,fl=new ht,pl=new ji;class Wn{constructor(e=0,t=0,n=0,a=Wn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const a=e.elements,r=a[0],s=a[4],o=a[8],u=a[1],l=a[5],d=a[9],h=a[2],c=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(c,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(c,p),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(c,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pl.setFromEuler(this),this.setFromQuaternion(pl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wn.DEFAULT_ORDER="XYZ";class Eo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let kd=0;const ml=new z,Ri=new ji,Ln=new ht,Oa=new z,na=new z,Od=new z,zd=new ji,gl=new z(1,0,0),_l=new z(0,1,0),vl=new z(0,0,1),xl={type:"added"},Bd={type:"removed"},Ci={type:"childadded",child:null},zr={type:"childremoved",child:null};class bt extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new z,t=new Wn,n=new ji,a=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ne}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.premultiply(Ri),this}rotateX(e){return this.rotateOnAxis(gl,e)}rotateY(e){return this.rotateOnAxis(_l,e)}rotateZ(e){return this.rotateOnAxis(vl,e)}translateOnAxis(e,t){return ml.copy(e).applyQuaternion(this.quaternion),this.position.add(ml.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gl,e)}translateY(e){return this.translateOnAxis(_l,e)}translateZ(e){return this.translateOnAxis(vl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oa.copy(e):Oa.set(e,t,n);const a=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(na,Oa,this.up):Ln.lookAt(Oa,na,this.up),this.quaternion.setFromRotationMatrix(Ln),a&&(Ln.extractRotation(a.matrixWorld),Ri.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xl),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bd),zr.child=e,this.dispatchEvent(zr),zr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xl),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,Od),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,zd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,a=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*a,r[13]+=n-r[1]*t-r[5]*n-r[9]*a,r[14]+=a-r[2]*t-r[6]*n-r[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const u=o.shapes;if(Array.isArray(u))for(let l=0,d=u.length;l<d;l++){const h=u[l];r(e.shapes,h)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let u=0,l=this.material.length;u<l;u++)o.push(r(e.materials,this.material[u]));a.material=o}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const u=this.animations[o];a.animations.push(r(e.animations,u))}}if(t){const o=s(e.geometries),u=s(e.materials),l=s(e.textures),d=s(e.images),h=s(e.shapes),c=s(e.skeletons),p=s(e.animations),v=s(e.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),c.length>0&&(n.skeletons=c),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=a,n;function s(o){const u=[];for(const l in o){const d=o[l];delete d.metadata,u.push(d)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const a=e.children[n];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}bt.DEFAULT_UP=new z(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Qt extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gd={type:"move"};class Br{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,r=null,s=null;const o=this._targetRay,u=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],c=d.position.distanceTo(h.position),p=.02,v=.005;l.inputState.pinching&&c>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&c<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gd)))}return o!==null&&(o.visible=a!==null),u!==null&&(u.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},za={h:0,s:0,l:0};function Gr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=Ze.workingColorSpace){if(e=yo(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=Gr(s,r,e+1/3),this.g=Gr(s,r,e),this.b=Gr(s,r,e-1/3)}return Ze.colorSpaceToWorking(this,a),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const n=Bc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return Ze.workingToColorSpace(Ut.copy(this),e),Math.round(Xe(Ut.r*255,0,255))*65536+Math.round(Xe(Ut.g*255,0,255))*256+Math.round(Xe(Ut.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Ut.copy(this),t);const n=Ut.r,a=Ut.g,r=Ut.b,s=Math.max(n,a,r),o=Math.min(n,a,r);let u,l;const d=(o+s)/2;if(o===s)u=0,l=0;else{const h=s-o;switch(l=d<=.5?h/(s+o):h/(2-s-o),s){case n:u=(a-r)/h+(a<r?6:0);break;case a:u=(r-n)/h+2;break;case r:u=(n-a)/h+4;break}u/=6}return e.h=u,e.s=l,e.l=d,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Wt){Ze.workingToColorSpace(Ut.copy(this),e);const t=Ut.r,n=Ut.g,a=Ut.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(za);const n=Ma($n.h,za.h,t),a=Ma($n.s,za.s,t),r=Ma($n.l,za.l,t);return this.setHSL(n,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*a,this.g=r[1]*t+r[4]*n+r[7]*a,this.b=r[2]*t+r[5]*n+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ut=new Fe;Fe.NAMES=Bc;class Gc extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const nn=new z,Dn=new z,Vr=new z,In=new z,Pi=new z,Li=new z,Ml=new z,Hr=new z,Wr=new z,Xr=new z,qr=new pt,Yr=new pt,Kr=new pt;class mn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),nn.subVectors(e,t),a.cross(nn);const r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,n,a,r){nn.subVectors(a,t),Dn.subVectors(n,t),Vr.subVectors(e,t);const s=nn.dot(nn),o=nn.dot(Dn),u=nn.dot(Vr),l=Dn.dot(Dn),d=Dn.dot(Vr),h=s*l-o*o;if(h===0)return r.set(0,0,0),null;const c=1/h,p=(l*u-o*d)*c,v=(s*d-o*u)*c;return r.set(1-p-v,v,p)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,n,a,r,s,o,u){return this.getBarycoord(e,t,n,a,In)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,In.x),u.addScaledVector(s,In.y),u.addScaledVector(o,In.z),u)}static getInterpolatedAttribute(e,t,n,a,r,s){return qr.setScalar(0),Yr.setScalar(0),Kr.setScalar(0),qr.fromBufferAttribute(e,t),Yr.fromBufferAttribute(e,n),Kr.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(qr,r.x),s.addScaledVector(Yr,r.y),s.addScaledVector(Kr,r.z),s}static isFrontFacing(e,t,n,a){return nn.subVectors(n,t),Dn.subVectors(e,t),nn.cross(Dn).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),nn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,r){return mn.getInterpolation(e,this.a,this.b,this.c,t,n,a,r)}containsPoint(e){return mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,a=this.b,r=this.c;let s,o;Pi.subVectors(a,n),Li.subVectors(r,n),Hr.subVectors(e,n);const u=Pi.dot(Hr),l=Li.dot(Hr);if(u<=0&&l<=0)return t.copy(n);Wr.subVectors(e,a);const d=Pi.dot(Wr),h=Li.dot(Wr);if(d>=0&&h<=d)return t.copy(a);const c=u*h-d*l;if(c<=0&&u>=0&&d<=0)return s=u/(u-d),t.copy(n).addScaledVector(Pi,s);Xr.subVectors(e,r);const p=Pi.dot(Xr),v=Li.dot(Xr);if(v>=0&&p<=v)return t.copy(r);const x=p*l-u*v;if(x<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(Li,o);const m=d*v-p*h;if(m<=0&&h-d>=0&&p-v>=0)return Ml.subVectors(r,a),o=(h-d)/(h-d+(p-v)),t.copy(a).addScaledVector(Ml,o);const f=1/(m+x+c);return s=x*f,o=c*f,t.copy(n).addScaledVector(Pi,s).addScaledVector(Li,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class yi{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,an):an.fromBufferAttribute(r,s),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}const a=e.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),Ga.subVectors(this.max,ia),Di.subVectors(e.a,ia),Ii.subVectors(e.b,ia),Ui.subVectors(e.c,ia),Jn.subVectors(Ii,Di),Qn.subVectors(Ui,Ii),ai.subVectors(Di,Ui);let t=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-ai.z,ai.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,ai.z,0,-ai.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-ai.y,ai.x,0];return!Zr(t,Di,Ii,Ui,Ga)||(t=[1,0,0,0,1,0,0,0,1],!Zr(t,Di,Ii,Ui,Ga))?!1:(Va.crossVectors(Jn,Qn),t=[Va.x,Va.y,Va.z],Zr(t,Di,Ii,Ui,Ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Un=[new z,new z,new z,new z,new z,new z,new z,new z],an=new z,Ba=new yi,Di=new z,Ii=new z,Ui=new z,Jn=new z,Qn=new z,ai=new z,ia=new z,Ga=new z,Va=new z,ri=new z;function Zr(i,e,t,n,a){for(let r=0,s=i.length-3;r<=s;r+=3){ri.fromArray(i,r);const o=a.x*Math.abs(ri.x)+a.y*Math.abs(ri.y)+a.z*Math.abs(ri.z),u=e.dot(ri),l=t.dot(ri),d=n.dot(ri);if(Math.max(-Math.max(u,l,d),Math.min(u,l,d))>o)return!1}return!0}const yt=new z,Ha=new Le;let Vd=0;class wn extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=od,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),a=Bt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),a=Bt(a,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Vc extends wn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hc extends wn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Qe extends wn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Hd=new yi,aa=new z,$r=new z;class Ia{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Hd.setFromPoints(e).getCenter(n);let a=0;for(let r=0,s=e.length;r<s;r++)a=Math.max(a,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);const t=aa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(aa,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($r.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add($r)),this.expandByPoint(aa.copy(e.center).sub($r))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Wd=0;const Zt=new ht,Jr=new bt,Ni=new z,qt=new yi,ra=new yi,Rt=new z;class Lt extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cd(e)?Hc:Vc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return Jr.lookAt(e),Jr.updateMatrix(),this.applyMatrix4(Jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let a=0,r=e.length;a<r;a++){const s=e[a];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Qe(n,3))}else{const n=Math.min(e.length,t.count);for(let a=0;a<n;a++){const r=e[a];t.setXYZ(a,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ia);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){const o=t[r];ra.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(qt.min,ra.min),qt.expandByPoint(Rt),Rt.addVectors(qt.max,ra.max),qt.expandByPoint(Rt)):(qt.expandByPoint(ra.min),qt.expandByPoint(ra.max))}qt.getCenter(n);let a=0;for(let r=0,s=e.count;r<s;r++)Rt.fromBufferAttribute(e,r),a=Math.max(a,n.distanceToSquared(Rt));if(t)for(let r=0,s=t.length;r<s;r++){const o=t[r],u=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Rt.fromBufferAttribute(o,l),u&&(Ni.fromBufferAttribute(e,l),Rt.add(Ni)),a=Math.max(a,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,a=t.normal,r=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));const o=[],u=[];for(let _=0;_<n.count;_++)o[_]=new z,u[_]=new z;const l=new z,d=new z,h=new z,c=new Le,p=new Le,v=new Le,x=new z,m=new z;function f(_,T,P){l.fromBufferAttribute(n,_),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,P),c.fromBufferAttribute(r,_),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,P),d.sub(l),h.sub(l),p.sub(c),v.sub(c);const k=1/(p.x*v.y-v.x*p.y);isFinite(k)&&(x.copy(d).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(k),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(k),o[_].add(x),o[T].add(x),o[P].add(x),u[_].add(m),u[T].add(m),u[P].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let _=0,T=M.length;_<T;++_){const P=M[_],k=P.start,C=P.count;for(let G=k,L=k+C;G<L;G+=3)f(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const w=new z,S=new z,A=new z,y=new z;function R(_){A.fromBufferAttribute(a,_),y.copy(A);const T=o[_];w.copy(T),w.sub(A.multiplyScalar(A.dot(T))).normalize(),S.crossVectors(y,T);const k=S.dot(u[_])<0?-1:1;s.setXYZW(_,w.x,w.y,w.z,k)}for(let _=0,T=M.length;_<T;++_){const P=M[_],k=P.start,C=P.count;for(let G=k,L=k+C;G<L;G+=3)R(e.getX(G+0)),R(e.getX(G+1)),R(e.getX(G+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,p=n.count;c<p;c++)n.setXYZ(c,0,0,0);const a=new z,r=new z,s=new z,o=new z,u=new z,l=new z,d=new z,h=new z;if(e)for(let c=0,p=e.count;c<p;c+=3){const v=e.getX(c+0),x=e.getX(c+1),m=e.getX(c+2);a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,m),d.subVectors(s,r),h.subVectors(a,r),d.cross(h),o.fromBufferAttribute(n,v),u.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(d),u.add(d),l.add(d),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(x,u.x,u.y,u.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let c=0,p=t.count;c<p;c+=3)a.fromBufferAttribute(t,c+0),r.fromBufferAttribute(t,c+1),s.fromBufferAttribute(t,c+2),d.subVectors(s,r),h.subVectors(a,r),d.cross(h),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,u){const l=o.array,d=o.itemSize,h=o.normalized,c=new l.constructor(u.length*d);let p=0,v=0;for(let x=0,m=u.length;x<m;x++){o.isInterleavedBufferAttribute?p=u[x]*o.data.stride+o.offset:p=u[x]*d;for(let f=0;f<d;f++)c[v++]=l[p++]}return new wn(c,d,h)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,n=this.index.array,a=this.attributes;for(const o in a){const u=a[o],l=e(u,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const u=[],l=r[o];for(let d=0,h=l.length;d<h;d++){const c=l[d],p=e(c,n);u.push(p)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,u=s.length;o<u;o++){const l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const u=this.parameters;for(const l in u)u[l]!==void 0&&(e[l]=u[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const l=n[u];e.data.attributes[u]=l.toJSON(e.data)}const a={};let r=!1;for(const u in this.morphAttributes){const l=this.morphAttributes[u],d=[];for(let h=0,c=l.length;h<c;h++){const p=l[h];d.push(p.toJSON(e.data))}d.length>0&&(a[u]=d,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const a=e.attributes;for(const l in a){const d=a[l];this.setAttribute(l,d.clone(t))}const r=e.morphAttributes;for(const l in r){const d=[],h=r[l];for(let c=0,p=h.length;c<p;c++)d.push(h[c].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,d=s.length;l<d;l++){const h=s[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qr=new z,Xd=new z,qd=new Ne;class bn{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const a=Qr.subVectors(n,t).cross(Xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const a=e.delta(Qr),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(a,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qd.getNormalMatrix(e),a=this.coplanarPoint(Qr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Yd=0;class ea extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=va,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Ec,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector2&&n&&n.isVector2||a&&a.isEuler&&n&&n.isEuler||a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(r){const s=[];for(const o in r){const u=r[o];delete u.metadata,s.push(u)}return s}if(t){const r=a(e.textures),s=a(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const a=t.length;n=new Array(a);for(let r=0;r!==a;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Nn=new z,jr=new z,Wa=new z,Xa=new z;class Wc{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){jr.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),Xa.copy(this.origin).sub(jr);const r=e.distanceTo(t)*.5,s=-this.direction.dot(Wa),o=Xa.dot(this.direction),u=-Xa.dot(Wa),l=Xa.lengthSq(),d=Math.abs(1-s*s);let h,c,p,v;if(d>0)if(h=s*u-o,c=s*o-u,v=r*d,h>=0)if(c>=-v)if(c<=v){const x=1/d;h*=x,c*=x,p=h*(h+s*c+2*o)+c*(s*h+c+2*u)+l}else c=r,h=Math.max(0,-(s*c+o)),p=-h*h+c*(c+2*u)+l;else c=-r,h=Math.max(0,-(s*c+o)),p=-h*h+c*(c+2*u)+l;else c<=-v?(h=Math.max(0,-(-s*r+o)),c=h>0?-r:Math.min(Math.max(-r,-u),r),p=-h*h+c*(c+2*u)+l):c<=v?(h=0,c=Math.min(Math.max(-r,-u),r),p=c*(c+2*u)+l):(h=Math.max(0,-(s*r+o)),c=h>0?r:Math.min(Math.max(-r,-u),r),p=-h*h+c*(c+2*u)+l);else c=s>0?-r:r,h=Math.max(0,-(s*c+o)),p=-h*h+c*(c+2*u)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(jr).addScaledVector(Wa,c),p}intersectSphere(e,t){if(e.radius<0)return null;Nn.subVectors(e.center,this.origin);const n=Nn.dot(this.direction),a=Nn.dot(Nn)-n*n,r=e.radius*e.radius;if(a>r)return null;const s=Math.sqrt(r-a),o=n-s,u=n+s;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,r,s,o,u;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,c=this.origin;return l>=0?(n=(e.min.x-c.x)*l,a=(e.max.x-c.x)*l):(n=(e.max.x-c.x)*l,a=(e.min.x-c.x)*l),d>=0?(r=(e.min.y-c.y)*d,s=(e.max.y-c.y)*d):(r=(e.max.y-c.y)*d,s=(e.min.y-c.y)*d),n>s||r>a||((r>n||isNaN(n))&&(n=r),(s<a||isNaN(a))&&(a=s),h>=0?(o=(e.min.z-c.z)*h,u=(e.max.z-c.z)*h):(o=(e.max.z-c.z)*h,u=(e.min.z-c.z)*h),n>u||o>a)||((o>n||n!==n)&&(n=o),(u<a||a!==a)&&(a=u),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,a,r){const s=this.origin,o=this.direction,u=o.x,l=o.y,d=o.z,h=e.x-s.x,c=e.y-s.y,p=e.z-s.z,v=t.x-s.x,x=t.y-s.y,m=t.z-s.z,f=n.x-s.x,M=n.y-s.y,w=n.z-s.z,S=Math.abs(u),A=Math.abs(l),y=Math.abs(d);let R,_,T,P,k,C,G,L,V,Q,$,te;if(S>=A&&S>=y?(T=u,C=h,V=v,te=f,u>=0?(R=l,_=d,P=c,k=p,G=x,L=m,Q=M,$=w):(R=d,_=l,P=p,k=c,G=m,L=x,Q=w,$=M)):A>=y?(T=l,C=c,V=x,te=M,l>=0?(R=d,_=u,P=p,k=h,G=m,L=v,Q=w,$=f):(R=u,_=d,P=h,k=p,G=v,L=m,Q=f,$=w)):(T=d,C=p,V=m,te=w,d>=0?(R=u,_=l,P=h,k=c,G=v,L=x,Q=f,$=M):(R=l,_=u,P=c,k=h,G=x,L=v,Q=M,$=f)),T===0)return null;const Y=R/T,j=_/T,ie=1/T,oe=P-Y*C,_e=k-j*C,Ve=G-Y*V,De=L-j*V,He=Q-Y*te,J=$-j*te,ne=He*De-J*Ve,ve=oe*J-_e*He,Re=Ve*_e-De*oe;if(a){if(ne<0||ve<0||Re<0)return null}else if((ne<0||ve<0||Re<0)&&(ne>0||ve>0||Re>0))return null;const ce=ne+ve+Re;if(ce===0)return null;const Ce=ie*(ne*C+ve*V+Re*te);return(ce>0?Ce<0:Ce>0)?null:this.at(Ce/ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xc extends ea{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sl=new ht,si=new Wc,qa=new Ia,yl=new z,Ya=new z,Ka=new z,Za=new z,es=new z,$a=new z,bl=new z,Ja=new z;class lt extends bt{constructor(e=new Lt,t=new Xc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,a=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(a,e);const o=this.morphTargetInfluences;if(r&&o){$a.set(0,0,0);for(let u=0,l=r.length;u<l;u++){const d=o[u],h=r[u];d!==0&&(es.fromBufferAttribute(h,e),s?$a.addScaledVector(es,d):$a.addScaledVector(es.sub(t),d))}t.add($a)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),si.copy(e.ray).recast(e.near),!(qa.containsPoint(si.origin)===!1&&(si.intersectSphere(qa,yl)===null||si.origin.distanceToSquared(yl)>(e.far-e.near)**2))&&(Sl.copy(r).invert(),si.copy(e.ray).applyMatrix4(Sl),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,n){let a;const r=this.geometry,s=this.material,o=r.index,u=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,c=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(s))for(let v=0,x=c.length;v<x;v++){const m=c[v],f=s[m.materialIndex],M=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=M,A=w;S<A;S+=3){const y=o.getX(S),R=o.getX(S+1),_=o.getX(S+2);a=Qa(this,f,e,n,l,d,h,y,R,_),a&&(a.faceIndex=Math.floor(S/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const v=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=v,f=x;m<f;m+=3){const M=o.getX(m),w=o.getX(m+1),S=o.getX(m+2);a=Qa(this,s,e,n,l,d,h,M,w,S),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(u!==void 0)if(Array.isArray(s))for(let v=0,x=c.length;v<x;v++){const m=c[v],f=s[m.materialIndex],M=Math.max(m.start,p.start),w=Math.min(u.count,Math.min(m.start+m.count,p.start+p.count));for(let S=M,A=w;S<A;S+=3){const y=S,R=S+1,_=S+2;a=Qa(this,f,e,n,l,d,h,y,R,_),a&&(a.faceIndex=Math.floor(S/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const v=Math.max(0,p.start),x=Math.min(u.count,p.start+p.count);for(let m=v,f=x;m<f;m+=3){const M=m,w=m+1,S=m+2;a=Qa(this,s,e,n,l,d,h,M,w,S),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}}function Kd(i,e,t,n,a,r,s,o){let u;if(e.side===Vt?u=n.intersectTriangle(s,r,a,!0,o):u=n.intersectTriangle(a,r,s,e.side===_i,o),u===null)return null;Ja.copy(o),Ja.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ja);return l<t.near||l>t.far?null:{distance:l,point:Ja.clone(),object:i}}function Qa(i,e,t,n,a,r,s,o,u,l){i.getVertexPosition(o,Ya),i.getVertexPosition(u,Ka),i.getVertexPosition(l,Za);const d=Kd(i,e,t,n,Ya,Ka,Za,bl);if(d){const h=new z;mn.getBarycoord(bl,Ya,Ka,Za,h),a&&(d.uv=mn.getInterpolatedAttribute(a,o,u,l,h,new Le)),r&&(d.uv1=mn.getInterpolatedAttribute(r,o,u,l,h,new Le)),s&&(d.normal=mn.getInterpolatedAttribute(s,o,u,l,h,new z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const c={a:o,b:u,c:l,normal:new z,materialIndex:0};mn.getNormal(Ya,Ka,Za,c.normal),d.face=c,d.barycoord=h}return d}class qc extends Ot{constructor(e=null,t=1,n=1,a,r,s,o,u,l=Pt,d=Pt,h,c){super(null,s,o,u,l,d,a,r,h,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class El extends wn{constructor(e,t,n,a=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fi=new ht,Al=new ht,ja=[],Tl=new yi,Zd=new ht,sa=new lt,oa=new Ia;class Ao extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new El(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,Zd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fi),Tl.copy(e.boundingBox).applyMatrix4(Fi),this.boundingBox.union(Tl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ia),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fi),oa.copy(e.boundingSphere).applyMatrix4(Fi),this.boundingSphere.union(oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,a=this.morphTexture.source.data.data,r=n.length+1,s=e*r+1;for(let o=0;o<n.length;o++)n[o]=a[s+o]}raycast(e,t){const n=this.matrixWorld,a=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(n),e.ray.intersectsSphere(oa)!==!1))for(let r=0;r<a;r++){this.getMatrixAt(r,Fi),Al.multiplyMatrices(n,Fi),sa.matrixWorld=Al,sa.raycast(e,ja);for(let s=0,o=ja.length;s<o;s++){const u=ja[s];u.instanceId=r,u.object=this,t.push(u)}ja.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new El(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new qc(new Float32Array(a*this.count),a,this.count,go,gn));const r=this.morphTexture.source.data.data;let s=0;for(let l=0;l<n.length;l++)s+=n[l];const o=this.geometry.morphTargetsRelative?1:1-s,u=a*e;return r[u]=o,r.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const oi=new Ia,$d=new Le(.5,.5),er=new z;class To{constructor(e=new bn,t=new bn,n=new bn,a=new bn,r=new bn,s=new bn){this.planes=[e,t,n,a,r,s]}set(e,t,n,a,r,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){const a=this.planes,r=e.elements,s=r[0],o=r[1],u=r[2],l=r[3],d=r[4],h=r[5],c=r[6],p=r[7],v=r[8],x=r[9],m=r[10],f=r[11],M=r[12],w=r[13],S=r[14],A=r[15];if(a[0].setComponents(l-s,p-d,f-v,A-M).normalize(),a[1].setComponents(l+s,p+d,f+v,A+M).normalize(),a[2].setComponents(l+o,p+h,f+x,A+w).normalize(),a[3].setComponents(l-o,p-h,f-x,A-w).normalize(),n)a[4].setComponents(u,c,m,S).normalize(),a[5].setComponents(l-u,p-c,f-m,A-S).normalize();else if(a[4].setComponents(l-u,p-c,f-m,A-S).normalize(),t===An)a[5].setComponents(l+u,p+c,f+m,A+S).normalize();else if(t===wa)a[5].setComponents(u,c,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(e){oi.center.set(0,0,0);const t=$d.distanceTo(e.center);return oi.radius=.7071067811865476+t,oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(e){const t=this.planes,n=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const a=t[n];if(er.x=a.normal.x>0?e.max.x:e.min.x,er.y=a.normal.y>0?e.max.y:e.min.y,er.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(er)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yc extends Ot{constructor(e=[],t=vi,n,a,r,s,o,u,l,d){super(e,t,n,a,r,s,o,u,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pa extends Ot{constructor(e,t,n=Cn,a,r,s,o=Pt,u=Pt,l,d=Hn,h=1){if(d!==Hn&&d!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:e,height:t,depth:h};super(c,a,r,s,o,u,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Jd extends Pa{constructor(e,t=Cn,n=vi,a,r,s=Pt,o=Pt,u,l=Hn){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,a,r,s,o,u,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Kc extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bi extends Lt{constructor(e=1,t=1,n=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:r,depthSegments:s};const o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);const u=[],l=[],d=[],h=[];let c=0,p=0;v("z","y","x",-1,-1,n,t,e,s,r,0),v("z","y","x",1,-1,n,t,-e,s,r,1),v("x","z","y",1,1,e,n,t,a,s,2),v("x","z","y",1,-1,e,n,-t,a,s,3),v("x","y","z",1,-1,e,t,n,a,r,4),v("x","y","z",-1,-1,e,t,-n,a,r,5),this.setIndex(u),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(h,2));function v(x,m,f,M,w,S,A,y,R,_,T){const P=S/R,k=A/_,C=S/2,G=A/2,L=y/2,V=R+1,Q=_+1;let $=0,te=0;const Y=new z;for(let j=0;j<Q;j++){const ie=j*k-G;for(let oe=0;oe<V;oe++){const _e=oe*P-C;Y[x]=_e*M,Y[m]=ie*w,Y[f]=L,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[f]=y>0?1:-1,d.push(Y.x,Y.y,Y.z),h.push(oe/R),h.push(1-j/_),$+=1}}for(let j=0;j<_;j++)for(let ie=0;ie<R;ie++){const oe=c+ie+V*j,_e=c+ie+V*(j+1),Ve=c+(ie+1)+V*(j+1),De=c+(ie+1)+V*j;u.push(oe,_e,De),u.push(_e,Ve,De),te+=6}o.addGroup(p,te,T),p+=te,c+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class wo extends Lt{constructor(e=1,t=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:a},t=Math.max(3,t);const r=[],s=[],o=[],u=[],l=new z,d=new Le;s.push(0,0,0),o.push(0,0,1),u.push(.5,.5);for(let h=0,c=3;h<=t;h++,c+=3){const p=n+h/t*a;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(s[c]/e+1)/2,d.y=(s[c+1]/e+1)/2,u.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ro extends Lt{constructor(e=1,t=1,n=1,a=32,r=1,s=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:u};const l=this;a=Math.floor(a),r=Math.floor(r);const d=[],h=[],c=[],p=[];let v=0;const x=[],m=n/2;let f=0;M(),s===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(p,2));function M(){const S=new z,A=new z;let y=0;const R=(t-e)/n;for(let _=0;_<=r;_++){const T=[],P=_/r,k=P*(t-e)+e;for(let C=0;C<=a;C++){const G=C/a,L=G*u+o,V=Math.sin(L),Q=Math.cos(L);A.x=k*V,A.y=-P*n+m,A.z=k*Q,h.push(A.x,A.y,A.z),S.set(V,R,Q).normalize(),c.push(S.x,S.y,S.z),p.push(G,1-P),T.push(v++)}x.push(T)}for(let _=0;_<a;_++)for(let T=0;T<r;T++){const P=x[T][_],k=x[T+1][_],C=x[T+1][_+1],G=x[T][_+1];(e>0||T!==0)&&(d.push(P,k,G),y+=3),(t>0||T!==r-1)&&(d.push(k,C,G),y+=3)}l.addGroup(f,y,0),f+=y}function w(S){const A=v,y=new Le,R=new z;let _=0;const T=S===!0?e:t,P=S===!0?1:-1;for(let C=1;C<=a;C++)h.push(0,m*P,0),c.push(0,P,0),p.push(.5,.5),v++;const k=v;for(let C=0;C<=a;C++){const L=C/a*u+o,V=Math.cos(L),Q=Math.sin(L);R.x=T*Q,R.y=m*P,R.z=T*V,h.push(R.x,R.y,R.z),c.push(0,P,0),y.x=V*.5+.5,y.y=Q*.5*P+.5,p.push(y.x,y.y),v++}for(let C=0;C<a;C++){const G=A+C,L=k+C;S===!0?d.push(L,L+1,G):d.push(L+1,L,G),_+=3}l.addGroup(f,_,S===!0?1:2),f+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ro(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Co extends Lt{constructor(e=[],t=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:a};const r=[],s=[];o(a),l(n),d(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const w=new z,S=new z,A=new z;for(let y=0;y<t.length;y+=3)p(t[y+0],w),p(t[y+1],S),p(t[y+2],A),u(w,S,A,M)}function u(M,w,S,A){const y=A+1,R=[];for(let _=0;_<=y;_++){R[_]=[];const T=M.clone().lerp(S,_/y),P=w.clone().lerp(S,_/y),k=y-_;for(let C=0;C<=k;C++)C===0&&_===y?R[_][C]=T:R[_][C]=T.clone().lerp(P,C/k)}for(let _=0;_<y;_++)for(let T=0;T<2*(y-_)-1;T++){const P=Math.floor(T/2);T%2===0?(c(R[_][P+1]),c(R[_+1][P]),c(R[_][P])):(c(R[_][P+1]),c(R[_+1][P+1]),c(R[_+1][P]))}}function l(M){const w=new z;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(M),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function d(){const M=new z;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];const S=m(M)/2/Math.PI+.5,A=f(M)/Math.PI+.5;s.push(S,1-A)}v(),h()}function h(){for(let M=0;M<s.length;M+=6){const w=s[M+0],S=s[M+2],A=s[M+4],y=Math.max(w,S,A),R=Math.min(w,S,A);y>.9&&R<.1&&(w<.2&&(s[M+0]+=1),S<.2&&(s[M+2]+=1),A<.2&&(s[M+4]+=1))}}function c(M){r.push(M.x,M.y,M.z)}function p(M,w){const S=M*3;w.x=e[S+0],w.y=e[S+1],w.z=e[S+2]}function v(){const M=new z,w=new z,S=new z,A=new z,y=new Le,R=new Le,_=new Le;for(let T=0,P=0;T<r.length;T+=9,P+=6){M.set(r[T+0],r[T+1],r[T+2]),w.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),y.set(s[P+0],s[P+1]),R.set(s[P+2],s[P+3]),_.set(s[P+4],s[P+5]),A.copy(M).add(w).add(S).divideScalar(3);const k=m(A);x(y,P+0,M,k),x(R,P+2,w,k),x(_,P+4,S,k)}}function x(M,w,S,A){A<0&&M.x===1&&(s[w]=M.x-1),S.x===0&&S.z===0&&(s[w]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Co(e.vertices,e.indices,e.radius,e.detail)}}class Po extends Co{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,a=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Po(e.radius,e.detail)}}class Lo extends Lt{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,n=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:a},t=Math.floor(t),a=Xe(a,0,Math.PI*2);const r=[],s=[],o=[],u=[],l=[],d=1/t,h=new z,c=new Le,p=new z,v=new z,x=new z;let m=0,f=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,f=e[M+1].y-e[M].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.normalize(),u.push(p.x,p.y,p.z);break;case e.length-1:u.push(x.x,x.y,x.z);break;default:m=e[M+1].x-e[M].x,f=e[M+1].y-e[M].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),u.push(p.x,p.y,p.z),x.copy(v)}for(let M=0;M<=t;M++){const w=n+M*d*a,S=Math.sin(w),A=Math.cos(w);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*S,h.y=e[y].y,h.z=e[y].x*A,s.push(h.x,h.y,h.z),c.x=M/t,c.y=y/(e.length-1),o.push(c.x,c.y);const R=u[3*y+0]*S,_=u[3*y+1],T=u[3*y+0]*A;l.push(R,_,T)}}for(let M=0;M<t;M++)for(let w=0;w<e.length-1;w++){const S=w+M*e.length,A=S,y=S+e.length,R=S+e.length+1,_=S+1;r.push(A,y,_),r.push(R,_,y)}this.setIndex(r),this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(o,2)),this.setAttribute("normal",new Qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lo(e.points,e.segments,e.phiStart,e.phiLength)}}class Xn extends Lt{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};const r=e/2,s=t/2,o=Math.floor(n),u=Math.floor(a),l=o+1,d=u+1,h=e/o,c=t/u,p=[],v=[],x=[],m=[];for(let f=0;f<d;f++){const M=f*c-s;for(let w=0;w<l;w++){const S=w*h-r;v.push(S,-M,0),x.push(0,0,1),m.push(w/o),m.push(1-f/u)}}for(let f=0;f<u;f++)for(let M=0;M<o;M++){const w=M+l*f,S=M+l*(f+1),A=M+1+l*(f+1),y=M+1+l*f;p.push(w,S,y),p.push(S,A,y)}this.setIndex(p),this.setAttribute("position",new Qe(v,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Do extends Lt{constructor(e=1,t=32,n=16,a=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:r,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const u=Math.min(s+o,Math.PI);let l=0;const d=[],h=new z,c=new z,p=[],v=[],x=[],m=[];for(let f=0;f<=n;f++){const M=[],w=f/n,S=s+w*o,A=e*Math.cos(S),y=Math.sqrt(e*e-A*A);let R=0;f===0&&s===0?R=.5/t:f===n&&u===Math.PI&&(R=-.5/t);for(let _=0;_<=t;_++){const T=_/t,P=a+T*r;h.x=-y*Math.cos(P),h.y=A,h.z=y*Math.sin(P),v.push(h.x,h.y,h.z),c.copy(h).normalize(),x.push(c.x,c.y,c.z),m.push(T+R,1-w),M.push(l++)}d.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){const w=d[f][M+1],S=d[f][M],A=d[f+1][M],y=d[f+1][M+1];(f!==0||s>0)&&p.push(w,S,y),(f!==n-1||u<Math.PI)&&p.push(S,A,y)}this.setIndex(p),this.setAttribute("position",new Qe(v,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Do(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Io extends Lt{constructor(e=1,t=.4,n=12,a=48,r=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:a,arc:r,thetaStart:s,thetaLength:o},n=Math.floor(n),a=Math.floor(a);const u=[],l=[],d=[],h=[],c=new z,p=new z,v=new z;for(let x=0;x<=n;x++){const m=s+x/n*o;for(let f=0;f<=a;f++){const M=f/a*r;p.x=(e+t*Math.cos(m))*Math.cos(M),p.y=(e+t*Math.cos(m))*Math.sin(M),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),c.x=e*Math.cos(M),c.y=e*Math.sin(M),v.subVectors(p,c).normalize(),d.push(v.x,v.y,v.z),h.push(f/a),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=a;m++){const f=(a+1)*x+m-1,M=(a+1)*(x-1)+m-1,w=(a+1)*(x-1)+m,S=(a+1)*x+m;u.push(f,M,S),u.push(M,w,S)}this.setIndex(u),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Io(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ji(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const a=i[t][n];if(wl(a))a.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone();else if(Array.isArray(a))if(wl(a[0])){const r=[];for(let s=0,o=a.length;s<o;s++)r[s]=a[s].clone();e[t][n]=r}else e[t][n]=a.slice();else e[t][n]=a}}return e}function Gt(i){const e={};for(let t=0;t<i.length;t++){const n=Ji(i[t]);for(const a in n)e[a]=n[a]}return e}function wl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const $c={clone:Ji,merge:Gt};var jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jt extends ea{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=eh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=Qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const s=this.uniforms[a].value;s&&s.isTexture?t.uniforms[a]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[a]={type:"m4",value:s.toArray()}:t.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const a=e.uniforms[n];switch(this.uniforms[n]={},a.type){case"t":this.uniforms[n].value=t[a.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(a.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(a.value);break;case"v3":this.uniforms[n].value=new z().fromArray(a.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(a.value);break;case"m3":this.uniforms[n].value=new Ne().fromArray(a.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(a.value);break;default:this.uniforms[n].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class th extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Rn extends ea{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_r,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class La extends Rn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class nh extends ea{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_r,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=uo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ih extends ea{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ah extends ea{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ts={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Rl(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Rl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Rl(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class rh{constructor(e,t,n){const a=this;let r=!1,s=0,o=0,u;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&a.onStart!==void 0&&a.onStart(d,s,o),r=!0},this.itemEnd=function(d){s++,a.onProgress!==void 0&&a.onProgress(d,s,o),s===o&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(d){a.onError!==void 0&&a.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),u?u(d):d},this.setURLModifier=function(d){return u=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,c=l.length;h<c;h+=2){const p=l[h],v=l[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const sh=new rh;class Uo{constructor(e){this.manager=e!==void 0?e:sh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(a,r){n.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Uo.DEFAULT_MATERIAL_NAME="__DEFAULT";const ki=new WeakMap;class oh extends Uo{constructor(e){super(e)}load(e,t,n,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,s=ts.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0);else{let h=ki.get(s);h===void 0&&(h=[],ki.set(s,h)),h.push({onLoad:t,onError:a})}return s}const o=Ra("img");function u(){d(),t&&t(this);const h=ki.get(this)||[];for(let c=0;c<h.length;c++){const p=h[c];p.onLoad&&p.onLoad(this)}ki.delete(this),r.manager.itemEnd(e)}function l(h){d(),a&&a(h),ts.remove(`image:${e}`);const c=ki.get(this)||[];for(let p=0;p<c.length;p++){const v=c[p];v.onError&&v.onError(h)}ki.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",u,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",u,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ts.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Jc extends Uo{constructor(e){super(e)}load(e,t,n,a){const r=new Ot,s=new oh(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,a),r}}class No extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Cl extends No{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ns=new ht,Pl=new z,Ll=new z;class Qc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Yt,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new To,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Pl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pl),Ll.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ll),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,a){ns.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ns,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,s=a?a.z/r.x:1,o=a?a.w/r.y:1,u=a?a.x/r.x:0,l=a?a.y/r.y:0;e.coordinateSystem===wa||e.reversedDepth?t.set(.5*s,0,0,.5*s+u,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+u,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(ns)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const tr=new z,nr=new ji,Sn=new z;class jc extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tr,nr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tr,nr,Sn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(tr,nr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tr,nr,Sn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const jn=new z,Dl=new Le,Il=new Le;class Ct extends jc{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ca*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,Dl,Il),t.subVectors(Il,Dl)}setViewOffset(e,t,n,a,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xa*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,r=-.5*a;const s=this.view;if(this.view!==null&&this.view.enabled){const u=s.fullWidth,l=s.fullHeight;r+=s.offsetX*a/u,t-=s.offsetY*n/l,a*=s.width/u,n*=s.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class lh extends Qc{constructor(){super(new Ct(90,1,.5,500)),this.isPointLightShadow=!0}}class ch extends No{constructor(e,t,n=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new lh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Er extends jc{constructor(e=-1,t=1,n=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let r=n-e,s=n+e,o=a+t,u=a-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,o-=d*this.view.offsetY,u=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class uh extends Qc{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ul extends No{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Oi=-90,zi=1;class dh extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Ct(Oi,zi,e,t);a.layers=this.layers,this.add(a);const r=new Ct(Oi,zi,e,t);r.layers=this.layers,this.add(r);const s=new Ct(Oi,zi,e,t);s.layers=this.layers,this.add(s);const o=new Ct(Oi,zi,e,t);o.layers=this.layers,this.add(o);const u=new Ct(Oi,zi,e,t);u.layers=this.layers,this.add(u);const l=new Ct(Oi,zi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,a,r,s,o,u]=t;for(const l of t)this.remove(l);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,s,o,u,l,d]=this.children,h=e.getRenderTarget(),c=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,c,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class hh extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Nl=new ht;class eu{constructor(e,t,n=0,a=1/0){this.ray=new Wc(e,t),this.near=n,this.far=a,this.camera=null,this.layers=new Eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nl),this}intersectObject(e,t=!0,n=[]){return js(e,this,n,t),n.sort(Fl),n}intersectObjects(e,t=!0,n=[]){for(let a=0,r=e.length;a<r;a++)js(e[a],this,n,t);return n.sort(Fl),n}}function Fl(i,e){return i.distance-e.distance}function js(i,e,t,n){let a=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(a=!1),a===!0&&n===!0){const r=i.children;for(let s=0,o=r.length;s<o;s++)js(r[s],e,t,!0)}}const Ho=class Ho{constructor(e,t,n,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,a){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=a,this}};Ho.prototype.isMatrix2=!0;let kl=Ho;function Ol(i,e,t,n){const a=fh(n);switch(t){case Fc:return i*e;case go:return i*e/a.components*a.byteLength;case _o:return i*e/a.components*a.byteLength;case xi:return i*e*2/a.components*a.byteLength;case vo:return i*e*2/a.components*a.byteLength;case kc:return i*e*3/a.components*a.byteLength;case _n:return i*e*4/a.components*a.byteLength;case xo:return i*e*4/a.components*a.byteLength;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ur:case dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Es:case Ts:return Math.max(i,16)*Math.max(e,8)/4;case bs:case As:return Math.max(i,8)*Math.max(e,8)/2;case ws:case Rs:case Ps:case Ls:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cs:case mr:case Ds:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Is:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Us:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ns:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fs:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ks:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Os:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zs:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bs:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gs:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vs:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hs:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ws:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xs:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qs:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ys:case Ks:case Zs:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $s:case Js:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gr:case Qs:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fh(i){switch(i){case Yt:case Dc:return{byteLength:1,components:1};case Aa:case Ic:case Pn:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case Cn:case fo:case gn:return{byteLength:4,components:1};case Uc:case Nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:co}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=co);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function tu(){let i=null,e=!1,t=null,n=null;function a(r,s){n=i.requestAnimationFrame(a),t(r,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ph(i){const e=new WeakMap;function t(o,u){const l=o.array,d=o.usage,h=l.byteLength,c=i.createBuffer();i.bindBuffer(u,c),i.bufferData(u,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:c,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,u,l){const d=u.array,h=u.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,d);else{h.sort((p,v)=>p.start-v.start);let c=0;for(let p=1;p<h.length;p++){const v=h[c],x=h[p];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++c,h[c]=x)}h.length=c+1;for(let p=0,v=h.length;p<v;p++){const x=h[p];i.bufferSubData(l,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const u=e.get(o);u&&(i.deleteBuffer(u.buffer),e.delete(o))}function s(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,u));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,u),l.version=o.version}}return{get:a,remove:r,update:s}}var mh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_h=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,yh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Eh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ah=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Th=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wh=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rh=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ch=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Lh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ih=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Oh=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,zh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Bh=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Gh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xh="gl_FragColor = linearToOutputTexel( gl_FragColor );",qh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Kh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Zh=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$h=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,of=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ff=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,pf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_f=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vf=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ef=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Af=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,If=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$f=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,tp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ip=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,up=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,mp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_p=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,bp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ep=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ap=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Lp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ip=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Up=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Np=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,kp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Op=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Gp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Xp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ge={alphahash_fragment:mh,alphahash_pars_fragment:gh,alphamap_fragment:_h,alphamap_pars_fragment:vh,alphatest_fragment:xh,alphatest_pars_fragment:Mh,aomap_fragment:Sh,aomap_pars_fragment:yh,batching_pars_vertex:bh,batching_vertex:Eh,begin_vertex:Ah,beginnormal_vertex:Th,bsdfs:wh,iridescence_fragment:Rh,bumpmap_pars_fragment:Ch,clipping_planes_fragment:Ph,clipping_planes_pars_fragment:Lh,clipping_planes_pars_vertex:Dh,clipping_planes_vertex:Ih,color_fragment:Uh,color_pars_fragment:Nh,color_pars_vertex:Fh,color_vertex:kh,common:Oh,cube_uv_reflection_fragment:zh,defaultnormal_vertex:Bh,displacementmap_pars_vertex:Gh,displacementmap_vertex:Vh,emissivemap_fragment:Hh,emissivemap_pars_fragment:Wh,colorspace_fragment:Xh,colorspace_pars_fragment:qh,envmap_fragment:Yh,envmap_common_pars_fragment:Kh,envmap_pars_fragment:Zh,envmap_pars_vertex:$h,envmap_physical_pars_fragment:lf,envmap_vertex:Jh,fog_vertex:Qh,fog_pars_vertex:jh,fog_fragment:ef,fog_pars_fragment:tf,gradientmap_pars_fragment:nf,lightmap_pars_fragment:af,lights_lambert_fragment:rf,lights_lambert_pars_fragment:sf,lights_pars_begin:of,lights_toon_fragment:cf,lights_toon_pars_fragment:uf,lights_phong_fragment:df,lights_phong_pars_fragment:hf,lights_physical_fragment:ff,lights_physical_pars_fragment:pf,lights_fragment_begin:mf,lights_fragment_maps:gf,lights_fragment_end:_f,lightprobes_pars_fragment:vf,logdepthbuf_fragment:xf,logdepthbuf_pars_fragment:Mf,logdepthbuf_pars_vertex:Sf,logdepthbuf_vertex:yf,map_fragment:bf,map_pars_fragment:Ef,map_particle_fragment:Af,map_particle_pars_fragment:Tf,metalnessmap_fragment:wf,metalnessmap_pars_fragment:Rf,morphinstance_vertex:Cf,morphcolor_vertex:Pf,morphnormal_vertex:Lf,morphtarget_pars_vertex:Df,morphtarget_vertex:If,normal_fragment_begin:Uf,normal_fragment_maps:Nf,normal_pars_fragment:Ff,normal_pars_vertex:kf,normal_vertex:Of,normalmap_pars_fragment:zf,clearcoat_normal_fragment_begin:Bf,clearcoat_normal_fragment_maps:Gf,clearcoat_pars_fragment:Vf,iridescence_pars_fragment:Hf,opaque_fragment:Wf,packing:Xf,premultiplied_alpha_fragment:qf,project_vertex:Yf,dithering_fragment:Kf,dithering_pars_fragment:Zf,roughnessmap_fragment:$f,roughnessmap_pars_fragment:Jf,shadowmap_pars_fragment:Qf,shadowmap_pars_vertex:jf,shadowmap_vertex:ep,shadowmask_pars_fragment:tp,skinbase_vertex:np,skinning_pars_vertex:ip,skinning_vertex:ap,skinnormal_vertex:rp,specularmap_fragment:sp,specularmap_pars_fragment:op,tonemapping_fragment:lp,tonemapping_pars_fragment:cp,transmission_fragment:up,transmission_pars_fragment:dp,uv_pars_fragment:hp,uv_pars_vertex:fp,uv_vertex:pp,worldpos_vertex:mp,background_vert:gp,background_frag:_p,backgroundCube_vert:vp,backgroundCube_frag:xp,cube_vert:Mp,cube_frag:Sp,depth_vert:yp,depth_frag:bp,distance_vert:Ep,distance_frag:Ap,equirect_vert:Tp,equirect_frag:wp,linedashed_vert:Rp,linedashed_frag:Cp,meshbasic_vert:Pp,meshbasic_frag:Lp,meshlambert_vert:Dp,meshlambert_frag:Ip,meshmatcap_vert:Up,meshmatcap_frag:Np,meshnormal_vert:Fp,meshnormal_frag:kp,meshphong_vert:Op,meshphong_frag:zp,meshphysical_vert:Bp,meshphysical_frag:Gp,meshtoon_vert:Vp,meshtoon_frag:Hp,points_vert:Wp,points_frag:Xp,shadow_vert:qp,shadow_frag:Yp,sprite_vert:Kp,sprite_frag:Zp},fe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},pn={basic:{uniforms:Gt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Gt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Gt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Gt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Gt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Gt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Gt([fe.points,fe.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Gt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Gt([fe.common,fe.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Gt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Gt([fe.sprite,fe.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:Gt([fe.common,fe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:Gt([fe.lights,fe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};pn.physical={uniforms:Gt([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const ir={r:0,b:0,g:0},$p=new ht,nu=new Ne;nu.set(-1,0,0,0,1,0,0,0,1);function Jp(i,e,t,n,a,r){const s=new Fe(0);let o=a===!0?0:1,u,l,d=null,h=0,c=null;function p(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){const S=M.backgroundBlurriness>0;w=e.get(w,S)}return w}function v(M){let w=!1;const S=p(M);S===null?m(s,o):S&&S.isColor&&(m(S,1),w=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,w){const S=p(w);S&&(S.isCubeTexture||S.mapping===br)?(l===void 0&&(l=new lt(new bi(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:Ji(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,y,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4($p.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nu),l.material.toneMapped=Ze.getTransfer(S.colorSpace)!==at,(d!==S||h!==S.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,d=S,h=S.version,c=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(u===void 0&&(u=new lt(new Xn(2,2),new jt({name:"BackgroundMaterial",uniforms:Ji(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=S,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.toneMapped=Ze.getTransfer(S.colorSpace)!==at,S.matrixAutoUpdate===!0&&S.updateMatrix(),u.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||h!==S.version||c!==i.toneMapping)&&(u.material.needsUpdate=!0,d=S,h=S.version,c=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null))}function m(M,w){M.getRGB(ir,Zc(i)),t.buffers.color.setClear(ir.r,ir.g,ir.b,w,r)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return s},setClearColor:function(M,w=1){s.set(M),o=w,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(s,o)},render:v,addToRenderList:x,dispose:f}}function Qp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=c(null);let r=a,s=!1;function o(k,C,G,L,V){let Q=!1;const $=h(k,L,G,C);r!==$&&(r=$,l(r.object)),Q=p(k,L,G,V),Q&&v(k,L,G,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Q||s)&&(s=!1,S(k,C,G,L),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function u(){return i.createVertexArray()}function l(k){return i.bindVertexArray(k)}function d(k){return i.deleteVertexArray(k)}function h(k,C,G,L){const V=L.wireframe===!0;let Q=n[C.id];Q===void 0&&(Q={},n[C.id]=Q);const $=k.isInstancedMesh===!0?k.id:0;let te=Q[$];te===void 0&&(te={},Q[$]=te);let Y=te[G.id];Y===void 0&&(Y={},te[G.id]=Y);let j=Y[V];return j===void 0&&(j=c(u()),Y[V]=j),j}function c(k){const C=[],G=[],L=[];for(let V=0;V<t;V++)C[V]=0,G[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:G,attributeDivisors:L,object:k,attributes:{},index:null}}function p(k,C,G,L){const V=r.attributes,Q=C.attributes;let $=0;const te=G.getAttributes();for(const Y in te)if(te[Y].location>=0){const ie=V[Y];let oe=Q[Y];if(oe===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(oe=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(oe=k.instanceColor)),ie===void 0||ie.attribute!==oe||oe&&ie.data!==oe.data)return!0;$++}return r.attributesNum!==$||r.index!==L}function v(k,C,G,L){const V={},Q=C.attributes;let $=0;const te=G.getAttributes();for(const Y in te)if(te[Y].location>=0){let ie=Q[Y];ie===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(ie=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(ie=k.instanceColor));const oe={};oe.attribute=ie,ie&&ie.data&&(oe.data=ie.data),V[Y]=oe,$++}r.attributes=V,r.attributesNum=$,r.index=L}function x(){const k=r.newAttributes;for(let C=0,G=k.length;C<G;C++)k[C]=0}function m(k){f(k,0)}function f(k,C){const G=r.newAttributes,L=r.enabledAttributes,V=r.attributeDivisors;G[k]=1,L[k]===0&&(i.enableVertexAttribArray(k),L[k]=1),V[k]!==C&&(i.vertexAttribDivisor(k,C),V[k]=C)}function M(){const k=r.newAttributes,C=r.enabledAttributes;for(let G=0,L=C.length;G<L;G++)C[G]!==k[G]&&(i.disableVertexAttribArray(G),C[G]=0)}function w(k,C,G,L,V,Q,$){$===!0?i.vertexAttribIPointer(k,C,G,V,Q):i.vertexAttribPointer(k,C,G,L,V,Q)}function S(k,C,G,L){x();const V=L.attributes,Q=G.getAttributes(),$=C.defaultAttributeValues;for(const te in Q){const Y=Q[te];if(Y.location>=0){let j=V[te];if(j===void 0&&(te==="instanceMatrix"&&k.instanceMatrix&&(j=k.instanceMatrix),te==="instanceColor"&&k.instanceColor&&(j=k.instanceColor)),j!==void 0){const ie=j.normalized,oe=j.itemSize,_e=e.get(j);if(_e===void 0)continue;const Ve=_e.buffer,De=_e.type,He=_e.bytesPerElement,J=De===i.INT||De===i.UNSIGNED_INT||j.gpuType===fo;if(j.isInterleavedBufferAttribute){const ne=j.data,ve=ne.stride,Re=j.offset;if(ne.isInstancedInterleavedBuffer){for(let ce=0;ce<Y.locationSize;ce++)f(Y.location+ce,ne.meshPerAttribute);k.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ce=0;ce<Y.locationSize;ce++)m(Y.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let ce=0;ce<Y.locationSize;ce++)w(Y.location+ce,oe/Y.locationSize,De,ie,ve*He,(Re+oe/Y.locationSize*ce)*He,J)}else{if(j.isInstancedBufferAttribute){for(let ne=0;ne<Y.locationSize;ne++)f(Y.location+ne,j.meshPerAttribute);k.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ne=0;ne<Y.locationSize;ne++)m(Y.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let ne=0;ne<Y.locationSize;ne++)w(Y.location+ne,oe/Y.locationSize,De,ie,oe*He,oe/Y.locationSize*ne*He,J)}}else if($!==void 0){const ie=$[te];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(Y.location,ie);break;case 3:i.vertexAttrib3fv(Y.location,ie);break;case 4:i.vertexAttrib4fv(Y.location,ie);break;default:i.vertexAttrib1fv(Y.location,ie)}}}}M()}function A(){T();for(const k in n){const C=n[k];for(const G in C){const L=C[G];for(const V in L){const Q=L[V];for(const $ in Q)d(Q[$].object),delete Q[$];delete L[V]}}delete n[k]}}function y(k){if(n[k.id]===void 0)return;const C=n[k.id];for(const G in C){const L=C[G];for(const V in L){const Q=L[V];for(const $ in Q)d(Q[$].object),delete Q[$];delete L[V]}}delete n[k.id]}function R(k){for(const C in n){const G=n[C];for(const L in G){const V=G[L];if(V[k.id]===void 0)continue;const Q=V[k.id];for(const $ in Q)d(Q[$].object),delete Q[$];delete V[k.id]}}}function _(k){for(const C in n){const G=n[C],L=k.isInstancedMesh===!0?k.id:0,V=G[L];if(V!==void 0){for(const Q in V){const $=V[Q];for(const te in $)d($[te].object),delete $[te];delete V[Q]}delete G[L],Object.keys(G).length===0&&delete n[C]}}}function T(){P(),s=!0,r!==a&&(r=a,l(r.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:T,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:_,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function jp(i,e,t){let n;function a(u){n=u}function r(u,l){i.drawArrays(n,u,l),t.update(l,n,1)}function s(u,l,d){d!==0&&(i.drawArraysInstanced(n,u,l,d),t.update(l,n,d))}function o(u,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,l,0,d);let c=0;for(let p=0;p<d;p++)c+=l[p];t.update(c,n,1)}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o}function em(i,e,t,n){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(R){return!(R!==_n&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const _=R===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Yt&&R!==gn&&!_&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=u(l);d!==l&&(Ie("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&c===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:c,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:S,maxSamples:A,samples:y}}function tm(i){const e=this;let t=null,n=0,a=!1,r=!1;const s=new bn,o=new Ne,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(h,c){const p=h.length!==0||c||n!==0||a;return a=c,n=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,c){t=d(h,c,0)},this.setState=function(h,c,p){const v=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!a||v===null||v.length===0||r&&!m)r?d(null):l();else{const M=r?0:n,w=M*4;let S=f.clippingState||null;u.value=S,S=d(v,c,w,p);for(let A=0;A!==w;++A)S[A]=t[A];f.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,c,p,v){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=u.value,v!==!0||m===null){const f=p+x*4,M=c.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,S=p;w!==x;++w,S+=4)s.copy(h[w]).applyMatrix4(M,o),s.normal.toArray(m,S),m[S+3]=s.constant}u.value=m,u.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}const Xi=4,nm=6,im=20,am=256,la=new Er,zl=new Fe;let is=null,as=0,rs=0,ss=!1;const rm=new z,li=new z;class eo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,a=100,r={}){const{size:s=256,position:o=rm}=r;is=this._renderer.getRenderTarget(),as=this._renderer.getActiveCubeFace(),rs=this._renderer.getActiveMipmapLevel(),ss=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,n,a,u,o),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(is,as,rs),this._renderer.xr.enabled=ss,e.scissorTest=!1,Bi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vi||e.mapping===$i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),is=this._renderer.getRenderTarget(),as=this._renderer.getActiveCubeFace(),rs=this._renderer.getActiveMipmapLevel(),ss=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:Pn,format:_n,colorSpace:vr,depthBuffer:!1},a=Bl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bl(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=sm(r)),this._blurMaterial=lm(r,e,t),this._ggxMaterial=om(r,e,t)}return a}_compileMaterial(e){const t=new lt(new Lt,e);this._renderer.compile(t,la)}_sceneToCubeUV(e,t,n,a,r){const u=new Ct(90,1,t,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,c=h.autoClear,p=h.toneMapping;h.getClearColor(zl),h.toneMapping=Tn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(a),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new lt(new bi,new Xc({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,m=x.material;let f=!1;const M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,f=!0):(m.color.copy(zl),f=!0);for(let w=0;w<6;w++){const S=w%3;S===0?(u.up.set(0,l[w],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x+d[w],r.y,r.z)):S===1?(u.up.set(0,0,l[w]),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y+d[w],r.z)):(u.up.set(0,l[w],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y,r.z+d[w]));const A=this._cubeSize;Bi(a,S*A,w>2?A:0,A,A),h.setRenderTarget(a),f&&h.render(x,u),h.render(e,u)}h.toneMapping=p,h.autoClear=c,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,a=e.mapping===vi||e.mapping===$i;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gl());const r=a?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=r;const o=r.uniforms;o.envMap.value=e;const u=this._cubeSize;Bi(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(s,la)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let r=1;r<a;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const a=this._renderer,r=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[n];o.material=s;const u=s.uniforms,l=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-d*d),c=l*1.25,p=h*c,{_lodMax:v}=this,x=this._sizeLods[n],m=3*x*(n>v-Xi?n-v+Xi:0),f=4*(this._cubeSize-x);u.envMap.value=e.texture,u.roughness.value=p,u.mipInt.value=v-t,Bi(r,m,f,3*x,2*x),a.setRenderTarget(r),a.render(o,la),u.envMap.value=r.texture,u.roughness.value=0,u.mipInt.value=v-n,Bi(e,m,f,3*x,2*x),a.setRenderTarget(e),a.render(o,la)}_blur(e,t,n,a){const r=this._pingPongRenderTarget,s=Math.min(a,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,s),this._blurPass(r,e,n,n,s)}_blurPass(e,t,n,a,r){const s=this._renderer,o=this._blurMaterial,u=this._lodMeshes[a];u.material=o;const l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;const d=this._sizeLods[a],h=3*d*(a>this._lodMax-Xi?a-this._lodMax+Xi:0),c=4*(this._cubeSize-d);Bi(t,h,c,3*d,2*d),s.setRenderTarget(t),s.render(u,la)}}function sm(i){const e=[],t=[];let n=i;const a=i-Xi+1+nm;for(let r=0;r<a;r++){const s=Math.pow(2,n);e.push(s);const o=1/(s-2),u=-o,l=1+o,d=[u,u,l,u,l,l,u,u,l,l,u,l],h=6,c=6,p=3,v=new Float32Array(p*c*h),x=new Float32Array(p*c*h);for(let f=0;f<h;f++){const M=f%3*2/3-1,w=f>2?0:-1,S=[M,w,0,M+2/3,w,0,M+2/3,w+1,0,M,w,0,M+2/3,w+1,0,M,w+1,0];v.set(S,p*c*f);for(let A=0;A<c;A++){const y=d[A*2]*2-1,R=d[A*2+1]*2-1;f===0?li.set(1,R,y):f===1?li.set(-y,1,-R):f===2?li.set(-y,R,1):f===3?li.set(-1,R,-y):f===4?li.set(-y,-1,R):li.set(y,R,-1),li.toArray(x,(f*c+A)*p)}}const m=new Lt;m.setAttribute("position",new wn(v,p)),m.setAttribute("outputDirection",new wn(x,p)),t.push(new lt(m,null)),n>Xi&&n--}return{lodMeshes:t,sizeLods:e}}function Bl(i,e,t){const n=new vn(i,e,t);return n.texture.mapping=br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bi(i,e,t,n,a){i.viewport.set(e,t,n,a),i.scissor.set(e,t,n,a)}function om(i,e,t){return new jt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:am,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ar(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function lm(i,e,t){return new jt({name:"SphericalGaussianBlur",defines:{SAMPLES:im,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ar(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Gl(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ar(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Vl(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ar(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Ar(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class iu extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new Yc(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new bi(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Gn});r.uniforms.tEquirect.value=t;const s=new lt(a,r),o=t.minFilter;return t.minFilter===fi&&(t.minFilter=kt),new dh(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){const r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,a);e.setRenderTarget(r)}}function cm(i){let e=new WeakMap,t=new WeakMap,n=null;function a(c,p=!1){return c==null?null:p?s(c):r(c)}function r(c){if(c&&c.isTexture){const p=c.mapping;if(p===Lr||p===Dr)if(e.has(c)){const v=e.get(c).texture;return o(v,c.mapping)}else{const v=c.image;if(v&&v.height>0){const x=new iu(v.height);return x.fromEquirectangularTexture(i,c),e.set(c,x),c.addEventListener("dispose",l),o(x.texture,c.mapping)}else return null}}return c}function s(c){if(c&&c.isTexture){const p=c.mapping,v=p===Lr||p===Dr,x=p===vi||p===$i;if(v||x){let m=t.get(c);const f=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return n===null&&(n=new eo(i)),m=v?n.fromEquirectangular(c,m):n.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,t.set(c,m),m.texture;if(m!==void 0)return m.texture;{const M=c.image;return v&&M&&M.height>0||x&&M&&u(M)?(n===null&&(n=new eo(i)),m=v?n.fromEquirectangular(c):n.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,t.set(c,m),c.addEventListener("dispose",d),m.texture):null}}}return c}function o(c,p){return p===Lr?c.mapping=vi:p===Dr&&(c.mapping=$i),c}function u(c){let p=0;const v=6;for(let x=0;x<v;x++)c[x]!==void 0&&p++;return p===v}function l(c){const p=c.target;p.removeEventListener("dispose",l);const v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function d(c){const p=c.target;p.removeEventListener("dispose",d);const v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:h}}function um(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const a=i.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const a=t(n);return a===null&&Yi("WebGLRenderer: "+n+" extension not supported."),a}}}function dm(i,e,t,n){const a={},r=new WeakMap;function s(h){const c=h.target;c.index!==null&&e.remove(c.index);for(const v in c.attributes)e.remove(c.attributes[v]);c.removeEventListener("dispose",s),delete a[c.id];const p=r.get(c);p&&(e.remove(p),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(h,c){return a[c.id]===!0||(c.addEventListener("dispose",s),a[c.id]=!0,t.memory.geometries++),c}function u(h){const c=h.attributes;for(const p in c)e.update(c[p],i.ARRAY_BUFFER)}function l(h){const c=[],p=h.index,v=h.attributes.position;let x=0;if(v===void 0)return;if(p!==null){const M=p.array;x=p.version;for(let w=0,S=M.length;w<S;w+=3){const A=M[w+0],y=M[w+1],R=M[w+2];c.push(A,y,y,R,R,A)}}else{const M=v.array;x=v.version;for(let w=0,S=M.length/3-1;w<S;w+=3){const A=w+0,y=w+1,R=w+2;c.push(A,y,y,R,R,A)}}const m=new(v.count>=65535?Hc:Vc)(c,1);m.version=x;const f=r.get(h);f&&e.remove(f),r.set(h,m)}function d(h){const c=r.get(h);if(c){const p=h.index;p!==null&&c.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:u,getWireframeAttribute:d}}function hm(i,e,t){let n;function a(h){n=h}let r,s;function o(h){r=h.type,s=h.bytesPerElement}function u(h,c){i.drawElements(n,c,r,h*s),t.update(c,n,1)}function l(h,c,p){p!==0&&(i.drawElementsInstanced(n,c,r,h*s,p),t.update(c,n,p))}function d(h,c,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,h,0,p);let x=0;for(let m=0;m<p;m++)x+=c[m];t.update(x,n,1)}this.setMode=a,this.setIndex=o,this.render=u,this.renderInstances=l,this.renderMultiDraw=d}function fm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function pm(i,e,t){const n=new WeakMap,a=new pt;function r(s,o,u){const l=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let c=n.get(o);if(c===void 0||c.count!==h){let T=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",T)};c!==void 0&&c.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let w=0;p===!0&&(w=1),v===!0&&(w=2),x===!0&&(w=3);let S=o.attributes.position.count*w,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const y=new Float32Array(S*A*4*h),R=new zc(y,S,A,h);R.type=gn,R.needsUpdate=!0;const _=w*4;for(let P=0;P<h;P++){const k=m[P],C=f[P],G=M[P],L=S*A*4*P;for(let V=0;V<k.count;V++){const Q=V*_;p===!0&&(a.fromBufferAttribute(k,V),y[L+Q+0]=a.x,y[L+Q+1]=a.y,y[L+Q+2]=a.z,y[L+Q+3]=0),v===!0&&(a.fromBufferAttribute(C,V),y[L+Q+4]=a.x,y[L+Q+5]=a.y,y[L+Q+6]=a.z,y[L+Q+7]=0),x===!0&&(a.fromBufferAttribute(G,V),y[L+Q+8]=a.x,y[L+Q+9]=a.y,y[L+Q+10]=a.z,y[L+Q+11]=G.itemSize===4?a.w:1)}}c={count:h,texture:R,size:new Le(S,A)},n.set(o,c),o.addEventListener("dispose",T)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];const v=o.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",l)}u.getUniforms().setValue(i,"morphTargetsTexture",c.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function mm(i,e,t,n,a){let r=new WeakMap;function s(l){const d=a.render.frame,h=l.geometry,c=e.get(l,h);if(r.get(c)!==d&&(e.update(c),r.set(c,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",u)===!1&&l.addEventListener("dispose",u),r.get(l)!==d&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return c}function o(){r=new WeakMap}function u(l){const d=l.target;d.removeEventListener("dispose",u),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}const gm={[Ac]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[wc]:"CINEON_TONE_MAPPING",[ho]:"ACES_FILMIC_TONE_MAPPING",[Cc]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function _m(i,e,t,n,a,r){const s=new vn(e,t,{type:i,depthBuffer:a,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,u=null;const l=new Lt;l.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Qe([0,2,0,0,2,0],2));const d=new th({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new lt(l,d),c=new Er(-1,1,1,-1,0,1);let p=null,v=null,x=!1,m,f=null,M=[],w=!1;this.setSize=function(S,A){s.setSize(S,A),o!==null&&o.setSize(S,A),u!==null&&u.setSize(S,A);for(let y=0;y<M.length;y++){const R=M[y];R.setSize&&R.setSize(S,A)}},this.setEffects=function(S){M=S,w=M.length>0&&M[0].isRenderPass===!0;const A=s.width,y=s.height;M.length>0&&o===null&&(o=new vn(A,y,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),u=new vn(A,y,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<M.length;R++){const _=M[R];_.setSize&&_.setSize(A,y)}},this.begin=function(S,A){if(x||S.toneMapping===Tn&&M.length===0)return!1;if(f=A,A!==null){const y=A.width,R=A.height;(s.width!==y||s.height!==R)&&this.setSize(y,R)}return w===!1&&S.setRenderTarget(s),m=S.toneMapping,S.toneMapping=Tn,!0},this.hasRenderPass=function(){return w},this.end=function(S,A){S.toneMapping=m,x=!0;let y=s,R=o;for(let _=0;_<M.length;_++){const T=M[_];T.enabled!==!1&&(T.render(S,R,y,A),T.needsSwap!==!1&&(y=R,R=R===o?u:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,d.defines={},Ze.getTransfer(p)===at&&(d.defines.SRGB_TRANSFER="");const _=gm[v];_&&(d.defines[_]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(f),S.render(h,c),f=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),u!==null&&u.dispose(),l.dispose(),d.dispose()}}const au=new Ot,to=new Pa(1,1),ru=new zc,su=new Ud,ou=new Yc,Hl=[],Wl=[],Xl=new Float32Array(16),ql=new Float32Array(9),Yl=new Float32Array(4);function ta(i,e,t){const n=i[0];if(n<=0||n>0)return i;const a=e*t;let r=Hl[a];if(r===void 0&&(r=new Float32Array(a),Hl[a]=r),e!==0){n.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(r,o)}return r}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tr(i,e){let t=Wl[e];t===void 0&&(t=new Int32Array(e),Wl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function Mm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function Sm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function ym(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;Yl.set(n),i.uniformMatrix2fv(this.addr,!1,Yl),wt(t,n)}}function bm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;ql.set(n),i.uniformMatrix3fv(this.addr,!1,ql),wt(t,n)}}function Em(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;Xl.set(n),i.uniformMatrix4fv(this.addr,!1,Xl),wt(t,n)}}function Am(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function Rm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function Cm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Pm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function Lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function Dm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function Im(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let r;this.type===i.SAMPLER_2D_SHADOW?(to.compareFunction=t.isReversedDepthBuffer()?So:Mo,r=to):r=au,t.setTexture2D(e||r,a)}function Um(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||su,a)}function Nm(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTextureCube(e||ou,a)}function Fm(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||ru,a)}function km(i){switch(i){case 5126:return vm;case 35664:return xm;case 35665:return Mm;case 35666:return Sm;case 35674:return ym;case 35675:return bm;case 35676:return Em;case 5124:case 35670:return Am;case 35667:case 35671:return Tm;case 35668:case 35672:return wm;case 35669:case 35673:return Rm;case 5125:return Cm;case 36294:return Pm;case 36295:return Lm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Fm}}function Om(i,e){i.uniform1fv(this.addr,e)}function zm(i,e){const t=ta(e,this.size,2);i.uniform2fv(this.addr,t)}function Bm(i,e){const t=ta(e,this.size,3);i.uniform3fv(this.addr,t)}function Gm(i,e){const t=ta(e,this.size,4);i.uniform4fv(this.addr,t)}function Vm(i,e){const t=ta(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hm(i,e){const t=ta(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wm(i,e){const t=ta(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xm(i,e){i.uniform1iv(this.addr,e)}function qm(i,e){i.uniform2iv(this.addr,e)}function Ym(i,e){i.uniform3iv(this.addr,e)}function Km(i,e){i.uniform4iv(this.addr,e)}function Zm(i,e){i.uniform1uiv(this.addr,e)}function $m(i,e){i.uniform2uiv(this.addr,e)}function Jm(i,e){i.uniform3uiv(this.addr,e)}function Qm(i,e){i.uniform4uiv(this.addr,e)}function jm(i,e,t){const n=this.cache,a=e.length,r=Tr(t,a);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));let s;this.type===i.SAMPLER_2D_SHADOW?s=to:s=au;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||s,r[o])}function eg(i,e,t){const n=this.cache,a=e.length,r=Tr(t,a);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||su,r[s])}function tg(i,e,t){const n=this.cache,a=e.length,r=Tr(t,a);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let s=0;s!==a;++s)t.setTextureCube(e[s]||ou,r[s])}function ng(i,e,t){const n=this.cache,a=e.length,r=Tr(t,a);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||ru,r[s])}function ig(i){switch(i){case 5126:return Om;case 35664:return zm;case 35665:return Bm;case 35666:return Gm;case 35674:return Vm;case 35675:return Hm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return qm;case 35668:case 35672:return Ym;case 35669:case 35673:return Km;case 5125:return Zm;case 36294:return $m;case 36295:return Jm;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}class ag{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=km(t.type)}}class rg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ig(t.type)}}class sg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const a=this.seq;for(let r=0,s=a.length;r!==s;++r){const o=a[r];o.setValue(e,t[o.id],n)}}}const os=/(\w+)(\])?(\[|\.)?/g;function Kl(i,e){i.seq.push(e),i.map[e.id]=e}function og(i,e,t){const n=i.name,a=n.length;for(os.lastIndex=0;;){const r=os.exec(n),s=os.lastIndex;let o=r[1];const u=r[2]==="]",l=r[3];if(u&&(o=o|0),l===void 0||l==="["&&s+2===a){Kl(t,l===void 0?new ag(o,i,e):new rg(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new sg(o),Kl(t,h)),t=h}}}class hr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),u=e.getUniformLocation(t,o.name);og(o,u,this)}const a=[],r=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(s):r.push(s);a.length>0&&(this.seq=a.concat(r))}setValue(e,t,n,a){const r=this.map[t];r!==void 0&&r.setValue(e,n,a)}setOptional(e,t,n){const a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let r=0,s=t.length;r!==s;++r){const o=t[r],u=n[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,a)}}static seqWithValue(e,t){const n=[];for(let a=0,r=e.length;a!==r;++a){const s=e[a];s.id in t&&n.push(s)}return n}}function Zl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const lg=37297;let cg=0;function ug(i,e){const t=i.split(`
`),n=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=a;s<r;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const $l=new Ne;function dg(i){Ze._getMatrix($l,Ze.workingColorSpace,i);const e=`mat3( ${$l.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case xr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+ug(i.getShaderSource(e),o)}else return r}function hg(i,e){const t=dg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const fg={[Ac]:"Linear",[Tc]:"Reinhard",[wc]:"Cineon",[ho]:"ACESFilmic",[Cc]:"AgX",[Pc]:"Neutral",[Rc]:"Custom"};function pg(i,e){const t=fg[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ar=new z;function mg(){Ze.getLuminanceCoefficients(ar);const i=ar.x.toFixed(4),e=ar.y.toFixed(4),t=ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function _g(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const r=i.getActiveAttrib(e,a),s=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function ma(i){return i!==""}function Ql(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function no(i){return i.replace(xg,Sg)}const Mg=new Map;function Sg(i,e){let t=Ge[e];if(t===void 0){const n=Mg.get(e);if(n!==void 0)t=Ge[n],Ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return no(t)}const yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ec(i){return i.replace(yg,bg)}function bg(i,e,t,n){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function tc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Eg={[_a]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function Ag(i){return Eg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Tg={[vi]:"ENVMAP_TYPE_CUBE",[$i]:"ENVMAP_TYPE_CUBE",[br]:"ENVMAP_TYPE_CUBE_UV"};function wg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Tg[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Rg={[$i]:"ENVMAP_MODE_REFRACTION"};function Cg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Pg={[uo]:"ENVMAP_BLENDING_MULTIPLY",[Zu]:"ENVMAP_BLENDING_MIX",[$u]:"ENVMAP_BLENDING_ADD"};function Lg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Pg[i.combine]||"ENVMAP_BLENDING_NONE"}function Dg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ig(i,e,t,n){const a=i.getContext(),r=t.defines;let s=t.vertexShader,o=t.fragmentShader;const u=Ag(t),l=wg(t),d=Cg(t),h=Lg(t),c=Dg(t),p=gg(t),v=_g(r),x=a.createProgram();let m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ma).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ma).join(`
`),f.length>0&&(f+=`
`)):(m=[tc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),f=[tc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tn?"#define TONE_MAPPING":"",t.toneMapping!==Tn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Tn?pg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,hg("linearToOutputTexel",t.outputColorSpace),mg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),s=no(s),s=Ql(s,t),s=jl(s,t),o=no(o),o=Ql(o,t),o=jl(o,t),s=ec(s),o=ec(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const w=M+m+s,S=M+f+o,A=Zl(a,a.VERTEX_SHADER,w),y=Zl(a,a.FRAGMENT_SHADER,S);a.attachShader(x,A),a.attachShader(x,y),t.index0AttributeName!==void 0?a.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function R(k){if(i.debug.checkShaderErrors){const C=a.getProgramInfoLog(x)||"",G=a.getShaderInfoLog(A)||"",L=a.getShaderInfoLog(y)||"",V=C.trim(),Q=G.trim(),$=L.trim();let te=!0,Y=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,x,A,y);else{const j=Jl(a,A,"vertex"),ie=Jl(a,y,"fragment");Je("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+V+`
`+j+`
`+ie)}else V!==""?Ie("WebGLProgram: Program Info Log:",V):(Q===""||$==="")&&(Y=!1);Y&&(k.diagnostics={runnable:te,programLog:V,vertexShader:{log:Q,prefix:m},fragmentShader:{log:$,prefix:f}})}a.deleteShader(A),a.deleteShader(y),_=new hr(a,x),T=vg(a,x)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=a.getProgramParameter(x,lg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=y,this}let Ug=0;class Ng{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Fg(e),t.set(e,n)),n}}class Fg{constructor(e){this.id=Ug++,this.code=e,this.usedTimes=0}}function kg(i){return i===xi||i===mr||i===gr}function Og(i,e,t,n,a,r){const s=new Eo,o=new Ng,u=new Set,l=[],d=new Map,h=n.logarithmicDepthBuffer;let c=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return u.add(_),_===0?"uv":`uv${_}`}function x(_,T,P,k,C,G){const L=k.fog,V=C.geometry,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?k.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,te=e.get(_.envMap||Q,$),Y=te&&te.mapping===br?te.image.height:null,j=p[_.type];_.precision!==null&&(c=n.getMaxPrecision(_.precision),c!==_.precision&&Ie("WebGLProgram.getParameters:",_.precision,"not supported, using",c,"instead."));const ie=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,oe=ie!==void 0?ie.length:0;let _e=0;V.morphAttributes.position!==void 0&&(_e=1),V.morphAttributes.normal!==void 0&&(_e=2),V.morphAttributes.color!==void 0&&(_e=3);let Ve,De,He,J;if(j){const ut=pn[j];Ve=ut.vertexShader,De=ut.fragmentShader}else{Ve=_.vertexShader,De=_.fragmentShader;const ut=o.getVertexShaderStage(_),tt=o.getFragmentShaderStage(_);o.update(_,ut,tt),He=ut.id,J=tt.id}const ne=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Re=C.isInstancedMesh===!0,ce=C.isBatchedMesh===!0,Ce=!!_.map,je=!!_.matcap,Ue=!!te,ke=!!_.aoMap,Ye=!!_.lightMap,Oe=!!_.bumpMap&&_.wireframe===!1,We=!!_.normalMap,gt=!!_.displacementMap,mt=!!_.emissiveMap,et=!!_.metalnessMap,ct=!!_.roughnessMap,N=_.anisotropy>0,_t=_.clearcoat>0,Ke=_.dispersion>0,b=_.retroreflectivity>0,g=_.iridescence>0,D=_.sheen>0,O=_.transmission>0,I=N&&!!_.anisotropyMap,B=_t&&!!_.clearcoatMap,Z=_t&&!!_.clearcoatNormalMap,q=_t&&!!_.clearcoatRoughnessMap,H=g&&!!_.iridescenceMap,re=g&&!!_.iridescenceThicknessMap,xe=D&&!!_.sheenColorMap,le=D&&!!_.sheenRoughnessMap,ue=!!_.specularMap,Te=!!_.specularColorMap,Pe=!!_.specularIntensityMap,ze=O&&!!_.transmissionMap,F=O&&!!_.thicknessMap,de=!!_.gradientMap,ee=!!_.alphaMap,he=_.alphaTest>0,ge=!!_.alphaHash,ae=!!_.extensions;let we=Tn;_.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(we=i.toneMapping);const Ee={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Ve,fragmentShader:De,defines:_.defines,customVertexShaderID:He,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:c,batching:ce,batchingColor:ce&&C._colorsTexture!==null,instancing:Re,instancingColor:Re&&C.instanceColor!==null,instancingMorph:Re&&C.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ce,matcap:je,envMap:Ue,envMapMode:Ue&&te.mapping,envMapCubeUVHeight:Y,aoMap:ke,lightMap:Ye,bumpMap:Oe,normalMap:We,displacementMap:gt,emissiveMap:mt,normalMapObjectSpace:We&&_.normalMapType===ju,normalMapTangentSpace:We&&_.normalMapType===_r,packedNormalMap:We&&_.normalMapType===_r&&kg(_.normalMap.format),metalnessMap:et,roughnessMap:ct,anisotropy:N,anisotropyMap:I,clearcoat:_t,clearcoatMap:B,clearcoatNormalMap:Z,clearcoatRoughnessMap:q,dispersion:Ke,retroreflection:b,iridescence:g,iridescenceMap:H,iridescenceThicknessMap:re,sheen:D,sheenColorMap:xe,sheenRoughnessMap:le,specularMap:ue,specularColorMap:Te,specularIntensityMap:Pe,transmission:O,transmissionMap:ze,thicknessMap:F,gradientMap:de,opaque:_.transparent===!1&&_.blending===va&&_.alphaToCoverage===!1,alphaMap:ee,alphaTest:he,alphaHash:ge,combine:_.combine,mapUv:Ce&&v(_.map.channel),aoMapUv:ke&&v(_.aoMap.channel),lightMapUv:Ye&&v(_.lightMap.channel),bumpMapUv:Oe&&v(_.bumpMap.channel),normalMapUv:We&&v(_.normalMap.channel),displacementMapUv:gt&&v(_.displacementMap.channel),emissiveMapUv:mt&&v(_.emissiveMap.channel),metalnessMapUv:et&&v(_.metalnessMap.channel),roughnessMapUv:ct&&v(_.roughnessMap.channel),anisotropyMapUv:I&&v(_.anisotropyMap.channel),clearcoatMapUv:B&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:Z&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:H&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:re&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:le&&v(_.sheenRoughnessMap.channel),specularMapUv:ue&&v(_.specularMap.channel),specularColorMapUv:Te&&v(_.specularColorMap.channel),specularIntensityMapUv:Pe&&v(_.specularIntensityMap.channel),transmissionMapUv:ze&&v(_.transmissionMap.channel),thicknessMapUv:F&&v(_.thicknessMap.channel),alphaMapUv:ee&&v(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(We||N),vertexNormals:!!V.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!V.attributes.uv&&(Ce||ee),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||V.attributes.normal===void 0&&We===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:_e,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:Ce&&_.map.isVideoTexture===!0&&Ze.getTransfer(_.map.colorSpace)===at,decodeVideoTextureEmissive:mt&&_.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(_.emissiveMap.colorSpace)===at,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Jt,flipSided:_.side===Vt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ae&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&_.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ee.vertexUv1s=u.has(1),Ee.vertexUv2s=u.has(2),Ee.vertexUv3s=u.has(3),u.clear(),Ee}function m(_){const T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)T.push(P),T.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(f(T,_),M(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function f(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function M(_,T){s.disableAll(),T.instancing&&s.enable(0),T.instancingColor&&s.enable(1),T.instancingMorph&&s.enable(2),T.matcap&&s.enable(3),T.envMap&&s.enable(4),T.normalMapObjectSpace&&s.enable(5),T.normalMapTangentSpace&&s.enable(6),T.clearcoat&&s.enable(7),T.iridescence&&s.enable(8),T.alphaTest&&s.enable(9),T.vertexColors&&s.enable(10),T.vertexAlphas&&s.enable(11),T.vertexUv1s&&s.enable(12),T.vertexUv2s&&s.enable(13),T.vertexUv3s&&s.enable(14),T.vertexTangents&&s.enable(15),T.anisotropy&&s.enable(16),T.alphaHash&&s.enable(17),T.batching&&s.enable(18),T.dispersion&&s.enable(19),T.retroreflection&&s.enable(24),T.batchingColor&&s.enable(20),T.gradientMap&&s.enable(21),T.packedNormalMap&&s.enable(22),T.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),T.numLightProbeGrids>0&&s.enable(22),T.hasPositionAttribute&&s.enable(23),_.push(s.mask)}function w(_){const T=p[_.type];let P;if(T){const k=pn[T];P=$c.clone(k.uniforms)}else P=_.uniforms;return P}function S(_,T){let P=d.get(T);return P!==void 0?++P.usedTimes:(P=new Ig(i,T,_,a),l.push(P),d.set(T,P)),P}function A(_){if(--_.usedTimes===0){const T=l.indexOf(_);l[T]=l[l.length-1],l.pop(),d.delete(_.cacheKey),_.destroy()}}function y(_){o.remove(_)}function R(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:w,acquireProgram:S,releaseProgram:A,releaseShaderCache:y,programs:l,dispose:R}}function zg(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function a(s,o,u){i.get(s)[o]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:r}}function Bg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function nc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ic(){const i=[];let e=0;const t=[],n=[],a=[];function r(){e=0,t.length=0,n.length=0,a.length=0}function s(c){let p=0;return c.isInstancedMesh&&(p+=2),c.isSkinnedMesh&&(p+=1),p}function o(c,p,v,x,m,f){let M=i[e];return M===void 0?(M={id:c.id,object:c,geometry:p,material:v,materialVariant:s(c),groupOrder:x,renderOrder:c.renderOrder,z:m,group:f},i[e]=M):(M.id=c.id,M.object=c,M.geometry=p,M.material=v,M.materialVariant=s(c),M.groupOrder=x,M.renderOrder=c.renderOrder,M.z=m,M.group=f),e++,M}function u(c,p,v,x,m,f,M){M.reversedDepth===!0&&(m=-m);const w=o(c,p,v,x,m,f);v.transmission>0?n.push(w):v.transparent===!0?a.push(w):t.push(w)}function l(c,p,v,x,m,f){const M=o(c,p,v,x,m,f);v.transmission>0?n.unshift(M):v.transparent===!0?a.unshift(M):t.unshift(M)}function d(c,p){t.length>1&&t.sort(c||Bg),n.length>1&&n.sort(p||nc),a.length>1&&a.sort(p||nc)}function h(){for(let c=e,p=i.length;c<p;c++){const v=i[c];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:a,init:r,push:u,unshift:l,finish:h,sort:d}}function Gg(){let i=new WeakMap;function e(n,a){const r=i.get(n);let s;return r===void 0?(s=new ic,i.set(n,[s])):a>=r.length?(s=new ic,r.push(s)):s=r[a],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Fe};break;case"SpotLight":t={position:new z,direction:new z,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Hg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Wg=0;function Xg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qg(i){const e=new Vg,t=Hg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);const a=new z,r=new ht,s=new ht;function o(l){let d=0,h=0,c=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let p=0,v=0,x=0,m=0,f=0,M=0,w=0,S=0,A=0,y=0,R=0,_=0,T=0,P=0;l.sort(Xg);for(let C=0,G=l.length;C<G;C++){const L=l[C],V=L.color,Q=L.intensity,$=L.distance;let te=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===xi?te=L.shadow.map.texture:te=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=V.r*Q,h+=V.g*Q,c+=V.b*Q;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(L.sh.coefficients[Y],Q);P++}else if(L.isSunLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const j=L.shadow,ie=t.get(L);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[v]=ie,n.sunShadowMap[v]=te;const oe=j.getViewportCount();for(let _e=0;_e<oe;_e++)n.sunShadowMatrix[x+_e]=j.getMatrix(_e),n.sunShadowCascade[x+_e]=j._cascadeData[_e];x+=oe,v++}n.sun[p]=Y,p++}else if(L.isDirectionalLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const j=L.shadow,ie=t.get(L);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=te,n.directionalShadowMatrix[m]=L.shadow.matrix,A++}n.directional[m]=Y,m++}else if(L.isSpotLight){const Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(V).multiplyScalar(Q),Y.distance=$,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[M]=Y;const j=L.shadow;if(L.map&&(n.spotLightMap[_]=L.map,_++,j.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[M]=j.matrix,L.castShadow){const ie=t.get(L);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,n.spotShadow[M]=ie,n.spotShadowMap[M]=te,R++}M++}else if(L.isRectAreaLight){const Y=e.get(L);Y.color.copy(V).multiplyScalar(Q),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=Y,w++}else if(L.isPointLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const j=L.shadow,ie=t.get(L);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,ie.shadowCameraNear=j.camera.near,ie.shadowCameraFar=j.camera.far,n.pointShadow[f]=ie,n.pointShadowMap[f]=te,n.pointShadowMatrix[f]=L.shadow.matrix,y++}n.point[f]=Y,f++}else if(L.isHemisphereLight){const Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(Q),Y.groundColor.copy(L.groundColor).multiplyScalar(Q),n.hemi[S]=Y,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=c;const k=n.hash;(k.sunLength!==p||k.directionalLength!==m||k.pointLength!==f||k.spotLength!==M||k.rectAreaLength!==w||k.hemiLength!==S||k.numSunShadows!==v||k.numDirectionalShadows!==A||k.numPointShadows!==y||k.numSpotShadows!==R||k.numSpotMaps!==_||k.numLightProbes!==P)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=w,n.point.length=f,n.hemi.length=S,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=R,n.spotShadowMap.length=R,n.spotLightMatrix.length=R+_-T,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,k.sunLength=p,k.directionalLength=m,k.pointLength=f,k.spotLength=M,k.rectAreaLength=w,k.hemiLength=S,k.numSunShadows=v,k.numDirectionalShadows=A,k.numPointShadows=y,k.numSpotShadows=R,k.numSpotMaps=_,k.numLightProbes=P,n.version=Wg++)}function u(l,d){let h=0,c=0,p=0,v=0,x=0,m=0;const f=d.matrixWorldInverse;for(let M=0,w=l.length;M<w;M++){const S=l[M];if(S.isSunLight){const A=n.sun[h];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(f),h++}else if(S.isDirectionalLight){const A=n.directional[c];A.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(f),c++}else if(S.isSpotLight){const A=n.spot[v];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(f),v++}else if(S.isRectAreaLight){const A=n.rectArea[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(f),s.identity(),r.copy(S.matrixWorld),r.premultiply(f),s.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(s),A.halfHeight.applyMatrix4(s),x++}else if(S.isPointLight){const A=n.point[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(f),p++}else if(S.isHemisphereLight){const A=n.hemi[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(f),m++}}}return{setup:o,setupView:u,state:n}}function ac(i){const e=new qg(i),t=[],n=[],a=[];function r(c){h.camera=c,t.length=0,n.length=0,a.length=0}function s(c){t.push(c)}function o(c){n.push(c)}function u(c){a.push(c)}function l(){e.setup(t)}function d(c){e.setupView(t,c)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:d,pushLight:s,pushShadow:o,pushLightProbeGrid:u}}function Yg(i){let e=new WeakMap;function t(a,r=0){const s=e.get(a);let o;return s===void 0?(o=new ac(i),e.set(a,[o])):r>=s.length?(o=new ac(i),s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,$g=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Jg=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],rc=new ht,ca=new z,ls=new z;function Qg(i,e,t){let n=new To;const a=new Le,r=new Le,s=new pt,o=new ih,u=new ah,l={},d=t.maxTextureSize,h={[_i]:Vt,[Vt]:_i,[Jt]:Jt},c=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Kg,fragmentShader:Zg}),p=c.clone();p.defines.HORIZONTAL_PASS=1;const v=new Lt;v.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new lt(v,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let f=this.type;this.render=function(y,R,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===yc&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);const T=i.getRenderTarget(),P=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Gn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const G=f!==this.type;G&&R.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=y.length;L<V;L++){const Q=y[L],$=Q.shadow;if($===void 0){Ie("WebGLShadowMap:",Q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;a.copy($.mapSize);const te=$.getFrameExtents();a.multiply(te),r.copy($.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(r.x=Math.floor(d/te.x),a.x=r.x*te.x,$.mapSize.x=r.x),a.y>d&&(r.y=Math.floor(d/te.y),a.y=r.y*te.y,$.mapSize.y=r.y));const Y=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=Y,$.map===null||G===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===pa){if(Q.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new vn(a.x,a.y,{format:xi,type:Pn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),$.map.texture.name=Q.name+".shadowMap",$.map.depthTexture=new Pa(a.x,a.y,gn),$.map.depthTexture.name=Q.name+".shadowMapDepth",$.map.depthTexture.format=Hn,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Pt,$.map.depthTexture.magFilter=Pt}else Q.isPointLight?($.map=new iu(a.x),$.map.depthTexture=new Jd(a.x,Cn)):($.map=new vn(a.x,a.y),$.map.depthTexture=new Pa(a.x,a.y,Cn)),$.map.depthTexture.name=Q.name+".shadowMap",$.map.depthTexture.format=Hn,this.type===_a?($.map.depthTexture.compareFunction=Y?So:Mo,$.map.depthTexture.minFilter=kt,$.map.depthTexture.magFilter=kt):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Pt,$.map.depthTexture.magFilter=Pt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==a.x||$.map.height!==a.y)&&$.map.setSize(a.x,a.y);const j=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Q.isPointLight!==!0&&$.updateMatrices(Q,_);for(let ie=0;ie<j;ie++){const oe=$.getCamera(ie);if(Q.isPointLight){const _e=$.camera,Ve=$.matrix,De=Q.distance||_e.far;De!==_e.far&&(_e.far=De,_e.updateProjectionMatrix()),ca.setFromMatrixPosition(Q.matrixWorld),_e.position.copy(ca),ls.copy(_e.position),ls.add($g[ie]),_e.up.copy(Jg[ie]),_e.lookAt(ls),_e.updateMatrixWorld(),Ve.makeTranslation(-ca.x,-ca.y,-ca.z),rc.multiplyMatrices(_e.projectionMatrix,_e.matrixWorldInverse),$._frustum.setFromProjectionMatrix(rc,_e.coordinateSystem,_e.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,ie),i.clear();else{ie===0&&(i.setRenderTarget($.map),i.clear());const _e=$.getViewport(ie);s.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),C.viewport(s)}n=$.getFrustum(ie),S(R,_,oe,Q,this.type)}$.isPointLightShadow!==!0&&this.type===pa&&M($,_),$.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(T,P,k)};function M(y,R){const _=e.update(x);c.defines.VSM_SAMPLES!==y.blurSamples&&(c.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new vn(a.x,a.y,{format:xi,type:Pn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),c.uniforms.shadow_pass.value=y.map.depthTexture,c.uniforms.resolution.value.set(y.map.width,y.map.height),c.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(R,null,_,c,x,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(R,null,_,p,x,null)}function w(y,R,_,T){let P=null;const k=_.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(k!==void 0)P=k;else if(P=_.isPointLight===!0?u:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const C=P.uuid,G=R.uuid;let L=l[C];L===void 0&&(L={},l[C]=L);let V=L[G];V===void 0&&(V=P.clone(),L[G]=V,R.addEventListener("dispose",A)),P=V}if(P.visible=R.visible,P.wireframe=R.wireframe,T===pa?P.side=R.shadowSide!==null?R.shadowSide:R.side:P.side=R.shadowSide!==null?R.shadowSide:h[R.side],P.alphaMap=R.alphaMap,P.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,P.map=R.map,P.clipShadows=R.clipShadows,P.clippingPlanes=R.clippingPlanes,P.clipIntersection=R.clipIntersection,P.displacementMap=R.displacementMap,P.displacementScale=R.displacementScale,P.displacementBias=R.displacementBias,P.wireframeLinewidth=R.wireframeLinewidth,P.linewidth=R.linewidth,_.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const C=i.properties.get(P);C.light=_}return P}function S(y,R,_,T,P){if(y.visible===!1)return;if(y.layers.test(R.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===pa)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,y.matrixWorld);const G=e.update(y),L=y.material;if(Array.isArray(L)){const V=G.groups;for(let Q=0,$=V.length;Q<$;Q++){const te=V[Q],Y=L[te.materialIndex];if(Y&&Y.visible){const j=w(y,Y,T,P);y.onBeforeShadow(i,y,R,_,G,j,te),i.renderBufferDirect(_,null,G,j,y,te),y.onAfterShadow(i,y,R,_,G,j,te)}}}else if(L.visible){const V=w(y,L,T,P);y.onBeforeShadow(i,y,R,_,G,V,null),i.renderBufferDirect(_,null,G,V,y,null),y.onAfterShadow(i,y,R,_,G,V,null)}}const C=y.children;for(let G=0,L=C.length;G<L;G++)S(C[G],R,_,T,P)}function A(y){y.target.removeEventListener("dispose",A);for(const _ in l){const T=l[_],P=y.target.uuid;P in T&&(T[P].dispose(),delete T[P])}}}function jg(i,e){function t(){let F=!1;const de=new pt;let ee=null;const he=new pt(0,0,0,0);return{setMask:function(ge){ee!==ge&&!F&&(i.colorMask(ge,ge,ge,ge),ee=ge)},setLocked:function(ge){F=ge},setClear:function(ge,ae,we,Ee,ut){ut===!0&&(ge*=Ee,ae*=Ee,we*=Ee),de.set(ge,ae,we,Ee),he.equals(de)===!1&&(i.clearColor(ge,ae,we,Ee),he.copy(de))},reset:function(){F=!1,ee=null,he.set(-1,0,0,0)}}}function n(){let F=!1,de=!1,ee=null,he=null,ge=null;return{setReversed:function(ae){if(de!==ae){const we=e.get("EXT_clip_control");ae?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),de=ae;const Ee=ge;ge=null,this.setClear(Ee)}},getReversed:function(){return de},setTest:function(ae){ae?ne(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(ae){ee!==ae&&!F&&(i.depthMask(ae),ee=ae)},setFunc:function(ae){if(de&&(ae=hd[ae]),he!==ae){switch(ae){case ps:i.depthFunc(i.NEVER);break;case ms:i.depthFunc(i.ALWAYS);break;case gs:i.depthFunc(i.LESS);break;case Ea:i.depthFunc(i.LEQUAL);break;case _s:i.depthFunc(i.EQUAL);break;case vs:i.depthFunc(i.GEQUAL);break;case xs:i.depthFunc(i.GREATER);break;case Ms:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=ae}},setLocked:function(ae){F=ae},setClear:function(ae){ge!==ae&&(ge=ae,de&&(ae=1-ae),i.clearDepth(ae))},reset:function(){F=!1,ee=null,he=null,ge=null,de=!1}}}function a(){let F=!1,de=null,ee=null,he=null,ge=null,ae=null,we=null,Ee=null,ut=null;return{setTest:function(tt){F||(tt?ne(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(tt){de!==tt&&!F&&(i.stencilMask(tt),de=tt)},setFunc:function(tt,en,xn){(ee!==tt||he!==en||ge!==xn)&&(i.stencilFunc(tt,en,xn),ee=tt,he=en,ge=xn)},setOp:function(tt,en,xn){(ae!==tt||we!==en||Ee!==xn)&&(i.stencilOp(tt,en,xn),ae=tt,we=en,Ee=xn)},setLocked:function(tt){F=tt},setClear:function(tt){ut!==tt&&(i.clearStencil(tt),ut=tt)},reset:function(){F=!1,de=null,ee=null,he=null,ge=null,ae=null,we=null,Ee=null,ut=null}}}const r=new t,s=new n,o=new a,u=new WeakMap,l=new WeakMap;let d={},h={},c={},p=new WeakMap,v=[],x=null,m=!1,f=null,M=null,w=null,S=null,A=null,y=null,R=null,_=new Fe(0,0,0),T=0,P=!1,k=null,C=null,G=null,L=null,V=null;const Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,te=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(Y)[1]),$=te>=1):Y.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),$=te>=2);let j=null,ie={};const oe=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),Ve=new pt().fromArray(oe),De=new pt().fromArray(_e);function He(F,de,ee,he){const ge=new Uint8Array(4),ae=i.createTexture();i.bindTexture(F,ae),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<ee;we++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(de+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ae}const J={};J[i.TEXTURE_2D]=He(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=He(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=He(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=He(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ne(i.DEPTH_TEST),s.setFunc(Ea),Oe(!1),We(nl),ne(i.CULL_FACE),ke(Gn);function ne(F){d[F]!==!0&&(i.enable(F),d[F]=!0)}function ve(F){d[F]!==!1&&(i.disable(F),d[F]=!1)}function Re(F,de){return c[F]!==de?(i.bindFramebuffer(F,de),c[F]=de,F===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=de),F===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=de),!0):!1}function ce(F,de){let ee=v,he=!1;if(F){ee=p.get(de),ee===void 0&&(ee=[],p.set(de,ee));const ge=F.textures;if(ee.length!==ge.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,we=ge.length;ae<we;ae++)ee[ae]=i.COLOR_ATTACHMENT0+ae;ee.length=ge.length,he=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,he=!0);he&&i.drawBuffers(ee)}function Ce(F){return x!==F?(i.useProgram(F),x=F,!0):!1}const je={[Vi]:i.FUNC_ADD,[Du]:i.FUNC_SUBTRACT,[Iu]:i.FUNC_REVERSE_SUBTRACT};je[Uu]=i.MIN,je[Nu]=i.MAX;const Ue={[Fu]:i.ZERO,[ku]:i.ONE,[Ou]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[Wu]:i.SRC_ALPHA_SATURATE,[Vu]:i.DST_COLOR,[Bu]:i.DST_ALPHA,[zu]:i.ONE_MINUS_SRC_COLOR,[Ec]:i.ONE_MINUS_SRC_ALPHA,[Hu]:i.ONE_MINUS_DST_COLOR,[Gu]:i.ONE_MINUS_DST_ALPHA,[Xu]:i.CONSTANT_COLOR,[qu]:i.ONE_MINUS_CONSTANT_COLOR,[Yu]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function ke(F,de,ee,he,ge,ae,we,Ee,ut,tt){if(F===Gn){m===!0&&(ve(i.BLEND),m=!1);return}if(m===!1&&(ne(i.BLEND),m=!0),F!==Lu){if(F!==f||tt!==P){if((M!==Vi||A!==Vi)&&(i.blendEquation(i.FUNC_ADD),M=Vi,A=Vi),tt)switch(F){case va:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFunc(i.ONE,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",F);break}else switch(F){case va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case al:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rl:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",F);break}w=null,S=null,y=null,R=null,_.set(0,0,0),T=0,f=F,P=tt}return}ge=ge||de,ae=ae||ee,we=we||he,(de!==M||ge!==A)&&(i.blendEquationSeparate(je[de],je[ge]),M=de,A=ge),(ee!==w||he!==S||ae!==y||we!==R)&&(i.blendFuncSeparate(Ue[ee],Ue[he],Ue[ae],Ue[we]),w=ee,S=he,y=ae,R=we),(Ee.equals(_)===!1||ut!==T)&&(i.blendColor(Ee.r,Ee.g,Ee.b,ut),_.copy(Ee),T=ut),f=F,P=!1}function Ye(F,de){F.side===Jt?ve(i.CULL_FACE):ne(i.CULL_FACE);let ee=F.side===Vt;de&&(ee=!ee),Oe(ee),F.blending===va&&F.transparent===!1?ke(Gn):ke(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),s.setFunc(F.depthFunc),s.setTest(F.depthTest),s.setMask(F.depthWrite),r.setMask(F.colorWrite);const he=F.stencilWrite;o.setTest(he),he&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),mt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(F){k!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),k=F)}function We(F){F!==Cu?(ne(i.CULL_FACE),F!==C&&(F===nl?i.cullFace(i.BACK):F===Pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),C=F}function gt(F){F!==G&&($&&i.lineWidth(F),G=F)}function mt(F,de,ee){F?(ne(i.POLYGON_OFFSET_FILL),(L!==de||V!==ee)&&(L=de,V=ee,s.getReversed()&&(de=-de),i.polygonOffset(de,ee))):ve(i.POLYGON_OFFSET_FILL)}function et(F){F?ne(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function ct(F){F===void 0&&(F=i.TEXTURE0+Q-1),j!==F&&(i.activeTexture(F),j=F)}function N(F,de,ee){ee===void 0&&(j===null?ee=i.TEXTURE0+Q-1:ee=j);let he=ie[ee];he===void 0&&(he={type:void 0,texture:void 0},ie[ee]=he),(he.type!==F||he.texture!==de)&&(j!==ee&&(i.activeTexture(ee),j=ee),i.bindTexture(F,de||J[F]),he.type=F,he.texture=de)}function _t(){const F=ie[j];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ke(){try{i.compressedTexImage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function b(){try{i.compressedTexImage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function g(){try{i.texSubImage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function D(){try{i.texSubImage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function O(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function I(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function B(){try{i.texStorage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function Z(){try{i.texStorage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function q(){try{i.texImage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function H(){try{i.texImage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function re(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function xe(F,de){h[F]!==de&&(i.pixelStorei(F,de),h[F]=de)}function le(F){Ve.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Ve.copy(F))}function ue(F){De.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),De.copy(F))}function Te(F,de){let ee=l.get(de);ee===void 0&&(ee=new WeakMap,l.set(de,ee));let he=ee.get(F);he===void 0&&(he=i.getUniformBlockIndex(de,F.name),ee.set(F,he))}function Pe(F,de){const he=l.get(de).get(F);u.get(de)!==he&&(i.uniformBlockBinding(de,he,F.__bindingPointIndex),u.set(de,he))}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},j=null,ie={},c={},p=new WeakMap,v=[],x=null,m=!1,f=null,M=null,w=null,S=null,A=null,y=null,R=null,_=new Fe(0,0,0),T=0,P=!1,k=null,C=null,G=null,L=null,V=null,Ve.set(0,0,i.canvas.width,i.canvas.height),De.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:ne,disable:ve,bindFramebuffer:Re,drawBuffers:ce,useProgram:Ce,setBlending:ke,setMaterial:Ye,setFlipSided:Oe,setCullFace:We,setLineWidth:gt,setPolygonOffset:mt,setScissorTest:et,activeTexture:ct,bindTexture:N,unbindTexture:_t,compressedTexImage2D:Ke,compressedTexImage3D:b,texImage2D:q,texImage3D:H,pixelStorei:xe,getParameter:re,updateUBOMapping:Te,uniformBlockBinding:Pe,texStorage2D:B,texStorage3D:Z,texSubImage2D:g,texSubImage3D:D,compressedTexSubImage2D:O,compressedTexSubImage3D:I,scissor:le,viewport:ue,reset:ze}}function e0(i,e,t,n,a,r,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,d=new WeakMap,h=new Set;let c;const p=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(b,g){return v?new OffscreenCanvas(b,g):Ra("canvas")}function m(b,g,D){let O=1;const I=Ke(b);if((I.width>D||I.height>D)&&(O=D/Math.max(I.width,I.height)),O<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const B=Math.floor(O*I.width),Z=Math.floor(O*I.height);c===void 0&&(c=x(B,Z));const q=g?x(B,Z):c;return q.width=B,q.height=Z,q.getContext("2d").drawImage(b,0,0,B,Z),Ie("WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+B+"x"+Z+")."),q}else return"data"in b&&Ie("WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),b;return b}function f(b){return b.generateMipmaps}function M(b){i.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(b,g,D,O,I,B=!1){if(b!==null){if(i[b]!==void 0)return i[b];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Z;O&&(Z=e.get("EXT_texture_norm16"),Z||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=g;if(g===i.RED&&(D===i.FLOAT&&(q=i.R32F),D===i.HALF_FLOAT&&(q=i.R16F),D===i.UNSIGNED_BYTE&&(q=i.R8),D===i.UNSIGNED_SHORT&&Z&&(q=Z.R16_EXT),D===i.SHORT&&Z&&(q=Z.R16_SNORM_EXT)),g===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.R8UI),D===i.UNSIGNED_SHORT&&(q=i.R16UI),D===i.UNSIGNED_INT&&(q=i.R32UI),D===i.BYTE&&(q=i.R8I),D===i.SHORT&&(q=i.R16I),D===i.INT&&(q=i.R32I)),g===i.RG&&(D===i.FLOAT&&(q=i.RG32F),D===i.HALF_FLOAT&&(q=i.RG16F),D===i.UNSIGNED_BYTE&&(q=i.RG8),D===i.UNSIGNED_SHORT&&Z&&(q=Z.RG16_EXT),D===i.SHORT&&Z&&(q=Z.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.RG8UI),D===i.UNSIGNED_SHORT&&(q=i.RG16UI),D===i.UNSIGNED_INT&&(q=i.RG32UI),D===i.BYTE&&(q=i.RG8I),D===i.SHORT&&(q=i.RG16I),D===i.INT&&(q=i.RG32I)),g===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.RGB8UI),D===i.UNSIGNED_SHORT&&(q=i.RGB16UI),D===i.UNSIGNED_INT&&(q=i.RGB32UI),D===i.BYTE&&(q=i.RGB8I),D===i.SHORT&&(q=i.RGB16I),D===i.INT&&(q=i.RGB32I)),g===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),D===i.UNSIGNED_INT&&(q=i.RGBA32UI),D===i.BYTE&&(q=i.RGBA8I),D===i.SHORT&&(q=i.RGBA16I),D===i.INT&&(q=i.RGBA32I)),g===i.RGB&&(D===i.UNSIGNED_SHORT&&Z&&(q=Z.RGB16_EXT),D===i.SHORT&&Z&&(q=Z.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),g===i.RGBA){const H=B?xr:Ze.getTransfer(I);D===i.FLOAT&&(q=i.RGBA32F),D===i.HALF_FLOAT&&(q=i.RGBA16F),D===i.UNSIGNED_BYTE&&(q=H===at?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&Z&&(q=Z.RGBA16_EXT),D===i.SHORT&&Z&&(q=Z.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function A(b,g){let D;return b?g===null||g===Cn||g===Ta?D=i.DEPTH24_STENCIL8:g===gn?D=i.DEPTH32F_STENCIL8:g===Aa&&(D=i.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Cn||g===Ta?D=i.DEPTH_COMPONENT24:g===gn?D=i.DEPTH_COMPONENT32F:g===Aa&&(D=i.DEPTH_COMPONENT16),D}function y(b,g){return f(b)===!0||b.isFramebufferTexture&&b.minFilter!==Pt&&b.minFilter!==kt?Math.log2(Math.max(g.width,g.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?g.mipmaps.length:1}function R(b){const g=b.target;g.removeEventListener("dispose",R),T(g),g.isVideoTexture&&d.delete(g),g.isHTMLTexture&&h.delete(g)}function _(b){const g=b.target;g.removeEventListener("dispose",_),k(g)}function T(b){const g=n.get(b);if(g.__webglInit===void 0)return;const D=b.source,O=p.get(D);if(O){const I=O[g.__cacheKey];I.usedTimes--,I.usedTimes===0&&P(b),Object.keys(O).length===0&&p.delete(D)}n.remove(b)}function P(b){const g=n.get(b);i.deleteTexture(g.__webglTexture);const D=b.source,O=p.get(D);delete O[g.__cacheKey],s.memory.textures--}function k(b){const g=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(g.__webglFramebuffer[O]))for(let I=0;I<g.__webglFramebuffer[O].length;I++)i.deleteFramebuffer(g.__webglFramebuffer[O][I]);else i.deleteFramebuffer(g.__webglFramebuffer[O]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[O])}else{if(Array.isArray(g.__webglFramebuffer))for(let O=0;O<g.__webglFramebuffer.length;O++)i.deleteFramebuffer(g.__webglFramebuffer[O]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let O=0;O<g.__webglColorRenderbuffer.length;O++)g.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[O]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const D=b.textures;for(let O=0,I=D.length;O<I;O++){const B=n.get(D[O]);B.__webglTexture&&(i.deleteTexture(B.__webglTexture),s.memory.textures--),n.remove(D[O])}n.remove(b)}let C=0;function G(){C=0}function L(){return C}function V(b){C=b}function Q(){const b=C;return b>=a.maxTextures&&Ie("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+a.maxTextures),C+=1,b}function $(b){const g=[];return g.push(b.wrapS),g.push(b.wrapT),g.push(b.wrapR||0),g.push(b.magFilter),g.push(b.minFilter),g.push(b.anisotropy),g.push(b.internalFormat),g.push(b.format),g.push(b.type),g.push(b.generateMipmaps),g.push(b.premultiplyAlpha),g.push(b.flipY),g.push(b.unpackAlignment),g.push(b.colorSpace),g.join()}function te(b,g){const D=n.get(b);if(b.isVideoTexture&&N(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&D.__version!==b.version){const O=b.image;if(O===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(D,b,g);return}}else b.isExternalTexture&&(D.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+g)}function Y(b,g){const D=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&D.__version!==b.version){ve(D,b,g);return}else b.isExternalTexture&&(D.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+g)}function j(b,g){const D=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&D.__version!==b.version){ve(D,b,g);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+g)}function ie(b,g){const D=n.get(b);if(b.isCubeDepthTexture!==!0&&b.version>0&&D.__version!==b.version){Re(D,b,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+g)}const oe={[Ss]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[ys]:i.MIRRORED_REPEAT},_e={[Pt]:i.NEAREST,[Ju]:i.NEAREST_MIPMAP_NEAREST,[Fa]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[Ir]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},Ve={[td]:i.NEVER,[sd]:i.ALWAYS,[nd]:i.LESS,[Mo]:i.LEQUAL,[id]:i.EQUAL,[So]:i.GEQUAL,[ad]:i.GREATER,[rd]:i.NOTEQUAL};function De(b,g){if(g.type===gn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===kt||g.magFilter===Ir||g.magFilter===Fa||g.magFilter===fi||g.minFilter===kt||g.minFilter===Ir||g.minFilter===Fa||g.minFilter===fi)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,oe[g.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,oe[g.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,oe[g.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,_e[g.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,_e[g.minFilter]),g.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Ve[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Pt||g.minFilter!==Fa&&g.minFilter!==fi||g.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,a.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function He(b,g){let D=!1;b.__webglInit===void 0&&(b.__webglInit=!0,g.addEventListener("dispose",R));const O=g.source;let I=p.get(O);I===void 0&&(I={},p.set(O,I));const B=$(g);if(B!==b.__cacheKey){I[B]===void 0&&(I[B]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,D=!0),I[B].usedTimes++;const Z=I[b.__cacheKey];Z!==void 0&&(I[b.__cacheKey].usedTimes--,Z.usedTimes===0&&P(g)),b.__cacheKey=B,b.__webglTexture=I[B].texture}return D}function J(b,g,D){return Math.floor(Math.floor(b/D)/g)}function ne(b,g,D,O){const B=b.updateRanges;if(B.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,D,O,g.data);else{B.sort((xe,le)=>xe.start-le.start);let Z=0;for(let xe=1;xe<B.length;xe++){const le=B[Z],ue=B[xe],Te=le.start+le.count,Pe=J(ue.start,g.width,4),ze=J(le.start,g.width,4);ue.start<=Te+1&&Pe===ze&&J(ue.start+ue.count-1,g.width,4)===Pe?le.count=Math.max(le.count,ue.start+ue.count-le.start):(++Z,B[Z]=ue)}B.length=Z+1;const q=t.getParameter(i.UNPACK_ROW_LENGTH),H=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let xe=0,le=B.length;xe<le;xe++){const ue=B[xe],Te=Math.floor(ue.start/4),Pe=Math.ceil(ue.count/4),ze=Te%g.width,F=Math.floor(Te/g.width),de=Pe,ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),t.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,ze,F,de,ee,D,O,g.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,H),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function ve(b,g,D){let O=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(O=i.TEXTURE_3D);const I=He(b,g),B=g.source;t.bindTexture(O,b.__webglTexture,i.TEXTURE0+D);const Z=n.get(B);if(B.version!==Z.__version||I===!0){if(t.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){const ee=Ze.getPrimaries(Ze.workingColorSpace),he=g.colorSpace===ti?null:Ze.getPrimaries(g.colorSpace),ge=g.colorSpace===ti||ee===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let H=m(g.image,!1,a.maxTextureSize);H=_t(g,H);const re=r.convert(g.format,g.colorSpace),xe=r.convert(g.type);let le=S(g.internalFormat,re,xe,g.normalized,g.colorSpace,g.isVideoTexture);De(O,g);let ue;const Te=g.mipmaps,Pe=g.isVideoTexture!==!0,ze=Z.__version===void 0||I===!0,F=B.dataReady,de=y(g,H);if(g.isDepthTexture)le=A(g.format===pi,g.type),ze&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,le,H.width,H.height):t.texImage2D(i.TEXTURE_2D,0,le,H.width,H.height,0,re,xe,null));else if(g.isDataTexture)if(Te.length>0){Pe&&ze&&t.texStorage2D(i.TEXTURE_2D,de,le,Te[0].width,Te[0].height);for(let ee=0,he=Te.length;ee<he;ee++)ue=Te[ee],Pe?F&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ue.width,ue.height,re,xe,ue.data):t.texImage2D(i.TEXTURE_2D,ee,le,ue.width,ue.height,0,re,xe,ue.data);g.generateMipmaps=!1}else Pe?(ze&&t.texStorage2D(i.TEXTURE_2D,de,le,H.width,H.height),F&&ne(g,H,re,xe)):t.texImage2D(i.TEXTURE_2D,0,le,H.width,H.height,0,re,xe,H.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Pe&&ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,le,Te[0].width,Te[0].height,H.depth);for(let ee=0,he=Te.length;ee<he;ee++)if(ue=Te[ee],g.format!==_n)if(re!==null)if(Pe){if(F)if(g.layerUpdates.size>0){const ge=Ol(ue.width,ue.height,g.format,g.type);for(const ae of g.layerUpdates){const we=ue.data.subarray(ae*ge/ue.data.BYTES_PER_ELEMENT,(ae+1)*ge/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,ae,ue.width,ue.height,1,re,we)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,ue.width,ue.height,H.depth,re,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,le,ue.width,ue.height,H.depth,0,ue.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,ue.width,ue.height,H.depth,re,xe,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,le,ue.width,ue.height,H.depth,0,re,xe,ue.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{Pe&&ze&&t.texStorage2D(i.TEXTURE_2D,de,le,Te[0].width,Te[0].height);for(let ee=0,he=Te.length;ee<he;ee++)ue=Te[ee],g.format!==_n?re!==null?Pe?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,ue.width,ue.height,re,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,le,ue.width,ue.height,0,ue.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?F&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ue.width,ue.height,re,xe,ue.data):t.texImage2D(i.TEXTURE_2D,ee,le,ue.width,ue.height,0,re,xe,ue.data)}else if(g.isDataArrayTexture)if(Pe){if(ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,le,H.width,H.height,H.depth),F)if(g.layerUpdates.size>0){const ee=Ol(H.width,H.height,g.format,g.type);for(const he of g.layerUpdates){const ge=H.data.subarray(he*ee/H.data.BYTES_PER_ELEMENT,(he+1)*ee/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,H.width,H.height,1,re,xe,ge)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,re,xe,H.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,H.width,H.height,H.depth,0,re,xe,H.data);else if(g.isData3DTexture)Pe?(ze&&t.texStorage3D(i.TEXTURE_3D,de,le,H.width,H.height,H.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,re,xe,H.data)):t.texImage3D(i.TEXTURE_3D,0,le,H.width,H.height,H.depth,0,re,xe,H.data);else if(g.isFramebufferTexture){if(ze)if(Pe)t.texStorage2D(i.TEXTURE_2D,de,le,H.width,H.height);else{let ee=H.width,he=H.height;for(let ge=0;ge<de;ge++)t.texImage2D(i.TEXTURE_2D,ge,le,ee,he,0,re,xe,null),ee>>=1,he>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){const ee=i.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),H.parentNode!==ee){ee.appendChild(H),h.add(g),ee.onpaint=he=>{const ge=he.changedElements;for(const ae of h)ge.includes(ae.image)&&(ae.needsUpdate=!0)},ee.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,H);else{const ge=i.RGBA,ae=i.RGBA,we=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ge,ae,we,H)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Pe&&ze){const ee=Ke(Te[0]);t.texStorage2D(i.TEXTURE_2D,de,le,ee.width,ee.height)}for(let ee=0,he=Te.length;ee<he;ee++)ue=Te[ee],Pe?F&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,re,xe,ue):t.texImage2D(i.TEXTURE_2D,ee,le,re,xe,ue);g.generateMipmaps=!1}else if(Pe){if(ze){const ee=Ke(H);t.texStorage2D(i.TEXTURE_2D,de,le,ee.width,ee.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,xe,H)}else t.texImage2D(i.TEXTURE_2D,0,le,re,xe,H);f(g)&&M(O),Z.__version=B.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function Re(b,g,D){if(g.image.length!==6)return;const O=He(b,g),I=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+D);const B=n.get(I);if(I.version!==B.__version||O===!0){t.activeTexture(i.TEXTURE0+D);const Z=Ze.getPrimaries(Ze.workingColorSpace),q=g.colorSpace===ti?null:Ze.getPrimaries(g.colorSpace),H=g.colorSpace===ti||Z===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);const re=g.isCompressedTexture||g.image[0].isCompressedTexture,xe=g.image[0]&&g.image[0].isDataTexture,le=[];for(let ae=0;ae<6;ae++)!re&&!xe?le[ae]=m(g.image[ae],!0,a.maxCubemapSize):le[ae]=xe?g.image[ae].image:g.image[ae],le[ae]=_t(g,le[ae]);const ue=le[0],Te=r.convert(g.format,g.colorSpace),Pe=r.convert(g.type),ze=S(g.internalFormat,Te,Pe,g.normalized,g.colorSpace),F=g.isVideoTexture!==!0,de=B.__version===void 0||O===!0,ee=I.dataReady;let he=y(g,ue);De(i.TEXTURE_CUBE_MAP,g);let ge;if(re){F&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,ze,ue.width,ue.height);for(let ae=0;ae<6;ae++){ge=le[ae].mipmaps;for(let we=0;we<ge.length;we++){const Ee=ge[we];g.format!==_n?Te!==null?F?ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,we,0,0,Ee.width,Ee.height,Te,Ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,we,ze,Ee.width,Ee.height,0,Ee.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,we,0,0,Ee.width,Ee.height,Te,Pe,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,we,ze,Ee.width,Ee.height,0,Te,Pe,Ee.data)}}}else{if(ge=g.mipmaps,F&&de){ge.length>0&&he++;const ae=Ke(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,ze,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(xe){F?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,le[ae].width,le[ae].height,Te,Pe,le[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ze,le[ae].width,le[ae].height,0,Te,Pe,le[ae].data);for(let we=0;we<ge.length;we++){const ut=ge[we].image[ae].image;F?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,we+1,0,0,ut.width,ut.height,Te,Pe,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,we+1,ze,ut.width,ut.height,0,Te,Pe,ut.data)}}else{F?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Te,Pe,le[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ze,Te,Pe,le[ae]);for(let we=0;we<ge.length;we++){const Ee=ge[we];F?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,we+1,0,0,Te,Pe,Ee.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,we+1,ze,Te,Pe,Ee.image[ae])}}}f(g)&&M(i.TEXTURE_CUBE_MAP),B.__version=I.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function ce(b,g,D,O,I,B){const Z=r.convert(D.format,D.colorSpace),q=r.convert(D.type),H=S(D.internalFormat,Z,q,D.normalized,D.colorSpace),re=n.get(g),xe=n.get(D);if(xe.__renderTarget=g,!re.__hasExternalTextures){const le=Math.max(1,g.width>>B),ue=Math.max(1,g.height>>B);I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?t.texImage3D(I,B,H,le,ue,g.depth,0,Z,q,null):t.texImage2D(I,B,H,le,ue,0,Z,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),ct(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,I,xe.__webglTexture,0,et(g)):(I===i.TEXTURE_2D||I>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,I,xe.__webglTexture,B),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(b,g,D){if(i.bindRenderbuffer(i.RENDERBUFFER,b),g.depthBuffer){const O=g.depthTexture,I=O&&O.isDepthTexture?O.type:null,B=A(g.stencilBuffer,I),Z=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(g),B,g.width,g.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(g),B,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,B,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,b)}else{const O=g.textures;for(let I=0;I<O.length;I++){const B=O[I],Z=r.convert(B.format,B.colorSpace),q=r.convert(B.type),H=S(B.internalFormat,Z,q,B.normalized,B.colorSpace);ct(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(g),H,g.width,g.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(g),H,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,H,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(b,g,D){const O=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const I=n.get(g.depthTexture);if(I.__renderTarget=g,(!I.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),O){if(I.__webglInit===void 0&&(I.__webglInit=!0,g.depthTexture.addEventListener("dispose",R)),I.__webglTexture===void 0){I.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture),De(i.TEXTURE_CUBE_MAP,g.depthTexture);const re=r.convert(g.depthTexture.format),xe=r.convert(g.depthTexture.type);let le;g.depthTexture.format===Hn?le=i.DEPTH_COMPONENT24:g.depthTexture.format===pi&&(le=i.DEPTH24_STENCIL8);for(let ue=0;ue<6;ue++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,le,g.width,g.height,0,re,xe,null)}}else te(g.depthTexture,0);const B=I.__webglTexture,Z=et(g),q=O?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,H=g.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===Hn)ct(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,q,B,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,H,q,B,0);else if(g.depthTexture.format===pi)ct(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,q,B,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,H,q,B,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ue(b){const g=n.get(b),D=b.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==b.depthTexture){const O=b.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),O){const I=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,O.removeEventListener("dispose",I)};O.addEventListener("dispose",I),g.__depthDisposeCallback=I}g.__boundDepthTexture=O}if(b.depthTexture&&!g.__autoAllocateDepthBuffer)if(D)for(let O=0;O<6;O++)je(g.__webglFramebuffer[O],b,O);else{const O=b.texture.mipmaps;O&&O.length>0?je(g.__webglFramebuffer[0],b,0):je(g.__webglFramebuffer,b,0)}else if(D){g.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[O]),g.__webglDepthbuffer[O]===void 0)g.__webglDepthbuffer[O]=i.createRenderbuffer(),Ce(g.__webglDepthbuffer[O],b,!1);else{const I=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=g.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,I,i.RENDERBUFFER,B)}}else{const O=b.texture.mipmaps;if(O&&O.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Ce(g.__webglDepthbuffer,b,!1);else{const I=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,I,i.RENDERBUFFER,B)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(b,g,D){const O=n.get(b);g!==void 0&&ce(O.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Ue(b)}function Ye(b){const g=b.texture,D=n.get(b),O=n.get(g);b.addEventListener("dispose",_);const I=b.textures,B=b.isWebGLCubeRenderTarget===!0,Z=I.length>1;if(Z||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=g.version,s.memory.textures++),B){D.__webglFramebuffer=[];for(let q=0;q<6;q++)if(g.mipmaps&&g.mipmaps.length>0){D.__webglFramebuffer[q]=[];for(let H=0;H<g.mipmaps.length;H++)D.__webglFramebuffer[q][H]=i.createFramebuffer()}else D.__webglFramebuffer[q]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){D.__webglFramebuffer=[];for(let q=0;q<g.mipmaps.length;q++)D.__webglFramebuffer[q]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(Z)for(let q=0,H=I.length;q<H;q++){const re=n.get(I[q]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),s.memory.textures++)}if(b.samples>0&&ct(b)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let q=0;q<I.length;q++){const H=I[q];D.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[q]);const re=r.convert(H.format,H.colorSpace),xe=r.convert(H.type),le=S(H.internalFormat,re,xe,H.normalized,H.colorSpace,b.isXRRenderTarget===!0),ue=et(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,le,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,D.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(D.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),De(i.TEXTURE_CUBE_MAP,g);for(let q=0;q<6;q++)if(g.mipmaps&&g.mipmaps.length>0)for(let H=0;H<g.mipmaps.length;H++)ce(D.__webglFramebuffer[q][H],b,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,H);else ce(D.__webglFramebuffer[q],b,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);f(g)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Z){for(let q=0,H=I.length;q<H;q++){const re=I[q],xe=n.get(re);let le=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(le=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,xe.__webglTexture),De(le,re),ce(D.__webglFramebuffer,b,re,i.COLOR_ATTACHMENT0+q,le,0),f(re)&&M(le)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(q=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,O.__webglTexture),De(q,g),g.mipmaps&&g.mipmaps.length>0)for(let H=0;H<g.mipmaps.length;H++)ce(D.__webglFramebuffer[H],b,g,i.COLOR_ATTACHMENT0,q,H);else ce(D.__webglFramebuffer,b,g,i.COLOR_ATTACHMENT0,q,0);f(g)&&M(q),t.unbindTexture()}b.depthBuffer&&Ue(b)}function Oe(b){const g=b.textures;for(let D=0,O=g.length;D<O;D++){const I=g[D];if(f(I)){const B=w(b),Z=n.get(I).__webglTexture;t.bindTexture(B,Z),M(B),t.unbindTexture()}}}const We=[],gt=[];function mt(b){if(b.samples>0){if(ct(b)===!1){const g=b.textures,D=b.width,O=b.height;let I=i.COLOR_BUFFER_BIT;const B=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=n.get(b),q=g.length>1;if(q)for(let re=0;re<g.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer);const H=b.texture.mipmaps;H&&H.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let re=0;re<g.length;re++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(I|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(I|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Z.__webglColorRenderbuffer[re]);const xe=n.get(g[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,D,O,0,0,D,O,I,i.NEAREST),u===!0&&(We.length=0,gt.length=0,We.push(i.COLOR_ATTACHMENT0+re),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&(We.push(B),gt.push(B),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,gt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let re=0;re<g.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,Z.__webglColorRenderbuffer[re]);const xe=n.get(g[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&u){const g=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function et(b){return Math.min(a.maxSamples,b.samples)}function ct(b){const g=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function N(b){const g=s.render.frame;d.get(b)!==g&&(d.set(b,g),b.update())}function _t(b,g){const D=b.colorSpace,O=b.format,I=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||D!==vr&&D!==ti&&(Ze.getTransfer(D)===at?(O!==_n||I!==Yt)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",D)),g}function Ke(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=Q,this.resetTextureUnits=G,this.getTextureUnits=L,this.setTextureUnits=V,this.setTexture2D=te,this.setTexture2DArray=Y,this.setTexture3D=j,this.setTextureCube=ie,this.rebindTextures=ke,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ct,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function t0(i,e){function t(n,a=ti){let r;const s=Ze.getTransfer(a);if(n===Yt)return i.UNSIGNED_BYTE;if(n===po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===Ic)return i.SHORT;if(n===Aa)return i.UNSIGNED_SHORT;if(n===fo)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===Fc)return i.ALPHA;if(n===kc)return i.RGB;if(n===_n)return i.RGBA;if(n===Hn)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===go)return i.RED;if(n===_o)return i.RED_INTEGER;if(n===xi)return i.RG;if(n===vo)return i.RG_INTEGER;if(n===xo)return i.RGBA_INTEGER;if(n===lr||n===cr||n===ur||n===dr)if(s===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bs||n===Es||n===As||n===Ts)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bs)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Es)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===As)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ts)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ws||n===Rs||n===Cs||n===Ps||n===Ls||n===mr||n===Ds)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ws||n===Rs)return s===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cs)return s===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ps)return r.COMPRESSED_R11_EAC;if(n===Ls)return r.COMPRESSED_SIGNED_R11_EAC;if(n===mr)return r.COMPRESSED_RG11_EAC;if(n===Ds)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Is||n===Us||n===Ns||n===Fs||n===ks||n===Os||n===zs||n===Bs||n===Gs||n===Vs||n===Hs||n===Ws||n===Xs||n===qs)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Is)return s===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Us)return s===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ns)return s===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fs)return s===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ks)return s===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Os)return s===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zs)return s===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bs)return s===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gs)return s===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vs)return s===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hs)return s===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ws)return s===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xs)return s===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qs)return s===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ys||n===Ks||n===Zs)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ys)return s===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ks)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zs)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$s||n===Js||n===gr||n===Qs)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$s)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Js)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qs)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ta?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const n0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class a0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Kc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new jt({vertexShader:n0,fragmentShader:i0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class r0 extends Si{constructor(e,t){super();const n=this;let a=null,r=1,s=null,o="local-floor",u=1,l=null,d=null,h=null,c=null,p=null,v=null;const x=typeof XRWebGLBinding<"u",m=new a0,f={},M=t.getContextAttributes();let w=null,S=null;const A=[],y=[],R=new Le;let _=null,T=null;const P=new Ct;P.viewport=new pt;const k=new Ct;k.viewport=new pt;const C=[P,k],G=new hh;let L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ne=A[J];return ne===void 0&&(ne=new Br,A[J]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(J){let ne=A[J];return ne===void 0&&(ne=new Br,A[J]=ne),ne.getGripSpace()},this.getHand=function(J){let ne=A[J];return ne===void 0&&(ne=new Br,A[J]=ne),ne.getHandSpace()};function Q(J){const ne=y.indexOf(J.inputSource);if(ne===-1)return;const ve=A[ne];ve!==void 0&&(ve.update(J.inputSource,J.frame,l||s),ve.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){a.removeEventListener("select",Q),a.removeEventListener("selectstart",Q),a.removeEventListener("selectend",Q),a.removeEventListener("squeeze",Q),a.removeEventListener("squeezestart",Q),a.removeEventListener("squeezeend",Q),a.removeEventListener("end",$),a.removeEventListener("inputsourceschange",te);for(let J=0;J<A.length;J++){const ne=y[J];ne!==null&&(y[J]=null,A[J].disconnect(ne))}L=null,V=null,m.reset();for(const J in f)delete f[J];if(e.setRenderTarget(w),p=null,c=null,h=null,a=null,S=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(R.width,R.height,!1),T!==null){const J=T.camera;J.fov=T.fov,J.zoom=T.zoom,J.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return c!==null?c:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(a,t)),h},this.getFrame=function(){return v},this.getSession=function(){return a},this.setSession=async function(J){if(a=J,a!==null){if(w=e.getRenderTarget(),a.addEventListener("select",Q),a.addEventListener("selectstart",Q),a.addEventListener("selectend",Q),a.addEventListener("squeeze",Q),a.addEventListener("squeezestart",Q),a.addEventListener("squeezeend",Q),a.addEventListener("end",$),a.addEventListener("inputsourceschange",te),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Re=null,ce=null;M.depth&&(ce=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=M.stencil?pi:Hn,Re=M.stencil?Ta:Cn);const Ce={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};h=this.getBinding(),c=h.createProjectionLayer(Ce),a.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),S=new vn(c.textureWidth,c.textureHeight,{format:_n,type:Yt,depthTexture:new Pa(c.textureWidth,c.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{const ve={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(a,t,ve),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new vn(p.framebufferWidth,p.framebufferHeight,{format:_n,type:Yt,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(u),l=null,s=await a.requestReferenceSpace(o),He.setContext(a),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(J){for(let ne=0;ne<J.removed.length;ne++){const ve=J.removed[ne],Re=y.indexOf(ve);Re>=0&&(y[Re]=null,A[Re].disconnect(ve))}for(let ne=0;ne<J.added.length;ne++){const ve=J.added[ne];let Re=y.indexOf(ve);if(Re===-1){for(let Ce=0;Ce<A.length;Ce++)if(Ce>=y.length){y.push(ve),Re=Ce;break}else if(y[Ce]===null){y[Ce]=ve,Re=Ce;break}if(Re===-1)break}const ce=A[Re];ce&&ce.connect(ve)}}const Y=new z,j=new z;function ie(J,ne,ve){Y.setFromMatrixPosition(ne.matrixWorld),j.setFromMatrixPosition(ve.matrixWorld);const Re=Y.distanceTo(j),ce=ne.projectionMatrix.elements,Ce=ve.projectionMatrix.elements,je=ce[14]/(ce[10]-1),Ue=ce[14]/(ce[10]+1),ke=(ce[9]+1)/ce[5],Ye=(ce[9]-1)/ce[5],Oe=(ce[8]-1)/ce[0],We=(Ce[8]+1)/Ce[0],gt=je*Oe,mt=je*We,et=Re/(-Oe+We),ct=et*-Oe;if(ne.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ct),J.translateZ(et),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ce[10]===-1)J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const N=je+et,_t=Ue+et,Ke=gt-ct,b=mt+(Re-ct),g=ke*Ue/_t*N,D=Ye*Ue/_t*N;J.projectionMatrix.makePerspective(Ke,b,g,D,N,_t),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function oe(J,ne){ne===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ne.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(a===null)return;let ne=J.near,ve=J.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),G.near=k.near=P.near=ne,G.far=k.far=P.far=ve,(L!==G.near||V!==G.far)&&(a.updateRenderState({depthNear:G.near,depthFar:G.far}),L=G.near,V=G.far),G.layers.mask=J.layers.mask|6,P.layers.mask=G.layers.mask&-5,k.layers.mask=G.layers.mask&-3;const Re=J.parent,ce=G.cameras;oe(G,Re);for(let Ce=0;Ce<ce.length;Ce++)oe(ce[Ce],Re);ce.length===2?ie(G,P,k):G.projectionMatrix.copy(P.projectionMatrix),T===null&&J.isPerspectiveCamera&&(T={camera:J,fov:J.fov,zoom:J.zoom}),_e(J,G,Re)};function _e(J,ne,ve){ve===null?J.matrix.copy(ne.matrixWorld):(J.matrix.copy(ve.matrixWorld),J.matrix.invert(),J.matrix.multiply(ne.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ca*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(c===null&&p===null))return u},this.setFoveation=function(J){u=J,c!==null&&(c.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(J){return f[J]};let Ve=null;function De(J,ne){if(d=ne.getViewerPose(l||s),v=ne,d!==null){const ve=d.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Re=!1;ve.length!==G.cameras.length&&(G.cameras.length=0,Re=!0);for(let Ue=0;Ue<ve.length;Ue++){const ke=ve[Ue];let Ye=null;if(p!==null)Ye=p.getViewport(ke);else{const We=h.getViewSubImage(c,ke);Ye=We.viewport,Ue===0&&(e.setRenderTargetTextures(S,We.colorTexture,We.depthStencilTexture),e.setRenderTarget(S))}let Oe=C[Ue];Oe===void 0&&(Oe=new Ct,Oe.layers.enable(Ue),Oe.viewport=new pt,C[Ue]=Oe),Oe.matrix.fromArray(ke.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(ke.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Ue===0&&(G.matrix.copy(Oe.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Re===!0&&G.cameras.push(Oe)}const ce=a.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const Ue=h.getDepthInformation(ve[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,a.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Ue=0;Ue<ve.length;Ue++){const ke=ve[Ue].camera;if(ke){let Ye=f[ke];Ye||(Ye=new Kc,f[ke]=Ye);const Oe=h.getCameraImage(ke);Ye.sourceTexture=Oe}}}}for(let ve=0;ve<A.length;ve++){const Re=y[ve],ce=A[ve];Re!==null&&ce!==void 0&&ce.update(Re,ne,l||s)}Ve&&Ve(J,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),v=null}const He=new tu;He.setAnimationLoop(De),this.setAnimationLoop=function(J){Ve=J},this.dispose=function(){}}}const s0=new ht,lu=new Ne;lu.set(-1,0,0,0,1,0,0,0,1);function o0(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Zc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,M,w,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),d(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),c(m,f),f.isMeshPhysicalMaterial&&p(m,f,S)):f.isMeshMatcapMaterial?(r(m,f),v(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?u(m,f,M,w):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Vt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Vt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=e.get(f),w=M.envMap,S=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(s0.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(lu),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function u(m,f,M,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=w*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function c(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Vt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function l0(i,e,t,n){let a={},r={},s=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(S,A){const y=A.program;n.uniformBlockBinding(S,y)}function l(S,A){let y=a[S.id];y===void 0&&(m(S),y=d(S),a[S.id]=y,S.addEventListener("dispose",M));const R=A.program;n.updateUBOMapping(S,R);const _=e.render.frame;r[S.id]!==_&&(c(S),r[S.id]=_)}function d(S){const A=h();S.__bindingPointIndex=A;const y=i.createBuffer(),R=S.__size,_=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,y),y}function h(){for(let S=0;S<o;S++)if(s.indexOf(S)===-1)return s.push(S),S;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(S){const A=a[S.id],y=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let _=0,T=y.length;_<T;_++){const P=y[_];if(Array.isArray(P))for(let k=0,C=P.length;k<C;k++)p(P[k],_,k,R);else p(P,_,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,A,y,R){if(x(S,A,y,R)===!0){const _=S.__offset,T=S.value;if(Array.isArray(T)){let P=0;for(let k=0;k<T.length;k++){const C=T[k],G=f(C);v(C,S.__data,P),typeof C!="number"&&typeof C!="boolean"&&!C.isMatrix3&&!ArrayBuffer.isView(C)&&(P+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(T,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,S.__data)}}function v(S,A,y){typeof S=="number"||typeof S=="boolean"?A[0]=S:S.isMatrix3?(A[0]=S.elements[0],A[1]=S.elements[1],A[2]=S.elements[2],A[3]=0,A[4]=S.elements[3],A[5]=S.elements[4],A[6]=S.elements[5],A[7]=0,A[8]=S.elements[6],A[9]=S.elements[7],A[10]=S.elements[8],A[11]=0):ArrayBuffer.isView(S)?A.set(new S.constructor(S.buffer,S.byteOffset,A.length)):S.toArray(A,y)}function x(S,A,y,R){const _=S.value,T=A+"_"+y;if(R[T]===void 0)return typeof _=="number"||typeof _=="boolean"?R[T]=_:ArrayBuffer.isView(_)?R[T]=_.slice():R[T]=_.clone(),!0;{const P=R[T];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return R[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(P.equals(_)===!1)return P.copy(_),!0}}return!1}function m(S){const A=S.uniforms;let y=0;const R=16;for(let T=0,P=A.length;T<P;T++){const k=Array.isArray(A[T])?A[T]:[A[T]];for(let C=0,G=k.length;C<G;C++){const L=k[C],V=Array.isArray(L.value)?L.value:[L.value];for(let Q=0,$=V.length;Q<$;Q++){const te=V[Q],Y=f(te),j=y%R,ie=j%Y.boundary,oe=j+ie;y+=ie,oe!==0&&R-oe<Y.storage&&(y+=R-oe),L.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=Y.storage}}}const _=y%R;return _>0&&(y+=R-_),S.__size=y,S.__cache={},this}function f(S){const A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=48,A.storage=48):S.isMatrix4?(A.boundary=64,A.storage=64):S.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(A.boundary=16,A.storage=S.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",S),A}function M(S){const A=S.target;A.removeEventListener("dispose",M);const y=s.indexOf(A.__bindingPointIndex);s.splice(y,1),i.deleteBuffer(a[A.id]),delete a[A.id],delete r[A.id]}function w(){for(const S in a)i.deleteBuffer(a[S]);s=[],a={},r={}}return{bind:u,update:l,dispose:w}}const c0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yn=null;function u0(){return yn===null&&(yn=new qc(c0,16,16,xi,Pn),yn.name="DFG_LUT",yn.minFilter=kt,yn.magFilter=kt,yn.wrapS=zn,yn.wrapT=zn,yn.generateMipmaps=!1,yn.needsUpdate=!0),yn}class d0{constructor(e={}){const{canvas:t=ud(),context:n=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:c=!1,outputBufferType:p=Yt}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=s;const x=p,m=new Set([xo,vo,_o]),f=new Set([Yt,Cn,Aa,Ta,po,mo]),M=new Uint32Array(4),w=new Int32Array(4),S=new z;let A=null,y=null;const R=[],_=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let k=!1,C=null,G=null,L=null,V=null;this._outputColorSpace=Wt;let Q=0,$=0,te=null,Y=-1,j=null;const ie=new pt,oe=new pt;let _e=null;const Ve=new Fe(0);let De=0,He=t.width,J=t.height,ne=1,ve=null,Re=null;const ce=new pt(0,0,He,J),Ce=new pt(0,0,He,J);let je=!1;const Ue=new To;let ke=!1,Ye=!1;const Oe=new ht,We=new z,gt=new pt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function ct(){return te===null?ne:1}let N=n;function _t(E,U){return t.getContext(E,U)}let Ke,b,g,D,O,I,B,Z,q,H,re,xe,le,ue,Te,Pe,ze,F,de,ee,he,ge,ae;try{const E={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${co}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",en,!1),N===null){const U="webgl2";if(N=_t(U,E),N===null)throw _t(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(E){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",en,!1),Je("WebGLRenderer: "+E.message),E}function we(){Ke=new um(N),Ke.init(),he=new t0(N,Ke),b=new em(N,Ke,e,he),g=new jg(N,Ke),b.reversedDepthBuffer&&c&&g.buffers.depth.setReversed(!0),G=N.createFramebuffer(),L=N.createFramebuffer(),V=N.createFramebuffer(),D=new fm(N),O=new zg,I=new e0(N,Ke,g,O,b,he,D),B=new cm(P),Z=new ph(N),ge=new Qp(N,Z),q=new dm(N,Z,D,ge),H=new mm(N,q,Z,ge,D),F=new pm(N,b,I),Te=new tm(O),re=new Og(P,B,Ke,b,ge,Te),xe=new o0(P,O),le=new Gg,ue=new Yg(Ke),ze=new Jp(P,B,g,H,v,u),Pe=new Qg(P,H,b),ae=new l0(N,D,b,g),de=new jp(N,Ke,D),ee=new hm(N,Ke,D),D.programs=re.programs,P.capabilities=b,P.extensions=Ke,P.properties=O,P.renderLists=le,P.shadowMap=Pe,P.state=g,P.info=D}x!==Yt&&(T=new _m(x,t.width,t.height,o,a,r));const Ee=new r0(P,N);this.xr=Ee,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const E=Ke.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ke.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(E){E!==void 0&&(ne=E,this.setSize(He,J,!1))},this.getSize=function(E){return E.set(He,J)},this.setSize=function(E,U,K=!0){if(Ee.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}He=E,J=U,t.width=Math.floor(E*ne),t.height=Math.floor(U*ne),K===!0&&(t.style.width=E+"px",t.style.height=U+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(He*ne,J*ne).floor()},this.setDrawingBufferSize=function(E,U,K){He=E,J=U,ne=K,t.width=Math.floor(E*K),t.height=Math.floor(U*K),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(x===Yt){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ie)},this.getViewport=function(E){return E.copy(ce)},this.setViewport=function(E,U,K,W){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,U,K,W),g.viewport(ie.copy(ce).multiplyScalar(ne).round())},this.getScissor=function(E){return E.copy(Ce)},this.setScissor=function(E,U,K,W){E.isVector4?Ce.set(E.x,E.y,E.z,E.w):Ce.set(E,U,K,W),g.scissor(oe.copy(Ce).multiplyScalar(ne).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(E){g.setScissorTest(je=E)},this.setOpaqueSort=function(E){ve=E},this.setTransparentSort=function(E){Re=E},this.getClearColor=function(E){return E.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,K=!0){let W=0;if(E){let X=!1;if(te!==null){const me=te.texture.format;X=m.has(me)}if(X){const me=te.texture.type,Se=f.has(me),pe=ze.getClearColor(),ye=ze.getClearAlpha(),Ae=pe.r,Be=pe.g,qe=pe.b;Se?(M[0]=Ae,M[1]=Be,M[2]=qe,M[3]=ye,N.clearBufferuiv(N.COLOR,0,M)):(w[0]=Ae,w[1]=Be,w[2]=qe,w[3]=ye,N.clearBufferiv(N.COLOR,0,w))}else W|=N.COLOR_BUFFER_BIT}U&&(W|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),C=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",en,!1),ze.dispose(),le.dispose(),ue.dispose(),O.dispose(),B.dispose(),H.dispose(),ge.dispose(),ae.dispose(),re.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Xo),Ee.removeEventListener("sessionend",qo),ii.stop()};function ut(E){E.preventDefault(),ll("WebGLRenderer: Context Lost."),k=!0}function tt(){ll("WebGLRenderer: Context Restored."),k=!1;const E=D.autoReset,U=Pe.enabled,K=Pe.autoUpdate,W=Pe.needsUpdate,X=Pe.type;we(),D.autoReset=E,Pe.enabled=U,Pe.autoUpdate=K,Pe.needsUpdate=W,Pe.type=X}function en(E){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function xn(E){const U=E.target;U.removeEventListener("dispose",xn),vu(U)}function vu(E){xu(E),O.remove(E)}function xu(E){const U=O.get(E).programs;U!==void 0&&(U.forEach(function(K){re.releaseProgram(K)}),E.isShaderMaterial&&re.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,K,W,X,me){U===null&&(U=mt);const Se=X.isMesh&&X.matrixWorld.determinantAffine()<0,pe=yu(E,U,K,W,X);g.setMaterial(W,Se);let ye=K.index,Ae=1;if(W.wireframe===!0){if(ye=q.getWireframeAttribute(K),ye===void 0)return;Ae=2}const Be=K.drawRange,qe=K.attributes.position;let be=Be.start*Ae,nt=(Be.start+Be.count)*Ae;me!==null&&(be=Math.max(be,me.start*Ae),nt=Math.min(nt,(me.start+me.count)*Ae)),ye!==null?(be=Math.max(be,0),nt=Math.min(nt,ye.count)):qe!=null&&(be=Math.max(be,0),nt=Math.min(nt,qe.count));const St=nt-be;if(St<0||St===1/0)return;ge.setup(X,W,pe,K,ye);let ft,ot=de;if(ye!==null&&(ft=Z.get(ye),ot=ee,ot.setIndex(ft)),X.isMesh)W.wireframe===!0?(g.setLineWidth(W.wireframeLinewidth*ct()),ot.setMode(N.LINES)):ot.setMode(N.TRIANGLES);else if(X.isLine){let Dt=W.linewidth;Dt===void 0&&(Dt=1),g.setLineWidth(Dt*ct()),X.isLineSegments?ot.setMode(N.LINES):X.isLineLoop?ot.setMode(N.LINE_LOOP):ot.setMode(N.LINE_STRIP)}else X.isPoints?ot.setMode(N.POINTS):X.isSprite&&ot.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))ot.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Dt=X._multiDrawStarts,Me=X._multiDrawCounts,zt=X._multiDrawCount,$e=ye?Z.get(ye).bytesPerElement:1,Kt=O.get(W).currentProgram.getUniforms();for(let Mn=0;Mn<zt;Mn++)Kt.setValue(N,"_gl_DrawID",Mn),ot.render(Dt[Mn]/$e,Me[Mn])}else if(X.isInstancedMesh)ot.renderInstances(be,St,X.count);else if(K.isInstancedBufferGeometry){const Dt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Me=Math.min(K.instanceCount,Dt);ot.renderInstances(be,St,Me)}else ot.render(be,St)};function Wo(E,U,K,W){C!==null&&E.isNodeMaterial&&C.setObject(W,E),ke===!0&&Te.setState(E,K,!1),E.transparent===!0&&E.side===Jt&&E.forceSinglePass===!1?(E.side=Vt,E.needsUpdate=!0,Na(E,U,W),E.side=_i,E.needsUpdate=!0,Na(E,U,W),E.side=Jt):Na(E,U,W)}this.compile=function(E,U,K=null){K===null&&(K=E),C!==null&&C.renderStart(E,U,K),y=ue.get(K),y.init(U),_.push(y),K.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),E!==K&&E.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),y.setupLights(),C!==null&&C.updateLights(y.state.lightsArray),Ye=this.localClippingEnabled,ke=Te.init(this.clippingPlanes,Ye),ke===!0&&Te.setGlobalState(this.clippingPlanes,U),C!==null&&Pe.render(y.state.shadowsArray,K,U);const W=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const me=X.material;if(me)if(Array.isArray(me))for(let Se=0;Se<me.length;Se++){const pe=me[Se];Wo(pe,K,U,X),W.add(pe)}else Wo(me,K,U,X),W.add(me)}),y=_.pop(),C!==null&&C.renderEnd(),W},this.compileAsync=function(E,U,K=null){const W=this.compile(E,U,K);return new Promise(X=>{function me(){if(W.forEach(function(Se){const ye=O.get(Se).currentProgram;(ye===void 0||ye.isReady())&&W.delete(Se)}),W.size===0){X(E);return}setTimeout(me,10)}Ke.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Cr=null;function Mu(E){Cr&&Cr(E)}function Xo(){ii.stop()}function qo(){ii.start()}const ii=new tu;ii.setAnimationLoop(Mu),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(E){Cr=E,Ee.setAnimationLoop(E),E===null?ii.stop():ii.start()},Ee.addEventListener("sessionstart",Xo),Ee.addEventListener("sessionend",qo),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;C!==null&&C.renderStart(E,U);const K=Ee.enabled===!0&&Ee.isPresenting===!0,W=T!==null&&(te===null||K)&&T.begin(P,te);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(U),U=Ee.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,U,te),y=ue.get(E,_.length),y.init(U),y.state.textureUnits=I.getTextureUnits(),_.push(y),Oe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ue.setFromProjectionMatrix(Oe,An,U.reversedDepth),Ye=this.localClippingEnabled,ke=Te.init(this.clippingPlanes,Ye),A=le.get(E,R.length),A.init(),R.push(A),Ee.enabled===!0&&Ee.isPresenting===!0){const Se=P.xr.getDepthSensingMesh();Se!==null&&Pr(Se,U,-1/0,P.sortObjects)}Pr(E,U,0,P.sortObjects),A.finish(),C!==null&&C.updateLights(y.state.lightsArray),P.sortObjects===!0&&A.sort(ve,Re),et=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,et&&ze.addToRenderList(A,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ke===!0&&Te.beginShadows();const X=y.state.shadowsArray;if(Pe.render(X,E,U),ke===!0&&Te.endShadows(),(W&&T.hasRenderPass())===!1){const Se=A.opaque,pe=A.transmissive;if(y.setupLights(),U.isArrayCamera){const ye=U.cameras;if(pe.length>0)for(let Ae=0,Be=ye.length;Ae<Be;Ae++){const qe=ye[Ae];Ko(Se,pe,E,qe)}et&&ze.render(E);for(let Ae=0,Be=ye.length;Ae<Be;Ae++){const qe=ye[Ae];Yo(A,E,qe,qe.viewport)}}else pe.length>0&&Ko(Se,pe,E,U),et&&ze.render(E),Yo(A,E,U)}te!==null&&$===0&&(I.updateMultisampleRenderTarget(te),I.updateRenderTargetMipmap(te)),W&&T.end(P),E.isScene===!0&&E.onAfterRender(P,E,U),ge.resetDefaultState(),Y=-1,j=null,_.pop(),_.length>0?(y=_[_.length-1],I.setTextureUnits(y.state.textureUnits),ke===!0&&Te.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,R.pop(),R.length>0?A=R[R.length-1]:A=null,C!==null&&C.renderEnd()};function Pr(E,U,K,W){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLightProbeGrid)y.pushLightProbeGrid(E);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(Ue)){W&&gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Oe);const Se=H.update(E),pe=E.material;pe.visible&&A.push(E,Se,pe,K,gt.z,null,U)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(Ue))){const Se=H.update(E),pe=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),gt.copy(E.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),gt.copy(Se.boundingSphere.center)),gt.applyMatrix4(E.matrixWorld).applyMatrix4(Oe)),Array.isArray(pe)){const ye=Se.groups;for(let Ae=0,Be=ye.length;Ae<Be;Ae++){const qe=ye[Ae],be=pe[qe.materialIndex];be&&be.visible&&A.push(E,Se,be,K,gt.z,qe,U)}}else pe.visible&&A.push(E,Se,pe,K,gt.z,null,U)}}const me=E.children;for(let Se=0,pe=me.length;Se<pe;Se++)Pr(me[Se],U,K,W)}function Yo(E,U,K,W){const{opaque:X,transmissive:me,transparent:Se}=E;y.setupLightsView(K),ke===!0&&Te.setGlobalState(P.clippingPlanes,K),W&&g.viewport(ie.copy(W)),X.length>0&&Ua(X,U,K),me.length>0&&Ua(me,U,K),Se.length>0&&Ua(Se,U,K),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function Ko(E,U,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[W.id]===void 0){const be=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[W.id]=new vn(1,1,{generateMipmaps:!0,type:be?Pn:Yt,minFilter:fi,samples:Math.max(4,b.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}const me=y.state.transmissionRenderTarget[W.id],Se=W.viewport||ie;me.setSize(Se.z*P.transmissionResolutionScale,Se.w*P.transmissionResolutionScale);const pe=P.getRenderTarget(),ye=P.getActiveCubeFace(),Ae=P.getActiveMipmapLevel();P.setRenderTarget(me),P.getClearColor(Ve),De=P.getClearAlpha(),De<1&&P.setClearColor(16777215,.5),P.clear(),et&&ze.render(K);const Be=P.toneMapping;P.toneMapping=Tn;const qe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),y.setupLightsView(W),ke===!0&&Te.setGlobalState(P.clippingPlanes,W),Ua(E,K,W),I.updateMultisampleRenderTarget(me),I.updateRenderTargetMipmap(me),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let nt=0,St=U.length;nt<St;nt++){const ft=U[nt],{object:ot,geometry:Dt,material:Me,group:zt}=ft;if(Me.side===Jt&&ot.layers.test(W.layers)){const $e=Me.side;Me.side=Vt,Me.needsUpdate=!0,Zo(ot,K,W,Dt,Me,zt),Me.side=$e,Me.needsUpdate=!0,be=!0}}be===!0&&(I.updateMultisampleRenderTarget(me),I.updateRenderTargetMipmap(me))}P.setRenderTarget(pe,ye,Ae),P.setClearColor(Ve,De),qe!==void 0&&(W.viewport=qe),P.toneMapping=Be}function Ua(E,U,K){const W=U.isScene===!0?U.overrideMaterial:null;for(let X=0,me=E.length;X<me;X++){const Se=E[X],{object:pe,geometry:ye,group:Ae}=Se;let Be=Se.material;Be.allowOverride===!0&&W!==null&&(Be=W),pe.layers.test(K.layers)&&Zo(pe,U,K,ye,Be,Ae)}}function Zo(E,U,K,W,X,me){C!==null&&X.isNodeMaterial&&C.setObject(E,X),E.onBeforeRender(P,U,K,W,X,me),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(P,U,K,W,E,me),X.transparent===!0&&X.side===Jt&&X.forceSinglePass===!1?(X.side=Vt,X.needsUpdate=!0,P.renderBufferDirect(K,U,W,X,E,me),X.side=_i,X.needsUpdate=!0,P.renderBufferDirect(K,U,W,X,E,me),X.side=Jt):P.renderBufferDirect(K,U,W,X,E,me),E.onAfterRender(P,U,K,W,X,me)}function Na(E,U,K){U.isScene!==!0&&(U=mt);const W=O.get(E),X=y.state.lights,me=y.state.shadowsArray,Se=X.state.version,pe=re.getParameters(E,X.state,me,U,K,y.state.lightProbeGridArray),ye=re.getProgramCacheKey(pe);let Ae=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;const Be=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=B.get(E.envMap||W.environment,Be),W.envMapRotation=W.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Ae===void 0&&(E.addEventListener("dispose",xn),Ae=new Map,W.programs=Ae);let qe=Ae.get(ye);if(qe!==void 0){if(W.currentProgram===qe&&W.lightsStateVersion===Se)return Jo(E,pe),qe}else pe.uniforms=re.getUniforms(E),C!==null&&E.isNodeMaterial&&C.build(E,K,pe),E.onBeforeCompile(pe,P),qe=re.acquireProgram(pe,ye),Ae.set(ye,qe),W.uniforms=pe.uniforms;const be=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(be.clippingPlanes=Te.uniform),Jo(E,pe),W.needsLights=Eu(E),W.lightsStateVersion=Se,W.needsLights&&(be.ambientLightColor.value=X.state.ambient,be.lightProbe.value=X.state.probe,be.sunLights.value=X.state.sun,be.sunLightShadows.value=X.state.sunShadow,be.directionalLights.value=X.state.directional,be.directionalLightShadows.value=X.state.directionalShadow,be.spotLights.value=X.state.spot,be.spotLightShadows.value=X.state.spotShadow,be.rectAreaLights.value=X.state.rectArea,be.ltc_1.value=X.state.rectAreaLTC1,be.ltc_2.value=X.state.rectAreaLTC2,be.pointLights.value=X.state.point,be.pointLightShadows.value=X.state.pointShadow,be.hemisphereLights.value=X.state.hemi,be.sunShadowMatrix.value=X.state.sunShadowMatrix,be.sunShadowCascade.value=X.state.sunShadowCascade,be.directionalShadowMatrix.value=X.state.directionalShadowMatrix,be.spotLightMatrix.value=X.state.spotLightMatrix,be.spotLightMap.value=X.state.spotLightMap,be.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=y.state.lightProbeGridArray.length>0,W.currentProgram=qe,W.uniformsList=null,qe}function $o(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=hr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Jo(E,U){const K=O.get(E);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function Su(E,U){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;S.setFromMatrixPosition(U.matrixWorld);for(let K=0,W=E.length;K<W;K++){const X=E[K];if(X.texture!==null&&X.boundingBox.containsPoint(S))return X}return null}function yu(E,U,K,W,X){U.isScene!==!0&&(U=mt),I.resetTextureUnits();const me=U.fog,Se=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,pe=te===null?P.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ze.workingColorSpace,ye=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ae=B.get(W.envMap||Se,ye),Be=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,qe=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),be=!!K.morphAttributes.position,nt=!!K.morphAttributes.normal,St=!!K.morphAttributes.color;let ft=Tn;W.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ft=P.toneMapping);const ot=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Dt=ot!==void 0?ot.length:0,Me=O.get(W),zt=y.state.lights;if(ke===!0&&(Ye===!0||E!==j)){const dt=E===j&&W.id===Y;Te.setState(W,E,dt)}let $e=!1;W.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==zt.state.version||Me.outputColorSpace!==pe||X.isBatchedMesh&&Me.batching===!1||!X.isBatchedMesh&&Me.batching===!0||X.isBatchedMesh&&Me.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Me.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Me.instancing===!1||!X.isInstancedMesh&&Me.instancing===!0||X.isSkinnedMesh&&Me.skinning===!1||!X.isSkinnedMesh&&Me.skinning===!0||X.isInstancedMesh&&Me.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Me.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Me.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Me.instancingMorph===!1&&X.morphTexture!==null||Me.envMap!==Ae||W.fog===!0&&Me.fog!==me||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==Te.numPlanes||Me.numIntersection!==Te.numIntersection)||Me.vertexAlphas!==Be||Me.vertexTangents!==qe||Me.morphTargets!==be||Me.morphNormals!==nt||Me.morphColors!==St||Me.toneMapping!==ft||Me.morphTargetsCount!==Dt||!!Me.lightProbeGrid!=y.state.lightProbeGridArray.length>0)&&($e=!0):($e=!0,Me.__version=W.version);let Kt=Me.currentProgram;$e===!0&&(Kt=Na(W,U,X),C&&W.isNodeMaterial&&C.onUpdateProgram(W,Kt,Me));let Mn=!1,qn=!1,Ei=!1;const rt=Kt.getUniforms(),Mt=Me.uniforms;if(g.useProgram(Kt.program)&&(Mn=!0,qn=!0,Ei=!0),W.id!==Y&&(Y=W.id,qn=!0),Me.needsLights){const dt=Su(y.state.lightProbeGridArray,X);Me.lightProbeGrid!==dt&&(Me.lightProbeGrid=dt,qn=!0)}if(Mn||j!==E){g.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),rt.setValue(N,"projectionMatrix",E.projectionMatrix),rt.setValue(N,"viewMatrix",E.matrixWorldInverse);const Kn=rt.map.cameraPosition;Kn!==void 0&&Kn.setValue(N,We.setFromMatrixPosition(E.matrixWorld)),b.logarithmicDepthBuffer&&rt.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&rt.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),j!==E&&(j=E,qn=!0,Ei=!0)}if(Me.needsLights&&(zt.state.sunShadowMap.length>0&&rt.setValue(N,"sunShadowMap",zt.state.sunShadowMap,I),zt.state.directionalShadowMap.length>0&&rt.setValue(N,"directionalShadowMap",zt.state.directionalShadowMap,I),zt.state.spotShadowMap.length>0&&rt.setValue(N,"spotShadowMap",zt.state.spotShadowMap,I),zt.state.pointShadowMap.length>0&&rt.setValue(N,"pointShadowMap",zt.state.pointShadowMap,I)),X.isSkinnedMesh){rt.setOptional(N,X,"bindMatrix"),rt.setOptional(N,X,"bindMatrixInverse");const dt=X.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),rt.setValue(N,"boneTexture",dt.boneTexture,I))}X.isBatchedMesh&&(rt.setOptional(N,X,"batchingTexture"),rt.setValue(N,"batchingTexture",X._matricesTexture,I),rt.setOptional(N,X,"batchingIdTexture"),rt.setValue(N,"batchingIdTexture",X._indirectTexture,I),rt.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&rt.setValue(N,"batchingColorTexture",X._colorsTexture,I));const Yn=K.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&F.update(X,K,Kt),(qn||Me.receiveShadow!==X.receiveShadow)&&(Me.receiveShadow=X.receiveShadow,rt.setValue(N,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(Mt.envMapIntensity.value=U.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=u0()),qn){if(rt.setValue(N,"toneMappingExposure",P.toneMappingExposure),Me.needsLights&&bu(Mt,Ei),me&&W.fog===!0&&xe.refreshFogUniforms(Mt,me),xe.refreshMaterialUniforms(Mt,W,ne,J,y.state.transmissionRenderTarget[E.id]),Me.needsLights&&Me.lightProbeGrid){const dt=Me.lightProbeGrid;Mt.probesSH.value=dt.texture,Mt.probesMin.value.copy(dt.boundingBox.min),Mt.probesMax.value.copy(dt.boundingBox.max),Mt.probesResolution.value.copy(dt.resolution)}hr.upload(N,$o(Me),Mt,I)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(hr.upload(N,$o(Me),Mt,I),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&rt.setValue(N,"center",X.center),rt.setValue(N,"modelViewMatrix",X.modelViewMatrix),rt.setValue(N,"normalMatrix",X.normalMatrix),rt.setValue(N,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){const dt=W.uniformsGroups;for(let Kn=0,Ai=dt.length;Kn<Ai;Kn++){const jo=dt[Kn];ae.update(jo,Kt),ae.bind(jo,Kt)}}return Kt}function bu(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Eu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(E,U,K){const W=O.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),O.get(E.texture).__webglTexture=U,O.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){const K=O.get(E);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,K=0){te=E,Q=U,$=K;let W=null,X=!1,me=!1;if(E){const pe=O.get(E);if(pe.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(N.FRAMEBUFFER,pe.__webglFramebuffer),ie.copy(E.viewport),oe.copy(E.scissor),_e=E.scissorTest,g.viewport(ie),g.scissor(oe),g.setScissorTest(_e),Y=-1;return}else if(pe.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(pe.__hasExternalTextures)I.rebindTextures(E,O.get(E.texture).__webglTexture,O.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Be=E.depthTexture;if(pe.__boundDepthTexture!==Be){if(Be!==null&&O.has(Be)&&(E.width!==Be.image.width||E.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}const ye=E.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(me=!0);const Ae=O.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ae[U])?W=Ae[U][K]:W=Ae[U],X=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?W=O.get(E).__webglMultisampledFramebuffer:Array.isArray(Ae)?W=Ae[K]:W=Ae,ie.copy(E.viewport),oe.copy(E.scissor),_e=E.scissorTest}else ie.copy(ce).multiplyScalar(ne).floor(),oe.copy(Ce).multiplyScalar(ne).floor(),_e=je;if(K!==0&&(W=G),g.bindFramebuffer(N.FRAMEBUFFER,W)&&g.drawBuffers(E,W),g.viewport(ie),g.scissor(oe),g.setScissorTest(_e),X){const pe=O.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,pe.__webglTexture,K)}else if(me){const pe=U;for(let ye=0;ye<E.textures.length;ye++){const Ae=O.get(E.textures[ye]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ye,Ae.__webglTexture,K,pe)}}else if(E!==null&&K!==0){const pe=O.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pe.__webglTexture,K)}Y=-1};function Qo(E){const U=O.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=b.textureFormatReadable(E.format),U.__typeReadable=b.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,K,W,X,me,Se,pe=0){if(!(E&&E.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=O.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(ye=ye[Se]),ye){g.bindFramebuffer(N.FRAMEBUFFER,ye);try{const Ae=E.textures[pe],Be=Ae.format,qe=Ae.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pe);const be=Qo(Ae);if(be.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-W&&K>=0&&K<=E.height-X&&N.readPixels(U,K,W,X,he.convert(Be),he.convert(qe),me)}finally{const Ae=te!==null?O.get(te).__webglFramebuffer:null;g.bindFramebuffer(N.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(E,U,K,W,X,me,Se,pe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=O.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(ye=ye[Se]),ye)if(U>=0&&U<=E.width-W&&K>=0&&K<=E.height-X){g.bindFramebuffer(N.FRAMEBUFFER,ye);const Ae=E.textures[pe],Be=Ae.format,qe=Ae.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pe);const be=Qo(Ae);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,nt),N.bufferData(N.PIXEL_PACK_BUFFER,me.byteLength,N.STREAM_READ),N.readPixels(U,K,W,X,he.convert(Be),he.convert(qe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const St=te!==null?O.get(te).__webglFramebuffer:null;g.bindFramebuffer(N.FRAMEBUFFER,St);const ft=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await dd(N,ft,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,nt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,me),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(nt),N.deleteSync(ft),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,K=0){const W=Math.pow(2,-K),X=Math.floor(E.image.width*W),me=Math.floor(E.image.height*W),Se=U!==null?U.x:0,pe=U!==null?U.y:0;I.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,Se,pe,X,me),g.unbindTexture()},this.copyTextureToTexture=function(E,U,K=null,W=null,X=0,me=0){let Se,pe,ye,Ae,Be,qe,be,nt,St;const ft=E.isCompressedTexture?E.mipmaps[me]:E.image;if(K!==null)Se=K.max.x-K.min.x,pe=K.max.y-K.min.y,ye=K.isBox3?K.max.z-K.min.z:1,Ae=K.min.x,Be=K.min.y,qe=K.isBox3?K.min.z:0;else{const Mt=Math.pow(2,-X);Se=Math.floor(ft.width*Mt),pe=Math.floor(ft.height*Mt),E.isDataArrayTexture?ye=ft.depth:E.isData3DTexture?ye=Math.floor(ft.depth*Mt):ye=1,Ae=0,Be=0,qe=0}W!==null?(be=W.x,nt=W.y,St=W.z):(be=0,nt=0,St=0);const ot=he.convert(U.format),Dt=he.convert(U.type);let Me;U.isData3DTexture?(I.setTexture3D(U,0),Me=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(I.setTexture2DArray(U,0),Me=N.TEXTURE_2D_ARRAY):(I.setTexture2D(U,0),Me=N.TEXTURE_2D),g.activeTexture(N.TEXTURE0),g.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),g.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),g.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);const zt=g.getParameter(N.UNPACK_ROW_LENGTH),$e=g.getParameter(N.UNPACK_IMAGE_HEIGHT),Kt=g.getParameter(N.UNPACK_SKIP_PIXELS),Mn=g.getParameter(N.UNPACK_SKIP_ROWS),qn=g.getParameter(N.UNPACK_SKIP_IMAGES);g.pixelStorei(N.UNPACK_ROW_LENGTH,ft.width),g.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft.height),g.pixelStorei(N.UNPACK_SKIP_PIXELS,Ae),g.pixelStorei(N.UNPACK_SKIP_ROWS,Be),g.pixelStorei(N.UNPACK_SKIP_IMAGES,qe);const Ei=E.isDataArrayTexture||E.isData3DTexture,rt=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){const Mt=O.get(E),Yn=O.get(U),dt=O.get(Mt.__renderTarget),Kn=O.get(Yn.__renderTarget);g.bindFramebuffer(N.READ_FRAMEBUFFER,dt.__webglFramebuffer),g.bindFramebuffer(N.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let Ai=0;Ai<ye;Ai++)Ei&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,O.get(E).__webglTexture,X,qe+Ai),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,O.get(U).__webglTexture,me,St+Ai)),N.blitFramebuffer(Ae,Be,Se,pe,be,nt,Se,pe,N.DEPTH_BUFFER_BIT,N.NEAREST);g.bindFramebuffer(N.READ_FRAMEBUFFER,null),g.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||O.has(E)){const Mt=O.get(E),Yn=O.get(U);g.bindFramebuffer(N.READ_FRAMEBUFFER,L),g.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let dt=0;dt<ye;dt++)Ei?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Mt.__webglTexture,X,qe+dt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Mt.__webglTexture,X),rt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Yn.__webglTexture,me,St+dt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Yn.__webglTexture,me),X!==0?N.blitFramebuffer(Ae,Be,Se,pe,be,nt,Se,pe,N.COLOR_BUFFER_BIT,N.NEAREST):rt?N.copyTexSubImage3D(Me,me,be,nt,St+dt,Ae,Be,Se,pe):N.copyTexSubImage2D(Me,me,be,nt,Ae,Be,Se,pe);g.bindFramebuffer(N.READ_FRAMEBUFFER,null),g.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else rt?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Me,me,be,nt,St,Se,pe,ye,ot,Dt,ft.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Me,me,be,nt,St,Se,pe,ye,ot,ft.data):N.texSubImage3D(Me,me,be,nt,St,Se,pe,ye,ot,Dt,ft):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,me,be,nt,Se,pe,ot,Dt,ft.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,me,be,nt,ft.width,ft.height,ot,ft.data):N.texSubImage2D(N.TEXTURE_2D,me,be,nt,Se,pe,ot,Dt,ft);g.pixelStorei(N.UNPACK_ROW_LENGTH,zt),g.pixelStorei(N.UNPACK_IMAGE_HEIGHT,$e),g.pixelStorei(N.UNPACK_SKIP_PIXELS,Kt),g.pixelStorei(N.UNPACK_SKIP_ROWS,Mn),g.pixelStorei(N.UNPACK_SKIP_IMAGES,qn),me===0&&U.generateMipmaps&&N.generateMipmap(Me),g.unbindTexture()},this.initRenderTarget=function(E){O.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),g.unbindTexture()},this.resetState=function(){Q=0,$=0,te=null,g.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}class h0 extends Gc{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new bi;e.deleteAttribute("uv");const t=new Rn({side:Vt}),n=new Rn,a=new ch(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);const r=new lt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const s=new Ao(e,n,6),o=new bt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),s.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),s.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),s.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),s.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),s.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),s.setMatrixAt(5,o.matrix),this.add(s);const u=new lt(e,Gi(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const l=new lt(e,Gi(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const d=new lt(e,Gi(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const h=new lt(e,Gi(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const c=new lt(e,Gi(20));c.position.set(3.235,11.486,-12.541),c.scale.set(2.5,2,.1),this.add(c);const p=new lt(e,Gi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Gi(i){return new nh({color:0,emissive:16777215,emissiveIntensity:i})}const wr=["ja","en","fr","it","de","es","tr","zh-CN","ko","pt-BR","ru"],f0=["studio","finish","color","size","again","save","share","score","back","sound","music","saved","shareText","hint","result","resume","credits","choose","developing"],p0={ja:["手しごと研究室","できあがり","色","大きさ","もう一つ作る","写真を保存","Xで見せる","点","戻る","効果音","音楽","保存しました","「{game}」で作りました。{title} / {score}点","触って作ろう","あなたの作品","続きから","音源クレジット","遊ぶ作品を選ぶ","試作版"],en:["Odd Craft Studio","Finish","Color","Size","Make another","Save photo","Share on X","pts","Back","Sounds","Music","Saved","Made in {game}: {title} / {score} pts","Make it your own","Your creation","Continue","Audio credits","Choose a craft","Prototype"],fr:["Atelier insolite","Terminer","Couleur","Taille","Créer encore","Enregistrer","Partager sur X","pts","Retour","Sons","Musique","Enregistré","Créé dans {game} : {title} / {score} pts","À toi de créer","Ta création","Continuer","Crédits audio","Choisir un atelier","Prototype"],it:["Bottega insolita","Finito","Colore","Misura","Crea ancora","Salva foto","Condividi su X","pt","Indietro","Suoni","Musica","Salvato","Creato in {game}: {title} / {score} pt","Crea a modo tuo","La tua creazione","Continua","Crediti audio","Scegli una creazione","Prototipo"],de:["Kuriose Werkstatt","Fertig","Farbe","Größe","Noch eins","Foto speichern","Auf X teilen","Pkt","Zurück","Klänge","Musik","Gespeichert","Erstellt in {game}: {title} / {score} Pkt","Gestalte selbst","Dein Werk","Weiter","Audio-Credits","Handwerk wählen","Prototyp"],es:["Taller curioso","Terminar","Color","Tamaño","Crear otro","Guardar foto","Compartir en X","pts","Volver","Sonidos","Música","Guardado","Hecho en {game}: {title} / {score} pts","Crea a tu manera","Tu creación","Continuar","Créditos de audio","Elige un taller","Prototipo"],tr:["Tuhaf Atölye","Bitir","Renk","Boyut","Yeniden yap","Fotoğrafı kaydet","X’te paylaş","puan","Geri","Sesler","Müzik","Kaydedildi","{game} eserim: {title} / {score} puan","Kendin tasarla","Eserin","Devam et","Ses kaynakları","Bir el işi seç","Prototip"],"zh-CN":["奇妙手作室","完成","颜色","大小","再做一个","保存照片","分享到X","分","返回","音效","音乐","已保存","在《{game}》制作：{title} / {score}分","动手创造","你的作品","继续","音源信息","选择手作","试玩版"],ko:["별난 공방","완성","색상","크기","하나 더 만들기","사진 저장","X에 공유","점","뒤로","효과음","음악","저장했어요","{game} 작품: {title} / {score}점","직접 만들어 봐요","나의 작품","계속하기","음원 출처","작품 선택","시제품"],"pt-BR":["Ateliê curioso","Finalizar","Cor","Tamanho","Criar outro","Salvar foto","Compartilhar no X","pts","Voltar","Sons","Música","Salvo","Feito em {game}: {title} / {score} pts","Crie do seu jeito","Sua criação","Continuar","Créditos de áudio","Escolha uma arte","Protótipo"],ru:["Странная мастерская","Готово","Цвет","Размер","Создать ещё","Сохранить фото","В X","балл.","Назад","Звуки","Музыка","Сохранено","Моя работа в {game}: {title} / {score} балл.","Твори по-своему","Твоя работа","Продолжить","Источники звука","Выбери мастерскую","Прототип"]},io=Object.fromEntries(wr.map(i=>[i,Object.fromEntries(f0.map((e,t)=>[e,p0[i][t]]))])),sc={ja:["もう一度","前回 {before} → 今回 {after}"],en:["Try again","Previous {before} → Now {after}"],fr:["Réessayer","Avant {before} → Maintenant {after}"],it:["Riprova","Prima {before} → Ora {after}"],de:["Erneut versuchen","Vorher {before} → Jetzt {after}"],es:["Reintentar","Antes {before} → Ahora {after}"],tr:["Tekrar dene","Önce {before} → Şimdi {after}"],"zh-CN":["再试一次","上次 {before} → 本次 {after}"],ko:["다시 도전","이전 {before} → 이번 {after}"],"pt-BR":["Tentar de novo","Antes {before} → Agora {after}"],ru:["Попробовать ещё","Было {before} → Сейчас {after}"]};for(const i of wr)io[i].again=sc[i][0],io[i].comparison=sc[i][1];function m0(){const i=new URLSearchParams(location.search).get("lang"),e=n=>n.toLowerCase().startsWith("zh")?"zh-CN":n.toLowerCase().startsWith("pt")?"pt-BR":n.split("-")[0];let t="";try{t=localStorage.getItem("odd-crafts-lang")??""}catch{}for(const n of[i,t,...navigator.languages,document.documentElement.lang,"en"]){if(!n)continue;const a=e(n);if(wr.includes(a))return document.documentElement.lang=a,a}return"en"}const g0={ja:"日本語",en:"EN",fr:"FR",it:"IT",de:"DE",es:"ES",tr:"TR","zh-CN":"简体中文",ko:"한국어","pt-BR":"PT",ru:"RU"};function rn(i){const e=i.split("|");if(e.length!==19)throw Error("Missing text "+e[0]);return{title:e[0],ranks:e.slice(1,4),tools:e.slice(4,8),photo:e[8],undo:e[9],zoom:e[10],edit:e[11],guide:e[12],pattern:e[13],ink:e[14],dust:e[15],polish:e[16],done:e[17],move:e[18]}}const _0={ja:rn("金継ぎ工房｜一片だけ、別の器。|伝説の金継ぎ師|漆の名人|金継ぎ見習い|器|漆|金箔|磨く|査定|一手戻す|拡大|手直し|破片を中央へドラッグして合わせる|破片をタップで柄替え。次は「漆」|漆でひびをなぞる。絵や文字も自由に|金箔は1秒1,000円。押して蒔く|余分な箔を払って、金を磨く|仕上がったら査定へ|木の上をドラッグで移動"),ko:rn("금으로 잇는 그릇|전설의 금수선 장인|옻칠 명인|견습 장인|그릇|옻칠|금박|광내기|감정|되돌리기|확대|다듬기|조각을 가운데로 끌어 맞춰요|조각을 눌러 무늬를 바꾸고 옻칠을 골라요|금을 따라 칠하거나 빈 곳에 그림을 그려요|꾹 눌러 금박 뿌리기 · 초당 1,000엔|남은 금박을 털고 광을 내요|마음에 들면 감정을 받아요|나무 위를 끌어 이동해요"),en:rn("Kintsugi Studio|Kintsugi Master|Lacquer Artisan|Apprentice|Plate|Lacquer|Gold|Polish|Value|Undo|Zoom|Retouch|Drag the pieces inward to fit|Tap a piece to swap patterns, then pick lacquer|Trace cracks or draw your own design|Hold to sprinkle gold · ¥1,000/s|Brush off loose gold and buff the seams|Get an appraisal when ready|Drag the wood to pan"),fr:rn("Atelier de kintsugi|Maître du kintsugi|Artisan|Apprenti|Plat|Laque|Or|Polir|Estimer|Annuler|Zoom|Retoucher|Glisse les morceaux au centre|Touche pour changer le motif puis choisis la laque|Suis les fissures ou dessine à la laque|Maintiens pour dorer · 1 000 ¥/s|Brosse et polis les joints|Fais estimer la pièce|Glisse sur le bois pour déplacer"),it:rn("Kintsugi|Maestro kintsugi|Artigiano|Apprendista|Piatto|Lacca|Oro|Lustra|Stima|Annulla|Zoom|Ritocca|Trascina i pezzi al centro|Tocca per cambiare motivo e scegli la lacca|Segui le crepe o disegna con la lacca|Tieni premuto per dorare · 1.000 ¥/s|Spazzola e lucida le giunture|Fai stimare il piatto|Trascina sul legno per spostare"),de:rn("Kintsugi|Kintsugi-Meister|Lackkünstler|Lehrling|Teller|Lack|Gold|Glanz|Wert|Zurück|Zoom|Weiter|Ziehe die Teile zur Mitte|Antippen wechselt das Muster. Weiter mit Lack|Risse nachziehen oder frei zeichnen|Zum Vergolden halten · 1.000 ¥/s|Bürste und poliere die Nähte|Lass den Teller schätzen|Ziehe auf dem Holz zum Verschieben"),es:rn("Taller de kintsugi|Maestro del kintsugi|Artesano|Aprendiz|Plato|Laca|Oro|Pulir|Tasar|Deshacer|Zoom|Retocar|Arrastra las piezas al centro|Toca para cambiar el diseño y elige la laca|Traza las grietas o dibuja con laca|Mantén para dorar · 1.000 ¥/s|Cepilla y pule las uniones|Tasa la pieza terminada|Arrastra en la madera para mover"),tr:rn("Kintsugi|Kintsugi ustası|Zanaatkâr|Çırak|Tabak|Cila|Altın|Parlat|Değer|Geri|Yaklaş|Düzelt|Parçaları ortaya sürükle|Deseni değiştirmek için dokun, sonra cilayı seç|Çatlakları izle veya desen çiz|Basılı tut, altın serp · 1.000 ¥/sn|Fazla tozu fırçala ve parlat|Değerini öğren|Ahşap üzerinde sürükle"),"pt-BR":rn("Kintsugi|Mestre do kintsugi|Artesão|Aprendiz|Prato|Laca|Ouro|Polir|Avaliar|Desfazer|Zoom|Retocar|Arraste as peças ao centro|Toque para trocar o padrão e escolha a laca|Trace as fissuras ou desenhe com laca|Segure para dourar · ¥ 1.000/s|Escove e dê brilho às juntas|Avalie a peça pronta|Arraste na madeira para mover"),"zh-CN":rn("金缮工坊|传奇金缮师|漆艺师|金缮学徒|瓷片|上漆|金箔|打磨|估价|撤销|放大|修整|拖动碎片，向中心拼合|轻点瓷片改变花纹，然后选上漆|沿着裂纹描漆，也可以在空白处画画|按住撒金箔，每秒1,000日元|扫去多余金箔，磨亮金线|完成后估价|拖动木桌移动视角"),ru:rn("Кинцуги|Мастер кинцуги|Ремесленник|Ученик|Узор|Лак|Золото|Блеск|Оценка|Назад|Зум|Доработать|Тяни осколки к центру|Коснись для смены узора, затем выбери лак|Обведи трещины или нарисуй узор|Удерживай для золочения · 1 000 ¥/с|Смахни пыль и отполируй швы|Узнай стоимость работы|Тяни по дереву для сдвига")},Mi={ja:{title:"食品サンプル工房",ranks:["えび天の匠","サンプル職人","職人見習い"],pour:"ドラッグでロウを垂らす",dip:"えびを置く",move:"えびを衣にドラッグ",wrap:"左右になぞって衣を巻く",pull:"引き上げる",lift:"上に引いて、氷水にくぐらす",finish:"店頭に飾る",width:"衣の幅",share:"Xでシェア",ad:"広告",prize:"次のえび天を特別な器に",terms:"最後まで視聴で3種からランダムに1枚",plates:["桜","夜の螺鈿","打ち出し金"],pending:"準備中…",feedback:["今は広告がありません","広告の視聴を中断しました","広告を再生できませんでした"]},en:{title:"Food Replica Studio",ranks:["Tempura Master","Wax Artist","Apprentice"],pour:"Drag to drizzle wax",dip:"Add shrimp",move:"Drag the shrimp onto the batter",wrap:"Swipe side to side to coat",pull:"Lift out",lift:"Drag up through the ice water",finish:"Display in shop",width:"Batter width",share:"Share on X",ad:"Ad",prize:"A plate for your next shrimp",terms:"Watch to the end for 1 of 3 at random",plates:["Cherry blossom","Midnight shell inlay","Hammered gold"],pending:"Loading…",feedback:["No ad is available right now","Ad closed early","Could not play the ad"]},ko:{title:"음식 모형 공방",ranks:["새우튀김의 달인","모형 장인","견습생"],pour:"드래그해서 밀랍을 흘려요",dip:"새우 놓기",move:"새우를 튀김옷 위로 끌어요",wrap:"좌우로 문질러 튀김옷을 입혀요",pull:"건지기",lift:"위로 끌어 얼음물에 담갔다 빼요",finish:"매장에 진열",width:"튀김옷 너비",share:"X에 공유",ad:"광고",prize:"다음 새우튀김을 특별한 접시에",terms:"끝까지 시청하면 3종 중 1개를 무작위로 받아요",plates:["벚꽃","밤의 자개","망치 무늬 금접시"],pending:"준비 중…",feedback:["지금은 광고가 없어요","광고 시청을 중단했어요","광고를 재생할 수 없어요"]},fr:{title:"Atelier de plats factices",ranks:["Maître tempura","Artiste de la cire","Apprenti"],pour:"Glisse pour verser la cire",dip:"Poser la crevette",move:"Glisse la crevette sur la pâte",wrap:"Enrobe de gauche à droite",pull:"Soulever",lift:"Remonte à travers l’eau glacée",finish:"Mettre en vitrine",width:"Largeur de la pâte",share:"Partager sur X",ad:"Pub",prize:"Une assiette pour la suite",terms:"Vidéo complète · 1 sur 3 au hasard",plates:["Fleurs de cerisier","Nacre de nuit","Or martelé"],pending:"Chargement…",feedback:["Aucune pub disponible","Vidéo interrompue","Lecture de la pub impossible"]},it:{title:"Laboratorio di cibo finto",ranks:["Maestro di tempura","Artista della cera","Apprendista"],pour:"Trascina per versare la cera",dip:"Posa il gambero",move:"Trascina il gambero sulla pastella",wrap:"Avvolgi da destra a sinistra",pull:"Solleva",lift:"Tira su nell’acqua ghiacciata",finish:"Metti in vetrina",width:"Larghezza della pastella",share:"Condividi su X",ad:"Pub",prize:"Un piatto per il prossimo giro",terms:"Video completo · 1 su 3 a caso",plates:["Fiori di ciliegio","Madreperla di notte","Oro martellato"],pending:"Caricamento…",feedback:["Nessuna pubblicità disponibile","Video interrotto","Riproduzione non riuscita"]},de:{title:"Werkstatt für Wachsgerichte",ranks:["Tempura-Meister","Wachskünstler","Lehrling"],pour:"Ziehen und Wachs träufeln",dip:"Garnele legen",move:"Zieh die Garnele auf den Teig",wrap:"Zum Einrollen hin und her wischen",pull:"Anheben",lift:"Nach oben durchs Eiswasser ziehen",finish:"Ausstellen",width:"Teigbreite",share:"Auf X teilen",ad:"Werbung",prize:"Teller für die nächste Runde",terms:"Ganz ansehen · 1 von 3 per Zufall",plates:["Kirschblüte","Perlmutt bei Nacht","Gehämmertes Gold"],pending:"Lädt…",feedback:["Im Moment ist keine Werbung verfügbar","Werbung vorzeitig beendet","Werbung konnte nicht starten"]},es:{title:"Taller de comida de cera",ranks:["Maestro de tempura","Artista de la cera","Aprendiz"],pour:"Arrastra para verter la cera",dip:"Pon la gamba",move:"Arrastra la gamba hasta la masa",wrap:"Reboza de lado a lado",pull:"Levanta",lift:"Sube la gamba por el agua helada",finish:"Exponer",width:"Ancho del rebozado",share:"Compartir en X",ad:"Anuncio",prize:"Un plato para la próxima",terms:"Vídeo completo · 1 de 3 al azar",plates:["Flor de cerezo","Nácar nocturno","Oro martillado"],pending:"Cargando…",feedback:["No hay anuncios disponibles","Anuncio interrumpido","No se pudo reproducir el anuncio"]},tr:{title:"Yemek Maketi Atölyesi",ranks:["Tempura ustası","Balmumu sanatçısı","Çırak"],pour:"Balmumu akıtmak için sürükle",dip:"Karidesi koy",move:"Karidesi hamurun üstüne sürükle",wrap:"Sağa sola kaydırıp sar",pull:"Kaldır",lift:"Yukarı çekip buzlu sudan geçir",finish:"Vitrine koy",width:"Hamur genişliği",share:"X’te paylaş",ad:"Reklam",prize:"Sonraki tur için özel tabak",terms:"Sonuna dek izle · 3 tabaktan rastgele 1’i",plates:["Kiraz çiçeği","Gece sedefi","Dövme altın"],pending:"Yükleniyor…",feedback:["Şu an reklam yok","Reklam erken kapatıldı","Reklam oynatılamadı"]},"zh-CN":{title:"食品模型工坊",ranks:["炸虾大师","模型工匠","工坊学徒"],pour:"拖动滴蜡",dip:"放虾",move:"把虾拖到面衣上",wrap:"左右滑动，裹上面衣",pull:"提起",lift:"向上拖动，让虾过一遍冰水",finish:"摆进橱窗",width:"面衣宽度",share:"分享到 X",ad:"广告",prize:"下次用特别的盘子装炸虾",terms:"看完广告，随机获得三款中的一款",plates:["樱花","夜色螺钿","锤纹金"],pending:"准备中…",feedback:["目前没有可用的广告","广告播放已中断","无法播放广告"]},"pt-BR":{title:"Oficina de comida de cera",ranks:["Mestre do tempurá","Artista da cera","Aprendiz"],pour:"Arraste para pingar a cera",dip:"Pôr o camarão",move:"Arraste o camarão para a massa",wrap:"Deslize para os lados para cobrir",pull:"Levantar",lift:"Puxe para cima pela água gelada",finish:"Pôr na vitrine",width:"Largura da massa",share:"Compartilhar no X",ad:"Anúncio",prize:"Prato para a próxima rodada",terms:"Vídeo completo · 1 de 3 ao acaso",plates:["Flor de cerejeira","Madrepérola à noite","Ouro martelado"],pending:"Carregando…",feedback:["Nenhum anúncio disponível","Anúncio interrompido","Não foi possível reproduzir o anúncio"]},ru:{title:"Мастерская муляжей еды",ranks:["Мастер темпуры","Мастер воска","Ученик"],pour:"Проведи, чтобы налить воск",dip:"Положить креветку",move:"Перетащи креветку на кляр",wrap:"Води влево и вправо, чтобы завернуть",pull:"Поднять",lift:"Тяни вверх через ледяную воду",finish:"На витрину",width:"Ширина кляра",share:"Поделиться в X",ad:"Реклама",prize:"Тарелка на следующий раз",terms:"Досмотри до конца · 1 из 3 наугад",plates:["Сакура","Ночной перламутр","Чеканное золото"],pending:"Загрузка…",feedback:["Сейчас нет доступной рекламы","Просмотр прерван","Не удалось воспроизвести рекламу"]}};function cu(i,e){const t=e.toLocaleString(i,{minimumFractionDigits:1,maximumFractionDigits:1});return Mi[i].width+" "+t+" cm"}function sn(i){const e=i.split("|");if(e.length!==17)throw Error("Missing wash text "+e[0]);return{title:e[0],ranks:e.slice(1,4),tools:e.slice(4,8),photo:e[8],undo:e[9],zoom:e[10],edit:e[11],compare:e[12],guide:e[13],rotate:e[14],pinch:e[15],wheel:e[16]}}const v0={ja:sn("洗車シミュレーター|伝説の洗車職人|洗車の達人|洗車見習い|水|泡|スポンジ|クロス|撮影|一手戻す|拡大|手直し|長押しで洗う前を見る|車をドラッグして洗う|車の外をドラッグで回り込む|2本指で移動・拡大|ホイール"),ko:sn("세차 시뮬레이터|전설의 세차 장인|세차의 달인|세차 초보|물|거품|스펀지|타월|촬영|되돌리기|확대|더 씻기|꾹 눌러 세차 전 보기|차를 문질러 씻어요|차 밖을 드래그해 돌려 봐요|두 손가락으로 이동·확대|휠"),en:sn("Car Wash Simulator|Master Detailer|Detailer|Apprentice|Water|Foam|Sponge|Cloth|Snap|Undo|Zoom|Retouch|Hold for before|Drag on the van to wash|Drag outside to orbit|Pinch to zoom, two fingers to pan|Rims"),fr:sn("Lavage auto|Expert|Spécialiste|Apprenti|Eau|Mousse|Éponge|Tissu|Photo|Annuler|Zoom|Retoucher|Maintenir pour voir avant|Frotte la voiture|Glisse à côté pour tourner|Deux doigts pour zoomer|Jantes"),it:sn("Autolavaggio|Maestro|Esperto|Apprendista|Acqua|Schiuma|Spugna|Panno|Foto|Annulla|Zoom|Ritocca|Tieni premuto per il prima|Strofina sul furgone|Trascina fuori per ruotare|Zoom con due dita|Cerchi"),de:sn("Autowäsche|Waschprofi|Spezialist|Lehrling|Wasser|Schaum|Schwamm|Tuch|Foto|Zurück|Zoom|Weiter|Für Vorher halten|Zum Waschen wischen|Zum Drehen daneben ziehen|Mit zwei Fingern zoomen|Felgen"),es:sn("Lavado de coches|Maestro|Especialista|Aprendiz|Agua|Espuma|Esponja|Paño|Foto|Deshacer|Zoom|Retocar|Mantén para ver el antes|Frota el coche|Arrastra fuera para girar|Usa dos dedos para ampliar|Llantas"),tr:sn("Araç Yıkama|Usta|Uzman|Çırak|Su|Köpük|Sünger|Bez|Foto|Geri|Yaklaş|Düzelt|Öncesi için basılı tut|Aracı sürterek yıka|Dışarıdan sürükleyerek döndür|İki parmakla yakınlaştır|Jantlar"),"pt-BR":sn("Lava-rápido|Mestre|Especialista|Aprendiz|Água|Espuma|Esponja|Pano|Foto|Desfazer|Zoom|Retocar|Segure para ver o antes|Esfregue o carro|Arraste fora para girar|Amplie com dois dedos|Rodas"),"zh-CN":sn("洗车模拟器|传奇洗车师|洗车高手|洗车学徒|水|泡沫|海绵|毛巾|拍照|撤销|放大|继续洗|按住查看清洗前|拖动车身清洗|拖动车外区域旋转|双指平移缩放|轮毂"),ru:sn("Автомойка|Мастер|Специалист|Ученик|Вода|Пена|Губка|Ткань|Фото|Назад|Зум|Домыть|Удерживай для сравнения|Проведи по кузову|Потяни рядом для поворота|Масштаб двумя пальцами|Диски")},x0={ja:{title:"きょうのカレー、どんな切り方？",photoLabel:"きょうのカレー",ranks:["伝説のカレー職人","街のカレー名人","見習いカレー職人"],burnt:"おこげの魔術師",watery:"スープカレーの達人",hint:["4つの食材を指でなぞって切ろう","鍋の中をドラッグして炒めよう","長押しで水を注いで煮込もう","タップでルーを入れ、ドラッグで溶かそう","ドラッグでごはんを盛ろう","長押しでカレーをかけて、離すと止まるよ","タップかドラッグで具をのせよう"],next:["炒める","煮込む","ルーへ","ごはんへ","カレーへ","盛り付けへ","完成・撮影"],cutMore:"まだ切っていない食材をなぞろう",melt:"鍋をぐるぐるなぞってルーを溶かそう",brush:["細め","太め","削る"],foods:["半熟卵","ブロッコリー","トマト","ビーフ","ポテト","エビフライ","タコさん","星にんじん"],edit:"手直しする",undo:"ひとつ戻す",resetSauce:"ごはんだけに戻す",pourMore:"カレーを足す"},en:{title:"Cut Your Own Curry",photoLabel:"MY CURRY",ranks:["Curry Legend","Curry Chef","Curry Apprentice"],burnt:"Master of Char",watery:"Soup Curry Chef",hint:["Swipe to slice all four ingredients","Drag to stir-fry in the pot","Hold to add water and simmer","Tap to add curry roux, then stir by dragging","Drag to serve rice","Hold to pour curry, release to stop","Pick a topping and tap or drag to place it"],next:["Stir-fry","Simmer","Curry roux","Rice","Curry","Toppings","Take photo"],cutMore:"Swipe across the uncut ingredients",melt:"Stir in circles to dissolve the roux",brush:["Thin","Thick","Trim"],foods:["Egg","Broccoli","Tomato","Beef","Potato","Fried shrimp","Octo dog","Carrot star"],edit:"Keep editing",undo:"Undo",resetSauce:"Keep only rice",pourMore:"Add curry"},ko:{title:"카레 재료, 어떻게 썰까?",photoLabel:"오늘의 카레",ranks:["전설의 카레 장인","동네 카레 고수","카레 꿈나무"],burnt:"불맛의 달인",watery:"수프 카레 장인",hint:["도마 위 재료 네 가지를 쓱 그어서 썰어요","냄비 안을 드래그해서 볶아요","꾹 눌러 물을 붓고 끓여요","톡 눌러 카레를 넣고 저어서 녹여요","드래그해서 밥을 담아요","꾹 눌러 카레를 붓고 손을 떼면 멈춰요","토핑을 골라 원하는 곳에 끌어다 놓아요"],next:["볶기","끓이기","카레 넣기","밥 담기","카레 붓기","꾸미기","완성 · 촬영"],cutMore:"아직 안 썬 재료를 쓱 그어 주세요",melt:"냄비 안을 빙글빙글 저어 카레를 녹여요",brush:["얇게","두껍게","깎기"],foods:["반숙란","브로콜리","토마토","소고기","감자","새우튀김","문어 소시지","별 당근"],edit:"더 꾸미기",undo:"되돌리기",resetSauce:"밥만 남기기",pourMore:"카레 추가"},fr:{title:"Un curry à ta façon",photoLabel:"MON CURRY",ranks:["Légende du curry","Chef du curry","Apprenti curry"],burnt:"As du grillé",watery:"As du curry en soupe",hint:["Glisse pour couper les 4 ingrédients","Glisse pour faire revenir les morceaux","Maintiens pour verser l’eau et laisse mijoter","Touche pour ajouter le roux, puis remue","Glisse pour servir le riz","Maintiens pour verser le curry, lâche pour arrêter","Choisis une garniture et glisse-la"],next:["Faire sauter","Mijoter","Roux","Riz","Curry","Garnir","Photo"],cutMore:"Glisse sur les ingrédients encore entiers",melt:"Fais des cercles pour délayer le roux",brush:["Fin","Épais","Ôter"],foods:["Œuf","Brocoli","Tomate","Bœuf","Patate","Crevette","Poulpe","Étoile"],edit:"Retoucher",undo:"Annuler",resetSauce:"Garder le riz seul",pourMore:"Plus de curry"},it:{title:"Il curry a modo tuo",photoLabel:"IL MIO CURRY",ranks:["Leggenda del curry","Chef del curry","Apprendista"],burnt:"Asso della brace",watery:"Re della zuppa",hint:["Scorri per tagliare i 4 ingredienti","Trascina per rosolare i pezzi in pentola","Tieni premuto per versare l’acqua e cuoci","Tocca per aggiungere il roux, poi mescola","Trascina per servire il riso","Tieni premuto per versare il curry, poi rilascia","Scegli una guarnizione e trascinala"],next:["Rosola","Cuoci","Roux","Riso","Curry","Guarnisci","Foto"],cutMore:"Scorri sugli ingredienti ancora interi",melt:"Mescola in cerchio per sciogliere il roux",brush:["Fine","Largo","Togli"],foods:["Uovo","Broccoli","Pomodoro","Manzo","Patata","Gambero","Polpo","Stella"],edit:"Ritocca",undo:"Annulla",resetSauce:"Lascia solo il riso",pourMore:"Altro curry"},es:{title:"Curry a tu manera",photoLabel:"MI CURRY",ranks:["Leyenda del curry","Chef del curry","Aprendiz"],burnt:"As de las brasas",watery:"Chef de sopa de curry",hint:["Desliza para cortar los 4 ingredientes","Arrastra para saltear los trozos en la olla","Mantén pulsado para añadir agua y deja cocer","Toca para añadir el curry y desliza para mezclar","Arrastra para servir el arroz","Mantén pulsado para verter el curry y suelta para parar","Elige un ingrediente, arrastra y suelta"],next:["Saltear","Cocer","Curry","Arroz","Verter","Decorar","Foto"],cutMore:"Desliza sobre los ingredientes sin cortar",melt:"Haz círculos para disolver el curry",brush:["Fino","Ancho","Quitar"],foods:["Huevo","Brócoli","Tomate","Carne","Papa","Camarón","Pulpo","Estrella"],edit:"Retocar",undo:"Deshacer",resetSauce:"Dejar solo el arroz",pourMore:"Más curry"},de:{title:"Curry nach deinem Geschmack",photoLabel:"MEIN CURRY",ranks:["Curry-Legende","Curry-Profi","Curry-Lehrling"],burnt:"Grillmeister",watery:"Suppenprofi",hint:["Wische über alle 4 Zutaten, um sie zu schneiden","Zum Anbraten im Topf wischen","Gedrückt halten, Wasser zugießen und köcheln","Antippen für Currywürfel, dann umrühren","Wischen, um Reis anzurichten","Zum Gießen gedrückt halten, zum Stoppen loslassen","Belag wählen, ziehen und loslassen"],next:["Anbraten","Köcheln","Würfel","Reis","Curry","Belegen","Foto"],cutMore:"Wische über die noch ganzen Zutaten",melt:"Im Kreis rühren, bis die Würfel aufgelöst sind",brush:["Fein","Breit","Weg"],foods:["Ei","Brokkoli","Tomate","Rind","Kartoffel","Garnele","Krake","Stern"],edit:"Bearbeiten",undo:"Rückgängig",resetSauce:"Nur Reis behalten",pourMore:"Mehr Curry"},tr:{title:"Köriyi kendi tarzında yap",photoLabel:"KÖRİM",ranks:["Köri efsanesi","Köri ustası","Köri çırağı"],burnt:"Köz ustası",watery:"Çorba ustası",hint:["Dört malzemeyi de kaydırarak kes","Tencerede sürükleyerek kavur","Basılı tutup su ekle ve kaynat","Köri eklemek için dokun, sonra karıştır","Pilavı sürükleyerek tabağa koy","Köri dökmek için basılı tut, durmak için bırak","Malzemeyi seç, sürükle ve bırak"],next:["Kavur","Kaynat","Köri ekle","Pilav","Köri dök","Süsle","Fotoğraf"],cutMore:"Kesmediğin malzemelerin üstünde kaydır",melt:"Köriyi eritmek için daireler çiz",brush:["İnce","Kalın","Sil"],foods:["Yumurta","Brokoli","Domates","Et","Patates","Karides","Ahtapot","Yıldız"],edit:"Düzenle",undo:"Geri al",resetSauce:"Sadece pirinç kalsın",pourMore:"Köri ekle"},"zh-CN":{title:"今天的咖喱，食材怎么切？",photoLabel:"今日咖喱",ranks:["传奇咖喱大师","咖喱高手","咖喱学徒"],burnt:"焦香大师",watery:"汤咖喱达人",hint:["滑动切开砧板上的四种食材","在锅里滑动翻炒食材","长按加水，慢慢炖煮","轻点加入咖喱块，滑动搅拌至融化","拖动盛米饭","长按浇咖喱，松手停止","选好配料，轻点或拖到盘子里"],next:["翻炒","炖煮","加咖喱块","盛饭","浇咖喱","摆盘","完成拍照"],cutMore:"滑过还没切开的食材",melt:"在锅里画圈，搅拌至咖喱块融化",brush:["细","粗","削掉"],foods:["溏心蛋","西兰花","番茄","牛肉","土豆","炸虾","章鱼肠","星星胡萝卜"],edit:"继续装饰",undo:"撤销",resetSauce:"只保留米饭",pourMore:"再加咖喱"},"pt-BR":{title:"Curry do seu jeito",photoLabel:"MEU CURRY",ranks:["Lenda do curry","Chef de curry","Aprendiz"],burnt:"Mestre da brasa",watery:"Mestre da sopa",hint:["Deslize para cortar os 4 ingredientes","Arraste para refogar na panela","Segure para pôr água e deixe cozinhar","Toque para pôr o curry e arraste para mexer","Arraste para servir o arroz","Segure para servir o curry e solte para parar","Escolha um ingrediente, arraste e solte"],next:["Refogar","Cozinhar","Curry","Arroz","Servir","Enfeitar","Foto"],cutMore:"Deslize sobre os ingredientes inteiros",melt:"Mexa em círculos para dissolver o curry",brush:["Fino","Largo","Tirar"],foods:["Ovo","Brócolis","Tomate","Carne","Batata","Camarão","Polvo","Estrela"],edit:"Retocar",undo:"Desfazer",resetSauce:"Deixar só o arroz",pourMore:"Mais curry"},ru:{title:"Карри на твой вкус",photoLabel:"МОЁ КАРРИ",ranks:["Легенда карри","Мастер карри","Подмастерье"],burnt:"Мастер углей",watery:"Мастер супа",hint:["Проведи по всем 4 продуктам, чтобы нарезать их","Обжаривай, водя пальцем по кастрюле","Зажми, чтобы налить воду, и дай закипеть","Коснись, чтобы добавить карри, и размешай","Выложи рис движением пальца","Зажми, чтобы налить карри, и отпусти","Выбери начинку и перетащи на тарелку"],next:["Обжарить","Варить","Карри","Рис","Полить","Украсить","Фото"],cutMore:"Проведи по целым продуктам",melt:"Мешай по кругу, чтобы растворить карри",brush:["Узко","Шире","Снять"],foods:["Яйцо","Брокколи","Томат","Мясо","Картофель","Креветка","Осьминог","Звезда"],edit:"Изменить",undo:"Отменить",resetSauce:"Оставить только рис",pourMore:"Ещё карри"}};function on(i){const[e,t,n,a,r,s,o,u,l,d,h,c,p,v,x,m,f,M]=i.split("|");return{title:e,ranks:[t,n,a],hint:[r,s,o],next:[u,l,d],edit:h,undo:c,guide:p,wipe:v,back:x,shade:m,turn:f,size:M}}const M0={ja:on("年賀状、ねこだらけ。|伝説のねこ版画師|ねこのはんこ職人|はんこ見習い|ドラッグで猫の顔を彫ろう|色を選んで、ドラッグで塗ろう|ドラッグして、離すとペタン！|インクへ|紙に押す|完成・撮影|手直しする|戻す|下絵|消す|彫り直す|色を変える|回転|大きさ"),en:on("Cat Stamp Studio|Legendary Printmaker|Cat Stamp Artist|Stamp Apprentice|Drag to carve a face|Pick a color and drag to ink|Drag to aim, release to stamp|Ink it|To paper|Finish|Keep editing|Undo|Guide|Clear|Carve|Re-ink|Rotate|Size"),ko:on("고양이 연하장|전설의 고양이 판화가|고양이 도장 장인|도장 수습생|드래그해서 고양이 얼굴을 새겨요|색을 고르고 드래그해 칠해요|드래그하다 손을 떼면 꾹!|잉크 칠하기|찍으러 가기|완성 · 촬영|더 꾸미기|되돌리기|밑그림|지우기|새기기|색 바꾸기|회전|크기"),fr:on("Tampons chats|Maître graveur|Artiste félin|Apprenti|Glisse pour graver un chat|Glisse pour colorer|Glisse puis lâche pour imprimer|Encrer|Imprimer|Photo|Retoucher|Annuler|Guide|Effacer|Graver|Encrer|Pivoter|Taille"),it:on("Timbri felini|Incisore maestro|Artista felino|Apprendista|Trascina per incidere il muso|Trascina per colorare|Trascina e rilascia per stampare|Colora|Stampa|Foto|Modifica|Annulla|Guida|Pulisci|Incidi|Colora|Ruota|Misura"),es:on("Sellos de gatos|Artista legendario|Grabador felino|Aprendiz|Arrastra para tallar la cara|Arrastra para pintar|Suelta para estampar|Pintar|Sellar|Foto|Editar|Deshacer|Guía|Borrar|Tallar|Pintar|Girar|Tamaño"),de:on("Katzenstempel|Stempellegende|Katzenkünstler|Lehrling|Ziehe, um das Gesicht zu schnitzen|Ziehe zum Färben|Zum Stempeln loslassen|Färben|Papier|Foto|Bearbeiten|Zurück|Skizze|Leeren|Gravur|Färben|Drehen|Größe"),tr:on("Kedi damgası|Efsane usta|Kedi ustası|Çırak|Yüzü oymak için sürükle|Boyamak için sürükle|Damga için bırak|Boya|Bas|Fotoğraf|Düzenle|Geri|Kılavuz|Sil|Oy|Boya|Döndür|Boyut"),"pt-BR":on("Carimbo de gato|Mestre lendário|Artista felino|Aprendiz|Arraste para esculpir o rosto|Arraste para pintar|Solte para carimbar|Pintar|Papel|Foto|Editar|Voltar|Guia|Limpar|Gravar|Pintar|Girar|Tamanho"),"zh-CN":on("猫咪贺卡|传说中的版画大师|猫咪印章匠|印章学徒|拖动刻出猫脸|选择颜色，拖动上色|拖动瞄准，松手盖章|上色|盖章|完成拍照|继续修改|撤销|底稿|清除|继续刻|换颜色|旋转|大小"),ru:on("Котоштамп|Легенда гравюры|Мастер котов|Новичок|Проведи, чтобы вырезать мордочку|Проведи, чтобы раскрасить|Отпусти, чтобы поставить штамп|Краска|Бумага|Фото|Править|Назад|Эскиз|Стереть|Резать|Краска|Поворот|Размер")};function S0(){return{ja:{title:"切るまで内緒。",ranks:["伝説の飾り巻き職人","飾り巻き職人","巻き寿司見習い"]},en:{title:"Secret Sushi Roll",ranks:["Legendary Maki Artist","Maki Chef","Maki Apprentice"]},ko:{title:"자르면 보여요",ranks:["전설의 꽃초밥 장인","꽃초밥 요리사","초밥 견습생"]},fr:{title:"Maki surprise",ranks:["Légende du maki","Artiste du maki","Apprenti du maki"]},it:{title:"Maki a sorpresa",ranks:["Leggenda dei maki","Artista dei maki","Apprendista di sushi"]},de:{title:"Geheime Sushirolle",ranks:["Legendärer Maki-Künstler","Maki-Profi","Maki-Lehrling"]},es:{title:"Maki sorpresa",ranks:["Leyenda del maki","Artista del maki","Aprendiz de sushi"]},tr:{title:"Sürpriz Suşi",ranks:["Efsane maki sanatçısı","Maki ustası","Maki çırağı"]},"zh-CN":{title:"切开才知道！",ranks:["传说中的花式寿司大师","花式寿司师傅","寿司学徒"]},"pt-BR":{title:"Maki surpresa",ranks:["Lenda da arte do maki","Mestre do maki","Aprendiz de sushi"]},ru:{title:"Ролл с секретом",ranks:["Легенда фигурных роллов","Мастер роллов","Ученик сушиста"]}}}const y0={ja:{title:"もこもこラテアート",ranks:["伝説の泡アーティスト","ラテの絵描きさん","泡の見習い"],hint:["コーヒーを長押し。もこもこの泡で耳を作ろう","ピンで泡をドラッグして、耳を伸ばそう","ペンの色を選んで、好きなところに顔を描こう","もこもこラテアート"],next:["耳をのばす","顔を描く","完成・撮影"],again:"手直しする",retouch:["顔を残したままピンで泡を整えよう","描き足す"]},en:{title:"Fluffy Latte Art",ranks:["Legendary Foam Artist","Latte Illustrator","Foam Apprentice"],hint:["Press and hold on the coffee to make ears out of foam.","Drag the foam with the pin to stretch the ears.","Pick a pen color and draw a face wherever you like.","Fluffy Latte Art"],next:["Stretch ears","Draw a face","Take photo"],again:"Touch up",retouch:["Reshape the foam. Your drawing stays.","Add details"]},ko:{title:"몽글몽글 라테아트",ranks:["전설의 거품 예술가","라테 화가","새내기 바리스타"],hint:["커피를 꾹 눌러 폭신한 거품으로 귀를 만들어요","핀으로 거품을 끌어 귀를 길게 늘려요","펜 색을 고르고 원하는 곳에 얼굴을 그려요","몽글몽글 라테아트"],next:["귀 늘리기","얼굴 그리기","완성하고 촬영"],again:"수정하기",retouch:["그림은 그대로 두고 핀으로 거품을 다듬어요","더 그리기"]},fr:{title:"Latte tout en mousse",ranks:["Légende de la mousse","Artiste du latte","Apprenti barista"],hint:["Garde le doigt sur le café pour faire des oreilles en mousse.","Tire la mousse avec le pic pour allonger les oreilles.","Choisis la couleur du stylo et dessine un visage où tu veux.","Latte tout en mousse"],next:["Étirer les oreilles","Dessiner le visage","Prendre la photo"],again:"Retoucher",retouch:["Ajuste la mousse sans effacer le dessin.","Dessiner"]},it:{title:"Latte art soffice",ranks:["Leggenda della schiuma","Artista del latte","Barista in erba"],hint:["Tieni premuto sul caffè per creare orecchie di schiuma.","Trascina la schiuma con lo spillo per allungare le orecchie.","Scegli il colore della penna e disegna il viso dove vuoi.","Latte art soffice"],next:["Allunga le orecchie","Disegna il viso","Scatta foto"],again:"Ritocca",retouch:["Modella la schiuma senza perdere il disegno.","Disegna"]},de:{title:"Fluffige Latte Art",ranks:["Milchschaumlegende","Latte-Künstler","Barista-Lehrling"],hint:["Drück länger auf den Kaffee, um Ohren aus Schaum zu formen.","Zieh den Schaum mit der Nadel zu langen Ohren.","Wähl eine Stiftfarbe und mal ein Gesicht, wo du magst.","Fluffige Latte Art"],next:["Ohren verlängern","Gesicht malen","Foto machen"],again:"Weiterzeichnen",retouch:["Forme den Schaum. Die Zeichnung bleibt.","Malen"]},es:{title:"Arte en espuma",ranks:["Leyenda de la espuma","Artista del café","Aprendiz de barista"],hint:["Mantén pulsado el café para hacer orejas de espuma.","Arrastra la espuma con la aguja para alargar las orejas.","Elige el color del lápiz y dibuja la cara donde quieras.","Arte en espuma"],next:["Estirar orejas","Dibujar la cara","Tomar foto"],again:"Retocar",retouch:["Ajusta la espuma sin borrar el dibujo.","Dibujar"]},tr:{title:"Köpük sanatı",ranks:["Efsanevi köpük ustası","Latte sanatçısı","Barista çırağı"],hint:["Kahveye basılı tutup köpükten kulaklar yap.","İğneyle köpüğü sürükleyip kulakları uzat.","Kalemin rengini seçip istediğin yere bir yüz çiz.","Köpük sanatı"],next:["Kulakları uzat","Yüz çiz","Fotoğraf çek"],again:"Düzenle",retouch:["Köpüğü düzelt. Çizimin kalır.","Çiz"]},"zh-CN":{title:"绵绵拿铁拉花",ranks:["传说中的奶泡艺术家","拿铁画师","奶泡学徒"],hint:["长按咖啡表面，先用蓬松的奶泡堆出耳朵","用拉花针拖动奶泡，把耳朵拉长","选好画笔颜色，想在哪儿画张脸都行","绵绵拿铁拉花"],next:["拉长耳朵","画张脸","完成并拍照"],again:"继续画",retouch:["用拉花针调整奶泡，保留画好的图案","继续画"]},"pt-BR":{title:"Arte na espuma",ranks:["Lenda da espuma","Artista do café","Aprendiz de barista"],hint:["Toque e segure no café para fazer orelhas de espuma.","Arraste a espuma com a agulha para esticar as orelhas.","Escolha a cor da caneta e desenhe a carinha onde quiser.","Arte na espuma"],next:["Esticar orelhas","Desenhar o rosto","Tirar foto"],again:"Retocar",retouch:["Modele a espuma sem apagar o desenho.","Desenhar"]},ru:{title:"Пенный латте-арт",ranks:["Легенда латте-арта","Художник на пенке","Начинающий бариста"],hint:["Нажми на кофе и удерживай, чтобы сделать ушки из пенки.","Потяни пенку иголкой, чтобы вытянуть ушки.","Выбери цвет ручки и нарисуй мордочку, где хочешь.","Пенный латте-арт"],next:["Вытянуть ушки","Нарисовать мордочку","Снять фото"],again:"Дорисовать",retouch:["Исправь пенку, сохранив рисунок.","Рисовать"]}};function b0(){return y0}function E0(){return{ja:{title:"お持ち帰りで。",ranks:["伝説のわたあめ職人","雲を包む職人","縁日の見習い"]},ko:{title:"포장해 주세요!",ranks:["전설의 솜사탕 장인","구름 포장 달인","솜사탕 견습생"]},en:{title:"Cotton Candy to Go",ranks:["Cotton candy legend","Cloud wrapper","Fairground rookie"]},fr:{title:"Barbe à papa à emporter",ranks:["Légende de la barbe à papa","Maître des nuages","Apprenti confiseur"]},it:{title:"Zucchero filato da asporto",ranks:["Leggenda dello zucchero filato","Artista delle nuvole","Apprendista"]},es:{title:"Algodón para llevar",ranks:["Leyenda del algodón","Artista de las nubes","Aprendiz de feria"]},de:{title:"Zuckerwatte zum Mitnehmen",ranks:["Zuckerwatte-Legende","Wolkenkünstler","Jahrmarkt-Lehrling"]},tr:{title:"Pamuk şeker paket olsun",ranks:["Pamuk şeker efsanesi","Bulut ustası","Lunapark çırağı"]},"zh-CN":{title:"棉花糖，打包！",ranks:["传奇棉花糖大师","云朵包装师","夜市小徒弟"]},"pt-BR":{title:"Algodão-doce para levar",ranks:["Lenda do algodão-doce","Artista das nuvens","Aprendiz da feira"]},ru:{title:"Вату с собой!",ranks:["Легенда сладкой ваты","Ловец облаков","Ученик кондитера"]}}}function vt(i,e,t,n){return{title:i,ranks:[e,t,n]}}const A0={ja:vt("パンダ弁当","伝説のキャラ弁職人","おかずの建築家","駆け出しの弁当職人"),en:vt("Panda Bento","Legendary Bento Artist","Lunchbox Architect","Picnic Picasso"),ko:vt("판다 도시락","전설의 도시락 장인","반찬 건축가","점심의 추상화가"),fr:vt("Bento panda","Légende du bento","Architecte du déjeuner","Artiste abstrait"),it:vt("Bento panda","Leggenda del bento","Architetto del pranzo","Artista astratto"),de:vt("Panda-Bento","Bento-Legende","Pausenbrot-Profi","Abstrakte Kunst"),es:vt("Bento panda","Leyenda del bento","Arquitecto del almuerzo","Artista abstracto"),tr:vt("Panda Bento","Efsane bento ustası","Yemek mimarı","Soyut ressam"),"zh-CN":vt("熊猫便当","传说中的便当大师","配菜建筑师","午餐抽象画家"),"pt-BR":vt("Bentô panda","Lenda do bentô","Arquiteto do almoço","Artista abstrato"),ru:vt("Бэнто с пандой","Легенда бэнто","Архитектор обеда","Абстракционист")},T0={ja:vt("もう一匹、入るよね？","伝説のちぎりパン職人","ふわもちパン職人","ぎゅうぎゅう動物園の園長"),en:vt("Room for One More?","Legendary Bun Baker","Pillow-Soft Baker","Keeper of the Bun Zoo"),ko:vt("한 마리 더 들어가겠지?","전설의 모닝빵 장인","폭신폭신 제빵사","빵 동물원 원장"),fr:vt("Encore une petite place ?","Légende de la brioche","Boulanger duveteux","Gardien du zoo"),it:vt("Ce ne sta un altro?","Leggenda del forno","Re dei panini","Custode dello zoo"),de:vt("Eins passt noch, oder?","Brötchenlegende","Meisterbäcker","Zoo-Leitung"),es:vt("¿Cabe uno más?","Leyenda de la panadería","Panadero de nubes","Guardián del zoo"),tr:vt("Bir tane daha sığar mı?","Efsane fırıncı","Pamuk ekmek ustası","Hayvanat bahçesi müdürü"),"zh-CN":vt("还能再挤一只吧？","传说中的面包大师","松软面包师","面包动物园园长"),"pt-BR":vt("Cabe mais um?","Lenda do pãozinho","Padeiro das nuvens","Diretor do zoológico"),ru:vt("Ещё один поместится?","Легенда выпечки","Мастер булочек","Директор зоопарка")},oc={ja:["8切れ、ちゃんとあるよ。","伝説のピザ泥棒","つまみ食いの名人","バレバレのつまみ食い犯","こっそり食べて8切れに。端から端へドラッグ","タップで食べる。ドラッグで寄せる","耳から切る。サラミは長押しで動く","端まで引くと切れるよ","ここに置く？","箱を閉じる","切れ","つまみ食い"],en:["Still Eight Slices!","Legendary Pizza Thief","Smooth Snacker","Caught Red-Handed","Sneak a bite. Keep 8 slices. Drag edge to edge","Tap to eat. Drag to hide the gap","Cut from crust. Hold to move toppings","Slice all the way across","Drop it here?","Close box"," slices","Eaten"],ko:["분명 여덟 조각인데?","전설의 피자 도둑","몰래 먹기 달인","딱 걸린 피자 도둑","몰래 먹고 8조각으로! 끝에서 끝까지 드래그","톡 눌러 먹고 드래그해서 붙여요","테두리에서 자르고 토핑은 꾹 눌러요","반대편 끝까지 그어 보세요","여기 둘까요?","상자 닫기","조각","몰래 먹은 양"],fr:["Encore huit parts !","As du chapardage","Petit malin","Pris la main dans le sac","Grignote en douce. Garde 8 parts. Glisse d’un bord à l’autre","Touche pour manger, glisse pour déplacer","Coupe du bord. Appui long sur le salami","Glisse jusqu’au bord","Poser ici ?","Fermer"," parts","Mangé"],it:["Sempre otto fette!","Ladro leggendario","Furbo","Beccato!","Ruba un morso ma lascia 8 fette. Taglia da bordo a bordo","Tocca per mangiare, trascina per spostare","Taglia dal bordo. Tieni il salame","Arriva fino al bordo","Qui?","Chiudi"," fette","Mangiato"],de:["Immer noch acht!","Legendärer Pizzadieb","Profi","Erwischt!","Nasche, aber lass 8 Stücke übrig. Von Rand zu Rand ziehen","Antippen zum Essen, ziehen zum Schieben","Vom Rand schneiden. Salami halten","Bis zum Rand ziehen","Hier?","Zu"," Stücke","Gegessen"],es:["¡Aún hay ocho!","Ladrón de leyenda","Ladrón experto","¡Te pillaron!","Roba un bocado y deja 8 trozos. Desliza de lado a lado","Toca para comer, arrastra para mover","Corta desde el borde. Mantén el salami","Llega hasta el borde","¿Aquí?","Cerrar"," trozos","Comido"],tr:["Hâlâ sekiz dilim!","Pizza efsanesi","Usta","Yakalandın","Gizlice ye ve 8 dilim bırak. Kenardan kenara sürükle","Yemek için dokun, taşımak için sürükle","Kenardan kes. Salamı basılı tut","Kenara kadar kes","Buraya mı?","Kapat"," dilim","Yenen"],"zh-CN":["明明还有八块！","传说中的披萨大盗","偷吃高手","当场被抓","偷吃后还要剩8块。从一边拖到另一边切开","点击偷吃，拖动拼好","从饼边切，长按挪动配料","拖到另一端","放这里？","盖盒","块","偷吃了"],"pt-BR":["Ainda tem oito!","Lenda da pizza","Mestre do furto","Flagra!","Belisque e deixe 8 fatias. Arraste de borda a borda","Toque para comer, arraste para mover","Corte da borda. Segure o salame","Corte até a borda","Aqui?","Fechar"," fatias","Comeu"],ru:["Всё ещё восемь!","Легенда пиццы","Умелец","Попался!","Поешьте тайком, оставьте 8 кусков. Режьте от края до края","Нажмите, чтобы съесть. Тяните кусок","Режьте с края. Зажмите колбасу","Режьте до края","Сюда?","Закрыть"," шт.","Съедено"]};function w0(){const i={};for(const e of Object.keys(oc)){const[t,n,a,r]=oc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const lc={ja:["無加工です。","伝説の釣果盛り師","港の大物ハンター","小アジの名人","頭や尾を外にドラッグして大物に","親指や背景もドラッグで戻せるよ","撮影","一番あやしい所をタップ！","答え合わせ","親指","灯台","手すり","左手","お見通し！","ここが怪しい"],en:["No Filter.","Legendary Fish Faker","Big Catch Artist","Minnow Angler","Drag the head or tail out to grow it","Drag the thumb or scenery back","Snap","Tap the most suspicious spot!","Reveal","Thumb","Lighthouse","Railing","Left hand","Caught!","Giveaway"],ko:["무보정입니다.","전설의 월척 조작가","월척 사냥꾼","전갱이 낚시꾼","머리나 꼬리를 밖으로 당겨 보세요","엄지나 배경도 끌어서 되돌려 보세요","찰칵","가장 수상한 곳을 톡!","정답 보기","엄지","등대","난간","왼손","딱 걸렸다!","수상한 곳"],fr:["Sans retouche.","Pro du trucage","Belle prise","Petit pêcheur","Étire la tête ou la queue","Redresse le pouce ou le décor","Photo","Touche la zone la plus suspecte","Révéler","Pouce","Phare","Rampe","Main","Trouvé !","Indice"],it:["Senza ritocchi.","Re del ritocco","Preda gigante","Pescatore","Trascina il muso o la coda","Sistema il pollice o lo sfondo","Scatta","Tocca il punto più sospetto","Svela","Pollice","Faro","Barra","Mano","Beccato!","Indizio"],de:["Ohne Filter.","Meister der Tricks","Großer Fang","Angler","Ziehe an Kopf oder Schwanz","Zieh Daumen oder Kulisse zurück","Foto","Tippe auf die auffälligste Stelle","Zeigen","Daumen","Turm","Geländer","Hand","Erwischt!","Indiz"],es:["Sin retoques.","Leyenda del retoque","Gran captura","Pescador","Estira la cabeza o la cola","Arrastra el pulgar o el fondo","Foto","Toca lo más sospechoso","Revelar","Pulgar","Faro","Baranda","Mano","¡Bien!","Pista"],tr:["Filtresiz.","Efsane Düzenleyici","Büyük Balık","Balıkçı","Başı veya kuyruğu çek","Başparmağı veya arka planı düzelt","Çek","En şüpheli yere dokun","Göster","Parmak","Fener","Korkuluk","El","Bildin!","İpucu"],"zh-CN":["真的没修图。","传说中的钓鱼大师","巨物猎手","小鱼钓手","向外拖鱼头或鱼尾，把鱼变大","拖动拇指或背景也可以修复","拍照","点一下最可疑的地方！","看答案","拇指","灯塔","栏杆","左手","答对了！","破绽"],"pt-BR":["Sem filtro.","Lenda da Edição","Grande Pesca","Pescador","Puxe a cabeça ou a cauda","Ajuste o polegar ou o fundo","Foto","Toque no ponto mais suspeito","Revelar","Polegar","Farol","Grade","Mão","Acertou!","Pista"],ru:["Без фильтров.","Легенда ретуши","Крупный улов","Рыболов","Тяни рыбу за голову или хвост","Поправь палец или фон","Снять","Где подвох? Коснись экрана","Ответ","Палец","Маяк","Перила","Рука","Верно!","Улика"]};function R0(){const i={};for(const e of Object.keys(lc)){const[t,n,a,r]=lc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const cc={ja:["月、もうちょい右。","伝説の月撮り師","波待ちの写真家","浜辺の見習い","月をドラッグして、ハートの中へ","海までついてきた！","撮影","ハートに満月","主役は漁船でした","波ごと一枚","海辺の記念写真","海をなぞると、船も動くよ"],en:["Moon, a Little Right!","Legendary Moon Catcher","Tide Photographer","Beach Rookie","Drag the moon into the heart","Here comes the sea!","Snap","A moon full of love","Photobombed by a boat!","Caught a wave","A night by the sea","Swipe the sea to move the boat"],ko:["달아, 조금만 오른쪽으로!","전설의 달빛 사진사","파도 사진가","바닷가 초보","달을 드래그해 하트 안에 넣어 봐요","바다까지 따라오네!","촬영","하트 속 보름달","주인공은 어선이었다","파도까지 한 컷","바닷가 기념사진","바다를 쓸면 배도 움직여요"],fr:["Lune, un peu à droite !","Légende lunaire","Photographe des marées","Débutant","Glisse la lune dans le cœur","La mer suit !","Photo","Pleine lune au cœur","La vedette, un bateau !","Sur la vague","Nuit en mer","Fais glisser la mer pour bouger le bateau"],it:["Luna, più a destra!","Leggenda lunare","Fotografo di mare","Principiante","Trascina la luna nel cuore","Arriva il mare!","Foto","Luna nel cuore","Una barca in foto!","Sulla cresta","Notte al mare","Scorri sul mare per muovere la barca"],de:["Mond, weiter rechts!","Mondlegende","Wellenfotograf","Strandneuling","Zieh den Mond ins Herz","Das Meer kommt!","Foto","Mond im Herzen","Das Boot im Bild!","Auf der Welle","Nacht am Meer","Wisch übers Meer, um das Boot zu bewegen"],es:["Luna, ¡a la derecha!","Leyenda lunar","Fotógrafo de mareas","Novato","Arrastra la luna al corazón","¡Viene el mar!","Foto","Luna en el corazón","¡Se coló un barco!","Sobre la ola","Noche en el mar","Desliza el mar para mover el barco"],tr:["Ay, biraz sağa!","Ay efsanesi","Dalga fotoğrafçısı","Acemi","Ayı kalbe sürükle","Deniz de geliyor!","Fotoğraf","Kalpteki ay","Tekne de karede!","Dalga anı","Deniz kıyısı","Tekne için denizi kaydır"],"zh-CN":["月亮，再往右一点！","传说中的拍月大师","追浪摄影师","海边学徒","拖动月亮，放进爱心里","海水也跟来了！","拍照","爱心里的满月","渔船抢镜！","抓拍浪花","海滨留念","划动海面，船也会跟着动"],"pt-BR":["Lua, mais à direita!","Lenda lunar","Fotógrafo de marés","Novato","Arraste a lua para o coração","Lá vem o mar!","Foto","Lua no coração","Um barco roubou a cena!","Na onda","Noite à beira-mar","Deslize no mar para mover o barco"],ru:["Луна, чуть правее!","Легенда Луны","Фотограф приливов","Новичок","Перетащите луну в сердце","А вот и волна!","Снять","Луна в сердце","Лодка попала в кадр!","На гребне","Ночь у моря","Проведи по морю, чтобы сдвинуть лодку"]};function C0(){const i={};for(const e of Object.keys(cc)){const[t,n,a,r]=cc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const uu={ja:{title:"マシュマロ、うまくやける？",ranks:["伝説のマシュマロ焼き師","こんがり職人","焚き火の見習い"],finish:"焼き上がり",turn:"串を回す",hint:"ドラッグで移動",shake:"左右にサッと振って火を消そう",extinguished:"消えた！",split:"割って中を見てみよう"},en:{title:"Can You Toast It Golden All Over?",ranks:["Legendary Marshmallow Roaster","Golden Toast Artisan","Campfire Apprentice"],finish:"Done toasting",turn:"Turn skewer",hint:"Drag to move the skewer.",shake:"Shake side to side to put it out!",extinguished:"Flame’s out!",split:"Let’s see the middle."},fr:{title:"Une guimauve dorée de tous les côtés ?",ranks:["Légende de la guimauve grillée","Artisan du doré","Apprenti du feu de camp"],finish:"C’est grillé",turn:"Tourner",hint:"Glisse pour déplacer la brochette.",shake:"Secoue de gauche à droite !",extinguished:"Flamme éteinte !",split:"Voyons l’intérieur."},it:{title:"Un marshmallow dorato da ogni lato?",ranks:["Maestro dei marshmallow","Artigiano della doratura","Apprendista del falò"],finish:"È pronto",turn:"Gira",hint:"Trascina per muovere lo spiedo.",shake:"Scuoti da un lato all’altro!",extinguished:"Fiamma spenta!",split:"Vediamo com’è dentro."},de:{title:"Wird dein Marshmallow rundum goldbraun?",ranks:["Marshmallow-Meister","Goldbraun-Profi","Lagerfeuer-Lehrling"],finish:"Fertig geröstet",turn:"Spieß drehen",hint:"Ziehe, um den Spieß zu bewegen.",shake:"Zum Löschen hin und her schütteln!",extinguished:"Flamme aus!",split:"Schauen wir hinein."},es:{title:"¿Puedes dorar una nube por todos lados?",ranks:["Leyenda de las nubes tostadas","Maestro del dorado","Aprendiz de fogata"],finish:"Ya está tostada",turn:"Girar",hint:"Arrastra para mover el pincho.",shake:"¡Sacude de lado a lado para apagarla!",extinguished:"¡Se apagó!",split:"Veamos el interior."},tr:{title:"Marshmallow’un her yanı kızaracak mı?",ranks:["Efsane Marshmallow Ustası","Altın Kızartma Ustası","Kamp Ateşi Çırağı"],finish:"Kızartmayı bitir",turn:"Şişi çevir",hint:"Şişi sürükleyerek hareket ettir.",shake:"Söndürmek için sağa sola salla!",extinguished:"Alev söndü!",split:"İçine bakalım."},"zh-CN":{title:"棉花糖能烤得四面金黄吗？",ranks:["传奇棉花糖烤手","金黄烤制师","篝火学徒"],finish:"烤好了",turn:"转动竹签",hint:"拖动竹签调整位置",shake:"左右快速晃动，把火甩灭！",extinguished:"火灭了！",split:"掰开看看里面"},ko:{title:"마시멜로를 골고루 노릇하게 구울 수 있을까?",ranks:["전설의 마시멜로 장인","노릇노릇 굽기 달인","모닥불 수습생"],finish:"다 구웠어요",turn:"꼬치 돌리기",hint:"드래그해서 꼬치를 옮겨요.",shake:"좌우로 재빨리 흔들어 불을 꺼요!",extinguished:"불이 꺼졌어요!",split:"반으로 갈라 속을 봐요."},"pt-BR":{title:"Dá para dourar todo o marshmallow?",ranks:["Lenda do Marshmallow","Mestre do Dourado","Aprendiz de Fogueira"],finish:"Está pronto",turn:"Girar espeto",hint:"Arraste para mover o espeto.",shake:"Sacuda de um lado para o outro!",extinguished:"Apagou!",split:"Vamos ver por dentro."},ru:{title:"Сможешь подрумянить маршмеллоу со всех сторон?",ranks:["Легендарный мастер маршмеллоу","Мастер золотистой корочки","Ученик у костра"],finish:"Готово",turn:"Повернуть",hint:"Перетаскивайте шпажку пальцем.",shake:"Быстро качните шпажку из стороны в сторону!",extinguished:"Огонь погас!",split:"Посмотрим, что внутри."}},P0={ja:{title:"お好み焼き、でかくしすぎた。",ranks:["伝説の大返し職人","鉄板の名人","屋台の見習い"],hints:["おたまを外に滑らせて、生地を好きな形に","両側のヘラを片方ずつ、生地の下に差し込もう","軽く持ち上げて、奥にシュッと払う","着地は……？","ソースの刷毛で好きなところを塗ろう","指でマヨを描いて仕上げよう"],buttons:["ヘラを差す","持ち上げる","差し直す","マヨをかける","いただきます"],shapes:["丸ごと一枚","二つ折り","まっぷたつ"]},en:{title:"I Made It Too Big to Flip",ranks:["Legendary Griddle Flipper","Griddle Ace","Food Stall Rookie"],hints:["Sweep the ladle outward to shape your pancake.","Slide each spatula under the pancake, one at a time.","Lift gently, then flick toward the far edge.","Will it land?","Brush the pancake with brown sauce.","Draw your own mayonnaise pattern."],buttons:["Get the spatulas","Lift it","Adjust spatulas","Add mayo","Serve it"],shapes:["One piece","Folded over","Split in two"]},fr:{title:"Trop grande pour la retourner ?",ranks:["Légende de la spatule","As de la plaque","Apprenti du stand"],hints:["Étale la pâte vers les bords avec la louche.","Glisse les spatules sous la galette, une à une.","Soulève puis donne un coup vers le fond.","Va-t-elle bien retomber ?","Badigeonne la galette de sauce.","Dessine avec la mayonnaise."],buttons:["Prendre les spatules","Soulever","Replacer","Ajouter la mayo","Servir"],shapes:["D’un seul morceau","Pliée en deux","En deux morceaux"]},it:{title:"Troppo grande da girare?",ranks:["Leggenda della piastra","Asso della spatola","Apprendista al chiosco"],hints:["Stendi la pastella verso i bordi con il mestolo.","Infila le spatole sotto la frittella, una alla volta.","Solleva, poi dai un colpo verso il fondo.","Come atterrerà?","Spennella la salsa sulla frittella.","Disegna con la maionese."],buttons:["Prendi le spatole","Solleva","Ripiazza","Aggiungi maionese","Servi"],shapes:["Tutta intera","Piegata in due","In due pezzi"]},de:{title:"Zu groß zum Wenden?",ranks:["Legende am Teppan","Wendeprofi","Imbisslehrling"],hints:["Streiche den Teig mit der Kelle nach außen.","Schiebe beide Wender einzeln unter den Fladen.","Hebe ihn an und schnippe ihn nach hinten.","Wie landet er wohl?","Bestreiche den Fladen mit Sauce.","Male mit Mayonnaise."],buttons:["Wender nehmen","Anheben","Neu ansetzen","Mayo dazu","Servieren"],shapes:["Am Stück","Zusammengeklappt","Zweigeteilt"]},es:{title:"¿Demasiado grande para voltearla?",ranks:["Leyenda de la plancha","As de la espátula","Aprendiz del puesto"],hints:["Extiende la masa hacia fuera con el cucharón.","Mete las dos espátulas debajo, una a una.","Levanta y desliza rápido hacia el fondo.","¿Cómo caerá?","Pinta la tortita con salsa.","Dibuja con la mayonesa."],buttons:["Tomar espátulas","Levantar","Recolocar","Añadir mayonesa","Servir"],shapes:["De una pieza","Doblada","Partida en dos"]},tr:{title:"Çevirmek için fazla mı büyük?",ranks:["Efsane Izgara Ustası","Spatula Ustası","Tezgâh Çırağı"],hints:["Hamuru kepçeyle dışa doğru yay.","Spatulaları birer birer altına kaydır.","Hafifçe kaldırıp ileri doğru savur.","Nasıl düşecek?","Üzerine sos sür.","Mayonezle desen çiz."],buttons:["Spatulaları al","Kaldır","Yeniden yerleştir","Mayonez ekle","Servis et"],shapes:["Tek parça","Katlandı","İkiye ayrıldı"]},"zh-CN":{title:"大阪烧，摊得太大了。",ranks:["传说中的翻饼大师","铁板高手","小摊学徒"],hints:["用勺子向外推，摊出喜欢的形状","把两把铲子从两侧分别插进饼底","轻轻抬起，再向前快速一甩","能稳稳落下吗？","用刷子在饼上涂酱汁","用蛋黄酱画出喜欢的花纹"],buttons:["拿起铲子","抬起来","调整铲子","挤蛋黄酱","上菜"],shapes:["完整一张","对折了","裂成两半"]},ko:{title:"오코노미야키를 너무 크게 부쳤다",ranks:["전설의 뒤집기 장인","철판의 달인","포장마차 견습생"],hints:["국자로 반죽을 바깥쪽으로 펴 보세요.","뒤집개를 하나씩 양옆에서 밀어 넣으세요.","살짝 들어 올렸다가 앞으로 휙 밀어 보세요.","잘 착지할까요?","솔로 소스를 발라 보세요.","마요네즈로 그림을 그려 보세요."],buttons:["뒤집개 잡기","들어 올리기","다시 끼우기","마요네즈 뿌리기","완성"],shapes:["통째로 한 장","반으로 접힘","두 동강"]},"pt-BR":{title:"Grande demais para virar?",ranks:["Lenda da Chapa","Mestre da Espátula","Aprendiz da Barraca"],hints:["Espalhe a massa para fora com a concha.","Encaixe uma espátula de cada lado, uma por vez.","Levante e dê um toque rápido para a frente.","Como vai cair?","Pincele o molho na panqueca.","Desenhe com maionese."],buttons:["Pegar espátulas","Levantar","Reposicionar","Colocar maionese","Servir"],shapes:["Inteira","Dobrada","Em dois pedaços"]},ru:{title:"Слишком большой, чтобы перевернуть?",ranks:["Легенда гриля","Мастер лопатки","Ученик повара"],hints:["Распредели тесто половником от центра к краям.","Подведи лопатки под блин по очереди.","Приподними и резко толкни к дальнему краю.","Как он приземлится?","Смажь блин соусом.","Нарисуй узор майонезом."],buttons:["Взять лопатки","Приподнять","Поправить","Добавить майонез","Подать"],shapes:["Целый","Сложился пополам","В двух частях"]}},L0={ja:{title:"テーブルクロス、抜けるよね？",ranks:["伝説のクロス引き師","食卓の手品師","見習いウェイター"],arrange:"棚から食器を並べよう。お皿の上にも重ねられるよ",arm:"布を引く",pull:"手前の布をつかんで、サッと引いて離そう",watch:"グラスが止まるまで……",saved:"残った食器"},en:{title:"Can You Pull the Tablecloth?",ranks:["Legendary Tablecloth Magician","Tableside Illusionist","Apprentice Waiter"],arrange:"Set the table from the shelf. Try stacking the dishes.",arm:"Pull the cloth",pull:"Grab the front hem, swipe out and release.",watch:"Wait for the last glass…",saved:"Still standing"},fr:{title:"Tu retires la nappe ?",ranks:["Légende du tour de nappe","Magicien de la table","Apprenti serveur"],arrange:"Prends la vaisselle sur l’étagère. Tu peux l’empiler.",arm:"Tirer la nappe",pull:"Saisis le bord, tire vers toi et lâche.",watch:"Le dernier verre oscille…",saved:"Encore debout"},it:{title:"Riesci a sfilare la tovaglia?",ranks:["Leggenda della tovaglia","Prestigiatore a tavola","Cameriere apprendista"],arrange:"Apparecchia dallo scaffale. Puoi impilare le stoviglie.",arm:"Sfila la tovaglia",pull:"Afferra il bordo, tira verso di te e lascia.",watch:"Occhio all’ultimo bicchiere…",saved:"Ancora in piedi"},de:{title:"Kriegst du die Tischdecke raus?",ranks:["Legende des Tischdeckentricks","Tischzauberer","Kellnerlehrling"],arrange:"Deck den Tisch vom Regal aus. Du kannst Geschirr stapeln.",arm:"Tuch ziehen",pull:"Greif den vorderen Saum, zieh und lass los.",watch:"Das letzte Glas wackelt noch…",saved:"Stehen geblieben"},es:{title:"¿Puedes sacar el mantel?",ranks:["Leyenda del mantel","Ilusionista de mesa","Aprendiz de camarero"],arrange:"Pon la mesa desde el estante. Puedes apilar la vajilla.",arm:"Tirar del mantel",pull:"Agarra el borde, tira hacia ti y suelta.",watch:"Esa última copa…",saved:"Siguen en pie"},tr:{title:"Masa örtüsünü çekebilir misin?",ranks:["Efsane Örtü Sihirbazı","Masa Sihirbazı","Çırak Garson"],arrange:"Raftan eşya alıp masayı kur. Tabakları üst üste koyabilirsin.",arm:"Örtüyü çek",pull:"Ön kenarı tut, kendine doğru çek ve bırak.",watch:"Son bardak hâlâ sallanıyor…",saved:"Ayakta kalan"},"zh-CN":{title:"能把桌布抽出来吗？",ranks:["传说中的抽桌布大师","餐桌魔术师","见习服务员"],arrange:"从架子上取餐具摆桌，也可以叠在盘子上。",arm:"抽桌布",pull:"抓住前面的布边，向外一抽再松手。",watch:"最后一个杯子还在晃……",saved:"站稳的餐具"},ko:{title:"식탁보, 뺄 수 있지?",ranks:["전설의 식탁보 마술사","식탁의 마술사","견습 웨이터"],arrange:"선반의 식기를 놓아 보세요. 접시 위에 쌓을 수도 있어요.",arm:"식탁보 당기기",pull:"앞쪽 끝을 잡고 몸 쪽으로 휙 당겨 놓으세요.",watch:"마지막 잔이 멈출 때까지…",saved:"남은 식기"},"pt-BR":{title:"Consegue puxar a toalha?",ranks:["Lenda do Truque da Toalha","Ilusionista da Mesa","Aprendiz de Garçom"],arrange:"Ponha a mesa com a louça da prateleira. Dá para empilhar.",arm:"Puxar a toalha",pull:"Segure a borda, puxe para você e solte.",watch:"O último copo ainda balança…",saved:"Ainda de pé"},ru:{title:"Сможешь выдернуть скатерть?",ranks:["Легенда трюка со скатертью","Застольный фокусник","Официант-ученик"],arrange:"Накрой стол посудой с полки. Её можно ставить друг на друга.",arm:"Потянуть скатерть",pull:"Схвати ближний край, потяни к себе и отпусти.",watch:"Последний бокал ещё качается…",saved:"Осталось стоять"}},D0={ja:{title:"そのぬいぐるみ、タグで取れる？",ranks:["伝説のタグ取り師","ぬいぐるみ救出職人","クレーン見習い"],aim:"ドラッグで爪を金色の輪に合わせ、離して下ろす",carry:"アームが落とし口へ戻っています",missed:"空振り！ 次はどの爪を通す？",slipped:"すべった！ 動いたぬいぐるみをもう一度",won:"景品ゲット！",hooked:"タグに爪が通った",gripped:"ボディをつかんだ",finish:"ここで終了",empty:"空振り"},en:{title:"Can You Hook the Plush Tag?",ranks:["Legendary Loop Catcher","Plush Wrangler","Claw Apprentice"],aim:"Drag a claw tip over a gold loop. Release to lower.",carry:"The claw is returning to the chute.",missed:"Missed! Which tip will you line up next?",slipped:"It slipped! Try its new position.",won:"Prize won!",hooked:"Hooked the tag",gripped:"Body grip",finish:"Finish here",empty:"Empty claw"},fr:{title:"Peux-tu attraper la boucle ?",ranks:["Légende du grappin","As des peluches","Apprenti du grappin"],aim:"Glisse une griffe sur un anneau doré, puis relâche.",carry:"La pince revient vers la trappe.",missed:"Raté ! Essaie avec une autre griffe.",slipped:"Elle a glissé ! Retente ta chance.",won:"Peluche gagnée !",hooked:"Boucle accrochée",gripped:"Corps saisi",finish:"Terminer ici",empty:"Pince vide"},it:{title:"Riesci ad agganciare il peluche?",ranks:["Leggenda del gancio","Asso dei peluche","Apprendista della gru"],aim:"Porta un artiglio su un anello dorato e rilascia.",carry:"La pinza sta tornando allo scivolo.",missed:"Mancato! Prova con un altro artiglio.",slipped:"È scivolato! Riprova nella nuova posizione.",won:"Premio vinto!",hooked:"Anello agganciato",gripped:"Presa sul corpo",finish:"Termina qui",empty:"Pinza vuota"},de:{title:"Angelst du das Plüschtier an der Schlaufe?",ranks:["Legende am Greifer","Plüschtier-Profi","Greiferlehrling"],aim:"Zieh eine Greiferspitze über eine goldene Schlaufe. Loslassen!",carry:"Der Greifer fährt zurück zum Ausgabeschacht.",missed:"Daneben! Versuch eine andere Spitze.",slipped:"Abgerutscht! Versuch es an der neuen Stelle.",won:"Preis gewonnen!",hooked:"Schlaufe erwischt",gripped:"Am Körper gepackt",finish:"Beenden",empty:"Leerer Greifer"},es:{title:"¿Puedes enganchar el peluche?",ranks:["Leyenda del gancho","As de los peluches","Aprendiz de grúa"],aim:"Arrastra una punta sobre un aro dorado y suelta.",carry:"La garra vuelve a la salida.",missed:"¡Fallaste! Prueba con otra punta.",slipped:"¡Se resbaló! Prueba donde ha caído.",won:"¡Premio conseguido!",hooked:"Aro enganchado",gripped:"Agarre del cuerpo",finish:"Terminar aquí",empty:"Garra vacía"},tr:{title:"Peluşu halkasından yakalar mısın?",ranks:["Efsane Halka Avcısı","Peluş Ustası","Pençe Çırağı"],aim:"Bir pençe ucunu altın halkanın üstüne sürükleyip bırak.",carry:"Pençe çıkışa dönüyor.",missed:"Iskaladın! Başka bir uçla dene.",slipped:"Kaydı! Yeni konumunda tekrar dene.",won:"Ödülü kazandın!",hooked:"Halka yakalandı",gripped:"Gövdeden tutuldu",finish:"Burada bitir",empty:"Boş pençe"},"zh-CN":{title:"能勾住玩偶的吊环吗？",ranks:["传说中的勾环大师","抓娃娃高手","抓娃娃学徒"],aim:"拖动爪尖对准金色吊环，松手下爪。",carry:"机械爪正在返回出口。",missed:"抓空了！换个爪尖试试？",slipped:"滑掉了！换个角度再来。",won:"抓到玩偶啦！",hooked:"勾住吊环",gripped:"抓住身体",finish:"结束挑战",empty:"抓空了"},ko:{title:"인형을 고리로 뽑을 수 있을까?",ranks:["전설의 고리 낚시꾼","인형뽑기 달인","집게 견습생"],aim:"집게 끝을 금색 고리에 맞추고 손을 떼세요.",carry:"집게가 배출구로 돌아가고 있어요.",missed:"빗나갔어! 다른 집게 끝을 노려볼까요?",slipped:"미끄러졌어! 옮겨 간 자리에서 다시 도전해요.",won:"인형 획득!",hooked:"고리를 걸었어요",gripped:"몸통을 잡았어요",finish:"여기서 마치기",empty:"빈 집게"},"pt-BR":{title:"Pega o bichinho pela alça?",ranks:["Lenda da Garra","Mestre dos Bichinhos","Aprendiz da Garra"],aim:"Arraste uma ponta até a argola dourada e solte.",carry:"A garra está voltando para a saída.",missed:"Errou! Tente outra ponta.",slipped:"Escapou! Tente na nova posição.",won:"Prêmio conquistado!",hooked:"Alça fisgada",gripped:"Pegou pelo corpo",finish:"Terminar aqui",empty:"Garra vazia"},ru:{title:"Подцепишь игрушку за петельку?",ranks:["Легенда ловли за петлю","Мастер мягких игрушек","Ученик крановщика"],aim:"Наведи зубец на золотую петлю и отпусти.",carry:"Клешня возвращается к лотку.",missed:"Мимо! Попробуй другим зубцом.",slipped:"Выскользнула! Попробуй ещё раз.",won:"Приз твой!",hooked:"Зацеп за петлю",gripped:"Захват за туловище",finish:"Закончить",empty:"Пустая клешня"}},ln=(i,e,t,n,a,r,s)=>({title:i,ranks:e,hint:t,shallow:n,deep:a,finish:r,longest:s}),I0={ja:ln("りんごの皮、どこまでつながる？",["伝説のりんご皮むき師","ひと巻きの達人","果物屋の見習い"],"横になぞってりんごを回す。指を上下すると刃の深さが変わるよ","刃が浮いてる。指を少し手前に","深く入った！　少し奥に戻そう","皮を並べる","最長"),en:ln("How Long Can You Peel an Apple?",["Legendary Apple Peeler","Ribbon Artist","Fruit Stand Rookie"],"Swipe sideways to turn the apple. Move up or down to set the blade depth.","The blade is skimming. Pull down a little.","Cutting deep! Ease the blade back up.","Lay out the peel","Longest"),fr:ln("Quelle longueur de pelure ?",["Légende de la pelure","Artiste du ruban","Apprenti fruitier"],"Glisse de côté pour tourner. Monte ou descends pour régler la lame.","La lame effleure la peau. Descends un peu.","Trop profond ! Remonte un peu.","Étaler la pelure","Record"),it:ln("Quanto è lunga la tua buccia?",["Leggenda delle mele","Artista del nastro","Apprendista fruttivendolo"],"Scorri di lato per girare. Muovi il dito in verticale per regolare la lama.","La lama sfiora la buccia. Scendi un po’.","Troppo a fondo! Risali un po’.","Stendi la buccia","Più lunga"),de:ln("Wie lang wird deine Apfelschale?",["Apfelschällegende","Schalenkünstler","Obststandlehrling"],"Wische seitlich zum Drehen. Hoch und runter ändert die Schnitttiefe.","Die Klinge streift die Schale. Zieh etwas nach unten.","Zu tief! Geh etwas nach oben.","Schale auslegen","Längste"),es:ln("¿Cuánto mide tu tira de manzana?",["Leyenda de la manzana","Artista de la espiral","Aprendiz de frutero"],"Desliza de lado para girar. Sube o baja el dedo para ajustar la cuchilla.","La hoja roza la piel. Baja un poco.","¡Muy profundo! Sube un poco.","Extender la piel","Más larga"),tr:ln("Elma kabuğun ne kadar uzun?",["Efsane Elma Soyucu","Şerit Ustası","Manav Çırağı"],"Elmayı çevirmek için yana kaydır. Bıçak derinliği için yukarı ya da aşağı kaydır.","Bıçak yüzeyde. Biraz aşağı çek.","Çok derin! Biraz yukarı çek.","Kabuğu ser","En uzun"),"zh-CN":ln("苹果皮能削多长？",["传说中的削皮大师","果皮艺术家","水果摊学徒"],"左右滑动转苹果，上下滑动调刀深。","刀刃擦过果皮，往下滑一点。","削深了！往上退一点。","摊开果皮","最长"),ko:ln("사과 껍질, 얼마나 길게 깎을까?",["전설의 사과 깎기 장인","껍질 리본 장인","과일 가게 견습생"],"옆으로 밀어 사과를 돌리고 위아래로 칼 깊이를 조절해요.","칼이 떠 있어요. 조금 아래로.","너무 깊어요! 조금 위로.","껍질 펼치기","최장"),"pt-BR":ln("Até onde vai a casca da maçã?",["Lenda da Maçã","Artista da Espiral","Aprendiz de Feira"],"Deslize de lado para girar. Suba ou desça o dedo para ajustar a lâmina.","A lâmina só roçou. Desça um pouco.","Fundo demais! Suba um pouco.","Estender a casca","Mais longa"),ru:ln("Какой длины получится кожура?",["Легенда яблочной кожуры","Мастер спирали","Ученик лавочника"],"Веди вбок, чтобы крутить яблоко. Вверх и вниз — глубина лезвия.","Лезвие скользит сверху. Потяни вниз.","Слишком глубоко! Подними лезвие.","Разложить кожуру","Длина")},cn=(i,e,t,n,a,r,s)=>({title:i,ranks:e,hint:t,wet:n,broken:a,finish:r,caught:s}),U0={ja:cn("金魚すくい、何匹いける？",["伝説の金魚すくい師","縁日の金魚名人","屋台の見習い"],"水を押してポイを沈め、金魚の下で指を離そう","紙がふやけてきた。そっと離そう","ポイが破れた！　お椀に何匹いるかな","お椀を見る","すくった金魚"),en:cn("How Many Goldfish Can You Scoop?",["Legendary Goldfish Scooper","Festival Net Ace","Festival Stall Rookie"],"Press to dip the paper net. Slide under a fish and let go to lift.","The paper is soaking through. Lift gently.","The paper tore! Check your bowl.","See my bowl","Goldfish caught"),fr:cn("Combien de poissons peux-tu attraper ?",["Légende du filet","As de la kermesse","Apprenti du stand"],"Appuie pour plonger le filet. Glisse sous un poisson et relâche.","Le papier se détrempe. Soulève doucement.","Le papier a craqué ! Regarde le bol.","Voir le bol","Poissons pris"),it:cn("Quanti pesci rossi riesci a prendere?",["Leggenda del retino","Asso della sagra","Apprendista dello stand"],"Premi per immergere il retino. Scorri sotto un pesce e rilascia.","La carta è fradicia. Solleva piano.","La carta si è rotta! Guarda nella ciotola.","Guarda la ciotola","Pesci presi"),de:cn("Wie viele Goldfische fängst du?",["Goldfischlegende","Jahrmarktsprofi","Standneuling"],"Drücke, um das Papiernetz einzutauchen. Unter einen Fisch schieben und loslassen.","Das Papier weicht durch. Hebe vorsichtig an.","Das Papier ist gerissen! Schau in die Schale.","Schale ansehen","Gefangene Fische"),es:cn("¿Cuántos peces puedes pescar?",["Leyenda de los peces","As de la feria","Aprendiz de puesto"],"Presiona para hundir la red. Deslízala bajo un pez y suelta.","El papel se está empapando. Levanta con cuidado.","¡Se rompió el papel! Mira el cuenco.","Ver mi cuenco","Peces atrapados"),tr:cn("Kaç Japon balığı yakalarsın?",["Efsane Balık Ustası","Panayır Ustası","Tezgâh Çırağı"],"Ağı batırmak için bas. Balığın altına kaydır ve kaldırmak için bırak.","Kâğıt su çekiyor. Yavaşça kaldır.","Kâğıt yırtıldı! Kâseye bak.","Kâseye bak","Yakalanan balık"),"zh-CN":cn("捞金鱼，能捞几条？",["传说中的捞鱼大师","庙会捞鱼高手","摊位学徒"],"按住让纸网下沉，滑到鱼身下再松手。","纸网湿透了，轻轻提起来。","纸网破了！看看碗里有几条。","看鱼碗","捞到的金鱼"),ko:cn("금붕어 몇 마리나 뜰 수 있을까?",["전설의 금붕어 장인","축제의 뜰채 달인","노점 견습생"],"눌러서 종이 뜰채를 담그고 물고기 밑에서 손을 떼세요.","종이가 젖었어요. 살짝 들어 올려요.","종이가 찢어졌어요! 그릇을 보세요.","그릇 보기","잡은 금붕어"),"pt-BR":cn("Quantos peixinhos você consegue pegar?",["Lenda dos Peixinhos","Ás da Festa","Aprendiz da Barraca"],"Pressione para mergulhar a rede. Deslize sob um peixe e solte.","O papel está encharcando. Levante devagar.","O papel rasgou! Confira a tigela.","Ver minha tigela","Peixes pegos"),ru:cn("Сколько золотых рыбок поймаешь?",["Легенда золотых рыбок","Мастер сачка","Новичок ярмарки"],"Нажми, чтобы опустить сачок. Подведи под рыбку и отпусти.","Бумага размокает. Поднимай осторожно.","Бумага порвалась! Загляни в миску.","Посмотреть улов","Поймано рыбок")};function un(i,e,t,n,a){return{title:i,ranks:e,hints:t,buttons:n,finishes:a}}const N0={ja:un("いちごに、チョコを落としてく。",["伝説のいちご職人","いちごのショコラティエ","見習いショコラティエ"],["いちごをチョコにくぐらせて、くるっとひと回し","手前の色を選んで、いちごに線やナッツをのせよう"],["お皿にのせる","できあがり"],["白チョコ","ルビーチョコ","ピスタチオ"]),en:un("A Strawberry in a Chocolate Bath",["Legendary Berry Dipper","Berry Chocolatier","Apprentice Dipper"],["Dip the berry in the bowl and swirl it through the chocolate.","Pick a topping along the front, then draw on the berry."],["Plate it","Serve"],["White chocolate","Ruby chocolate","Pistachio"]),fr:un("Une fraise au chocolat",["Légende de la fraise","Chocolatier des fraises","Apprenti chocolatier"],["Trempe la fraise et fais-la tourner dans le chocolat.","Choisis un nappage devant toi et décore la fraise."],["Dresser","Servir"],["Chocolat blanc","Chocolat rubis","Pistache"]),it:un("Una fragola nel cioccolato",["Leggenda delle fragole","Cioccolatiere delle fragole","Apprendista cioccolatiere"],["Immergi la fragola e falla girare nel cioccolato.","Scegli un ingrediente in basso e decora la fragola."],["Impiatta","Servi"],["Cioccolato bianco","Cioccolato ruby","Pistacchio"]),de:un("Erdbeere im Schokobad",["Legendäre Erdbeerkunst","Erdbeer-Chocolatier","Pralinenlehrling"],["Tauche die Erdbeere ein und ziehe Kreise in der Schokolade.","Wähle vorne eine Zutat und verziere die Erdbeere."],["Anrichten","Servieren"],["Weiße Schokolade","Rubinschokolade","Pistazie"]),es:un("Una fresa bañada en chocolate",["Leyenda de las fresas","Chocolatero de fresas","Aprendiz de chocolatero"],["Sumerge la fresa y gírala dentro del chocolate.","Elige un adorno de la fila inferior y decora la fresa."],["Emplatar","Servir"],["Chocolate blanco","Chocolate rubí","Pistacho"]),tr:un("Çikolataya Batırılmış Çilek",["Efsane Çilek Ustası","Çilek Çikolatacısı","Çikolatacı Çırağı"],["Çileği kaseye batırıp çikolatada döndür.","Önden bir süs seçip çileğin üzerine çiz."],["Tabağa al","Servis et"],["Beyaz çikolata","Yakut çikolata","Antep fıstığı"]),"zh-CN":un("给草莓淋上巧克力",["传奇草莓巧匠","草莓巧克力师","巧克力学徒"],["把草莓浸进巧克力里，轻轻打个圈。","选下方的配料，在草莓上画出花纹。"],["装盘","完成"],["白巧克力","红宝石巧克力","开心果"]),ko:un("딸기에 초콜릿을 입혀요",["전설의 딸기 장인","딸기 쇼콜라티에","견습 쇼콜라티에"],["딸기를 초콜릿에 담그고 빙글 돌려 보세요.","아래에서 토핑을 골라 딸기를 꾸며 보세요."],["접시에 담기","완성"],["화이트초콜릿","루비초콜릿","피스타치오"]),"pt-BR":un("Um morango no banho de chocolate",["Lenda dos morangos","Chocolatier de morangos","Aprendiz de chocolatier"],["Mergulhe o morango e gire no chocolate.","Escolha uma cobertura na frente e decore o morango."],["Empratar","Servir"],["Chocolate branco","Chocolate rubi","Pistache"]),ru:un("Клубника в шоколадной ванне",["Легендарный мастер клубники","Клубничный шоколатье","Ученик шоколатье"],["Окуни ягоду и покружи её в шоколаде.","Выбери посыпку в нижнем ряду и укрась ягоду."],["На тарелку","Подать"],["Белый шоколад","Рубиновый шоколад","Фисташки"])};function dn(i,e,t,n,a){return{title:i,ranks:e,hints:t,buttons:n,shapes:a}}const F0={ja:dn("砂のプリン、きれいに抜ける？",["伝説の砂プリン職人","浜辺の造形師","砂遊び見習い"],["左右の砂をすくって、バケツに落とそう","スコップの背で砂をまんべんなくポンポン","バケツをつかんで、画面の上へそっと引いて","手前の貝や旗を選んで、好きなところに飾ろう"],["砂をならす","ひっくり返す","飾る","できあがり"],["きれいに抜けた","波打つお城","ころんと砂山"]),en:dn("Can You Unmold the Sandcastle?",["Legendary Sand Sculptor","Shoreline Architect","Beach Apprentice"],["Scoop sand from either side and drop it into the pail.","Pat the sand all around with the back of the shovel.","Grab the bucket and slide slowly up the screen.","Choose a shell or flag in front and plant it on the beach."],["Pack the sand","Turn it over","Decorate","Finish"],["Clean mold","Wavy castle","Tumbled dune"]),fr:dn("Le château va-t-il tenir ?",["Légende du sable","Architecte de plage","Apprenti des dunes"],["Prends du sable de chaque côté et verse-le dans le seau.","Tasse partout avec le dos de la pelle.","Attrape le seau et glisse doucement vers le haut.","Choisis devant toi un coquillage ou un drapeau à planter."],["Tasser","Retourner","Décorer","Terminer"],["Moulage net","Château ondulé","Petite dune"]),it:dn("Il castello resterà in piedi?",["Leggenda della sabbia","Architetto di spiaggia","Apprendista delle dune"],["Raccogli la sabbia ai lati e versala nel secchiello.","Compatta tutta la sabbia col dorso della pala.","Afferra il secchio e fallo scorrere lentamente verso l’alto.","Scegli davanti una conchiglia o una bandiera e posizionala."],["Compatta","Capovolgi","Decora","Fine"],["Stampo perfetto","Castello ondulato","Duna crollata"]),de:dn("Hält die Sandburg?",["Sandburgenlegende","Strandbaumeister","Sandburgenlehrling"],["Schaufle Sand von den Seiten in den Eimer.","Klopfe den Sand rundherum mit dem Schaufelrücken fest.","Ziehe den Eimer langsam zum oberen Bildschirmrand.","Wähle vorne eine Muschel oder Fahne und platziere sie."],["Sand festklopfen","Umdrehen","Verzieren","Fertig"],["Saubere Form","Wellige Burg","Kleine Düne"]),es:dn("¿Aguantará el castillo de arena?",["Leyenda de la arena","Arquitecto de playa","Aprendiz de las dunas"],["Recoge arena de los lados y échala en el cubo.","Compacta toda la arena con el dorso de la pala.","Agarra el cubo y deslízalo despacio hacia arriba.","Elige una concha o bandera delante y colócala."],["Compactar","Voltear","Decorar","Terminar"],["Molde limpio","Castillo ondulado","Duna desmoronada"]),tr:dn("Kum Kalesi Ayakta Kalacak mı?",["Efsane Kum Heykeltıraşı","Kumsal Mimarı","Kum Çırağı"],["İki yandan kum alıp kovaya bırak.","Küreğin arkasıyla her tarafı bastır.","Kovayı tut ve ekranda yavaşça yukarı çek.","Önden bir kabuk veya bayrak seçip kuma yerleştir."],["Kumu sıkıştır","Ters çevir","Süsle","Bitir"],["Düzgün kalıp","Dalgalı kale","Küçük kumul"]),"zh-CN":dn("沙堡能完整脱模吗？",["传奇沙雕大师","海滩建筑师","沙雕学徒"],["从两边铲起沙子，放进桶里。","用铲背把每一处都拍实。","抓住桶，慢慢向屏幕上方提。","选前面的贝壳或小旗，放到喜欢的位置。"],["拍实沙子","翻转","装饰","完成"],["完整脱模","波浪沙堡","小小沙丘"]),ko:dn("모래성, 예쁘게 나올까?",["전설의 모래 조각가","해변의 건축가","모래성 견습생"],["양쪽에서 모래를 떠서 양동이에 넣으세요.","삽 뒷면으로 모래를 골고루 두드리세요.","양동이를 잡고 화면 위쪽으로 천천히 끌어 주세요.","앞쪽의 조개나 깃발을 골라 원하는 자리에 놓으세요."],["모래 다지기","뒤집기","꾸미기","완성"],["깔끔한 모래성","물결 모래성","작은 모래 언덕"]),"pt-BR":dn("O castelo de areia vai ficar em pé?",["Lenda da escultura em areia","Arquiteto da praia","Aprendiz das dunas"],["Pegue areia dos lados e despeje no balde.","Bata por toda parte com as costas da pá.","Segure o balde e arraste devagar para cima.","Escolha uma concha ou bandeira na frente e enfeite."],["Compactar","Virar","Decorar","Concluir"],["Molde perfeito","Castelo ondulado","Duna caída"]),ru:dn("Получится ли вынуть замок?",["Легенда песчаных замков","Пляжный архитектор","Ученик скульптора"],["Зачерпни песок по бокам и высыпь в ведро.","Утрамбуй весь песок тыльной стороной лопатки.","Возьми ведро и медленно потяни вверх по экрану.","Выбери внизу ракушку или флаг и укрась замок."],["Утрамбовать","Перевернуть","Украсить","Готово"],["Чёткая форма","Волнистый замок","Песчаная горка"])};function hn(i,e,t,n,a,r,s,o,u,l){return{title:i,ranks:e,pull:t,catch:n,turn:a,spike:r,big:s,small:o,base:u,missed:l}}const du={ja:hn("けん玉",["伝説のけん玉師","受け技の名手","けん玉見習い"],"押したまま振り上げる","指を滑らせて、皿かけん先で受ける","回す","けん先に刺さった！","大皿に乗った！","小皿に乗った！","中皿に乗った！","玉が落ちた"),en:hn("Kendama",["Kendama Legend","Kendama Ace","Kendama Rookie"],"Hold and flick up","Keep dragging to catch on a cup or spike","Turn","On the spike!","Big cup!","Small cup!","Base cup!","Dropped it"),fr:hn("Kendama",["Légende du kendama","As du kendama","Novice du kendama"],"Maintiens et donne un coup vers le haut","Continue à glisser pour rattraper la boule","Tourner","Sur la pointe !","Grande coupe !","Petite coupe !","Coupe du bas !","Boule tombée"),it:hn("Kendama",["Leggenda del kendama","Asso del kendama","Principiante del kendama"],"Tieni premuto e scatta verso l’alto","Continua a trascinare per prendere la sfera","Ruota","Sulla punta!","Coppa grande!","Coppa piccola!","Coppa di base!","Sfera caduta"),de:hn("Kendama",["Kendama-Legende","Kendama-Ass","Kendama-Neuling"],"Halten und nach oben schnellen","Ziehe weiter, um den Ball zu fangen","Drehen","Auf der Spitze!","Große Schale!","Kleine Schale!","Bodenschale!","Ball gefallen"),es:hn("Kendama",["Leyenda del kendama","As del kendama","Aprendiz de kendama"],"Mantén pulsado y desliza rápido hacia arriba","Sigue arrastrando para atrapar la bola","Girar","¡En la punta!","¡Copa grande!","¡Copa pequeña!","¡Copa inferior!","Se cayó la bola"),tr:hn("Kendama",["Efsane Kendama Ustası","Kendama Ustası","Kendama Çırağı"],"Basılı tut ve hızla yukarı kaydır","Topu yakalamak için sürüklemeye devam et","Döndür","Sivri uca oturdu!","Büyük kupa!","Küçük kupa!","Alt kupa!","Top düştü"),"zh-CN":hn("剑玉",["传奇剑玉师","剑玉高手","剑玉新手"],"按住并快速向上滑动","继续滑动，用皿或剑尖接球","旋转","刺中了剑尖！","接入大皿！","接入小皿！","接入中皿！","球掉了"),ko:hn("켄다마",["전설의 켄다마 장인","켄다마 달인","켄다마 초보"],"누른 채 위로 빠르게 밀기","계속 밀어서 접시나 검끝으로 받기","회전","검끝에 꽂혔다!","큰 접시!","작은 접시!","바닥 접시!","공을 놓쳤다"),"pt-BR":hn("Kendama",["Lenda do kendama","Craque do kendama","Aprendiz do kendama"],"Segure e deslize rápido para cima","Continue arrastando para pegar a bola","Girar","Na ponta!","Copo grande!","Copo pequeno!","Copo da base!","A bola caiu"),ru:hn("Кендама",["Легенда кендамы","Ас кендамы","Новичок кендамы"],"Держи и резко веди вверх","Продолжай вести, чтобы поймать шар","Вращать","На шипе!","Большая чаша!","Малая чаша!","Нижняя чаша!","Шар упал")},hu={ja:{title:"ドミノ、最後まで倒れる？",ranks:["伝説のドミノ設計師","連鎖の名人","ドミノ見習い"],draw:"赤いドミノからドラッグ。障害物をよけてベルまで",push:"最初の1枚を倒す",watch:"最後のベルまで届くかな……",fallen:"倒れたドミノ"},en:{title:"Will Every Domino Fall?",ranks:["Legendary Domino Architect","Chain Reaction Ace","Domino Apprentice"],draw:"Drag from red and go around the walls to the bell",push:"Tip the first tile",watch:"Will it reach the bell?",fallen:"Dominoes toppled"},fr:{title:"Tous les dominos tomberont-ils ?",ranks:["Architecte légendaire des dominos","As des cascades","Apprenti des dominos"],draw:"Pars du domino rouge et contourne les murs jusqu’à la cloche",push:"Pousser le premier domino",watch:"La cloche va-t-elle sonner ?",fallen:"Dominos tombés"},it:{title:"Cadrà anche l’ultimo domino?",ranks:["Architetto leggendario del domino","Asso delle reazioni a catena","Apprendista del domino"],draw:"Trascina dal domino rosso e aggira i muri fino alla campanella",push:"Spingi la prima tessera",watch:"Suonerà la campanella?",fallen:"Tessere cadute"},de:{title:"Fällt auch der letzte Domino?",ranks:["Legendärer Domino-Baumeister","Kettenreaktionsprofi","Domino-Lehrling"],draw:"Zieh vom roten Stein aus um die Wände bis zur Glocke",push:"Ersten Stein anstoßen",watch:"Klingelt die Glocke?",fallen:"Gefallene Steine"},es:{title:"¿Caerá hasta la última ficha?",ranks:["Leyenda del dominó","As de las reacciones en cadena","Aprendiz de dominó"],draw:"Arrastra desde la ficha roja y esquiva los muros hasta la campana",push:"Empujar la primera ficha",watch:"¿Sonará la campana?",fallen:"Fichas caídas"},tr:{title:"Son Domino da Devrilir mi?",ranks:["Efsane Domino Mimarı","Zincirleme Tepki Ustası","Domino Çırağı"],draw:"Kırmızı taştan sürükle, engelleri aşarak zile ulaş",push:"İlk taşı devir",watch:"Zile ulaşacak mı?",fallen:"Devrilen taşlar"},"zh-CN":{title:"多米诺，能倒到最后吗？",ranks:["传奇多米诺设计师","连锁高手","多米诺学徒"],draw:"从红色骨牌开始拖动，绕过挡板排到铃铛",push:"推倒第一张",watch:"能碰响铃铛吗？",fallen:"倒下的骨牌"},ko:{title:"도미노, 끝까지 쓰러질까?",ranks:["전설의 도미노 설계자","연쇄 반응의 달인","도미노 견습생"],draw:"빨간 도미노에서 시작해 벽을 피해 종까지 이어 보세요",push:"첫 도미노 밀기",watch:"마지막 종이 울릴까요?",fallen:"쓰러진 도미노"},"pt-BR":{title:"Até a última peça vai cair?",ranks:["Lenda do dominó","Mestre das reações em cadeia","Aprendiz de dominó"],draw:"Arraste da peça vermelha e contorne as paredes até o sino",push:"Derrubar a primeira peça",watch:"Será que o sino vai tocar?",fallen:"Peças derrubadas"},ru:{title:"Упадёт ли последнее домино?",ranks:["Легендарный архитектор домино","Мастер цепной реакции","Ученик домино"],draw:"Веди от красной костяшки в обход стенок до колокольчика",push:"Толкнуть первую",watch:"Зазвенит ли колокольчик?",fallen:"Упало костяшек"}},k0={ja:["段差ドミノ","赤からドラッグ。坂をつないで金の印とベルへ","金の印"],en:["Downhill Dominoes","Drag from red down the ramps. Hit the gold marks and the bell","Gold marks"],fr:["Dominos en descente","Pars du domino rouge. Suis les rampes vers les marques dorées et la cloche","Marques dorées"],it:["Domino in discesa","Parti dal domino rosso e segui le rampe verso i dischi dorati e la campanella","Dischi dorati"],de:["Domino bergab","Zieh vom roten Stein aus über die Rampen zu den Goldmarken und zur Glocke","Goldmarken"],es:["Dominó cuesta abajo","Arrastra desde la ficha roja por las rampas hasta las marcas doradas y la campana","Marcas doradas"],tr:["Yokuş aşağı domino","Kırmızı taştan başlayıp rampalardan altın işaretlere ve zile uzan","Altın işaretler"],"zh-CN":["下坡骨牌","从红色骨牌开始，沿斜坡连接金色圆标和铃铛","金色圆标"],ko:["계단 도미노","빨간 도미노에서 시작해 경사로를 따라 금색 표식과 종까지 이어 보세요","금색 표식"],"pt-BR":["Dominó ladeira abaixo","Arraste da peça vermelha pelas rampas até as marcas douradas e o sino","Marcas douradas"],ru:["Домино с горки","Веди от красной костяшки по спускам к золотым меткам и колокольчику","Золотые метки"]},O0=Object.fromEntries(Object.entries(k0).map(([i,[e,t,n]])=>[i,{...hu[i],title:e,draw:t,medals:n}])),fu=["tako-turn","cookie-cut","popcorn-catch","paper-glider","shaved-ice","eraser-sumo","sparkler-drop"],uc={ja:["たこ焼き、まん丸に返せる？","クッキー、何枚抜ける？","ポップコーン、全部キャッチできる？","紙飛行機、輪をくぐれる？","かき氷、どこまで盛れる？","消しゴム相撲","線香花火、火玉を落とさずに"],en:["Takoyaki Turn","Cookie Cutter","Catch Every Popcorn?","Paper Plane Through the Hoops?","How High Can You Pile Shaved Ice?","Eraser Sumo","Keep the Sparkler Glowing"],fr:["Retourne les takoyaki","Emporte-pièces","Attrape tout le popcorn","Avion en papier","Glace pilée","Sumo des gommes","Fleur de feu"],it:["Gira i takoyaki","Formine per biscotti","Prendi tutti i popcorn","Aereo di carta","Montagna di ghiaccio","Sumo delle gomme","Scintilla estiva"],de:["Takoyaki wenden","Plätzchen ausstechen","Fang das Popcorn","Papierflieger durch die Ringe","Berg aus Schabeis","Radiergummi-Sumo","Eine Sommerwunderkerze"],es:["Voltea los takoyaki","Corta las galletas","Atrapa las palomitas","Avión de papel","Montaña de hielo raspado","Sumo de gomas","Enciende el verano"],tr:["Takoyakiyi çevir","Kurabiye kalıbı","Patlamış mısırı yakala","Kâğıt uçak","Buz dağı","Silgi sumosu","Yaz kıvılcımı"],"zh-CN":["章鱼烧翻面","饼干模具","接住爆米花","纸飞机穿圆环","刨冰能堆多高？","橡皮相扑","线香花火"],ko:["타코야키 뒤집기","쿠키 모양 찍기","팝콘을 받아라","종이비행기 고리 통과","빙수 쌓기","지우개 스모","여름의 선향불꽃"],"pt-BR":["Vire os takoyakis","Corte os biscoitos","Pegue a pipoca","Avião de papel","Montanha de gelo raspado","Sumô de borrachas","Faísca de verão"],ru:["Переверни такояки","Формочки для печенья","Поймай попкорн","Бумажный самолётик","Гора ледяной стружки","Сумо ластиков","Летняя искра"]},z0={ja:[["伝説のたこ焼き職人","屋台の名人","たこ焼き見習い"],["伝説の型抜き職人","生地のやりくり上手","クッキー見習い"],["伝説のポップコーン受け師","ボウルの名人","ポップコーン見習い"],["伝説の紙飛行士","輪くぐりの名人","紙飛行機見習い"],["伝説のかき氷職人","山盛りの名人","かき氷見習い"],["消しゴム相撲の横綱","机上の勝負師","消しゴム新弟子"],["伝説の花火守り","火玉の名手","花火見習い"]],en:[["Takoyaki Legend","Street Stall Ace","Takoyaki Rookie"],["Cookie Cutter Legend","Dough Packing Pro","Baking Rookie"],["Popcorn Legend","Bowl Catch Ace","Popcorn Rookie"],["Paper Flight Legend","Hoop Flying Ace","Glider Rookie"],["Shaved Ice Legend","Mountain Maker","Shaved Ice Rookie"],["Eraser Sumo Champion","Desk Duelist","Eraser Rookie"],["Sparkler Legend","Keeper of the Ember","Sparkler Rookie"]]},B0={fr:["Légende","Virtuose","En apprentissage"],it:["Leggenda","Asso","Apprendista"],de:["Legende","Ass","Neuling"],es:["Leyenda","As","Aprendiz"],tr:["Efsane","Usta","Çaylak"],"zh-CN":["传奇","高手","新手"],ko:["전설","달인","초보"],"pt-BR":["Lenda","Craque","Aprendiz"],ru:["Легенда","Мастер","Новичок"]};function ci(i){const e=fu.indexOf(i);function t(n){const a=n==="ja"||n==="en"?z0[n][e]:B0[n];return{title:uc[n][e],ranks:a}}return Object.fromEntries(Object.keys(uc).map(n=>[n,t(n)]))}const pu=["snowball-run","cake-thirds","chimney-toss"],dc={ja:[["雪玉、どこまで大きくなる？","伝説の雪だるまさらい","雪山の転がし屋","雪玉見習い"],["ケーキ、ぴったり3等分？","伝説の三等分職人","おやつの分配係","大きいのは僕の分"],["煙突にプレゼント、入る？","伝説の配達サンタ","屋根の上の名投手","サンタ見習い"]],en:[["How Big Can You Roll It?","Snowball Legend","Snow Roller","First Snow"],["Three Equal Slices?","Master of Thirds","Cake Carver","Big Slice for Me"],["Down the Chimney!","Legendary Santa","Rooftop Ace","Santa in Training"]],ko:[["눈덩이, 어디까지 커질까?","전설의 눈사람 수집가","눈 굴리기 고수","첫눈 새내기"],["케이크, 딱 3등분 가능?","전설의 3등분 장인","케이크 나누기 고수","큰 조각은 내 거"],["굴뚝에 선물 넣기","전설의 산타","지붕 위의 명사수","산타 수습생"]],fr:[["Boule de neige géante","Légende des neiges","As de la glisse","Premiers flocons"],["Trois parts égales ?","Maître des tiers","As du gâteau","La grosse part pour moi"],["Cadeaux dans la cheminée","Père Noël légendaire","As des toits","Apprenti du Père Noël"]],it:[["Palla di neve gigante","Leggenda della neve","Asso della neve","Prima neve"],["Tre fette uguali?","Maestro dei terzi","Asso della torta","La più grande è mia"],["Regali nel camino","Babbo Natale leggendario","Asso dei tetti","Babbo Natale alle prime armi"]],de:[["Riesenschneeball","Schneelegende","Schneeprofi","Erster Schnee"],["Drei gleiche Stücke?","Drittelmeister","Tortenprofi","Das größte für mich"],["Ab in den Kamin","Weihnachtslegende","Dachprofi","Weihnachtslehrling"]],es:[["Bola de nieve gigante","Leyenda de la nieve","As de la nieve","Primera nevada"],["¿Tres porciones iguales?","Leyenda de los tercios","As del pastel","La grande para mí"],["Regalos por la chimenea","Papá Noel legendario","As de los tejados","Aprendiz de Papá Noel"]],tr:[["Dev kartopu","Kar efsanesi","Kar ustası","İlk kar"],["Üç eşit dilim mi?","Dilim efsanesi","Pasta ustası","Büyüğü benim"],["Bacaya hediye at","Efsane Noel Baba","Çatı ustası","Acemi Noel Baba"]],"zh-CN":[["雪球能滚多大？","传说中的雪人收藏家","滚球高手","雪球新手"],["蛋糕能平分三份吗？","传说中的三等分大师","切蛋糕高手","大块归我"],["把礼物投进烟囱","传说中的圣诞老人","屋顶神投手","实习圣诞老人"]],"pt-BR":[["Bola de neve gigante","Lenda da neve","Craque da neve","Primeira neve"],["Três fatias iguais?","Mestre das fatias","Craque do bolo","A maior é minha"],["Presentes na chaminé","Papai Noel lendário","Craque dos telhados","Papai Noel aprendiz"]],ru:[["Огромный снежный ком","Снежная легенда","Мастер снега","Первый снег"],["Три равных куска?","Мастер равных долей","Знаток тортов","Большой кусок мне"],["Подарок в дымоход","Легендарный Санта","Снайпер крыш","Санта-стажёр"]]};function cs(i){const e=pu.indexOf(i),t={};for(const n of Object.keys(dc)){const[a,...r]=dc[n][e];t[n]={title:a,ranks:r}}return t}const hc={ja:["前髪、ちょっとだけね","伝説の犬の美容師","街の人気トリマー","見習いトリマー","前髪をドラッグして切ろう","鼻で角度調整。飾りもドラッグ","撮影","前髪のすき間から","切りすぎちゃった","ななめバング","視界良好！"],en:["Just a Little Trim","Legendary Dog Stylist","Top Dog Groomer","Groomer in Training","Drag across the bangs to trim","Drag the nose to tilt, or add clips","Photo","Still hiding","A little too short","Side swept","I can see!"],ko:["앞머리만 살짝!","전설의 애견 미용사","인기 만점 미용사","초보 미용사","앞머리를 드래그해서 잘라 주세요","코를 끌어 각도를 바꾸거나 핀을 꽂아 봐요","사진 찍기","앞머리 사이로 빼꼼","너무 짧아졌어요","사선 앞머리","잘 보여요!"],fr:["Juste la frange","As du toilettage","Pro du toilettage","Apprenti toiletteur","Glisse pour couper la frange","Glisse la truffe pour incliner la tête","Photo","Yeux cachés","Trop court !","En biais","Je vois !"],it:["Solo la frangia","Toelettatore mitico","Maestro di stile","Apprendista","Trascina per tagliare la frangia","Trascina il naso per inclinare la testa","Foto","Occhi nascosti","Troppo corto","Di lato","Ci vedo!"],de:["Nur die Spitzen","Legende im Hundesalon","Hundefrisör-Profi","Azubi im Hundesalon","Zum Schneiden über den Pony ziehen","Zieh an der Nase, um den Kopf zu neigen","Foto","Augen versteckt","Zu kurz!","Schräger Pony","Ich sehe!"],es:["Solo las puntas","Leyenda del peinado","Estilista canino","Aprendiz","Desliza para cortar el flequillo","Arrastra la nariz para ladear la cabeza","Foto","Ojos ocultos","¡Muy corto!","De lado","¡Ya veo!"],tr:["Sadece perçem","Efsane kuaför","Usta kuaför","Çırak","Perçemi kesmek için sürükle","Başı eğmek için burnu sürükle","Fotoğraf","Gözler kapalı","Çok kısa","Yana taralı","Görüyorum!"],"zh-CN":["刘海只剪一点点","传说中的宠物美容师","人气美容师","实习美容师","在刘海上拖动剪发","拖动鼻子让小狗歪头","拍照","还是看不见","剪太短啦","斜刘海","看清啦！"],"pt-BR":["Só as pontinhas","Lenda da tosa","Mestre da tosa","Aprendiz","Arraste para cortar a franja","Arraste o focinho para inclinar a cabeça","Foto","Olhos cobertos","Curto demais","De lado","Já vejo!"],ru:["Только чёлку","Легенда груминга","Мастер груминга","Ученик","Проведи по чёлке, чтобы подстричь","Потяни за нос, чтобы наклонить голову","Фото","Глаза скрыты","Коротковато","Набок","Я вижу!"]};function G0(){const i={};for(const e of Object.keys(hc)){const[t,n,a,r]=hc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const fc={ja:["ケチャップ、出ないんだけど。","伝説のオムライス絵師","洋食屋の画伯","見習い絵師","ドラッグで描こう。野菜も動くよ","詰まったら、指を離す？","撮影","できあがり！","今、出るんかい","お皿もキャンバス","ケチャップたっぷり"],en:["Ketchup, Please Come Out!","Legendary Omelet Artist","Diner Artist","Sauce Rookie","Drag to draw or move the veggies","Stuck. Let go or squeeze?","Photo","Served!","Now it comes out!","Painted the plate, too","Extra ketchup"],ko:["케첩이 안 나오는데?","전설의 오므라이스 화가","경양식집 화가","초보 화가","드래그해서 그리고 채소도 옮겨 봐요","막혔다! 손을 뗄까?","사진 찍기","완성!","왜 지금 나와!","접시까지 캔버스","케첩 듬뿍"],fr:["Le ketchup est coincé !","Artiste de légende","Artiste du bistrot","Apprenti","Glisse pour dessiner ou déplacer les légumes","Ça coince. Lâcher ?","Photo","À table !","Tout d’un coup !","Même sur l’assiette","Extra ketchup"],it:["Il ketchup non esce!","Artista leggendario","Artista del bistrot","Apprendista","Trascina per disegnare o spostare le verdure","Si è bloccato. Lasci?","Foto","A tavola!","Tutto insieme!","Anche sul piatto","Tanto ketchup"],de:["Der Ketchup klemmt!","Legendärer Koch","Küchenkünstler","Lehrling","Zum Malen oder Verschieben ziehen","Verstopft. Loslassen?","Foto","Fertig!","Jetzt kommt alles!","Auch auf dem Teller","Extra Ketchup"],es:["¡No sale el kétchup!","Artista legendario","Artista del café","Aprendiz","Arrastra para dibujar o mover verduras","Se atascó. ¿Sueltas?","Foto","¡Listo!","¡Ahora sí sale!","Hasta en el plato","Mucho kétchup"],tr:["Ketçap akmıyor!","Efsane ressam","Mutfak sanatçısı","Çırak","Çizmek veya sebzeleri taşımak için sürükle","Tıkandı. Bıraksak mı?","Fotoğraf","Hazır!","Şimdi mi aktı!","Tabakta da sanat","Bol ketçap"],"zh-CN":["番茄酱挤不出来！","传说中的蛋包饭画师","餐厅画家","见习画师","拖动画画，也能移动蔬菜","堵住了！要松手吗？","拍照","完成！","偏偏这时喷出来","盘子也是画布","满满番茄酱"],"pt-BR":["O ketchup não sai!","Artista lendário","Artista do café","Aprendiz","Arraste para desenhar ou mover os legumes","Entupiu. Vai soltar?","Foto","Pronto!","Justo agora!","Até no prato","Muito ketchup"],ru:["Кетчуп не идёт!","Легенда кухни","Художник в кафе","Новичок","Рисуйте или двигайте овощи пальцем","Застряло. Отпустить?","Фото","Готово!","Вот и брызнуло!","Даже на тарелке","Много кетчупа"]};function V0(){const i={};for(const e of Object.keys(fc)){const[t,n,a,r]=fc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const pc={ja:["ねこ鍋、何匹入る？","伝説のねこ鍋師","すきまの達人","ねこのお布団係","下の猫を鍋にドラッグして離そう","寝てる子もドラッグで動かせるよ","ここで撮る","鍋の中に @ 匹"],en:["How Many Cats Fit?","Cat Cuddling Legend","Master of Snug Fits","Cat Bed Maker","Drag the cat into the pot and let go","You can move sleeping cats too","Take photo","Cats in the pot · @"],ko:["냄비에 고양이 몇 마리?","전설의 고양이 집사","빈틈의 달인","고양이 이불 담당","아래 고양이를 냄비로 끌어다 놓으세요","자는 고양이도 옮길 수 있어요","사진 찍기","냄비 안에 @마리"],fr:["Ça rentre, les chats ?","Légende des câlins","As du rangement","Gardien des chats","Glisse le chat dans le plat et lâche","Tu peux déplacer les chats endormis","Photo","Chats dans le plat · @"],it:["Quanti gatti ci stanno?","Leggenda delle fusa","Asso degli incastri","Gattaro","Trascina il gatto nella pentola e lascia","Puoi spostare anche chi dorme","Scatta","Gatti nella pentola · @"],de:["Wie viele Katzen passen?","Kuschellegende","Platzwunder","Katzenhüter","Zieh die Katze in den Topf und lass los","Du kannst schlafende Katzen bewegen","Foto","Katzen im Topf · @"],es:["¿Cuántos gatos caben?","Leyenda de los mimos","As del espacio","Cuidador de gatos","Arrastra el gato a la olla y suéltalo","Puedes mover a los que duermen","Foto","Gatos en la olla · @"],tr:["Kaç kedi sığar?","Mırıltı efsanesi","Yer açma ustası","Kedi bakıcısı","Kediyi tencereye sürükleyip bırak","Uyuyanları da taşıyabilirsin","Fotoğraf","Tencerede @ kedi"],"zh-CN":["猫锅能装几只？","传说中的猫锅大师","空间达人","猫咪饲养员","把下方的猫咪拖到锅里松手","睡着的小猫也能移动哦","拍照","锅里有 @ 只猫"],"pt-BR":["Quantos gatos cabem?","Lenda do ronrom","Mestre do espaço","Babá de gatos","Arraste o gato até a panela e solte","Pode mover os que estão dormindo","Tirar foto","Gatos na panela · @"],ru:["Сколько котов влезет?","Легенда мурчания","Мастер уюта","Няня котов","Перетащи котика в горшок и отпусти","Спящих тоже можно двигать","Снять","Котов в горшке · @"]};function H0(){const i={};for(const e of Object.keys(pc)){const[t,n,a,r]=pc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const mc={ja:["ペンギンカーリング","伝説の氷上滑走師","氷の読み手","ひよっこスイーパー","赤い子を的へドラッグして離そう","左右にこすると、もっと滑るよ","的の中に赤い子 @ 羽","次の赤い子も的の中へ"],en:["Penguin Curling","Ice Rink Legend","Master Sweeper","Rookie on Ice","Drag the red penguin toward the rings and release","Rub side to side to slide farther","@ reds in the rings","Slide the next red into the rings"],ko:["펭귄 컬링","전설의 빙판술사","얼음판의 달인","초보 스위퍼","빨간 펭귄을 표적 쪽으로 밀고 놓으세요","좌우로 문지르면 더 멀리 가요","표적 안의 빨간 펭귄 @마리","다음 빨간 펭귄도 원 안으로 밀어 보세요"],fr:["Curling des manchots","Légende de la glace","As du balayage","Petit manchot","Glisse le rouge vers la cible et lâche","Frotte de gauche à droite pour aller plus loin","@ rouges dans la cible","Fais glisser le rouge suivant dans la cible"],de:["Pinguin-Curling","Eislegende","Wischprofi","Küken auf Eis","Zieh den Roten zum Ziel und lass los","Wische hin und her für mehr Schwung","Rot im Ziel · @","Schieb den nächsten Roten ins Ziel"],it:["Curling dei pinguini","Leggenda del ghiaccio","Asso della scopa","Principiante","Trascina il rosso verso il centro e lascia","Strofina a destra e sinistra per andare oltre","Rossi a bersaglio · @","Spingi il prossimo rosso nei cerchi"],es:["Curling de pingüinos","Leyenda del hielo","As de la escoba","Polluelo","Arrastra el rojo hacia el blanco y suelta","Frota de lado a lado para llegar más lejos","Rojos en la diana · @","Lanza otro rojo a los círculos"],tr:["Penguen Körlingi","Buz Efsanesi","Süpürge Ustası","Acemi Penguen","Kırmızı pengueni hedefe sürükle ve bırak","Daha uzağa kaymak için sağa sola sürt","Hedefte @ kırmızı","Sıradaki kırmızıyı halkaya kaydır"],"zh-CN":["企鹅冰壶","传说中的冰上大师","扫冰高手","冰上新手","向靶心拖动红企鹅，松手发射","左右擦冰，滑得更远","圈内有 @ 只红企鹅","把下一只红企鹅也送进圈里"],"pt-BR":["Curling de pinguins","Lenda do gelo","Mestre da vassoura","Novato no gelo","Arraste o vermelho até o alvo e solte","Esfregue de lado a lado para ir mais longe","Vermelhos no alvo · @","Deslize o próximo vermelho até o alvo"],ru:["Кёрлинг пингвинов","Легенда льда","Мастер щётки","Птенец","Тяни красного к мишени и отпусти","Три лёд из стороны в сторону для разгона","Красных в круге · @","Отправь следующего красного в круг"]};function W0(){const i={};for(const e of Object.keys(mc)){const[t,n,a,r]=mc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const gc={ja:["だるま、上だけ残せる？","伝説のだるま落とし師","木槌の達人","だるま転がし師","抜きたい段を横にドラッグして離そう","上下で高さを調整。離すと打つよ","抜いた段"],en:["Keep Daruma Standing","Daruma Legend","Mallet Maestro","Daruma Tumbler","Drag a block sideways and let go","Aim up or down. Release to strike.","Blocks out"],ko:["다루마만 남길 수 있어?","전설의 다루마 장인","나무망치의 달인","다루마 굴리기 선수","뺄 블록을 옆으로 드래그하고 놓으세요","높이를 맞추고 놓으면 쳐요","빼낸 블록"],fr:["Debout, Daruma !","As du Daruma","Maître du maillet","Roi des roulades","Tire un bloc sur le côté et lâche","Ajuste la hauteur et lâche pour frapper","Blocs retirés"],it:["Daruma in piedi","Leggenda Daruma","Maestro del martello","Acrobata","Trascina un blocco di lato e lascia","Regola l’altezza e lascia per colpire","Blocchi tolti"],de:["Bleib stehen, Daruma!","Daruma-Legende","Hammerprofi","Purzelmeister","Zieh einen Block zur Seite und lass los","Höhe wählen, zum Schlagen loslassen","Entfernt"],es:["¡De pie, Daruma!","Leyenda del Daruma","As del mazo","Acróbata","Arrastra un bloque de lado y suelta","Ajusta la altura y suelta para golpear","Bloques fuera"],tr:["Düşme Daruma!","Daruma efsanesi","Tokmak ustası","Yuvarlanma ustası","Bir bloğu yana sürükle ve bırak","Yüksekliği ayarla ve vurmak için bırak","Çıkan bloklar"],"zh-CN":["只留下达摩？","传说中的达摩大师","木槌高手","达摩翻滚家","横向拖动想打出的木块再松手","上下调整高度，松手敲击","击出的木块"],"pt-BR":["Fique de pé, Daruma!","Lenda do Daruma","Mestre da marreta","Acrobata","Arraste o bloco para o lado e solte","Ajuste a altura e solte para bater","Blocos retirados"],ru:["Устой, Дарума!","Легенда Дарумы","Мастер молотка","Акробат","Потяни блок вбок и отпусти","Выбери высоту и отпусти, чтобы ударить","Выбито"]};function X0(){const i={};for(const e of Object.keys(gc)){const[t,n,a,r]=gc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const _c={ja:["ツリー、倒さず飾れる？","伝説のツリー職人","飾り付けの達人","うっかりサンタ","下の飾りを枝の金の輪までドラッグ","掛けた飾りも動かせるよ","ここで撮る","残った飾り"],en:["Can You Balance the Tree?","Tree Whisperer","Holiday Stylist","Oops, Santa!","Drag an ornament to a gold ring","You can move ornaments you hung, too","Take photo","Still hanging"],ko:["트리, 안 넘어지게 꾸밀 수 있어?","전설의 트리 장인","장식의 달인","덜렁이 산타","아래 장식을 금색 고리까지 드래그하세요","걸어 둔 장식도 옮길 수 있어요","사진 찍기","남은 장식"],fr:["Le sapin tiendra ?","As du sapin","Artiste de Noël","Père Noël distrait","Glisse une déco sur un anneau doré","Tu peux déplacer les décorations","Photo","Décos en place"],it:["L’albero reggerà?","Mago dell’albero","Asso delle feste","Babbo distratto","Trascina un addobbo su un anello dorato","Puoi spostare gli addobbi appesi","Scatta","Addobbi rimasti"],de:["Kippt der Baum?","Baumlegende","Schmuckprofi","Tollpatsch","Zieh den Schmuck an einen goldenen Ring","Du kannst Schmuck auch umhängen","Foto","Am Baum"],es:["¿Se caerá el árbol?","Leyenda del abeto","Artista navideño","Papá Noel torpe","Arrastra un adorno a una anilla dorada","Puedes mover los adornos colgados","Foto","Adornos colgados"],tr:["Ağaç devrilir mi?","Ağaç efsanesi","Süsleme ustası","Sakar Noel Baba","Süsü altın halkaya sürükle","Astığın süsleri de taşıyabilirsin","Fotoğraf","Kalan süsler"],"zh-CN":["圣诞树会倒吗？","传说中的圣诞树大师","装饰达人","迷糊圣诞老人","把下方的挂饰拖到金色圆环上","挂上去的装饰也能移动","拍照","剩余挂饰"],"pt-BR":["A árvore vai cair?","Lenda do Natal","Mestre dos enfeites","Papai Noel distraído","Arraste um enfeite até a argola dourada","Você pode mover os enfeites pendurados","Foto","Enfeites na árvore"],ru:["Ёлка устоит?","Легенда ёлки","Мастер украшений","Рассеянный Дед Мороз","Перетащи игрушку на золотое кольцо","Игрушки можно перевесить","Снимок","Осталось"]};function q0(){const i={};for(const e of Object.keys(_c)){const[t,n,a,r]=_c[e];i[e]={title:t,ranks:[n,a,r]}}return i}const mu={"yobi-tsugi":{localized:_0,color:"#9d411b"},"ebi-sample":{localized:Mi,color:"#18433a"},"van-wash":{localized:v0,color:"#c03d13"},"cheese-pull":{names:["チーズ、どこまで伸ばせる？","How Far Can Cheese Stretch?"],ranks:["伝説のチーズ伸ばし師","とろけるチーズ職人","チーズ見習い","Legendary Cheese Puller","Melted Cheese Artisan","Cheese Apprentice"],color:"#e8ae4f"},"pudding-stack":{names:["プリン、何段のせられる？","How High Can You Stack Puddings?"],ranks:["伝説のプリン積み師","ぷるぷるタワー職人","プリン見習い","Legendary Pudding Stacker","Wobble Tower Builder","Pudding Apprentice"],color:"#f4bd70"},"watermelon-bands":{names:["スイカ、輪ゴムで割れる？","Can Rubber Bands Burst a Watermelon?"],ranks:["伝説のスイカ割り師","輪ゴム職人","スイカ見習い","Legendary Melon Burster","Rubber Band Specialist","Melon Apprentice"],color:"#fba583"},"bubble-inside":{names:["シャボン玉の中に、何個つくれる？","How Many Bubbles Fit Inside a Bubble?"],ranks:["伝説のシャボン玉師","虹色の息吹職人","シャボン玉見習い","Legendary Bubble Blower","Soap Film Artist","Bubble Apprentice"],color:"#d0adf3"},"tape-peel":{names:["梱包テープ、一本ではがせる？","Peel It in One Piece"],ranks:["伝説のテープ剥がし師","梱包の達人","開封見習い","Legendary Tape Peeler","Packing Pro","Peeling Apprentice"],color:"#b58348"},"egg-shell":{names:["卵に落ちた殻、取れる？","Get the Shell Out"],ranks:["伝説の卵殻すくい師","台所の殻取り職人","卵の見習い","Legendary Shell Scooper","Shell-Scooping Pro","Egg Apprentice"],color:"#d48d4c"},"fridge-fit":{names:["満員冷蔵庫","Will It Fit? Fridge"],ranks:["伝説の冷蔵庫詰め師","冷蔵庫の整理職人","棚の見習い","Legendary Fridge Packer","Shelf Organizer","Fridge Apprentice"],color:"#679898"},"needle-thread":{names:["針に糸、通せる？","Thread the Needle"],ranks:["伝説の糸通し師","糸通しの達人","裁縫見習い","Legendary Needle Threader","Threading Pro","Sewing Apprentice"],color:"#c28075"},"tea-tray":{names:["一滴もこぼさず運べる？","Can You Carry the Tea?"],ranks:["伝説のお盆運び師","喫茶の運び職人","給仕見習い","Legendary Tea Carrier","Café Tray Pro","Tea Apprentice"],color:"#b29655"},"marshmallow-roast":{localized:uu,color:"#f6bd73"},"griddle-flip":{localized:P0,color:"#e8a759"},"cloth-pull":{localized:L0,color:"#f1bcaa"},"tag-crane":{localized:D0,color:"#e4c197"},"apple-ribbon":{localized:I0,color:"#f2ab8b"},"festival-scoop":{localized:U0,color:"#87dcdd"},"choco-dip":{localized:N0,color:"#f0b9ae"},"tower-sand":{localized:F0,color:"#f1cc92"},"kendama-cup":{localized:du,color:"#efbc87"},"domino-path":{localized:hu,color:"#93e0bf"},"domino-terraces":{localized:O0,color:"#f1c478"},"tako-turn":{localized:ci("tako-turn"),color:"#b4503d"},"cookie-cut":{localized:ci("cookie-cut"),color:"#92623b"},"popcorn-catch":{localized:ci("popcorn-catch"),color:"#a75237"},"paper-glider":{localized:ci("paper-glider"),color:"#356e63"},"shaved-ice":{localized:ci("shaved-ice"),color:"#a43859"},"eraser-sumo":{localized:ci("eraser-sumo"),color:"#405e88"},"sparkler-drop":{localized:ci("sparkler-drop"),color:"#9a5126"},"snowball-run":{localized:cs("snowball-run"),color:"#295274"},"cake-thirds":{localized:cs("cake-thirds"),color:"#8d323a"},"chimney-toss":{localized:cs("chimney-toss"),color:"#8d2d31"},"pup-fringe":{localized:G0(),color:"#126363"},"maki-faces":{localized:S0(),color:"#225236"},"panda-commute":{localized:A0,color:"#ae361d"},"floss-bag":{localized:E0(),color:"#a43560"},"curry-dam":{localized:x0,color:"#075955"},"neko-print":{localized:M0,color:"#16442f"},"foam-sip":{localized:b0(),color:"#18513e"},"bun-buddies":{localized:T0,color:"#943d1a"},"pizza-alibi":{localized:w0(),color:"#98291c"},"fish-fib":{localized:R0(),color:"#085669"},"moon-snap":{localized:C0(),color:"#33386b"},"ketchup-heart":{localized:V0(),color:"#a42b1c"},"cat-nest":{localized:H0(),color:"#186269"},"penguin-curling":{localized:W0(),color:"#165376"},"daruma-strike":{localized:X0(),color:"#9a251c"},"bauble-balance":{localized:q0(),color:"#8c2630"}},Y0=Object.keys(mu);function K0(i){return Y0.find(e=>e===i)??"tape-peel"}function Z0(i,e){const t=mu[i],n=s=>s>=95?0:s>=69?1:2;if("localized"in t){const s=t.localized[e];return{title:s.title,rank:o=>s.ranks[n(o)],color:t.color}}return{title:t.names[e==="ja"?0:1],rank:s=>t.ranks[n(s)+(e==="ja"?0:3)],color:t.color}}const Fo={ja:["結果をシェア","画像付きで共有","画像を保存","Xの投稿を開く","共有先でXを選んでください","保存した画像をXの投稿画面で添付できます","画像を準備しています","プレイはこちらから","閉じる"],en:["Share your result","Share with image","Save image","Open X composer","Choose X in the share menu","Attach the saved image in X","Preparing your image","Play here","Close"],fr:["Partager le résultat","Partager avec l’image","Enregistrer l’image","Ouvrir X","Choisis X dans le menu de partage","Ajoute l’image enregistrée dans X","Préparation de l’image","Joue ici","Fermer"],it:["Condividi il risultato","Condividi con immagine","Salva immagine","Apri X","Scegli X nel menu di condivisione","Allega l’immagine salvata su X","Preparazione dell’immagine","Gioca qui","Chiudi"],de:["Ergebnis teilen","Mit Bild teilen","Bild speichern","X öffnen","Wähle X im Teilen-Menü","Hänge das gespeicherte Bild in X an","Bild wird vorbereitet","Hier spielen","Schließen"],es:["Comparte tu resultado","Compartir con imagen","Guardar imagen","Abrir X","Elige X en el menú de compartir","Adjunta la imagen guardada en X","Preparando la imagen","Juega aquí","Cerrar"],tr:["Sonucu paylaş","Görselle paylaş","Görseli kaydet","X’i aç","Paylaşım menüsünde X’i seç","Kaydettiğin görseli X’te ekle","Görsel hazırlanıyor","Buradan oyna","Kapat"],"zh-CN":["分享结果","分享图片和文字","保存图片","打开 X 发帖页","在分享菜单中选择 X","在 X 发帖时添加已保存的图片","正在准备图片","点击这里游玩","关闭"],ko:["결과 공유","이미지와 함께 공유","이미지 저장","X 작성 화면 열기","공유 메뉴에서 X를 선택하세요","저장한 이미지를 X 게시물에 첨부하세요","이미지를 준비하고 있어요","여기서 플레이","닫기"],"pt-BR":["Compartilhe o resultado","Compartilhar com imagem","Salvar imagem","Abrir X","Escolha X no menu de compartilhamento","Anexe a imagem salva no X","Preparando a imagem","Jogue aqui","Fechar"],ru:["Поделиться результатом","Поделиться с картинкой","Сохранить картинку","Открыть X","Выберите X в меню «Поделиться»","Прикрепите сохранённую картинку в X","Готовим картинку","Играть здесь","Закрыть"]},$0={ja:["Xの投稿欄でペーストすると写真が付きます","写真をコピーしました。Xの投稿欄でペーストしてください","結果画像を作成できませんでした"],en:["Paste in X to attach your photo.","Photo copied. Paste it into your X post.","Couldn’t create the result image."],fr:["Colle la photo dans ta publication sur X.","Photo copiée. Colle-la sur X.","Impossible de créer l’image."],it:["Incolla la foto nel post su X.","Foto copiata. Incollala su X.","Impossibile creare l’immagine."],de:["Füge dein Foto in den X-Post ein.","Foto kopiert. Füge es auf X ein.","Das Bild konnte nicht erstellt werden."],es:["Pega la foto en tu publicación de X.","Foto copiada. Pégala en X.","No se pudo crear la imagen."],tr:["Fotoğrafı X gönderine yapıştır.","Fotoğraf kopyalandı. X gönderine yapıştır.","Sonuç görseli oluşturulamadı."],"zh-CN":["在 X 发帖框粘贴照片。","照片已复制，请在 X 发帖框粘贴。","无法生成成绩图片。"],ko:["X 게시물에 사진을 붙여넣으세요.","사진을 복사했어요. X 게시물에 붙여넣으세요.","결과 이미지를 만들 수 없어요."],"pt-BR":["Cole a foto no post do X.","Foto copiada. Cole no X.","Não foi possível criar a imagem."],ru:["Вставь фото в пост в X.","Фото скопировано. Вставь его в X.","Не удалось создать изображение."]};function gu(i,e,t,n,a,r){const o="#"+(i==="yobi-tsugi"&&e==="ja"?"金継ぎ工房":t).normalize("NFKC").replace(/[^\p{L}\p{N}\p{M}]/gu,""),u=new URL(`/browser_play/${i}/`,"https://koyotap.com");u.searchParams.set("lang",e),i==="fish-fib"&&typeof location<"u"&&/^#fib=[a-zA-Z0-9_-]{12}$/.test(location.hash)&&(u.hash=location.hash);const d=`${[t,n,a,r].filter(Boolean).join(" · ")}
${o}
${Fo[e][7]} → ${u.href}`,h=new URL("https://x.com/intent/tweet");return h.searchParams.set("text",d),{caption:d,hashtag:o,href:h.href}}function J0(i,e,t){const[,n,a,,,r]=Fo[t],[s,o,u]=$0[t],l=document.createElement("div");l.className="result-image-help",l.hidden=!0;const d=document.createElement("span");d.id="result-image-hint",d.setAttribute("role","status");const h=document.createElement("a");h.textContent=a,h.download=`${e}-result.png`;const c=document.createElement("button");c.type="button",c.textContent=n,c.hidden=!0,l.append(d,h,c),i.closest(".actions").after(l),i.setAttribute("aria-describedby",d.id);const p=typeof ClipboardItem<"u"&&typeof navigator.clipboard?.write=="function";let v="",x,m,f;return i.addEventListener("click",async()=>{const M=m;if(!(!M||!p))try{const w=M.then(S=>{if(!S)throw new Error("No result image");return S});await navigator.clipboard.write([new ClipboardItem({"image/png":w})]),m===M&&(d.textContent=o)}catch{m===M&&x&&(d.textContent=r)}}),c.onclick=async()=>{const M=x;if(!(!M||c.disabled)){c.disabled=!0;try{await navigator.share({files:[M],text:v})}catch(w){x===M&&!(w instanceof DOMException&&w.name==="AbortError")&&(d.textContent=r)}finally{x===M&&(c.disabled=!1)}}},{setResult(M,w,S,A){const y=gu(e,t,M,w,S,A);v=y.caption,i.href=y.href,m=new Promise(R=>{f=R})},setImage(M,w){f?.(M),f=void 0,x=M&&new File([M],h.download,{type:"image/png"}),c.hidden=!(x&&typeof navigator.share=="function"&&navigator.canShare?.({files:[x],text:v})),l.hidden=!1,h.hidden=!w,w?h.href=w:h.removeAttribute("href"),d.textContent=M?p?s:r:u},reset(){f?.(),f=void 0,m=void 0,x=void 0,v="",c.hidden=!0,c.disabled=!1,i.removeAttribute("href"),h.removeAttribute("href"),d.textContent="",l.hidden=!0}}}function Q0(i,e,t,n){if(e instanceof HTMLAnchorElement)return J0(e,t,n);const[a,r,s,o,u,l,d,,h]=Fo[n],c=document.createElement("dialog");c.className="share-sheet",c.setAttribute("aria-labelledby","share-heading"),c.innerHTML=`
    <h2 id="share-heading">${a}</h2>
    <button type="button" class="share-close" aria-label="${h}" autofocus>×</button>
    <p class="share-tag"></p>
    <p class="share-hint" role="status"></p>
    <button type="button" class="share-native" hidden>${r}</button>
    <div class="share-actions">
      <a class="share-save" download="${t}-result.png" hidden>${s}</a>
      <a class="share-x" target="_blank" rel="noopener noreferrer">${o}</a>
    </div>`,i.append(c);const p=c.querySelector(".share-close"),v=c.querySelector(".share-tag"),x=c.querySelector(".share-hint"),m=c.querySelector(".share-native"),f=c.querySelector(".share-save"),M=c.querySelector(".share-x");let w="",S;return e.setAttribute("aria-haspopup","dialog"),e.onclick=()=>c.showModal(),p.onclick=()=>c.close(),m.onclick=async()=>{const A=S;if(A){m.disabled=!0;try{await navigator.share({files:[A],text:w})}catch(y){S===A&&!(y instanceof DOMException&&y.name==="AbortError")&&(m.hidden=!0,x.textContent=l,c.open&&f.focus())}finally{S===A&&(m.disabled=!1)}}},{setResult(A,y,R,_){const T=gu(t,n,A,y,R,_);w=T.caption,M.href=T.href,v.textContent=T.hashtag,x.textContent=d,x.hidden=!1},setImage(A,y){S=A?new File([A],f.download,{type:"image/png"}):void 0,f.hidden=!y,y?f.href=y:f.removeAttribute("href");const R=!!(S&&typeof navigator.share=="function"&&navigator.canShare?.({files:[S]})&&navigator.canShare({text:w}));m.hidden=!R,m.disabled=!1,x.textContent=R?u:l,x.hidden=!S},reset(){c.open&&c.close(),S=void 0,f.hidden=!0,f.removeAttribute("href"),m.hidden=!0,m.disabled=!1}}}function vc(i,e){return Math.min(34,i*.085,e*.085)}function j0(i,e,t){const n=new Ct(45,1,.1,45);return n.position.set(0,6.45,4.96),t.set(0,.17,.08),n.lookAt(t),i.toneMappingExposure=.94,i.shadowMap.enabled=!0,i.shadowMap.type=_a,e.position.set(-3.7,7,2.6),e.color.set("#ffe1ae"),e.intensity=3.35,e.castShadow=!0,e.shadow.mapSize.set(512,512),Object.assign(e.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:14}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-45e-5,e.shadow.normalBias=.008,e.shadow.radius=2,n}const e_=3.96,t_=6;function n_(i){const e=i.getWorldPosition(new z),t=new Ct(25,800/862,.1,35);return t.position.copy(e).add(new z(e.x>0?-2.15:2.15,4.7,-4.05)),e.z+=.48,t.lookAt(e),t}const i_={"ebi-sample":()=>wu(()=>Promise.resolve().then(()=>P_),void 0,import.meta.url).then(i=>i.makeReplica)},a_=new URLSearchParams(location.search),r_=location.hostname==="127.0.0.1"||location.hostname==="localhost",se=K0((r_?a_.get("game"):null)??document.documentElement.dataset.game??""),st=m0(),En=io[st],ni=Z0(se,st),ei=se==="van-wash"||se==="yobi-tsugi"||se==="ebi-sample",Sa=ei||se==="panda-commute"||se==="floss-bag"||se==="bun-buddies"||se==="foam-sip"||se==="neko-print"||se==="curry-dam",hi=Sa||se==="maki-faces"||se==="pizza-alibi"||se==="fish-fib"||se==="moon-snap",Mr=hi||se==="ketchup-heart"||se==="pup-fringe"||se==="penguin-curling"||se==="cat-nest"||se==="daruma-strike"||se==="bauble-balance"||pu.includes(se),ko=Mr||fu.includes(se),Oo=["griddle-flip","cloth-pull","tag-crane","apple-ribbon","festival-scoop","choco-dip","tower-sand","kendama-cup","domino-path","domino-terraces"].includes(se)||ko,xt=document.querySelector("#game");xt.dataset.game=se;xt.toggleAttribute("data-trio",hi);xt.toggleAttribute("data-handmade",Sa);xt.toggleAttribute("data-table-series",Oo);xt.toggleAttribute("data-december-week",ko);xt.toggleAttribute("data-winter-game",Mr);xt.dataset.phase="play";xt.style.setProperty("--accent",ni.color);document.title=ni.title;document.documentElement.lang=st;xt.innerHTML=`
<header>
  <select id="language" aria-label="Language"></select>
  <h1>${ni.title}</h1>
  <button id="sound" type="button" aria-pressed="true" aria-label="${En.sound}">♫</button>
</header>
<section class="stage" aria-label="${ni.title}">
  <div class="board" tabindex="0" aria-describedby="hint"></div>
  <time id="countdown" role="timer" hidden></time>
  <figure class="photo" hidden><img id="photo" alt="${En.result}"></figure>
</section>
<section class="panel">
  <div class="play">
    <p id="hint" aria-live="polite"></p>
    <button id="advance" class="primary" type="button" hidden>${En.finish}</button>
  </div>
  <div class="result" hidden>
    <div class="result-copy"><h2 id="score"></h2><p id="rank"></p><p id="detail" hidden></p></div>
    <div class="actions">
      ${se==="marshmallow-roast"||Oo?`<a class="primary" id="share" target="_blank" rel="noopener noreferrer">${En.share}</a>`:`<button class="primary" id="share" type="button">${En.share}</button>`}
      <button id="retry" type="button">${En.again}</button>
    </div>
  </div>
</section>`;const At=i=>xt.querySelector(i),Et=At(".board"),Nt=At("#advance"),ao=At("#hint"),rr=At("#countdown"),Sr=At("#language"),ua=At("#photo"),ga=At("#share"),ui=Q0(xt,ga,se,st);for(const i of wr){const e=new Option(g0[i],i);Sr.append(e)}Sr.value=st;Sr.onchange=()=>{const i=new URL(location.href);i.searchParams.set("lang",Sr.value),location.assign(i)};let Bn,sr,kn=!1;function Wi(){kn||typeof AudioContext>"u"||(Bn??(Bn=new AudioContext),Bn.state==="suspended"&&Bn.resume().catch(()=>{}))}const fr=i=>{if(!Bn||kn)return;const e=Bn;if(se==="curry-dam"&&!document.hidden&&Ru(e,e.currentTime,xt.dataset.phase==="result"?7:Number(xt.querySelector(".play")?.dataset.dam??0),i))return;if(i==="crackle"||i==="flare"||i==="extinguish"){if(e.state!=="running"||document.hidden)return;if(!sr){sr=e.createBuffer(1,Math.ceil(e.sampleRate*.75),e.sampleRate);const h=sr.getChannelData(0);for(let c=0;c<h.length;c++)h[c]=Math.random()*2-1}const n=i==="flare",a=i==="extinguish",r=a?.17:n?.48:.027+Math.random()*.05,s=a?.2:n?.31:.036+Math.random()*.052,o=e.currentTime,u=e.createBufferSource(),l=e.createBiquadFilter(),d=e.createGain();u.buffer=sr,l.type=n?"lowpass":"bandpass",l.Q.value=n?.77:1.15,l.frequency.setValueAtTime(a?2600:n?430:900+Math.random()*2450,o),a&&l.frequency.exponentialRampToValueAtTime(430,o+r),n&&l.frequency.exponentialRampToValueAtTime(1740,o+.085),d.gain.setValueAtTime(.001,o),d.gain.exponentialRampToValueAtTime(s,o+(n?.06:.003)),d.gain.exponentialRampToValueAtTime(.001,o+r),u.connect(l).connect(d).connect(e.destination),u.start(o,Math.random()*(.75-r),r);return}({touch:[390],success:[510,680,830],fail:[180,116]})[i].forEach((n,a)=>{const r=e.createOscillator(),s=e.createGain(),o=e.currentTime+a*.036;r.type=i==="fail"?"triangle":"sine",r.frequency.setValueAtTime(n,o),r.frequency.exponentialRampToValueAtTime(n*.72,o+.11),s.gain.setValueAtTime(.001,o),s.gain.exponentialRampToValueAtTime(.095,o+.008),s.gain.exponentialRampToValueAtTime(.001,o+.12),r.connect(s).connect(e.destination),r.start(o),r.stop(o+.125)})},us=At("#sound");us.onclick=()=>{kn=!kn,us.setAttribute("aria-pressed",String(!kn)),us.textContent=kn?"×":"♫",kn||(Wi(),fr("touch"))};function s_(){try{return new d0({antialias:!0,alpha:se==="yobi-tsugi"||se==="ebi-sample",powerPreference:"low-power"})}catch{ao.textContent=st==="ja"?"この端末で3D表示を開始できませんでした。":"3D rendering is unavailable on this device.",Nt.hidden=!0;return}}const xc=s_();xc&&o_(xc);async function o_(i){const e=new Gc;e.background=new Fe(3491131);const t=se==="tag-crane",n=se==="kendama-cup";e.add(new Cl(16773078,t?6050119:5400415,t?.86:2));const a=new Ul(t?16774110:16771797,t?2.3:3.1);t?a.position.set(-3.2,7,2.2):a.position.set(-4,8,-4),(t||se==="ebi-sample")&&(i.shadowMap.enabled=!0,i.shadowMap.type=yc,a.castShadow=!0,a.shadow.mapSize.set(512,512),a.shadow.intensity=.44,Object.assign(a.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.1,far:15}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=.012,a.shadow.bias=-25e-5),e.add(a);const r=new Ul(t?14738910:14087663,t?.68:2.15);if(r.position.set(4,4,3),e.add(r),!ei||se==="ebi-sample"){const b=new h0,g=new eo(i);e.environment=g.fromScene(b,.032).texture,e.environmentIntensity=t?.35:.52,b.dispose(),g.dispose()}if(se==="ebi-sample"){a.intensity=2.1,r.intensity=.7,e.environmentIntensity=.41;for(const b of e.children)b instanceof Cl&&(b.intensity=.91)}i.setPixelRatio(Math.min(devicePixelRatio,1.5)),i.toneMapping=ho,i.toneMappingExposure=se==="ebi-sample"?.8:n||t?.91:1.02,Et.append(i.domElement);const s=se==="cheese-pull",o=se==="pudding-stack",u=se==="watermelon-bands",l=se==="marshmallow-roast",d=se==="tako-turn",h=se==="cookie-cut",c=se==="domino-terraces",p=se==="paper-glider",v=new z(0,l?1.05:o||u?.48:0,l?.18:0),x=p?j0(i,a,v):l||ei?new Ct(45,1,.1,45):new Er(-2.5,2.5,4.175,-4.175,.1,45);p||x.position.set(0,s?7.6:o?8.3:u?7.45:l?3.35:9.6,s?6.4:o?6.5:u?6.55:l?6.5:4.2),se==="tag-crane"&&(x.position.set(0,7.7,5.72),v.set(0,.4,.32)),n&&(x.position.set(2.1,4.32,9),v.set(0,2.2,0)),se==="shaved-ice"&&(x.position.set(0,5.6,7.8),v.set(0,.36,-.2)),h&&x.position.set(0,7.7,6.2),se==="chimney-toss"&&x.position.set(0,7.8,7.8),se==="snowball-run"&&x.position.set(0,7.45,6.6),(hi||se==="pup-fringe"||se==="ketchup-heart")&&x.position.set(0,0,11),se==="cat-nest"&&x.position.set(0,9.6,3.2),se==="penguin-curling"&&x.position.set(0,8.6,6.35),se==="daruma-strike"&&x.position.set(0,1.68,14),se==="bauble-balance"&&x.position.set(0,2.5,10),c&&(x.position.set(0,7.4,-8.1),v.set(0,.65,0)),x.lookAt(v),x.updateMatrixWorld();const m=new eu,f=new Le,M=new z,w=new bn(n?new z(0,0,1):new z(0,1,0),0);let S=[1,1];const A=Sa?6.7:se==="maki-faces"?6.46:se==="moon-snap"?6.8:p?t_:se==="tag-crane"?7.35:Oo?6:s?7.65:u?7.35:l?6.7:8.35;let y=A,R;function _(b,g,D=Sa||se==="maki-faces"?5:p?e_:n?3.85:s?4.24:l?4.55:4.7){const O=b/g;if(R&&x instanceof Ct){R(x,O);return}const I=Math.max(y,D/O);if(x instanceof Ct)x.aspect=O,x.fov=mi.radToDeg(2*Math.atan(I/(2*x.position.distanceTo(v))));else{const B=I*O;x.left=-B/2,x.right=B/2,x.top=I/2,x.bottom=-I/2}x.updateProjectionMatrix()}function T(b,g,D){_(b,g,D),i.setSize(b,g,!1)}function P(){const b=Et.clientWidth,g=Et.clientHeight;!b||!g||b===S[0]&&g===S[1]||(S=[b,g],T(b,g),i.render(e,x))}new ResizeObserver(P).observe(Et),P();const C=(await i_[se]())(e,fr);C.attachAudio?.(()=>kn?void 0:Bn),hi&&await e.userData.ready,C.frameView&&(R=C.frameView,_(...S));const G=At("#retry");"collection"in C&&(ga.before(G),G.classList.add("primary"),ga.classList.remove("primary"));const L=C.turn?document.createElement("button"):void 0;if(L){L.id="turn",L.type="button",L.className="primary",L.textContent=n?du[st].turn:uu[st].turn;const b=document.createElement("span");b.className="turn-arrow",b.setAttribute("aria-hidden","true"),n||L.prepend(b);const g=matchMedia("(prefers-reduced-motion: reduce)");L.onclick=()=>{Ye()&&(Wi(),fr("touch"),C.turn?.(),g.matches||b.animate([{transform:"rotate(-90deg)"},{transform:"rotate(0)"}],{duration:190,easing:"ease-out"}))},Nt.classList.remove("primary"),Nt.before(L)}const V=C.timed,Q=!V&&(!!C.finish||!C.singleAttemptFinished);Nt.textContent=C.finishLabel?.(st)??En.finish;const $=V?new Intl.NumberFormat(st,{style:"unit",unit:"second",unitDisplay:st==="ja"?"short":"narrow"}):void 0;let te=!1,Y,j=-1,ie,oe,_e=!1,Ve={x:0,z:0},De=performance.now(),He=0,J=0;function ne(){Et.tabIndex=te?-1:0,At(".play").hidden=te,At(".result").hidden=!te,xt.dataset.phase=te?"result":"play",Nt.hidden=!Q,rr.hidden=!V||te,ve(performance.now()),Re()}function ve(b){if(!V||!$)return;const g=Y===void 0?V.seconds:Math.max(0,Math.ceil((Y-b)/1e3));g!==j&&(j=g,rr.textContent=$.format(g),rr.dateTime="PT"+g+"S",rr.toggleAttribute("data-ending",g<=10))}function Re(){const b=C.hint(st);if(ao.textContent!==b&&(ao.textContent=b),C.canAdvance){Nt.disabled=!C.canAdvance();const g=C.finishLabel?.(st)??En.finish;(se==="bun-buddies"||se==="foam-sip"||se==="neko-print"||se==="curry-dam"||se==="ebi-sample")&&(Nt.hidden=!g),Nt.textContent!==g&&(Nt.textContent=g)}}let ce=!1,Ce=!1;C.installReward?.(At(".panel"),st,b=>{ce!==b&&(ce=b,De=performance.now(),b?(We(),Ce=Bn?.state==="running",Ce&&Bn?.suspend().catch(()=>{})):Ce&&!kn&&Bn?.resume().catch(()=>{}))},()=>N(!1)),C.reset(0),ne();function je(){m.setFromCamera(f,x),C.projectSurface?C.projectSurface(m.ray,M):m.ray.intersectPlane(w,M)}function Ue(b){const g=Et.getBoundingClientRect();if(ei){const D=2*(b.clientX-g.left)/g.width-1,O=2*(b.clientY-g.top)/g.height-1,I=b.pointerType==="touch"?vc(g.width,g.height):0;return{x:D,z:O-2*I/g.height,fingerX:D,fingerZ:O}}if(l){const D=(b.clientX-g.left-g.width/2)/Math.min(g.width,g.height*.9)*4.3,O=((b.clientY-g.top)/g.height-.5)*10.5;return{x:D,z:O}}if(f.set((b.clientX-g.left)/g.width*2-1,1-(b.clientY-g.top)/g.height*2),je(),n)return{x:M.x,z:-M.y};if((ko||c)&&b.pointerType==="touch"){const D=M.x,O=M.z;return f.y+=2*vc(g.width,g.height)/g.height,je(),{x:M.x,z:M.z,fingerX:D,fingerZ:O}}if(se==="festival-scoop"&&b.pointerType==="touch"){const D=M.z,O=Math.min(56,g.height*.14);return f.y+=2*O/g.height,m.setFromCamera(f,x),m.ray.intersectPlane(w,M),{x:M.x,z:M.z,fingerZ:D}}return{x:M.x,z:M.z}}function ke(b,g){const D=performance.now();if(b!=="cancel"&&Y!==void 0&&D>=Y){C.input("cancel",Ve);return}Ve=g,(ei||se==="neko-print"||se==="curry-dam")&&(_t=D),C.input(b,g),V&&Y===void 0&&V.started()&&(Y=D+V.seconds*1e3),Re()}function Ye(){return!ce&&!te&&(!!C.canAdvance||!Nt.disabled)&&(Y===void 0||performance.now()<Y)}if(se==="curry-dam")for(const b of xt.querySelectorAll(".dam-toppings button"))b.onpointerdown=g=>{if(!Ye()||oe!==void 0||_e||g.button!==0||b.disabled)return;g.preventDefault(),b.click(),Wi(),oe=g.pointerId,Et.setPointerCapture(oe),xt.setAttribute("data-grab","");const D={...Ue(g),fromTray:!0};ke("down",D)};Et.onpointerdown=b=>{!Ye()||oe!==void 0||_e||b.button!==0||(b.preventDefault(),Wi(),oe=b.pointerId,Et.setPointerCapture(oe),xt.setAttribute("data-grab",""),ke("down",Ue(b)))},Et.onpointermove=b=>{b.pointerId===oe&&ke("move",Ue(b))};function Oe(){const b=oe;oe=void 0,_e=!1,xt.removeAttribute("data-grab"),b!==void 0&&Et.hasPointerCapture(b)&&Et.releasePointerCapture(b)}function We(){oe===void 0&&!_e||(Oe(),ke("cancel",Ve))}Et.onpointerup=b=>{b.pointerId===oe&&(oe=void 0,xt.removeAttribute("data-grab"),ke("up",Ue(b)))},Et.onpointercancel=b=>{b.pointerId===oe&&We()},Et.onlostpointercapture=b=>{b.pointerId===oe&&We()},Et.onkeydown=b=>{if(!Ye()||oe!==void 0)return;const g=b.shiftKey?.26:.098,D={ArrowLeft:[-g,0],ArrowRight:[g,0],ArrowUp:[0,-g],ArrowDown:[0,g]}[b.key];D?(b.preventDefault(),Ve={x:mi.clamp(Ve.x+D[0],-2.6,2.6),z:mi.clamp(Ve.z+D[1],-3.6,3.6)},_e&&ke("move",Ve)):(b.key===" "||b.key==="Enter")&&!b.repeat?(b.preventDefault(),Wi(),_e=!_e,ke(_e?"down":"up",Ve)):b.key==="Escape"&&We()},window.addEventListener("blur",We),document.addEventListener("visibilitychange",()=>{De=performance.now(),document.hidden&&We()});function gt(b,g,D){const O=document.createElement("canvas"),I=ei||se==="foam-sip"||se==="neko-print"||se==="curry-dam";O.width=I?960:872,O.height=I?1200:1104;const B=O.getContext("2d");if(!B)return;const Z=hi?getComputedStyle(xt):null;B.fillStyle=Z?Z.getPropertyValue("--chrome").trim():n?"#f4f0e7":"#faedd0",B.fillRect(0,0,872,1104);const q=i.getPixelRatio(),H=y,re=v.clone();try{se==="penguin-curling"&&(y=5.58,v.set(0,0,-1.04),x.position.z-=1.04,x.lookAt(v),x.updateMatrixWorld()),(se==="pup-fringe"||se==="ketchup-heart")&&(y=5.1),hi&&(y=se==="pizza-alibi"?5.1:se==="fish-fib"?6:6.6),I&&(y=6.25),se==="panda-commute"&&(y=5.39),se==="bun-buddies"&&(y=6.4),se==="floss-bag"&&(y=5.6),se==="cat-nest"&&(y=6.79,v.set(0,0,-.18),x.lookAt(v),x.updateMatrixWorld()),l&&(y=5.45,v.set(0,1.23,.35),x.lookAt(v),x.updateMatrixWorld()),(d||h)&&(y=4.15,v.set(0,d?.28:.21,d?.34:-.24),x.lookAt(v),x.updateMatrixWorld()),i.setPixelRatio(1),I?T(O.width,O.height):T(800,862,l?3.05:d||h?4.2:void 0);const xe=p&&e.getObjectByName("Folded ivory dart");if(i.render(e,xe?n_(xe):x),I)return B.drawImage(i.domElement,0,0),ei&&C.captureOriginal?.(()=>(T(480,600),i.render(e,x),i.domElement)),O;B.drawImage(i.domElement,36,35,800,862),C.captureOriginal?.(()=>(i.render(e,x),i.domElement))}finally{(hi||l||d||h||se==="pup-fringe"||se==="ketchup-heart"||se==="cat-nest"||se==="penguin-curling")&&(se==="penguin-curling"&&(x.position.z=6.35),y=H,v.copy(re),x.lookAt(v),x.updateMatrixWorld()),i.setPixelRatio(q),T(...S),i.render(e,x)}return B.fillStyle=Z?Z.getPropertyValue("--ink").trim():n?"#28231e":"#243d31",B.textAlign="center",B.textBaseline="middle",B.font="700 39px system-ui,sans-serif",B.fillText(ni.title,436,D?924:934,764),D&&(B.font="600 34px system-ui,sans-serif",B.fillText(D,436,966,764)),Z&&(B.fillStyle=Z.getPropertyValue("--button").trim()),B.font="700 67px Georgia,serif",B.fillText(b,436,D?1017:999,764),B.font="650 43px system-ui,sans-serif",B.fillText(g,436,D?1070:1059,764),O}let mt;function et(){mt?.(),mt=void 0,ie&&URL.revokeObjectURL(ie),ie=void 0,ua.onload=null,ua.removeAttribute("src"),At(".photo").hidden=!0,xt.removeAttribute("data-photo")}Nt.onclick=()=>{if(!(ce||te||!Q||Nt.disabled)){if(Wi(),We(),C.finish){if(document.activeElement===Nt&&Et.focus({preventScroll:!0}),C.canAdvance||(Nt.disabled=!0),L&&(L.disabled=!0),C.finish(),se==="snowball-run"){ct();return}Re();return}ct()}};function ct(){te=!0,Oe();const b=++J,g=C.detail?.(st)??"";let D,O;if("collection"in C){const I=C.collection.result(st);D=I.title,O=I.progress,G.textContent=I.continueLabel??En.again,ui.setResult(ni.title,D,O,"")}else{const I=Math.round(mi.clamp(C.score(),0,100));D=I+" / 100",O=C.resultRank?.(st)??ni.rank(I),ui.setResult(ni.title,O,D,g)}At("#score").textContent=D,At("#rank").textContent=O,At("#detail").textContent=C.localDetail?.(st)??g,At("#detail").hidden=!g,ne(),(document.activeElement===Et||document.activeElement===Nt)&&("collection"in C?G:ga).focus({preventScroll:!0}),C.showcase||fr("success");try{const I=gt(D,O,g);if(!I){ui.setImage();return}I.toBlob(B=>{if(b!==J)return;if(!B){ui.setImage();return}const Z=URL.createObjectURL(B);ie=Z,ui.setImage(B,Z),ua.onload=()=>{b===J&&(xt.setAttribute("data-photo",""),At(".photo").hidden=!!C.showcase,C.presentPhoto&&(mt=C.presentPhoto(ua,st,O,Number.parseInt(D,10))))},ua.src=Z},"image/png")}catch{ui.setImage()}finally{C.showcase&&(C.showcase.open(),P(),C.showcase.draw(performance.now())&&i.render(e,x))}}function N(b){!te||ce||(C.showcase?.close(),te=!1,Nt.disabled=!1,L&&(L.disabled=!1),J++,ui.reset(),et(),Y=void 0,j=-1,y=A,_(...S),b&&C.rework?C.rework.resume():"collection"in C&&C.collection.result(st).continueLabel?C.collection.resume():C.reset(0),ne(),Et.focus({preventScroll:!0}))}if(G.onclick=()=>N(!1),C.rework){const b=document.createElement("button");if(b.type="button",b.className="repack",b.textContent=C.rework.label(st),b.onclick=()=>N(!0),se==="foam-sip"||se==="neko-print"||se==="curry-dam"){const g=At(".result-image-help");G.before(b),g.after(G),st==="ja"&&(ga.textContent="Xでシェア",G.textContent="もう一杯"),st==="ko"&&(G.textContent="한 잔 더"),st==="en"&&(G.textContent="Another cup"),se==="curry-dam"&&(G.textContent=st==="ja"?"もう一皿":st==="ko"?"새 접시":En.again),se==="neko-print"&&(G.textContent=st==="ja"?"新しい紙":st==="ko"?"새 엽서":"New card")}else G.closest(".actions").before(b)}let _t=0;function Ke(b){const g=Math.max(0,Math.min(Mr?.18:.045,(b-De)/1e3));if(De=b,te&&C.showcase&&!document.hidden&&!ce&&C.showcase.draw(b)&&i.render(e,x),!document.hidden&&!te&&!ce){const D=Y===void 0?-1:b-Y,O=V&&D>=0;if(O&&We(),Mr){const I=Math.max(1,Math.ceil(g/.025));for(let B=0;B<I;B++)C.tick(g/I,Sa&&B+1<I)}else C.tick(g);if(C.cameraSpan&&oe===void 0&&!_e){const I=Math.max(A,C.cameraSpan());Math.abs(I-y)>.015&&(y+=(I-y)*Math.min(1,g*5),_(...S))}ve(b),C.singleAttemptFinished?.()||O&&(V.settled()||D>=1100)?ct():b-He>=((ei||se==="neko-print"||se==="curry-dam")&&oe===void 0&&b-_t>650?82:25)&&(He=b,Re(),i.render(e,x))}requestAnimationFrame(Ke)}i.render(e,x),requestAnimationFrame(Ke)}const ro=Math.PI*2,{sin:it,cos:Ft,sqrt:so,pow:gi,exp:l_}=Math,Zi=i=>Math.min(1,Math.max(0,i)),qi=i=>l_(-i*i),On=i=>mi.smoothstep(i,0,1),Ht=i=>new Fe(i);class ya{constructor(){this.vertices=[],this.colors=[],this.indices=[]}sweep(e,t,n){for(let a=0;a<=e;a++){const r=this.vertices.length/3;for(let s=0;s<t;s++){const[o,u,l,d]=n(a/e,ro*s/t);if(this.vertices.push(o,u,l),this.colors.push(d.r,d.g,d.b),a===0)continue;const h=r+s,c=r+(s+1)%t;this.indices.push(h-t,c-t,h,h,c-t,c)}}}addTo(e,t,n){const a=new Lt;a.setAttribute("position",new Qe(this.vertices,3)),a.setAttribute("color",new Qe(this.colors,3)),a.setIndex(this.indices),a.computeVertexNormals();const r=new lt(a,new La({...n,vertexColors:!0}));return r.name=t,r.castShadow=r.receiveShadow=!0,e.add(r),r}}function c_(){const i=new Qt;i.name="Peeled prawn";const e=new ya,t=new ya,n=Ht(16771800),a=Ht(15918817),r=Ht(16741953),s=Ht(13265478),o=Ht(16768942);e.sweep(224,44,(h,c)=>{const p=it(c),v=Ft(c),x=-1.65+2.69*h,m=8.45*h+.12*it(10*h)+.14*it(c+.6)+.095*it(c*2+h*4)+.035*it(5*c+19*h),f=m-Math.round(m),M=so(1-gi(1-Zi(h/.104),2)),w=.31-.185*On((h-.19)/.84),S=qi(f/.105),A=.034*it(ro*m-1.3)-.045*S+.035*it(c*5+h*17)+.024*Ft(c*8-m*4)+.014*it(13*c+74*h)+.01*it(7*c-133*h),y=w*M*(1+A)*(1-On((h-.973)/.027)),R=.052*it(ro*x/2.69)*it(Math.PI*h),_=On((.57*v-.78*p+.14)/.98),T=qi((f+.083)/(.09+.08*_))*(.8+.2*it(11*c+130*h))*On((h-.095)*10),P=n.clone().lerp(a,.56+.36*Ft(m*6+c)).lerp(o,.28*(1-v)+.14*p).lerp(r,Zi(T*(.36+_)+.67*On((h-.86)/.14))).lerp(s,S*(.11+.25*_));return[x,y*v*.87,R+y*p,P]}),e.addTo(i,"Segmented flesh",{roughness:.29,clearcoat:.68,clearcoatRoughness:.16,ior:1.38,sheen:.22,sheenColor:16768967,sheenRoughness:.42});const u=Ht(16744760),l=Ht(13183500),d=Ht(16758361);for(const h of[-1,1])for(const c of[!1,!0]){const p=c?h>0?1.65:1.6:1.57,v=c?.265:.103;t.sweep(42,40,(x,m)=>{const f=it(m),M=Ft(m),w=.91+(p-.91)*x,S=gi(Math.max(0,it(Math.PI*x)),.48)*(.6+.62*x),A=gi(.5+.5*Ft(12*f+.5*it(5*x)),5),y=.006+h*(v*x+(c?.014:-.015)*it(x*Math.PI)),R=(c?-.02:.013)*S+.025*x*x,_=u.clone().lerp(l,Zi(.86*x+.27*f*f)).lerp(d,.38*A+.27*(1-x));return[w,R+S*M*(.039+.012*A),y+S*f*(c?.096:.075),_]})}return t.addTo(i,"Four fluted tail blades",{roughness:.26,clearcoat:.86,clearcoatRoughness:.14,ior:1.42}),i}function u_(){const i=new Qt,e=new Qt;i.name="Pouring ladle",i.add(e),e.position.set(.68,.12,-.48),e.rotation.y=Math.atan2(.48,.68);const t=Math.hypot(.68,.48),n=new ya,a=new ya,r=new ya,s=Ht(14144463),o=Ht(12620631),u=Ht(16448250),l=.325;function d(m){const f=Ft(m),M=it(m),w=qi((1+f)/.054),S=f*(.686+(t-.686)*w),A=.54*M*(1-.19*w),y=.12+.12*f+.105*Math.max(0,f)**2;return{x:S,y,z:A}}n.sweep(56,120,(m,f)=>{const{x:M,y:w,z:S}=d(f),A=m*56,y=Math.PI*Zi((A-24)/8),R=Math.min(1,A/24,(56-A)/24),_=.011*(1-Ft(y)),T=R*(1+_),P=-l+(l+w)*R*R+.009*it(y)-_*(1-R),k=.97+.023*it(420*R+3*it(f))+.012*Ft(77*f),C=s.clone().lerp(o,(1-On(P/.27))*(A<=24?.71:.19)).lerp(u,On((R-.94)/.06)).multiplyScalar(k);return[M*T,P-.12,S*T,C]});const h=m=>Math.sign(m)*gi(Math.abs(m),.32);n.sweep(52,32,(m,f)=>{const M=.623+3.2*m,w=.096+.036*qi(m/.055)+.022*m,S=so(1-gi(Zi((m-.96)/.04),2)),A=h(it(f)),y=s.clone().lerp(u,.12+.34*A*A).multiplyScalar(.96+.036*it(80*A));return[M,.135+.53*m+.052*On(m/.064)+S*(.02*h(Ft(f))+.007*A*A),w*A*S,y]});for(const m of[-1,1])n.sweep(10,16,(f,M)=>{const w=.032*it(f*Math.PI);return[.614-.026*Ft(f*Math.PI),.121+w*Ft(M),m*.069+w*it(M),u]});n.addTo(e,"Brushed steel",{metalness:.84,roughness:.26,clearcoat:.22});const c=Ht(16757782),p=Ht(10375172),v=Ht(16768074);function x(m,f){const{x:M,y:w,z:S}=d(m),A=f*Math.min(1,so((l+.005)/(l+w))),y=.005+.009*gi(f,18)*On(w/.035)+.0028*f*it(14*f+5*Ft(m))*it(3*m);return{x:A*M,y:y-.12,z:A*S}}a.sweep(28,120,(m,f)=>{const{x:M,y:w,z:S}=x(f,m),A=c.clone().lerp(p,Zi(.24+.65*M+.33*gi(m,5)-.3*S)).lerp(v,.56*qi((M+.24)/.29)*qi((S-.21)/.19));return[M,w,S,A]}),a.addTo(e,"Golden wax",{roughness:.18,clearcoat:.88,clearcoatRoughness:.09,ior:1.46});for(let m=0;m<36;m++){const f=-.96+.043*m+.062*it(m*4.7),M=m<30?.94+.027*Ft(11*m):.33+.28*it(m*33),{x:w,y:S,z:A}=x(f,M),y=.007+.014*(.5+.5*Ft(1.8*m));r.sweep(6,8,(R,_)=>{const T=y*it(R*Math.PI);return[w-y*Ft(R*Math.PI),S+.72*T*Ft(_),A+T*it(_),v]})}return r.addTo(e,"Bubbles at the rim",{roughness:.14,clearcoat:1,metalness:.28}),i}const da=new z;function $t(i,e,t,n,a,r){const s=2*Math.PI*a/4,o=Math.max(r-2*a,0),u=Math.PI/4;da.copy(e),da[n]=0,da.normalize();const l=.5*s/(s+o),d=1-da.angleTo(i)/u;return Math.sign(da[t])===1?d*l:o/(s+o)+l+l*(1-d)}class Rr extends bi{constructor(e=1,t=1,n=1,a=2,r=.1){const s=a*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:a,radius:r},s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const u=new z,l=new z,d=new z(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,c=this.attributes.normal.array,p=this.attributes.uv.array,v=h.length/6,x=new z,m=.5/s;for(let f=0,M=0;f<h.length;f+=3,M+=2)switch(u.fromArray(h,f),l.copy(u),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[f+0]=d.x*Math.sign(u.x)+l.x*r,h[f+1]=d.y*Math.sign(u.y)+l.y*r,h[f+2]=d.z*Math.sign(u.z)+l.z*r,c[f+0]=l.x,c[f+1]=l.y,c[f+2]=l.z,Math.floor(f/v)){case 0:x.set(1,0,0),p[M+0]=$t(x,l,"z","y",r,n),p[M+1]=1-$t(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),p[M+0]=1-$t(x,l,"z","y",r,n),p[M+1]=1-$t(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),p[M+0]=1-$t(x,l,"x","z",r,e),p[M+1]=$t(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),p[M+0]=1-$t(x,l,"x","z",r,e),p[M+1]=1-$t(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),p[M+0]=1-$t(x,l,"x","y",r,e),p[M+1]=1-$t(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),p[M+0]=$t(x,l,"x","y",r,e),p[M+1]=1-$t(x,l,"y","x",r,t);break}}static fromJSON(e){return new Rr(e.width,e.height,e.depth,e.segments,e.radius)}}const d_=""+new URL("curry-wood-DhhR1Q23.webp",import.meta.url).href,h_=-3.47,oo=.625,pr=-.32,lo=8;function Da(i,e,t,n,a,r){const s=new lt(e,t);return s.position.set(n,a,r),s.receiveShadow=!0,i.add(s),s}function f_(i){const e=new Jc().load(d_);e.colorSpace=Wt,e.anisotropy=4;const t=new Rn({map:e,roughness:.54});t.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`
      vec2 p = (vMapUv-.5)*vec2(30.,-24.);
      vec2 fold = 1.-abs(mod(p/vec2(5.35,5.7)+vec2(.53,.72),2.)-1.);
      vec2 uvDesk = vec2(.025,.108)+vec2(.95,.61)*fold;
      vec2 tray = abs(p-vec2(.06,-3.39))-vec2(2.21,.76);
      vec2 pan = abs(p-vec2(.06,.70))-vec2(1.99,2.565);
      float gap = min(length(max(tray,0.)),length(max(pan,0.))-.5);
      float ao = .39+.61*smoothstep(-.055,.22,gap);
      diffuseColor.rgb *= texture2D(map,uvDesk).rgb*ao*vec3(.89,.86,.79);
    `)},Da(i,new Xn(30,24).rotateX(-Math.PI/2),t,0,pr,0);const n=new Rn({map:e,roughness:.48});n.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`
      vec3 fibres = texture2D(map,vMapUv).rgb;
      diffuseColor.rgb *= fibres*vec3(1.52,2.16,3.16)+vec3(.059,.028,.010);
    `)};const a=n.clone();a.onBeforeCompile=(s,o)=>{n.onBeforeCompile(s,o),s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 edge = (vec2(.458,.275)-abs(vMapUv-vec2(.5,.436)))*vec2(4.65,2.55);
      diffuseColor.rgb *= .49+.51*smoothstep(-.02,.135,min(edge.x,edge.y));
    `)};function r(s,o,u,l,d,h,c=!1,p=!1){const v=new Rr(s,o,u,3,.013),x=v.getAttribute("uv"),m=v.getAttribute("position");for(let M=0;M<m.count;M++){const w=m.getX(M),S=m.getY(M),A=m.getZ(M);x.setXY(M,.5+w*(p?.215:.207),p?.436-A*.62/1.58:.426-.105*A+.48*S+.045*l+.04*h)}const f=Da(i,v,p?a:n,l,d,h_+h);c&&(f.rotation.y=Math.PI/2),f.castShadow=!0}r(4.46,.16,1.565,0,.08,0,!1,!0),r(4.2,-pr,1.34,0,pr/2,0);for(const s of[-1,1])r(4.268,.235,.088,0,.2575,.746*s),r(1.58,.238,.104,2.188*s,.2575,0,!0)}function p_(i){const e=[[-.026,-.2],[0,0],[.012,.128],[.02,.164],[.035,.191],[.054,.206],[.078,.211],[.174,.216],[.199,.214],[.216,.202],[.22,.185],[.215,.168],[.204,.16],[.177,.15],[.084,.14],[.061,pr]],t=[],n=[],a=[],r=[],s=22,o=4*(s+1);for(let d=0;d<e.length;d++){const[h,c]=e[d],p=e[Math.max(d-1,0)],v=e[Math.min(d+1,e.length-1)],x=new Le(p[1]-v[1],v[0]-p[0]).normalize();for(let m=0;m<4;m++){const f=m===0||m===3?1.99:-1.99,M=m<2?2.565:-2.565;for(let w=0;w<=s;w++){const S=(m+w/s)*Math.PI/2,A=Math.cos(S),y=Math.sin(S),R=m*(s+1)+w;if(t.push(f+A*(.44+h),c,M+y*(.44+h)),r.push(A*x.x,x.y,y*x.x),n.push(S*.44+(m>0?3.98:0)+(m>1?5.13:0)+(m>2?3.98:0),c+h),d){const _=d*o+R,T=d*o+(R+1)%o;a.push(_-o,T-o,_,_,T-o,T)}}}}const u=new Lt;u.setAttribute("position",new Qe(t,3)),u.setAttribute("normal",new Qe(r,3)),u.setAttribute("uv",new Qe(n,2)),u.setIndex(a);const l=new Rn({color:15328995,metalness:.83,roughness:.29,envMapIntensity:1.12});l.onBeforeCompile=d=>{d.vertexShader=`varying vec2 vBrush;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBrush=uv;`),d.fragmentShader=`varying vec2 vBrush;
`+d.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      vec2 grit = floor(vBrush*vec2(36.,407.));
      float brush = fract(52.982*fract(dot(grit,vec2(.06711,.00584))));
      float scratch = fract(52.982*fract(dot(floor(vBrush*vec2(189.,165.)),vec2(.06711,.00584))));
      roughnessFactor += .135*(brush-.5)+.09*(scratch-.5);
      diffuseColor.rgb *= (.855+.27*brush+.11*scratch)
        *mix(vec3(.38,.57,.54),vec3(1.),smoothstep(-.01,.246,vBrush.y));
    `)},Da(i,u,l,0,0,oo)}const m_=`
  uniform float uTime;
  uniform vec4 uWaves[${lo}];
  varying vec2 vBath, vSlope;
`+pn.shadow.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  vBath=position.xz;
  vSlope=vec2(0.);
  for(int i=0;i<${lo};i++){
    vec4 drop=uWaves[i];
    float age=uTime-drop.z;
    if(age>=0. && age<2.25 && drop.w>0.){
      vec2 ray=vBath-drop.xy;
      float d=length(ray);
      float behind=age*1.76-d;
      float envelope=exp(-4.7*abs(behind-.13)-1.12*age)
        * smoothstep(-.115,.05,behind) * smoothstep(.0,.10,d);
      vSlope+=ray/max(.01,d)*drop.w*envelope*cos(behind*32.+2.*age);
    }
  }
`),g_=`
  #include <common>
  #include <bsdfs>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>
  varying vec2 vBath, vSlope;
  uniform float uTime;
  uniform float coldMix;

  float speck(vec2 q){
    return fract(52.982*fract(dot(floor(q),vec2(.06711,.00584))));
  }
  // Two oblique sets of refracted light streaks on the brushed bottom.
  vec3 lightLines(float phase,float gain){
    vec3 d=abs(sin(vec3(phase)+vec3(.045,0.,-.055)));
    return gain*(.57*exp(-d*13.)+.22*exp(-d*3.2));
  }
  void main(){
    vec2 p=vBath;
    vec2 corner=abs(p)-vec2(1.99,2.565);
    float edge=.44-(min(max(corner.x,corner.y),0.)+length(max(corner,0.)));
    if(edge<-.003) discard;
    float t=uTime*.65;
    vec2 swash=sin(p.yx*vec2(8.,5.)+vec2(t,-t))+.64*sin(mat2(11.,-4.,9.,13.)*p+t);
    vec2 tilt=vSlope+.047*swash+.023*sin(p.yx*28.+swash-t*1.6);
    vec2 q=p+tilt*.112;
    float light=smoothstep(-3.2,3.55,q.y);
    vec3 water=mix(vec3(.067,.242,.237),vec3(.24,.60,.637),light);
    water+=coldMix*vec3(.11,.11,.25);
    water+=vec3(.022,.045,.055)*sin(q.x*2.6+.87*sin(q.y*2.1));
    float wall=1.-smoothstep(.0,.37,edge+.032*swash.x);
    water*=1.-.37*wall;
    water+=vec3(.105,.19,.215)*wall*pow(abs(sin(19.*edge+tilt.y)),5.)*light;
    vec2 warp=sin(mat2(2.3,-3.7,3.8,1.94)*q+t*.36)+.38*sin(q.yx*7.4+t);
    vec2 c=q+warp*.086+.035*sin(13.*q+warp+t*.44);
    float a=5.5*c.y+1.28*sin(3.4*c.x+c.y+t*.29)+.5*sin(4.7*c.y-c.x+t*.39);
    float b=4.65*c.x+1.08*sin(3.5*c.y-c.x+t*.54)+.62*sin(5.9*c.x+c.y);
    float focus=clamp(.2+.65*light+.27*abs(q.x),0.,1.)*(1.-.52*wall);
    vec3 sun=lightLines(a,.64*pow(abs(cos(b*.58)),5.))
            +lightLines(b,.44*pow(abs(sin(a*.69)),7.));
    water+=sun*vec3(.84,.76,.58)*focus;
    float fine=speck(q*vec2(88.,326.))-.5;
    water+=fine*.036+.022*(speck(q*vec2(4.,219.))-.5);
    water*=.64+.36*getShadowMask();

    // Skylight reflection, skewed toward the far left with broken muntins.
    vec2 w=p-vec2(-1.89,-1.68)+tilt*.32;
    w.y+=.44*w.x;
    w.x-=.085*w.y;
    vec2 frame=abs(fract((w+vec2(.09,.14))/vec2(.53,.465))-.5);
    float pane=(1.-smoothstep(.336,.465,frame.x))*(1.-smoothstep(.332,.465,frame.y));
    pane*=1.-smoothstep(.028,.076,abs(frame.y-.24));
    float vertical=1.-smoothstep(.34,.47,frame.x);
    float horizontal=1.-smoothstep(.34,.47,frame.y);
    float windowLight=vertical*horizontal*(1.-.57*pane)
      *(1.-smoothstep(.42,1.34,length(w*vec2(1.21,.97))));
    water=mix(water,vec3(.74,.837,.971),windowLight*.92*smoothstep(.01,.105,edge));
    float fleck=dot(tilt,vec2(-.71,-.71));
    water+=vec3(.68,.83,1.)*smoothstep(.17,.56,fleck)*(1.+.3*swash.x);
    water-=vec3(.052,.095,.092)*smoothstep(.06,.4,-fleck);
    float lip=1.-smoothstep(.001,.009,abs(edge-.012));
    water+=vec3(.81,.965,1.)*lip*(.26+.74*smoothstep(-.75,1.,swash.x+swash.y));
    gl_FragColor=sRGBTransferEOTF(vec4(clamp(water,0.,1.),1.));
    #include <colorspace_fragment>
  }
`;function __(i){const e=new Qt;i.add(e),f_(e),p_(e);const t=Array.from({length:lo},()=>new pt(0,0,-10,0)),n={value:0},a={value:0},r=new Qt,s=new Rr(.53,.41,.54,3,.076),o=new La({color:11858687,opacity:.56,transparent:!0,roughness:.21,metalness:.12,clearcoat:.85,depthWrite:!1});e.add(r),r.visible=!1;for(const[h,[c,p]]of[[-1.77,-1.26],[-1.41,-1.78],[-1.79,-.56],[1.66,-1.48],[1.24,-1.94],[1.68,1.46],[1.82,2.13],[-1.34,2.86],[-1.88,2.39],[.43,2.85]].entries())Da(r,s,o,c,0,p).rotation.set(.26*Math.sin(h),.72*h,.36*Math.cos(h));const u=new jt({lights:!0,toneMapped:!1,uniforms:{...$c.clone(fe.lights),uTime:n,uWaves:{value:t},coldMix:a},vertexShader:m_,fragmentShader:g_});Da(e,new Xn(4.87,6.02,134,166).rotateX(-Math.PI/2),u,0,0,oo);let l=0,d=-10;return{group:e,cool(h){a.value=h,r.visible=h>0,r.position.y=-.36*(1-h),r.children.forEach((c,p)=>{c.position.y=.05+.04*Math.sin(n.value*2.7+p),c.rotation.z=.22*Math.cos(p)+.07*Math.sin(n.value*3+p)})},ripple(h,c,p){p<=0||n.value-d<.083||(t[l].set(h,c-oo,n.value,Math.min(p,1.45)),l=(l+1)%t.length,d=n.value)},tick(h){if(h<n.value){for(const c of t)c.w=0;d=-10}n.value=h}}}const _u=""+new URL("yobi-gifts-DU2bpaHA.webp",import.meta.url).href;function v_(){const i=new Po(1,0),e=i.attributes.position;for(let d=0;d<e.count;d++){const h=e.getX(d),c=e.getY(d),p=e.getZ(d),v=1+.19*Math.sin(12*h+34*c+9*p);e.setXYZ(d,h*v,c*v+.18*h*h,p*v)}i.computeVertexNormals();const t=new Rn({roughness:.31,metalness:.11,envMapIntensity:.55}),n=()=>{const d=new Ao(i,t,6900);return d.instanceMatrix.setUsage(ld),d.frustumCulled=!1,d.count=0,d},a=n(),r=n(),s=new bt,o=new Fe,u=[16437348,16365621,14255635,16638609,16768102,11756298,15113496,16772002,16102437].map(d=>new Fe(d));function l(d){let h=0,c=0;for(const p of d.flakes){const v=p.r?r:a,x=p.r?c++:h++,m=p.size;p.r?(s.position.set(p.along,-Math.cos(p.angle)*p.r,-Math.sin(p.angle)*p.r),s.rotation.set(p.angle+.38*p.spin,1.57-p.spin,p.tone*2.8,"XYZ")):(s.position.set(p.x,p.y,p.z),s.rotation.set(p.tone-.5,-p.spin,Math.cos(p.spin)*.51,"YXZ")),s.scale.set(m*1.49,m*(.45+p.tone*.62),m*(.84+.18*Math.sin(p.spin))),s.updateMatrix(),v.setMatrixAt(x,s.matrix),o.copy(u[Math.floor(p.tone*u.length)]),p.r&&o.multiplyScalar(.47+Math.min(.61,Math.max(0,p.r-.24)*2.3)),v.setColorAt(x,o)}a.count=h,r.count=c;for(const p of[a,r])p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0)}return{sole:a,coat:r,sync:l}}function x_(){const i=new lt(new Xn(1,1),new jt({vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.077,.041,.014,.52*(1.-smoothstep(.09,.5,length(p))));}",transparent:!0,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.renderOrder=4,i}function M_(){const i=new Qt,e=new Jc,t=e.load(_u);t.colorSpace=Wt,t.repeat.set(1/3,1);const n=new La({roughness:.25,metalness:.08,clearcoat:.65,clearcoatRoughness:.22,color:1387313}),a=new wo(2.24,112).rotateX(-Math.PI/2),r=a.getAttribute("position");for(let m=0;m<r.count;m++)m&&r.setY(m,.015);a.computeVertexNormals();const s=new Lo([[2.22,.014],[2.27,.02],[2.34,.048],[2.39,.095],[2.45,.135],[2.48,.142],[2.475,.09],[2.39,0],[2.19,-.095],[1.3,-.18],[1.18,-.24],[1.1,-.24]].map(([m,f])=>new Le(m,f)),112),o=new La({color:1389108,roughness:.21,metalness:.23,side:Jt,clearcoat:.6});i.add(new lt(s,o),new lt(a,n));const u=new Rn({color:15447140,metalness:.83,roughness:.26});for(const[m,f]of[[2.47,.145],[2.31,.045],[2.18,.018]]){const M=new lt(new Io(m,.013,6,112),u);M.rotation.x=-Math.PI/2,M.position.y=f,i.add(M)}const l=new lt(new Xn(3.4,2.58,28,24),new Rn({color:16049606,roughness:.9,side:Jt})),d=l.geometry.getAttribute("position");for(let m=0;m<d.count;m++)d.setZ(m,.009*Math.sin(d.getX(m)*8)+.08*Math.pow(Math.max(d.getX(m)*.59,0),5)+.045*Math.pow(Math.max(d.getY(m)*.78,0),8));l.geometry.computeVertexNormals(),l.rotation.set(-Math.PI/2,0,-.22),l.position.set(-.12,.067,-.05),i.add(l);const h=new Xn(1,1,10,28),c=h.getAttribute("position"),p=[];for(let m=0;m<c.count;m++){const f=c.getX(m)*2,M=c.getY(m)+.5,w=Math.pow(Math.sin(M*Math.PI),.72)*(.71-.34*M);c.setXYZ(m,w*f*(1+.12*(Math.floor(m/11)%2)),M*1.55,.08*Math.abs(f)+.14*M*M+.024*Math.sin(35*M));const S=Math.abs(f)<.05||Math.abs((M-.26*Math.abs(f))*6%1)<.1;p.push(.013+.022*M+(S?.039:0),.068+.068*M+(S?.085:0),.008)}h.setAttribute("color",new Qe(p,3)),h.computeVertexNormals();const v=new lt(h,new Rn({vertexColors:!0,roughness:.58,side:Jt}));return v.rotation.set(-Math.PI/2,0,.42),v.position.set(-.53,.157,-.13),i.add(v),{group:i,set:m=>{m?(t.offset.x=(m-4)/3,n.map=t,n.color.set(16777215),o.color.set(m===5?1052699:11301173)):(n.map=null,n.color.set(1059890),o.color.set(1389108)),n.needsUpdate=!0}}}const ha=Math.PI*2,ba=(i,e,t)=>Math.max(e,Math.min(t,i)),S_=i=>.31-.145*ba((i+1.38)/2.45,0,1)-.12*ba((-i-1.37)*3,0,1);class Mc{constructor(){this.flakes=[],this.wrapped=[],this.cells=new Uint16Array(5412),this.layers=new Uint16Array(252),this.spread=0,this.seed=617}random(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}drop(e,t,n){if(this.flakes.length>6700)return;const a=()=>this.random(),r=ba(n*.06,0,1),s=a()*ha,o=e+(a()-.5)*.14,u=t+(a()-.5)*.14;for(let l=0;l<4;l++){let d=s+l*1.57+(a()-.5)*1.2;const h=2+Math.floor(a()*4),c=.057+r*.032+a()*.037;let p=o,v=u;for(let x=0;x<h;x++){if(d+=(a()-.5)*1.55,p+=Math.cos(d)*c,v+=Math.sin(d)*c,Math.abs(p)>2.35||v<-2.27||v>3.53)continue;const m=Math.floor((p+2.45)*13)+66*Math.floor((v+2.38)*13),f=this.cells[m];if(f>=12)break;this.cells[m]=f+1,this.flakes.push({x:p,z:v,y:.028+f*.026+a()*.037,size:(.057+.032*a())*(1.24-.47*x/h),tone:a(),spin:d,angle:0,r:0,along:0})}}}wrap(e,t,n){const a=this.wrapped.length;for(const r of this.flakes){if(r.r)continue;const s=r.z-t,o=r.x-e;if(s<-1.71||s>1.08||Math.abs(o)>.83)continue;const u=ba(Math.floor((s+1.71)*5),0,13),l=S_(s);if(Math.abs(o)>l+.16+Math.min(.27,this.spread*.27))continue;const d=o/(l+.08)*1.16-n,h=Math.floor((d%ha+ha)%ha/ha*18),c=u*18+h,p=this.layers[c];p>=22||(this.layers[c]=p+1,r.r=l+.012+Math.min(.52,p*.025)+r.size*(.15+r.tone)+r.y*.4,r.angle=d,r.along=s,this.wrapped.push(r),this.spread=Math.max(this.spread,r.r+r.size))}return this.wrapped.length-a}width(e){const t=new Float32Array(14),n=new Float32Array(14);for(const a of this.wrapped){const r=ba(Math.floor((a.along+1.71)*5),0,13),s=a.r*Math.sin(a.angle+e);n[r]=Math.max(n[r],s+a.size),t[r]=Math.min(t[r],s-a.size)}return Math.round(Math.max(...n.map((a,r)=>a-t[r]))*50)/10}load(e,t){let n=0;for(const a of this.flakes)!a.r&&Math.abs(a.x-e)<.55&&Math.abs(a.z-t)<1.25&&n++;return n}get score(){if(!this.wrapped.length)return 0;let e=0,t=0;for(const n of this.layers)e+=Math.min(1,n*.48),t+=Math.min(1,n/5);return Math.min(100,Math.round(77*e/this.layers.length+23*t/this.layers.length))}}const ds={ja:["広告を見て3種類からランダムで1つ","今は広告がありません","広告の視聴を中断しました","広告を再生できませんでした"],ko:["광고를 보고 3종 중 1개 무작위로 받기","지금은 광고가 없어요","광고 시청을 중단했어요","광고를 재생할 수 없어요"],en:["Watch an ad for 1 of 3 random extras","No ad is available right now","Ad closed early","Could not play the ad"]};function y_(i){if(new Set(i.items).size!==3)throw Error("Three unique surprises required");const e=i.lang==="ja"?ds.ja:i.lang==="ko"?ds.ko:ds.en,t=new AbortController,n={},a=[...i.items];let r=!1,s=!1;function o(){const u=window.KoyoTapNikoReward;if(u?.game===i.slug&&!r&&!t.signal.aborted&&i.valid())return u}return{label:e[0],get available(){const u=o()?.state();return!s&&(u==="ready"||u==="ask")},dispose(){t.abort()},async watch(u){const l=o();if(!l||s)return"";s=!0;try{const d=await l.watch(u,{round:n,signal:t.signal,items:a,pause:i.pause,grant(h){return r||t.signal.aborted||!i.valid()||!a.includes(h)?!1:(r=i.grant(h),r)}});return t.signal.aborted||r?"":d==="empty"?e[1]:d==="closed"?e[2]:["error","failed","timeout","invalid","off"].includes(d)?e[3]:""}catch{return t.signal.aborted?"":e[3]}finally{s=!1}}}}const Sc=["sakura-porcelain","abalone-lacquer","hammered-gold"],b_=[4,5,6];function E_(i){const e=i.querySelector(".play"),t=e.querySelector("#hint"),n=e.querySelector("#advance");let a=0;function r(){if(a=0,e.hidden||!e.clientWidth)return;e.removeAttribute("data-stack"),t.style.removeProperty("font-size");const u=!n.hidden&&!!n.textContent&&n.textContent===t.textContent;if(e.toggleAttribute("data-action-only",u),u)return;function l(){const d=parseFloat(getComputedStyle(t).fontSize);if(t.scrollWidth>t.clientWidth){const h=Math.floor(d*t.clientWidth/t.scrollWidth);t.style.fontSize=Math.max(12,h)+"px"}}l(),t.scrollWidth>t.clientWidth&&(e.setAttribute("data-stack",""),t.style.removeProperty("font-size"),t.style.whiteSpace="nowrap",l(),t.style.removeProperty("white-space"))}const s=()=>{a||(a=requestAnimationFrame(r))};new MutationObserver(s).observe(e,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["hidden"]});let o=0;new ResizeObserver(()=>{o!==e.clientWidth&&(o=e.clientWidth,s())}).observe(e),document.fonts.ready.then(s),s()}function A_(i){if(!i||i.state!=="running"||document.hidden)return;const e=i.createGain(),t=i.currentTime;e.connect(i.destination);for(const[n,a,r]of[[176,.056,.075],[1174,.035,.32],[2981,.021,.23],[5037,.012,.13]]){const s=i.createOscillator(),o=i.createGain();s.frequency.value=n,o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(a,t+.002),o.gain.exponentialRampToValueAtTime(1e-4,t+r),s.connect(o).connect(e),s.start(t),s.stop(t+r+.002)}return e}function T_(i,e,t,n){const a=Mi[e],r=document.createElement("div");r.className="ebi-plates",r.hidden=!0,r.innerHTML='<button type="button"><b></b><strong></strong><small></small><img alt=""></button><output></output>';const s=r.querySelector("button"),o=r.querySelector("small"),u=r.querySelector("img"),l=r.querySelector("output");return r.querySelector("b").textContent=a.ad,r.querySelector("strong").textContent=a.prize,u.alt=a.plates.join(" / "),u.src=_u,i.append(r),function(h){let c=!0,p=!1,v=0,x=!1,m=0,f=0;const M=()=>c&&h();function w(){c=!1,clearTimeout(m),clearTimeout(f),A.dispose(),s.onclick=null,r.hidden=!0,l.textContent="",x&&(x=!1,t(!1))}function S(){!v||!M()||x||p||(w(),n(v))}const A=y_({slug:"ebi-sample",lang:e,items:Sc,valid:M,pause(R){!c||x===R||(x=R,t(R),R||S())},grant(R){const _=b_[Sc.indexOf(R)];return!_||!M()||!p||v?!1:(v=_,!0)}});function y(){if(clearTimeout(m),!M()){w();return}const R=p||x,_=R||A.available;r.hidden=!_&&!l.textContent,s.hidden=!_,s.disabled=R;const T=R?a.pending:a.terms;o.textContent!==T&&(o.textContent=T),m=window.setTimeout(y,500)}return s.onclick=async R=>{if(p||x||!A.available)return;clearTimeout(f),l.textContent="",p=!0;const _=A.watch(R);y();const T=await _;if(M()){if(p=!1,v){S();return}T&&(l.textContent=a.feedback[Mi.en.feedback.indexOf(T)]??T,f=window.setTimeout(()=>{l.textContent="",y()},3200)),y()}},y(),w}}function w_(i,e,t,n,a,r){const s=i.closest("main"),o=s.querySelector(".stage"),u=s.querySelector("#sound"),l=i.querySelector(".result"),d=l.querySelector("#detail"),h=l.querySelector("#score");o.append(u,l.querySelector("#rank")),l.querySelector("#share").textContent=Mi[e].share,E_(i);let c=0,p=!1,v,x;const m=()=>{v?.disconnect(),v=void 0},f=T_(l,e,S=>{p=S,S&&m(),t(S)},n),M=()=>s.isConnected&&s.dataset.phase==="result";u.addEventListener("click",m),document.addEventListener("visibilitychange",()=>{document.hidden&&m()});function w(){if(!M()){cancelAnimationFrame(c),m(),x?.(),x=void 0;return}if(x)return;x=f(M),d.textContent=cu(e,a()),d.hidden=!1;const S=h.textContent,A=parseInt(S,10),y=document.createElement("strong");y.textContent=String(A),h.replaceChildren(y,S.slice(y.textContent.length));const R=performance.now();function _(T){const P=Math.min(1,Math.max(0,(T-R-290)/1250));P<1&&!document.hidden?(y.dataset.count=String(Math.floor(A*(1-(1-P)**1.6))),c=requestAnimationFrame(_)):(delete y.dataset.count,!p&&M()&&(v=A_(r?.())))}_(matchMedia("(prefers-reduced-motion: reduce)").matches?R+1540:R)}new MutationObserver(w).observe(s,{attributes:!0,attributeFilter:["data-phase"]}),w()}const{sin:Fn,cos:hs,max:di,min:fs,PI:or,hypot:fa}=Math,fn=mi.clamp,R_=new z(0,1,0);function C_(i,e){const t=__(i),n=v_(),a=u_(),r=new Qt,s=new Qt,o=x_(),u=M_();i.add(n.sole,a,r,o,u.group),r.add(s),s.add(c_(),n.coat);let l=()=>{};const d=i.background;let h=new Mc,c=0,p=!1,v=!1,x=!1,m=!1,f=0,M=0,w=0,S=0,A=0,y=0,R=0,_=0,T=0,P=0,k=0,C=!1,G=0,L=0,V=0,Q=0,$=0,te=0,Y,j=.53,ie=0,oe=!1,_e=0,Ve=0,De,He=!1;const J=new eu,ne=new bn(R_,0),ve=new z,Re=new Le,ce=new La({color:16100632,roughness:.2,metalness:.14,clearcoat:1}),Ce=new lt(new Ro(.04,.024,1,10),ce);i.add(Ce);const je=new Ao(new Do(.033,7,5),ce,24);je.frustumCulled=!1,i.add(je);const Ue=Array.from({length:24},()=>({x:0,z:0,t:-2,v:0,angle:0}));let ke=0;const Ye=new bt,Oe=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function We(I=8){if(!Y)return;const B=x||oe,Z=B&&!Oe()?di(0,1-I/3.5)**3:0,q=B?di(5.92,5.64/j):di(8.92,5.56/j),H=B?10.8:14.2,re=B?.42+.58*Z:.258,xe=B?-1.32*Z+_e:0,le=B?.16:-.41;Y.aspect=j,Y.fov=mi.radToDeg(2*Math.atan(q*.5/H)),Y.position.set(Fn(xe)*H*Fn(re),H*hs(re),le+hs(xe)*H*Fn(re)),Y.lookAt(0,0,le),Y.updateProjectionMatrix(),Y.updateMatrixWorld()}function gt(I){return Re.set(I.x,-I.z),J.setFromCamera(Re,Y),J.ray.intersectPlane(ne,ve),ve}function mt(I=1){if(f-w<.075)return;w=f;const B=l();if(!B)return;const Z=B.createOscillator(),q=B.createGain(),H=B.currentTime,re=245+Math.random()*390;Z.frequency.setValueAtTime(re,H),Z.frequency.exponentialRampToValueAtTime(re*2.35,H+.053),q.gain.setValueAtTime(1e-4,H),q.gain.exponentialRampToValueAtTime(.025*I,H+.004),q.gain.exponentialRampToValueAtTime(1e-4,H+.067),Z.connect(q).connect(B.destination),Z.start(),Z.stop(H+.075)}function et(){const I=fn(P*.026,0,.38);a.position.set(_,1.22+I,T-.22),a.rotation.z=p?-.06:.14,Ce.position.set(_,a.position.y*.5,T-.11),Ce.rotation.x=-Math.atan(.22/a.position.y),Ce.scale.y=fa(.22,a.position.y),Ce.scale.x=Ce.scale.z=.94+Fn(f*49)*.12,Ce.visible=p&&c===0}function ct(I,B){for(let Z=0;Z<3;Z++){const q=Ue[ke++%24];q.x=I,q.z=B,q.t=f,q.angle=Math.random()*or*2,q.v=.7+Math.random()*1.8}f-w>=.075&&t.ripple(I,B,.62),mt()}function N(I,B){const Z=fa(I-$,B-te);P=fs(14,Z*42);const q=fn(Math.ceil(Z/.115),1,32);for(let H=1;H<=q;H++)h.drop($+(I-$)*H/q,te+(B-te)*H/q,P);$=I,te=B,M=f+.036,C=!0,m=!0,ct(I,B)}function _t(I,B){r.position.set(I,.34,B),r.rotation.y=-or/2,s.rotation.x=y,o.rotation.z=r.rotation.y,o.position.set(I+.06,.01,B+.07),o.scale.set(3.9,1.22,.8)}function Ke(I,B){const Z=I-G,q=B-L,H=di(1,Math.ceil(fa(Z,q)/.052));let re=0;for(let xe=1;xe<=H;xe++)y-=Z/H/fn(.265+h.spread*.26,.31,.5),re+=h.wrap(G+Z*xe/H,L+q*xe/H,y);re&&(C=!0,mt(.86)),G=I,L=B,_t(G,L),fa(Z,q)>.04&&t.ripple(G,L,.38)}function b(){c=0,p=v=x=m=oe=!1,_e=0,De=void 0,y=f=M=k=S=P=0,h=new Mc,n.sync(h),u.set(R),R=0,t.cool(0),i.background=d,t.group.visible=n.sole.visible=a.visible=!0,je.count=0;for(const I of Ue)I.t=-2;u.group.visible=!1,r.position.set(0,.463,-3.47),r.rotation.set(0,0,0),s.rotation.x=0,o.position.set(.025,.169,-3.4),o.rotation.z=0,o.scale.set(4,1.05,1),_=0,T=-.45,et(),We()}function g(){x=!0,k=h.width(y),i.background=null,t.group.visible=n.sole.visible=!1,je.count=0,u.group.visible=!0,r.position.set(.05,di(.47,h.spread+.09),.13),r.rotation.set(0,.27,0),o.position.set(0,.18,.12),o.rotation.z=.27,o.scale.set(4.3,di(1.6,h.spread*2.34),1),We()}function D(){if(C&&(C=!1,n.sync(h)),c===0&&et(),c===1&&!p){const B=Fn(f*4)*.055;r.position.y=.55+B,r.rotation.z=.04+B*.4}if(c===3){const B=fn(S,0,1);r.position.set(G*(1-.55*B),.3+B*1.22,L-1.15*B),r.rotation.set(0,-or/2+.74*B,.37*B),o.position.x=r.position.x+.25*B,o.position.z=r.position.z+.2*B}let I=0;for(const B of Ue){const Z=f-B.t;if(Z>.33)continue;const q=.073+B.v*Z-7.4*Z*Z;q<.03||(Ye.position.set(B.x+hs(B.angle)*Z*1.4,q,B.z+Fn(B.angle)*Z*1.4),Ye.scale.setScalar(.75+.38*Fn(10*Z)),Ye.updateMatrix(),je.setMatrixAt(I++,Ye.matrix))}je.count=I,I&&(je.instanceMatrix.needsUpdate=!0),t.tick(f)}const O={attachAudio(I){l=I},frameView(I,B){Y=I,j=B,We()},reset:b,installReward(I,B,Z,q){w_(I,B,Z,re=>{R=re,q?.()},()=>k,l);const H=I.closest("main").querySelector(".board");H.addEventListener("pointerdown",re=>{!oe||De!==void 0||(De=re.pointerId,Ve=re.clientX,H.setPointerCapture(De))}),H.addEventListener("pointermove",re=>{De!==re.pointerId||!oe||(_e-=(re.clientX-Ve)*5.45/di(H.clientWidth,1),Ve=re.clientX,He=!0)}),H.addEventListener("lostpointercapture",re=>{re.pointerId===De&&(De=void 0)})},input(I,B){if(!Y||x)return;const Z=I==="down",q=I==="up";if(I==="cancel"){p=!1,Ce.visible=!1,c===3&&(S=0);return}if(!Z&&!p)return;const H=gt(B);Z&&(p=!0,A=H.z,V=H.x,Q=H.z),c===0?(_=fn(H.x,-2.21,2.21),T=fn(H.z,-2.13,3.34),Z&&($=_,te=T),(Z||fa(_-$,T-te)>.075)&&N(_,T)):c===1?(G=fn(H.x,-2.03,2.03),L=fn(H.z,-.79,2.51),_t(G,L),r.position.y=.71,q&&(c=2,v=!0,r.rotation.z=0,Ke(G,L),t.ripple(G,L,1),mt(2))):c===2?(Ke(fn(G+H.x-V,-2.03,2.03),fn(L+(H.z-Q)*.74,-.79,2.51)),V=H.x,Q=H.z):c===3&&(S=fn((A-H.z)/1.72,0,1),q&&(S>.57?(S=1,t.ripple(G,L,1.2),e("extinguish"),c=4):S=0)),q&&(p=!1),c===0&&et()},tick(I,B){if(!x){if(f+=I,p&&c===0&&f>=M&&N(_,T),c===4){S+=I;const Z=fs(1,(S-1)/1.28);t.cool(fs(1,Z*4)),n.sole.visible=!1,r.position.set(G*(1-Z)*.45,.36+1.04*(1-Z)-.76*Fn(Z*or),L*(1-Z)+.41*Z-1.15*(1-Z)),r.rotation.set(0,-.83+.98*Z,.33*(1-Z)),o.position.set(r.position.x,.006,r.position.z),Z>.36&&Z<.8&&f-w>.082&&(t.ripple(0,.5,.93),mt(1.5)),Z>=1&&(c=5,r.position.set(0,.94,.3),o.scale.y=2,o.rotation.z=.15)}c===5&&(r.position.y=.94+.035*Fn(f*3.6),t.cool(1)),B||D()}},hint(I){const B=Mi[I];return c===0?B.pour:c===1||c===2&&!h.wrapped.length?B.move:c===2?B.wrap:c===5?B.finish:B.lift},canAdvance(){return!p&&(c===0&&m||c===2&&v&&h.wrapped.length>0||c===5)},finishLabel(I){const B=Mi[I];return c===0?B.dip:c===2?B.pull:c===5?B.finish:""},finish(){O.canAdvance()&&(c?c===2?(c=3,S=0,e("touch")):c===5&&g():(c=1,a.visible=Ce.visible=!1,et(),e("touch")))},score:()=>h.score,detail:I=>cu(I,k),singleAttemptFinished:()=>x,showcase:{open(){oe=!0,ie=performance.now()},close(){oe=!1},draw(I){const B=(I-ie)/1e3;return B>(Oe()?.25:3.8)&&!He?!1:(He=!1,We(B),!0)}}};return O}const P_=Object.freeze(Object.defineProperty({__proto__:null,makeReplica:C_},Symbol.toStringTag,{value:"Module"}));
