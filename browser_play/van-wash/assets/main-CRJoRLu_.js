const Ru=(function(){const e=typeof document<"u"&&document.createElement("link").relList;return e&&e.supports&&e.supports("modulepreload")?"modulepreload":"preload"})(),Pu=function(i,e){return new URL(i,e).href},nl={},Lu=function(e,t,n){let a=Promise.resolve();if(t&&t.length>0){let l=function(u){return Promise.all(u.map(f=>Promise.resolve(f).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const s=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");a=l(t.map(u=>{if(u=Pu(u,n),u in nl)return;nl[u]=!0;const f=u.endsWith(".css"),d=f?'[rel="stylesheet"]':"";if(!!n)for(let _=s.length-1;_>=0;_--){const g=s[_];if(g.href===u&&(!f||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const x=document.createElement("link");if(x.rel=f?"stylesheet":Ru,f||(x.as="script"),x.crossOrigin="",x.href=u,c&&x.setAttribute("nonce",c),document.head.appendChild(x),f)return new Promise((_,g)=>{x.addEventListener("load",_),x.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return a.then(s=>{for(const o of s||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},il=new WeakMap;function Du(i,e,t,n){if(n==="success"&&(t===7||t===3)||t<0||t>6)return!1;let a=il.get(i);if(!a){a=i.createBuffer(1,i.sampleRate,i.sampleRate);let o=7211;const c=a.getChannelData(0);for(let l=0;l<c.length;l++)o=Math.imul(o,1664525)+1013904223>>>0,c[l]=o/2147483648-1;il.set(i,a)}const r=(o,c,l,u,f=.001)=>{const d=i.createBufferSource(),h=i.createBiquadFilter(),x=i.createGain();d.buffer=a,h.type="bandpass",h.frequency.value=u,h.Q.value=.77,x.gain.setValueAtTime(1e-4,o),x.gain.exponentialRampToValueAtTime(l,o+f),x.gain.exponentialRampToValueAtTime(1e-4,o+c),d.connect(h).connect(x).connect(i.destination),d.start(o,o*.173%.25,c)},s=(o,c,l,u,f)=>{const d=i.createOscillator(),h=i.createGain();d.frequency.setValueAtTime(c,o),d.frequency.exponentialRampToValueAtTime(l,o+u),h.gain.setValueAtTime(1e-5,o),h.gain.exponentialRampToValueAtTime(f,o+.002),h.gain.exponentialRampToValueAtTime(1e-5,o+u),d.connect(h).connect(i.destination),d.start(o),d.stop(o+u)};if(t===0&&n==="crackle")r(e,.058,.24,4200),r(e+.023,.078,.33,1100),s(e+.022,337,140,.094,.16),s(e+.028,620,507,.059,.068);else if(t===1&&n==="crackle"){r(e,.52,.1,5100,.027),r(e+.05,.24,.086,1850,.011);for(let o=0;o<6;o++)r(e+o*.049,.019,.075,3250+1500*Math.sin(o+e*100))}else t>=2&&t<=5&&(t!==4||n==="crackle")?(r(e,.36,.075,t===2?2020:660,.025),s(e,t===2?405:182,t===2?730:303,.091,.046),s(e+.104,259,547,.087,.037)):(s(e,278,149,.086,.098),r(e,.059,.14,1320));return!0}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mo="186",Iu=0,al=1,Uu=2,Ma=1,bc=2,va=3,xi=0,Gt=1,pn=2,Bn=0,Sa=1,rl=2,sl=3,ol=4,Nu=5,Oi=100,Vu=101,Fu=102,ku=103,qu=104,Bu=200,Ou=201,zu=202,Gu=203,Ec=204,Tc=205,Wu=206,Hu=207,Xu=208,Ku=209,Yu=210,Zu=211,Ju=212,Qu=213,ju=214,Ms=0,Ss=1,ys=2,Ca=3,bs=4,Es=5,Ts=6,ws=7,go=0,$u=1,ed=2,Tn=0,wc=1,Cc=2,Rc=3,vo=4,Pc=5,Lc=6,Dc=7,Ic=300,Ai=301,Ji=302,dr=303,Fr=304,Rr=306,Ar=1e3,kn=1001,Cs=1002,Dt=1003,td=1004,qa=1005,St=1006,kr=1007,pi=1008,Yt=1009,Uc=1010,Nc=1011,Ra=1012,xo=1013,wn=1014,gn=1015,Cn=1016,Ao=1017,_o=1018,Pa=1020,Vc=35902,Fc=35899,kc=1021,qc=1022,zt=1023,zn=1026,mi=1027,Mo=1028,So=1029,_i=1030,yo=1031,bo=1033,hr=33776,fr=33777,pr=33778,mr=33779,Rs=35840,Ps=35841,Ls=35842,Ds=35843,Is=36196,Us=37492,Ns=37496,Vs=37488,Fs=37489,_r=37490,ks=37491,qs=37808,Bs=37809,Os=37810,zs=37811,Gs=37812,Ws=37813,Hs=37814,Xs=37815,Ks=37816,Ys=37817,Zs=37818,Js=37819,Qs=37820,js=37821,$s=36492,eo=36494,to=36495,no=36283,io=36284,Mr=36285,ao=36286,nd=3200,Sr=0,id=1,ni="",Kt="srgb",yr="srgb-linear",br="linear",et="srgb",qr=7680,ad=519,rd=512,sd=513,od=514,Eo=515,ld=516,cd=517,To=518,ud=519,dd=35044,ll="300 es",En=2e3,La=2001;function hd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fd(){const i=Da("canvas");return i.style.display="block",i}const cl={};function ul(...i){const e="THREE."+i.shift();console.log(e,...i)}function Bc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=Bc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=Bc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Yi(...i){const e=i.join(" ");e in cl||(cl[e]=!0,Le(...i))}function pd(i,e,t){return new Promise(function(n,a){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const md={[Ms]:Ss,[ys]:Ts,[bs]:ws,[Ca]:Es,[Ss]:Ms,[Ts]:ys,[ws]:bs,[Es]:Ca};class Mi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const a=n[e];if(a!==void 0){const r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const a=n.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,e);e.target=null}}}const Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dl=1234567;const ya=Math.PI/180,Ia=180/Math.PI;function $i(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function Oe(i,e,t){return Math.max(e,Math.min(t,i))}function wo(i,e){return(i%e+e)%e}function gd(i,e,t,n,a){return n+(i-e)*(a-n)/(t-e)}function vd(i,e,t){return i!==e?(t-i)/(e-i):0}function ba(i,e,t){return(1-t)*i+t*e}function xd(i,e,t,n){return ba(i,e,1-Math.exp(-t*n))}function Ad(i,e=1){return e-Math.abs(wo(i,e*2)-e)}function _d(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yd(i,e){return i+Math.random()*(e-i)}function bd(i){return i*(.5-Math.random())}function Ed(i){i!==void 0&&(dl=i);let e=dl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Td(i){return i*ya}function wd(i){return i*Ia}function Cd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Rd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ld(i,e,t,n,a){const r=Math.cos,s=Math.sin,o=r(t/2),c=s(t/2),l=r((e+n)/2),u=s((e+n)/2),f=r((e-n)/2),d=s((e-n)/2),h=r((n-e)/2),x=s((n-e)/2);switch(a){case"XYX":i.set(o*u,c*f,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*f,o*l);break;case"ZXZ":i.set(c*f,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*x,c*h,o*l);break;case"YXY":i.set(c*h,o*u,c*x,o*l);break;case"ZYZ":i.set(c*x,c*h,o*u,o*l);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function zi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const gi={DEG2RAD:ya,RAD2DEG:Ia,generateUUID:$i,clamp:Oe,euclideanModulo:wo,mapLinear:gd,inverseLerp:vd,lerp:ba,damp:xd,pingpong:Ad,smoothstep:_d,smootherstep:Md,randInt:Sd,randFloat:yd,randFloatSpread:bd,seededRandom:Ed,degToRad:Td,radToDeg:wd,isPowerOfTwo:Cd,ceilPowerOfTwo:Rd,floorPowerOfTwo:Pd,setQuaternionFromProperEuler:Ld,normalize:Bt,denormalize:zi},Oo=class Oo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),a=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*a+e.x,this.y=r*a+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oo.prototype.isVector2=!0;let Ce=Oo;class ea{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,r,s,o){let c=n[a+0],l=n[a+1],u=n[a+2],f=n[a+3],d=r[s+0],h=r[s+1],x=r[s+2],_=r[s+3];if(f!==_||c!==d||l!==h||u!==x){let g=c*d+l*h+u*x+f*_;g<0&&(d=-d,h=-h,x=-x,_=-_,g=-g);let p=1-o;if(g<.9995){const C=Math.acos(g),M=Math.sin(C);p=Math.sin(p*C)/M,o=Math.sin(o*C)/M,c=c*p+d*o,l=l*p+h*o,u=u*p+x*o,f=f*p+_*o}else{c=c*p+d*o,l=l*p+h*o,u=u*p+x*o,f=f*p+_*o;const C=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=C,l*=C,u*=C,f*=C}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,a,r,s){const o=n[a],c=n[a+1],l=n[a+2],u=n[a+3],f=r[s],d=r[s+1],h=r[s+2],x=r[s+3];return e[t]=o*x+u*f+c*h-l*d,e[t+1]=c*x+u*d+l*f-o*h,e[t+2]=l*x+u*h+o*d-c*f,e[t+3]=u*x-o*f-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,a=e._y,r=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(a/2),f=o(r/2),d=c(n/2),h=c(a/2),x=c(r/2);switch(s){case"XYZ":this._x=d*u*f+l*h*x,this._y=l*h*f-d*u*x,this._z=l*u*x+d*h*f,this._w=l*u*f-d*h*x;break;case"YXZ":this._x=d*u*f+l*h*x,this._y=l*h*f-d*u*x,this._z=l*u*x-d*h*f,this._w=l*u*f+d*h*x;break;case"ZXY":this._x=d*u*f-l*h*x,this._y=l*h*f+d*u*x,this._z=l*u*x+d*h*f,this._w=l*u*f-d*h*x;break;case"ZYX":this._x=d*u*f-l*h*x,this._y=l*h*f+d*u*x,this._z=l*u*x-d*h*f,this._w=l*u*f+d*h*x;break;case"YZX":this._x=d*u*f+l*h*x,this._y=l*h*f+d*u*x,this._z=l*u*x-d*h*f,this._w=l*u*f-d*h*x;break;case"XZY":this._x=d*u*f-l*h*x,this._y=l*h*f-d*u*x,this._z=l*u*x+d*h*f,this._w=l*u*f+d*h*x;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],a=t[4],r=t[8],s=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=n+o+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(s-a)*h}else if(n>o&&n>f){const h=2*Math.sqrt(1+n-o-f);this._w=(u-c)/h,this._x=.25*h,this._y=(a+s)/h,this._z=(r+l)/h}else if(o>f){const h=2*Math.sqrt(1+o-n-f);this._w=(r-l)/h,this._x=(a+s)/h,this._y=.25*h,this._z=(c+u)/h}else{const h=2*Math.sqrt(1+f-n-o);this._w=(s-a)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Oe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,a=e._y,r=e._z,s=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+s*o+a*l-r*c,this._y=a*u+s*c+r*o-n*l,this._z=r*u+s*l+n*c-a*o,this._w=s*u-n*o-a*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,a=e._y,r=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,a=-a,r=-r,s=-s,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+a*t,this._z=this._z*c+r*t,this._w=this._w*c+s*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+a*t,this._z=this._z*c+r*t,this._w=this._w*c+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const zo=class zo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*a,this.y=r[1]*t+r[4]*n+r[7]*a,this.z=r[2]*t+r[5]*n+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*a+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*a+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*a+r[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,a=this.z,r=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*a-o*n),u=2*(o*t-r*a),f=2*(r*n-s*t);return this.x=t+c*l+s*f-o*u,this.y=n+c*u+o*l-r*f,this.z=a+c*f+r*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a,this.y=r[1]*t+r[5]*n+r[9]*a,this.z=r[2]*t+r[6]*n+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,a=e.y,r=e.z,s=t.x,o=t.y,c=t.z;return this.x=a*c-r*o,this.y=r*s-n*c,this.z=n*o-a*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Br.copy(this).projectOnVector(e),this.sub(Br)}reflect(e){return this.sub(Br.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zo.prototype.isVector3=!0;let I=zo;const Br=new I,hl=new ea,Go=class Go{constructor(e,t,n,a,r,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,c,l)}set(e,t,n,a,r,s,o,c,l){const u=this.elements;return u[0]=e,u[1]=a,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],h=n[5],x=n[8],_=a[0],g=a[3],p=a[6],C=a[1],M=a[4],A=a[7],y=a[2],S=a[5],w=a[8];return r[0]=s*_+o*C+c*y,r[3]=s*g+o*M+c*S,r[6]=s*p+o*A+c*w,r[1]=l*_+u*C+f*y,r[4]=l*g+u*M+f*S,r[7]=l*p+u*A+f*w,r[2]=d*_+h*C+x*y,r[5]=d*g+h*M+x*S,r[8]=d*p+h*A+x*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*s*u-t*o*l-n*r*u+n*o*c+a*r*l-a*s*c}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*s-o*l,d=o*c-u*r,h=l*r-s*c,x=t*f+n*d+a*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/x;return e[0]=f*_,e[1]=(a*l-u*n)*_,e[2]=(o*n-a*s)*_,e[3]=d*_,e[4]=(u*t-a*c)*_,e[5]=(a*r-o*t)*_,e[6]=h*_,e[7]=(n*c-l*t)*_,e[8]=(s*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,r,s,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*s+l*o)+s+e,-a*l,a*c,-a*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Or.makeScale(e,t)),this}rotate(e){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Or.makeRotation(-e)),this}translate(e,t){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Or.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Go.prototype.isMatrix3=!0;let De=Go;const Or=new De,fl=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pl=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){const i={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(a,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===et&&(a.r=On(a.r),a.g=On(a.g),a.b=On(a.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===et&&(a.r=Zi(a.r),a.g=Zi(a.g),a.b=Zi(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ni?br:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,s){return a.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,r){return Yi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(a,r)},toWorkingColorSpace:function(a,r){return Yi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(a,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yr]:{primaries:e,whitePoint:n,transfer:br,toXYZ:fl,fromXYZ:pl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:et,toXYZ:fl,fromXYZ:pl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}const He=Dd();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ei;class Id{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ei===void 0&&(Ei=Da("canvas")),Ei.width=e.width,Ei.height=e.height;const a=Ei.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=Ei}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Da("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const a=n.getImageData(0,0,e.width,e.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=On(r[s]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(On(t[n]/255)*255):t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ud=0;class Co{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(zr(a[s].image)):r.push(zr(a[s]))}else r=zr(a);n.url=r}return t||(e.images[this.uuid]=n),n}}function zr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Id.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}let Nd=0;const Gr=new I;class Ft extends Mi{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,n=kn,a=kn,r=St,s=pi,o=zt,c=Yt,l=Ft.DEFAULT_ANISOTROPY,u=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=$i(),this.name="",this.source=new Co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Gr).x}get height(){return this.source.getSize(Gr).y}get depth(){return this.source.getSize(Gr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ic)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ar:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case Cs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ar:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case Cs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=Ic;Ft.DEFAULT_ANISOTROPY=1;const Wo=class Wo{constructor(e=0,t=0,n=0,a=1){this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*a+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*a+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*a+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,r;const c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],x=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(x+g)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,A=(h+1)/2,y=(p+1)/2,S=(u+d)/4,w=(f+_)/4,v=(x+g)/4;return M>A&&M>y?M<.01?(n=0,a=.707106781,r=.707106781):(n=Math.sqrt(M),a=S/n,r=w/n):A>y?A<.01?(n=.707106781,a=0,r=.707106781):(a=Math.sqrt(A),n=S/a,r=v/a):y<.01?(n=.707106781,a=.707106781,r=0):(r=Math.sqrt(y),n=w/r,a=v/r),this.set(n,a,r,t),this}let C=Math.sqrt((g-x)*(g-x)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(C)<.001&&(C=1),this.x=(g-x)/C,this.y=(f-_)/C,this.z=(d-u)/C,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this.w=Oe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this.w=Oe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wo.prototype.isVector4=!0;let dt=Wo;class Vd extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];const a={width:e,height:t,depth:n.depth},r=new Ft(a),s=n.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new Co(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vn extends Vd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Oc extends Ft{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fd extends Ft{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Cr=class Cr{constructor(e,t,n,a,r,s,o,c,l,u,f,d,h,x,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,c,l,u,f,d,h,x,_,g)}set(e,t,n,a,r,s,o,c,l,u,f,d,h,x,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=a,p[1]=r,p[5]=s,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=x,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,a=1/Ti.setFromMatrixColumn(e,0).length(),r=1/Ti.setFromMatrixColumn(e,1).length(),s=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,a=e.y,r=e.z,s=Math.cos(n),o=Math.sin(n),c=Math.cos(a),l=Math.sin(a),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=s*u,h=s*f,x=o*u,_=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=h+x*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=x+h*l,t[10]=s*c}else if(e.order==="YXZ"){const d=c*u,h=c*f,x=l*u,_=l*f;t[0]=d+_*o,t[4]=x*o-h,t[8]=s*l,t[1]=s*f,t[5]=s*u,t[9]=-o,t[2]=h*o-x,t[6]=_+d*o,t[10]=s*c}else if(e.order==="ZXY"){const d=c*u,h=c*f,x=l*u,_=l*f;t[0]=d-_*o,t[4]=-s*f,t[8]=x+h*o,t[1]=h+x*o,t[5]=s*u,t[9]=_-d*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){const d=s*u,h=s*f,x=o*u,_=o*f;t[0]=c*u,t[4]=x*l-h,t[8]=d*l+_,t[1]=c*f,t[5]=_*l+d,t[9]=h*l-x,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){const d=s*c,h=s*l,x=o*c,_=o*l;t[0]=c*u,t[4]=_-d*f,t[8]=x*f+h,t[1]=f,t[5]=s*u,t[9]=-o*u,t[2]=-l*u,t[6]=h*f+x,t[10]=d-_*f}else if(e.order==="XZY"){const d=s*c,h=s*l,x=o*c,_=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+_,t[5]=s*u,t[9]=h*f-x,t[2]=x*f-h,t[6]=o*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kd,e,qd)}lookAt(e,t,n){const a=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Yn.crossVectors(n,Ht),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Yn.crossVectors(n,Ht)),Yn.normalize(),Ba.crossVectors(Ht,Yn),a[0]=Yn.x,a[4]=Ba.x,a[8]=Ht.x,a[1]=Yn.y,a[5]=Ba.y,a[9]=Ht.y,a[2]=Yn.z,a[6]=Ba.z,a[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],h=n[13],x=n[2],_=n[6],g=n[10],p=n[14],C=n[3],M=n[7],A=n[11],y=n[15],S=a[0],w=a[4],v=a[8],b=a[12],R=a[1],D=a[5],P=a[9],N=a[13],L=a[2],F=a[6],X=a[10],K=a[14],J=a[3],W=a[7],$=a[11],ne=a[15];return r[0]=s*S+o*R+c*L+l*J,r[4]=s*w+o*D+c*F+l*W,r[8]=s*v+o*P+c*X+l*$,r[12]=s*b+o*N+c*K+l*ne,r[1]=u*S+f*R+d*L+h*J,r[5]=u*w+f*D+d*F+h*W,r[9]=u*v+f*P+d*X+h*$,r[13]=u*b+f*N+d*K+h*ne,r[2]=x*S+_*R+g*L+p*J,r[6]=x*w+_*D+g*F+p*W,r[10]=x*v+_*P+g*X+p*$,r[14]=x*b+_*N+g*K+p*ne,r[3]=C*S+M*R+A*L+y*J,r[7]=C*w+M*D+A*F+y*W,r[11]=C*v+M*P+A*X+y*$,r[15]=C*b+M*N+A*K+y*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],a=e[8],r=e[12],s=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],h=e[14],x=e[3],_=e[7],g=e[11],p=e[15],C=c*h-l*d,M=o*h-l*f,A=o*d-c*f,y=s*h-l*u,S=s*d-c*u,w=s*f-o*u;return t*(_*C-g*M+p*A)-n*(x*C-g*y+p*S)+a*(x*M-_*y+p*w)-r*(x*A-_*S+g*w)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],a=e[8],r=e[1],s=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(s*u-o*l)-n*(r*u-o*c)+a*(r*l-s*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],h=e[11],x=e[12],_=e[13],g=e[14],p=e[15],C=t*o-n*s,M=t*c-a*s,A=t*l-r*s,y=n*c-a*o,S=n*l-r*o,w=a*l-r*c,v=u*_-f*x,b=u*g-d*x,R=u*p-h*x,D=f*g-d*_,P=f*p-h*_,N=d*p-h*g,L=C*N-M*P+A*D+y*R-S*b+w*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/L;return e[0]=(o*N-c*P+l*D)*F,e[1]=(a*P-n*N-r*D)*F,e[2]=(_*w-g*S+p*y)*F,e[3]=(d*S-f*w-h*y)*F,e[4]=(c*R-s*N-l*b)*F,e[5]=(t*N-a*R+r*b)*F,e[6]=(g*A-x*w-p*M)*F,e[7]=(u*w-d*A+h*M)*F,e[8]=(s*P-o*R+l*v)*F,e[9]=(n*R-t*P-r*v)*F,e[10]=(x*S-_*A+p*C)*F,e[11]=(f*A-u*S-h*C)*F,e[12]=(o*b-s*D-c*v)*F,e[13]=(t*D-n*b+a*v)*F,e[14]=(_*M-x*y-g*C)*F,e[15]=(u*y-f*M+d*C)*F,this}scale(e){const t=this.elements,n=e.x,a=e.y,r=e.z;return t[0]*=n,t[4]*=a,t[8]*=r,t[1]*=n,t[5]*=a,t[9]*=r,t[2]*=n,t[6]*=a,t[10]*=r,t[3]*=n,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),a=Math.sin(t),r=1-n,s=e.x,o=e.y,c=e.z,l=r*s,u=r*o;return this.set(l*s+n,l*o-a*c,l*c+a*o,0,l*o+a*c,u*o+n,u*c-a*s,0,l*c-a*o,u*c+a*s,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,r,s){return this.set(1,n,r,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){const a=this.elements,r=t._x,s=t._y,o=t._z,c=t._w,l=r+r,u=s+s,f=o+o,d=r*l,h=r*u,x=r*f,_=s*u,g=s*f,p=o*f,C=c*l,M=c*u,A=c*f,y=n.x,S=n.y,w=n.z;return a[0]=(1-(_+p))*y,a[1]=(h+A)*y,a[2]=(x-M)*y,a[3]=0,a[4]=(h-A)*S,a[5]=(1-(d+p))*S,a[6]=(g+C)*S,a[7]=0,a[8]=(x+M)*w,a[9]=(g-C)*w,a[10]=(1-(d+_))*w,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let s=Ti.set(a[0],a[1],a[2]).length();const o=Ti.set(a[4],a[5],a[6]).length(),c=Ti.set(a[8],a[9],a[10]).length();r<0&&(s=-s),tn.copy(this);const l=1/s,u=1/o,f=1/c;return tn.elements[0]*=l,tn.elements[1]*=l,tn.elements[2]*=l,tn.elements[4]*=u,tn.elements[5]*=u,tn.elements[6]*=u,tn.elements[8]*=f,tn.elements[9]*=f,tn.elements[10]*=f,t.setFromRotationMatrix(tn),n.x=s,n.y=o,n.z=c,this}makePerspective(e,t,n,a,r,s,o=En,c=!1){const l=this.elements,u=2*r/(t-e),f=2*r/(n-a),d=(t+e)/(t-e),h=(n+a)/(n-a);let x,_;if(c)x=r/(s-r),_=s*r/(s-r);else if(o===En)x=-(s+r)/(s-r),_=-2*s*r/(s-r);else if(o===La)x=-s/(s-r),_=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,a,r,s,o=En,c=!1){const l=this.elements,u=2/(t-e),f=2/(n-a),d=-(t+e)/(t-e),h=-(n+a)/(n-a);let x,_;if(c)x=1/(s-r),_=s/(s-r);else if(o===En)x=-2/(s-r),_=-(s+r)/(s-r);else if(o===La)x=-1/(s-r),_=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Cr.prototype.isMatrix4=!0;let tt=Cr;const Ti=new I,tn=new tt,kd=new I(0,0,0),qd=new I(1,1,1),Yn=new I,Ba=new I,Ht=new I,ml=new tt,gl=new ea;class Gn{constructor(e=0,t=0,n=0,a=Gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const a=e.elements,r=a[0],s=a[4],o=a[8],c=a[1],l=a[5],u=a[9],f=a[2],d=a[6],h=a[10];switch(t){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Oe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ml.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ml,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gl.setFromEuler(this),this.setFromQuaternion(gl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gn.DEFAULT_ORDER="XYZ";class Ro{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Bd=0;const vl=new I,wi=new ea,Rn=new tt,Oa=new I,aa=new I,Od=new I,zd=new ea,xl=new I(1,0,0),Al=new I(0,1,0),_l=new I(0,0,1),Ml={type:"added"},Gd={type:"removed"},Ci={type:"childadded",child:null},Wr={type:"childremoved",child:null};class Lt extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new I,t=new Gn,n=new ea,a=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new tt},normalMatrix:{value:new De}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.multiply(wi),this}rotateOnWorldAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.premultiply(wi),this}rotateX(e){return this.rotateOnAxis(xl,e)}rotateY(e){return this.rotateOnAxis(Al,e)}rotateZ(e){return this.rotateOnAxis(_l,e)}translateOnAxis(e,t){return vl.copy(e).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xl,e)}translateY(e){return this.translateOnAxis(Al,e)}translateZ(e){return this.translateOnAxis(_l,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oa.copy(e):Oa.set(e,t,n);const a=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(aa,Oa,this.up):Rn.lookAt(Oa,aa,this.up),this.quaternion.setFromRotationMatrix(Rn),a&&(Rn.extractRotation(a.matrixWorld),wi.setFromRotationMatrix(Rn),this.quaternion.premultiply(wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ml),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gd),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ml),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,Od),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,zd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,a=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*a,r[13]+=n-r[1]*t-r[5]*n-r[9]*a,r[14]+=a-r[2]*t-r[6]*n-r[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));a.material=o}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];a.animations.push(r(e.animations,c))}}if(t){const o=s(e.geometries),c=s(e.materials),l=s(e.textures),u=s(e.images),f=s(e.shapes),d=s(e.skeletons),h=s(e.animations),x=s(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),x.length>0&&(n.nodes=x)}return n.object=a,n;function s(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const a=e.children[n];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Lt.DEFAULT_UP=new I(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Wi extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wd={type:"move"};class Hr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,r=null,s=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,x=.005;l.inputState.pinching&&d>h+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wd)))}return o!==null&&(o.visible=a!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Wi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const zc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},za={h:0,s:0,l:0};function Xr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=He.workingColorSpace){if(e=wo(e,1),t=Oe(t,0,1),n=Oe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=Xr(s,r,e+1/3),this.g=Xr(s,r,e),this.b=Xr(s,r,e-1/3)}return He.colorSpaceToWorking(this,a),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const n=zc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return He.workingToColorSpace(Nt.copy(this),e),Math.round(Oe(Nt.r*255,0,255))*65536+Math.round(Oe(Nt.g*255,0,255))*256+Math.round(Oe(Nt.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(Nt.copy(this),t);const n=Nt.r,a=Nt.g,r=Nt.b,s=Math.max(n,a,r),o=Math.min(n,a,r);let c,l;const u=(o+s)/2;if(o===s)c=0,l=0;else{const f=s-o;switch(l=u<=.5?f/(s+o):f/(2-s-o),s){case n:c=(a-r)/f+(a<r?6:0);break;case a:c=(r-n)/f+2;break;case r:c=(n-a)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=Kt){He.workingToColorSpace(Nt.copy(this),e);const t=Nt.r,n=Nt.g,a=Nt.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(za);const n=ba(Zn.h,za.h,t),a=ba(Zn.s,za.s,t),r=ba(Zn.l,za.l,t);return this.setHSL(n,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*a,this.g=r[1]*t+r[4]*n+r[7]*a,this.b=r[2]*t+r[5]*n+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nt=new ze;ze.NAMES=zc;class Gc extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const nn=new I,Pn=new I,Kr=new I,Ln=new I,Ri=new I,Pi=new I,Sl=new I,Yr=new I,Zr=new I,Jr=new I,Qr=new dt,jr=new dt,$r=new dt;class mn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),nn.subVectors(e,t),a.cross(nn);const r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,n,a,r){nn.subVectors(a,t),Pn.subVectors(n,t),Kr.subVectors(e,t);const s=nn.dot(nn),o=nn.dot(Pn),c=nn.dot(Kr),l=Pn.dot(Pn),u=Pn.dot(Kr),f=s*l-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,h=(l*c-o*u)*d,x=(s*u-o*c)*d;return r.set(1-h-x,x,h)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,a,r,s,o,c){return this.getBarycoord(e,t,n,a,Ln)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ln.x),c.addScaledVector(s,Ln.y),c.addScaledVector(o,Ln.z),c)}static getInterpolatedAttribute(e,t,n,a,r,s){return Qr.setScalar(0),jr.setScalar(0),$r.setScalar(0),Qr.fromBufferAttribute(e,t),jr.fromBufferAttribute(e,n),$r.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(Qr,r.x),s.addScaledVector(jr,r.y),s.addScaledVector($r,r.z),s}static isFrontFacing(e,t,n,a){return nn.subVectors(n,t),Pn.subVectors(e,t),nn.cross(Pn).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),nn.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,r){return mn.getInterpolation(e,this.a,this.b,this.c,t,n,a,r)}containsPoint(e){return mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,a=this.b,r=this.c;let s,o;Ri.subVectors(a,n),Pi.subVectors(r,n),Yr.subVectors(e,n);const c=Ri.dot(Yr),l=Pi.dot(Yr);if(c<=0&&l<=0)return t.copy(n);Zr.subVectors(e,a);const u=Ri.dot(Zr),f=Pi.dot(Zr);if(u>=0&&f<=u)return t.copy(a);const d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return s=c/(c-u),t.copy(n).addScaledVector(Ri,s);Jr.subVectors(e,r);const h=Ri.dot(Jr),x=Pi.dot(Jr);if(x>=0&&h<=x)return t.copy(r);const _=h*l-c*x;if(_<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Pi,o);const g=u*x-h*f;if(g<=0&&f-u>=0&&h-x>=0)return Sl.subVectors(r,a),o=(f-u)/(f-u+(h-x)),t.copy(a).addScaledVector(Sl,o);const p=1/(g+_+d);return s=_*p,o=d*p,t.copy(n).addScaledVector(Ri,s).addScaledVector(Pi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Si{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,an):an.fromBufferAttribute(r,s),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}const a=e.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ra),Wa.subVectors(this.max,ra),Li.subVectors(e.a,ra),Di.subVectors(e.b,ra),Ii.subVectors(e.c,ra),Jn.subVectors(Di,Li),Qn.subVectors(Ii,Di),si.subVectors(Li,Ii);let t=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-si.z,si.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,si.z,0,-si.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-si.y,si.x,0];return!es(t,Li,Di,Ii,Wa)||(t=[1,0,0,0,1,0,0,0,1],!es(t,Li,Di,Ii,Wa))?!1:(Ha.crossVectors(Jn,Qn),t=[Ha.x,Ha.y,Ha.z],es(t,Li,Di,Ii,Wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Dn=[new I,new I,new I,new I,new I,new I,new I,new I],an=new I,Ga=new Si,Li=new I,Di=new I,Ii=new I,Jn=new I,Qn=new I,si=new I,ra=new I,Wa=new I,Ha=new I,oi=new I;function es(i,e,t,n,a){for(let r=0,s=i.length-3;r<=s;r+=3){oi.fromArray(i,r);const o=a.x*Math.abs(oi.x)+a.y*Math.abs(oi.y)+a.z*Math.abs(oi.z),c=e.dot(oi),l=t.dot(oi),u=n.dot(oi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const _t=new I,Xa=new Ce;let Hd=0;class jt extends Mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dd,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xa.fromBufferAttribute(this,t),Xa.applyMatrix3(e),this.setXY(t,Xa.x,Xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),a=Bt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),a=Bt(a,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Wc extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hc extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class vt extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Xd=new Si,sa=new I,ts=new I;class Na{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Xd.setFromPoints(e).getCenter(n);let a=0;for(let r=0,s=e.length;r<s;r++)a=Math.max(a,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);const t=sa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(sa,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ts.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(ts)),this.expandByPoint(sa.copy(e.center).sub(ts))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Kd=0;const Jt=new tt,ns=new Lt,Ui=new I,Xt=new Si,oa=new Si,Rt=new I;class Wt extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hd(e)?Hc:Wc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new De().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return ns.lookAt(e),ns.updateMatrix(),this.applyMatrix4(ns.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let a=0,r=e.length;a<r;a++){const s=e[a];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new vt(n,3))}else{const n=Math.min(e.length,t.count);for(let a=0;a<n;a++){const r=e[a];t.setXYZ(a,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const r=t[n];Xt.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Na);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){const o=t[r];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(Xt.min,oa.min),Xt.expandByPoint(Rt),Rt.addVectors(Xt.max,oa.max),Xt.expandByPoint(Rt)):(Xt.expandByPoint(oa.min),Xt.expandByPoint(oa.max))}Xt.getCenter(n);let a=0;for(let r=0,s=e.count;r<s;r++)Rt.fromBufferAttribute(e,r),a=Math.max(a,n.distanceToSquared(Rt));if(t)for(let r=0,s=t.length;r<s;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Rt.fromBufferAttribute(o,l),c&&(Ui.fromBufferAttribute(e,l),Rt.add(Ui)),a=Math.max(a,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,a=t.normal,r=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));const o=[],c=[];for(let v=0;v<n.count;v++)o[v]=new I,c[v]=new I;const l=new I,u=new I,f=new I,d=new Ce,h=new Ce,x=new Ce,_=new I,g=new I;function p(v,b,R){l.fromBufferAttribute(n,v),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,R),d.fromBufferAttribute(r,v),h.fromBufferAttribute(r,b),x.fromBufferAttribute(r,R),u.sub(l),f.sub(l),h.sub(d),x.sub(d);const D=1/(h.x*x.y-x.x*h.y);isFinite(D)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(f,-h.y).multiplyScalar(D),g.copy(f).multiplyScalar(h.x).addScaledVector(u,-x.x).multiplyScalar(D),o[v].add(_),o[b].add(_),o[R].add(_),c[v].add(g),c[b].add(g),c[R].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let v=0,b=C.length;v<b;++v){const R=C[v],D=R.start,P=R.count;for(let N=D,L=D+P;N<L;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const M=new I,A=new I,y=new I,S=new I;function w(v){y.fromBufferAttribute(a,v),S.copy(y);const b=o[v];M.copy(b),M.sub(y.multiplyScalar(y.dot(b))).normalize(),A.crossVectors(S,b);const D=A.dot(c[v])<0?-1:1;s.setXYZW(v,M.x,M.y,M.z,D)}for(let v=0,b=C.length;v<b;++v){const R=C[v],D=R.start,P=R.count;for(let N=D,L=D+P;N<L;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const a=new I,r=new I,s=new I,o=new I,c=new I,l=new I,u=new I,f=new I;if(e)for(let d=0,h=e.count;d<h;d+=3){const x=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),u.subVectors(s,r),f.subVectors(a,r),u.cross(f),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)a.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),u.subVectors(s,r),f.subVectors(a,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,f=o.normalized,d=new l.constructor(c.length*u);let h=0,x=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?h=c[_]*o.data.stride+o.offset:h=c[_]*u;for(let p=0;p<u;p++)d[x++]=l[h++]}return new jt(d,u,f)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Wt,n=this.index.array,a=this.attributes;for(const o in a){const c=a[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){const d=l[u],h=e(d,n);c.push(h)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,c=s.length;o<c;o++){const l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const a={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){const h=l[f];u.push(h.toJSON(e.data))}u.length>0&&(a[c]=u,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const a=e.attributes;for(const l in a){const u=a[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,u=s.length;l<u;l++){const f=s[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const is=new I,Yd=new I,Zd=new De;class Nn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const a=is.subVectors(n,t).cross(Yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const a=e.delta(is),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(a,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zd.getNormalMatrix(e),a=this.coplanarPoint(is).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Jd=0;class ta extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=Sa,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ec,this.blendDst=Tc,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector2&&n&&n.isVector2||a&&a.isEuler&&n&&n.isEuler||a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(r){const s=[];for(const o in r){const c=r[o];delete c.metadata,s.push(c)}return s}if(t){const r=a(e.textures),s=a(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const a=t.length;n=new Array(a);for(let r=0;r!==a;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const In=new I,as=new I,Ka=new I,Ya=new I;class Po{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){as.copy(e).add(t).multiplyScalar(.5),Ka.copy(t).sub(e).normalize(),Ya.copy(this.origin).sub(as);const r=e.distanceTo(t)*.5,s=-this.direction.dot(Ka),o=Ya.dot(this.direction),c=-Ya.dot(Ka),l=Ya.lengthSq(),u=Math.abs(1-s*s);let f,d,h,x;if(u>0)if(f=s*c-o,d=s*o-c,x=r*u,f>=0)if(d>=-x)if(d<=x){const _=1/u;f*=_,d*=_,h=f*(f+s*d+2*o)+d*(s*f+d+2*c)+l}else d=r,f=Math.max(0,-(s*d+o)),h=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(s*d+o)),h=-f*f+d*(d+2*c)+l;else d<=-x?(f=Math.max(0,-(-s*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l):d<=x?(f=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+l):(f=Math.max(0,-(s*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l);else d=s>0?-r:r,f=Math.max(0,-(s*d+o)),h=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),a&&a.copy(as).addScaledVector(Ka,d),h}intersectSphere(e,t){if(e.radius<0)return null;In.subVectors(e.center,this.origin);const n=In.dot(this.direction),a=In.dot(In)-n*n,r=e.radius*e.radius;if(a>r)return null;const s=Math.sqrt(r-a),o=n-s,c=n+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,r,s,o,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,a=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,a=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,s=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,s=(e.min.y-d.y)*u),n>s||r>a||((r>n||isNaN(n))&&(n=r),(s<a||isNaN(a))&&(a=s),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||o>a)||((o>n||n!==n)&&(n=o),(c<a||a!==a)&&(a=c),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,a,r){const s=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=e.x-s.x,d=e.y-s.y,h=e.z-s.z,x=t.x-s.x,_=t.y-s.y,g=t.z-s.z,p=n.x-s.x,C=n.y-s.y,M=n.z-s.z,A=Math.abs(c),y=Math.abs(l),S=Math.abs(u);let w,v,b,R,D,P,N,L,F,X,K,J;if(A>=y&&A>=S?(b=c,P=f,F=x,J=p,c>=0?(w=l,v=u,R=d,D=h,N=_,L=g,X=C,K=M):(w=u,v=l,R=h,D=d,N=g,L=_,X=M,K=C)):y>=S?(b=l,P=d,F=_,J=C,l>=0?(w=u,v=c,R=h,D=f,N=g,L=x,X=M,K=p):(w=c,v=u,R=f,D=h,N=x,L=g,X=p,K=M)):(b=u,P=h,F=g,J=M,u>=0?(w=c,v=l,R=f,D=d,N=x,L=_,X=p,K=C):(w=l,v=c,R=d,D=f,N=_,L=x,X=C,K=p)),b===0)return null;const W=w/b,$=v/b,ne=1/b,me=R-W*P,Ae=D-$*P,We=N-W*F,qe=L-$*F,Xe=X-W*J,Y=K-$*J,ee=Xe*qe-Y*We,ve=me*Y-Ae*Xe,Pe=We*Ae-qe*me;if(a){if(ee<0||ve<0||Pe<0)return null}else if((ee<0||ve<0||Pe<0)&&(ee>0||ve>0||Pe>0))return null;const he=ee+ve+Pe;if(he===0)return null;const Ie=ne*(ee*P+ve*F+Pe*J);return(he>0?Ie<0:Ie>0)?null:this.at(Ie/he,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pr extends ta{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yl=new tt,li=new Po,Za=new Na,bl=new I,Ja=new I,Qa=new I,ja=new I,rs=new I,$a=new I,El=new I,er=new I;class ht extends Lt{constructor(e=new Wt,t=new Pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,a=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(a,e);const o=this.morphTargetInfluences;if(r&&o){$a.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],f=r[c];u!==0&&(rs.fromBufferAttribute(f,e),s?$a.addScaledVector(rs,u):$a.addScaledVector(rs.sub(t),u))}t.add($a)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),li.copy(e.ray).recast(e.near),!(Za.containsPoint(li.origin)===!1&&(li.intersectSphere(Za,bl)===null||li.origin.distanceToSquared(bl)>(e.far-e.near)**2))&&(yl.copy(r).invert(),li.copy(e.ray).applyMatrix4(yl),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let a;const r=this.geometry,s=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(s))for(let x=0,_=d.length;x<_;x++){const g=d[x],p=s[g.materialIndex],C=Math.max(g.start,h.start),M=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let A=C,y=M;A<y;A+=3){const S=o.getX(A),w=o.getX(A+1),v=o.getX(A+2);a=tr(this,p,e,n,l,u,f,S,w,v),a&&(a.faceIndex=Math.floor(A/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{const x=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let g=x,p=_;g<p;g+=3){const C=o.getX(g),M=o.getX(g+1),A=o.getX(g+2);a=tr(this,s,e,n,l,u,f,C,M,A),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(c!==void 0)if(Array.isArray(s))for(let x=0,_=d.length;x<_;x++){const g=d[x],p=s[g.materialIndex],C=Math.max(g.start,h.start),M=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let A=C,y=M;A<y;A+=3){const S=A,w=A+1,v=A+2;a=tr(this,p,e,n,l,u,f,S,w,v),a&&(a.faceIndex=Math.floor(A/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{const x=Math.max(0,h.start),_=Math.min(c.count,h.start+h.count);for(let g=x,p=_;g<p;g+=3){const C=g,M=g+1,A=g+2;a=tr(this,s,e,n,l,u,f,C,M,A),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}}function Qd(i,e,t,n,a,r,s,o){let c;if(e.side===Gt?c=n.intersectTriangle(s,r,a,!0,o):c=n.intersectTriangle(a,r,s,e.side===xi,o),c===null)return null;er.copy(o),er.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(er);return l<t.near||l>t.far?null:{distance:l,point:er.clone(),object:i}}function tr(i,e,t,n,a,r,s,o,c,l){i.getVertexPosition(o,Ja),i.getVertexPosition(c,Qa),i.getVertexPosition(l,ja);const u=Qd(i,e,t,n,Ja,Qa,ja,El);if(u){const f=new I;mn.getBarycoord(El,Ja,Qa,ja,f),a&&(u.uv=mn.getInterpolatedAttribute(a,o,c,l,f,new Ce)),r&&(u.uv1=mn.getInterpolatedAttribute(r,o,c,l,f,new Ce)),s&&(u.normal=mn.getInterpolatedAttribute(s,o,c,l,f,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new I,materialIndex:0};mn.getNormal(Ja,Qa,ja,d.normal),u.face=d,u.barycoord=f}return u}class Hi extends Ft{constructor(e=null,t=1,n=1,a,r,s,o,c,l=Dt,u=Dt,f,d){super(null,s,o,c,l,u,a,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tl extends jt{constructor(e,t,n,a=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ni=new tt,wl=new tt,nr=[],Cl=new Si,jd=new tt,la=new ht,ca=new Na;class ro extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,jd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),Cl.copy(e.boundingBox).applyMatrix4(Ni),this.boundingBox.union(Cl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Na),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),ca.copy(e.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,a=this.morphTexture.source.data.data,r=n.length+1,s=e*r+1;for(let o=0;o<n.length;o++)n[o]=a[s+o]}raycast(e,t){const n=this.matrixWorld,a=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),e.ray.intersectsSphere(ca)!==!1))for(let r=0;r<a;r++){this.getMatrixAt(r,Ni),wl.multiplyMatrices(n,Ni),la.matrixWorld=wl,la.raycast(e,nr);for(let s=0,o=nr.length;s<o;s++){const c=nr[s];c.instanceId=r,c.object=this,t.push(c)}nr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Tl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hi(new Float32Array(a*this.count),a,this.count,Mo,gn));const r=this.morphTexture.source.data.data;let s=0;for(let l=0;l<n.length;l++)s+=n[l];const o=this.geometry.morphTargetsRelative?1:1-s,c=a*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ci=new Na,$d=new Ce(.5,.5),ir=new I;class Lo{constructor(e=new Nn,t=new Nn,n=new Nn,a=new Nn,r=new Nn,s=new Nn){this.planes=[e,t,n,a,r,s]}set(e,t,n,a,r,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){const a=this.planes,r=e.elements,s=r[0],o=r[1],c=r[2],l=r[3],u=r[4],f=r[5],d=r[6],h=r[7],x=r[8],_=r[9],g=r[10],p=r[11],C=r[12],M=r[13],A=r[14],y=r[15];if(a[0].setComponents(l-s,h-u,p-x,y-C).normalize(),a[1].setComponents(l+s,h+u,p+x,y+C).normalize(),a[2].setComponents(l+o,h+f,p+_,y+M).normalize(),a[3].setComponents(l-o,h-f,p-_,y-M).normalize(),n)a[4].setComponents(c,d,g,A).normalize(),a[5].setComponents(l-c,h-d,p-g,y-A).normalize();else if(a[4].setComponents(l-c,h-d,p-g,y-A).normalize(),t===En)a[5].setComponents(l+c,h+d,p+g,y+A).normalize();else if(t===La)a[5].setComponents(c,d,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){ci.center.set(0,0,0);const t=$d.distanceTo(e.center);return ci.radius=.7071067811865476+t,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){const t=this.planes,n=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const a=t[n];if(ir.x=a.normal.x>0?e.max.x:e.min.x,ir.y=a.normal.y>0?e.max.y:e.min.y,ir.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(ir)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xc extends Ft{constructor(e=[],t=Ai,n,a,r,s,o,c,l,u){super(e,t,n,a,r,s,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ua extends Ft{constructor(e,t,n=wn,a,r,s,o=Dt,c=Dt,l,u=zn,f=1){if(u!==zn&&u!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,a,r,s,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Co(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class eh extends Ua{constructor(e,t=wn,n=Ai,a,r,s=Dt,o=Dt,c,l=zn){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,a,r,s,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Kc extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ai extends Wt{constructor(e=1,t=1,n=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:r,depthSegments:s};const o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);const c=[],l=[],u=[],f=[];let d=0,h=0;x("z","y","x",-1,-1,n,t,e,s,r,0),x("z","y","x",1,-1,n,t,-e,s,r,1),x("x","z","y",1,1,e,n,t,a,s,2),x("x","z","y",1,-1,e,n,-t,a,s,3),x("x","y","z",1,-1,e,t,n,a,r,4),x("x","y","z",-1,-1,e,t,-n,a,r,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(f,2));function x(_,g,p,C,M,A,y,S,w,v,b){const R=A/w,D=y/v,P=A/2,N=y/2,L=S/2,F=w+1,X=v+1;let K=0,J=0;const W=new I;for(let $=0;$<X;$++){const ne=$*D-N;for(let me=0;me<F;me++){const Ae=me*R-P;W[_]=Ae*C,W[g]=ne*M,W[p]=L,l.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[p]=S>0?1:-1,u.push(W.x,W.y,W.z),f.push(me/w),f.push(1-$/v),K+=1}}for(let $=0;$<v;$++)for(let ne=0;ne<w;ne++){const me=d+ne+F*$,Ae=d+ne+F*($+1),We=d+(ne+1)+F*($+1),qe=d+(ne+1)+F*$;c.push(me,Ae,qe),c.push(Ae,We,qe),J+=6}o.addGroup(h,J,b),h+=J,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Va extends Wt{constructor(e=1,t=1,n=1,a=32,r=1,s=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:c};const l=this;a=Math.floor(a),r=Math.floor(r);const u=[],f=[],d=[],h=[];let x=0;const _=[],g=n/2;let p=0;C(),s===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(h,2));function C(){const A=new I,y=new I;let S=0;const w=(t-e)/n;for(let v=0;v<=r;v++){const b=[],R=v/r,D=R*(t-e)+e;for(let P=0;P<=a;P++){const N=P/a,L=N*c+o,F=Math.sin(L),X=Math.cos(L);y.x=D*F,y.y=-R*n+g,y.z=D*X,f.push(y.x,y.y,y.z),A.set(F,w,X).normalize(),d.push(A.x,A.y,A.z),h.push(N,1-R),b.push(x++)}_.push(b)}for(let v=0;v<a;v++)for(let b=0;b<r;b++){const R=_[b][v],D=_[b+1][v],P=_[b+1][v+1],N=_[b][v+1];(e>0||b!==0)&&(u.push(R,D,N),S+=3),(t>0||b!==r-1)&&(u.push(D,P,N),S+=3)}l.addGroup(p,S,0),p+=S}function M(A){const y=x,S=new Ce,w=new I;let v=0;const b=A===!0?e:t,R=A===!0?1:-1;for(let P=1;P<=a;P++)f.push(0,g*R,0),d.push(0,R,0),h.push(.5,.5),x++;const D=x;for(let P=0;P<=a;P++){const L=P/a*c+o,F=Math.cos(L),X=Math.sin(L);w.x=b*X,w.y=g*R,w.z=b*F,f.push(w.x,w.y,w.z),d.push(0,R,0),S.x=F*.5+.5,S.y=X*.5*R+.5,h.push(S.x,S.y),x++}for(let P=0;P<a;P++){const N=y+P,L=D+P;A===!0?u.push(L,L+1,N):u.push(L+1,L,N),v+=3}l.addGroup(p,v,A===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Do extends Va{constructor(e=1,t=1,n=32,a=1,r=!1,s=0,o=Math.PI*2){super(0,e,t,n,a,r,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:s,thetaLength:o}}static fromJSON(e){return new Do(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,a=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),r+=n.distanceTo(a),t.push(r),a=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let a=0;const r=n.length;let s;t?s=t:s=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(a=Math.floor(o+(c-o)/2),l=n[a]-s,l<0)o=a+1;else if(l>0)c=a-1;else{c=a;break}if(a=c,n[a]===s)return a/(r-1);const u=n[a],d=n[a+1]-u,h=(s-u)/d;return(a+h)/(r-1)}getTangent(e,t){let a=e-1e-4,r=e+1e-4;a<0&&(a=0),r>1&&(r=1);const s=this.getPoint(a),o=this.getPoint(r),c=t||(s.isVector2?new Ce:new I);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,a=[],r=[],s=[],o=new I,c=new tt;for(let h=0;h<=e;h++){const x=h/e;a[h]=this.getTangentAt(x,new I)}r[0]=new I,s[0]=new I;let l=Number.MAX_VALUE;const u=Math.abs(a[0].x),f=Math.abs(a[0].y),d=Math.abs(a[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(a[0],n).normalize(),r[0].crossVectors(a[0],o),s[0].crossVectors(a[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),s[h]=s[h-1].clone(),o.crossVectors(a[h-1],a[h]),o.length()>Number.EPSILON){o.normalize();const x=Math.acos(Oe(a[h-1].dot(a[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(o,x))}s[h].crossVectors(a[h],r[h])}if(t===!0){let h=Math.acos(Oe(r[0].dot(r[e]),-1,1));h/=e,a[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(a[x],h*x)),s[x].crossVectors(a[x],r[x])}return{tangents:a,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Yc extends Wn{constructor(e=0,t=0,n=1,a=1,r=0,s=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=a,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ce){const n=t,a=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=a;for(;r>a;)r-=a;r<Number.EPSILON&&(s?r=0:r=a),this.aClockwise===!0&&!s&&(r===a?r=-a:r=r-a);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class th extends Yc{constructor(e,t,n,a,r,s){super(e,t,n,n,a,r,s),this.isArcCurve=!0,this.type="ArcCurve"}}function Io(){let i=0,e=0,t=0,n=0;function a(r,s,o,c){i=r,e=o,t=-3*r+3*s-2*o-c,n=2*r-2*s+o+c}return{initCatmullRom:function(r,s,o,c,l){a(s,o,l*(o-r),l*(c-s))},initNonuniformCatmullRom:function(r,s,o,c,l,u,f){let d=(s-r)/l-(o-r)/(l+u)+(o-s)/u,h=(o-s)/u-(c-s)/(u+f)+(c-o)/f;d*=u,h*=u,a(s,o,d,h)},calc:function(r){const s=r*r,o=s*r;return i+e*r+t*s+n*o}}}const Rl=new I,Pl=new I,ss=new Io,os=new Io,ls=new Io;class Zc extends Wn{constructor(e=[],t=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=a}getPoint(e,t=new I){const n=t,a=this.points,r=a.length,s=(r-(this.closed?0:1))*e;let o=Math.floor(s),c=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=a[(o-1)%r]:(Pl.subVectors(a[0],a[1]).add(a[0]),l=Pl);const f=a[o%r],d=a[(o+1)%r];if(this.closed||o+2<r?u=a[(o+2)%r]:(Rl.subVectors(a[r-1],a[r-2]).add(a[r-1]),u=Rl),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(f),h),_=Math.pow(f.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(u),h);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),ss.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,x,_,g),os.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,x,_,g),ls.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,x,_,g)}else this.curveType==="catmullrom"&&(ss.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),os.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),ls.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return n.set(ss.calc(c),os.calc(c),ls.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(new I().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ll(i,e,t,n,a){const r=(n-e)*.5,s=(a-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+s)*c+(-3*t+3*n-2*r-s)*o+r*i+t}function nh(i,e){const t=1-i;return t*t*e}function ih(i,e){return 2*(1-i)*i*e}function ah(i,e){return i*i*e}function Ea(i,e,t,n){return nh(i,e)+ih(i,t)+ah(i,n)}function rh(i,e){const t=1-i;return t*t*t*e}function sh(i,e){const t=1-i;return 3*t*t*i*e}function oh(i,e){return 3*(1-i)*i*i*e}function lh(i,e){return i*i*i*e}function Ta(i,e,t,n,a){return rh(i,e)+sh(i,t)+oh(i,n)+lh(i,a)}class ch extends Wn{constructor(e=new Ce,t=new Ce,n=new Ce,a=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new Ce){const n=t,a=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set(Ta(e,a.x,r.x,s.x,o.x),Ta(e,a.y,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class uh extends Wn{constructor(e=new I,t=new I,n=new I,a=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new I){const n=t,a=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set(Ta(e,a.x,r.x,s.x,o.x),Ta(e,a.y,r.y,s.y,o.y),Ta(e,a.z,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class dh extends Wn{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jc extends Wn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hh extends Wn{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){const n=t,a=this.v0,r=this.v1,s=this.v2;return n.set(Ea(e,a.x,r.x,s.x),Ea(e,a.y,r.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qc extends Wn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,a=this.v0,r=this.v1,s=this.v2;return n.set(Ea(e,a.x,r.x,s.x),Ea(e,a.y,r.y,s.y),Ea(e,a.z,r.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fh extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){const n=t,a=this.points,r=(a.length-1)*e,s=Math.floor(r),o=r-s,c=a[s===0?s:s-1],l=a[s],u=a[s>a.length-2?a.length-1:s+1],f=a[s>a.length-3?a.length-1:s+2];return n.set(Ll(o,c.x,l.x,u.x,f.x),Ll(o,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(new Ce().fromArray(a))}return this}}var ph=Object.freeze({__proto__:null,ArcCurve:th,CatmullRomCurve3:Zc,CubicBezierCurve:ch,CubicBezierCurve3:uh,EllipseCurve:Yc,LineCurve:dh,LineCurve3:Jc,QuadraticBezierCurve:hh,QuadraticBezierCurve3:Qc,SplineCurve:fh});class na extends Wt{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};const r=e/2,s=t/2,o=Math.floor(n),c=Math.floor(a),l=o+1,u=c+1,f=e/o,d=t/c,h=[],x=[],_=[],g=[];for(let p=0;p<u;p++){const C=p*d-s;for(let M=0;M<l;M++){const A=M*f-r;x.push(A,-C,0),_.push(0,0,1),g.push(M/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let C=0;C<o;C++){const M=C+l*p,A=C+l*(p+1),y=C+1+l*(p+1),S=C+1+l*p;h.push(M,A,S),h.push(A,y,S)}this.setIndex(h),this.setAttribute("position",new vt(x,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new na(e.width,e.height,e.widthSegments,e.heightSegments)}}class Qi extends Wt{constructor(e=1,t=32,n=16,a=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:r,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(s+o,Math.PI);let l=0;const u=[],f=new I,d=new I,h=[],x=[],_=[],g=[];for(let p=0;p<=n;p++){const C=[],M=p/n,A=s+M*o,y=e*Math.cos(A),S=Math.sqrt(e*e-y*y);let w=0;p===0&&s===0?w=.5/t:p===n&&c===Math.PI&&(w=-.5/t);for(let v=0;v<=t;v++){const b=v/t,R=a+b*r;f.x=-S*Math.cos(R),f.y=y,f.z=S*Math.sin(R),x.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(b+w,1-M),C.push(l++)}u.push(C)}for(let p=0;p<n;p++)for(let C=0;C<t;C++){const M=u[p][C+1],A=u[p][C],y=u[p+1][C],S=u[p+1][C+1];(p!==0||s>0)&&h.push(M,A,S),(p!==n-1||c<Math.PI)&&h.push(A,y,S)}this.setIndex(h),this.setAttribute("position",new vt(x,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Uo extends Wt{constructor(e=1,t=.4,n=12,a=48,r=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:a,arc:r,thetaStart:s,thetaLength:o},n=Math.floor(n),a=Math.floor(a);const c=[],l=[],u=[],f=[],d=new I,h=new I,x=new I;for(let _=0;_<=n;_++){const g=s+_/n*o;for(let p=0;p<=a;p++){const C=p/a*r;h.x=(e+t*Math.cos(g))*Math.cos(C),h.y=(e+t*Math.cos(g))*Math.sin(C),h.z=t*Math.sin(g),l.push(h.x,h.y,h.z),d.x=e*Math.cos(C),d.y=e*Math.sin(C),x.subVectors(h,d).normalize(),u.push(x.x,x.y,x.z),f.push(p/a),f.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=a;g++){const p=(a+1)*_+g-1,C=(a+1)*(_-1)+g-1,M=(a+1)*(_-1)+g,A=(a+1)*_+g;c.push(p,C,A),c.push(C,M,A)}this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class No extends Wt{constructor(e=new Qc(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,a=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:a,closed:r};const s=e.computeFrenetFrames(t,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const o=new I,c=new I,l=new Ce;let u=new I;const f=[],d=[],h=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(h,2));function _(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),C(),p()}function g(M){u=e.getPointAt(M/t,u);const A=s.normals[M],y=s.binormals[M];for(let S=0;S<=a;S++){const w=S/a*Math.PI*2,v=Math.sin(w),b=-Math.cos(w);c.x=b*A.x+v*y.x,c.y=b*A.y+v*y.y,c.z=b*A.z+v*y.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,f.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let A=1;A<=a;A++){const y=(a+1)*(M-1)+(A-1),S=(a+1)*M+(A-1),w=(a+1)*M+A,v=(a+1)*(M-1)+A;x.push(y,S,v),x.push(S,w,v)}}function C(){for(let M=0;M<=t;M++)for(let A=0;A<=a;A++)l.x=M/t,l.y=A/a,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new No(new ph[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ji(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const a=i[t][n];if(Dl(a))a.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone();else if(Array.isArray(a))if(Dl(a[0])){const r=[];for(let s=0,o=a.length;s<o;s++)r[s]=a[s].clone();e[t][n]=r}else e[t][n]=a.slice();else e[t][n]=a}}return e}function Ot(i){const e={};for(let t=0;t<i.length;t++){const n=ji(i[t]);for(const a in n)e[a]=n[a]}return e}function Dl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}const gh={clone:ji,merge:Ot};var vh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $t extends ta{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vh,this.fragmentShader=xh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=mh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const s=this.uniforms[a].value;s&&s.isTexture?t.uniforms[a]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[a]={type:"m4",value:s.toArray()}:t.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const a=e.uniforms[n];switch(this.uniforms[n]={},a.type){case"t":this.uniforms[n].value=t[a.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(a.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(a.value);break;case"v3":this.uniforms[n].value=new I().fromArray(a.value);break;case"v4":this.uniforms[n].value=new dt().fromArray(a.value);break;case"m3":this.uniforms[n].value=new De().fromArray(a.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(a.value);break;default:this.uniforms[n].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ah extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Vn extends ta{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sr,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _h extends ta{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sr,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=go,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Mh extends ta{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sh extends ta{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const cs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Il(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Il(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Il(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class yh{constructor(e,t,n){const a=this;let r=!1,s=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&a.onStart!==void 0&&a.onStart(u,s,o),r=!0},this.itemEnd=function(u){s++,a.onProgress!==void 0&&a.onProgress(u,s,o),s===o&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){const h=l[f],x=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const bh=new yh;class Vo{constructor(e){this.manager=e!==void 0?e:bh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(a,r){n.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Vo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Vi=new WeakMap;class Eh extends Vo{constructor(e){super(e)}load(e,t,n,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,s=cs.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0);else{let f=Vi.get(s);f===void 0&&(f=[],Vi.set(s,f)),f.push({onLoad:t,onError:a})}return s}const o=Da("img");function c(){u(),t&&t(this);const f=Vi.get(this)||[];for(let d=0;d<f.length;d++){const h=f[d];h.onLoad&&h.onLoad(this)}Vi.delete(this),r.manager.itemEnd(e)}function l(f){u(),a&&a(f),cs.remove(`image:${e}`);const d=Vi.get(this)||[];for(let h=0;h<d.length;h++){const x=d[h];x.onError&&x.onError(f)}Vi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),cs.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Th extends Vo{constructor(e){super(e)}load(e,t,n,a){const r=new Ft,s=new Eh(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,a),r}}class Fo extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class so extends Fo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const us=new tt,Ul=new I,Nl=new I;class $c{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Yt,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lo,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ul.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ul),Nl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,a){us.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(us,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,s=a?a.z/r.x:1,o=a?a.w/r.y:1,c=a?a.x/r.x:0,l=a?a.y/r.y:0;e.coordinateSystem===La||e.reversedDepth?t.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(us)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ar=new I,rr=new ea,_n=new I;class eu extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ar,rr,_n),_n.x===1&&_n.y===1&&_n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ar,rr,_n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ar,rr,_n),_n.x===1&&_n.y===1&&_n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ar,rr,_n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const jn=new I,Vl=new Ce,Fl=new Ce;class Pt extends eu{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,Vl,Fl),t.subVectors(Fl,Vl)}setViewOffset(e,t,n,a,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ya*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,r=-.5*a;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,l=s.fullHeight;r+=s.offsetX*a/c,t-=s.offsetY*n/l,a*=s.width/c,n*=s.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class wh extends $c{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0}}class Ch extends Fo{constructor(e,t,n=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new wh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Lr extends eu{constructor(e=-1,t=1,n=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let r=n-e,s=n+e,o=a+t,c=a-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Rh extends $c{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Er extends Fo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Rh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Fi=-90,ki=1;class Ph extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Pt(Fi,ki,e,t);a.layers=this.layers,this.add(a);const r=new Pt(Fi,ki,e,t);r.layers=this.layers,this.add(r);const s=new Pt(Fi,ki,e,t);s.layers=this.layers,this.add(s);const o=new Pt(Fi,ki,e,t);o.layers=this.layers,this.add(o);const c=new Pt(Fi,ki,e,t);c.layers=this.layers,this.add(c);const l=new Pt(Fi,ki,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,a,r,s,o,c]=t;for(const l of t)this.remove(l);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,s,o,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Lh extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const kl=new tt;class tu{constructor(e,t,n=0,a=1/0){this.ray=new Po(e,t),this.near=n,this.far=a,this.camera=null,this.layers=new Ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kl),this}intersectObject(e,t=!0,n=[]){return oo(e,this,n,t),n.sort(ql),n}intersectObjects(e,t=!0,n=[]){for(let a=0,r=e.length;a<r;a++)oo(e[a],this,n,t);return n.sort(ql),n}}function ql(i,e){return i.distance-e.distance}function oo(i,e,t,n){let a=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(a=!1),a===!0&&n===!0){const r=i.children;for(let s=0,o=r.length;s<o;s++)oo(r[s],e,t,!0)}}const Ho=class Ho{constructor(e,t,n,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,a){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=a,this}};Ho.prototype.isMatrix2=!0;let Bl=Ho;function Ol(i,e,t,n){const a=Dh(n);switch(t){case kc:return i*e;case Mo:return i*e/a.components*a.byteLength;case So:return i*e/a.components*a.byteLength;case _i:return i*e*2/a.components*a.byteLength;case yo:return i*e*2/a.components*a.byteLength;case qc:return i*e*3/a.components*a.byteLength;case zt:return i*e*4/a.components*a.byteLength;case bo:return i*e*4/a.components*a.byteLength;case hr:case fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ps:case Ds:return Math.max(i,16)*Math.max(e,8)/4;case Rs:case Ls:return Math.max(i,8)*Math.max(e,8)/2;case Is:case Us:case Vs:case Fs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ns:case _r:case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bs:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Os:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zs:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gs:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ws:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hs:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xs:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ks:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ys:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zs:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Js:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qs:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case js:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $s:case eo:case to:return Math.ceil(i/4)*Math.ceil(e/4)*16;case no:case io:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Mr:case ao:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dh(i){switch(i){case Yt:case Uc:return{byteLength:1,components:1};case Ra:case Nc:case Cn:return{byteLength:2,components:1};case Ao:case _o:return{byteLength:2,components:4};case wn:case xo:case gn:return{byteLength:4,components:1};case Vc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mo}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nu(){let i=null,e=!1,t=null,n=null;function a(r,s){n=i.requestAnimationFrame(a),t(r,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ih(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const u=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,u);else{f.sort((h,x)=>h.start-x.start);let d=0;for(let h=1;h<f.length;h++){const x=f[d],_=f[h];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,f[d]=_)}f.length=d+1;for(let h=0,x=f.length;h<x;h++){const _=f[h];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:a,remove:r,update:s}}var Uh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nh=`#ifdef USE_ALPHAHASH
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
#endif`,Vh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bh=`#ifdef USE_AOMAP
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
#endif`,Oh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zh=`#ifdef USE_BATCHING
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
#endif`,Gh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kh=`#ifdef USE_IRIDESCENCE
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
#endif`,Yh=`#ifdef USE_BUMPMAP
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
#endif`,Zh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$h=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,af=`#define PI 3.141592653589793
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
} // validated`,rf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sf=`vec3 transformedNormal = objectNormal;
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
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,df="gl_FragColor = linearToOutputTexel( gl_FragColor );",hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Af=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sf=`#ifdef USE_GRADIENTMAP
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
}`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Df=`PhysicalMaterial material;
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
#endif`,If=`uniform sampler2D dfgLUT;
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
}`,Uf=`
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ff=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Of=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hf=`#if defined( USE_POINTS_UV )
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
#endif`,Xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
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
#endif`,jf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ap=`#ifdef USE_NORMALMAP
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
#endif`,rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_p=`float getShadowMask() {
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
}`,Mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,Ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vp=`uniform sampler2D t2D;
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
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
}`,zp=`#if DEPTH_PACKING == 3200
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
}`,Gp=`#define DISTANCE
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
}`,Wp=`#define DISTANCE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`uniform float scale;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Qp=`#define LAMBERT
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
}`,jp=`#define LAMBERT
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
}`,$p=`#define MATCAP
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
}`,em=`#define MATCAP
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
}`,tm=`#define NORMAL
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
}`,nm=`#define NORMAL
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
}`,im=`#define PHONG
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
}`,am=`#define PHONG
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
}`,rm=`#define STANDARD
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
}`,sm=`#define STANDARD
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
}`,om=`#define TOON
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
}`,lm=`#define TOON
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
}`,cm=`uniform float size;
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
}`,um=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,hm=`uniform vec3 color;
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
}`,fm=`uniform float rotation;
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
}`,pm=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:Uh,alphahash_pars_fragment:Nh,alphamap_fragment:Vh,alphamap_pars_fragment:Fh,alphatest_fragment:kh,alphatest_pars_fragment:qh,aomap_fragment:Bh,aomap_pars_fragment:Oh,batching_pars_vertex:zh,batching_vertex:Gh,begin_vertex:Wh,beginnormal_vertex:Hh,bsdfs:Xh,iridescence_fragment:Kh,bumpmap_pars_fragment:Yh,clipping_planes_fragment:Zh,clipping_planes_pars_fragment:Jh,clipping_planes_pars_vertex:Qh,clipping_planes_vertex:jh,color_fragment:$h,color_pars_fragment:ef,color_pars_vertex:tf,color_vertex:nf,common:af,cube_uv_reflection_fragment:rf,defaultnormal_vertex:sf,displacementmap_pars_vertex:of,displacementmap_vertex:lf,emissivemap_fragment:cf,emissivemap_pars_fragment:uf,colorspace_fragment:df,colorspace_pars_fragment:hf,envmap_fragment:ff,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:wf,envmap_vertex:vf,fog_vertex:xf,fog_pars_vertex:Af,fog_fragment:_f,fog_pars_fragment:Mf,gradientmap_pars_fragment:Sf,lightmap_pars_fragment:yf,lights_lambert_fragment:bf,lights_lambert_pars_fragment:Ef,lights_pars_begin:Tf,lights_toon_fragment:Cf,lights_toon_pars_fragment:Rf,lights_phong_fragment:Pf,lights_phong_pars_fragment:Lf,lights_physical_fragment:Df,lights_physical_pars_fragment:If,lights_fragment_begin:Uf,lights_fragment_maps:Nf,lights_fragment_end:Vf,lightprobes_pars_fragment:Ff,logdepthbuf_fragment:kf,logdepthbuf_pars_fragment:qf,logdepthbuf_pars_vertex:Bf,logdepthbuf_vertex:Of,map_fragment:zf,map_pars_fragment:Gf,map_particle_fragment:Wf,map_particle_pars_fragment:Hf,metalnessmap_fragment:Xf,metalnessmap_pars_fragment:Kf,morphinstance_vertex:Yf,morphcolor_vertex:Zf,morphnormal_vertex:Jf,morphtarget_pars_vertex:Qf,morphtarget_vertex:jf,normal_fragment_begin:$f,normal_fragment_maps:ep,normal_pars_fragment:tp,normal_pars_vertex:np,normal_vertex:ip,normalmap_pars_fragment:ap,clearcoat_normal_fragment_begin:rp,clearcoat_normal_fragment_maps:sp,clearcoat_pars_fragment:op,iridescence_pars_fragment:lp,opaque_fragment:cp,packing:up,premultiplied_alpha_fragment:dp,project_vertex:hp,dithering_fragment:fp,dithering_pars_fragment:pp,roughnessmap_fragment:mp,roughnessmap_pars_fragment:gp,shadowmap_pars_fragment:vp,shadowmap_pars_vertex:xp,shadowmap_vertex:Ap,shadowmask_pars_fragment:_p,skinbase_vertex:Mp,skinning_pars_vertex:Sp,skinning_vertex:yp,skinnormal_vertex:bp,specularmap_fragment:Ep,specularmap_pars_fragment:Tp,tonemapping_fragment:wp,tonemapping_pars_fragment:Cp,transmission_fragment:Rp,transmission_pars_fragment:Pp,uv_pars_fragment:Lp,uv_pars_vertex:Dp,uv_vertex:Ip,worldpos_vertex:Up,background_vert:Np,background_frag:Vp,backgroundCube_vert:Fp,backgroundCube_frag:kp,cube_vert:qp,cube_frag:Bp,depth_vert:Op,depth_frag:zp,distance_vert:Gp,distance_frag:Wp,equirect_vert:Hp,equirect_frag:Xp,linedashed_vert:Kp,linedashed_frag:Yp,meshbasic_vert:Zp,meshbasic_frag:Jp,meshlambert_vert:Qp,meshlambert_frag:jp,meshmatcap_vert:$p,meshmatcap_frag:em,meshnormal_vert:tm,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:am,meshphysical_vert:rm,meshphysical_frag:sm,meshtoon_vert:om,meshtoon_frag:lm,points_vert:cm,points_frag:um,shadow_vert:dm,shadow_frag:hm,sprite_vert:fm,sprite_frag:pm},de={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},yn={basic:{uniforms:Ot([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Ot([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Ot([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Ot([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Ot([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new ze(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Ot([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Ot([de.points,de.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Ot([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Ot([de.common,de.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Ot([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Ot([de.sprite,de.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:Ot([de.common,de.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:Ot([de.lights,de.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};yn.physical={uniforms:Ot([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const sr={r:0,b:0,g:0},mm=new tt,iu=new De;iu.set(-1,0,0,0,1,0,0,0,1);function gm(i,e,t,n,a,r){const s=new ze(0);let o=a===!0?0:1,c,l,u=null,f=0,d=null;function h(C){let M=C.isScene===!0?C.background:null;if(M&&M.isTexture){const A=C.backgroundBlurriness>0;M=e.get(M,A)}return M}function x(C){let M=!1;const A=h(C);A===null?g(s,o):A&&A.isColor&&(g(A,1),M=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(C,M){const A=h(M);A&&(A.isCubeTexture||A.mapping===Rr)?(l===void 0&&(l=new ht(new ai(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:ji(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=A,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(M.backgroundRotation)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(iu),l.material.toneMapped=He.getTransfer(A.colorSpace)!==et,(u!==A||f!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ht(new na(2,2),new $t({name:"BackgroundMaterial",uniforms:ji(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=He.getTransfer(A.colorSpace)!==et,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function g(C,M){C.getRGB(sr,jc(i)),t.buffers.color.setClear(sr.r,sr.g,sr.b,M,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(C,M=1){s.set(C),o=M,g(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,g(s,o)},render:x,addToRenderList:_,dispose:p}}function vm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=d(null);let r=a,s=!1;function o(D,P,N,L,F){let X=!1;const K=f(D,L,N,P);r!==K&&(r=K,l(r.object)),X=h(D,L,N,F),X&&x(D,L,N,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(X||s)&&(s=!1,A(D,P,N,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function f(D,P,N,L){const F=L.wireframe===!0;let X=n[P.id];X===void 0&&(X={},n[P.id]=X);const K=D.isInstancedMesh===!0?D.id:0;let J=X[K];J===void 0&&(J={},X[K]=J);let W=J[N.id];W===void 0&&(W={},J[N.id]=W);let $=W[F];return $===void 0&&($=d(c()),W[F]=$),$}function d(D){const P=[],N=[],L=[];for(let F=0;F<t;F++)P[F]=0,N[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:L,object:D,attributes:{},index:null}}function h(D,P,N,L){const F=r.attributes,X=P.attributes;let K=0;const J=N.getAttributes();for(const W in J)if(J[W].location>=0){const ne=F[W];let me=X[W];if(me===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(me=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(me=D.instanceColor)),ne===void 0||ne.attribute!==me||me&&ne.data!==me.data)return!0;K++}return r.attributesNum!==K||r.index!==L}function x(D,P,N,L){const F={},X=P.attributes;let K=0;const J=N.getAttributes();for(const W in J)if(J[W].location>=0){let ne=X[W];ne===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor));const me={};me.attribute=ne,ne&&ne.data&&(me.data=ne.data),F[W]=me,K++}r.attributes=F,r.attributesNum=K,r.index=L}function _(){const D=r.newAttributes;for(let P=0,N=D.length;P<N;P++)D[P]=0}function g(D){p(D,0)}function p(D,P){const N=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;N[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),F[D]!==P&&(i.vertexAttribDivisor(D,P),F[D]=P)}function C(){const D=r.newAttributes,P=r.enabledAttributes;for(let N=0,L=P.length;N<L;N++)P[N]!==D[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function M(D,P,N,L,F,X,K){K===!0?i.vertexAttribIPointer(D,P,N,F,X):i.vertexAttribPointer(D,P,N,L,F,X)}function A(D,P,N,L){_();const F=L.attributes,X=N.getAttributes(),K=P.defaultAttributeValues;for(const J in X){const W=X[J];if(W.location>=0){let $=F[J];if($===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){const ne=$.normalized,me=$.itemSize,Ae=e.get($);if(Ae===void 0)continue;const We=Ae.buffer,qe=Ae.type,Xe=Ae.bytesPerElement,Y=qe===i.INT||qe===i.UNSIGNED_INT||$.gpuType===xo;if($.isInterleavedBufferAttribute){const ee=$.data,ve=ee.stride,Pe=$.offset;if(ee.isInstancedInterleavedBuffer){for(let he=0;he<W.locationSize;he++)p(W.location+he,ee.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let he=0;he<W.locationSize;he++)g(W.location+he);i.bindBuffer(i.ARRAY_BUFFER,We);for(let he=0;he<W.locationSize;he++)M(W.location+he,me/W.locationSize,qe,ne,ve*Xe,(Pe+me/W.locationSize*he)*Xe,Y)}else{if($.isInstancedBufferAttribute){for(let ee=0;ee<W.locationSize;ee++)p(W.location+ee,$.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ee=0;ee<W.locationSize;ee++)g(W.location+ee);i.bindBuffer(i.ARRAY_BUFFER,We);for(let ee=0;ee<W.locationSize;ee++)M(W.location+ee,me/W.locationSize,qe,ne,me*Xe,me/W.locationSize*ee*Xe,Y)}}else if(K!==void 0){const ne=K[J];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(W.location,ne);break;case 3:i.vertexAttrib3fv(W.location,ne);break;case 4:i.vertexAttrib4fv(W.location,ne);break;default:i.vertexAttrib1fv(W.location,ne)}}}}C()}function y(){b();for(const D in n){const P=n[D];for(const N in P){const L=P[N];for(const F in L){const X=L[F];for(const K in X)u(X[K].object),delete X[K];delete L[F]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;const P=n[D.id];for(const N in P){const L=P[N];for(const F in L){const X=L[F];for(const K in X)u(X[K].object),delete X[K];delete L[F]}}delete n[D.id]}function w(D){for(const P in n){const N=n[P];for(const L in N){const F=N[L];if(F[D.id]===void 0)continue;const X=F[D.id];for(const K in X)u(X[K].object),delete X[K];delete F[D.id]}}}function v(D){for(const P in n){const N=n[P],L=D.isInstancedMesh===!0?D.id:0,F=N[L];if(F!==void 0){for(const X in F){const K=F[X];for(const J in K)u(K[J].object),delete K[J];delete F[X]}delete N[L],Object.keys(N).length===0&&delete n[P]}}}function b(){R(),s=!0,r!==a&&(r=a,l(r.object))}function R(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:b,resetDefaultState:R,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:C}}function xm(i,e,t){let n;function a(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function s(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let h=0;h<u;h++)d+=l[h];t.update(d,n,1)}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o}function Am(i,e,t,n){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(w){return!(w!==zt&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const v=w===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Yt&&w!==gn&&!v&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Le("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:C,maxVaryings:M,maxFragmentUniforms:A,maxSamples:y,samples:S}}function _m(i){const e=this;let t=null,n=0,a=!1,r=!1;const s=new Nn,o=new De,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||n!==0||a;return a=d,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const x=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!a||x===null||x.length===0||r&&!g)r?u(null):l();else{const C=r?0:n,M=C*4;let A=p.clippingState||null;c.value=A,A=u(x,d,M,h);for(let y=0;y!==M;++y)A[y]=t[y];p.clippingState=A,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=C}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,x){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=c.value,x!==!0||g===null){const p=h+_*4,C=d.matrixWorldInverse;o.getNormalMatrix(C),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,A=h;M!==_;++M,A+=4)s.copy(f[M]).applyMatrix4(C,o),s.normal.toArray(g,A),g[A+3]=s.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}const Xi=4,Mm=6,Sm=20,ym=256,ua=new Lr,zl=new ze;let ds=null,hs=0,fs=0,ps=!1;const bm=new I,ui=new I;class lo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,a=100,r={}){const{size:s=256,position:o=bm}=r;ds=this._renderer.getRenderTarget(),hs=this._renderer.getActiveCubeFace(),fs=this._renderer.getActiveMipmapLevel(),ps=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,a,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ds,hs,fs),this._renderer.xr.enabled=ps,e.scissorTest=!1,qi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ai||e.mapping===Ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ds=this._renderer.getRenderTarget(),hs=this._renderer.getActiveCubeFace(),fs=this._renderer.getActiveMipmapLevel(),ps=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:St,minFilter:St,generateMipmaps:!1,type:Cn,format:zt,colorSpace:yr,depthBuffer:!1},a=Gl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gl(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Em(r)),this._blurMaterial=wm(r,e,t),this._ggxMaterial=Tm(r,e,t)}return a}_compileMaterial(e){const t=new ht(new Wt,e);this._renderer.compile(t,ua)}_sceneToCubeUV(e,t,n,a,r){const c=new Pt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(zl),f.toneMapping=Tn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(a),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new ai,new Pr({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,g=_.material;let p=!1;const C=e.background;C?C.isColor&&(g.color.copy(C),e.background=null,p=!0):(g.color.copy(zl),p=!0);for(let M=0;M<6;M++){const A=M%3;A===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):A===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));const y=this._cubeSize;qi(a,A*y,M>2?y:0,y,y),f.setRenderTarget(a),p&&f.render(_,c),f.render(e,c)}f.toneMapping=h,f.autoClear=d,e.background=C}_textureToCubeUV(e,t){const n=this._renderer,a=e.mapping===Ai||e.mapping===Ji;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wl());const r=a?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=r;const o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;qi(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(s,ua)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let r=1;r<a;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const a=this._renderer,r=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[n];o.material=s;const c=s.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(l*l-u*u),d=l*1.25,h=f*d,{_lodMax:x}=this,_=this._sizeLods[n],g=3*_*(n>x-Xi?n-x+Xi:0),p=4*(this._cubeSize-_);c.envMap.value=e.texture,c.roughness.value=h,c.mipInt.value=x-t,qi(r,g,p,3*_,2*_),a.setRenderTarget(r),a.render(o,ua),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-n,qi(e,g,p,3*_,2*_),a.setRenderTarget(e),a.render(o,ua)}_blur(e,t,n,a){const r=this._pingPongRenderTarget,s=Math.min(a,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,s),this._blurPass(r,e,n,n,s)}_blurPass(e,t,n,a,r){const s=this._renderer,o=this._blurMaterial,c=this._lodMeshes[a];c.material=o;const l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;const u=this._sizeLods[a],f=3*u*(a>this._lodMax-Xi?a-this._lodMax+Xi:0),d=4*(this._cubeSize-u);qi(t,f,d,3*u,2*u),s.setRenderTarget(t),s.render(c,ua)}}function Em(i){const e=[],t=[];let n=i;const a=i-Xi+1+Mm;for(let r=0;r<a;r++){const s=Math.pow(2,n);e.push(s);const o=1/(s-2),c=-o,l=1+o,u=[c,c,l,c,l,l,c,c,l,l,c,l],f=6,d=6,h=3,x=new Float32Array(h*d*f),_=new Float32Array(h*d*f);for(let p=0;p<f;p++){const C=p%3*2/3-1,M=p>2?0:-1,A=[C,M,0,C+2/3,M,0,C+2/3,M+1,0,C,M,0,C+2/3,M+1,0,C,M+1,0];x.set(A,h*d*p);for(let y=0;y<d;y++){const S=u[y*2]*2-1,w=u[y*2+1]*2-1;p===0?ui.set(1,w,S):p===1?ui.set(-S,1,-w):p===2?ui.set(-S,w,1):p===3?ui.set(-1,w,-S):p===4?ui.set(-S,-1,w):ui.set(S,w,-1),ui.toArray(_,(p*d+y)*h)}}const g=new Wt;g.setAttribute("position",new jt(x,h)),g.setAttribute("outputDirection",new jt(_,h)),t.push(new ht(g,null)),n>Xi&&n--}return{lodMeshes:t,sizeLods:e}}function Gl(i,e,t){const n=new vn(i,e,t);return n.texture.mapping=Rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qi(i,e,t,n,a){i.viewport.set(e,t,n,a),i.scissor.set(e,t,n,a)}function Tm(i,e,t){return new $t({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ym,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Dr(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function wm(i,e,t){return new $t({name:"SphericalGaussianBlur",defines:{SAMPLES:Sm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Dr(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Wl(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dr(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Hl(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Dr(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class au extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new Xc(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new ai(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Bn});r.uniforms.tEquirect.value=t;const s=new ht(a,r),o=t.minFilter;return t.minFilter===pi&&(t.minFilter=St),new Ph(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){const r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,a);e.setRenderTarget(r)}}function Cm(i){let e=new WeakMap,t=new WeakMap,n=null;function a(d,h=!1){return d==null?null:h?s(d):r(d)}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===dr||h===Fr)if(e.has(d)){const x=e.get(d).texture;return o(x,d.mapping)}else{const x=d.image;if(x&&x.height>0){const _=new au(x.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture){const h=d.mapping,x=h===dr||h===Fr,_=h===Ai||h===Ji;if(x||_){let g=t.get(d);const p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new lo(i)),g=x?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const C=d.image;return x&&C&&C.height>0||_&&C&&c(C)?(n===null&&(n=new lo(i)),g=x?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,h){return h===dr?d.mapping=Ai:h===Fr&&(d.mapping=Ji),d}function c(d){let h=0;const x=6;for(let _=0;_<x;_++)d[_]!==void 0&&h++;return h===x}function l(d){const h=d.target;h.removeEventListener("dispose",l);const x=e.get(h);x!==void 0&&(e.delete(h),x.dispose())}function u(d){const h=d.target;h.removeEventListener("dispose",u);const x=t.get(h);x!==void 0&&(t.delete(h),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:f}}function Rm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const a=i.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const a=t(n);return a===null&&Yi("WebGLRenderer: "+n+" extension not supported."),a}}}function Pm(i,e,t,n){const a={},r=new WeakMap;function s(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",s),delete a[d.id];const h=r.get(d);h&&(e.remove(h),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,t.memory.geometries++),d}function c(f){const d=f.attributes;for(const h in d)e.update(d[h],i.ARRAY_BUFFER)}function l(f){const d=[],h=f.index,x=f.attributes.position;let _=0;if(x===void 0)return;if(h!==null){const C=h.array;_=h.version;for(let M=0,A=C.length;M<A;M+=3){const y=C[M+0],S=C[M+1],w=C[M+2];d.push(y,S,S,w,w,y)}}else{const C=x.array;_=x.version;for(let M=0,A=C.length/3-1;M<A;M+=3){const y=M+0,S=M+1,w=M+2;d.push(y,S,S,w,w,y)}}const g=new(x.count>=65535?Hc:Wc)(d,1);g.version=_;const p=r.get(f);p&&e.remove(p),r.set(f,g)}function u(f){const d=r.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function Lm(i,e,t){let n;function a(f){n=f}let r,s;function o(f){r=f.type,s=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*s),t.update(d,n,1)}function l(f,d,h){h!==0&&(i.drawElementsInstanced(n,d,r,f*s,h),t.update(d,n,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,h);let _=0;for(let g=0;g<h;g++)_+=d[g];t.update(_,n,1)}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Dm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function Im(i,e,t){const n=new WeakMap,a=new dt;function r(s,o,c){const l=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let b=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],C=o.morphAttributes.color||[];let M=0;h===!0&&(M=1),x===!0&&(M=2),_===!0&&(M=3);let A=o.attributes.position.count*M,y=1;A>e.maxTextureSize&&(y=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const S=new Float32Array(A*y*4*f),w=new Oc(S,A,y,f);w.type=gn,w.needsUpdate=!0;const v=M*4;for(let R=0;R<f;R++){const D=g[R],P=p[R],N=C[R],L=A*y*4*R;for(let F=0;F<D.count;F++){const X=F*v;h===!0&&(a.fromBufferAttribute(D,F),S[L+X+0]=a.x,S[L+X+1]=a.y,S[L+X+2]=a.z,S[L+X+3]=0),x===!0&&(a.fromBufferAttribute(P,F),S[L+X+4]=a.x,S[L+X+5]=a.y,S[L+X+6]=a.z,S[L+X+7]=0),_===!0&&(a.fromBufferAttribute(N,F),S[L+X+8]=a.x,S[L+X+9]=a.y,S[L+X+10]=a.z,S[L+X+11]=N.itemSize===4?a.w:1)}}d={count:f,texture:w,size:new Ce(A,y)},n.set(o,d),o.addEventListener("dispose",b)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let h=0;for(let _=0;_<l.length;_++)h+=l[_];const x=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Um(i,e,t,n,a){let r=new WeakMap;function s(l){const u=a.render.frame,f=l.geometry,d=e.get(l,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}const Nm={[wc]:"LINEAR_TONE_MAPPING",[Cc]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[vo]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[Dc]:"NEUTRAL_TONE_MAPPING",[Pc]:"CUSTOM_TONE_MAPPING"};function Vm(i,e,t,n,a,r){const s=new vn(e,t,{type:i,depthBuffer:a,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null;const l=new Wt;l.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new vt([0,2,0,0,2,0],2));const u=new Ah({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ht(l,u),d=new Lr(-1,1,1,-1,0,1);let h=null,x=null,_=!1,g,p=null,C=[],M=!1;this.setSize=function(A,y){s.setSize(A,y),o!==null&&o.setSize(A,y),c!==null&&c.setSize(A,y);for(let S=0;S<C.length;S++){const w=C[S];w.setSize&&w.setSize(A,y)}},this.setEffects=function(A){C=A,M=C.length>0&&C[0].isRenderPass===!0;const y=s.width,S=s.height;C.length>0&&o===null&&(o=new vn(y,S,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),c=new vn(y,S,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<C.length;w++){const v=C[w];v.setSize&&v.setSize(y,S)}},this.begin=function(A,y){if(_||A.toneMapping===Tn&&C.length===0)return!1;if(p=y,y!==null){const S=y.width,w=y.height;(s.width!==S||s.height!==w)&&this.setSize(S,w)}return M===!1&&A.setRenderTarget(s),g=A.toneMapping,A.toneMapping=Tn,!0},this.hasRenderPass=function(){return M},this.end=function(A,y){A.toneMapping=g,_=!0;let S=s,w=o;for(let v=0;v<C.length;v++){const b=C[v];b.enabled!==!1&&(b.render(A,w,S,y),b.needsSwap!==!1&&(S=w,w=w===o?c:o))}if(h!==A.outputColorSpace||x!==A.toneMapping){h=A.outputColorSpace,x=A.toneMapping,u.defines={},He.getTransfer(h)===et&&(u.defines.SRGB_TRANSFER="");const v=Nm[x];v&&(u.defines[v]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,A.setRenderTarget(p),A.render(f,d),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}const ru=new Ft,co=new Ua(1,1),su=new Oc,ou=new Fd,lu=new Xc,Xl=[],Kl=[],Yl=new Float32Array(16),Zl=new Float32Array(9),Jl=new Float32Array(4);function ia(i,e,t){const n=i[0];if(n<=0||n>0)return i;const a=e*t;let r=Xl[a];if(r===void 0&&(r=new Float32Array(a),Xl[a]=r),e!==0){n.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(r,o)}return r}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ir(i,e){let t=Kl[e];t===void 0&&(t=new Int32Array(e),Kl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Fm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function Bm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function Om(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;Jl.set(n),i.uniformMatrix2fv(this.addr,!1,Jl),wt(t,n)}}function zm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;Zl.set(n),i.uniformMatrix3fv(this.addr,!1,Zl),wt(t,n)}}function Gm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;Yl.set(n),i.uniformMatrix4fv(this.addr,!1,Yl),wt(t,n)}}function Wm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function Xm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function Km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function Ym(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function Jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function Qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function jm(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let r;this.type===i.SAMPLER_2D_SHADOW?(co.compareFunction=t.isReversedDepthBuffer()?To:Eo,r=co):r=ru,t.setTexture2D(e||r,a)}function $m(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||ou,a)}function eg(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTextureCube(e||lu,a)}function tg(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||su,a)}function ng(i){switch(i){case 5126:return Fm;case 35664:return km;case 35665:return qm;case 35666:return Bm;case 35674:return Om;case 35675:return zm;case 35676:return Gm;case 5124:case 35670:return Wm;case 35667:case 35671:return Hm;case 35668:case 35672:return Xm;case 35669:case 35673:return Km;case 5125:return Ym;case 36294:return Zm;case 36295:return Jm;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return tg}}function ig(i,e){i.uniform1fv(this.addr,e)}function ag(i,e){const t=ia(e,this.size,2);i.uniform2fv(this.addr,t)}function rg(i,e){const t=ia(e,this.size,3);i.uniform3fv(this.addr,t)}function sg(i,e){const t=ia(e,this.size,4);i.uniform4fv(this.addr,t)}function og(i,e){const t=ia(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lg(i,e){const t=ia(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cg(i,e){const t=ia(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ug(i,e){i.uniform1iv(this.addr,e)}function dg(i,e){i.uniform2iv(this.addr,e)}function hg(i,e){i.uniform3iv(this.addr,e)}function fg(i,e){i.uniform4iv(this.addr,e)}function pg(i,e){i.uniform1uiv(this.addr,e)}function mg(i,e){i.uniform2uiv(this.addr,e)}function gg(i,e){i.uniform3uiv(this.addr,e)}function vg(i,e){i.uniform4uiv(this.addr,e)}function xg(i,e,t){const n=this.cache,a=e.length,r=Ir(t,a);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));let s;this.type===i.SAMPLER_2D_SHADOW?s=co:s=ru;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||s,r[o])}function Ag(i,e,t){const n=this.cache,a=e.length,r=Ir(t,a);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||ou,r[s])}function _g(i,e,t){const n=this.cache,a=e.length,r=Ir(t,a);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let s=0;s!==a;++s)t.setTextureCube(e[s]||lu,r[s])}function Mg(i,e,t){const n=this.cache,a=e.length,r=Ir(t,a);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||su,r[s])}function Sg(i){switch(i){case 5126:return ig;case 35664:return ag;case 35665:return rg;case 35666:return sg;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return hg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return Mg}}class yg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ng(t.type)}}class bg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sg(t.type)}}class Eg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const a=this.seq;for(let r=0,s=a.length;r!==s;++r){const o=a[r];o.setValue(e,t[o.id],n)}}}const ms=/(\w+)(\])?(\[|\.)?/g;function Ql(i,e){i.seq.push(e),i.map[e.id]=e}function Tg(i,e,t){const n=i.name,a=n.length;for(ms.lastIndex=0;;){const r=ms.exec(n),s=ms.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===a){Ql(t,l===void 0?new yg(o,i,e):new bg(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Eg(o),Ql(t,f)),t=f}}}class gr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),c=e.getUniformLocation(t,o.name);Tg(o,c,this)}const a=[],r=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(s):r.push(s);a.length>0&&(this.seq=a.concat(r))}setValue(e,t,n,a){const r=this.map[t];r!==void 0&&r.setValue(e,n,a)}setOptional(e,t,n){const a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let r=0,s=t.length;r!==s;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,a)}}static seqWithValue(e,t){const n=[];for(let a=0,r=e.length;a!==r;++a){const s=e[a];s.id in t&&n.push(s)}return n}}function jl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const wg=37297;let Cg=0;function Rg(i,e){const t=i.split(`
`),n=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=a;s<r;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const $l=new De;function Pg(i){He._getMatrix($l,He.workingColorSpace,i);const e=`mat3( ${$l.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(i)){case br:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ec(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Rg(i.getShaderSource(e),o)}else return r}function Lg(i,e){const t=Pg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Dg={[wc]:"Linear",[Cc]:"Reinhard",[Rc]:"Cineon",[vo]:"ACESFilmic",[Lc]:"AgX",[Dc]:"Neutral",[Pc]:"Custom"};function Ig(i,e){const t=Dg[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const or=new I;function Ug(){He.getLuminanceCoefficients(or);const i=or.x.toFixed(4),e=or.y.toFixed(4),t=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function Vg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const r=i.getActiveAttrib(e,a),s=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function xa(i){return i!==""}function tc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function uo(i){return i.replace(kg,Bg)}const qg=new Map;function Bg(i,e){let t=ke[e];if(t===void 0){const n=qg.get(e);if(n!==void 0)t=ke[n],Le('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return uo(t)}const Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ic(i){return i.replace(Og,zg)}function zg(i,e,t,n){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function ac(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Gg={[Ma]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function Wg(i){return Gg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Hg={[Ai]:"ENVMAP_TYPE_CUBE",[Ji]:"ENVMAP_TYPE_CUBE",[Rr]:"ENVMAP_TYPE_CUBE_UV"};function Xg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Hg[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Kg={[Ji]:"ENVMAP_MODE_REFRACTION"};function Yg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Kg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Zg={[go]:"ENVMAP_BLENDING_MULTIPLY",[$u]:"ENVMAP_BLENDING_MIX",[ed]:"ENVMAP_BLENDING_ADD"};function Jg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zg[i.combine]||"ENVMAP_BLENDING_NONE"}function Qg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function jg(i,e,t,n){const a=i.getContext(),r=t.defines;let s=t.vertexShader,o=t.fragmentShader;const c=Wg(t),l=Xg(t),u=Yg(t),f=Jg(t),d=Qg(t),h=Ng(t),x=Vg(r),_=a.createProgram();let g,p,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(xa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(xa).join(`
`),p.length>0&&(p+=`
`)):(g=[ac(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),p=[ac(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tn?"#define TONE_MAPPING":"",t.toneMapping!==Tn?ke.tonemapping_pars_fragment:"",t.toneMapping!==Tn?Ig("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Lg("linearToOutputTexel",t.outputColorSpace),Ug(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),s=uo(s),s=tc(s,t),s=nc(s,t),o=uo(o),o=tc(o,t),o=nc(o,t),s=ic(s),o=ic(o),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=C+g+s,A=C+p+o,y=jl(a,a.VERTEX_SHADER,M),S=jl(a,a.FRAGMENT_SHADER,A);a.attachShader(_,y),a.attachShader(_,S),t.index0AttributeName!==void 0?a.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function w(D){if(i.debug.checkShaderErrors){const P=a.getProgramInfoLog(_)||"",N=a.getShaderInfoLog(y)||"",L=a.getShaderInfoLog(S)||"",F=P.trim(),X=N.trim(),K=L.trim();let J=!0,W=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,_,y,S);else{const $=ec(a,y,"vertex"),ne=ec(a,S,"fragment");Ze("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+$+`
`+ne)}else F!==""?Le("WebGLProgram: Program Info Log:",F):(X===""||K==="")&&(W=!1);W&&(D.diagnostics={runnable:J,programLog:F,vertexShader:{log:X,prefix:g},fragmentShader:{log:K,prefix:p}})}a.deleteShader(y),a.deleteShader(S),v=new gr(a,_),b=Fg(a,_)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(_,wg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=S,this}let $g=0;class e0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new t0(e),t.set(e,n)),n}}class t0{constructor(e){this.id=$g++,this.code=e,this.usedTimes=0}}function n0(i){return i===_i||i===_r||i===Mr}function i0(i,e,t,n,a,r){const s=new Ro,o=new e0,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer;let d=n.precision;const h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function _(v,b,R,D,P,N){const L=D.fog,F=P.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,J=e.get(v.envMap||X,K),W=J&&J.mapping===Rr?J.image.height:null,$=h[v.type];v.precision!==null&&(d=n.getMaxPrecision(v.precision),d!==v.precision&&Le("WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));const ne=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,me=ne!==void 0?ne.length:0;let Ae=0;F.morphAttributes.position!==void 0&&(Ae=1),F.morphAttributes.normal!==void 0&&(Ae=2),F.morphAttributes.color!==void 0&&(Ae=3);let We,qe,Xe,Y;if($){const st=yn[$];We=st.vertexShader,qe=st.fragmentShader}else{We=v.vertexShader,qe=v.fragmentShader;const st=o.getVertexShaderStage(v),je=o.getFragmentShaderStage(v);o.update(v,st,je),Xe=st.id,Y=je.id}const ee=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Pe=P.isInstancedMesh===!0,he=P.isBatchedMesh===!0,Ie=!!v.map,ft=!!v.matcap,Ue=!!J,Ve=!!v.aoMap,Qe=!!v.lightMap,Be=!!v.bumpMap&&v.wireframe===!1,Ke=!!v.normalMap,xt=!!v.displacementMap,Ct=!!v.emissiveMap,lt=!!v.metalnessMap,ut=!!v.roughnessMap,k=v.anisotropy>0,yt=v.clearcoat>0,Je=v.dispersion>0,E=v.retroreflectivity>0,m=v.iridescence>0,U=v.sheen>0,B=v.transmission>0,G=k&&!!v.anisotropyMap,te=yt&&!!v.clearcoatMap,ae=yt&&!!v.clearcoatNormalMap,Z=yt&&!!v.clearcoatRoughnessMap,Q=m&&!!v.iridescenceMap,se=m&&!!v.iridescenceThicknessMap,ye=U&&!!v.sheenColorMap,ue=U&&!!v.sheenRoughnessMap,oe=!!v.specularMap,Te=!!v.specularColorMap,Re=!!v.specularIntensityMap,Ne=B&&!!v.transmissionMap,q=B&&!!v.thicknessMap,le=!!v.gradientMap,j=!!v.alphaMap,ce=v.alphaTest>0,ge=!!v.alphaHash,ie=!!v.extensions;let we=Tn;v.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(we=i.toneMapping);const be={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:We,fragmentShader:qe,defines:v.defines,customVertexShaderID:Xe,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:he,batchingColor:he&&P._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&P.instanceColor!==null,instancingMorph:Pe&&P.morphTexture!==null,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ie,matcap:ft,envMap:Ue,envMapMode:Ue&&J.mapping,envMapCubeUVHeight:W,aoMap:Ve,lightMap:Qe,bumpMap:Be,normalMap:Ke,displacementMap:xt,emissiveMap:Ct,normalMapObjectSpace:Ke&&v.normalMapType===id,normalMapTangentSpace:Ke&&v.normalMapType===Sr,packedNormalMap:Ke&&v.normalMapType===Sr&&n0(v.normalMap.format),metalnessMap:lt,roughnessMap:ut,anisotropy:k,anisotropyMap:G,clearcoat:yt,clearcoatMap:te,clearcoatNormalMap:ae,clearcoatRoughnessMap:Z,dispersion:Je,retroreflection:E,iridescence:m,iridescenceMap:Q,iridescenceThicknessMap:se,sheen:U,sheenColorMap:ye,sheenRoughnessMap:ue,specularMap:oe,specularColorMap:Te,specularIntensityMap:Re,transmission:B,transmissionMap:Ne,thicknessMap:q,gradientMap:le,opaque:v.transparent===!1&&v.blending===Sa&&v.alphaToCoverage===!1,alphaMap:j,alphaTest:ce,alphaHash:ge,combine:v.combine,mapUv:Ie&&x(v.map.channel),aoMapUv:Ve&&x(v.aoMap.channel),lightMapUv:Qe&&x(v.lightMap.channel),bumpMapUv:Be&&x(v.bumpMap.channel),normalMapUv:Ke&&x(v.normalMap.channel),displacementMapUv:xt&&x(v.displacementMap.channel),emissiveMapUv:Ct&&x(v.emissiveMap.channel),metalnessMapUv:lt&&x(v.metalnessMap.channel),roughnessMapUv:ut&&x(v.roughnessMap.channel),anisotropyMapUv:G&&x(v.anisotropyMap.channel),clearcoatMapUv:te&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:se&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:ue&&x(v.sheenRoughnessMap.channel),specularMapUv:oe&&x(v.specularMap.channel),specularColorMapUv:Te&&x(v.specularColorMap.channel),specularIntensityMapUv:Re&&x(v.specularIntensityMap.channel),transmissionMapUv:Ne&&x(v.transmissionMap.channel),thicknessMapUv:q&&x(v.thicknessMap.channel),alphaMapUv:j&&x(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ke||k),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Ie||j),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&Ke===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ae,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:Ie&&v.map.isVideoTexture===!0&&He.getTransfer(v.map.colorSpace)===et,decodeVideoTextureEmissive:Ct&&v.emissiveMap.isVideoTexture===!0&&He.getTransfer(v.emissiveMap.colorSpace)===et,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===pn,flipSided:v.side===Gt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||he)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function g(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)b.push(R),b.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(b,v),C(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function p(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function C(v,b){s.disableAll(),b.instancing&&s.enable(0),b.instancingColor&&s.enable(1),b.instancingMorph&&s.enable(2),b.matcap&&s.enable(3),b.envMap&&s.enable(4),b.normalMapObjectSpace&&s.enable(5),b.normalMapTangentSpace&&s.enable(6),b.clearcoat&&s.enable(7),b.iridescence&&s.enable(8),b.alphaTest&&s.enable(9),b.vertexColors&&s.enable(10),b.vertexAlphas&&s.enable(11),b.vertexUv1s&&s.enable(12),b.vertexUv2s&&s.enable(13),b.vertexUv3s&&s.enable(14),b.vertexTangents&&s.enable(15),b.anisotropy&&s.enable(16),b.alphaHash&&s.enable(17),b.batching&&s.enable(18),b.dispersion&&s.enable(19),b.retroreflection&&s.enable(24),b.batchingColor&&s.enable(20),b.gradientMap&&s.enable(21),b.packedNormalMap&&s.enable(22),b.vertexNormals&&s.enable(23),v.push(s.mask),s.disableAll(),b.fog&&s.enable(0),b.useFog&&s.enable(1),b.flatShading&&s.enable(2),b.logarithmicDepthBuffer&&s.enable(3),b.reversedDepthBuffer&&s.enable(4),b.skinning&&s.enable(5),b.morphTargets&&s.enable(6),b.morphNormals&&s.enable(7),b.morphColors&&s.enable(8),b.premultipliedAlpha&&s.enable(9),b.shadowMapEnabled&&s.enable(10),b.doubleSided&&s.enable(11),b.flipSided&&s.enable(12),b.useDepthPacking&&s.enable(13),b.dithering&&s.enable(14),b.transmission&&s.enable(15),b.sheen&&s.enable(16),b.opaque&&s.enable(17),b.pointsUvs&&s.enable(18),b.decodeVideoTexture&&s.enable(19),b.decodeVideoTextureEmissive&&s.enable(20),b.alphaToCoverage&&s.enable(21),b.numLightProbeGrids>0&&s.enable(22),b.hasPositionAttribute&&s.enable(23),v.push(s.mask)}function M(v){const b=h[v.type];let R;if(b){const D=yn[b];R=gh.clone(D.uniforms)}else R=v.uniforms;return R}function A(v,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new jg(i,b,v,a),l.push(R),u.set(b,R)),R}function y(v){if(--v.usedTimes===0){const b=l.indexOf(v);l[b]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:M,acquireProgram:A,releaseProgram:y,releaseShaderCache:S,programs:l,dispose:w}}function a0(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function a(s,o,c){i.get(s)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:r}}function r0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sc(){const i=[];let e=0;const t=[],n=[],a=[];function r(){e=0,t.length=0,n.length=0,a.length=0}function s(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,x,_,g,p){let C=i[e];return C===void 0?(C={id:d.id,object:d,geometry:h,material:x,materialVariant:s(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},i[e]=C):(C.id=d.id,C.object=d,C.geometry=h,C.material=x,C.materialVariant=s(d),C.groupOrder=_,C.renderOrder=d.renderOrder,C.z=g,C.group=p),e++,C}function c(d,h,x,_,g,p,C){C.reversedDepth===!0&&(g=-g);const M=o(d,h,x,_,g,p);x.transmission>0?n.push(M):x.transparent===!0?a.push(M):t.push(M)}function l(d,h,x,_,g,p){const C=o(d,h,x,_,g,p);x.transmission>0?n.unshift(C):x.transparent===!0?a.unshift(C):t.unshift(C)}function u(d,h){t.length>1&&t.sort(d||r0),n.length>1&&n.sort(h||rc),a.length>1&&a.sort(h||rc)}function f(){for(let d=e,h=i.length;d<h;d++){const x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:a,init:r,push:c,unshift:l,finish:f,sort:u}}function s0(){let i=new WeakMap;function e(n,a){const r=i.get(n);let s;return r===void 0?(s=new sc,i.set(n,[s])):a>=r.length?(s=new sc,r.push(s)):s=r[a],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function o0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new ze};break;case"SpotLight":t={position:new I,direction:new I,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function l0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let c0=0;function u0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function d0(i){const e=new o0,t=l0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const a=new I,r=new tt,s=new tt;function o(l){let u=0,f=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let h=0,x=0,_=0,g=0,p=0,C=0,M=0,A=0,y=0,S=0,w=0,v=0,b=0,R=0;l.sort(u0);for(let P=0,N=l.length;P<N;P++){const L=l[P],F=L.color,X=L.intensity,K=L.distance;let J=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===_i?J=L.shadow.map.texture:J=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=F.r*X,f+=F.g*X,d+=F.b*X;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],X);R++}else if(L.isSunLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,ne=t.get(L);ne.shadowIntensity=$.intensity,ne.shadowBias=$.bias,ne.shadowNormalBias=$.normalBias,ne.shadowRadius=$.radius,ne.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[x]=ne,n.sunShadowMap[x]=J;const me=$.getViewportCount();for(let Ae=0;Ae<me;Ae++)n.sunShadowMatrix[_+Ae]=$.getMatrix(Ae),n.sunShadowCascade[_+Ae]=$._cascadeData[Ae];_+=me,x++}n.sun[h]=W,h++}else if(L.isDirectionalLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,ne=t.get(L);ne.shadowIntensity=$.intensity,ne.shadowBias=$.bias,ne.shadowNormalBias=$.normalBias,ne.shadowRadius=$.radius,ne.shadowMapSize=$.mapSize,n.directionalShadow[g]=ne,n.directionalShadowMap[g]=J,n.directionalShadowMatrix[g]=L.shadow.matrix,y++}n.directional[g]=W,g++}else if(L.isSpotLight){const W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(F).multiplyScalar(X),W.distance=K,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[C]=W;const $=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,$.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[C]=$.matrix,L.castShadow){const ne=t.get(L);ne.shadowIntensity=$.intensity,ne.shadowBias=$.bias,ne.shadowNormalBias=$.normalBias,ne.shadowRadius=$.radius,ne.shadowMapSize=$.mapSize,n.spotShadow[C]=ne,n.spotShadowMap[C]=J,w++}C++}else if(L.isRectAreaLight){const W=e.get(L);W.color.copy(F).multiplyScalar(X),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=W,M++}else if(L.isPointLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const $=L.shadow,ne=t.get(L);ne.shadowIntensity=$.intensity,ne.shadowBias=$.bias,ne.shadowNormalBias=$.normalBias,ne.shadowRadius=$.radius,ne.shadowMapSize=$.mapSize,ne.shadowCameraNear=$.camera.near,ne.shadowCameraFar=$.camera.far,n.pointShadow[p]=ne,n.pointShadowMap[p]=J,n.pointShadowMatrix[p]=L.shadow.matrix,S++}n.point[p]=W,p++}else if(L.isHemisphereLight){const W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(X),W.groundColor.copy(L.groundColor).multiplyScalar(X),n.hemi[A]=W,A++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;const D=n.hash;(D.sunLength!==h||D.directionalLength!==g||D.pointLength!==p||D.spotLength!==C||D.rectAreaLength!==M||D.hemiLength!==A||D.numSunShadows!==x||D.numDirectionalShadows!==y||D.numPointShadows!==S||D.numSpotShadows!==w||D.numSpotMaps!==v||D.numLightProbes!==R)&&(n.sun.length=h,n.directional.length=g,n.spot.length=C,n.rectArea.length=M,n.point.length=p,n.hemi.length=A,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+v-b,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=R,D.sunLength=h,D.directionalLength=g,D.pointLength=p,D.spotLength=C,D.rectAreaLength=M,D.hemiLength=A,D.numSunShadows=x,D.numDirectionalShadows=y,D.numPointShadows=S,D.numSpotShadows=w,D.numSpotMaps=v,D.numLightProbes=R,n.version=c0++)}function c(l,u){let f=0,d=0,h=0,x=0,_=0,g=0;const p=u.matrixWorldInverse;for(let C=0,M=l.length;C<M;C++){const A=l[C];if(A.isSunLight){const y=n.sun[f];y.direction.setFromMatrixPosition(A.matrixWorld),y.direction.transformDirection(p),f++}else if(A.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(p),d++}else if(A.isSpotLight){const y=n.spot[x];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(p),x++}else if(A.isRectAreaLight){const y=n.rectArea[_];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(p),s.identity(),r.copy(A.matrixWorld),r.premultiply(p),s.extractRotation(r),y.halfWidth.set(A.width*.5,0,0),y.halfHeight.set(0,A.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),_++}else if(A.isPointLight){const y=n.point[h];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(p),h++}else if(A.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(A.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function oc(i){const e=new d0(i),t=[],n=[],a=[];function r(d){f.camera=d,t.length=0,n.length=0,a.length=0}function s(d){t.push(d)}function o(d){n.push(d)}function c(d){a.push(d)}function l(){e.setup(t)}function u(d){e.setupView(t,d)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:u,pushLight:s,pushShadow:o,pushLightProbeGrid:c}}function h0(i){let e=new WeakMap;function t(a,r=0){const s=e.get(a);let o;return s===void 0?(o=new oc(i),e.set(a,[o])):r>=s.length?(o=new oc(i),s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const f0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p0=`uniform sampler2D shadow_pass;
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
}`,m0=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],g0=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],lc=new tt,da=new I,gs=new I;function v0(i,e,t){let n=new Lo;const a=new Ce,r=new Ce,s=new dt,o=new Mh,c=new Sh,l={},u=t.maxTextureSize,f={[xi]:Gt,[Gt]:xi,[pn]:pn},d=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:f0,fragmentShader:p0}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const x=new Wt;x.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ht(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let p=this.type;this.render=function(S,w,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===bc&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ma);const b=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Bn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const N=p!==this.type;N&&w.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=S.length;L<F;L++){const X=S[L],K=X.shadow;if(K===void 0){Le("WebGLShadowMap:",X,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;a.copy(K.mapSize);const J=K.getFrameExtents();a.multiply(J),r.copy(K.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(r.x=Math.floor(u/J.x),a.x=r.x*J.x,K.mapSize.x=r.x),a.y>u&&(r.y=Math.floor(u/J.y),a.y=r.y*J.y,K.mapSize.y=r.y));const W=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=W,K.map===null||N===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===va){if(X.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new vn(a.x,a.y,{format:_i,type:Cn,minFilter:St,magFilter:St,generateMipmaps:!1}),K.map.texture.name=X.name+".shadowMap",K.map.depthTexture=new Ua(a.x,a.y,gn),K.map.depthTexture.name=X.name+".shadowMapDepth",K.map.depthTexture.format=zn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Dt,K.map.depthTexture.magFilter=Dt}else X.isPointLight?(K.map=new au(a.x),K.map.depthTexture=new eh(a.x,wn)):(K.map=new vn(a.x,a.y),K.map.depthTexture=new Ua(a.x,a.y,wn)),K.map.depthTexture.name=X.name+".shadowMap",K.map.depthTexture.format=zn,this.type===Ma?(K.map.depthTexture.compareFunction=W?To:Eo,K.map.depthTexture.minFilter=St,K.map.depthTexture.magFilter=St):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Dt,K.map.depthTexture.magFilter=Dt);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==a.x||K.map.height!==a.y)&&K.map.setSize(a.x,a.y);const $=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();X.isPointLight!==!0&&K.updateMatrices(X,v);for(let ne=0;ne<$;ne++){const me=K.getCamera(ne);if(X.isPointLight){const Ae=K.camera,We=K.matrix,qe=X.distance||Ae.far;qe!==Ae.far&&(Ae.far=qe,Ae.updateProjectionMatrix()),da.setFromMatrixPosition(X.matrixWorld),Ae.position.copy(da),gs.copy(Ae.position),gs.add(m0[ne]),Ae.up.copy(g0[ne]),Ae.lookAt(gs),Ae.updateMatrixWorld(),We.makeTranslation(-da.x,-da.y,-da.z),lc.multiplyMatrices(Ae.projectionMatrix,Ae.matrixWorldInverse),K._frustum.setFromProjectionMatrix(lc,Ae.coordinateSystem,Ae.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(K.map),i.clear());const Ae=K.getViewport(ne);s.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),P.viewport(s)}n=K.getFrustum(ne),A(w,v,me,X,this.type)}K.isPointLightShadow!==!0&&this.type===va&&C(K,v),K.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,R,D)};function C(S,w){const v=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new vn(a.x,a.y,{format:_i,type:Cn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,v,d,_,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,v,h,_,null)}function M(S,w,v,b){let R=null;const D=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=v.isPointLight===!0?c:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const P=R.uuid,N=w.uuid;let L=l[P];L===void 0&&(L={},l[P]=L);let F=L[N];F===void 0&&(F=R.clone(),L[N]=F,w.addEventListener("dispose",y)),R=F}if(R.visible=w.visible,R.wireframe=w.wireframe,b===va?R.side=w.shadowSide!==null?w.shadowSide:w.side:R.side=w.shadowSide!==null?w.shadowSide:f[w.side],R.alphaMap=w.alphaMap,R.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,R.map=w.map,R.clipShadows=w.clipShadows,R.clippingPlanes=w.clippingPlanes,R.clipIntersection=w.clipIntersection,R.displacementMap=w.displacementMap,R.displacementScale=w.displacementScale,R.displacementBias=w.displacementBias,R.wireframeLinewidth=w.wireframeLinewidth,R.linewidth=w.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const P=i.properties.get(R);P.light=v}return R}function A(S,w,v,b,R){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===va)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);const N=e.update(S),L=S.material;if(Array.isArray(L)){const F=N.groups;for(let X=0,K=F.length;X<K;X++){const J=F[X],W=L[J.materialIndex];if(W&&W.visible){const $=M(S,W,b,R);S.onBeforeShadow(i,S,w,v,N,$,J),i.renderBufferDirect(v,null,N,$,S,J),S.onAfterShadow(i,S,w,v,N,$,J)}}}else if(L.visible){const F=M(S,L,b,R);S.onBeforeShadow(i,S,w,v,N,F,null),i.renderBufferDirect(v,null,N,F,S,null),S.onAfterShadow(i,S,w,v,N,F,null)}}const P=S.children;for(let N=0,L=P.length;N<L;N++)A(P[N],w,v,b,R)}function y(S){S.target.removeEventListener("dispose",y);for(const v in l){const b=l[v],R=S.target.uuid;R in b&&(b[R].dispose(),delete b[R])}}}function x0(i,e){function t(){let q=!1;const le=new dt;let j=null;const ce=new dt(0,0,0,0);return{setMask:function(ge){j!==ge&&!q&&(i.colorMask(ge,ge,ge,ge),j=ge)},setLocked:function(ge){q=ge},setClear:function(ge,ie,we,be,st){st===!0&&(ge*=be,ie*=be,we*=be),le.set(ge,ie,we,be),ce.equals(le)===!1&&(i.clearColor(ge,ie,we,be),ce.copy(le))},reset:function(){q=!1,j=null,ce.set(-1,0,0,0)}}}function n(){let q=!1,le=!1,j=null,ce=null,ge=null;return{setReversed:function(ie){if(le!==ie){const we=e.get("EXT_clip_control");ie?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),le=ie;const be=ge;ge=null,this.setClear(be)}},getReversed:function(){return le},setTest:function(ie){ie?ee(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(ie){j!==ie&&!q&&(i.depthMask(ie),j=ie)},setFunc:function(ie){if(le&&(ie=md[ie]),ce!==ie){switch(ie){case Ms:i.depthFunc(i.NEVER);break;case Ss:i.depthFunc(i.ALWAYS);break;case ys:i.depthFunc(i.LESS);break;case Ca:i.depthFunc(i.LEQUAL);break;case bs:i.depthFunc(i.EQUAL);break;case Es:i.depthFunc(i.GEQUAL);break;case Ts:i.depthFunc(i.GREATER);break;case ws:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=ie}},setLocked:function(ie){q=ie},setClear:function(ie){ge!==ie&&(ge=ie,le&&(ie=1-ie),i.clearDepth(ie))},reset:function(){q=!1,j=null,ce=null,ge=null,le=!1}}}function a(){let q=!1,le=null,j=null,ce=null,ge=null,ie=null,we=null,be=null,st=null;return{setTest:function(je){q||(je?ee(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(je){le!==je&&!q&&(i.stencilMask(je),le=je)},setFunc:function(je,en,xn){(j!==je||ce!==en||ge!==xn)&&(i.stencilFunc(je,en,xn),j=je,ce=en,ge=xn)},setOp:function(je,en,xn){(ie!==je||we!==en||be!==xn)&&(i.stencilOp(je,en,xn),ie=je,we=en,be=xn)},setLocked:function(je){q=je},setClear:function(je){st!==je&&(i.clearStencil(je),st=je)},reset:function(){q=!1,le=null,j=null,ce=null,ge=null,ie=null,we=null,be=null,st=null}}}const r=new t,s=new n,o=new a,c=new WeakMap,l=new WeakMap;let u={},f={},d={},h=new WeakMap,x=[],_=null,g=!1,p=null,C=null,M=null,A=null,y=null,S=null,w=null,v=new ze(0,0,0),b=0,R=!1,D=null,P=null,N=null,L=null,F=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,J=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),K=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),K=J>=2);let $=null,ne={};const me=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),We=new dt().fromArray(me),qe=new dt().fromArray(Ae);function Xe(q,le,j,ce){const ge=new Uint8Array(4),ie=i.createTexture();i.bindTexture(q,ie),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<j;we++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(le+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ie}const Y={};Y[i.TEXTURE_2D]=Xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),s.setFunc(Ca),Be(!1),Ke(al),ee(i.CULL_FACE),Ve(Bn);function ee(q){u[q]!==!0&&(i.enable(q),u[q]=!0)}function ve(q){u[q]!==!1&&(i.disable(q),u[q]=!1)}function Pe(q,le){return d[q]!==le?(i.bindFramebuffer(q,le),d[q]=le,q===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=le),q===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=le),!0):!1}function he(q,le){let j=x,ce=!1;if(q){j=h.get(le),j===void 0&&(j=[],h.set(le,j));const ge=q.textures;if(j.length!==ge.length||j[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,we=ge.length;ie<we;ie++)j[ie]=i.COLOR_ATTACHMENT0+ie;j.length=ge.length,ce=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ce=!0);ce&&i.drawBuffers(j)}function Ie(q){return _!==q?(i.useProgram(q),_=q,!0):!1}const ft={[Oi]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Fu]:i.FUNC_REVERSE_SUBTRACT};ft[ku]=i.MIN,ft[qu]=i.MAX;const Ue={[Bu]:i.ZERO,[Ou]:i.ONE,[zu]:i.SRC_COLOR,[Ec]:i.SRC_ALPHA,[Yu]:i.SRC_ALPHA_SATURATE,[Xu]:i.DST_COLOR,[Wu]:i.DST_ALPHA,[Gu]:i.ONE_MINUS_SRC_COLOR,[Tc]:i.ONE_MINUS_SRC_ALPHA,[Ku]:i.ONE_MINUS_DST_COLOR,[Hu]:i.ONE_MINUS_DST_ALPHA,[Zu]:i.CONSTANT_COLOR,[Ju]:i.ONE_MINUS_CONSTANT_COLOR,[Qu]:i.CONSTANT_ALPHA,[ju]:i.ONE_MINUS_CONSTANT_ALPHA};function Ve(q,le,j,ce,ge,ie,we,be,st,je){if(q===Bn){g===!0&&(ve(i.BLEND),g=!1);return}if(g===!1&&(ee(i.BLEND),g=!0),q!==Nu){if(q!==p||je!==R){if((C!==Oi||y!==Oi)&&(i.blendEquation(i.FUNC_ADD),C=Oi,y=Oi),je)switch(q){case Sa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFunc(i.ONE,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",q);break}else switch(q){case Sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sl:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ol:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",q);break}M=null,A=null,S=null,w=null,v.set(0,0,0),b=0,p=q,R=je}return}ge=ge||le,ie=ie||j,we=we||ce,(le!==C||ge!==y)&&(i.blendEquationSeparate(ft[le],ft[ge]),C=le,y=ge),(j!==M||ce!==A||ie!==S||we!==w)&&(i.blendFuncSeparate(Ue[j],Ue[ce],Ue[ie],Ue[we]),M=j,A=ce,S=ie,w=we),(be.equals(v)===!1||st!==b)&&(i.blendColor(be.r,be.g,be.b,st),v.copy(be),b=st),p=q,R=!1}function Qe(q,le){q.side===pn?ve(i.CULL_FACE):ee(i.CULL_FACE);let j=q.side===Gt;le&&(j=!j),Be(j),q.blending===Sa&&q.transparent===!1?Ve(Bn):Ve(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),s.setFunc(q.depthFunc),s.setTest(q.depthTest),s.setMask(q.depthWrite),r.setMask(q.colorWrite);const ce=q.stencilWrite;o.setTest(ce),ce&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ct(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(q){D!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),D=q)}function Ke(q){q!==Iu?(ee(i.CULL_FACE),q!==P&&(q===al?i.cullFace(i.BACK):q===Uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),P=q}function xt(q){q!==N&&(K&&i.lineWidth(q),N=q)}function Ct(q,le,j){q?(ee(i.POLYGON_OFFSET_FILL),(L!==le||F!==j)&&(L=le,F=j,s.getReversed()&&(le=-le),i.polygonOffset(le,j))):ve(i.POLYGON_OFFSET_FILL)}function lt(q){q?ee(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function ut(q){q===void 0&&(q=i.TEXTURE0+X-1),$!==q&&(i.activeTexture(q),$=q)}function k(q,le,j){j===void 0&&($===null?j=i.TEXTURE0+X-1:j=$);let ce=ne[j];ce===void 0&&(ce={type:void 0,texture:void 0},ne[j]=ce),(ce.type!==q||ce.texture!==le)&&($!==j&&(i.activeTexture(j),$=j),i.bindTexture(q,le||Y[q]),ce.type=q,ce.texture=le)}function yt(){const q=ne[$];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Je(){try{i.compressedTexImage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function E(){try{i.compressedTexImage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function m(){try{i.texSubImage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function U(){try{i.texSubImage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function B(){try{i.compressedTexSubImage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function G(){try{i.compressedTexSubImage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function te(){try{i.texStorage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function ae(){try{i.texStorage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function Z(){try{i.texImage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function Q(){try{i.texImage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function se(q){return f[q]!==void 0?f[q]:i.getParameter(q)}function ye(q,le){f[q]!==le&&(i.pixelStorei(q,le),f[q]=le)}function ue(q){We.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),We.copy(q))}function oe(q){qe.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),qe.copy(q))}function Te(q,le){let j=l.get(le);j===void 0&&(j=new WeakMap,l.set(le,j));let ce=j.get(q);ce===void 0&&(ce=i.getUniformBlockIndex(le,q.name),j.set(q,ce))}function Re(q,le){const ce=l.get(le).get(q);c.get(le)!==ce&&(i.uniformBlockBinding(le,ce,q.__bindingPointIndex),c.set(le,ce))}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},$=null,ne={},d={},h=new WeakMap,x=[],_=null,g=!1,p=null,C=null,M=null,A=null,y=null,S=null,w=null,v=new ze(0,0,0),b=0,R=!1,D=null,P=null,N=null,L=null,F=null,We.set(0,0,i.canvas.width,i.canvas.height),qe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:ee,disable:ve,bindFramebuffer:Pe,drawBuffers:he,useProgram:Ie,setBlending:Ve,setMaterial:Qe,setFlipSided:Be,setCullFace:Ke,setLineWidth:xt,setPolygonOffset:Ct,setScissorTest:lt,activeTexture:ut,bindTexture:k,unbindTexture:yt,compressedTexImage2D:Je,compressedTexImage3D:E,texImage2D:Z,texImage3D:Q,pixelStorei:ye,getParameter:se,updateUBOMapping:Te,uniformBlockBinding:Re,texStorage2D:te,texStorage3D:ae,texSubImage2D:m,texSubImage3D:U,compressedTexSubImage2D:B,compressedTexSubImage3D:G,scissor:ue,viewport:oe,reset:Ne}}function A0(i,e,t,n,a,r,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,u=new WeakMap,f=new Set;let d;const h=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(E,m){return x?new OffscreenCanvas(E,m):Da("canvas")}function g(E,m,U){let B=1;const G=Je(E);if((G.width>U||G.height>U)&&(B=U/Math.max(G.width,G.height)),B<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const te=Math.floor(B*G.width),ae=Math.floor(B*G.height);d===void 0&&(d=_(te,ae));const Z=m?_(te,ae):d;return Z.width=te,Z.height=ae,Z.getContext("2d").drawImage(E,0,0,te,ae),Le("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+te+"x"+ae+")."),Z}else return"data"in E&&Le("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),E;return E}function p(E){return E.generateMipmaps}function C(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(E,m,U,B,G,te=!1){if(E!==null){if(i[E]!==void 0)return i[E];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ae;B&&(ae=e.get("EXT_texture_norm16"),ae||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=m;if(m===i.RED&&(U===i.FLOAT&&(Z=i.R32F),U===i.HALF_FLOAT&&(Z=i.R16F),U===i.UNSIGNED_BYTE&&(Z=i.R8),U===i.UNSIGNED_SHORT&&ae&&(Z=ae.R16_EXT),U===i.SHORT&&ae&&(Z=ae.R16_SNORM_EXT)),m===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.R8UI),U===i.UNSIGNED_SHORT&&(Z=i.R16UI),U===i.UNSIGNED_INT&&(Z=i.R32UI),U===i.BYTE&&(Z=i.R8I),U===i.SHORT&&(Z=i.R16I),U===i.INT&&(Z=i.R32I)),m===i.RG&&(U===i.FLOAT&&(Z=i.RG32F),U===i.HALF_FLOAT&&(Z=i.RG16F),U===i.UNSIGNED_BYTE&&(Z=i.RG8),U===i.UNSIGNED_SHORT&&ae&&(Z=ae.RG16_EXT),U===i.SHORT&&ae&&(Z=ae.RG16_SNORM_EXT)),m===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.RG8UI),U===i.UNSIGNED_SHORT&&(Z=i.RG16UI),U===i.UNSIGNED_INT&&(Z=i.RG32UI),U===i.BYTE&&(Z=i.RG8I),U===i.SHORT&&(Z=i.RG16I),U===i.INT&&(Z=i.RG32I)),m===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),U===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),U===i.UNSIGNED_INT&&(Z=i.RGB32UI),U===i.BYTE&&(Z=i.RGB8I),U===i.SHORT&&(Z=i.RGB16I),U===i.INT&&(Z=i.RGB32I)),m===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),U===i.UNSIGNED_INT&&(Z=i.RGBA32UI),U===i.BYTE&&(Z=i.RGBA8I),U===i.SHORT&&(Z=i.RGBA16I),U===i.INT&&(Z=i.RGBA32I)),m===i.RGB&&(U===i.UNSIGNED_SHORT&&ae&&(Z=ae.RGB16_EXT),U===i.SHORT&&ae&&(Z=ae.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),m===i.RGBA){const Q=te?br:He.getTransfer(G);U===i.FLOAT&&(Z=i.RGBA32F),U===i.HALF_FLOAT&&(Z=i.RGBA16F),U===i.UNSIGNED_BYTE&&(Z=Q===et?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&ae&&(Z=ae.RGBA16_EXT),U===i.SHORT&&ae&&(Z=ae.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(E,m){let U;return E?m===null||m===wn||m===Pa?U=i.DEPTH24_STENCIL8:m===gn?U=i.DEPTH32F_STENCIL8:m===Ra&&(U=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===wn||m===Pa?U=i.DEPTH_COMPONENT24:m===gn?U=i.DEPTH_COMPONENT32F:m===Ra&&(U=i.DEPTH_COMPONENT16),U}function S(E,m){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Dt&&E.minFilter!==St?Math.log2(Math.max(m.width,m.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?m.mipmaps.length:1}function w(E){const m=E.target;m.removeEventListener("dispose",w),b(m),m.isVideoTexture&&u.delete(m),m.isHTMLTexture&&f.delete(m)}function v(E){const m=E.target;m.removeEventListener("dispose",v),D(m)}function b(E){const m=n.get(E);if(m.__webglInit===void 0)return;const U=E.source,B=h.get(U);if(B){const G=B[m.__cacheKey];G.usedTimes--,G.usedTimes===0&&R(E),Object.keys(B).length===0&&h.delete(U)}n.remove(E)}function R(E){const m=n.get(E);i.deleteTexture(m.__webglTexture);const U=E.source,B=h.get(U);delete B[m.__cacheKey],s.memory.textures--}function D(E){const m=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(m.__webglFramebuffer[B]))for(let G=0;G<m.__webglFramebuffer[B].length;G++)i.deleteFramebuffer(m.__webglFramebuffer[B][G]);else i.deleteFramebuffer(m.__webglFramebuffer[B]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[B])}else{if(Array.isArray(m.__webglFramebuffer))for(let B=0;B<m.__webglFramebuffer.length;B++)i.deleteFramebuffer(m.__webglFramebuffer[B]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let B=0;B<m.__webglColorRenderbuffer.length;B++)m.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[B]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}const U=E.textures;for(let B=0,G=U.length;B<G;B++){const te=n.get(U[B]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),s.memory.textures--),n.remove(U[B])}n.remove(E)}let P=0;function N(){P=0}function L(){return P}function F(E){P=E}function X(){const E=P;return E>=a.maxTextures&&Le("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+a.maxTextures),P+=1,E}function K(E){const m=[];return m.push(E.wrapS),m.push(E.wrapT),m.push(E.wrapR||0),m.push(E.magFilter),m.push(E.minFilter),m.push(E.anisotropy),m.push(E.internalFormat),m.push(E.format),m.push(E.type),m.push(E.generateMipmaps),m.push(E.premultiplyAlpha),m.push(E.flipY),m.push(E.unpackAlignment),m.push(E.colorSpace),m.join()}function J(E,m){const U=n.get(E);if(E.isVideoTexture&&k(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&U.__version!==E.version){const B=E.image;if(B===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(U,E,m);return}}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+m)}function W(E,m){const U=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){ve(U,E,m);return}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+m)}function $(E,m){const U=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){ve(U,E,m);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+m)}function ne(E,m){const U=n.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&U.__version!==E.version){Pe(U,E,m);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+m)}const me={[Ar]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Cs]:i.MIRRORED_REPEAT},Ae={[Dt]:i.NEAREST,[td]:i.NEAREST_MIPMAP_NEAREST,[qa]:i.NEAREST_MIPMAP_LINEAR,[St]:i.LINEAR,[kr]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},We={[rd]:i.NEVER,[ud]:i.ALWAYS,[sd]:i.LESS,[Eo]:i.LEQUAL,[od]:i.EQUAL,[To]:i.GEQUAL,[ld]:i.GREATER,[cd]:i.NOTEQUAL};function qe(E,m){if(m.type===gn&&e.has("OES_texture_float_linear")===!1&&(m.magFilter===St||m.magFilter===kr||m.magFilter===qa||m.magFilter===pi||m.minFilter===St||m.minFilter===kr||m.minFilter===qa||m.minFilter===pi)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,me[m.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,me[m.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,me[m.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Ae[m.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Ae[m.minFilter]),m.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,We[m.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===Dt||m.minFilter!==qa&&m.minFilter!==pi||m.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,a.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function Xe(E,m){let U=!1;E.__webglInit===void 0&&(E.__webglInit=!0,m.addEventListener("dispose",w));const B=m.source;let G=h.get(B);G===void 0&&(G={},h.set(B,G));const te=K(m);if(te!==E.__cacheKey){G[te]===void 0&&(G[te]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,U=!0),G[te].usedTimes++;const ae=G[E.__cacheKey];ae!==void 0&&(G[E.__cacheKey].usedTimes--,ae.usedTimes===0&&R(m)),E.__cacheKey=te,E.__webglTexture=G[te].texture}return U}function Y(E,m,U){return Math.floor(Math.floor(E/U)/m)}function ee(E,m,U,B){const te=E.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,m.width,m.height,U,B,m.data);else{te.sort((ye,ue)=>ye.start-ue.start);let ae=0;for(let ye=1;ye<te.length;ye++){const ue=te[ae],oe=te[ye],Te=ue.start+ue.count,Re=Y(oe.start,m.width,4),Ne=Y(ue.start,m.width,4);oe.start<=Te+1&&Re===Ne&&Y(oe.start+oe.count-1,m.width,4)===Re?ue.count=Math.max(ue.count,oe.start+oe.count-ue.start):(++ae,te[ae]=oe)}te.length=ae+1;const Z=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,m.width);for(let ye=0,ue=te.length;ye<ue;ye++){const oe=te[ye],Te=Math.floor(oe.start/4),Re=Math.ceil(oe.count/4),Ne=Te%m.width,q=Math.floor(Te/m.width),le=Re,j=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,q),t.texSubImage2D(i.TEXTURE_2D,0,Ne,q,le,j,U,B,m.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,se)}}function ve(E,m,U){let B=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&(B=i.TEXTURE_3D);const G=Xe(E,m),te=m.source;t.bindTexture(B,E.__webglTexture,i.TEXTURE0+U);const ae=n.get(te);if(te.version!==ae.__version||G===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&m.image instanceof ImageBitmap)===!1){const j=He.getPrimaries(He.workingColorSpace),ce=m.colorSpace===ni?null:He.getPrimaries(m.colorSpace),ge=m.colorSpace===ni||j===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment);let Q=g(m.image,!1,a.maxTextureSize);Q=yt(m,Q);const se=r.convert(m.format,m.colorSpace),ye=r.convert(m.type);let ue=A(m.internalFormat,se,ye,m.normalized,m.colorSpace,m.isVideoTexture);qe(B,m);let oe;const Te=m.mipmaps,Re=m.isVideoTexture!==!0,Ne=ae.__version===void 0||G===!0,q=te.dataReady,le=S(m,Q);if(m.isDepthTexture)ue=y(m.format===mi,m.type),Ne&&(Re?t.texStorage2D(i.TEXTURE_2D,1,ue,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,ue,Q.width,Q.height,0,se,ye,null));else if(m.isDataTexture)if(Te.length>0){Re&&Ne&&t.texStorage2D(i.TEXTURE_2D,le,ue,Te[0].width,Te[0].height);for(let j=0,ce=Te.length;j<ce;j++)oe=Te[j],Re?q&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,oe.width,oe.height,se,ye,oe.data):t.texImage2D(i.TEXTURE_2D,j,ue,oe.width,oe.height,0,se,ye,oe.data);m.generateMipmaps=!1}else Re?(Ne&&t.texStorage2D(i.TEXTURE_2D,le,ue,Q.width,Q.height),q&&ee(m,Q,se,ye)):t.texImage2D(i.TEXTURE_2D,0,ue,Q.width,Q.height,0,se,ye,Q.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){Re&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,ue,Te[0].width,Te[0].height,Q.depth);for(let j=0,ce=Te.length;j<ce;j++)if(oe=Te[j],m.format!==zt)if(se!==null)if(Re){if(q)if(m.layerUpdates.size>0){const ge=Ol(oe.width,oe.height,m.format,m.type);for(const ie of m.layerUpdates){const we=oe.data.subarray(ie*ge/oe.data.BYTES_PER_ELEMENT,(ie+1)*ge/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,ie,oe.width,oe.height,1,se,we)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,oe.width,oe.height,Q.depth,se,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,ue,oe.width,oe.height,Q.depth,0,oe.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?q&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,oe.width,oe.height,Q.depth,se,ye,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,ue,oe.width,oe.height,Q.depth,0,se,ye,oe.data);m.layerUpdates.size>0&&m.clearLayerUpdates()}else{Re&&Ne&&t.texStorage2D(i.TEXTURE_2D,le,ue,Te[0].width,Te[0].height);for(let j=0,ce=Te.length;j<ce;j++)oe=Te[j],m.format!==zt?se!==null?Re?q&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,oe.width,oe.height,se,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,j,ue,oe.width,oe.height,0,oe.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?q&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,oe.width,oe.height,se,ye,oe.data):t.texImage2D(i.TEXTURE_2D,j,ue,oe.width,oe.height,0,se,ye,oe.data)}else if(m.isDataArrayTexture)if(Re){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,ue,Q.width,Q.height,Q.depth),q)if(m.layerUpdates.size>0){const j=Ol(Q.width,Q.height,m.format,m.type);for(const ce of m.layerUpdates){const ge=Q.data.subarray(ce*j/Q.data.BYTES_PER_ELEMENT,(ce+1)*j/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,Q.width,Q.height,1,se,ye,ge)}m.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,se,ye,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,Q.width,Q.height,Q.depth,0,se,ye,Q.data);else if(m.isData3DTexture)Re?(Ne&&t.texStorage3D(i.TEXTURE_3D,le,ue,Q.width,Q.height,Q.depth),q&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,se,ye,Q.data)):t.texImage3D(i.TEXTURE_3D,0,ue,Q.width,Q.height,Q.depth,0,se,ye,Q.data);else if(m.isFramebufferTexture){if(Ne)if(Re)t.texStorage2D(i.TEXTURE_2D,le,ue,Q.width,Q.height);else{let j=Q.width,ce=Q.height;for(let ge=0;ge<le;ge++)t.texImage2D(i.TEXTURE_2D,ge,ue,j,ce,0,se,ye,null),j>>=1,ce>>=1}}else if(m.isHTMLTexture){if("texElementImage2D"in i){const j=i.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),Q.parentNode!==j){j.appendChild(Q),f.add(m),j.onpaint=ce=>{const ge=ce.changedElements;for(const ie of f)ge.includes(ie.image)&&(ie.needsUpdate=!0)},j.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{const ge=i.RGBA,ie=i.RGBA,we=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ge,ie,we,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Re&&Ne){const j=Je(Te[0]);t.texStorage2D(i.TEXTURE_2D,le,ue,j.width,j.height)}for(let j=0,ce=Te.length;j<ce;j++)oe=Te[j],Re?q&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,se,ye,oe):t.texImage2D(i.TEXTURE_2D,j,ue,se,ye,oe);m.generateMipmaps=!1}else if(Re){if(Ne){const j=Je(Q);t.texStorage2D(i.TEXTURE_2D,le,ue,j.width,j.height)}q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,ye,Q)}else t.texImage2D(i.TEXTURE_2D,0,ue,se,ye,Q);p(m)&&C(B),ae.__version=te.version,m.onUpdate&&m.onUpdate(m)}E.__version=m.version}function Pe(E,m,U){if(m.image.length!==6)return;const B=Xe(E,m),G=m.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+U);const te=n.get(G);if(G.version!==te.__version||B===!0){t.activeTexture(i.TEXTURE0+U);const ae=He.getPrimaries(He.workingColorSpace),Z=m.colorSpace===ni?null:He.getPrimaries(m.colorSpace),Q=m.colorSpace===ni||ae===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const se=m.isCompressedTexture||m.image[0].isCompressedTexture,ye=m.image[0]&&m.image[0].isDataTexture,ue=[];for(let ie=0;ie<6;ie++)!se&&!ye?ue[ie]=g(m.image[ie],!0,a.maxCubemapSize):ue[ie]=ye?m.image[ie].image:m.image[ie],ue[ie]=yt(m,ue[ie]);const oe=ue[0],Te=r.convert(m.format,m.colorSpace),Re=r.convert(m.type),Ne=A(m.internalFormat,Te,Re,m.normalized,m.colorSpace),q=m.isVideoTexture!==!0,le=te.__version===void 0||B===!0,j=G.dataReady;let ce=S(m,oe);qe(i.TEXTURE_CUBE_MAP,m);let ge;if(se){q&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Ne,oe.width,oe.height);for(let ie=0;ie<6;ie++){ge=ue[ie].mipmaps;for(let we=0;we<ge.length;we++){const be=ge[we];m.format!==zt?Te!==null?q?j&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we,0,0,be.width,be.height,Te,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we,Ne,be.width,be.height,0,be.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we,0,0,be.width,be.height,Te,Re,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we,Ne,be.width,be.height,0,Te,Re,be.data)}}}else{if(ge=m.mipmaps,q&&le){ge.length>0&&ce++;const ie=Je(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Ne,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ye){q?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ue[ie].width,ue[ie].height,Te,Re,ue[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ne,ue[ie].width,ue[ie].height,0,Te,Re,ue[ie].data);for(let we=0;we<ge.length;we++){const st=ge[we].image[ie].image;q?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we+1,0,0,st.width,st.height,Te,Re,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we+1,Ne,st.width,st.height,0,Te,Re,st.data)}}else{q?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Te,Re,ue[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ne,Te,Re,ue[ie]);for(let we=0;we<ge.length;we++){const be=ge[we];q?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we+1,0,0,Te,Re,be.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we+1,Ne,Te,Re,be.image[ie])}}}p(m)&&C(i.TEXTURE_CUBE_MAP),te.__version=G.version,m.onUpdate&&m.onUpdate(m)}E.__version=m.version}function he(E,m,U,B,G,te){const ae=r.convert(U.format,U.colorSpace),Z=r.convert(U.type),Q=A(U.internalFormat,ae,Z,U.normalized,U.colorSpace),se=n.get(m),ye=n.get(U);if(ye.__renderTarget=m,!se.__hasExternalTextures){const ue=Math.max(1,m.width>>te),oe=Math.max(1,m.height>>te);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?t.texImage3D(G,te,Q,ue,oe,m.depth,0,ae,Z,null):t.texImage2D(G,te,Q,ue,oe,0,ae,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ut(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,G,ye.__webglTexture,0,lt(m)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,G,ye.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(E,m,U){if(i.bindRenderbuffer(i.RENDERBUFFER,E),m.depthBuffer){const B=m.depthTexture,G=B&&B.isDepthTexture?B.type:null,te=y(m.stencilBuffer,G),ae=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(m),te,m.width,m.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(m),te,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,te,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,E)}else{const B=m.textures;for(let G=0;G<B.length;G++){const te=B[G],ae=r.convert(te.format,te.colorSpace),Z=r.convert(te.type),Q=A(te.internalFormat,ae,Z,te.normalized,te.colorSpace);ut(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(m),Q,m.width,m.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(m),Q,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,Q,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(E,m,U){const B=m.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const G=n.get(m.depthTexture);if(G.__renderTarget=m,(!G.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),B){if(G.__webglInit===void 0&&(G.__webglInit=!0,m.depthTexture.addEventListener("dispose",w)),G.__webglTexture===void 0){G.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),qe(i.TEXTURE_CUBE_MAP,m.depthTexture);const se=r.convert(m.depthTexture.format),ye=r.convert(m.depthTexture.type);let ue;m.depthTexture.format===zn?ue=i.DEPTH_COMPONENT24:m.depthTexture.format===mi&&(ue=i.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ue,m.width,m.height,0,se,ye,null)}}else J(m.depthTexture,0);const te=G.__webglTexture,ae=lt(m),Z=B?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,Q=m.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(m.depthTexture.format===zn)ut(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Z,te,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Q,Z,te,0);else if(m.depthTexture.format===mi)ut(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Z,te,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Q,Z,te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ue(E){const m=n.get(E),U=E.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==E.depthTexture){const B=E.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),B){const G=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,B.removeEventListener("dispose",G)};B.addEventListener("dispose",G),m.__depthDisposeCallback=G}m.__boundDepthTexture=B}if(E.depthTexture&&!m.__autoAllocateDepthBuffer)if(U)for(let B=0;B<6;B++)ft(m.__webglFramebuffer[B],E,B);else{const B=E.texture.mipmaps;B&&B.length>0?ft(m.__webglFramebuffer[0],E,0):ft(m.__webglFramebuffer,E,0)}else if(U){m.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[B]),m.__webglDepthbuffer[B]===void 0)m.__webglDepthbuffer[B]=i.createRenderbuffer(),Ie(m.__webglDepthbuffer[B],E,!1);else{const G=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=m.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,te)}}else{const B=E.texture.mipmaps;if(B&&B.length>0?t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),Ie(m.__webglDepthbuffer,E,!1);else{const G=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(E,m,U){const B=n.get(E);m!==void 0&&he(B.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Ue(E)}function Qe(E){const m=E.texture,U=n.get(E),B=n.get(m);E.addEventListener("dispose",v);const G=E.textures,te=E.isWebGLCubeRenderTarget===!0,ae=G.length>1;if(ae||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=m.version,s.memory.textures++),te){U.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(m.mipmaps&&m.mipmaps.length>0){U.__webglFramebuffer[Z]=[];for(let Q=0;Q<m.mipmaps.length;Q++)U.__webglFramebuffer[Z][Q]=i.createFramebuffer()}else U.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){U.__webglFramebuffer=[];for(let Z=0;Z<m.mipmaps.length;Z++)U.__webglFramebuffer[Z]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ae)for(let Z=0,Q=G.length;Z<Q;Z++){const se=n.get(G[Z]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),s.memory.textures++)}if(E.samples>0&&ut(E)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Z=0;Z<G.length;Z++){const Q=G[Z];U.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[Z]);const se=r.convert(Q.format,Q.colorSpace),ye=r.convert(Q.type),ue=A(Q.internalFormat,se,ye,Q.normalized,Q.colorSpace,E.isXRRenderTarget===!0),oe=lt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,ue,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,U.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(U.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),qe(i.TEXTURE_CUBE_MAP,m);for(let Z=0;Z<6;Z++)if(m.mipmaps&&m.mipmaps.length>0)for(let Q=0;Q<m.mipmaps.length;Q++)he(U.__webglFramebuffer[Z][Q],E,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else he(U.__webglFramebuffer[Z],E,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);p(m)&&C(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){for(let Z=0,Q=G.length;Z<Q;Z++){const se=G[Z],ye=n.get(se);let ue=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ye.__webglTexture),qe(ue,se),he(U.__webglFramebuffer,E,se,i.COLOR_ATTACHMENT0+Z,ue,0),p(se)&&C(ue)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,B.__webglTexture),qe(Z,m),m.mipmaps&&m.mipmaps.length>0)for(let Q=0;Q<m.mipmaps.length;Q++)he(U.__webglFramebuffer[Q],E,m,i.COLOR_ATTACHMENT0,Z,Q);else he(U.__webglFramebuffer,E,m,i.COLOR_ATTACHMENT0,Z,0);p(m)&&C(Z),t.unbindTexture()}E.depthBuffer&&Ue(E)}function Be(E){const m=E.textures;for(let U=0,B=m.length;U<B;U++){const G=m[U];if(p(G)){const te=M(E),ae=n.get(G).__webglTexture;t.bindTexture(te,ae),C(te),t.unbindTexture()}}}const Ke=[],xt=[];function Ct(E){if(E.samples>0){if(ut(E)===!1){const m=E.textures,U=E.width,B=E.height;let G=i.COLOR_BUFFER_BIT;const te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(E),Z=m.length>1;if(Z)for(let se=0;se<m.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer);const Q=E.texture.mipmaps;Q&&Q.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let se=0;se<m.length;se++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);const ye=n.get(m[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,U,B,0,0,U,B,G,i.NEAREST),c===!0&&(Ke.length=0,xt.length=0,Ke.push(i.COLOR_ATTACHMENT0+se),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&(Ke.push(te),xt.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,xt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let se=0;se<m.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);const ye=n.get(m[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){const m=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function lt(E){return Math.min(a.maxSamples,E.samples)}function ut(E){const m=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function k(E){const m=s.render.frame;u.get(E)!==m&&(u.set(E,m),E.update())}function yt(E,m){const U=E.colorSpace,B=E.format,G=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||U!==yr&&U!==ni&&(He.getTransfer(U)===et?(B!==zt||G!==Yt)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",U)),m}function Je(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=N,this.getTextureUnits=L,this.setTextureUnits=F,this.setTexture2D=J,this.setTexture2DArray=W,this.setTexture3D=$,this.setTextureCube=ne,this.rebindTextures=Ve,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ut,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function _0(i,e){function t(n,a=ni){let r;const s=He.getTransfer(a);if(n===Yt)return i.UNSIGNED_BYTE;if(n===Ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_o)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return i.BYTE;if(n===Nc)return i.SHORT;if(n===Ra)return i.UNSIGNED_SHORT;if(n===xo)return i.INT;if(n===wn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===kc)return i.ALPHA;if(n===qc)return i.RGB;if(n===zt)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===Mo)return i.RED;if(n===So)return i.RED_INTEGER;if(n===_i)return i.RG;if(n===yo)return i.RG_INTEGER;if(n===bo)return i.RGBA_INTEGER;if(n===hr||n===fr||n===pr||n===mr)if(s===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rs||n===Ps||n===Ls||n===Ds)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rs)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ps)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ls)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ds)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Is||n===Us||n===Ns||n===Vs||n===Fs||n===_r||n===ks)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Is||n===Us)return s===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ns)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vs)return r.COMPRESSED_R11_EAC;if(n===Fs)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_r)return r.COMPRESSED_RG11_EAC;if(n===ks)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qs||n===Bs||n===Os||n===zs||n===Gs||n===Ws||n===Hs||n===Xs||n===Ks||n===Ys||n===Zs||n===Js||n===Qs||n===js)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qs)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bs)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Os)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zs)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gs)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ws)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hs)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xs)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ks)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ys)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zs)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Js)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qs)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===js)return s===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$s||n===eo||n===to)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$s)return s===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===no||n===io||n===Mr||n===ao)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===no)return r.COMPRESSED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const M0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S0=`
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

}`;class y0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Kc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new $t({vertexShader:M0,fragmentShader:S0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new na(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class b0 extends Mi{constructor(e,t){super();const n=this;let a=null,r=1,s=null,o="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,x=null;const _=typeof XRWebGLBinding<"u",g=new y0,p={},C=t.getContextAttributes();let M=null,A=null;const y=[],S=[],w=new Ce;let v=null,b=null;const R=new Pt;R.viewport=new dt;const D=new Pt;D.viewport=new dt;const P=[R,D],N=new Lh;let L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=y[Y];return ee===void 0&&(ee=new Hr,y[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=y[Y];return ee===void 0&&(ee=new Hr,y[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=y[Y];return ee===void 0&&(ee=new Hr,y[Y]=ee),ee.getHandSpace()};function X(Y){const ee=S.indexOf(Y.inputSource);if(ee===-1)return;const ve=y[ee];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,l||s),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function K(){a.removeEventListener("select",X),a.removeEventListener("selectstart",X),a.removeEventListener("selectend",X),a.removeEventListener("squeeze",X),a.removeEventListener("squeezestart",X),a.removeEventListener("squeezeend",X),a.removeEventListener("end",K),a.removeEventListener("inputsourceschange",J);for(let Y=0;Y<y.length;Y++){const ee=S[Y];ee!==null&&(S[Y]=null,y[Y].disconnect(ee))}L=null,F=null,g.reset();for(const Y in p)delete p[Y];if(e.setRenderTarget(M),h=null,d=null,f=null,a=null,A=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(w.width,w.height,!1),b!==null){const Y=b.camera;Y.fov=b.fov,Y.zoom=b.zoom,Y.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(a,t)),f},this.getFrame=function(){return x},this.getSession=function(){return a},this.setSession=async function(Y){if(a=Y,a!==null){if(M=e.getRenderTarget(),a.addEventListener("select",X),a.addEventListener("selectstart",X),a.addEventListener("selectend",X),a.addEventListener("squeeze",X),a.addEventListener("squeezestart",X),a.addEventListener("squeezeend",X),a.addEventListener("end",K),a.addEventListener("inputsourceschange",J),C.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Pe=null,he=null;C.depth&&(he=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=C.stencil?mi:zn,Pe=C.stencil?Pa:wn);const Ie={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ie),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new vn(d.textureWidth,d.textureHeight,{format:zt,type:Yt,depthTexture:new Ua(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ve={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(a,t,ve),a.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),A=new vn(h.framebufferWidth,h.framebufferHeight,{format:zt,type:Yt,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await a.requestReferenceSpace(o),Xe.setContext(a),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(Y){for(let ee=0;ee<Y.removed.length;ee++){const ve=Y.removed[ee],Pe=S.indexOf(ve);Pe>=0&&(S[Pe]=null,y[Pe].disconnect(ve))}for(let ee=0;ee<Y.added.length;ee++){const ve=Y.added[ee];let Pe=S.indexOf(ve);if(Pe===-1){for(let Ie=0;Ie<y.length;Ie++)if(Ie>=S.length){S.push(ve),Pe=Ie;break}else if(S[Ie]===null){S[Ie]=ve,Pe=Ie;break}if(Pe===-1)break}const he=y[Pe];he&&he.connect(ve)}}const W=new I,$=new I;function ne(Y,ee,ve){W.setFromMatrixPosition(ee.matrixWorld),$.setFromMatrixPosition(ve.matrixWorld);const Pe=W.distanceTo($),he=ee.projectionMatrix.elements,Ie=ve.projectionMatrix.elements,ft=he[14]/(he[10]-1),Ue=he[14]/(he[10]+1),Ve=(he[9]+1)/he[5],Qe=(he[9]-1)/he[5],Be=(he[8]-1)/he[0],Ke=(Ie[8]+1)/Ie[0],xt=ft*Be,Ct=ft*Ke,lt=Pe/(-Be+Ke),ut=lt*-Be;if(ee.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ut),Y.translateZ(lt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),he[10]===-1)Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const k=ft+lt,yt=Ue+lt,Je=xt-ut,E=Ct+(Pe-ut),m=Ve*Ue/yt*k,U=Qe*Ue/yt*k;Y.projectionMatrix.makePerspective(Je,E,m,U,k,yt),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function me(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(a===null)return;let ee=Y.near,ve=Y.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),N.near=D.near=R.near=ee,N.far=D.far=R.far=ve,(L!==N.near||F!==N.far)&&(a.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,F=N.far),N.layers.mask=Y.layers.mask|6,R.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;const Pe=Y.parent,he=N.cameras;me(N,Pe);for(let Ie=0;Ie<he.length;Ie++)me(he[Ie],Pe);he.length===2?ne(N,R,D):N.projectionMatrix.copy(R.projectionMatrix),b===null&&Y.isPerspectiveCamera&&(b={camera:Y,fov:Y.fov,zoom:Y.zoom}),Ae(Y,N,Pe)};function Ae(Y,ee,ve){ve===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ia*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Y){return p[Y]};let We=null;function qe(Y,ee){if(u=ee.getViewerPose(l||s),x=ee,u!==null){const ve=u.views;h!==null&&(e.setRenderTargetFramebuffer(A,h.framebuffer),e.setRenderTarget(A));let Pe=!1;ve.length!==N.cameras.length&&(N.cameras.length=0,Pe=!0);for(let Ue=0;Ue<ve.length;Ue++){const Ve=ve[Ue];let Qe=null;if(h!==null)Qe=h.getViewport(Ve);else{const Ke=f.getViewSubImage(d,Ve);Qe=Ke.viewport,Ue===0&&(e.setRenderTargetTextures(A,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(A))}let Be=P[Ue];Be===void 0&&(Be=new Pt,Be.layers.enable(Ue),Be.viewport=new dt,P[Ue]=Be),Be.matrix.fromArray(Ve.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ve.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Ue===0&&(N.matrix.copy(Be.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Pe===!0&&N.cameras.push(Be)}const he=a.enabledFeatures;if(he&&he.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const Ue=f.getDepthInformation(ve[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(Ue,a.renderState)}if(he&&he.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Ue=0;Ue<ve.length;Ue++){const Ve=ve[Ue].camera;if(Ve){let Qe=p[Ve];Qe||(Qe=new Kc,p[Ve]=Qe);const Be=f.getCameraImage(Ve);Qe.sourceTexture=Be}}}}for(let ve=0;ve<y.length;ve++){const Pe=S[ve],he=y[ve];Pe!==null&&he!==void 0&&he.update(Pe,ee,l||s)}We&&We(Y,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),x=null}const Xe=new nu;Xe.setAnimationLoop(qe),this.setAnimationLoop=function(Y){We=Y},this.dispose=function(){}}}const E0=new tt,cu=new De;cu.set(-1,0,0,0,1,0,0,0,1);function T0(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,jc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function a(g,p,C,M,A){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&h(g,p,A)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(s(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,C,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Gt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Gt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const C=e.get(p),M=C.envMap,A=C.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(E0.makeRotationFromEuler(A)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(cu),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function s(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,C,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*C,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,C){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const C=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function w0(i,e,t,n){let a={},r={},s=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,y){const S=y.program;n.uniformBlockBinding(A,S)}function l(A,y){let S=a[A.id];S===void 0&&(g(A),S=u(A),a[A.id]=S,A.addEventListener("dispose",C));const w=y.program;n.updateUBOMapping(A,w);const v=e.render.frame;r[A.id]!==v&&(d(A),r[A.id]=v)}function u(A){const y=f();A.__bindingPointIndex=y;const S=i.createBuffer(),w=A.__size,v=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,S),S}function f(){for(let A=0;A<o;A++)if(s.indexOf(A)===-1)return s.push(A),A;return Ze("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){const y=a[A.id],S=A.uniforms,w=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let v=0,b=S.length;v<b;v++){const R=S[v];if(Array.isArray(R))for(let D=0,P=R.length;D<P;D++)h(R[D],v,D,w);else h(R,v,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(A,y,S,w){if(_(A,y,S,w)===!0){const v=A.__offset,b=A.value;if(Array.isArray(b)){let R=0;for(let D=0;D<b.length;D++){const P=b[D],N=p(P);x(P,A.__data,R),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(R+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(b,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,A.__data)}}function x(A,y,S){typeof A=="number"||typeof A=="boolean"?y[0]=A:A.isMatrix3?(y[0]=A.elements[0],y[1]=A.elements[1],y[2]=A.elements[2],y[3]=0,y[4]=A.elements[3],y[5]=A.elements[4],y[6]=A.elements[5],y[7]=0,y[8]=A.elements[6],y[9]=A.elements[7],y[10]=A.elements[8],y[11]=0):ArrayBuffer.isView(A)?y.set(new A.constructor(A.buffer,A.byteOffset,y.length)):A.toArray(y,S)}function _(A,y,S,w){const v=A.value,b=y+"_"+S;if(w[b]===void 0)return typeof v=="number"||typeof v=="boolean"?w[b]=v:ArrayBuffer.isView(v)?w[b]=v.slice():w[b]=v.clone(),!0;{const R=w[b];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return w[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(A){const y=A.uniforms;let S=0;const w=16;for(let b=0,R=y.length;b<R;b++){const D=Array.isArray(y[b])?y[b]:[y[b]];for(let P=0,N=D.length;P<N;P++){const L=D[P],F=Array.isArray(L.value)?L.value:[L.value];for(let X=0,K=F.length;X<K;X++){const J=F[X],W=p(J),$=S%w,ne=$%W.boundary,me=$+ne;S+=ne,me!==0&&w-me<W.storage&&(S+=w-me),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=W.storage}}}const v=S%w;return v>0&&(S+=w-v),A.__size=S,A.__cache={},this}function p(A){const y={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(y.boundary=4,y.storage=4):A.isVector2?(y.boundary=8,y.storage=8):A.isVector3||A.isColor?(y.boundary=16,y.storage=12):A.isVector4?(y.boundary=16,y.storage=16):A.isMatrix3?(y.boundary=48,y.storage=48):A.isMatrix4?(y.boundary=64,y.storage=64):A.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(y.boundary=16,y.storage=A.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",A),y}function C(A){const y=A.target;y.removeEventListener("dispose",C);const S=s.indexOf(y.__bindingPointIndex);s.splice(S,1),i.deleteBuffer(a[y.id]),delete a[y.id],delete r[y.id]}function M(){for(const A in a)i.deleteBuffer(a[A]);s=[],a={},r={}}return{bind:c,update:l,dispose:M}}const C0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mn=null;function R0(){return Mn===null&&(Mn=new Hi(C0,16,16,_i,Cn),Mn.name="DFG_LUT",Mn.minFilter=St,Mn.magFilter=St,Mn.wrapS=kn,Mn.wrapT=kn,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}class P0{constructor(e={}){const{canvas:t=fd(),context:n=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Yt}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=s;const _=h,g=new Set([bo,yo,So]),p=new Set([Yt,wn,Ra,Pa,Ao,_o]),C=new Uint32Array(4),M=new Int32Array(4),A=new I;let y=null,S=null;const w=[],v=[];let b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,P=null,N=null,L=null,F=null;this._outputColorSpace=Kt;let X=0,K=0,J=null,W=-1,$=null;const ne=new dt,me=new dt;let Ae=null;const We=new ze(0);let qe=0,Xe=t.width,Y=t.height,ee=1,ve=null,Pe=null;const he=new dt(0,0,Xe,Y),Ie=new dt(0,0,Xe,Y);let ft=!1;const Ue=new Lo;let Ve=!1,Qe=!1;const Be=new tt,Ke=new I,xt=new dt,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function ut(){return J===null?ee:1}let k=n;function yt(T,V){return t.getContext(T,V)}let Je,E,m,U,B,G,te,ae,Z,Q,se,ye,ue,oe,Te,Re,Ne,q,le,j,ce,ge,ie;try{const T={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mo}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",en,!1),k===null){const V="webgl2";if(k=yt(V,T),k===null)throw yt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(T){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",en,!1),Ze("WebGLRenderer: "+T.message),T}function we(){Je=new Rm(k),Je.init(),ce=new _0(k,Je),E=new Am(k,Je,e,ce),m=new x0(k,Je),E.reversedDepthBuffer&&d&&m.buffers.depth.setReversed(!0),N=k.createFramebuffer(),L=k.createFramebuffer(),F=k.createFramebuffer(),U=new Dm(k),B=new a0,G=new A0(k,Je,m,B,E,ce,U),te=new Cm(R),ae=new Ih(k),ge=new vm(k,ae),Z=new Pm(k,ae,U,ge),Q=new Um(k,Z,ae,ge,U),q=new Im(k,E,G),Te=new _m(B),se=new i0(R,te,Je,E,ge,Te),ye=new T0(R,B),ue=new s0,oe=new h0(Je),Ne=new gm(R,te,m,Q,x,c),Re=new v0(R,Q,E),ie=new w0(k,U,E,m),le=new xm(k,Je,U),j=new Lm(k,Je,U),U.programs=se.programs,R.capabilities=E,R.extensions=Je,R.properties=B,R.renderLists=ue,R.shadowMap=Re,R.state=m,R.info=U}_!==Yt&&(b=new Vm(_,t.width,t.height,o,a,r));const be=new b0(R,k);this.xr=be,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const T=Je.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Je.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(T){T!==void 0&&(ee=T,this.setSize(Xe,Y,!1))},this.getSize=function(T){return T.set(Xe,Y)},this.setSize=function(T,V,H=!0){if(be.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}Xe=T,Y=V,t.width=Math.floor(T*ee),t.height=Math.floor(V*ee),H===!0&&(t.style.width=T+"px",t.style.height=V+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(Xe*ee,Y*ee).floor()},this.setDrawingBufferSize=function(T,V,H){Xe=T,Y=V,ee=H,t.width=Math.floor(T*H),t.height=Math.floor(V*H),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(_===Yt){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ne)},this.getViewport=function(T){return T.copy(he)},this.setViewport=function(T,V,H,O){T.isVector4?he.set(T.x,T.y,T.z,T.w):he.set(T,V,H,O),m.viewport(ne.copy(he).multiplyScalar(ee).round())},this.getScissor=function(T){return T.copy(Ie)},this.setScissor=function(T,V,H,O){T.isVector4?Ie.set(T.x,T.y,T.z,T.w):Ie.set(T,V,H,O),m.scissor(me.copy(Ie).multiplyScalar(ee).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(T){m.setScissorTest(ft=T)},this.setOpaqueSort=function(T){ve=T},this.setTransparentSort=function(T){Pe=T},this.getClearColor=function(T){return T.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,H=!0){let O=0;if(T){let z=!1;if(J!==null){const pe=J.texture.format;z=g.has(pe)}if(z){const pe=J.texture.type,_e=p.has(pe),fe=Ne.getClearColor(),Me=Ne.getClearAlpha(),Ee=fe.r,Fe=fe.g,Ge=fe.b;_e?(C[0]=Ee,C[1]=Fe,C[2]=Ge,C[3]=Me,k.clearBufferuiv(k.COLOR,0,C)):(M[0]=Ee,M[1]=Fe,M[2]=Ge,M[3]=Me,k.clearBufferiv(k.COLOR,0,M))}else O|=k.COLOR_BUFFER_BIT}V&&(O|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(O|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&k.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",en,!1),Ne.dispose(),ue.dispose(),oe.dispose(),B.dispose(),te.dispose(),Q.dispose(),ge.dispose(),ie.dispose(),se.dispose(),be.dispose(),be.removeEventListener("sessionstart",Ko),be.removeEventListener("sessionend",Yo),ri.stop()};function st(T){T.preventDefault(),ul("WebGLRenderer: Context Lost."),D=!0}function je(){ul("WebGLRenderer: Context Restored."),D=!1;const T=U.autoReset,V=Re.enabled,H=Re.autoUpdate,O=Re.needsUpdate,z=Re.type;we(),U.autoReset=T,Re.enabled=V,Re.autoUpdate=H,Re.needsUpdate=O,Re.type=z}function en(T){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function xn(T){const V=T.target;V.removeEventListener("dispose",xn),Su(V)}function Su(T){yu(T),B.remove(T)}function yu(T){const V=B.get(T).programs;V!==void 0&&(V.forEach(function(H){se.releaseProgram(H)}),T.isShaderMaterial&&se.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,H,O,z,pe){V===null&&(V=Ct);const _e=z.isMesh&&z.matrixWorld.determinantAffine()<0,fe=Tu(T,V,H,O,z);m.setMaterial(O,_e);let Me=H.index,Ee=1;if(O.wireframe===!0){if(Me=Z.getWireframeAttribute(H),Me===void 0)return;Ee=2}const Fe=H.drawRange,Ge=H.attributes.position;let Se=Fe.start*Ee,$e=(Fe.start+Fe.count)*Ee;pe!==null&&(Se=Math.max(Se,pe.start*Ee),$e=Math.min($e,(pe.start+pe.count)*Ee)),Me!==null?(Se=Math.max(Se,0),$e=Math.min($e,Me.count)):Ge!=null&&(Se=Math.max(Se,0),$e=Math.min($e,Ge.count));const At=$e-Se;if(At<0||At===1/0)return;ge.setup(z,O,fe,H,Me);let ct,at=le;if(Me!==null&&(ct=ae.get(Me),at=j,at.setIndex(ct)),z.isMesh)O.wireframe===!0?(m.setLineWidth(O.wireframeLinewidth*ut()),at.setMode(k.LINES)):at.setMode(k.TRIANGLES);else if(z.isLine){let It=O.linewidth;It===void 0&&(It=1),m.setLineWidth(It*ut()),z.isLineSegments?at.setMode(k.LINES):z.isLineLoop?at.setMode(k.LINE_LOOP):at.setMode(k.LINE_STRIP)}else z.isPoints?at.setMode(k.POINTS):z.isSprite&&at.setMode(k.TRIANGLES);if(z.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))at.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const It=z._multiDrawStarts,xe=z._multiDrawCounts,kt=z._multiDrawCount,Ye=Me?ae.get(Me).bytesPerElement:1,Zt=B.get(O).currentProgram.getUniforms();for(let An=0;An<kt;An++)Zt.setValue(k,"_gl_DrawID",An),at.render(It[An]/Ye,xe[An])}else if(z.isInstancedMesh)at.renderInstances(Se,At,z.count);else if(H.isInstancedBufferGeometry){const It=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,xe=Math.min(H.instanceCount,It);at.renderInstances(Se,At,xe)}else at.render(Se,At)};function Xo(T,V,H,O){P!==null&&T.isNodeMaterial&&P.setObject(O,T),Ve===!0&&Te.setState(T,H,!1),T.transparent===!0&&T.side===pn&&T.forceSinglePass===!1?(T.side=Gt,T.needsUpdate=!0,ka(T,V,O),T.side=xi,T.needsUpdate=!0,ka(T,V,O),T.side=pn):ka(T,V,O)}this.compile=function(T,V,H=null){H===null&&(H=T),P!==null&&P.renderStart(T,V,H),S=oe.get(H),S.init(V),v.push(S),H.traverseVisible(function(z){z.isLight&&z.layers.test(V.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),T!==H&&T.traverseVisible(function(z){z.isLight&&z.layers.test(V.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),Qe=this.localClippingEnabled,Ve=Te.init(this.clippingPlanes,Qe),Ve===!0&&Te.setGlobalState(this.clippingPlanes,V),P!==null&&Re.render(S.state.shadowsArray,H,V);const O=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const pe=z.material;if(pe)if(Array.isArray(pe))for(let _e=0;_e<pe.length;_e++){const fe=pe[_e];Xo(fe,H,V,z),O.add(fe)}else Xo(pe,H,V,z),O.add(pe)}),S=v.pop(),P!==null&&P.renderEnd(),O},this.compileAsync=function(T,V,H=null){const O=this.compile(T,V,H);return new Promise(z=>{function pe(){if(O.forEach(function(_e){const Me=B.get(_e).currentProgram;(Me===void 0||Me.isReady())&&O.delete(_e)}),O.size===0){z(T);return}setTimeout(pe,10)}Je.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Nr=null;function bu(T){Nr&&Nr(T)}function Ko(){ri.stop()}function Yo(){ri.start()}const ri=new nu;ri.setAnimationLoop(bu),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(T){Nr=T,be.setAnimationLoop(T),T===null?ri.stop():ri.start()},be.addEventListener("sessionstart",Ko),be.addEventListener("sessionend",Yo),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;P!==null&&P.renderStart(T,V);const H=be.enabled===!0&&be.isPresenting===!0,O=b!==null&&(J===null||H)&&b.begin(R,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(V),V=be.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,V,J),S=oe.get(T,v.length),S.init(V),S.state.textureUnits=G.getTextureUnits(),v.push(S),Be.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Ue.setFromProjectionMatrix(Be,En,V.reversedDepth),Qe=this.localClippingEnabled,Ve=Te.init(this.clippingPlanes,Qe),y=ue.get(T,w.length),y.init(),w.push(y),be.enabled===!0&&be.isPresenting===!0){const _e=R.xr.getDepthSensingMesh();_e!==null&&Vr(_e,V,-1/0,R.sortObjects)}Vr(T,V,0,R.sortObjects),y.finish(),P!==null&&P.updateLights(S.state.lightsArray),R.sortObjects===!0&&y.sort(ve,Pe),lt=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,lt&&Ne.addToRenderList(y,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ve===!0&&Te.beginShadows();const z=S.state.shadowsArray;if(Re.render(z,T,V),Ve===!0&&Te.endShadows(),(O&&b.hasRenderPass())===!1){const _e=y.opaque,fe=y.transmissive;if(S.setupLights(),V.isArrayCamera){const Me=V.cameras;if(fe.length>0)for(let Ee=0,Fe=Me.length;Ee<Fe;Ee++){const Ge=Me[Ee];Jo(_e,fe,T,Ge)}lt&&Ne.render(T);for(let Ee=0,Fe=Me.length;Ee<Fe;Ee++){const Ge=Me[Ee];Zo(y,T,Ge,Ge.viewport)}}else fe.length>0&&Jo(_e,fe,T,V),lt&&Ne.render(T),Zo(y,T,V)}J!==null&&K===0&&(G.updateMultisampleRenderTarget(J),G.updateRenderTargetMipmap(J)),O&&b.end(R),T.isScene===!0&&T.onAfterRender(R,T,V),ge.resetDefaultState(),W=-1,$=null,v.pop(),v.length>0?(S=v[v.length-1],G.setTextureUnits(S.state.textureUnits),Ve===!0&&Te.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?y=w[w.length-1]:y=null,P!==null&&P.renderEnd()};function Vr(T,V,H,O){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLightProbeGrid)S.pushLightProbeGrid(T);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(Ue)){O&&xt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Be);const _e=Q.update(T),fe=T.material;fe.visible&&y.push(T,_e,fe,H,xt.z,null,V)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(Ue))){const _e=Q.update(T),fe=T.material;if(O&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),xt.copy(T.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),xt.copy(_e.boundingSphere.center)),xt.applyMatrix4(T.matrixWorld).applyMatrix4(Be)),Array.isArray(fe)){const Me=_e.groups;for(let Ee=0,Fe=Me.length;Ee<Fe;Ee++){const Ge=Me[Ee],Se=fe[Ge.materialIndex];Se&&Se.visible&&y.push(T,_e,Se,H,xt.z,Ge,V)}}else fe.visible&&y.push(T,_e,fe,H,xt.z,null,V)}}const pe=T.children;for(let _e=0,fe=pe.length;_e<fe;_e++)Vr(pe[_e],V,H,O)}function Zo(T,V,H,O){const{opaque:z,transmissive:pe,transparent:_e}=T;S.setupLightsView(H),Ve===!0&&Te.setGlobalState(R.clippingPlanes,H),O&&m.viewport(ne.copy(O)),z.length>0&&Fa(z,V,H),pe.length>0&&Fa(pe,V,H),_e.length>0&&Fa(_e,V,H),m.buffers.depth.setTest(!0),m.buffers.depth.setMask(!0),m.buffers.color.setMask(!0),m.setPolygonOffset(!1)}function Jo(T,V,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[O.id]===void 0){const Se=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[O.id]=new vn(1,1,{generateMipmaps:!0,type:Se?Cn:Yt,minFilter:pi,samples:Math.max(4,E.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}const pe=S.state.transmissionRenderTarget[O.id],_e=O.viewport||ne;pe.setSize(_e.z*R.transmissionResolutionScale,_e.w*R.transmissionResolutionScale);const fe=R.getRenderTarget(),Me=R.getActiveCubeFace(),Ee=R.getActiveMipmapLevel();R.setRenderTarget(pe),R.getClearColor(We),qe=R.getClearAlpha(),qe<1&&R.setClearColor(16777215,.5),R.clear(),lt&&Ne.render(H);const Fe=R.toneMapping;R.toneMapping=Tn;const Ge=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),S.setupLightsView(O),Ve===!0&&Te.setGlobalState(R.clippingPlanes,O),Fa(T,H,O),G.updateMultisampleRenderTarget(pe),G.updateRenderTargetMipmap(pe),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let $e=0,At=V.length;$e<At;$e++){const ct=V[$e],{object:at,geometry:It,material:xe,group:kt}=ct;if(xe.side===pn&&at.layers.test(O.layers)){const Ye=xe.side;xe.side=Gt,xe.needsUpdate=!0,Qo(at,H,O,It,xe,kt),xe.side=Ye,xe.needsUpdate=!0,Se=!0}}Se===!0&&(G.updateMultisampleRenderTarget(pe),G.updateRenderTargetMipmap(pe))}R.setRenderTarget(fe,Me,Ee),R.setClearColor(We,qe),Ge!==void 0&&(O.viewport=Ge),R.toneMapping=Fe}function Fa(T,V,H){const O=V.isScene===!0?V.overrideMaterial:null;for(let z=0,pe=T.length;z<pe;z++){const _e=T[z],{object:fe,geometry:Me,group:Ee}=_e;let Fe=_e.material;Fe.allowOverride===!0&&O!==null&&(Fe=O),fe.layers.test(H.layers)&&Qo(fe,V,H,Me,Fe,Ee)}}function Qo(T,V,H,O,z,pe){P!==null&&z.isNodeMaterial&&P.setObject(T,z),T.onBeforeRender(R,V,H,O,z,pe),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(R,V,H,O,T,pe),z.transparent===!0&&z.side===pn&&z.forceSinglePass===!1?(z.side=Gt,z.needsUpdate=!0,R.renderBufferDirect(H,V,O,z,T,pe),z.side=xi,z.needsUpdate=!0,R.renderBufferDirect(H,V,O,z,T,pe),z.side=pn):R.renderBufferDirect(H,V,O,z,T,pe),T.onAfterRender(R,V,H,O,z,pe)}function ka(T,V,H){V.isScene!==!0&&(V=Ct);const O=B.get(T),z=S.state.lights,pe=S.state.shadowsArray,_e=z.state.version,fe=se.getParameters(T,z.state,pe,V,H,S.state.lightProbeGridArray),Me=se.getProgramCacheKey(fe);let Ee=O.programs;O.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,O.fog=V.fog;const Fe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;O.envMap=te.get(T.envMap||O.environment,Fe),O.envMapRotation=O.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Ee===void 0&&(T.addEventListener("dispose",xn),Ee=new Map,O.programs=Ee);let Ge=Ee.get(Me);if(Ge!==void 0){if(O.currentProgram===Ge&&O.lightsStateVersion===_e)return $o(T,fe),Ge}else fe.uniforms=se.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,H,fe),T.onBeforeCompile(fe,R),Ge=se.acquireProgram(fe,Me),Ee.set(Me,Ge),O.uniforms=fe.uniforms;const Se=O.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Se.clippingPlanes=Te.uniform),$o(T,fe),O.needsLights=Cu(T),O.lightsStateVersion=_e,O.needsLights&&(Se.ambientLightColor.value=z.state.ambient,Se.lightProbe.value=z.state.probe,Se.sunLights.value=z.state.sun,Se.sunLightShadows.value=z.state.sunShadow,Se.directionalLights.value=z.state.directional,Se.directionalLightShadows.value=z.state.directionalShadow,Se.spotLights.value=z.state.spot,Se.spotLightShadows.value=z.state.spotShadow,Se.rectAreaLights.value=z.state.rectArea,Se.ltc_1.value=z.state.rectAreaLTC1,Se.ltc_2.value=z.state.rectAreaLTC2,Se.pointLights.value=z.state.point,Se.pointLightShadows.value=z.state.pointShadow,Se.hemisphereLights.value=z.state.hemi,Se.sunShadowMatrix.value=z.state.sunShadowMatrix,Se.sunShadowCascade.value=z.state.sunShadowCascade,Se.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Se.spotLightMatrix.value=z.state.spotLightMatrix,Se.spotLightMap.value=z.state.spotLightMap,Se.pointShadowMatrix.value=z.state.pointShadowMatrix),O.lightProbeGrid=S.state.lightProbeGridArray.length>0,O.currentProgram=Ge,O.uniformsList=null,Ge}function jo(T){if(T.uniformsList===null){const V=T.currentProgram.getUniforms();T.uniformsList=gr.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function $o(T,V){const H=B.get(T);H.outputColorSpace=V.outputColorSpace,H.batching=V.batching,H.batchingColor=V.batchingColor,H.instancing=V.instancing,H.instancingColor=V.instancingColor,H.instancingMorph=V.instancingMorph,H.skinning=V.skinning,H.morphTargets=V.morphTargets,H.morphNormals=V.morphNormals,H.morphColors=V.morphColors,H.morphTargetsCount=V.morphTargetsCount,H.numClippingPlanes=V.numClippingPlanes,H.numIntersection=V.numClipIntersection,H.vertexAlphas=V.vertexAlphas,H.vertexTangents=V.vertexTangents,H.toneMapping=V.toneMapping}function Eu(T,V){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;A.setFromMatrixPosition(V.matrixWorld);for(let H=0,O=T.length;H<O;H++){const z=T[H];if(z.texture!==null&&z.boundingBox.containsPoint(A))return z}return null}function Tu(T,V,H,O,z){V.isScene!==!0&&(V=Ct),G.resetTextureUnits();const pe=V.fog,_e=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?V.environment:null,fe=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:He.workingColorSpace,Me=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ee=te.get(O.envMap||_e,Me),Fe=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ge=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Se=!!H.morphAttributes.position,$e=!!H.morphAttributes.normal,At=!!H.morphAttributes.color;let ct=Tn;O.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ct=R.toneMapping);const at=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,It=at!==void 0?at.length:0,xe=B.get(O),kt=S.state.lights;if(Ve===!0&&(Qe===!0||T!==$)){const ot=T===$&&O.id===W;Te.setState(O,T,ot)}let Ye=!1;O.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==kt.state.version||xe.outputColorSpace!==fe||z.isBatchedMesh&&xe.batching===!1||!z.isBatchedMesh&&xe.batching===!0||z.isBatchedMesh&&xe.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&xe.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&xe.instancing===!1||!z.isInstancedMesh&&xe.instancing===!0||z.isSkinnedMesh&&xe.skinning===!1||!z.isSkinnedMesh&&xe.skinning===!0||z.isInstancedMesh&&xe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&xe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&xe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&xe.instancingMorph===!1&&z.morphTexture!==null||xe.envMap!==Ee||O.fog===!0&&xe.fog!==pe||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==Te.numPlanes||xe.numIntersection!==Te.numIntersection)||xe.vertexAlphas!==Fe||xe.vertexTangents!==Ge||xe.morphTargets!==Se||xe.morphNormals!==$e||xe.morphColors!==At||xe.toneMapping!==ct||xe.morphTargetsCount!==It||!!xe.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Ye=!0):(Ye=!0,xe.__version=O.version);let Zt=xe.currentProgram;Ye===!0&&(Zt=ka(O,V,z),P&&O.isNodeMaterial&&P.onUpdateProgram(O,Zt,xe));let An=!1,Hn=!1,yi=!1;const nt=Zt.getUniforms(),gt=xe.uniforms;if(m.useProgram(Zt.program)&&(An=!0,Hn=!0,yi=!0),O.id!==W&&(W=O.id,Hn=!0),xe.needsLights){const ot=Eu(S.state.lightProbeGridArray,z);xe.lightProbeGrid!==ot&&(xe.lightProbeGrid=ot,Hn=!0)}if(An||$!==T){m.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),nt.setValue(k,"projectionMatrix",T.projectionMatrix),nt.setValue(k,"viewMatrix",T.matrixWorldInverse);const Kn=nt.map.cameraPosition;Kn!==void 0&&Kn.setValue(k,Ke.setFromMatrixPosition(T.matrixWorld)),E.logarithmicDepthBuffer&&nt.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&nt.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,Hn=!0,yi=!0)}if(xe.needsLights&&(kt.state.sunShadowMap.length>0&&nt.setValue(k,"sunShadowMap",kt.state.sunShadowMap,G),kt.state.directionalShadowMap.length>0&&nt.setValue(k,"directionalShadowMap",kt.state.directionalShadowMap,G),kt.state.spotShadowMap.length>0&&nt.setValue(k,"spotShadowMap",kt.state.spotShadowMap,G),kt.state.pointShadowMap.length>0&&nt.setValue(k,"pointShadowMap",kt.state.pointShadowMap,G)),z.isSkinnedMesh){nt.setOptional(k,z,"bindMatrix"),nt.setOptional(k,z,"bindMatrixInverse");const ot=z.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),nt.setValue(k,"boneTexture",ot.boneTexture,G))}z.isBatchedMesh&&(nt.setOptional(k,z,"batchingTexture"),nt.setValue(k,"batchingTexture",z._matricesTexture,G),nt.setOptional(k,z,"batchingIdTexture"),nt.setValue(k,"batchingIdTexture",z._indirectTexture,G),nt.setOptional(k,z,"batchingColorTexture"),z._colorsTexture!==null&&nt.setValue(k,"batchingColorTexture",z._colorsTexture,G));const Xn=H.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&q.update(z,H,Zt),(Hn||xe.receiveShadow!==z.receiveShadow)&&(xe.receiveShadow=z.receiveShadow,nt.setValue(k,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&V.environment!==null&&(gt.envMapIntensity.value=V.environmentIntensity),gt.dfgLUT!==void 0&&(gt.dfgLUT.value=R0()),Hn){if(nt.setValue(k,"toneMappingExposure",R.toneMappingExposure),xe.needsLights&&wu(gt,yi),pe&&O.fog===!0&&ye.refreshFogUniforms(gt,pe),ye.refreshMaterialUniforms(gt,O,ee,Y,S.state.transmissionRenderTarget[T.id]),xe.needsLights&&xe.lightProbeGrid){const ot=xe.lightProbeGrid;gt.probesSH.value=ot.texture,gt.probesMin.value.copy(ot.boundingBox.min),gt.probesMax.value.copy(ot.boundingBox.max),gt.probesResolution.value.copy(ot.resolution)}gr.upload(k,jo(xe),gt,G)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(gr.upload(k,jo(xe),gt,G),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&nt.setValue(k,"center",z.center),nt.setValue(k,"modelViewMatrix",z.modelViewMatrix),nt.setValue(k,"normalMatrix",z.normalMatrix),nt.setValue(k,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){const ot=O.uniformsGroups;for(let Kn=0,bi=ot.length;Kn<bi;Kn++){const tl=ot[Kn];ie.update(tl,Zt),ie.bind(tl,Zt)}}return Zt}function wu(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Cu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,V,H){const O=B.get(T);O.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),B.get(T.texture).__webglTexture=V,B.get(T.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){const H=B.get(T);H.__webglFramebuffer=V,H.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,H=0){J=T,X=V,K=H;let O=null,z=!1,pe=!1;if(T){const fe=B.get(T);if(fe.__useDefaultFramebuffer!==void 0){m.bindFramebuffer(k.FRAMEBUFFER,fe.__webglFramebuffer),ne.copy(T.viewport),me.copy(T.scissor),Ae=T.scissorTest,m.viewport(ne),m.scissor(me),m.setScissorTest(Ae),W=-1;return}else if(fe.__webglFramebuffer===void 0)G.setupRenderTarget(T);else if(fe.__hasExternalTextures)G.rebindTextures(T,B.get(T.texture).__webglTexture,B.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Fe=T.depthTexture;if(fe.__boundDepthTexture!==Fe){if(Fe!==null&&B.has(Fe)&&(T.width!==Fe.image.width||T.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(T)}}const Me=T.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(pe=!0);const Ee=B.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ee[V])?O=Ee[V][H]:O=Ee[V],z=!0):T.samples>0&&G.useMultisampledRTT(T)===!1?O=B.get(T).__webglMultisampledFramebuffer:Array.isArray(Ee)?O=Ee[H]:O=Ee,ne.copy(T.viewport),me.copy(T.scissor),Ae=T.scissorTest}else ne.copy(he).multiplyScalar(ee).floor(),me.copy(Ie).multiplyScalar(ee).floor(),Ae=ft;if(H!==0&&(O=N),m.bindFramebuffer(k.FRAMEBUFFER,O)&&m.drawBuffers(T,O),m.viewport(ne),m.scissor(me),m.setScissorTest(Ae),z){const fe=B.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,fe.__webglTexture,H)}else if(pe){const fe=V;for(let Me=0;Me<T.textures.length;Me++){const Ee=B.get(T.textures[Me]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Me,Ee.__webglTexture,H,fe)}}else if(T!==null&&H!==0){const fe=B.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fe.__webglTexture,H)}W=-1};function el(T){const V=B.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=E.textureFormatReadable(T.format),V.__typeReadable=E.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,H,O,z,pe,_e,fe=0){if(!(T&&T.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=B.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me){m.bindFramebuffer(k.FRAMEBUFFER,Me);try{const Ee=T.textures[fe],Fe=Ee.format,Ge=Ee.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+fe);const Se=el(Ee);if(Se.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-O&&H>=0&&H<=T.height-z&&k.readPixels(V,H,O,z,ce.convert(Fe),ce.convert(Ge),pe)}finally{const Ee=J!==null?B.get(J).__webglFramebuffer:null;m.bindFramebuffer(k.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(T,V,H,O,z,pe,_e,fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=B.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me)if(V>=0&&V<=T.width-O&&H>=0&&H<=T.height-z){m.bindFramebuffer(k.FRAMEBUFFER,Me);const Ee=T.textures[fe],Fe=Ee.format,Ge=Ee.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+fe);const Se=el(Ee);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,$e),k.bufferData(k.PIXEL_PACK_BUFFER,pe.byteLength,k.STREAM_READ),k.readPixels(V,H,O,z,ce.convert(Fe),ce.convert(Ge),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const At=J!==null?B.get(J).__webglFramebuffer:null;m.bindFramebuffer(k.FRAMEBUFFER,At);const ct=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await pd(k,ct,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,$e),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,pe),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer($e),k.deleteSync(ct),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,H=0){const O=Math.pow(2,-H),z=Math.floor(T.image.width*O),pe=Math.floor(T.image.height*O),_e=V!==null?V.x:0,fe=V!==null?V.y:0;G.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,H,0,0,_e,fe,z,pe),m.unbindTexture()},this.copyTextureToTexture=function(T,V,H=null,O=null,z=0,pe=0){let _e,fe,Me,Ee,Fe,Ge,Se,$e,At;const ct=T.isCompressedTexture?T.mipmaps[pe]:T.image;if(H!==null)_e=H.max.x-H.min.x,fe=H.max.y-H.min.y,Me=H.isBox3?H.max.z-H.min.z:1,Ee=H.min.x,Fe=H.min.y,Ge=H.isBox3?H.min.z:0;else{const gt=Math.pow(2,-z);_e=Math.floor(ct.width*gt),fe=Math.floor(ct.height*gt),T.isDataArrayTexture?Me=ct.depth:T.isData3DTexture?Me=Math.floor(ct.depth*gt):Me=1,Ee=0,Fe=0,Ge=0}O!==null?(Se=O.x,$e=O.y,At=O.z):(Se=0,$e=0,At=0);const at=ce.convert(V.format),It=ce.convert(V.type);let xe;V.isData3DTexture?(G.setTexture3D(V,0),xe=k.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(G.setTexture2DArray(V,0),xe=k.TEXTURE_2D_ARRAY):(G.setTexture2D(V,0),xe=k.TEXTURE_2D),m.activeTexture(k.TEXTURE0),m.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),m.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),m.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);const kt=m.getParameter(k.UNPACK_ROW_LENGTH),Ye=m.getParameter(k.UNPACK_IMAGE_HEIGHT),Zt=m.getParameter(k.UNPACK_SKIP_PIXELS),An=m.getParameter(k.UNPACK_SKIP_ROWS),Hn=m.getParameter(k.UNPACK_SKIP_IMAGES);m.pixelStorei(k.UNPACK_ROW_LENGTH,ct.width),m.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ct.height),m.pixelStorei(k.UNPACK_SKIP_PIXELS,Ee),m.pixelStorei(k.UNPACK_SKIP_ROWS,Fe),m.pixelStorei(k.UNPACK_SKIP_IMAGES,Ge);const yi=T.isDataArrayTexture||T.isData3DTexture,nt=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){const gt=B.get(T),Xn=B.get(V),ot=B.get(gt.__renderTarget),Kn=B.get(Xn.__renderTarget);m.bindFramebuffer(k.READ_FRAMEBUFFER,ot.__webglFramebuffer),m.bindFramebuffer(k.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let bi=0;bi<Me;bi++)yi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,B.get(T).__webglTexture,z,Ge+bi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,B.get(V).__webglTexture,pe,At+bi)),k.blitFramebuffer(Ee,Fe,_e,fe,Se,$e,_e,fe,k.DEPTH_BUFFER_BIT,k.NEAREST);m.bindFramebuffer(k.READ_FRAMEBUFFER,null),m.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||B.has(T)){const gt=B.get(T),Xn=B.get(V);m.bindFramebuffer(k.READ_FRAMEBUFFER,L),m.bindFramebuffer(k.DRAW_FRAMEBUFFER,F);for(let ot=0;ot<Me;ot++)yi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,gt.__webglTexture,z,Ge+ot):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gt.__webglTexture,z),nt?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xn.__webglTexture,pe,At+ot):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Xn.__webglTexture,pe),z!==0?k.blitFramebuffer(Ee,Fe,_e,fe,Se,$e,_e,fe,k.COLOR_BUFFER_BIT,k.NEAREST):nt?k.copyTexSubImage3D(xe,pe,Se,$e,At+ot,Ee,Fe,_e,fe):k.copyTexSubImage2D(xe,pe,Se,$e,Ee,Fe,_e,fe);m.bindFramebuffer(k.READ_FRAMEBUFFER,null),m.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else nt?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(xe,pe,Se,$e,At,_e,fe,Me,at,It,ct.data):V.isCompressedArrayTexture?k.compressedTexSubImage3D(xe,pe,Se,$e,At,_e,fe,Me,at,ct.data):k.texSubImage3D(xe,pe,Se,$e,At,_e,fe,Me,at,It,ct):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,pe,Se,$e,_e,fe,at,It,ct.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,pe,Se,$e,ct.width,ct.height,at,ct.data):k.texSubImage2D(k.TEXTURE_2D,pe,Se,$e,_e,fe,at,It,ct);m.pixelStorei(k.UNPACK_ROW_LENGTH,kt),m.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ye),m.pixelStorei(k.UNPACK_SKIP_PIXELS,Zt),m.pixelStorei(k.UNPACK_SKIP_ROWS,An),m.pixelStorei(k.UNPACK_SKIP_IMAGES,Hn),pe===0&&V.generateMipmaps&&k.generateMipmap(xe),m.unbindTexture()},this.initRenderTarget=function(T){B.get(T).__webglFramebuffer===void 0&&G.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?G.setTextureCube(T,0):T.isData3DTexture?G.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?G.setTexture2DArray(T,0):G.setTexture2D(T,0),m.unbindTexture()},this.resetState=function(){X=0,K=0,J=null,m.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}}class L0 extends Gc{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new ai;e.deleteAttribute("uv");const t=new Vn({side:Gt}),n=new Vn,a=new Ch(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);const r=new ht(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const s=new ro(e,n,6),o=new Lt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),s.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),s.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),s.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),s.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),s.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),s.setMatrixAt(5,o.matrix),this.add(s);const c=new ht(e,Bi(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new ht(e,Bi(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const u=new ht(e,Bi(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const f=new ht(e,Bi(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const d=new ht(e,Bi(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const h=new ht(e,Bi(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Bi(i){return new _h({color:0,emissive:16777215,emissiveIntensity:i})}const Ur=["ja","en","fr","it","de","es","tr","zh-CN","ko","pt-BR","ru"],D0=["studio","finish","color","size","again","save","share","score","back","sound","music","saved","shareText","hint","result","resume","credits","choose","developing"],I0={ja:["手しごと研究室","できあがり","色","大きさ","もう一つ作る","写真を保存","Xで見せる","点","戻る","効果音","音楽","保存しました","「{game}」で作りました。{title} / {score}点","触って作ろう","あなたの作品","続きから","音源クレジット","遊ぶ作品を選ぶ","試作版"],en:["Odd Craft Studio","Finish","Color","Size","Make another","Save photo","Share on X","pts","Back","Sounds","Music","Saved","Made in {game}: {title} / {score} pts","Make it your own","Your creation","Continue","Audio credits","Choose a craft","Prototype"],fr:["Atelier insolite","Terminer","Couleur","Taille","Créer encore","Enregistrer","Partager sur X","pts","Retour","Sons","Musique","Enregistré","Créé dans {game} : {title} / {score} pts","À toi de créer","Ta création","Continuer","Crédits audio","Choisir un atelier","Prototype"],it:["Bottega insolita","Finito","Colore","Misura","Crea ancora","Salva foto","Condividi su X","pt","Indietro","Suoni","Musica","Salvato","Creato in {game}: {title} / {score} pt","Crea a modo tuo","La tua creazione","Continua","Crediti audio","Scegli una creazione","Prototipo"],de:["Kuriose Werkstatt","Fertig","Farbe","Größe","Noch eins","Foto speichern","Auf X teilen","Pkt","Zurück","Klänge","Musik","Gespeichert","Erstellt in {game}: {title} / {score} Pkt","Gestalte selbst","Dein Werk","Weiter","Audio-Credits","Handwerk wählen","Prototyp"],es:["Taller curioso","Terminar","Color","Tamaño","Crear otro","Guardar foto","Compartir en X","pts","Volver","Sonidos","Música","Guardado","Hecho en {game}: {title} / {score} pts","Crea a tu manera","Tu creación","Continuar","Créditos de audio","Elige un taller","Prototipo"],tr:["Tuhaf Atölye","Bitir","Renk","Boyut","Yeniden yap","Fotoğrafı kaydet","X’te paylaş","puan","Geri","Sesler","Müzik","Kaydedildi","{game} eserim: {title} / {score} puan","Kendin tasarla","Eserin","Devam et","Ses kaynakları","Bir el işi seç","Prototip"],"zh-CN":["奇妙手作室","完成","颜色","大小","再做一个","保存照片","分享到X","分","返回","音效","音乐","已保存","在《{game}》制作：{title} / {score}分","动手创造","你的作品","继续","音源信息","选择手作","试玩版"],ko:["별난 공방","완성","색상","크기","하나 더 만들기","사진 저장","X에 공유","점","뒤로","효과음","음악","저장했어요","{game} 작품: {title} / {score}점","직접 만들어 봐요","나의 작품","계속하기","음원 출처","작품 선택","시제품"],"pt-BR":["Ateliê curioso","Finalizar","Cor","Tamanho","Criar outro","Salvar foto","Compartilhar no X","pts","Voltar","Sons","Música","Salvo","Feito em {game}: {title} / {score} pts","Crie do seu jeito","Sua criação","Continuar","Créditos de áudio","Escolha uma arte","Protótipo"],ru:["Странная мастерская","Готово","Цвет","Размер","Создать ещё","Сохранить фото","В X","балл.","Назад","Звуки","Музыка","Сохранено","Моя работа в {game}: {title} / {score} балл.","Твори по-своему","Твоя работа","Продолжить","Источники звука","Выбери мастерскую","Прототип"]},ho=Object.fromEntries(Ur.map(i=>[i,Object.fromEntries(D0.map((e,t)=>[e,I0[i][t]]))])),cc={ja:["もう一度","前回 {before} → 今回 {after}"],en:["Try again","Previous {before} → Now {after}"],fr:["Réessayer","Avant {before} → Maintenant {after}"],it:["Riprova","Prima {before} → Ora {after}"],de:["Erneut versuchen","Vorher {before} → Jetzt {after}"],es:["Reintentar","Antes {before} → Ahora {after}"],tr:["Tekrar dene","Önce {before} → Şimdi {after}"],"zh-CN":["再试一次","上次 {before} → 本次 {after}"],ko:["다시 도전","이전 {before} → 이번 {after}"],"pt-BR":["Tentar de novo","Antes {before} → Agora {after}"],ru:["Попробовать ещё","Было {before} → Сейчас {after}"]};for(const i of Ur)ho[i].again=cc[i][0],ho[i].comparison=cc[i][1];function U0(){const i=new URLSearchParams(location.search).get("lang"),e=n=>n.toLowerCase().startsWith("zh")?"zh-CN":n.toLowerCase().startsWith("pt")?"pt-BR":n.split("-")[0];let t="";try{t=localStorage.getItem("odd-crafts-lang")??""}catch{}for(const n of[i,t,...navigator.languages,document.documentElement.lang,"en"]){if(!n)continue;const a=e(n);if(Ur.includes(a))return document.documentElement.lang=a,a}return"en"}const N0={ja:"日本語",en:"EN",fr:"FR",it:"IT",de:"DE",es:"ES",tr:"TR","zh-CN":"简体中文",ko:"한국어","pt-BR":"PT",ru:"RU"};function rn(i){const e=i.split("|");if(e.length!==19)throw Error("Missing text "+e[0]);return{title:e[0],ranks:e.slice(1,4),tools:e.slice(4,8),photo:e[8],undo:e[9],zoom:e[10],edit:e[11],guide:e[12],pattern:e[13],ink:e[14],dust:e[15],polish:e[16],done:e[17],move:e[18]}}const V0={ja:rn("金継ぎ工房｜一片だけ、別の器。|伝説の金継ぎ師|漆の名人|金継ぎ見習い|器|漆|金箔|磨く|査定|一手戻す|拡大|手直し|破片を中央へドラッグして合わせる|破片をタップで柄替え。次は「漆」|漆でひびをなぞる。絵や文字も自由に|金箔は1秒1,000円。押して蒔く|余分な箔を払って、金を磨く|仕上がったら査定へ|木の上をドラッグで移動"),ko:rn("금으로 잇는 그릇|전설의 금수선 장인|옻칠 명인|견습 장인|그릇|옻칠|금박|광내기|감정|되돌리기|확대|다듬기|조각을 가운데로 끌어 맞춰요|조각을 눌러 무늬를 바꾸고 옻칠을 골라요|금을 따라 칠하거나 빈 곳에 그림을 그려요|꾹 눌러 금박 뿌리기 · 초당 1,000엔|남은 금박을 털고 광을 내요|마음에 들면 감정을 받아요|나무 위를 끌어 이동해요"),en:rn("Kintsugi Studio|Kintsugi Master|Lacquer Artisan|Apprentice|Plate|Lacquer|Gold|Polish|Value|Undo|Zoom|Retouch|Drag the pieces inward to fit|Tap a piece to swap patterns, then pick lacquer|Trace cracks or draw your own design|Hold to sprinkle gold · ¥1,000/s|Brush off loose gold and buff the seams|Get an appraisal when ready|Drag the wood to pan"),fr:rn("Atelier de kintsugi|Maître du kintsugi|Artisan|Apprenti|Plat|Laque|Or|Polir|Estimer|Annuler|Zoom|Retoucher|Glisse les morceaux au centre|Touche pour changer le motif puis choisis la laque|Suis les fissures ou dessine à la laque|Maintiens pour dorer · 1 000 ¥/s|Brosse et polis les joints|Fais estimer la pièce|Glisse sur le bois pour déplacer"),it:rn("Kintsugi|Maestro kintsugi|Artigiano|Apprendista|Piatto|Lacca|Oro|Lustra|Stima|Annulla|Zoom|Ritocca|Trascina i pezzi al centro|Tocca per cambiare motivo e scegli la lacca|Segui le crepe o disegna con la lacca|Tieni premuto per dorare · 1.000 ¥/s|Spazzola e lucida le giunture|Fai stimare il piatto|Trascina sul legno per spostare"),de:rn("Kintsugi|Kintsugi-Meister|Lackkünstler|Lehrling|Teller|Lack|Gold|Glanz|Wert|Zurück|Zoom|Weiter|Ziehe die Teile zur Mitte|Antippen wechselt das Muster. Weiter mit Lack|Risse nachziehen oder frei zeichnen|Zum Vergolden halten · 1.000 ¥/s|Bürste und poliere die Nähte|Lass den Teller schätzen|Ziehe auf dem Holz zum Verschieben"),es:rn("Taller de kintsugi|Maestro del kintsugi|Artesano|Aprendiz|Plato|Laca|Oro|Pulir|Tasar|Deshacer|Zoom|Retocar|Arrastra las piezas al centro|Toca para cambiar el diseño y elige la laca|Traza las grietas o dibuja con laca|Mantén para dorar · 1.000 ¥/s|Cepilla y pule las uniones|Tasa la pieza terminada|Arrastra en la madera para mover"),tr:rn("Kintsugi|Kintsugi ustası|Zanaatkâr|Çırak|Tabak|Cila|Altın|Parlat|Değer|Geri|Yaklaş|Düzelt|Parçaları ortaya sürükle|Deseni değiştirmek için dokun, sonra cilayı seç|Çatlakları izle veya desen çiz|Basılı tut, altın serp · 1.000 ¥/sn|Fazla tozu fırçala ve parlat|Değerini öğren|Ahşap üzerinde sürükle"),"pt-BR":rn("Kintsugi|Mestre do kintsugi|Artesão|Aprendiz|Prato|Laca|Ouro|Polir|Avaliar|Desfazer|Zoom|Retocar|Arraste as peças ao centro|Toque para trocar o padrão e escolha a laca|Trace as fissuras ou desenhe com laca|Segure para dourar · ¥ 1.000/s|Escove e dê brilho às juntas|Avalie a peça pronta|Arraste na madeira para mover"),"zh-CN":rn("金缮工坊|传奇金缮师|漆艺师|金缮学徒|瓷片|上漆|金箔|打磨|估价|撤销|放大|修整|拖动碎片，向中心拼合|轻点瓷片改变花纹，然后选上漆|沿着裂纹描漆，也可以在空白处画画|按住撒金箔，每秒1,000日元|扫去多余金箔，磨亮金线|完成后估价|拖动木桌移动视角"),ru:rn("Кинцуги|Мастер кинцуги|Ремесленник|Ученик|Узор|Лак|Золото|Блеск|Оценка|Назад|Зум|Доработать|Тяни осколки к центру|Коснись для смены узора, затем выбери лак|Обведи трещины или нарисуй узор|Удерживай для золочения · 1 000 ¥/с|Смахни пыль и отполируй швы|Узнай стоимость работы|Тяни по дереву для сдвига")},F0={ja:{title:"食品サンプル工房",ranks:["えび天の匠","サンプル職人","職人見習い"],pour:"ドラッグでロウを垂らす",dip:"えびを置く",move:"えびを衣にドラッグ",wrap:"左右になぞって衣を巻く",pull:"引き上げる",lift:"上に引いて、氷水にくぐらす",finish:"店頭に飾る",width:"衣の幅",share:"Xでシェア",ad:"広告",prize:"次のえび天を特別な器に",terms:"最後まで視聴で3種からランダムに1枚",plates:["桜","夜の螺鈿","打ち出し金"],pending:"準備中…",feedback:["今は広告がありません","広告の視聴を中断しました","広告を再生できませんでした"]},en:{title:"Food Replica Studio",ranks:["Tempura Master","Wax Artist","Apprentice"],pour:"Drag to drizzle wax",dip:"Add shrimp",move:"Drag the shrimp onto the batter",wrap:"Swipe side to side to coat",pull:"Lift out",lift:"Drag up through the ice water",finish:"Display in shop",width:"Batter width",share:"Share on X",ad:"Ad",prize:"A plate for your next shrimp",terms:"Watch to the end for 1 of 3 at random",plates:["Cherry blossom","Midnight shell inlay","Hammered gold"],pending:"Loading…",feedback:["No ad is available right now","Ad closed early","Could not play the ad"]},ko:{title:"음식 모형 공방",ranks:["새우튀김의 달인","모형 장인","견습생"],pour:"드래그해서 밀랍을 흘려요",dip:"새우 놓기",move:"새우를 튀김옷 위로 끌어요",wrap:"좌우로 문질러 튀김옷을 입혀요",pull:"건지기",lift:"위로 끌어 얼음물에 담갔다 빼요",finish:"매장에 진열",width:"튀김옷 너비",share:"X에 공유",ad:"광고",prize:"다음 새우튀김을 특별한 접시에",terms:"끝까지 시청하면 3종 중 1개를 무작위로 받아요",plates:["벚꽃","밤의 자개","망치 무늬 금접시"],pending:"준비 중…",feedback:["지금은 광고가 없어요","광고 시청을 중단했어요","광고를 재생할 수 없어요"]},fr:{title:"Atelier de plats factices",ranks:["Maître tempura","Artiste de la cire","Apprenti"],pour:"Glisse pour verser la cire",dip:"Poser la crevette",move:"Glisse la crevette sur la pâte",wrap:"Enrobe de gauche à droite",pull:"Soulever",lift:"Remonte à travers l’eau glacée",finish:"Mettre en vitrine",width:"Largeur de la pâte",share:"Partager sur X",ad:"Pub",prize:"Une assiette pour la suite",terms:"Vidéo complète · 1 sur 3 au hasard",plates:["Fleurs de cerisier","Nacre de nuit","Or martelé"],pending:"Chargement…",feedback:["Aucune pub disponible","Vidéo interrompue","Lecture de la pub impossible"]},it:{title:"Laboratorio di cibo finto",ranks:["Maestro di tempura","Artista della cera","Apprendista"],pour:"Trascina per versare la cera",dip:"Posa il gambero",move:"Trascina il gambero sulla pastella",wrap:"Avvolgi da destra a sinistra",pull:"Solleva",lift:"Tira su nell’acqua ghiacciata",finish:"Metti in vetrina",width:"Larghezza della pastella",share:"Condividi su X",ad:"Pub",prize:"Un piatto per il prossimo giro",terms:"Video completo · 1 su 3 a caso",plates:["Fiori di ciliegio","Madreperla di notte","Oro martellato"],pending:"Caricamento…",feedback:["Nessuna pubblicità disponibile","Video interrotto","Riproduzione non riuscita"]},de:{title:"Werkstatt für Wachsgerichte",ranks:["Tempura-Meister","Wachskünstler","Lehrling"],pour:"Ziehen und Wachs träufeln",dip:"Garnele legen",move:"Zieh die Garnele auf den Teig",wrap:"Zum Einrollen hin und her wischen",pull:"Anheben",lift:"Nach oben durchs Eiswasser ziehen",finish:"Ausstellen",width:"Teigbreite",share:"Auf X teilen",ad:"Werbung",prize:"Teller für die nächste Runde",terms:"Ganz ansehen · 1 von 3 per Zufall",plates:["Kirschblüte","Perlmutt bei Nacht","Gehämmertes Gold"],pending:"Lädt…",feedback:["Im Moment ist keine Werbung verfügbar","Werbung vorzeitig beendet","Werbung konnte nicht starten"]},es:{title:"Taller de comida de cera",ranks:["Maestro de tempura","Artista de la cera","Aprendiz"],pour:"Arrastra para verter la cera",dip:"Pon la gamba",move:"Arrastra la gamba hasta la masa",wrap:"Reboza de lado a lado",pull:"Levanta",lift:"Sube la gamba por el agua helada",finish:"Exponer",width:"Ancho del rebozado",share:"Compartir en X",ad:"Anuncio",prize:"Un plato para la próxima",terms:"Vídeo completo · 1 de 3 al azar",plates:["Flor de cerezo","Nácar nocturno","Oro martillado"],pending:"Cargando…",feedback:["No hay anuncios disponibles","Anuncio interrumpido","No se pudo reproducir el anuncio"]},tr:{title:"Yemek Maketi Atölyesi",ranks:["Tempura ustası","Balmumu sanatçısı","Çırak"],pour:"Balmumu akıtmak için sürükle",dip:"Karidesi koy",move:"Karidesi hamurun üstüne sürükle",wrap:"Sağa sola kaydırıp sar",pull:"Kaldır",lift:"Yukarı çekip buzlu sudan geçir",finish:"Vitrine koy",width:"Hamur genişliği",share:"X’te paylaş",ad:"Reklam",prize:"Sonraki tur için özel tabak",terms:"Sonuna dek izle · 3 tabaktan rastgele 1’i",plates:["Kiraz çiçeği","Gece sedefi","Dövme altın"],pending:"Yükleniyor…",feedback:["Şu an reklam yok","Reklam erken kapatıldı","Reklam oynatılamadı"]},"zh-CN":{title:"食品模型工坊",ranks:["炸虾大师","模型工匠","工坊学徒"],pour:"拖动滴蜡",dip:"放虾",move:"把虾拖到面衣上",wrap:"左右滑动，裹上面衣",pull:"提起",lift:"向上拖动，让虾过一遍冰水",finish:"摆进橱窗",width:"面衣宽度",share:"分享到 X",ad:"广告",prize:"下次用特别的盘子装炸虾",terms:"看完广告，随机获得三款中的一款",plates:["樱花","夜色螺钿","锤纹金"],pending:"准备中…",feedback:["目前没有可用的广告","广告播放已中断","无法播放广告"]},"pt-BR":{title:"Oficina de comida de cera",ranks:["Mestre do tempurá","Artista da cera","Aprendiz"],pour:"Arraste para pingar a cera",dip:"Pôr o camarão",move:"Arraste o camarão para a massa",wrap:"Deslize para os lados para cobrir",pull:"Levantar",lift:"Puxe para cima pela água gelada",finish:"Pôr na vitrine",width:"Largura da massa",share:"Compartilhar no X",ad:"Anúncio",prize:"Prato para a próxima rodada",terms:"Vídeo completo · 1 de 3 ao acaso",plates:["Flor de cerejeira","Madrepérola à noite","Ouro martelado"],pending:"Carregando…",feedback:["Nenhum anúncio disponível","Anúncio interrompido","Não foi possível reproduzir o anúncio"]},ru:{title:"Мастерская муляжей еды",ranks:["Мастер темпуры","Мастер воска","Ученик"],pour:"Проведи, чтобы налить воск",dip:"Положить креветку",move:"Перетащи креветку на кляр",wrap:"Води влево и вправо, чтобы завернуть",pull:"Поднять",lift:"Тяни вверх через ледяную воду",finish:"На витрину",width:"Ширина кляра",share:"Поделиться в X",ad:"Реклама",prize:"Тарелка на следующий раз",terms:"Досмотри до конца · 1 из 3 наугад",plates:["Сакура","Ночной перламутр","Чеканное золото"],pending:"Загрузка…",feedback:["Сейчас нет доступной рекламы","Просмотр прерван","Не удалось воспроизвести рекламу"]}};function sn(i){const e=i.split("|");if(e.length!==17)throw Error("Missing wash text "+e[0]);return{title:e[0],ranks:e.slice(1,4),tools:e.slice(4,8),photo:e[8],undo:e[9],zoom:e[10],edit:e[11],compare:e[12],guide:e[13],rotate:e[14],pinch:e[15],wheel:e[16]}}const Aa={ja:sn("洗車シミュレーター|伝説の洗車職人|洗車の達人|洗車見習い|水|泡|スポンジ|クロス|撮影|一手戻す|拡大|手直し|ドラッグで比較写真に · タップで戻す|車をドラッグして洗う|車の外をドラッグで回り込む|2本指で移動・拡大|ホイール"),ko:sn("세차 시뮬레이터|전설의 세차 장인|세차의 달인|세차 초보|물|거품|스펀지|타월|촬영|되돌리기|확대|더 씻기|드래그로 비교 사진 · 탭해서 복원|차를 문질러 씻어요|차 밖을 드래그해 돌려 봐요|두 손가락으로 이동·확대|휠"),en:sn("Car Wash Simulator|Master Detailer|Detailer|Apprentice|Water|Foam|Sponge|Cloth|Snap|Undo|Zoom|Retouch|Swipe for a split photo · Tap to reset|Drag on the van to wash|Drag outside to orbit|Pinch to zoom, two fingers to pan|Rims"),fr:sn("Lavage auto|Expert|Spécialiste|Apprenti|Eau|Mousse|Éponge|Tissu|Photo|Annuler|Zoom|Retoucher|Glisse pour comparer · Touche pour revenir|Frotte la voiture|Glisse à côté pour tourner|Deux doigts pour zoomer|Jantes"),it:sn("Autolavaggio|Maestro|Esperto|Apprendista|Acqua|Schiuma|Spugna|Panno|Foto|Annulla|Zoom|Ritocca|Scorri per confrontare · Tocca per tornare|Strofina sul furgone|Trascina fuori per ruotare|Zoom con due dita|Cerchi"),de:sn("Autowäsche|Waschprofi|Spezialist|Lehrling|Wasser|Schaum|Schwamm|Tuch|Foto|Zurück|Zoom|Weiter|Wischen für Vergleich · Tippen für Foto|Zum Waschen wischen|Zum Drehen daneben ziehen|Mit zwei Fingern zoomen|Felgen"),es:sn("Lavado de coches|Maestro|Especialista|Aprendiz|Agua|Espuma|Esponja|Paño|Foto|Deshacer|Zoom|Retocar|Desliza para comparar · Toca para volver|Frota el coche|Arrastra fuera para girar|Usa dos dedos para ampliar|Llantas"),tr:sn("Araç Yıkama|Usta|Uzman|Çırak|Su|Köpük|Sünger|Bez|Foto|Geri|Yaklaş|Düzelt|Kaydır ve kıyasla · Dokun ve dön|Aracı sürterek yıka|Dışarıdan sürükleyerek döndür|İki parmakla yakınlaştır|Jantlar"),"pt-BR":sn("Lava-rápido|Mestre|Especialista|Aprendiz|Água|Espuma|Esponja|Pano|Foto|Desfazer|Zoom|Retocar|Deslize para comparar · Toque para voltar|Esfregue o carro|Arraste fora para girar|Amplie com dois dedos|Rodas"),"zh-CN":sn("洗车模拟器|传奇洗车师|洗车高手|洗车学徒|水|泡沫|海绵|毛巾|拍照|撤销|放大|继续洗|滑动生成对比照 · 轻点还原|拖动车身清洗|拖动车外区域旋转|双指平移缩放|轮毂"),ru:sn("Автомойка|Мастер|Специалист|Ученик|Вода|Пена|Губка|Ткань|Фото|Назад|Зум|Домыть|Сдвиньте для сравнения · Тап для сброса|Проведи по кузову|Потяни рядом для поворота|Масштаб двумя пальцами|Диски")},k0={ja:{title:"きょうのカレー、どんな切り方？",photoLabel:"きょうのカレー",ranks:["伝説のカレー職人","街のカレー名人","見習いカレー職人"],burnt:"おこげの魔術師",watery:"スープカレーの達人",hint:["4つの食材を指でなぞって切ろう","鍋の中をドラッグして炒めよう","長押しで水を注いで煮込もう","タップでルーを入れ、ドラッグで溶かそう","ドラッグでごはんを盛ろう","長押しでカレーをかけて、離すと止まるよ","タップかドラッグで具をのせよう"],next:["炒める","煮込む","ルーへ","ごはんへ","カレーへ","盛り付けへ","完成・撮影"],cutMore:"まだ切っていない食材をなぞろう",melt:"鍋をぐるぐるなぞってルーを溶かそう",brush:["細め","太め","削る"],foods:["半熟卵","ブロッコリー","トマト","ビーフ","ポテト","エビフライ","タコさん","星にんじん"],edit:"手直しする",undo:"ひとつ戻す",resetSauce:"ごはんだけに戻す",pourMore:"カレーを足す"},en:{title:"Cut Your Own Curry",photoLabel:"MY CURRY",ranks:["Curry Legend","Curry Chef","Curry Apprentice"],burnt:"Master of Char",watery:"Soup Curry Chef",hint:["Swipe to slice all four ingredients","Drag to stir-fry in the pot","Hold to add water and simmer","Tap to add curry roux, then stir by dragging","Drag to serve rice","Hold to pour curry, release to stop","Pick a topping and tap or drag to place it"],next:["Stir-fry","Simmer","Curry roux","Rice","Curry","Toppings","Take photo"],cutMore:"Swipe across the uncut ingredients",melt:"Stir in circles to dissolve the roux",brush:["Thin","Thick","Trim"],foods:["Egg","Broccoli","Tomato","Beef","Potato","Fried shrimp","Octo dog","Carrot star"],edit:"Keep editing",undo:"Undo",resetSauce:"Keep only rice",pourMore:"Add curry"},ko:{title:"카레 재료, 어떻게 썰까?",photoLabel:"오늘의 카레",ranks:["전설의 카레 장인","동네 카레 고수","카레 꿈나무"],burnt:"불맛의 달인",watery:"수프 카레 장인",hint:["도마 위 재료 네 가지를 쓱 그어서 썰어요","냄비 안을 드래그해서 볶아요","꾹 눌러 물을 붓고 끓여요","톡 눌러 카레를 넣고 저어서 녹여요","드래그해서 밥을 담아요","꾹 눌러 카레를 붓고 손을 떼면 멈춰요","토핑을 골라 원하는 곳에 끌어다 놓아요"],next:["볶기","끓이기","카레 넣기","밥 담기","카레 붓기","꾸미기","완성 · 촬영"],cutMore:"아직 안 썬 재료를 쓱 그어 주세요",melt:"냄비 안을 빙글빙글 저어 카레를 녹여요",brush:["얇게","두껍게","깎기"],foods:["반숙란","브로콜리","토마토","소고기","감자","새우튀김","문어 소시지","별 당근"],edit:"더 꾸미기",undo:"되돌리기",resetSauce:"밥만 남기기",pourMore:"카레 추가"},fr:{title:"Un curry à ta façon",photoLabel:"MON CURRY",ranks:["Légende du curry","Chef du curry","Apprenti curry"],burnt:"As du grillé",watery:"As du curry en soupe",hint:["Glisse pour couper les 4 ingrédients","Glisse pour faire revenir les morceaux","Maintiens pour verser l’eau et laisse mijoter","Touche pour ajouter le roux, puis remue","Glisse pour servir le riz","Maintiens pour verser le curry, lâche pour arrêter","Choisis une garniture et glisse-la"],next:["Faire sauter","Mijoter","Roux","Riz","Curry","Garnir","Photo"],cutMore:"Glisse sur les ingrédients encore entiers",melt:"Fais des cercles pour délayer le roux",brush:["Fin","Épais","Ôter"],foods:["Œuf","Brocoli","Tomate","Bœuf","Patate","Crevette","Poulpe","Étoile"],edit:"Retoucher",undo:"Annuler",resetSauce:"Garder le riz seul",pourMore:"Plus de curry"},it:{title:"Il curry a modo tuo",photoLabel:"IL MIO CURRY",ranks:["Leggenda del curry","Chef del curry","Apprendista"],burnt:"Asso della brace",watery:"Re della zuppa",hint:["Scorri per tagliare i 4 ingredienti","Trascina per rosolare i pezzi in pentola","Tieni premuto per versare l’acqua e cuoci","Tocca per aggiungere il roux, poi mescola","Trascina per servire il riso","Tieni premuto per versare il curry, poi rilascia","Scegli una guarnizione e trascinala"],next:["Rosola","Cuoci","Roux","Riso","Curry","Guarnisci","Foto"],cutMore:"Scorri sugli ingredienti ancora interi",melt:"Mescola in cerchio per sciogliere il roux",brush:["Fine","Largo","Togli"],foods:["Uovo","Broccoli","Pomodoro","Manzo","Patata","Gambero","Polpo","Stella"],edit:"Ritocca",undo:"Annulla",resetSauce:"Lascia solo il riso",pourMore:"Altro curry"},es:{title:"Curry a tu manera",photoLabel:"MI CURRY",ranks:["Leyenda del curry","Chef del curry","Aprendiz"],burnt:"As de las brasas",watery:"Chef de sopa de curry",hint:["Desliza para cortar los 4 ingredientes","Arrastra para saltear los trozos en la olla","Mantén pulsado para añadir agua y deja cocer","Toca para añadir el curry y desliza para mezclar","Arrastra para servir el arroz","Mantén pulsado para verter el curry y suelta para parar","Elige un ingrediente, arrastra y suelta"],next:["Saltear","Cocer","Curry","Arroz","Verter","Decorar","Foto"],cutMore:"Desliza sobre los ingredientes sin cortar",melt:"Haz círculos para disolver el curry",brush:["Fino","Ancho","Quitar"],foods:["Huevo","Brócoli","Tomate","Carne","Papa","Camarón","Pulpo","Estrella"],edit:"Retocar",undo:"Deshacer",resetSauce:"Dejar solo el arroz",pourMore:"Más curry"},de:{title:"Curry nach deinem Geschmack",photoLabel:"MEIN CURRY",ranks:["Curry-Legende","Curry-Profi","Curry-Lehrling"],burnt:"Grillmeister",watery:"Suppenprofi",hint:["Wische über alle 4 Zutaten, um sie zu schneiden","Zum Anbraten im Topf wischen","Gedrückt halten, Wasser zugießen und köcheln","Antippen für Currywürfel, dann umrühren","Wischen, um Reis anzurichten","Zum Gießen gedrückt halten, zum Stoppen loslassen","Belag wählen, ziehen und loslassen"],next:["Anbraten","Köcheln","Würfel","Reis","Curry","Belegen","Foto"],cutMore:"Wische über die noch ganzen Zutaten",melt:"Im Kreis rühren, bis die Würfel aufgelöst sind",brush:["Fein","Breit","Weg"],foods:["Ei","Brokkoli","Tomate","Rind","Kartoffel","Garnele","Krake","Stern"],edit:"Bearbeiten",undo:"Rückgängig",resetSauce:"Nur Reis behalten",pourMore:"Mehr Curry"},tr:{title:"Köriyi kendi tarzında yap",photoLabel:"KÖRİM",ranks:["Köri efsanesi","Köri ustası","Köri çırağı"],burnt:"Köz ustası",watery:"Çorba ustası",hint:["Dört malzemeyi de kaydırarak kes","Tencerede sürükleyerek kavur","Basılı tutup su ekle ve kaynat","Köri eklemek için dokun, sonra karıştır","Pilavı sürükleyerek tabağa koy","Köri dökmek için basılı tut, durmak için bırak","Malzemeyi seç, sürükle ve bırak"],next:["Kavur","Kaynat","Köri ekle","Pilav","Köri dök","Süsle","Fotoğraf"],cutMore:"Kesmediğin malzemelerin üstünde kaydır",melt:"Köriyi eritmek için daireler çiz",brush:["İnce","Kalın","Sil"],foods:["Yumurta","Brokoli","Domates","Et","Patates","Karides","Ahtapot","Yıldız"],edit:"Düzenle",undo:"Geri al",resetSauce:"Sadece pirinç kalsın",pourMore:"Köri ekle"},"zh-CN":{title:"今天的咖喱，食材怎么切？",photoLabel:"今日咖喱",ranks:["传奇咖喱大师","咖喱高手","咖喱学徒"],burnt:"焦香大师",watery:"汤咖喱达人",hint:["滑动切开砧板上的四种食材","在锅里滑动翻炒食材","长按加水，慢慢炖煮","轻点加入咖喱块，滑动搅拌至融化","拖动盛米饭","长按浇咖喱，松手停止","选好配料，轻点或拖到盘子里"],next:["翻炒","炖煮","加咖喱块","盛饭","浇咖喱","摆盘","完成拍照"],cutMore:"滑过还没切开的食材",melt:"在锅里画圈，搅拌至咖喱块融化",brush:["细","粗","削掉"],foods:["溏心蛋","西兰花","番茄","牛肉","土豆","炸虾","章鱼肠","星星胡萝卜"],edit:"继续装饰",undo:"撤销",resetSauce:"只保留米饭",pourMore:"再加咖喱"},"pt-BR":{title:"Curry do seu jeito",photoLabel:"MEU CURRY",ranks:["Lenda do curry","Chef de curry","Aprendiz"],burnt:"Mestre da brasa",watery:"Mestre da sopa",hint:["Deslize para cortar os 4 ingredientes","Arraste para refogar na panela","Segure para pôr água e deixe cozinhar","Toque para pôr o curry e arraste para mexer","Arraste para servir o arroz","Segure para servir o curry e solte para parar","Escolha um ingrediente, arraste e solte"],next:["Refogar","Cozinhar","Curry","Arroz","Servir","Enfeitar","Foto"],cutMore:"Deslize sobre os ingredientes inteiros",melt:"Mexa em círculos para dissolver o curry",brush:["Fino","Largo","Tirar"],foods:["Ovo","Brócolis","Tomate","Carne","Batata","Camarão","Polvo","Estrela"],edit:"Retocar",undo:"Desfazer",resetSauce:"Deixar só o arroz",pourMore:"Mais curry"},ru:{title:"Карри на твой вкус",photoLabel:"МОЁ КАРРИ",ranks:["Легенда карри","Мастер карри","Подмастерье"],burnt:"Мастер углей",watery:"Мастер супа",hint:["Проведи по всем 4 продуктам, чтобы нарезать их","Обжаривай, водя пальцем по кастрюле","Зажми, чтобы налить воду, и дай закипеть","Коснись, чтобы добавить карри, и размешай","Выложи рис движением пальца","Зажми, чтобы налить карри, и отпусти","Выбери начинку и перетащи на тарелку"],next:["Обжарить","Варить","Карри","Рис","Полить","Украсить","Фото"],cutMore:"Проведи по целым продуктам",melt:"Мешай по кругу, чтобы растворить карри",brush:["Узко","Шире","Снять"],foods:["Яйцо","Брокколи","Томат","Мясо","Картофель","Креветка","Осьминог","Звезда"],edit:"Изменить",undo:"Отменить",resetSauce:"Оставить только рис",pourMore:"Ещё карри"}};function on(i){const[e,t,n,a,r,s,o,c,l,u,f,d,h,x,_,g,p,C]=i.split("|");return{title:e,ranks:[t,n,a],hint:[r,s,o],next:[c,l,u],edit:f,undo:d,guide:h,wipe:x,back:_,shade:g,turn:p,size:C}}const q0={ja:on("年賀状、ねこだらけ。|伝説のねこ版画師|ねこのはんこ職人|はんこ見習い|ドラッグで猫の顔を彫ろう|色を選んで、ドラッグで塗ろう|ドラッグして、離すとペタン！|インクへ|紙に押す|完成・撮影|手直しする|戻す|下絵|消す|彫り直す|色を変える|回転|大きさ"),en:on("Cat Stamp Studio|Legendary Printmaker|Cat Stamp Artist|Stamp Apprentice|Drag to carve a face|Pick a color and drag to ink|Drag to aim, release to stamp|Ink it|To paper|Finish|Keep editing|Undo|Guide|Clear|Carve|Re-ink|Rotate|Size"),ko:on("고양이 연하장|전설의 고양이 판화가|고양이 도장 장인|도장 수습생|드래그해서 고양이 얼굴을 새겨요|색을 고르고 드래그해 칠해요|드래그하다 손을 떼면 꾹!|잉크 칠하기|찍으러 가기|완성 · 촬영|더 꾸미기|되돌리기|밑그림|지우기|새기기|색 바꾸기|회전|크기"),fr:on("Tampons chats|Maître graveur|Artiste félin|Apprenti|Glisse pour graver un chat|Glisse pour colorer|Glisse puis lâche pour imprimer|Encrer|Imprimer|Photo|Retoucher|Annuler|Guide|Effacer|Graver|Encrer|Pivoter|Taille"),it:on("Timbri felini|Incisore maestro|Artista felino|Apprendista|Trascina per incidere il muso|Trascina per colorare|Trascina e rilascia per stampare|Colora|Stampa|Foto|Modifica|Annulla|Guida|Pulisci|Incidi|Colora|Ruota|Misura"),es:on("Sellos de gatos|Artista legendario|Grabador felino|Aprendiz|Arrastra para tallar la cara|Arrastra para pintar|Suelta para estampar|Pintar|Sellar|Foto|Editar|Deshacer|Guía|Borrar|Tallar|Pintar|Girar|Tamaño"),de:on("Katzenstempel|Stempellegende|Katzenkünstler|Lehrling|Ziehe, um das Gesicht zu schnitzen|Ziehe zum Färben|Zum Stempeln loslassen|Färben|Papier|Foto|Bearbeiten|Zurück|Skizze|Leeren|Gravur|Färben|Drehen|Größe"),tr:on("Kedi damgası|Efsane usta|Kedi ustası|Çırak|Yüzü oymak için sürükle|Boyamak için sürükle|Damga için bırak|Boya|Bas|Fotoğraf|Düzenle|Geri|Kılavuz|Sil|Oy|Boya|Döndür|Boyut"),"pt-BR":on("Carimbo de gato|Mestre lendário|Artista felino|Aprendiz|Arraste para esculpir o rosto|Arraste para pintar|Solte para carimbar|Pintar|Papel|Foto|Editar|Voltar|Guia|Limpar|Gravar|Pintar|Girar|Tamanho"),"zh-CN":on("猫咪贺卡|传说中的版画大师|猫咪印章匠|印章学徒|拖动刻出猫脸|选择颜色，拖动上色|拖动瞄准，松手盖章|上色|盖章|完成拍照|继续修改|撤销|底稿|清除|继续刻|换颜色|旋转|大小"),ru:on("Котоштамп|Легенда гравюры|Мастер котов|Новичок|Проведи, чтобы вырезать мордочку|Проведи, чтобы раскрасить|Отпусти, чтобы поставить штамп|Краска|Бумага|Фото|Править|Назад|Эскиз|Стереть|Резать|Краска|Поворот|Размер")};function B0(){return{ja:{title:"切るまで内緒。",ranks:["伝説の飾り巻き職人","飾り巻き職人","巻き寿司見習い"]},en:{title:"Secret Sushi Roll",ranks:["Legendary Maki Artist","Maki Chef","Maki Apprentice"]},ko:{title:"자르면 보여요",ranks:["전설의 꽃초밥 장인","꽃초밥 요리사","초밥 견습생"]},fr:{title:"Maki surprise",ranks:["Légende du maki","Artiste du maki","Apprenti du maki"]},it:{title:"Maki a sorpresa",ranks:["Leggenda dei maki","Artista dei maki","Apprendista di sushi"]},de:{title:"Geheime Sushirolle",ranks:["Legendärer Maki-Künstler","Maki-Profi","Maki-Lehrling"]},es:{title:"Maki sorpresa",ranks:["Leyenda del maki","Artista del maki","Aprendiz de sushi"]},tr:{title:"Sürpriz Suşi",ranks:["Efsane maki sanatçısı","Maki ustası","Maki çırağı"]},"zh-CN":{title:"切开才知道！",ranks:["传说中的花式寿司大师","花式寿司师傅","寿司学徒"]},"pt-BR":{title:"Maki surpresa",ranks:["Lenda da arte do maki","Mestre do maki","Aprendiz de sushi"]},ru:{title:"Ролл с секретом",ranks:["Легенда фигурных роллов","Мастер роллов","Ученик сушиста"]}}}const O0={ja:{title:"もこもこラテアート",ranks:["伝説の泡アーティスト","ラテの絵描きさん","泡の見習い"],hint:["コーヒーを長押し。もこもこの泡で耳を作ろう","ピンで泡をドラッグして、耳を伸ばそう","ペンの色を選んで、好きなところに顔を描こう","もこもこラテアート"],next:["耳をのばす","顔を描く","完成・撮影"],again:"手直しする",retouch:["顔を残したままピンで泡を整えよう","描き足す"]},en:{title:"Fluffy Latte Art",ranks:["Legendary Foam Artist","Latte Illustrator","Foam Apprentice"],hint:["Press and hold on the coffee to make ears out of foam.","Drag the foam with the pin to stretch the ears.","Pick a pen color and draw a face wherever you like.","Fluffy Latte Art"],next:["Stretch ears","Draw a face","Take photo"],again:"Touch up",retouch:["Reshape the foam. Your drawing stays.","Add details"]},ko:{title:"몽글몽글 라테아트",ranks:["전설의 거품 예술가","라테 화가","새내기 바리스타"],hint:["커피를 꾹 눌러 폭신한 거품으로 귀를 만들어요","핀으로 거품을 끌어 귀를 길게 늘려요","펜 색을 고르고 원하는 곳에 얼굴을 그려요","몽글몽글 라테아트"],next:["귀 늘리기","얼굴 그리기","완성하고 촬영"],again:"수정하기",retouch:["그림은 그대로 두고 핀으로 거품을 다듬어요","더 그리기"]},fr:{title:"Latte tout en mousse",ranks:["Légende de la mousse","Artiste du latte","Apprenti barista"],hint:["Garde le doigt sur le café pour faire des oreilles en mousse.","Tire la mousse avec le pic pour allonger les oreilles.","Choisis la couleur du stylo et dessine un visage où tu veux.","Latte tout en mousse"],next:["Étirer les oreilles","Dessiner le visage","Prendre la photo"],again:"Retoucher",retouch:["Ajuste la mousse sans effacer le dessin.","Dessiner"]},it:{title:"Latte art soffice",ranks:["Leggenda della schiuma","Artista del latte","Barista in erba"],hint:["Tieni premuto sul caffè per creare orecchie di schiuma.","Trascina la schiuma con lo spillo per allungare le orecchie.","Scegli il colore della penna e disegna il viso dove vuoi.","Latte art soffice"],next:["Allunga le orecchie","Disegna il viso","Scatta foto"],again:"Ritocca",retouch:["Modella la schiuma senza perdere il disegno.","Disegna"]},de:{title:"Fluffige Latte Art",ranks:["Milchschaumlegende","Latte-Künstler","Barista-Lehrling"],hint:["Drück länger auf den Kaffee, um Ohren aus Schaum zu formen.","Zieh den Schaum mit der Nadel zu langen Ohren.","Wähl eine Stiftfarbe und mal ein Gesicht, wo du magst.","Fluffige Latte Art"],next:["Ohren verlängern","Gesicht malen","Foto machen"],again:"Weiterzeichnen",retouch:["Forme den Schaum. Die Zeichnung bleibt.","Malen"]},es:{title:"Arte en espuma",ranks:["Leyenda de la espuma","Artista del café","Aprendiz de barista"],hint:["Mantén pulsado el café para hacer orejas de espuma.","Arrastra la espuma con la aguja para alargar las orejas.","Elige el color del lápiz y dibuja la cara donde quieras.","Arte en espuma"],next:["Estirar orejas","Dibujar la cara","Tomar foto"],again:"Retocar",retouch:["Ajusta la espuma sin borrar el dibujo.","Dibujar"]},tr:{title:"Köpük sanatı",ranks:["Efsanevi köpük ustası","Latte sanatçısı","Barista çırağı"],hint:["Kahveye basılı tutup köpükten kulaklar yap.","İğneyle köpüğü sürükleyip kulakları uzat.","Kalemin rengini seçip istediğin yere bir yüz çiz.","Köpük sanatı"],next:["Kulakları uzat","Yüz çiz","Fotoğraf çek"],again:"Düzenle",retouch:["Köpüğü düzelt. Çizimin kalır.","Çiz"]},"zh-CN":{title:"绵绵拿铁拉花",ranks:["传说中的奶泡艺术家","拿铁画师","奶泡学徒"],hint:["长按咖啡表面，先用蓬松的奶泡堆出耳朵","用拉花针拖动奶泡，把耳朵拉长","选好画笔颜色，想在哪儿画张脸都行","绵绵拿铁拉花"],next:["拉长耳朵","画张脸","完成并拍照"],again:"继续画",retouch:["用拉花针调整奶泡，保留画好的图案","继续画"]},"pt-BR":{title:"Arte na espuma",ranks:["Lenda da espuma","Artista do café","Aprendiz de barista"],hint:["Toque e segure no café para fazer orelhas de espuma.","Arraste a espuma com a agulha para esticar as orelhas.","Escolha a cor da caneta e desenhe a carinha onde quiser.","Arte na espuma"],next:["Esticar orelhas","Desenhar o rosto","Tirar foto"],again:"Retocar",retouch:["Modele a espuma sem apagar o desenho.","Desenhar"]},ru:{title:"Пенный латте-арт",ranks:["Легенда латте-арта","Художник на пенке","Начинающий бариста"],hint:["Нажми на кофе и удерживай, чтобы сделать ушки из пенки.","Потяни пенку иголкой, чтобы вытянуть ушки.","Выбери цвет ручки и нарисуй мордочку, где хочешь.","Пенный латте-арт"],next:["Вытянуть ушки","Нарисовать мордочку","Снять фото"],again:"Дорисовать",retouch:["Исправь пенку, сохранив рисунок.","Рисовать"]}};function z0(){return O0}function G0(){return{ja:{title:"お持ち帰りで。",ranks:["伝説のわたあめ職人","雲を包む職人","縁日の見習い"]},ko:{title:"포장해 주세요!",ranks:["전설의 솜사탕 장인","구름 포장 달인","솜사탕 견습생"]},en:{title:"Cotton Candy to Go",ranks:["Cotton candy legend","Cloud wrapper","Fairground rookie"]},fr:{title:"Barbe à papa à emporter",ranks:["Légende de la barbe à papa","Maître des nuages","Apprenti confiseur"]},it:{title:"Zucchero filato da asporto",ranks:["Leggenda dello zucchero filato","Artista delle nuvole","Apprendista"]},es:{title:"Algodón para llevar",ranks:["Leyenda del algodón","Artista de las nubes","Aprendiz de feria"]},de:{title:"Zuckerwatte zum Mitnehmen",ranks:["Zuckerwatte-Legende","Wolkenkünstler","Jahrmarkt-Lehrling"]},tr:{title:"Pamuk şeker paket olsun",ranks:["Pamuk şeker efsanesi","Bulut ustası","Lunapark çırağı"]},"zh-CN":{title:"棉花糖，打包！",ranks:["传奇棉花糖大师","云朵包装师","夜市小徒弟"]},"pt-BR":{title:"Algodão-doce para levar",ranks:["Lenda do algodão-doce","Artista das nuvens","Aprendiz da feira"]},ru:{title:"Вату с собой!",ranks:["Легенда сладкой ваты","Ловец облаков","Ученик кондитера"]}}}function pt(i,e,t,n){return{title:i,ranks:[e,t,n]}}const W0={ja:pt("パンダ弁当","伝説のキャラ弁職人","おかずの建築家","駆け出しの弁当職人"),en:pt("Panda Bento","Legendary Bento Artist","Lunchbox Architect","Picnic Picasso"),ko:pt("판다 도시락","전설의 도시락 장인","반찬 건축가","점심의 추상화가"),fr:pt("Bento panda","Légende du bento","Architecte du déjeuner","Artiste abstrait"),it:pt("Bento panda","Leggenda del bento","Architetto del pranzo","Artista astratto"),de:pt("Panda-Bento","Bento-Legende","Pausenbrot-Profi","Abstrakte Kunst"),es:pt("Bento panda","Leyenda del bento","Arquitecto del almuerzo","Artista abstracto"),tr:pt("Panda Bento","Efsane bento ustası","Yemek mimarı","Soyut ressam"),"zh-CN":pt("熊猫便当","传说中的便当大师","配菜建筑师","午餐抽象画家"),"pt-BR":pt("Bentô panda","Lenda do bentô","Arquiteto do almoço","Artista abstrato"),ru:pt("Бэнто с пандой","Легенда бэнто","Архитектор обеда","Абстракционист")},H0={ja:pt("もう一匹、入るよね？","伝説のちぎりパン職人","ふわもちパン職人","ぎゅうぎゅう動物園の園長"),en:pt("Room for One More?","Legendary Bun Baker","Pillow-Soft Baker","Keeper of the Bun Zoo"),ko:pt("한 마리 더 들어가겠지?","전설의 모닝빵 장인","폭신폭신 제빵사","빵 동물원 원장"),fr:pt("Encore une petite place ?","Légende de la brioche","Boulanger duveteux","Gardien du zoo"),it:pt("Ce ne sta un altro?","Leggenda del forno","Re dei panini","Custode dello zoo"),de:pt("Eins passt noch, oder?","Brötchenlegende","Meisterbäcker","Zoo-Leitung"),es:pt("¿Cabe uno más?","Leyenda de la panadería","Panadero de nubes","Guardián del zoo"),tr:pt("Bir tane daha sığar mı?","Efsane fırıncı","Pamuk ekmek ustası","Hayvanat bahçesi müdürü"),"zh-CN":pt("还能再挤一只吧？","传说中的面包大师","松软面包师","面包动物园园长"),"pt-BR":pt("Cabe mais um?","Lenda do pãozinho","Padeiro das nuvens","Diretor do zoológico"),ru:pt("Ещё один поместится?","Легенда выпечки","Мастер булочек","Директор зоопарка")},uc={ja:["8切れ、ちゃんとあるよ。","伝説のピザ泥棒","つまみ食いの名人","バレバレのつまみ食い犯","こっそり食べて8切れに。端から端へドラッグ","タップで食べる。ドラッグで寄せる","耳から切る。サラミは長押しで動く","端まで引くと切れるよ","ここに置く？","箱を閉じる","切れ","つまみ食い"],en:["Still Eight Slices!","Legendary Pizza Thief","Smooth Snacker","Caught Red-Handed","Sneak a bite. Keep 8 slices. Drag edge to edge","Tap to eat. Drag to hide the gap","Cut from crust. Hold to move toppings","Slice all the way across","Drop it here?","Close box"," slices","Eaten"],ko:["분명 여덟 조각인데?","전설의 피자 도둑","몰래 먹기 달인","딱 걸린 피자 도둑","몰래 먹고 8조각으로! 끝에서 끝까지 드래그","톡 눌러 먹고 드래그해서 붙여요","테두리에서 자르고 토핑은 꾹 눌러요","반대편 끝까지 그어 보세요","여기 둘까요?","상자 닫기","조각","몰래 먹은 양"],fr:["Encore huit parts !","As du chapardage","Petit malin","Pris la main dans le sac","Grignote en douce. Garde 8 parts. Glisse d’un bord à l’autre","Touche pour manger, glisse pour déplacer","Coupe du bord. Appui long sur le salami","Glisse jusqu’au bord","Poser ici ?","Fermer"," parts","Mangé"],it:["Sempre otto fette!","Ladro leggendario","Furbo","Beccato!","Ruba un morso ma lascia 8 fette. Taglia da bordo a bordo","Tocca per mangiare, trascina per spostare","Taglia dal bordo. Tieni il salame","Arriva fino al bordo","Qui?","Chiudi"," fette","Mangiato"],de:["Immer noch acht!","Legendärer Pizzadieb","Profi","Erwischt!","Nasche, aber lass 8 Stücke übrig. Von Rand zu Rand ziehen","Antippen zum Essen, ziehen zum Schieben","Vom Rand schneiden. Salami halten","Bis zum Rand ziehen","Hier?","Zu"," Stücke","Gegessen"],es:["¡Aún hay ocho!","Ladrón de leyenda","Ladrón experto","¡Te pillaron!","Roba un bocado y deja 8 trozos. Desliza de lado a lado","Toca para comer, arrastra para mover","Corta desde el borde. Mantén el salami","Llega hasta el borde","¿Aquí?","Cerrar"," trozos","Comido"],tr:["Hâlâ sekiz dilim!","Pizza efsanesi","Usta","Yakalandın","Gizlice ye ve 8 dilim bırak. Kenardan kenara sürükle","Yemek için dokun, taşımak için sürükle","Kenardan kes. Salamı basılı tut","Kenara kadar kes","Buraya mı?","Kapat"," dilim","Yenen"],"zh-CN":["明明还有八块！","传说中的披萨大盗","偷吃高手","当场被抓","偷吃后还要剩8块。从一边拖到另一边切开","点击偷吃，拖动拼好","从饼边切，长按挪动配料","拖到另一端","放这里？","盖盒","块","偷吃了"],"pt-BR":["Ainda tem oito!","Lenda da pizza","Mestre do furto","Flagra!","Belisque e deixe 8 fatias. Arraste de borda a borda","Toque para comer, arraste para mover","Corte da borda. Segure o salame","Corte até a borda","Aqui?","Fechar"," fatias","Comeu"],ru:["Всё ещё восемь!","Легенда пиццы","Умелец","Попался!","Поешьте тайком, оставьте 8 кусков. Режьте от края до края","Нажмите, чтобы съесть. Тяните кусок","Режьте с края. Зажмите колбасу","Режьте до края","Сюда?","Закрыть"," шт.","Съедено"]};function X0(){const i={};for(const e of Object.keys(uc)){const[t,n,a,r]=uc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const dc={ja:["無加工です。","伝説の釣果盛り師","港の大物ハンター","小アジの名人","頭や尾を外にドラッグして大物に","親指や背景もドラッグで戻せるよ","撮影","一番あやしい所をタップ！","答え合わせ","親指","灯台","手すり","左手","お見通し！","ここが怪しい"],en:["No Filter.","Legendary Fish Faker","Big Catch Artist","Minnow Angler","Drag the head or tail out to grow it","Drag the thumb or scenery back","Snap","Tap the most suspicious spot!","Reveal","Thumb","Lighthouse","Railing","Left hand","Caught!","Giveaway"],ko:["무보정입니다.","전설의 월척 조작가","월척 사냥꾼","전갱이 낚시꾼","머리나 꼬리를 밖으로 당겨 보세요","엄지나 배경도 끌어서 되돌려 보세요","찰칵","가장 수상한 곳을 톡!","정답 보기","엄지","등대","난간","왼손","딱 걸렸다!","수상한 곳"],fr:["Sans retouche.","Pro du trucage","Belle prise","Petit pêcheur","Étire la tête ou la queue","Redresse le pouce ou le décor","Photo","Touche la zone la plus suspecte","Révéler","Pouce","Phare","Rampe","Main","Trouvé !","Indice"],it:["Senza ritocchi.","Re del ritocco","Preda gigante","Pescatore","Trascina il muso o la coda","Sistema il pollice o lo sfondo","Scatta","Tocca il punto più sospetto","Svela","Pollice","Faro","Barra","Mano","Beccato!","Indizio"],de:["Ohne Filter.","Meister der Tricks","Großer Fang","Angler","Ziehe an Kopf oder Schwanz","Zieh Daumen oder Kulisse zurück","Foto","Tippe auf die auffälligste Stelle","Zeigen","Daumen","Turm","Geländer","Hand","Erwischt!","Indiz"],es:["Sin retoques.","Leyenda del retoque","Gran captura","Pescador","Estira la cabeza o la cola","Arrastra el pulgar o el fondo","Foto","Toca lo más sospechoso","Revelar","Pulgar","Faro","Baranda","Mano","¡Bien!","Pista"],tr:["Filtresiz.","Efsane Düzenleyici","Büyük Balık","Balıkçı","Başı veya kuyruğu çek","Başparmağı veya arka planı düzelt","Çek","En şüpheli yere dokun","Göster","Parmak","Fener","Korkuluk","El","Bildin!","İpucu"],"zh-CN":["真的没修图。","传说中的钓鱼大师","巨物猎手","小鱼钓手","向外拖鱼头或鱼尾，把鱼变大","拖动拇指或背景也可以修复","拍照","点一下最可疑的地方！","看答案","拇指","灯塔","栏杆","左手","答对了！","破绽"],"pt-BR":["Sem filtro.","Lenda da Edição","Grande Pesca","Pescador","Puxe a cabeça ou a cauda","Ajuste o polegar ou o fundo","Foto","Toque no ponto mais suspeito","Revelar","Polegar","Farol","Grade","Mão","Acertou!","Pista"],ru:["Без фильтров.","Легенда ретуши","Крупный улов","Рыболов","Тяни рыбу за голову или хвост","Поправь палец или фон","Снять","Где подвох? Коснись экрана","Ответ","Палец","Маяк","Перила","Рука","Верно!","Улика"]};function K0(){const i={};for(const e of Object.keys(dc)){const[t,n,a,r]=dc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const hc={ja:["月、もうちょい右。","伝説の月撮り師","波待ちの写真家","浜辺の見習い","月をドラッグして、ハートの中へ","海までついてきた！","撮影","ハートに満月","主役は漁船でした","波ごと一枚","海辺の記念写真","海をなぞると、船も動くよ"],en:["Moon, a Little Right!","Legendary Moon Catcher","Tide Photographer","Beach Rookie","Drag the moon into the heart","Here comes the sea!","Snap","A moon full of love","Photobombed by a boat!","Caught a wave","A night by the sea","Swipe the sea to move the boat"],ko:["달아, 조금만 오른쪽으로!","전설의 달빛 사진사","파도 사진가","바닷가 초보","달을 드래그해 하트 안에 넣어 봐요","바다까지 따라오네!","촬영","하트 속 보름달","주인공은 어선이었다","파도까지 한 컷","바닷가 기념사진","바다를 쓸면 배도 움직여요"],fr:["Lune, un peu à droite !","Légende lunaire","Photographe des marées","Débutant","Glisse la lune dans le cœur","La mer suit !","Photo","Pleine lune au cœur","La vedette, un bateau !","Sur la vague","Nuit en mer","Fais glisser la mer pour bouger le bateau"],it:["Luna, più a destra!","Leggenda lunare","Fotografo di mare","Principiante","Trascina la luna nel cuore","Arriva il mare!","Foto","Luna nel cuore","Una barca in foto!","Sulla cresta","Notte al mare","Scorri sul mare per muovere la barca"],de:["Mond, weiter rechts!","Mondlegende","Wellenfotograf","Strandneuling","Zieh den Mond ins Herz","Das Meer kommt!","Foto","Mond im Herzen","Das Boot im Bild!","Auf der Welle","Nacht am Meer","Wisch übers Meer, um das Boot zu bewegen"],es:["Luna, ¡a la derecha!","Leyenda lunar","Fotógrafo de mareas","Novato","Arrastra la luna al corazón","¡Viene el mar!","Foto","Luna en el corazón","¡Se coló un barco!","Sobre la ola","Noche en el mar","Desliza el mar para mover el barco"],tr:["Ay, biraz sağa!","Ay efsanesi","Dalga fotoğrafçısı","Acemi","Ayı kalbe sürükle","Deniz de geliyor!","Fotoğraf","Kalpteki ay","Tekne de karede!","Dalga anı","Deniz kıyısı","Tekne için denizi kaydır"],"zh-CN":["月亮，再往右一点！","传说中的拍月大师","追浪摄影师","海边学徒","拖动月亮，放进爱心里","海水也跟来了！","拍照","爱心里的满月","渔船抢镜！","抓拍浪花","海滨留念","划动海面，船也会跟着动"],"pt-BR":["Lua, mais à direita!","Lenda lunar","Fotógrafo de marés","Novato","Arraste a lua para o coração","Lá vem o mar!","Foto","Lua no coração","Um barco roubou a cena!","Na onda","Noite à beira-mar","Deslize no mar para mover o barco"],ru:["Луна, чуть правее!","Легенда Луны","Фотограф приливов","Новичок","Перетащите луну в сердце","А вот и волна!","Снять","Луна в сердце","Лодка попала в кадр!","На гребне","Ночь у моря","Проведи по морю, чтобы сдвинуть лодку"]};function Y0(){const i={};for(const e of Object.keys(hc)){const[t,n,a,r]=hc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const uu={ja:{title:"マシュマロ、うまくやける？",ranks:["伝説のマシュマロ焼き師","こんがり職人","焚き火の見習い"],finish:"焼き上がり",turn:"串を回す",hint:"ドラッグで移動",shake:"左右にサッと振って火を消そう",extinguished:"消えた！",split:"割って中を見てみよう"},en:{title:"Can You Toast It Golden All Over?",ranks:["Legendary Marshmallow Roaster","Golden Toast Artisan","Campfire Apprentice"],finish:"Done toasting",turn:"Turn skewer",hint:"Drag to move the skewer.",shake:"Shake side to side to put it out!",extinguished:"Flame’s out!",split:"Let’s see the middle."},fr:{title:"Une guimauve dorée de tous les côtés ?",ranks:["Légende de la guimauve grillée","Artisan du doré","Apprenti du feu de camp"],finish:"C’est grillé",turn:"Tourner",hint:"Glisse pour déplacer la brochette.",shake:"Secoue de gauche à droite !",extinguished:"Flamme éteinte !",split:"Voyons l’intérieur."},it:{title:"Un marshmallow dorato da ogni lato?",ranks:["Maestro dei marshmallow","Artigiano della doratura","Apprendista del falò"],finish:"È pronto",turn:"Gira",hint:"Trascina per muovere lo spiedo.",shake:"Scuoti da un lato all’altro!",extinguished:"Fiamma spenta!",split:"Vediamo com’è dentro."},de:{title:"Wird dein Marshmallow rundum goldbraun?",ranks:["Marshmallow-Meister","Goldbraun-Profi","Lagerfeuer-Lehrling"],finish:"Fertig geröstet",turn:"Spieß drehen",hint:"Ziehe, um den Spieß zu bewegen.",shake:"Zum Löschen hin und her schütteln!",extinguished:"Flamme aus!",split:"Schauen wir hinein."},es:{title:"¿Puedes dorar una nube por todos lados?",ranks:["Leyenda de las nubes tostadas","Maestro del dorado","Aprendiz de fogata"],finish:"Ya está tostada",turn:"Girar",hint:"Arrastra para mover el pincho.",shake:"¡Sacude de lado a lado para apagarla!",extinguished:"¡Se apagó!",split:"Veamos el interior."},tr:{title:"Marshmallow’un her yanı kızaracak mı?",ranks:["Efsane Marshmallow Ustası","Altın Kızartma Ustası","Kamp Ateşi Çırağı"],finish:"Kızartmayı bitir",turn:"Şişi çevir",hint:"Şişi sürükleyerek hareket ettir.",shake:"Söndürmek için sağa sola salla!",extinguished:"Alev söndü!",split:"İçine bakalım."},"zh-CN":{title:"棉花糖能烤得四面金黄吗？",ranks:["传奇棉花糖烤手","金黄烤制师","篝火学徒"],finish:"烤好了",turn:"转动竹签",hint:"拖动竹签调整位置",shake:"左右快速晃动，把火甩灭！",extinguished:"火灭了！",split:"掰开看看里面"},ko:{title:"마시멜로를 골고루 노릇하게 구울 수 있을까?",ranks:["전설의 마시멜로 장인","노릇노릇 굽기 달인","모닥불 수습생"],finish:"다 구웠어요",turn:"꼬치 돌리기",hint:"드래그해서 꼬치를 옮겨요.",shake:"좌우로 재빨리 흔들어 불을 꺼요!",extinguished:"불이 꺼졌어요!",split:"반으로 갈라 속을 봐요."},"pt-BR":{title:"Dá para dourar todo o marshmallow?",ranks:["Lenda do Marshmallow","Mestre do Dourado","Aprendiz de Fogueira"],finish:"Está pronto",turn:"Girar espeto",hint:"Arraste para mover o espeto.",shake:"Sacuda de um lado para o outro!",extinguished:"Apagou!",split:"Vamos ver por dentro."},ru:{title:"Сможешь подрумянить маршмеллоу со всех сторон?",ranks:["Легендарный мастер маршмеллоу","Мастер золотистой корочки","Ученик у костра"],finish:"Готово",turn:"Повернуть",hint:"Перетаскивайте шпажку пальцем.",shake:"Быстро качните шпажку из стороны в сторону!",extinguished:"Огонь погас!",split:"Посмотрим, что внутри."}},Z0={ja:{title:"お好み焼き、でかくしすぎた。",ranks:["伝説の大返し職人","鉄板の名人","屋台の見習い"],hints:["おたまを外に滑らせて、生地を好きな形に","両側のヘラを片方ずつ、生地の下に差し込もう","軽く持ち上げて、奥にシュッと払う","着地は……？","ソースの刷毛で好きなところを塗ろう","指でマヨを描いて仕上げよう"],buttons:["ヘラを差す","持ち上げる","差し直す","マヨをかける","いただきます"],shapes:["丸ごと一枚","二つ折り","まっぷたつ"]},en:{title:"I Made It Too Big to Flip",ranks:["Legendary Griddle Flipper","Griddle Ace","Food Stall Rookie"],hints:["Sweep the ladle outward to shape your pancake.","Slide each spatula under the pancake, one at a time.","Lift gently, then flick toward the far edge.","Will it land?","Brush the pancake with brown sauce.","Draw your own mayonnaise pattern."],buttons:["Get the spatulas","Lift it","Adjust spatulas","Add mayo","Serve it"],shapes:["One piece","Folded over","Split in two"]},fr:{title:"Trop grande pour la retourner ?",ranks:["Légende de la spatule","As de la plaque","Apprenti du stand"],hints:["Étale la pâte vers les bords avec la louche.","Glisse les spatules sous la galette, une à une.","Soulève puis donne un coup vers le fond.","Va-t-elle bien retomber ?","Badigeonne la galette de sauce.","Dessine avec la mayonnaise."],buttons:["Prendre les spatules","Soulever","Replacer","Ajouter la mayo","Servir"],shapes:["D’un seul morceau","Pliée en deux","En deux morceaux"]},it:{title:"Troppo grande da girare?",ranks:["Leggenda della piastra","Asso della spatola","Apprendista al chiosco"],hints:["Stendi la pastella verso i bordi con il mestolo.","Infila le spatole sotto la frittella, una alla volta.","Solleva, poi dai un colpo verso il fondo.","Come atterrerà?","Spennella la salsa sulla frittella.","Disegna con la maionese."],buttons:["Prendi le spatole","Solleva","Ripiazza","Aggiungi maionese","Servi"],shapes:["Tutta intera","Piegata in due","In due pezzi"]},de:{title:"Zu groß zum Wenden?",ranks:["Legende am Teppan","Wendeprofi","Imbisslehrling"],hints:["Streiche den Teig mit der Kelle nach außen.","Schiebe beide Wender einzeln unter den Fladen.","Hebe ihn an und schnippe ihn nach hinten.","Wie landet er wohl?","Bestreiche den Fladen mit Sauce.","Male mit Mayonnaise."],buttons:["Wender nehmen","Anheben","Neu ansetzen","Mayo dazu","Servieren"],shapes:["Am Stück","Zusammengeklappt","Zweigeteilt"]},es:{title:"¿Demasiado grande para voltearla?",ranks:["Leyenda de la plancha","As de la espátula","Aprendiz del puesto"],hints:["Extiende la masa hacia fuera con el cucharón.","Mete las dos espátulas debajo, una a una.","Levanta y desliza rápido hacia el fondo.","¿Cómo caerá?","Pinta la tortita con salsa.","Dibuja con la mayonesa."],buttons:["Tomar espátulas","Levantar","Recolocar","Añadir mayonesa","Servir"],shapes:["De una pieza","Doblada","Partida en dos"]},tr:{title:"Çevirmek için fazla mı büyük?",ranks:["Efsane Izgara Ustası","Spatula Ustası","Tezgâh Çırağı"],hints:["Hamuru kepçeyle dışa doğru yay.","Spatulaları birer birer altına kaydır.","Hafifçe kaldırıp ileri doğru savur.","Nasıl düşecek?","Üzerine sos sür.","Mayonezle desen çiz."],buttons:["Spatulaları al","Kaldır","Yeniden yerleştir","Mayonez ekle","Servis et"],shapes:["Tek parça","Katlandı","İkiye ayrıldı"]},"zh-CN":{title:"大阪烧，摊得太大了。",ranks:["传说中的翻饼大师","铁板高手","小摊学徒"],hints:["用勺子向外推，摊出喜欢的形状","把两把铲子从两侧分别插进饼底","轻轻抬起，再向前快速一甩","能稳稳落下吗？","用刷子在饼上涂酱汁","用蛋黄酱画出喜欢的花纹"],buttons:["拿起铲子","抬起来","调整铲子","挤蛋黄酱","上菜"],shapes:["完整一张","对折了","裂成两半"]},ko:{title:"오코노미야키를 너무 크게 부쳤다",ranks:["전설의 뒤집기 장인","철판의 달인","포장마차 견습생"],hints:["국자로 반죽을 바깥쪽으로 펴 보세요.","뒤집개를 하나씩 양옆에서 밀어 넣으세요.","살짝 들어 올렸다가 앞으로 휙 밀어 보세요.","잘 착지할까요?","솔로 소스를 발라 보세요.","마요네즈로 그림을 그려 보세요."],buttons:["뒤집개 잡기","들어 올리기","다시 끼우기","마요네즈 뿌리기","완성"],shapes:["통째로 한 장","반으로 접힘","두 동강"]},"pt-BR":{title:"Grande demais para virar?",ranks:["Lenda da Chapa","Mestre da Espátula","Aprendiz da Barraca"],hints:["Espalhe a massa para fora com a concha.","Encaixe uma espátula de cada lado, uma por vez.","Levante e dê um toque rápido para a frente.","Como vai cair?","Pincele o molho na panqueca.","Desenhe com maionese."],buttons:["Pegar espátulas","Levantar","Reposicionar","Colocar maionese","Servir"],shapes:["Inteira","Dobrada","Em dois pedaços"]},ru:{title:"Слишком большой, чтобы перевернуть?",ranks:["Легенда гриля","Мастер лопатки","Ученик повара"],hints:["Распредели тесто половником от центра к краям.","Подведи лопатки под блин по очереди.","Приподними и резко толкни к дальнему краю.","Как он приземлится?","Смажь блин соусом.","Нарисуй узор майонезом."],buttons:["Взять лопатки","Приподнять","Поправить","Добавить майонез","Подать"],shapes:["Целый","Сложился пополам","В двух частях"]}},J0={ja:{title:"テーブルクロス、抜けるよね？",ranks:["伝説のクロス引き師","食卓の手品師","見習いウェイター"],arrange:"棚から食器を並べよう。お皿の上にも重ねられるよ",arm:"布を引く",pull:"手前の布をつかんで、サッと引いて離そう",watch:"グラスが止まるまで……",saved:"残った食器"},en:{title:"Can You Pull the Tablecloth?",ranks:["Legendary Tablecloth Magician","Tableside Illusionist","Apprentice Waiter"],arrange:"Set the table from the shelf. Try stacking the dishes.",arm:"Pull the cloth",pull:"Grab the front hem, swipe out and release.",watch:"Wait for the last glass…",saved:"Still standing"},fr:{title:"Tu retires la nappe ?",ranks:["Légende du tour de nappe","Magicien de la table","Apprenti serveur"],arrange:"Prends la vaisselle sur l’étagère. Tu peux l’empiler.",arm:"Tirer la nappe",pull:"Saisis le bord, tire vers toi et lâche.",watch:"Le dernier verre oscille…",saved:"Encore debout"},it:{title:"Riesci a sfilare la tovaglia?",ranks:["Leggenda della tovaglia","Prestigiatore a tavola","Cameriere apprendista"],arrange:"Apparecchia dallo scaffale. Puoi impilare le stoviglie.",arm:"Sfila la tovaglia",pull:"Afferra il bordo, tira verso di te e lascia.",watch:"Occhio all’ultimo bicchiere…",saved:"Ancora in piedi"},de:{title:"Kriegst du die Tischdecke raus?",ranks:["Legende des Tischdeckentricks","Tischzauberer","Kellnerlehrling"],arrange:"Deck den Tisch vom Regal aus. Du kannst Geschirr stapeln.",arm:"Tuch ziehen",pull:"Greif den vorderen Saum, zieh und lass los.",watch:"Das letzte Glas wackelt noch…",saved:"Stehen geblieben"},es:{title:"¿Puedes sacar el mantel?",ranks:["Leyenda del mantel","Ilusionista de mesa","Aprendiz de camarero"],arrange:"Pon la mesa desde el estante. Puedes apilar la vajilla.",arm:"Tirar del mantel",pull:"Agarra el borde, tira hacia ti y suelta.",watch:"Esa última copa…",saved:"Siguen en pie"},tr:{title:"Masa örtüsünü çekebilir misin?",ranks:["Efsane Örtü Sihirbazı","Masa Sihirbazı","Çırak Garson"],arrange:"Raftan eşya alıp masayı kur. Tabakları üst üste koyabilirsin.",arm:"Örtüyü çek",pull:"Ön kenarı tut, kendine doğru çek ve bırak.",watch:"Son bardak hâlâ sallanıyor…",saved:"Ayakta kalan"},"zh-CN":{title:"能把桌布抽出来吗？",ranks:["传说中的抽桌布大师","餐桌魔术师","见习服务员"],arrange:"从架子上取餐具摆桌，也可以叠在盘子上。",arm:"抽桌布",pull:"抓住前面的布边，向外一抽再松手。",watch:"最后一个杯子还在晃……",saved:"站稳的餐具"},ko:{title:"식탁보, 뺄 수 있지?",ranks:["전설의 식탁보 마술사","식탁의 마술사","견습 웨이터"],arrange:"선반의 식기를 놓아 보세요. 접시 위에 쌓을 수도 있어요.",arm:"식탁보 당기기",pull:"앞쪽 끝을 잡고 몸 쪽으로 휙 당겨 놓으세요.",watch:"마지막 잔이 멈출 때까지…",saved:"남은 식기"},"pt-BR":{title:"Consegue puxar a toalha?",ranks:["Lenda do Truque da Toalha","Ilusionista da Mesa","Aprendiz de Garçom"],arrange:"Ponha a mesa com a louça da prateleira. Dá para empilhar.",arm:"Puxar a toalha",pull:"Segure a borda, puxe para você e solte.",watch:"O último copo ainda balança…",saved:"Ainda de pé"},ru:{title:"Сможешь выдернуть скатерть?",ranks:["Легенда трюка со скатертью","Застольный фокусник","Официант-ученик"],arrange:"Накрой стол посудой с полки. Её можно ставить друг на друга.",arm:"Потянуть скатерть",pull:"Схвати ближний край, потяни к себе и отпусти.",watch:"Последний бокал ещё качается…",saved:"Осталось стоять"}},Q0={ja:{title:"そのぬいぐるみ、タグで取れる？",ranks:["伝説のタグ取り師","ぬいぐるみ救出職人","クレーン見習い"],aim:"ドラッグで爪を金色の輪に合わせ、離して下ろす",carry:"アームが落とし口へ戻っています",missed:"空振り！ 次はどの爪を通す？",slipped:"すべった！ 動いたぬいぐるみをもう一度",won:"景品ゲット！",hooked:"タグに爪が通った",gripped:"ボディをつかんだ",finish:"ここで終了",empty:"空振り"},en:{title:"Can You Hook the Plush Tag?",ranks:["Legendary Loop Catcher","Plush Wrangler","Claw Apprentice"],aim:"Drag a claw tip over a gold loop. Release to lower.",carry:"The claw is returning to the chute.",missed:"Missed! Which tip will you line up next?",slipped:"It slipped! Try its new position.",won:"Prize won!",hooked:"Hooked the tag",gripped:"Body grip",finish:"Finish here",empty:"Empty claw"},fr:{title:"Peux-tu attraper la boucle ?",ranks:["Légende du grappin","As des peluches","Apprenti du grappin"],aim:"Glisse une griffe sur un anneau doré, puis relâche.",carry:"La pince revient vers la trappe.",missed:"Raté ! Essaie avec une autre griffe.",slipped:"Elle a glissé ! Retente ta chance.",won:"Peluche gagnée !",hooked:"Boucle accrochée",gripped:"Corps saisi",finish:"Terminer ici",empty:"Pince vide"},it:{title:"Riesci ad agganciare il peluche?",ranks:["Leggenda del gancio","Asso dei peluche","Apprendista della gru"],aim:"Porta un artiglio su un anello dorato e rilascia.",carry:"La pinza sta tornando allo scivolo.",missed:"Mancato! Prova con un altro artiglio.",slipped:"È scivolato! Riprova nella nuova posizione.",won:"Premio vinto!",hooked:"Anello agganciato",gripped:"Presa sul corpo",finish:"Termina qui",empty:"Pinza vuota"},de:{title:"Angelst du das Plüschtier an der Schlaufe?",ranks:["Legende am Greifer","Plüschtier-Profi","Greiferlehrling"],aim:"Zieh eine Greiferspitze über eine goldene Schlaufe. Loslassen!",carry:"Der Greifer fährt zurück zum Ausgabeschacht.",missed:"Daneben! Versuch eine andere Spitze.",slipped:"Abgerutscht! Versuch es an der neuen Stelle.",won:"Preis gewonnen!",hooked:"Schlaufe erwischt",gripped:"Am Körper gepackt",finish:"Beenden",empty:"Leerer Greifer"},es:{title:"¿Puedes enganchar el peluche?",ranks:["Leyenda del gancho","As de los peluches","Aprendiz de grúa"],aim:"Arrastra una punta sobre un aro dorado y suelta.",carry:"La garra vuelve a la salida.",missed:"¡Fallaste! Prueba con otra punta.",slipped:"¡Se resbaló! Prueba donde ha caído.",won:"¡Premio conseguido!",hooked:"Aro enganchado",gripped:"Agarre del cuerpo",finish:"Terminar aquí",empty:"Garra vacía"},tr:{title:"Peluşu halkasından yakalar mısın?",ranks:["Efsane Halka Avcısı","Peluş Ustası","Pençe Çırağı"],aim:"Bir pençe ucunu altın halkanın üstüne sürükleyip bırak.",carry:"Pençe çıkışa dönüyor.",missed:"Iskaladın! Başka bir uçla dene.",slipped:"Kaydı! Yeni konumunda tekrar dene.",won:"Ödülü kazandın!",hooked:"Halka yakalandı",gripped:"Gövdeden tutuldu",finish:"Burada bitir",empty:"Boş pençe"},"zh-CN":{title:"能勾住玩偶的吊环吗？",ranks:["传说中的勾环大师","抓娃娃高手","抓娃娃学徒"],aim:"拖动爪尖对准金色吊环，松手下爪。",carry:"机械爪正在返回出口。",missed:"抓空了！换个爪尖试试？",slipped:"滑掉了！换个角度再来。",won:"抓到玩偶啦！",hooked:"勾住吊环",gripped:"抓住身体",finish:"结束挑战",empty:"抓空了"},ko:{title:"인형을 고리로 뽑을 수 있을까?",ranks:["전설의 고리 낚시꾼","인형뽑기 달인","집게 견습생"],aim:"집게 끝을 금색 고리에 맞추고 손을 떼세요.",carry:"집게가 배출구로 돌아가고 있어요.",missed:"빗나갔어! 다른 집게 끝을 노려볼까요?",slipped:"미끄러졌어! 옮겨 간 자리에서 다시 도전해요.",won:"인형 획득!",hooked:"고리를 걸었어요",gripped:"몸통을 잡았어요",finish:"여기서 마치기",empty:"빈 집게"},"pt-BR":{title:"Pega o bichinho pela alça?",ranks:["Lenda da Garra","Mestre dos Bichinhos","Aprendiz da Garra"],aim:"Arraste uma ponta até a argola dourada e solte.",carry:"A garra está voltando para a saída.",missed:"Errou! Tente outra ponta.",slipped:"Escapou! Tente na nova posição.",won:"Prêmio conquistado!",hooked:"Alça fisgada",gripped:"Pegou pelo corpo",finish:"Terminar aqui",empty:"Garra vazia"},ru:{title:"Подцепишь игрушку за петельку?",ranks:["Легенда ловли за петлю","Мастер мягких игрушек","Ученик крановщика"],aim:"Наведи зубец на золотую петлю и отпусти.",carry:"Клешня возвращается к лотку.",missed:"Мимо! Попробуй другим зубцом.",slipped:"Выскользнула! Попробуй ещё раз.",won:"Приз твой!",hooked:"Зацеп за петлю",gripped:"Захват за туловище",finish:"Закончить",empty:"Пустая клешня"}},ln=(i,e,t,n,a,r,s)=>({title:i,ranks:e,hint:t,shallow:n,deep:a,finish:r,longest:s}),j0={ja:ln("りんごの皮、どこまでつながる？",["伝説のりんご皮むき師","ひと巻きの達人","果物屋の見習い"],"横になぞってりんごを回す。指を上下すると刃の深さが変わるよ","刃が浮いてる。指を少し手前に","深く入った！　少し奥に戻そう","皮を並べる","最長"),en:ln("How Long Can You Peel an Apple?",["Legendary Apple Peeler","Ribbon Artist","Fruit Stand Rookie"],"Swipe sideways to turn the apple. Move up or down to set the blade depth.","The blade is skimming. Pull down a little.","Cutting deep! Ease the blade back up.","Lay out the peel","Longest"),fr:ln("Quelle longueur de pelure ?",["Légende de la pelure","Artiste du ruban","Apprenti fruitier"],"Glisse de côté pour tourner. Monte ou descends pour régler la lame.","La lame effleure la peau. Descends un peu.","Trop profond ! Remonte un peu.","Étaler la pelure","Record"),it:ln("Quanto è lunga la tua buccia?",["Leggenda delle mele","Artista del nastro","Apprendista fruttivendolo"],"Scorri di lato per girare. Muovi il dito in verticale per regolare la lama.","La lama sfiora la buccia. Scendi un po’.","Troppo a fondo! Risali un po’.","Stendi la buccia","Più lunga"),de:ln("Wie lang wird deine Apfelschale?",["Apfelschällegende","Schalenkünstler","Obststandlehrling"],"Wische seitlich zum Drehen. Hoch und runter ändert die Schnitttiefe.","Die Klinge streift die Schale. Zieh etwas nach unten.","Zu tief! Geh etwas nach oben.","Schale auslegen","Längste"),es:ln("¿Cuánto mide tu tira de manzana?",["Leyenda de la manzana","Artista de la espiral","Aprendiz de frutero"],"Desliza de lado para girar. Sube o baja el dedo para ajustar la cuchilla.","La hoja roza la piel. Baja un poco.","¡Muy profundo! Sube un poco.","Extender la piel","Más larga"),tr:ln("Elma kabuğun ne kadar uzun?",["Efsane Elma Soyucu","Şerit Ustası","Manav Çırağı"],"Elmayı çevirmek için yana kaydır. Bıçak derinliği için yukarı ya da aşağı kaydır.","Bıçak yüzeyde. Biraz aşağı çek.","Çok derin! Biraz yukarı çek.","Kabuğu ser","En uzun"),"zh-CN":ln("苹果皮能削多长？",["传说中的削皮大师","果皮艺术家","水果摊学徒"],"左右滑动转苹果，上下滑动调刀深。","刀刃擦过果皮，往下滑一点。","削深了！往上退一点。","摊开果皮","最长"),ko:ln("사과 껍질, 얼마나 길게 깎을까?",["전설의 사과 깎기 장인","껍질 리본 장인","과일 가게 견습생"],"옆으로 밀어 사과를 돌리고 위아래로 칼 깊이를 조절해요.","칼이 떠 있어요. 조금 아래로.","너무 깊어요! 조금 위로.","껍질 펼치기","최장"),"pt-BR":ln("Até onde vai a casca da maçã?",["Lenda da Maçã","Artista da Espiral","Aprendiz de Feira"],"Deslize de lado para girar. Suba ou desça o dedo para ajustar a lâmina.","A lâmina só roçou. Desça um pouco.","Fundo demais! Suba um pouco.","Estender a casca","Mais longa"),ru:ln("Какой длины получится кожура?",["Легенда яблочной кожуры","Мастер спирали","Ученик лавочника"],"Веди вбок, чтобы крутить яблоко. Вверх и вниз — глубина лезвия.","Лезвие скользит сверху. Потяни вниз.","Слишком глубоко! Подними лезвие.","Разложить кожуру","Длина")},cn=(i,e,t,n,a,r,s)=>({title:i,ranks:e,hint:t,wet:n,broken:a,finish:r,caught:s}),$0={ja:cn("金魚すくい、何匹いける？",["伝説の金魚すくい師","縁日の金魚名人","屋台の見習い"],"水を押してポイを沈め、金魚の下で指を離そう","紙がふやけてきた。そっと離そう","ポイが破れた！　お椀に何匹いるかな","お椀を見る","すくった金魚"),en:cn("How Many Goldfish Can You Scoop?",["Legendary Goldfish Scooper","Festival Net Ace","Festival Stall Rookie"],"Press to dip the paper net. Slide under a fish and let go to lift.","The paper is soaking through. Lift gently.","The paper tore! Check your bowl.","See my bowl","Goldfish caught"),fr:cn("Combien de poissons peux-tu attraper ?",["Légende du filet","As de la kermesse","Apprenti du stand"],"Appuie pour plonger le filet. Glisse sous un poisson et relâche.","Le papier se détrempe. Soulève doucement.","Le papier a craqué ! Regarde le bol.","Voir le bol","Poissons pris"),it:cn("Quanti pesci rossi riesci a prendere?",["Leggenda del retino","Asso della sagra","Apprendista dello stand"],"Premi per immergere il retino. Scorri sotto un pesce e rilascia.","La carta è fradicia. Solleva piano.","La carta si è rotta! Guarda nella ciotola.","Guarda la ciotola","Pesci presi"),de:cn("Wie viele Goldfische fängst du?",["Goldfischlegende","Jahrmarktsprofi","Standneuling"],"Drücke, um das Papiernetz einzutauchen. Unter einen Fisch schieben und loslassen.","Das Papier weicht durch. Hebe vorsichtig an.","Das Papier ist gerissen! Schau in die Schale.","Schale ansehen","Gefangene Fische"),es:cn("¿Cuántos peces puedes pescar?",["Leyenda de los peces","As de la feria","Aprendiz de puesto"],"Presiona para hundir la red. Deslízala bajo un pez y suelta.","El papel se está empapando. Levanta con cuidado.","¡Se rompió el papel! Mira el cuenco.","Ver mi cuenco","Peces atrapados"),tr:cn("Kaç Japon balığı yakalarsın?",["Efsane Balık Ustası","Panayır Ustası","Tezgâh Çırağı"],"Ağı batırmak için bas. Balığın altına kaydır ve kaldırmak için bırak.","Kâğıt su çekiyor. Yavaşça kaldır.","Kâğıt yırtıldı! Kâseye bak.","Kâseye bak","Yakalanan balık"),"zh-CN":cn("捞金鱼，能捞几条？",["传说中的捞鱼大师","庙会捞鱼高手","摊位学徒"],"按住让纸网下沉，滑到鱼身下再松手。","纸网湿透了，轻轻提起来。","纸网破了！看看碗里有几条。","看鱼碗","捞到的金鱼"),ko:cn("금붕어 몇 마리나 뜰 수 있을까?",["전설의 금붕어 장인","축제의 뜰채 달인","노점 견습생"],"눌러서 종이 뜰채를 담그고 물고기 밑에서 손을 떼세요.","종이가 젖었어요. 살짝 들어 올려요.","종이가 찢어졌어요! 그릇을 보세요.","그릇 보기","잡은 금붕어"),"pt-BR":cn("Quantos peixinhos você consegue pegar?",["Lenda dos Peixinhos","Ás da Festa","Aprendiz da Barraca"],"Pressione para mergulhar a rede. Deslize sob um peixe e solte.","O papel está encharcando. Levante devagar.","O papel rasgou! Confira a tigela.","Ver minha tigela","Peixes pegos"),ru:cn("Сколько золотых рыбок поймаешь?",["Легенда золотых рыбок","Мастер сачка","Новичок ярмарки"],"Нажми, чтобы опустить сачок. Подведи под рыбку и отпусти.","Бумага размокает. Поднимай осторожно.","Бумага порвалась! Загляни в миску.","Посмотреть улов","Поймано рыбок")};function un(i,e,t,n,a){return{title:i,ranks:e,hints:t,buttons:n,finishes:a}}const ev={ja:un("いちごに、チョコを落としてく。",["伝説のいちご職人","いちごのショコラティエ","見習いショコラティエ"],["いちごをチョコにくぐらせて、くるっとひと回し","手前の色を選んで、いちごに線やナッツをのせよう"],["お皿にのせる","できあがり"],["白チョコ","ルビーチョコ","ピスタチオ"]),en:un("A Strawberry in a Chocolate Bath",["Legendary Berry Dipper","Berry Chocolatier","Apprentice Dipper"],["Dip the berry in the bowl and swirl it through the chocolate.","Pick a topping along the front, then draw on the berry."],["Plate it","Serve"],["White chocolate","Ruby chocolate","Pistachio"]),fr:un("Une fraise au chocolat",["Légende de la fraise","Chocolatier des fraises","Apprenti chocolatier"],["Trempe la fraise et fais-la tourner dans le chocolat.","Choisis un nappage devant toi et décore la fraise."],["Dresser","Servir"],["Chocolat blanc","Chocolat rubis","Pistache"]),it:un("Una fragola nel cioccolato",["Leggenda delle fragole","Cioccolatiere delle fragole","Apprendista cioccolatiere"],["Immergi la fragola e falla girare nel cioccolato.","Scegli un ingrediente in basso e decora la fragola."],["Impiatta","Servi"],["Cioccolato bianco","Cioccolato ruby","Pistacchio"]),de:un("Erdbeere im Schokobad",["Legendäre Erdbeerkunst","Erdbeer-Chocolatier","Pralinenlehrling"],["Tauche die Erdbeere ein und ziehe Kreise in der Schokolade.","Wähle vorne eine Zutat und verziere die Erdbeere."],["Anrichten","Servieren"],["Weiße Schokolade","Rubinschokolade","Pistazie"]),es:un("Una fresa bañada en chocolate",["Leyenda de las fresas","Chocolatero de fresas","Aprendiz de chocolatero"],["Sumerge la fresa y gírala dentro del chocolate.","Elige un adorno de la fila inferior y decora la fresa."],["Emplatar","Servir"],["Chocolate blanco","Chocolate rubí","Pistacho"]),tr:un("Çikolataya Batırılmış Çilek",["Efsane Çilek Ustası","Çilek Çikolatacısı","Çikolatacı Çırağı"],["Çileği kaseye batırıp çikolatada döndür.","Önden bir süs seçip çileğin üzerine çiz."],["Tabağa al","Servis et"],["Beyaz çikolata","Yakut çikolata","Antep fıstığı"]),"zh-CN":un("给草莓淋上巧克力",["传奇草莓巧匠","草莓巧克力师","巧克力学徒"],["把草莓浸进巧克力里，轻轻打个圈。","选下方的配料，在草莓上画出花纹。"],["装盘","完成"],["白巧克力","红宝石巧克力","开心果"]),ko:un("딸기에 초콜릿을 입혀요",["전설의 딸기 장인","딸기 쇼콜라티에","견습 쇼콜라티에"],["딸기를 초콜릿에 담그고 빙글 돌려 보세요.","아래에서 토핑을 골라 딸기를 꾸며 보세요."],["접시에 담기","완성"],["화이트초콜릿","루비초콜릿","피스타치오"]),"pt-BR":un("Um morango no banho de chocolate",["Lenda dos morangos","Chocolatier de morangos","Aprendiz de chocolatier"],["Mergulhe o morango e gire no chocolate.","Escolha uma cobertura na frente e decore o morango."],["Empratar","Servir"],["Chocolate branco","Chocolate rubi","Pistache"]),ru:un("Клубника в шоколадной ванне",["Легендарный мастер клубники","Клубничный шоколатье","Ученик шоколатье"],["Окуни ягоду и покружи её в шоколаде.","Выбери посыпку в нижнем ряду и укрась ягоду."],["На тарелку","Подать"],["Белый шоколад","Рубиновый шоколад","Фисташки"])};function dn(i,e,t,n,a){return{title:i,ranks:e,hints:t,buttons:n,shapes:a}}const tv={ja:dn("砂のプリン、きれいに抜ける？",["伝説の砂プリン職人","浜辺の造形師","砂遊び見習い"],["左右の砂をすくって、バケツに落とそう","スコップの背で砂をまんべんなくポンポン","バケツをつかんで、画面の上へそっと引いて","手前の貝や旗を選んで、好きなところに飾ろう"],["砂をならす","ひっくり返す","飾る","できあがり"],["きれいに抜けた","波打つお城","ころんと砂山"]),en:dn("Can You Unmold the Sandcastle?",["Legendary Sand Sculptor","Shoreline Architect","Beach Apprentice"],["Scoop sand from either side and drop it into the pail.","Pat the sand all around with the back of the shovel.","Grab the bucket and slide slowly up the screen.","Choose a shell or flag in front and plant it on the beach."],["Pack the sand","Turn it over","Decorate","Finish"],["Clean mold","Wavy castle","Tumbled dune"]),fr:dn("Le château va-t-il tenir ?",["Légende du sable","Architecte de plage","Apprenti des dunes"],["Prends du sable de chaque côté et verse-le dans le seau.","Tasse partout avec le dos de la pelle.","Attrape le seau et glisse doucement vers le haut.","Choisis devant toi un coquillage ou un drapeau à planter."],["Tasser","Retourner","Décorer","Terminer"],["Moulage net","Château ondulé","Petite dune"]),it:dn("Il castello resterà in piedi?",["Leggenda della sabbia","Architetto di spiaggia","Apprendista delle dune"],["Raccogli la sabbia ai lati e versala nel secchiello.","Compatta tutta la sabbia col dorso della pala.","Afferra il secchio e fallo scorrere lentamente verso l’alto.","Scegli davanti una conchiglia o una bandiera e posizionala."],["Compatta","Capovolgi","Decora","Fine"],["Stampo perfetto","Castello ondulato","Duna crollata"]),de:dn("Hält die Sandburg?",["Sandburgenlegende","Strandbaumeister","Sandburgenlehrling"],["Schaufle Sand von den Seiten in den Eimer.","Klopfe den Sand rundherum mit dem Schaufelrücken fest.","Ziehe den Eimer langsam zum oberen Bildschirmrand.","Wähle vorne eine Muschel oder Fahne und platziere sie."],["Sand festklopfen","Umdrehen","Verzieren","Fertig"],["Saubere Form","Wellige Burg","Kleine Düne"]),es:dn("¿Aguantará el castillo de arena?",["Leyenda de la arena","Arquitecto de playa","Aprendiz de las dunas"],["Recoge arena de los lados y échala en el cubo.","Compacta toda la arena con el dorso de la pala.","Agarra el cubo y deslízalo despacio hacia arriba.","Elige una concha o bandera delante y colócala."],["Compactar","Voltear","Decorar","Terminar"],["Molde limpio","Castillo ondulado","Duna desmoronada"]),tr:dn("Kum Kalesi Ayakta Kalacak mı?",["Efsane Kum Heykeltıraşı","Kumsal Mimarı","Kum Çırağı"],["İki yandan kum alıp kovaya bırak.","Küreğin arkasıyla her tarafı bastır.","Kovayı tut ve ekranda yavaşça yukarı çek.","Önden bir kabuk veya bayrak seçip kuma yerleştir."],["Kumu sıkıştır","Ters çevir","Süsle","Bitir"],["Düzgün kalıp","Dalgalı kale","Küçük kumul"]),"zh-CN":dn("沙堡能完整脱模吗？",["传奇沙雕大师","海滩建筑师","沙雕学徒"],["从两边铲起沙子，放进桶里。","用铲背把每一处都拍实。","抓住桶，慢慢向屏幕上方提。","选前面的贝壳或小旗，放到喜欢的位置。"],["拍实沙子","翻转","装饰","完成"],["完整脱模","波浪沙堡","小小沙丘"]),ko:dn("모래성, 예쁘게 나올까?",["전설의 모래 조각가","해변의 건축가","모래성 견습생"],["양쪽에서 모래를 떠서 양동이에 넣으세요.","삽 뒷면으로 모래를 골고루 두드리세요.","양동이를 잡고 화면 위쪽으로 천천히 끌어 주세요.","앞쪽의 조개나 깃발을 골라 원하는 자리에 놓으세요."],["모래 다지기","뒤집기","꾸미기","완성"],["깔끔한 모래성","물결 모래성","작은 모래 언덕"]),"pt-BR":dn("O castelo de areia vai ficar em pé?",["Lenda da escultura em areia","Arquiteto da praia","Aprendiz das dunas"],["Pegue areia dos lados e despeje no balde.","Bata por toda parte com as costas da pá.","Segure o balde e arraste devagar para cima.","Escolha uma concha ou bandeira na frente e enfeite."],["Compactar","Virar","Decorar","Concluir"],["Molde perfeito","Castelo ondulado","Duna caída"]),ru:dn("Получится ли вынуть замок?",["Легенда песчаных замков","Пляжный архитектор","Ученик скульптора"],["Зачерпни песок по бокам и высыпь в ведро.","Утрамбуй весь песок тыльной стороной лопатки.","Возьми ведро и медленно потяни вверх по экрану.","Выбери внизу ракушку или флаг и укрась замок."],["Утрамбовать","Перевернуть","Украсить","Готово"],["Чёткая форма","Волнистый замок","Песчаная горка"])};function hn(i,e,t,n,a,r,s,o,c,l){return{title:i,ranks:e,pull:t,catch:n,turn:a,spike:r,big:s,small:o,base:c,missed:l}}const du={ja:hn("けん玉",["伝説のけん玉師","受け技の名手","けん玉見習い"],"押したまま振り上げる","指を滑らせて、皿かけん先で受ける","回す","けん先に刺さった！","大皿に乗った！","小皿に乗った！","中皿に乗った！","玉が落ちた"),en:hn("Kendama",["Kendama Legend","Kendama Ace","Kendama Rookie"],"Hold and flick up","Keep dragging to catch on a cup or spike","Turn","On the spike!","Big cup!","Small cup!","Base cup!","Dropped it"),fr:hn("Kendama",["Légende du kendama","As du kendama","Novice du kendama"],"Maintiens et donne un coup vers le haut","Continue à glisser pour rattraper la boule","Tourner","Sur la pointe !","Grande coupe !","Petite coupe !","Coupe du bas !","Boule tombée"),it:hn("Kendama",["Leggenda del kendama","Asso del kendama","Principiante del kendama"],"Tieni premuto e scatta verso l’alto","Continua a trascinare per prendere la sfera","Ruota","Sulla punta!","Coppa grande!","Coppa piccola!","Coppa di base!","Sfera caduta"),de:hn("Kendama",["Kendama-Legende","Kendama-Ass","Kendama-Neuling"],"Halten und nach oben schnellen","Ziehe weiter, um den Ball zu fangen","Drehen","Auf der Spitze!","Große Schale!","Kleine Schale!","Bodenschale!","Ball gefallen"),es:hn("Kendama",["Leyenda del kendama","As del kendama","Aprendiz de kendama"],"Mantén pulsado y desliza rápido hacia arriba","Sigue arrastrando para atrapar la bola","Girar","¡En la punta!","¡Copa grande!","¡Copa pequeña!","¡Copa inferior!","Se cayó la bola"),tr:hn("Kendama",["Efsane Kendama Ustası","Kendama Ustası","Kendama Çırağı"],"Basılı tut ve hızla yukarı kaydır","Topu yakalamak için sürüklemeye devam et","Döndür","Sivri uca oturdu!","Büyük kupa!","Küçük kupa!","Alt kupa!","Top düştü"),"zh-CN":hn("剑玉",["传奇剑玉师","剑玉高手","剑玉新手"],"按住并快速向上滑动","继续滑动，用皿或剑尖接球","旋转","刺中了剑尖！","接入大皿！","接入小皿！","接入中皿！","球掉了"),ko:hn("켄다마",["전설의 켄다마 장인","켄다마 달인","켄다마 초보"],"누른 채 위로 빠르게 밀기","계속 밀어서 접시나 검끝으로 받기","회전","검끝에 꽂혔다!","큰 접시!","작은 접시!","바닥 접시!","공을 놓쳤다"),"pt-BR":hn("Kendama",["Lenda do kendama","Craque do kendama","Aprendiz do kendama"],"Segure e deslize rápido para cima","Continue arrastando para pegar a bola","Girar","Na ponta!","Copo grande!","Copo pequeno!","Copo da base!","A bola caiu"),ru:hn("Кендама",["Легенда кендамы","Ас кендамы","Новичок кендамы"],"Держи и резко веди вверх","Продолжай вести, чтобы поймать шар","Вращать","На шипе!","Большая чаша!","Малая чаша!","Нижняя чаша!","Шар упал")},hu={ja:{title:"ドミノ、最後まで倒れる？",ranks:["伝説のドミノ設計師","連鎖の名人","ドミノ見習い"],draw:"赤いドミノからドラッグ。障害物をよけてベルまで",push:"最初の1枚を倒す",watch:"最後のベルまで届くかな……",fallen:"倒れたドミノ"},en:{title:"Will Every Domino Fall?",ranks:["Legendary Domino Architect","Chain Reaction Ace","Domino Apprentice"],draw:"Drag from red and go around the walls to the bell",push:"Tip the first tile",watch:"Will it reach the bell?",fallen:"Dominoes toppled"},fr:{title:"Tous les dominos tomberont-ils ?",ranks:["Architecte légendaire des dominos","As des cascades","Apprenti des dominos"],draw:"Pars du domino rouge et contourne les murs jusqu’à la cloche",push:"Pousser le premier domino",watch:"La cloche va-t-elle sonner ?",fallen:"Dominos tombés"},it:{title:"Cadrà anche l’ultimo domino?",ranks:["Architetto leggendario del domino","Asso delle reazioni a catena","Apprendista del domino"],draw:"Trascina dal domino rosso e aggira i muri fino alla campanella",push:"Spingi la prima tessera",watch:"Suonerà la campanella?",fallen:"Tessere cadute"},de:{title:"Fällt auch der letzte Domino?",ranks:["Legendärer Domino-Baumeister","Kettenreaktionsprofi","Domino-Lehrling"],draw:"Zieh vom roten Stein aus um die Wände bis zur Glocke",push:"Ersten Stein anstoßen",watch:"Klingelt die Glocke?",fallen:"Gefallene Steine"},es:{title:"¿Caerá hasta la última ficha?",ranks:["Leyenda del dominó","As de las reacciones en cadena","Aprendiz de dominó"],draw:"Arrastra desde la ficha roja y esquiva los muros hasta la campana",push:"Empujar la primera ficha",watch:"¿Sonará la campana?",fallen:"Fichas caídas"},tr:{title:"Son Domino da Devrilir mi?",ranks:["Efsane Domino Mimarı","Zincirleme Tepki Ustası","Domino Çırağı"],draw:"Kırmızı taştan sürükle, engelleri aşarak zile ulaş",push:"İlk taşı devir",watch:"Zile ulaşacak mı?",fallen:"Devrilen taşlar"},"zh-CN":{title:"多米诺，能倒到最后吗？",ranks:["传奇多米诺设计师","连锁高手","多米诺学徒"],draw:"从红色骨牌开始拖动，绕过挡板排到铃铛",push:"推倒第一张",watch:"能碰响铃铛吗？",fallen:"倒下的骨牌"},ko:{title:"도미노, 끝까지 쓰러질까?",ranks:["전설의 도미노 설계자","연쇄 반응의 달인","도미노 견습생"],draw:"빨간 도미노에서 시작해 벽을 피해 종까지 이어 보세요",push:"첫 도미노 밀기",watch:"마지막 종이 울릴까요?",fallen:"쓰러진 도미노"},"pt-BR":{title:"Até a última peça vai cair?",ranks:["Lenda do dominó","Mestre das reações em cadeia","Aprendiz de dominó"],draw:"Arraste da peça vermelha e contorne as paredes até o sino",push:"Derrubar a primeira peça",watch:"Será que o sino vai tocar?",fallen:"Peças derrubadas"},ru:{title:"Упадёт ли последнее домино?",ranks:["Легендарный архитектор домино","Мастер цепной реакции","Ученик домино"],draw:"Веди от красной костяшки в обход стенок до колокольчика",push:"Толкнуть первую",watch:"Зазвенит ли колокольчик?",fallen:"Упало костяшек"}},nv={ja:["段差ドミノ","赤からドラッグ。坂をつないで金の印とベルへ","金の印"],en:["Downhill Dominoes","Drag from red down the ramps. Hit the gold marks and the bell","Gold marks"],fr:["Dominos en descente","Pars du domino rouge. Suis les rampes vers les marques dorées et la cloche","Marques dorées"],it:["Domino in discesa","Parti dal domino rosso e segui le rampe verso i dischi dorati e la campanella","Dischi dorati"],de:["Domino bergab","Zieh vom roten Stein aus über die Rampen zu den Goldmarken und zur Glocke","Goldmarken"],es:["Dominó cuesta abajo","Arrastra desde la ficha roja por las rampas hasta las marcas doradas y la campana","Marcas doradas"],tr:["Yokuş aşağı domino","Kırmızı taştan başlayıp rampalardan altın işaretlere ve zile uzan","Altın işaretler"],"zh-CN":["下坡骨牌","从红色骨牌开始，沿斜坡连接金色圆标和铃铛","金色圆标"],ko:["계단 도미노","빨간 도미노에서 시작해 경사로를 따라 금색 표식과 종까지 이어 보세요","금색 표식"],"pt-BR":["Dominó ladeira abaixo","Arraste da peça vermelha pelas rampas até as marcas douradas e o sino","Marcas douradas"],ru:["Домино с горки","Веди от красной костяшки по спускам к золотым меткам и колокольчику","Золотые метки"]},iv=Object.fromEntries(Object.entries(nv).map(([i,[e,t,n]])=>[i,{...hu[i],title:e,draw:t,medals:n}])),fu=["tako-turn","cookie-cut","popcorn-catch","paper-glider","shaved-ice","eraser-sumo","sparkler-drop"],fc={ja:["たこ焼き、まん丸に返せる？","クッキー、何枚抜ける？","ポップコーン、全部キャッチできる？","紙飛行機、輪をくぐれる？","かき氷、どこまで盛れる？","消しゴム相撲","線香花火、火玉を落とさずに"],en:["Takoyaki Turn","Cookie Cutter","Catch Every Popcorn?","Paper Plane Through the Hoops?","How High Can You Pile Shaved Ice?","Eraser Sumo","Keep the Sparkler Glowing"],fr:["Retourne les takoyaki","Emporte-pièces","Attrape tout le popcorn","Avion en papier","Glace pilée","Sumo des gommes","Fleur de feu"],it:["Gira i takoyaki","Formine per biscotti","Prendi tutti i popcorn","Aereo di carta","Montagna di ghiaccio","Sumo delle gomme","Scintilla estiva"],de:["Takoyaki wenden","Plätzchen ausstechen","Fang das Popcorn","Papierflieger durch die Ringe","Berg aus Schabeis","Radiergummi-Sumo","Eine Sommerwunderkerze"],es:["Voltea los takoyaki","Corta las galletas","Atrapa las palomitas","Avión de papel","Montaña de hielo raspado","Sumo de gomas","Enciende el verano"],tr:["Takoyakiyi çevir","Kurabiye kalıbı","Patlamış mısırı yakala","Kâğıt uçak","Buz dağı","Silgi sumosu","Yaz kıvılcımı"],"zh-CN":["章鱼烧翻面","饼干模具","接住爆米花","纸飞机穿圆环","刨冰能堆多高？","橡皮相扑","线香花火"],ko:["타코야키 뒤집기","쿠키 모양 찍기","팝콘을 받아라","종이비행기 고리 통과","빙수 쌓기","지우개 스모","여름의 선향불꽃"],"pt-BR":["Vire os takoyakis","Corte os biscoitos","Pegue a pipoca","Avião de papel","Montanha de gelo raspado","Sumô de borrachas","Faísca de verão"],ru:["Переверни такояки","Формочки для печенья","Поймай попкорн","Бумажный самолётик","Гора ледяной стружки","Сумо ластиков","Летняя искра"]},av={ja:[["伝説のたこ焼き職人","屋台の名人","たこ焼き見習い"],["伝説の型抜き職人","生地のやりくり上手","クッキー見習い"],["伝説のポップコーン受け師","ボウルの名人","ポップコーン見習い"],["伝説の紙飛行士","輪くぐりの名人","紙飛行機見習い"],["伝説のかき氷職人","山盛りの名人","かき氷見習い"],["消しゴム相撲の横綱","机上の勝負師","消しゴム新弟子"],["伝説の花火守り","火玉の名手","花火見習い"]],en:[["Takoyaki Legend","Street Stall Ace","Takoyaki Rookie"],["Cookie Cutter Legend","Dough Packing Pro","Baking Rookie"],["Popcorn Legend","Bowl Catch Ace","Popcorn Rookie"],["Paper Flight Legend","Hoop Flying Ace","Glider Rookie"],["Shaved Ice Legend","Mountain Maker","Shaved Ice Rookie"],["Eraser Sumo Champion","Desk Duelist","Eraser Rookie"],["Sparkler Legend","Keeper of the Ember","Sparkler Rookie"]]},rv={fr:["Légende","Virtuose","En apprentissage"],it:["Leggenda","Asso","Apprendista"],de:["Legende","Ass","Neuling"],es:["Leyenda","As","Aprendiz"],tr:["Efsane","Usta","Çaylak"],"zh-CN":["传奇","高手","新手"],ko:["전설","달인","초보"],"pt-BR":["Lenda","Craque","Aprendiz"],ru:["Легенда","Мастер","Новичок"]};function di(i){const e=fu.indexOf(i);function t(n){const a=n==="ja"||n==="en"?av[n][e]:rv[n];return{title:fc[n][e],ranks:a}}return Object.fromEntries(Object.keys(fc).map(n=>[n,t(n)]))}const pu=["snowball-run","cake-thirds","chimney-toss"],pc={ja:[["雪玉、どこまで大きくなる？","伝説の雪だるまさらい","雪山の転がし屋","雪玉見習い"],["ケーキ、ぴったり3等分？","伝説の三等分職人","おやつの分配係","大きいのは僕の分"],["煙突にプレゼント、入る？","伝説の配達サンタ","屋根の上の名投手","サンタ見習い"]],en:[["How Big Can You Roll It?","Snowball Legend","Snow Roller","First Snow"],["Three Equal Slices?","Master of Thirds","Cake Carver","Big Slice for Me"],["Down the Chimney!","Legendary Santa","Rooftop Ace","Santa in Training"]],ko:[["눈덩이, 어디까지 커질까?","전설의 눈사람 수집가","눈 굴리기 고수","첫눈 새내기"],["케이크, 딱 3등분 가능?","전설의 3등분 장인","케이크 나누기 고수","큰 조각은 내 거"],["굴뚝에 선물 넣기","전설의 산타","지붕 위의 명사수","산타 수습생"]],fr:[["Boule de neige géante","Légende des neiges","As de la glisse","Premiers flocons"],["Trois parts égales ?","Maître des tiers","As du gâteau","La grosse part pour moi"],["Cadeaux dans la cheminée","Père Noël légendaire","As des toits","Apprenti du Père Noël"]],it:[["Palla di neve gigante","Leggenda della neve","Asso della neve","Prima neve"],["Tre fette uguali?","Maestro dei terzi","Asso della torta","La più grande è mia"],["Regali nel camino","Babbo Natale leggendario","Asso dei tetti","Babbo Natale alle prime armi"]],de:[["Riesenschneeball","Schneelegende","Schneeprofi","Erster Schnee"],["Drei gleiche Stücke?","Drittelmeister","Tortenprofi","Das größte für mich"],["Ab in den Kamin","Weihnachtslegende","Dachprofi","Weihnachtslehrling"]],es:[["Bola de nieve gigante","Leyenda de la nieve","As de la nieve","Primera nevada"],["¿Tres porciones iguales?","Leyenda de los tercios","As del pastel","La grande para mí"],["Regalos por la chimenea","Papá Noel legendario","As de los tejados","Aprendiz de Papá Noel"]],tr:[["Dev kartopu","Kar efsanesi","Kar ustası","İlk kar"],["Üç eşit dilim mi?","Dilim efsanesi","Pasta ustası","Büyüğü benim"],["Bacaya hediye at","Efsane Noel Baba","Çatı ustası","Acemi Noel Baba"]],"zh-CN":[["雪球能滚多大？","传说中的雪人收藏家","滚球高手","雪球新手"],["蛋糕能平分三份吗？","传说中的三等分大师","切蛋糕高手","大块归我"],["把礼物投进烟囱","传说中的圣诞老人","屋顶神投手","实习圣诞老人"]],"pt-BR":[["Bola de neve gigante","Lenda da neve","Craque da neve","Primeira neve"],["Três fatias iguais?","Mestre das fatias","Craque do bolo","A maior é minha"],["Presentes na chaminé","Papai Noel lendário","Craque dos telhados","Papai Noel aprendiz"]],ru:[["Огромный снежный ком","Снежная легенда","Мастер снега","Первый снег"],["Три равных куска?","Мастер равных долей","Знаток тортов","Большой кусок мне"],["Подарок в дымоход","Легендарный Санта","Снайпер крыш","Санта-стажёр"]]};function vs(i){const e=pu.indexOf(i),t={};for(const n of Object.keys(pc)){const[a,...r]=pc[n][e];t[n]={title:a,ranks:r}}return t}const mc={ja:["前髪、ちょっとだけね","伝説の犬の美容師","街の人気トリマー","見習いトリマー","前髪をドラッグして切ろう","鼻で角度調整。飾りもドラッグ","撮影","前髪のすき間から","切りすぎちゃった","ななめバング","視界良好！"],en:["Just a Little Trim","Legendary Dog Stylist","Top Dog Groomer","Groomer in Training","Drag across the bangs to trim","Drag the nose to tilt, or add clips","Photo","Still hiding","A little too short","Side swept","I can see!"],ko:["앞머리만 살짝!","전설의 애견 미용사","인기 만점 미용사","초보 미용사","앞머리를 드래그해서 잘라 주세요","코를 끌어 각도를 바꾸거나 핀을 꽂아 봐요","사진 찍기","앞머리 사이로 빼꼼","너무 짧아졌어요","사선 앞머리","잘 보여요!"],fr:["Juste la frange","As du toilettage","Pro du toilettage","Apprenti toiletteur","Glisse pour couper la frange","Glisse la truffe pour incliner la tête","Photo","Yeux cachés","Trop court !","En biais","Je vois !"],it:["Solo la frangia","Toelettatore mitico","Maestro di stile","Apprendista","Trascina per tagliare la frangia","Trascina il naso per inclinare la testa","Foto","Occhi nascosti","Troppo corto","Di lato","Ci vedo!"],de:["Nur die Spitzen","Legende im Hundesalon","Hundefrisör-Profi","Azubi im Hundesalon","Zum Schneiden über den Pony ziehen","Zieh an der Nase, um den Kopf zu neigen","Foto","Augen versteckt","Zu kurz!","Schräger Pony","Ich sehe!"],es:["Solo las puntas","Leyenda del peinado","Estilista canino","Aprendiz","Desliza para cortar el flequillo","Arrastra la nariz para ladear la cabeza","Foto","Ojos ocultos","¡Muy corto!","De lado","¡Ya veo!"],tr:["Sadece perçem","Efsane kuaför","Usta kuaför","Çırak","Perçemi kesmek için sürükle","Başı eğmek için burnu sürükle","Fotoğraf","Gözler kapalı","Çok kısa","Yana taralı","Görüyorum!"],"zh-CN":["刘海只剪一点点","传说中的宠物美容师","人气美容师","实习美容师","在刘海上拖动剪发","拖动鼻子让小狗歪头","拍照","还是看不见","剪太短啦","斜刘海","看清啦！"],"pt-BR":["Só as pontinhas","Lenda da tosa","Mestre da tosa","Aprendiz","Arraste para cortar a franja","Arraste o focinho para inclinar a cabeça","Foto","Olhos cobertos","Curto demais","De lado","Já vejo!"],ru:["Только чёлку","Легенда груминга","Мастер груминга","Ученик","Проведи по чёлке, чтобы подстричь","Потяни за нос, чтобы наклонить голову","Фото","Глаза скрыты","Коротковато","Набок","Я вижу!"]};function sv(){const i={};for(const e of Object.keys(mc)){const[t,n,a,r]=mc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const gc={ja:["ケチャップ、出ないんだけど。","伝説のオムライス絵師","洋食屋の画伯","見習い絵師","ドラッグで描こう。野菜も動くよ","詰まったら、指を離す？","撮影","できあがり！","今、出るんかい","お皿もキャンバス","ケチャップたっぷり"],en:["Ketchup, Please Come Out!","Legendary Omelet Artist","Diner Artist","Sauce Rookie","Drag to draw or move the veggies","Stuck. Let go or squeeze?","Photo","Served!","Now it comes out!","Painted the plate, too","Extra ketchup"],ko:["케첩이 안 나오는데?","전설의 오므라이스 화가","경양식집 화가","초보 화가","드래그해서 그리고 채소도 옮겨 봐요","막혔다! 손을 뗄까?","사진 찍기","완성!","왜 지금 나와!","접시까지 캔버스","케첩 듬뿍"],fr:["Le ketchup est coincé !","Artiste de légende","Artiste du bistrot","Apprenti","Glisse pour dessiner ou déplacer les légumes","Ça coince. Lâcher ?","Photo","À table !","Tout d’un coup !","Même sur l’assiette","Extra ketchup"],it:["Il ketchup non esce!","Artista leggendario","Artista del bistrot","Apprendista","Trascina per disegnare o spostare le verdure","Si è bloccato. Lasci?","Foto","A tavola!","Tutto insieme!","Anche sul piatto","Tanto ketchup"],de:["Der Ketchup klemmt!","Legendärer Koch","Küchenkünstler","Lehrling","Zum Malen oder Verschieben ziehen","Verstopft. Loslassen?","Foto","Fertig!","Jetzt kommt alles!","Auch auf dem Teller","Extra Ketchup"],es:["¡No sale el kétchup!","Artista legendario","Artista del café","Aprendiz","Arrastra para dibujar o mover verduras","Se atascó. ¿Sueltas?","Foto","¡Listo!","¡Ahora sí sale!","Hasta en el plato","Mucho kétchup"],tr:["Ketçap akmıyor!","Efsane ressam","Mutfak sanatçısı","Çırak","Çizmek veya sebzeleri taşımak için sürükle","Tıkandı. Bıraksak mı?","Fotoğraf","Hazır!","Şimdi mi aktı!","Tabakta da sanat","Bol ketçap"],"zh-CN":["番茄酱挤不出来！","传说中的蛋包饭画师","餐厅画家","见习画师","拖动画画，也能移动蔬菜","堵住了！要松手吗？","拍照","完成！","偏偏这时喷出来","盘子也是画布","满满番茄酱"],"pt-BR":["O ketchup não sai!","Artista lendário","Artista do café","Aprendiz","Arraste para desenhar ou mover os legumes","Entupiu. Vai soltar?","Foto","Pronto!","Justo agora!","Até no prato","Muito ketchup"],ru:["Кетчуп не идёт!","Легенда кухни","Художник в кафе","Новичок","Рисуйте или двигайте овощи пальцем","Застряло. Отпустить?","Фото","Готово!","Вот и брызнуло!","Даже на тарелке","Много кетчупа"]};function ov(){const i={};for(const e of Object.keys(gc)){const[t,n,a,r]=gc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const vc={ja:["ねこ鍋、何匹入る？","伝説のねこ鍋師","すきまの達人","ねこのお布団係","下の猫を鍋にドラッグして離そう","寝てる子もドラッグで動かせるよ","ここで撮る","鍋の中に @ 匹"],en:["How Many Cats Fit?","Cat Cuddling Legend","Master of Snug Fits","Cat Bed Maker","Drag the cat into the pot and let go","You can move sleeping cats too","Take photo","Cats in the pot · @"],ko:["냄비에 고양이 몇 마리?","전설의 고양이 집사","빈틈의 달인","고양이 이불 담당","아래 고양이를 냄비로 끌어다 놓으세요","자는 고양이도 옮길 수 있어요","사진 찍기","냄비 안에 @마리"],fr:["Ça rentre, les chats ?","Légende des câlins","As du rangement","Gardien des chats","Glisse le chat dans le plat et lâche","Tu peux déplacer les chats endormis","Photo","Chats dans le plat · @"],it:["Quanti gatti ci stanno?","Leggenda delle fusa","Asso degli incastri","Gattaro","Trascina il gatto nella pentola e lascia","Puoi spostare anche chi dorme","Scatta","Gatti nella pentola · @"],de:["Wie viele Katzen passen?","Kuschellegende","Platzwunder","Katzenhüter","Zieh die Katze in den Topf und lass los","Du kannst schlafende Katzen bewegen","Foto","Katzen im Topf · @"],es:["¿Cuántos gatos caben?","Leyenda de los mimos","As del espacio","Cuidador de gatos","Arrastra el gato a la olla y suéltalo","Puedes mover a los que duermen","Foto","Gatos en la olla · @"],tr:["Kaç kedi sığar?","Mırıltı efsanesi","Yer açma ustası","Kedi bakıcısı","Kediyi tencereye sürükleyip bırak","Uyuyanları da taşıyabilirsin","Fotoğraf","Tencerede @ kedi"],"zh-CN":["猫锅能装几只？","传说中的猫锅大师","空间达人","猫咪饲养员","把下方的猫咪拖到锅里松手","睡着的小猫也能移动哦","拍照","锅里有 @ 只猫"],"pt-BR":["Quantos gatos cabem?","Lenda do ronrom","Mestre do espaço","Babá de gatos","Arraste o gato até a panela e solte","Pode mover os que estão dormindo","Tirar foto","Gatos na panela · @"],ru:["Сколько котов влезет?","Легенда мурчания","Мастер уюта","Няня котов","Перетащи котика в горшок и отпусти","Спящих тоже можно двигать","Снять","Котов в горшке · @"]};function lv(){const i={};for(const e of Object.keys(vc)){const[t,n,a,r]=vc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const xc={ja:["ペンギンカーリング","伝説の氷上滑走師","氷の読み手","ひよっこスイーパー","赤い子を的へドラッグして離そう","左右にこすると、もっと滑るよ","的の中に赤い子 @ 羽","次の赤い子も的の中へ"],en:["Penguin Curling","Ice Rink Legend","Master Sweeper","Rookie on Ice","Drag the red penguin toward the rings and release","Rub side to side to slide farther","@ reds in the rings","Slide the next red into the rings"],ko:["펭귄 컬링","전설의 빙판술사","얼음판의 달인","초보 스위퍼","빨간 펭귄을 표적 쪽으로 밀고 놓으세요","좌우로 문지르면 더 멀리 가요","표적 안의 빨간 펭귄 @마리","다음 빨간 펭귄도 원 안으로 밀어 보세요"],fr:["Curling des manchots","Légende de la glace","As du balayage","Petit manchot","Glisse le rouge vers la cible et lâche","Frotte de gauche à droite pour aller plus loin","@ rouges dans la cible","Fais glisser le rouge suivant dans la cible"],de:["Pinguin-Curling","Eislegende","Wischprofi","Küken auf Eis","Zieh den Roten zum Ziel und lass los","Wische hin und her für mehr Schwung","Rot im Ziel · @","Schieb den nächsten Roten ins Ziel"],it:["Curling dei pinguini","Leggenda del ghiaccio","Asso della scopa","Principiante","Trascina il rosso verso il centro e lascia","Strofina a destra e sinistra per andare oltre","Rossi a bersaglio · @","Spingi il prossimo rosso nei cerchi"],es:["Curling de pingüinos","Leyenda del hielo","As de la escoba","Polluelo","Arrastra el rojo hacia el blanco y suelta","Frota de lado a lado para llegar más lejos","Rojos en la diana · @","Lanza otro rojo a los círculos"],tr:["Penguen Körlingi","Buz Efsanesi","Süpürge Ustası","Acemi Penguen","Kırmızı pengueni hedefe sürükle ve bırak","Daha uzağa kaymak için sağa sola sürt","Hedefte @ kırmızı","Sıradaki kırmızıyı halkaya kaydır"],"zh-CN":["企鹅冰壶","传说中的冰上大师","扫冰高手","冰上新手","向靶心拖动红企鹅，松手发射","左右擦冰，滑得更远","圈内有 @ 只红企鹅","把下一只红企鹅也送进圈里"],"pt-BR":["Curling de pinguins","Lenda do gelo","Mestre da vassoura","Novato no gelo","Arraste o vermelho até o alvo e solte","Esfregue de lado a lado para ir mais longe","Vermelhos no alvo · @","Deslize o próximo vermelho até o alvo"],ru:["Кёрлинг пингвинов","Легенда льда","Мастер щётки","Птенец","Тяни красного к мишени и отпусти","Три лёд из стороны в сторону для разгона","Красных в круге · @","Отправь следующего красного в круг"]};function cv(){const i={};for(const e of Object.keys(xc)){const[t,n,a,r]=xc[e];i[e]={title:t,ranks:[n,a,r]}}return i}const Ac={ja:["だるま、上だけ残せる？","伝説のだるま落とし師","木槌の達人","だるま転がし師","抜きたい段を横にドラッグして離そう","上下で高さを調整。離すと打つよ","抜いた段"],en:["Keep Daruma Standing","Daruma Legend","Mallet Maestro","Daruma Tumbler","Drag a block sideways and let go","Aim up or down. Release to strike.","Blocks out"],ko:["다루마만 남길 수 있어?","전설의 다루마 장인","나무망치의 달인","다루마 굴리기 선수","뺄 블록을 옆으로 드래그하고 놓으세요","높이를 맞추고 놓으면 쳐요","빼낸 블록"],fr:["Debout, Daruma !","As du Daruma","Maître du maillet","Roi des roulades","Tire un bloc sur le côté et lâche","Ajuste la hauteur et lâche pour frapper","Blocs retirés"],it:["Daruma in piedi","Leggenda Daruma","Maestro del martello","Acrobata","Trascina un blocco di lato e lascia","Regola l’altezza e lascia per colpire","Blocchi tolti"],de:["Bleib stehen, Daruma!","Daruma-Legende","Hammerprofi","Purzelmeister","Zieh einen Block zur Seite und lass los","Höhe wählen, zum Schlagen loslassen","Entfernt"],es:["¡De pie, Daruma!","Leyenda del Daruma","As del mazo","Acróbata","Arrastra un bloque de lado y suelta","Ajusta la altura y suelta para golpear","Bloques fuera"],tr:["Düşme Daruma!","Daruma efsanesi","Tokmak ustası","Yuvarlanma ustası","Bir bloğu yana sürükle ve bırak","Yüksekliği ayarla ve vurmak için bırak","Çıkan bloklar"],"zh-CN":["只留下达摩？","传说中的达摩大师","木槌高手","达摩翻滚家","横向拖动想打出的木块再松手","上下调整高度，松手敲击","击出的木块"],"pt-BR":["Fique de pé, Daruma!","Lenda do Daruma","Mestre da marreta","Acrobata","Arraste o bloco para o lado e solte","Ajuste a altura e solte para bater","Blocos retirados"],ru:["Устой, Дарума!","Легенда Дарумы","Мастер молотка","Акробат","Потяни блок вбок и отпусти","Выбери высоту и отпусти, чтобы ударить","Выбито"]};function uv(){const i={};for(const e of Object.keys(Ac)){const[t,n,a,r]=Ac[e];i[e]={title:t,ranks:[n,a,r]}}return i}const _c={ja:["ツリー、倒さず飾れる？","伝説のツリー職人","飾り付けの達人","うっかりサンタ","下の飾りを枝の金の輪までドラッグ","掛けた飾りも動かせるよ","ここで撮る","残った飾り"],en:["Can You Balance the Tree?","Tree Whisperer","Holiday Stylist","Oops, Santa!","Drag an ornament to a gold ring","You can move ornaments you hung, too","Take photo","Still hanging"],ko:["트리, 안 넘어지게 꾸밀 수 있어?","전설의 트리 장인","장식의 달인","덜렁이 산타","아래 장식을 금색 고리까지 드래그하세요","걸어 둔 장식도 옮길 수 있어요","사진 찍기","남은 장식"],fr:["Le sapin tiendra ?","As du sapin","Artiste de Noël","Père Noël distrait","Glisse une déco sur un anneau doré","Tu peux déplacer les décorations","Photo","Décos en place"],it:["L’albero reggerà?","Mago dell’albero","Asso delle feste","Babbo distratto","Trascina un addobbo su un anello dorato","Puoi spostare gli addobbi appesi","Scatta","Addobbi rimasti"],de:["Kippt der Baum?","Baumlegende","Schmuckprofi","Tollpatsch","Zieh den Schmuck an einen goldenen Ring","Du kannst Schmuck auch umhängen","Foto","Am Baum"],es:["¿Se caerá el árbol?","Leyenda del abeto","Artista navideño","Papá Noel torpe","Arrastra un adorno a una anilla dorada","Puedes mover los adornos colgados","Foto","Adornos colgados"],tr:["Ağaç devrilir mi?","Ağaç efsanesi","Süsleme ustası","Sakar Noel Baba","Süsü altın halkaya sürükle","Astığın süsleri de taşıyabilirsin","Fotoğraf","Kalan süsler"],"zh-CN":["圣诞树会倒吗？","传说中的圣诞树大师","装饰达人","迷糊圣诞老人","把下方的挂饰拖到金色圆环上","挂上去的装饰也能移动","拍照","剩余挂饰"],"pt-BR":["A árvore vai cair?","Lenda do Natal","Mestre dos enfeites","Papai Noel distraído","Arraste um enfeite até a argola dourada","Você pode mover os enfeites pendurados","Foto","Enfeites na árvore"],ru:["Ёлка устоит?","Легенда ёлки","Мастер украшений","Рассеянный Дед Мороз","Перетащи игрушку на золотое кольцо","Игрушки можно перевесить","Снимок","Осталось"]};function dv(){const i={};for(const e of Object.keys(_c)){const[t,n,a,r]=_c[e];i[e]={title:t,ranks:[n,a,r]}}return i}const mu={"yobi-tsugi":{localized:V0,color:"#9d411b"},"ebi-sample":{localized:F0,color:"#18433a"},"van-wash":{localized:Aa,color:"#c03d13"},"cheese-pull":{names:["チーズ、どこまで伸ばせる？","How Far Can Cheese Stretch?"],ranks:["伝説のチーズ伸ばし師","とろけるチーズ職人","チーズ見習い","Legendary Cheese Puller","Melted Cheese Artisan","Cheese Apprentice"],color:"#e8ae4f"},"pudding-stack":{names:["プリン、何段のせられる？","How High Can You Stack Puddings?"],ranks:["伝説のプリン積み師","ぷるぷるタワー職人","プリン見習い","Legendary Pudding Stacker","Wobble Tower Builder","Pudding Apprentice"],color:"#f4bd70"},"watermelon-bands":{names:["スイカ、輪ゴムで割れる？","Can Rubber Bands Burst a Watermelon?"],ranks:["伝説のスイカ割り師","輪ゴム職人","スイカ見習い","Legendary Melon Burster","Rubber Band Specialist","Melon Apprentice"],color:"#fba583"},"bubble-inside":{names:["シャボン玉の中に、何個つくれる？","How Many Bubbles Fit Inside a Bubble?"],ranks:["伝説のシャボン玉師","虹色の息吹職人","シャボン玉見習い","Legendary Bubble Blower","Soap Film Artist","Bubble Apprentice"],color:"#d0adf3"},"tape-peel":{names:["梱包テープ、一本ではがせる？","Peel It in One Piece"],ranks:["伝説のテープ剥がし師","梱包の達人","開封見習い","Legendary Tape Peeler","Packing Pro","Peeling Apprentice"],color:"#b58348"},"egg-shell":{names:["卵に落ちた殻、取れる？","Get the Shell Out"],ranks:["伝説の卵殻すくい師","台所の殻取り職人","卵の見習い","Legendary Shell Scooper","Shell-Scooping Pro","Egg Apprentice"],color:"#d48d4c"},"fridge-fit":{names:["満員冷蔵庫","Will It Fit? Fridge"],ranks:["伝説の冷蔵庫詰め師","冷蔵庫の整理職人","棚の見習い","Legendary Fridge Packer","Shelf Organizer","Fridge Apprentice"],color:"#679898"},"needle-thread":{names:["針に糸、通せる？","Thread the Needle"],ranks:["伝説の糸通し師","糸通しの達人","裁縫見習い","Legendary Needle Threader","Threading Pro","Sewing Apprentice"],color:"#c28075"},"tea-tray":{names:["一滴もこぼさず運べる？","Can You Carry the Tea?"],ranks:["伝説のお盆運び師","喫茶の運び職人","給仕見習い","Legendary Tea Carrier","Café Tray Pro","Tea Apprentice"],color:"#b29655"},"marshmallow-roast":{localized:uu,color:"#f6bd73"},"griddle-flip":{localized:Z0,color:"#e8a759"},"cloth-pull":{localized:J0,color:"#f1bcaa"},"tag-crane":{localized:Q0,color:"#e4c197"},"apple-ribbon":{localized:j0,color:"#f2ab8b"},"festival-scoop":{localized:$0,color:"#87dcdd"},"choco-dip":{localized:ev,color:"#f0b9ae"},"tower-sand":{localized:tv,color:"#f1cc92"},"kendama-cup":{localized:du,color:"#efbc87"},"domino-path":{localized:hu,color:"#93e0bf"},"domino-terraces":{localized:iv,color:"#f1c478"},"tako-turn":{localized:di("tako-turn"),color:"#b4503d"},"cookie-cut":{localized:di("cookie-cut"),color:"#92623b"},"popcorn-catch":{localized:di("popcorn-catch"),color:"#a75237"},"paper-glider":{localized:di("paper-glider"),color:"#356e63"},"shaved-ice":{localized:di("shaved-ice"),color:"#a43859"},"eraser-sumo":{localized:di("eraser-sumo"),color:"#405e88"},"sparkler-drop":{localized:di("sparkler-drop"),color:"#9a5126"},"snowball-run":{localized:vs("snowball-run"),color:"#295274"},"cake-thirds":{localized:vs("cake-thirds"),color:"#8d323a"},"chimney-toss":{localized:vs("chimney-toss"),color:"#8d2d31"},"pup-fringe":{localized:sv(),color:"#126363"},"maki-faces":{localized:B0(),color:"#225236"},"panda-commute":{localized:W0,color:"#ae361d"},"floss-bag":{localized:G0(),color:"#a43560"},"curry-dam":{localized:k0,color:"#075955"},"neko-print":{localized:q0,color:"#16442f"},"foam-sip":{localized:z0(),color:"#18513e"},"bun-buddies":{localized:H0,color:"#943d1a"},"pizza-alibi":{localized:X0(),color:"#98291c"},"fish-fib":{localized:K0(),color:"#085669"},"moon-snap":{localized:Y0(),color:"#33386b"},"ketchup-heart":{localized:ov(),color:"#a42b1c"},"cat-nest":{localized:lv(),color:"#186269"},"penguin-curling":{localized:cv(),color:"#165376"},"daruma-strike":{localized:uv(),color:"#9a251c"},"bauble-balance":{localized:dv(),color:"#8c2630"}},hv=Object.keys(mu);function fv(i){return hv.find(e=>e===i)??"tape-peel"}function pv(i,e){const t=mu[i],n=s=>s>=95?0:s>=69?1:2;if("localized"in t){const s=t.localized[e];return{title:s.title,rank:o=>s.ranks[n(o)],color:t.color}}return{title:t.names[e==="ja"?0:1],rank:s=>t.ranks[n(s)+(e==="ja"?0:3)],color:t.color}}const ko={ja:["結果をシェア","画像付きで共有","画像を保存","Xの投稿を開く","共有先でXを選んでください","保存した画像をXの投稿画面で添付できます","画像を準備しています","プレイはこちらから","閉じる"],en:["Share your result","Share with image","Save image","Open X composer","Choose X in the share menu","Attach the saved image in X","Preparing your image","Play here","Close"],fr:["Partager le résultat","Partager avec l’image","Enregistrer l’image","Ouvrir X","Choisis X dans le menu de partage","Ajoute l’image enregistrée dans X","Préparation de l’image","Joue ici","Fermer"],it:["Condividi il risultato","Condividi con immagine","Salva immagine","Apri X","Scegli X nel menu di condivisione","Allega l’immagine salvata su X","Preparazione dell’immagine","Gioca qui","Chiudi"],de:["Ergebnis teilen","Mit Bild teilen","Bild speichern","X öffnen","Wähle X im Teilen-Menü","Hänge das gespeicherte Bild in X an","Bild wird vorbereitet","Hier spielen","Schließen"],es:["Comparte tu resultado","Compartir con imagen","Guardar imagen","Abrir X","Elige X en el menú de compartir","Adjunta la imagen guardada en X","Preparando la imagen","Juega aquí","Cerrar"],tr:["Sonucu paylaş","Görselle paylaş","Görseli kaydet","X’i aç","Paylaşım menüsünde X’i seç","Kaydettiğin görseli X’te ekle","Görsel hazırlanıyor","Buradan oyna","Kapat"],"zh-CN":["分享结果","分享图片和文字","保存图片","打开 X 发帖页","在分享菜单中选择 X","在 X 发帖时添加已保存的图片","正在准备图片","点击这里游玩","关闭"],ko:["결과 공유","이미지와 함께 공유","이미지 저장","X 작성 화면 열기","공유 메뉴에서 X를 선택하세요","저장한 이미지를 X 게시물에 첨부하세요","이미지를 준비하고 있어요","여기서 플레이","닫기"],"pt-BR":["Compartilhe o resultado","Compartilhar com imagem","Salvar imagem","Abrir X","Escolha X no menu de compartilhamento","Anexe a imagem salva no X","Preparando a imagem","Jogue aqui","Fechar"],ru:["Поделиться результатом","Поделиться с картинкой","Сохранить картинку","Открыть X","Выберите X в меню «Поделиться»","Прикрепите сохранённую картинку в X","Готовим картинку","Играть здесь","Закрыть"]},mv={ja:["Xの投稿欄でペーストすると写真が付きます","写真をコピーしました。Xの投稿欄でペーストしてください","結果画像を作成できませんでした"],en:["Paste in X to attach your photo.","Photo copied. Paste it into your X post.","Couldn’t create the result image."],fr:["Colle la photo dans ta publication sur X.","Photo copiée. Colle-la sur X.","Impossible de créer l’image."],it:["Incolla la foto nel post su X.","Foto copiata. Incollala su X.","Impossibile creare l’immagine."],de:["Füge dein Foto in den X-Post ein.","Foto kopiert. Füge es auf X ein.","Das Bild konnte nicht erstellt werden."],es:["Pega la foto en tu publicación de X.","Foto copiada. Pégala en X.","No se pudo crear la imagen."],tr:["Fotoğrafı X gönderine yapıştır.","Fotoğraf kopyalandı. X gönderine yapıştır.","Sonuç görseli oluşturulamadı."],"zh-CN":["在 X 发帖框粘贴照片。","照片已复制，请在 X 发帖框粘贴。","无法生成成绩图片。"],ko:["X 게시물에 사진을 붙여넣으세요.","사진을 복사했어요. X 게시물에 붙여넣으세요.","결과 이미지를 만들 수 없어요."],"pt-BR":["Cole a foto no post do X.","Foto copiada. Cole no X.","Não foi possível criar a imagem."],ru:["Вставь фото в пост в X.","Фото скопировано. Вставь его в X.","Не удалось создать изображение."]};function gu(i,e,t,n,a,r){const o="#"+(i==="yobi-tsugi"&&e==="ja"?"金継ぎ工房":t).normalize("NFKC").replace(/[^\p{L}\p{N}\p{M}]/gu,""),c=new URL(`/browser_play/${i}/`,"https://koyotap.com");c.searchParams.set("lang",e),i==="fish-fib"&&typeof location<"u"&&/^#fib=[a-zA-Z0-9_-]{12}$/.test(location.hash)&&(c.hash=location.hash);const u=`${[t,n,a,r].filter(Boolean).join(" · ")}
${o}
${ko[e][7]} → ${c.href}`,f=new URL("https://x.com/intent/tweet");return f.searchParams.set("text",u),{caption:u,hashtag:o,href:f.href}}function gv(i,e,t){const[,n,a,,,r]=ko[t],[s,o,c]=mv[t],l=document.createElement("div");l.className="result-image-help",l.hidden=!0;const u=document.createElement("span");u.id="result-image-hint",u.setAttribute("role","status");const f=document.createElement("a");f.textContent=a,f.download=`${e}-result.png`;const d=document.createElement("button");d.type="button",d.textContent=n,d.hidden=!0,l.append(u,f,d),i.closest(".actions").after(l),i.setAttribute("aria-describedby",u.id);const h=typeof ClipboardItem<"u"&&typeof navigator.clipboard?.write=="function";let x="",_,g,p;return i.addEventListener("click",async()=>{const C=g;if(!(!C||!h))try{const M=C.then(A=>{if(!A)throw new Error("No result image");return A});await navigator.clipboard.write([new ClipboardItem({"image/png":M})]),g===C&&(u.textContent=o)}catch{g===C&&_&&(u.textContent=r)}}),d.onclick=async()=>{const C=_;if(!(!C||d.disabled)){d.disabled=!0;try{await navigator.share({files:[C],text:x})}catch(M){_===C&&!(M instanceof DOMException&&M.name==="AbortError")&&(u.textContent=r)}finally{_===C&&(d.disabled=!1)}}},{setResult(C,M,A,y){const S=gu(e,t,C,M,A,y);x=S.caption,i.href=S.href,g=new Promise(w=>{p=w})},prepareReplacement(){p?.(),g=new Promise(C=>{p=C}),_=void 0,d.disabled=!0,f.removeAttribute("href")},setImage(C,M){p?.(C),p=void 0,d.disabled=!1,_=C&&new File([C],f.download,{type:"image/png"}),d.hidden=!(_&&typeof navigator.share=="function"&&navigator.canShare?.({files:[_],text:x})),l.hidden=!1,f.hidden=!M,M?f.href=M:f.removeAttribute("href"),u.textContent=C?h?s:r:c},reset(){p?.(),p=void 0,g=void 0,_=void 0,x="",d.hidden=!0,d.disabled=!1,i.removeAttribute("href"),f.removeAttribute("href"),u.textContent="",l.hidden=!0}}}function vv(i,e,t,n){if(e instanceof HTMLAnchorElement)return gv(e,t,n);const[a,r,s,o,c,l,u,,f]=ko[n],d=document.createElement("dialog");d.className="share-sheet",d.setAttribute("aria-labelledby","share-heading"),d.innerHTML=`
    <h2 id="share-heading">${a}</h2>
    <button type="button" class="share-close" aria-label="${f}" autofocus>×</button>
    <p class="share-tag"></p>
    <p class="share-hint" role="status"></p>
    <button type="button" class="share-native" hidden>${r}</button>
    <div class="share-actions">
      <a class="share-save" download="${t}-result.png" hidden>${s}</a>
      <a class="share-x" target="_blank" rel="noopener noreferrer">${o}</a>
    </div>`,i.append(d);const h=d.querySelector(".share-close"),x=d.querySelector(".share-tag"),_=d.querySelector(".share-hint"),g=d.querySelector(".share-native"),p=d.querySelector(".share-save"),C=d.querySelector(".share-x");let M="",A;return e.setAttribute("aria-haspopup","dialog"),e.onclick=()=>d.showModal(),h.onclick=()=>d.close(),g.onclick=async()=>{const y=A;if(y){g.disabled=!0;try{await navigator.share({files:[y],text:M})}catch(S){A===y&&!(S instanceof DOMException&&S.name==="AbortError")&&(g.hidden=!0,_.textContent=l,d.open&&p.focus())}finally{A===y&&(g.disabled=!1)}}},{setResult(y,S,w,v){const b=gu(t,n,y,S,w,v);M=b.caption,C.href=b.href,x.textContent=b.hashtag,_.textContent=u,_.hidden=!1},setImage(y,S){A=y?new File([y],p.download,{type:"image/png"}):void 0,p.hidden=!S,S?p.href=S:p.removeAttribute("href");const w=!!(A&&typeof navigator.share=="function"&&navigator.canShare?.({files:[A]})&&navigator.canShare({text:M}));g.hidden=!w,g.disabled=!1,_.textContent=w?c:l,_.hidden=!A},reset(){d.open&&d.close(),A=void 0,p.hidden=!0,p.removeAttribute("href"),g.hidden=!0,g.disabled=!1}}}function Mc(i,e){return Math.min(34,i*.085,e*.085)}function xv(i,e,t){const n=new Pt(45,1,.1,45);return n.position.set(0,6.45,4.96),t.set(0,.17,.08),n.lookAt(t),i.toneMappingExposure=.94,i.shadowMap.enabled=!0,i.shadowMap.type=Ma,e.position.set(-3.7,7,2.6),e.color.set("#ffe1ae"),e.intensity=3.35,e.castShadow=!0,e.shadow.mapSize.set(512,512),Object.assign(e.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:14}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-45e-5,e.shadow.normalBias=.008,e.shadow.radius=2,n}const Av=3.96,_v=6;function Mv(i){const e=i.getWorldPosition(new I),t=new Pt(25,800/862,.1,35);return t.position.copy(e).add(new I(e.x>0?-2.15:2.15,4.7,-4.05)),e.z+=.48,t.lookAt(e),t}const Sv={"van-wash":()=>Lu(()=>Promise.resolve().then(()=>ex),void 0,import.meta.url).then(i=>i.createWash)},yv=new URLSearchParams(location.search),bv=location.hostname==="127.0.0.1"||location.hostname==="localhost",re=fv((bv?yv.get("game"):null)??document.documentElement.dataset.game??""),it=U0(),bn=ho[it],ii=pv(re,it),ei=re==="van-wash"||re==="yobi-tsugi"||re==="ebi-sample",wa=ei||re==="panda-commute"||re==="floss-bag"||re==="bun-buddies"||re==="foam-sip"||re==="neko-print"||re==="curry-dam",fi=wa||re==="maki-faces"||re==="pizza-alibi"||re==="fish-fib"||re==="moon-snap",Tr=fi||re==="ketchup-heart"||re==="pup-fringe"||re==="penguin-curling"||re==="cat-nest"||re==="daruma-strike"||re==="bauble-balance"||pu.includes(re),qo=Tr||fu.includes(re),Bo=["griddle-flip","cloth-pull","tag-crane","apple-ribbon","festival-scoop","choco-dip","tower-sand","kendama-cup","domino-path","domino-terraces"].includes(re)||qo,mt=document.querySelector("#game");mt.dataset.game=re;mt.toggleAttribute("data-trio",fi);mt.toggleAttribute("data-handmade",wa);mt.toggleAttribute("data-table-series",Bo);mt.toggleAttribute("data-december-week",qo);mt.toggleAttribute("data-winter-game",Tr);mt.dataset.phase="play";mt.style.setProperty("--accent",ii.color);document.title=ii.title;document.documentElement.lang=it;mt.innerHTML=`
<header>
  <select id="language" aria-label="Language"></select>
  <h1>${ii.title}</h1>
  <button id="sound" type="button" aria-pressed="true" aria-label="${bn.sound}">♫</button>
</header>
<section class="stage" aria-label="${ii.title}">
  <div class="board" tabindex="0" aria-describedby="hint"></div>
  <time id="countdown" role="timer" hidden></time>
  <figure class="photo" hidden><img id="photo" alt="${bn.result}"></figure>
</section>
<section class="panel">
  <div class="play">
    <p id="hint" aria-live="polite"></p>
    <button id="advance" class="primary" type="button" hidden>${bn.finish}</button>
  </div>
  <div class="result" hidden>
    <div class="result-copy"><h2 id="score"></h2><p id="rank"></p><p id="detail" hidden></p></div>
    <div class="actions">
      ${re==="marshmallow-roast"||Bo?`<a class="primary" id="share" target="_blank" rel="noopener noreferrer">${bn.share}</a>`:`<button class="primary" id="share" type="button">${bn.share}</button>`}
      <button id="retry" type="button">${bn.again}</button>
    </div>
  </div>
</section>`;const Et=i=>mt.querySelector(i),bt=Et(".board"),Vt=Et("#advance"),fo=Et("#hint"),lr=Et("#countdown"),wr=Et("#language"),ha=Et("#photo"),_a=Et("#share"),Sn=vv(mt,_a,re,it);for(const i of Ur){const e=new Option(N0[i],i);wr.append(e)}wr.value=it;wr.onchange=()=>{const i=new URL(location.href);i.searchParams.set("lang",wr.value),location.assign(i)};let qn,cr,Fn=!1;function Gi(){Fn||typeof AudioContext>"u"||(qn??(qn=new AudioContext),qn.state==="suspended"&&qn.resume().catch(()=>{}))}const vr=i=>{if(!qn||Fn)return;const e=qn;if(re==="curry-dam"&&!document.hidden&&Du(e,e.currentTime,mt.dataset.phase==="result"?7:Number(mt.querySelector(".play")?.dataset.dam??0),i))return;if(i==="crackle"||i==="flare"||i==="extinguish"){if(e.state!=="running"||document.hidden)return;if(!cr){cr=e.createBuffer(1,Math.ceil(e.sampleRate*.75),e.sampleRate);const f=cr.getChannelData(0);for(let d=0;d<f.length;d++)f[d]=Math.random()*2-1}const n=i==="flare",a=i==="extinguish",r=a?.17:n?.48:.027+Math.random()*.05,s=a?.2:n?.31:.036+Math.random()*.052,o=e.currentTime,c=e.createBufferSource(),l=e.createBiquadFilter(),u=e.createGain();c.buffer=cr,l.type=n?"lowpass":"bandpass",l.Q.value=n?.77:1.15,l.frequency.setValueAtTime(a?2600:n?430:900+Math.random()*2450,o),a&&l.frequency.exponentialRampToValueAtTime(430,o+r),n&&l.frequency.exponentialRampToValueAtTime(1740,o+.085),u.gain.setValueAtTime(.001,o),u.gain.exponentialRampToValueAtTime(s,o+(n?.06:.003)),u.gain.exponentialRampToValueAtTime(.001,o+r),c.connect(l).connect(u).connect(e.destination),c.start(o,Math.random()*(.75-r),r);return}({touch:[390],success:[510,680,830],fail:[180,116]})[i].forEach((n,a)=>{const r=e.createOscillator(),s=e.createGain(),o=e.currentTime+a*.036;r.type=i==="fail"?"triangle":"sine",r.frequency.setValueAtTime(n,o),r.frequency.exponentialRampToValueAtTime(n*.72,o+.11),s.gain.setValueAtTime(.001,o),s.gain.exponentialRampToValueAtTime(.095,o+.008),s.gain.exponentialRampToValueAtTime(.001,o+.12),r.connect(s).connect(e.destination),r.start(o),r.stop(o+.125)})},xs=Et("#sound");xs.onclick=()=>{Fn=!Fn,xs.setAttribute("aria-pressed",String(!Fn)),xs.textContent=Fn?"×":"♫",Fn||(Gi(),vr("touch"))};function Ev(){try{return new P0({antialias:!0,alpha:re==="yobi-tsugi"||re==="ebi-sample",powerPreference:"low-power"})}catch{fo.textContent=it==="ja"?"この端末で3D表示を開始できませんでした。":"3D rendering is unavailable on this device.",Vt.hidden=!0;return}}const Sc=Ev();Sc&&Tv(Sc);async function Tv(i){const e=new Gc;e.background=new ze(3491131);const t=re==="tag-crane",n=re==="kendama-cup";e.add(new so(16773078,t?6050119:5400415,t?.86:2));const a=new Er(t?16774110:16771797,t?2.3:3.1);t?a.position.set(-3.2,7,2.2):a.position.set(-4,8,-4),(t||re==="ebi-sample")&&(i.shadowMap.enabled=!0,i.shadowMap.type=bc,a.castShadow=!0,a.shadow.mapSize.set(512,512),a.shadow.intensity=.44,Object.assign(a.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.1,far:15}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=.012,a.shadow.bias=-25e-5),e.add(a);const r=new Er(t?14738910:14087663,t?.68:2.15);if(r.position.set(4,4,3),e.add(r),!ei||re==="ebi-sample"){const E=new L0,m=new lo(i);e.environment=m.fromScene(E,.032).texture,e.environmentIntensity=t?.35:.52,E.dispose(),m.dispose()}if(re==="ebi-sample"){a.intensity=2.1,r.intensity=.7,e.environmentIntensity=.41;for(const E of e.children)E instanceof so&&(E.intensity=.91)}i.setPixelRatio(Math.min(devicePixelRatio,1.5)),i.toneMapping=vo,i.toneMappingExposure=re==="ebi-sample"?.8:n||t?.91:1.02,bt.append(i.domElement);const s=re==="cheese-pull",o=re==="pudding-stack",c=re==="watermelon-bands",l=re==="marshmallow-roast",u=re==="tako-turn",f=re==="cookie-cut",d=re==="domino-terraces",h=re==="paper-glider",x=new I(0,l?1.05:o||c?.48:0,l?.18:0),_=h?xv(i,a,x):l||ei?new Pt(45,1,.1,45):new Lr(-2.5,2.5,4.175,-4.175,.1,45);h||_.position.set(0,s?7.6:o?8.3:c?7.45:l?3.35:9.6,s?6.4:o?6.5:c?6.55:l?6.5:4.2),re==="tag-crane"&&(_.position.set(0,7.7,5.72),x.set(0,.4,.32)),n&&(_.position.set(2.1,4.32,9),x.set(0,2.2,0)),re==="shaved-ice"&&(_.position.set(0,5.6,7.8),x.set(0,.36,-.2)),f&&_.position.set(0,7.7,6.2),re==="chimney-toss"&&_.position.set(0,7.8,7.8),re==="snowball-run"&&_.position.set(0,7.45,6.6),(fi||re==="pup-fringe"||re==="ketchup-heart")&&_.position.set(0,0,11),re==="cat-nest"&&_.position.set(0,9.6,3.2),re==="penguin-curling"&&_.position.set(0,8.6,6.35),re==="daruma-strike"&&_.position.set(0,1.68,14),re==="bauble-balance"&&_.position.set(0,2.5,10),d&&(_.position.set(0,7.4,-8.1),x.set(0,.65,0)),_.lookAt(x),_.updateMatrixWorld();const g=new tu,p=new Ce,C=new I,M=new Nn(n?new I(0,0,1):new I(0,1,0),0);let A=[1,1];const y=wa?6.7:re==="maki-faces"?6.46:re==="moon-snap"?6.8:h?_v:re==="tag-crane"?7.35:Bo?6:s?7.65:c?7.35:l?6.7:8.35;let S=y,w;function v(E,m,U=wa||re==="maki-faces"?5:h?Av:n?3.85:s?4.24:l?4.55:4.7){const B=E/m;if(w&&_ instanceof Pt){w(_,B);return}const G=Math.max(S,U/B);if(_ instanceof Pt)_.aspect=B,_.fov=gi.radToDeg(2*Math.atan(G/(2*_.position.distanceTo(x))));else{const te=G*B;_.left=-te/2,_.right=te/2,_.top=G/2,_.bottom=-G/2}_.updateProjectionMatrix()}function b(E,m,U){v(E,m,U),i.setSize(E,m,!1)}function R(){const E=bt.clientWidth,m=bt.clientHeight;!E||!m||E===A[0]&&m===A[1]||(A=[E,m],b(E,m),i.render(e,_))}new ResizeObserver(R).observe(bt),R();const P=(await Sv[re]())(e,vr);P.attachAudio?.(()=>Fn?void 0:qn),fi&&await e.userData.ready,P.frameView&&(w=P.frameView,v(...A));const N=Et("#retry");"collection"in P&&(_a.before(N),N.classList.add("primary"),_a.classList.remove("primary"));const L=P.turn?document.createElement("button"):void 0;if(L){L.id="turn",L.type="button",L.className="primary",L.textContent=n?du[it].turn:uu[it].turn;const E=document.createElement("span");E.className="turn-arrow",E.setAttribute("aria-hidden","true"),n||L.prepend(E);const m=matchMedia("(prefers-reduced-motion: reduce)");L.onclick=()=>{Qe()&&(Gi(),vr("touch"),P.turn?.(),m.matches||E.animate([{transform:"rotate(-90deg)"},{transform:"rotate(0)"}],{duration:190,easing:"ease-out"}))},Vt.classList.remove("primary"),Vt.before(L)}const F=P.timed,X=!F&&(!!P.finish||!P.singleAttemptFinished);Vt.textContent=P.finishLabel?.(it)??bn.finish;const K=F?new Intl.NumberFormat(it,{style:"unit",unit:"second",unitDisplay:it==="ja"?"short":"narrow"}):void 0;let J=!1,W,$=-1,ne,me,Ae=!1,We={x:0,z:0},qe=performance.now(),Xe=0,Y=0;function ee(){bt.tabIndex=J?-1:0,Et(".play").hidden=J,Et(".result").hidden=!J,mt.dataset.phase=J?"result":"play",Vt.hidden=!X,lr.hidden=!F||J,ve(performance.now()),Pe()}function ve(E){if(!F||!K)return;const m=W===void 0?F.seconds:Math.max(0,Math.ceil((W-E)/1e3));m!==$&&($=m,lr.textContent=K.format(m),lr.dateTime="PT"+m+"S",lr.toggleAttribute("data-ending",m<=10))}function Pe(){const E=P.hint(it);if(fo.textContent!==E&&(fo.textContent=E),P.canAdvance){Vt.disabled=!P.canAdvance();const m=P.finishLabel?.(it)??bn.finish;(re==="bun-buddies"||re==="foam-sip"||re==="neko-print"||re==="curry-dam"||re==="ebi-sample")&&(Vt.hidden=!m),Vt.textContent!==m&&(Vt.textContent=m)}}let he=!1,Ie=!1;P.installReward?.(Et(".panel"),it,E=>{he!==E&&(he=E,qe=performance.now(),E?(Ke(),Ie=qn?.state==="running",Ie&&qn?.suspend().catch(()=>{})):Ie&&!Fn&&qn?.resume().catch(()=>{}))},()=>k(!1)),P.reset(0),ee();function ft(){g.setFromCamera(p,_),P.projectSurface?P.projectSurface(g.ray,C):g.ray.intersectPlane(M,C)}function Ue(E){const m=bt.getBoundingClientRect();if(ei){const U=2*(E.clientX-m.left)/m.width-1,B=2*(E.clientY-m.top)/m.height-1,G=E.pointerType==="touch"?Mc(m.width,m.height):0;return{x:U,z:B-2*G/m.height,fingerX:U,fingerZ:B}}if(l){const U=(E.clientX-m.left-m.width/2)/Math.min(m.width,m.height*.9)*4.3,B=((E.clientY-m.top)/m.height-.5)*10.5;return{x:U,z:B}}if(p.set((E.clientX-m.left)/m.width*2-1,1-(E.clientY-m.top)/m.height*2),ft(),n)return{x:C.x,z:-C.y};if((qo||d)&&E.pointerType==="touch"){const U=C.x,B=C.z;return p.y+=2*Mc(m.width,m.height)/m.height,ft(),{x:C.x,z:C.z,fingerX:U,fingerZ:B}}if(re==="festival-scoop"&&E.pointerType==="touch"){const U=C.z,B=Math.min(56,m.height*.14);return p.y+=2*B/m.height,g.setFromCamera(p,_),g.ray.intersectPlane(M,C),{x:C.x,z:C.z,fingerZ:U}}return{x:C.x,z:C.z}}function Ve(E,m){const U=performance.now();if(E!=="cancel"&&W!==void 0&&U>=W){P.input("cancel",We);return}We=m,(ei||re==="neko-print"||re==="curry-dam")&&(yt=U),P.input(E,m),F&&W===void 0&&F.started()&&(W=U+F.seconds*1e3),Pe()}function Qe(){return!he&&!J&&(!!P.canAdvance||!Vt.disabled)&&(W===void 0||performance.now()<W)}if(re==="curry-dam")for(const E of mt.querySelectorAll(".dam-toppings button"))E.onpointerdown=m=>{if(!Qe()||me!==void 0||Ae||m.button!==0||E.disabled)return;m.preventDefault(),E.click(),Gi(),me=m.pointerId,bt.setPointerCapture(me),mt.setAttribute("data-grab","");const U={...Ue(m),fromTray:!0};Ve("down",U)};bt.onpointerdown=E=>{!Qe()||me!==void 0||Ae||E.button!==0||(E.preventDefault(),Gi(),me=E.pointerId,bt.setPointerCapture(me),mt.setAttribute("data-grab",""),Ve("down",Ue(E)))},bt.onpointermove=E=>{E.pointerId===me&&Ve("move",Ue(E))};function Be(){const E=me;me=void 0,Ae=!1,mt.removeAttribute("data-grab"),E!==void 0&&bt.hasPointerCapture(E)&&bt.releasePointerCapture(E)}function Ke(){me===void 0&&!Ae||(Be(),Ve("cancel",We))}bt.onpointerup=E=>{E.pointerId===me&&(me=void 0,mt.removeAttribute("data-grab"),Ve("up",Ue(E)))},bt.onpointercancel=E=>{E.pointerId===me&&Ke()},bt.onlostpointercapture=E=>{E.pointerId===me&&Ke()},bt.onkeydown=E=>{if(!Qe()||me!==void 0)return;const m=E.shiftKey?.26:.098,U={ArrowLeft:[-m,0],ArrowRight:[m,0],ArrowUp:[0,-m],ArrowDown:[0,m]}[E.key];U?(E.preventDefault(),We={x:gi.clamp(We.x+U[0],-2.6,2.6),z:gi.clamp(We.z+U[1],-3.6,3.6)},Ae&&Ve("move",We)):(E.key===" "||E.key==="Enter")&&!E.repeat?(E.preventDefault(),Gi(),Ae=!Ae,Ve(Ae?"down":"up",We)):E.key==="Escape"&&Ke()},window.addEventListener("blur",Ke),document.addEventListener("visibilitychange",()=>{qe=performance.now(),document.hidden&&Ke()});function xt(E,m,U){const B=document.createElement("canvas"),G=ei||re==="foam-sip"||re==="neko-print"||re==="curry-dam";B.width=G?960:872,B.height=G?1200:1104;const te=B.getContext("2d");if(!te)return;const ae=fi?getComputedStyle(mt):null;te.fillStyle=ae?ae.getPropertyValue("--chrome").trim():n?"#f4f0e7":"#faedd0",te.fillRect(0,0,872,1104);const Z=i.getPixelRatio(),Q=S,se=x.clone();try{re==="penguin-curling"&&(S=5.58,x.set(0,0,-1.04),_.position.z-=1.04,_.lookAt(x),_.updateMatrixWorld()),(re==="pup-fringe"||re==="ketchup-heart")&&(S=5.1),fi&&(S=re==="pizza-alibi"?5.1:re==="fish-fib"?6:6.6),G&&(S=6.25),re==="panda-commute"&&(S=5.39),re==="bun-buddies"&&(S=6.4),re==="floss-bag"&&(S=5.6),re==="cat-nest"&&(S=6.79,x.set(0,0,-.18),_.lookAt(x),_.updateMatrixWorld()),l&&(S=5.45,x.set(0,1.23,.35),_.lookAt(x),_.updateMatrixWorld()),(u||f)&&(S=4.15,x.set(0,u?.28:.21,u?.34:-.24),_.lookAt(x),_.updateMatrixWorld()),i.setPixelRatio(1),G?b(B.width,B.height):b(800,862,l?3.05:u||f?4.2:void 0);const ye=h&&e.getObjectByName("Folded ivory dart");if(i.render(e,ye?Mv(ye):_),G)return te.drawImage(i.domElement,0,0),ei&&P.captureOriginal?.(()=>(b(480,600),i.render(e,_),i.domElement)),B;te.drawImage(i.domElement,36,35,800,862),P.captureOriginal?.(()=>(i.render(e,_),i.domElement))}finally{(fi||l||u||f||re==="pup-fringe"||re==="ketchup-heart"||re==="cat-nest"||re==="penguin-curling")&&(re==="penguin-curling"&&(_.position.z=6.35),S=Q,x.copy(se),_.lookAt(x),_.updateMatrixWorld()),i.setPixelRatio(Z),b(...A),i.render(e,_)}return te.fillStyle=ae?ae.getPropertyValue("--ink").trim():n?"#28231e":"#243d31",te.textAlign="center",te.textBaseline="middle",te.font="700 39px system-ui,sans-serif",te.fillText(ii.title,436,U?924:934,764),U&&(te.font="600 34px system-ui,sans-serif",te.fillText(U,436,966,764)),ae&&(te.fillStyle=ae.getPropertyValue("--button").trim()),te.font="700 67px Georgia,serif",te.fillText(E,436,U?1017:999,764),te.font="650 43px system-ui,sans-serif",te.fillText(m,436,U?1070:1059,764),B}let Ct;function lt(){Ct?.(),Ct=void 0,ne&&URL.revokeObjectURL(ne),ne=void 0,ha.onload=null,ha.removeAttribute("src"),Et(".photo").hidden=!0,mt.removeAttribute("data-photo")}Vt.onclick=()=>{if(!(he||J||!X||Vt.disabled)){if(Gi(),Ke(),P.finish){if(document.activeElement===Vt&&bt.focus({preventScroll:!0}),P.canAdvance||(Vt.disabled=!0),L&&(L.disabled=!0),P.finish(),re==="snowball-run"){ut();return}Pe();return}ut()}};function ut(){J=!0,Be();const E=++Y,m=P.detail?.(it)??"";let U,B;if("collection"in P){const ae=P.collection.result(it);U=ae.title,B=ae.progress,N.textContent=ae.continueLabel??bn.again,Sn.setResult(ii.title,U,B,"")}else{const ae=Math.round(gi.clamp(P.score(),0,100));U=ae+" / 100",B=P.resultRank?.(it)??ii.rank(ae),Sn.setResult(ii.title,B,U,m)}Et("#score").textContent=U,Et("#rank").textContent=B,Et("#detail").textContent=P.localDetail?.(it)??m,Et("#detail").hidden=!m,ee(),(document.activeElement===bt||document.activeElement===Vt)&&("collection"in P?N:_a).focus({preventScroll:!0}),P.showcase||vr("success");let G=0;const te=()=>{const ae=++G,Z=xt(U,B,m);if(!Z){Sn.setImage();return}Z.toBlob(Q=>{if(E!==Y||ae!==G)return;if(!Q){Sn.setImage();return}const se=URL.createObjectURL(Q);ne&&URL.revokeObjectURL(ne),ne=se,Sn.setImage(Q,se),ha.onload=()=>{E!==Y||ae!==G||(mt.setAttribute("data-photo",""),Et(".photo").hidden=!!P.showcase,P.presentPhoto&&(Ct=P.presentPhoto(ha,it,B,Number.parseInt(U,10))))},ha.src=se},"image/png")};try{te()}catch{Sn.setImage()}finally{P.showcase&&(P.showcase.open(()=>{if(!(E!==Y||!J)){"prepareReplacement"in Sn&&Sn.prepareReplacement?.();try{te()}catch{Sn.setImage()}}}),R(),P.showcase.draw(performance.now())&&i.render(e,_))}}function k(E){!J||he||(P.showcase?.close(),J=!1,Vt.disabled=!1,L&&(L.disabled=!1),Y++,Sn.reset(),lt(),W=void 0,$=-1,S=y,v(...A),E&&P.rework?P.rework.resume():"collection"in P&&P.collection.result(it).continueLabel?P.collection.resume():P.reset(0),ee(),bt.focus({preventScroll:!0}))}if(N.onclick=()=>k(!1),P.rework){const E=document.createElement("button");if(E.type="button",E.className="repack",E.textContent=P.rework.label(it),E.onclick=()=>k(!0),re==="foam-sip"||re==="neko-print"||re==="curry-dam"){const m=Et(".result-image-help");N.before(E),m.after(N),it==="ja"&&(_a.textContent="Xでシェア",N.textContent="もう一杯"),it==="ko"&&(N.textContent="한 잔 더"),it==="en"&&(N.textContent="Another cup"),re==="curry-dam"&&(N.textContent=it==="ja"?"もう一皿":it==="ko"?"새 접시":bn.again),re==="neko-print"&&(N.textContent=it==="ja"?"新しい紙":it==="ko"?"새 엽서":"New card")}else N.closest(".actions").before(E)}let yt=0;function Je(E){const m=Math.max(0,Math.min(Tr?.18:.045,(E-qe)/1e3));if(qe=E,J&&P.showcase&&!document.hidden&&!he&&P.showcase.draw(E)&&i.render(e,_),!document.hidden&&!J&&!he){const U=W===void 0?-1:E-W,B=F&&U>=0;if(B&&Ke(),Tr){const G=Math.max(1,Math.ceil(m/.025));for(let te=0;te<G;te++)P.tick(m/G,wa&&te+1<G)}else P.tick(m);if(P.cameraSpan&&me===void 0&&!Ae){const G=Math.max(y,P.cameraSpan());Math.abs(G-S)>.015&&(S+=(G-S)*Math.min(1,m*5),v(...A))}ve(E),P.singleAttemptFinished?.()||B&&(F.settled()||U>=1100)?ut():E-Xe>=((ei||re==="neko-print"||re==="curry-dam")&&me===void 0&&E-yt>650?82:25)&&(Xe=E,Pe(),i.render(e,_))}requestAnimationFrame(Je)}i.render(e,_),requestAnimationFrame(Je)}const wv=""+new URL("wash-rims-BS6En8kl.webp",import.meta.url).href,As={ja:["広告を見て3種類からランダムで1つ","今は広告がありません","広告の視聴を中断しました","広告を再生できませんでした"],ko:["광고를 보고 3종 중 1개 무작위로 받기","지금은 광고가 없어요","광고 시청을 중단했어요","광고를 재생할 수 없어요"],en:["Watch an ad for 1 of 3 random extras","No ad is available right now","Ad closed early","Could not play the ad"]};function Cv(i){if(new Set(i.items).size!==3)throw Error("Three unique surprises required");const e=i.lang==="ja"?As.ja:i.lang==="ko"?As.ko:As.en,t=new AbortController,n={},a=[...i.items];let r=!1,s=!1;function o(){const c=window.KoyoTapNikoReward;if(c?.game===i.slug&&!r&&!t.signal.aborted&&i.valid())return c}return{label:e[0],get available(){const c=o()?.state();return!s&&(c==="ready"||c==="ask")},dispose(){t.abort()},async watch(c){const l=o();if(!l||s)return"";s=!0;try{const u=await l.watch(c,{round:n,signal:t.signal,items:a,pause:i.pause,grant(f){return r||t.signal.aborted||!i.valid()||!a.includes(f)?!1:(r=i.grant(f),r)}});return t.signal.aborted||r?"":u==="empty"?e[1]:u==="closed"?e[2]:["error","failed","timeout","invalid","off"].includes(u)?e[3]:""}catch{return t.signal.aborted?"":e[3]}finally{s=!1}}}}const Rv={"van-wash":{art:wv,ids:["gold-mesh","chrome-disc","bronze-spoke"],ja:["ゴールドメッシュ","クロームディスク","ブロンズリム"],en:["Gold mesh","Chrome discs","Bronze rims"],ko:["골드 메시","크롬 디스크","브론즈 림"]}},Pv={ja:["広告 ？","動画を最後まで見ると","3種類からランダムで1つ","準備中…","獲得！"],en:["Ad ?","Finish a video","Get 1 of 3 at random","Loading…","Yours!"],ko:["광고 ？","영상을 끝까지 보면","3종 중 랜덤으로 1개","준비 중…","획득!"]};function Lv(i,e,t,n){return(a,r,s)=>{const o=r==="ja"||r==="ko"?r:"en",c=Rv[i],l=Pv[o],u=document.createElement("div");u.hidden=!0,u.className="gift-row",u.innerHTML='<button type="button"><b></b><span></span><img alt="" width="936" height="312"></button><output role="status"></output>';const f=u.querySelector("button"),d=u.querySelector("b"),h=u.querySelector("span"),x=u.querySelector("img"),_=u.querySelector("output");d.textContent=l[0],x.src=c.art,x.alt=c[o].join(" / "),a.prepend(u);let g,p=!1,C=!1,M=0;function A(b){return Cv({slug:i,lang:r,items:c.ids,pause:s,valid:()=>e()===b&&t()&&!C,grant:R=>{const D=c.ids.findIndex(P=>P===R);return D<0||D>2||C||e()!==b||!t()?!1:(n(D),C=!0,_.textContent=l[4]+" "+c[o][D],M=performance.now()+2100,!0)}})}let y;const S=a.closest("main"),w=()=>t()&&S.dataset.phase==="play";function v(){if(!S.isConnected){y?.dispose();return}g!==e()&&(y?.dispose(),g=e(),y=A(g),p=C=!1,M=0,_.textContent=""),M&&performance.now()>=M&&(M=0,_.textContent="");const b=w()&&(p||!C&&y?.available);if(!S.hasAttribute("data-grab")){const R=!b&&!M;u.hidden!==R&&(u.hidden=R),f.hidden===!!b&&(f.hidden=!b)}if(b){const R=p?l[3]:l[1]+`
`+l[2];h.textContent!==R&&(h.textContent=R),f.disabled!==p&&(f.disabled=p)}window.setTimeout(v,140)}f.onclick=async b=>{const R=y;if(!R||p||C||!w()||g!==e())return;const D=R.watch(b);p=!0,f.disabled=!0;const P=await D;R===y&&(p=!1,P&&!C&&(_.textContent=P,M=performance.now()+2300))},queueMicrotask(v)}}const rt=512,ti=72,vu=[[148,6],[148,174],[397,6],[397,174],[148,425]];function xu(i,e,t,n){const[a,r]=vu[i];return[(a+ti*(i===2||i===3?e:n))/rt,(r+ti*(i===4?e:t))/rt]}function Au(i,e){return e*rt>=340?4:i*rt>300?e*rt>=168?3:2:e*rt>=168?1:0}const $n=i=>Math.max(0,Math.min(1,i)),po=i=>i-Math.floor(i);function Ki(i,e){return po(Math.sin(i*316.63+e*143.47)*4728.559)}function hi(i,e){const t=Math.floor(i),n=Math.floor(e),a=po(i),r=po(e);return(Ki(t,n)*(1-a)+Ki(t+1,n)*a)*(1-r)+(Ki(t,n+1)*(1-a)+Ki(t+1,n+1)*a)*r}class Dv{constructor(){this.data=new Uint8Array(rt*rt*4),this.base=new Uint8Array(rt*rt*4),this.zones=[[],[],[],[],[]],this.tool=0,this.active=!1,this.done=!1,this.dirty=!0,this.gift=-1,this.used=0,this.lastTool=-1,this.mounted=!1,this.history=[],this.modified=!1;for(let e=0;e<5;e++){const[t,n]=vu[e],a=e<2,r=e===4;for(let s=a||r?-143:-91;s<=(a||r?143:91);s++)for(let o=r?-78:-4;o<(r?78:159);o++){const c=s/ti,l=o/ti,u=(n+o)*rt+t+s,f=u*4,d=a?Math.min(Math.hypot(c-1.1,l-.3),Math.hypot(c+1.1,l-.3)):5,h=c+e*7.2,x=hi(h*4.9,l*6.8)*.38+hi(h*17,l*17)*.27+hi(h*42,l*40)*.22+Ki(s,o)*.13,_=a?$n(1-(d-.38)*1.85):0,g=r?.18:$n(.91-l*.7+_*.27),p=hi(h*33,l*2.85+Math.cos(c*3))-.5,C=$n((g*.85+(x-.41)*1.66+p*.32+hi(1.8*h,2.4*l)*.18)*(l>1.22&&!r?.82:1)),M=$n((.326-d)*40),A=.19+.31*hi(h*7,l*6)+.18*hi(h*27,l*25)+.105*$n((d-.16)*19);this.base[f]=Math.round(255*Math.max(.058,C*(1+M*(A-1)))),(r?Math.abs(c+.11)<1.56&&Math.abs(l)<.775:a?Math.abs(c)<1.584&&c<1.62-.36*Math.max(0,l-1.15)&&l<1.76&&(l>.323||d<.28)&&l>.069:Math.abs(c)<(l<1.095?.924:.761)&&l>.32&&l<1.74)&&this.zones[e].push(f)}}this.data.set(this.base)}reset(){this.clearFilm?.(),this.data.set(this.base),this.history=[],this.active=!1,this.previous=this.last=void 0,this.dirty=!0,this.gift=this.lastTool=-1,this.mounted=!1,this.used=0,this.done=!1,this.tool=0}get radius(){return[.258,.267,.169,.198][this.tool]}get changed(){return this.history.length>0}get undoable(){return this.changed&&!this.active}grant(e){!this.active&&!this.done&&this.gift<0&&[0,1,2].includes(e)&&(this.gift=e,this.mounted=!0)}restore(e){this.clearFilm?.(),this.data.set(e.ink),this.used=e.used,this.lastTool=e.lastTool,this.dirty=!0}undo(){this.undoable&&this.restore(this.history.pop())}begin(){this.done||this.active||(this.active=!0,this.last=void 0,this.modified=!1,this.previous={ink:this.data.slice(),used:this.used,lastTool:this.lastTool})}end(e=!1){this.active&&this.previous&&(e?this.restore(this.previous):this.modified&&(this.history.push(this.previous),this.history.length>10&&this.history.shift())),this.active=!1,this.previous=this.last=void 0}stroke(e){if(!this.active||this.done)return;if(!e){this.last=void 0;return}const t=this.last,n=t?Math.hypot(t.u-e.u,t.v-e.v)*rt/ti:100;if(!t||t.face!==e.face||n>.48){this.stamp(e),this.last=e;return}const a=this.radius*.32;for(let r=a;r<n+1e-8;r+=a){const s={u:t.u+(e.u-t.u)*r/n,v:t.v+(e.v-t.v)*r/n,face:t.face};if(t.world&&e.world){const o=t.world,c=e.world,l=r/n;Object.assign(s,{world:{x:o.x+(c.x-o.x)*l,y:o.y+(c.y-o.y)*l,z:o.z+(c.z-o.z)*l}})}this.stamp(s),this.last=s}}rinseHeld(){this.active&&this.tool===0&&this.last&&this.stamp(this.last)}stamp(e){const{u:t,v:n,face:a,world:r}=e;if(this.coat(t,n,a,this.radius),!r)return;const{x:s,y:o,z:c}=r,l=(u,f)=>{if(a===u||Math.abs(f)>=this.radius)return;const[d,h]=xu(u,s,o,c);this.coat(d,h,u,Math.sqrt(this.radius*this.radius-f*f))};a>=2&&l(s>0?0:1,.825-Math.abs(s)),(a<2||a===4)&&l(c>0?2:3,(c>0?1.735-.37*Math.max(0,o-1.1):1.717)-Math.abs(c)),a!==4&&l(4,1.935-o)}coat(e,t,n,a){const r=e*rt,s=t*rt,o=a*ti,c=this.data,l=this.tool===3&&this.last?.face===n?this.last:void 0,u=l?e-l.u:0,f=l?t-l.v:0,d=Math.hypot(u,f),h=d>0&&d*rt<ti*.48?1/d:0;for(let x=Math.max(0,Math.floor(s-o));x<=Math.min(rt-1,s+o);x++)for(let _=Math.max(0,Math.floor(r-o));_<=Math.min(rt-1,r+o);_++){const g=((_+.5-r)**2+(x+.5-s)**2)/(o*o);if(g>=1||Au(_/rt,x/rt)!==n)continue;const p=(x*rt+_)*4,C=this.base[p];if(C===0)continue;const M=$n((1-g)*2.08),A=c[p],y=c[p+1],S=c[p+2],w=c[p+3];if(this.tool===0){const v=C*Math.max(.13,C/510);c[p]=Math.round(A-Math.max(0,A-v)*M*.81),c[p+1]=y*(1-.89*M),c[p+2]=Math.max(S,236*M),c[p+3]=w*(1-.88*M)}else if(this.tool===1)c[p+1]=Math.max(y,Math.round(M*(213+42*Ki(_,x)))),c[p+2]=Math.max(S,M*150);else if(this.tool===2){const v=A*M*(y>28?.67:S>110?.19:.029);c[p]=Math.round(A-v),c[p+1]=y*(1-.37*M),c[p+3]=Math.min(255,w+v*.83),c[p+2]=Math.max(S,78*M)}else if(S>45&&w<18&&(c[p]=Math.round(A*(1-.08*M))),c[p+1]=y*(1-.53*M),c[p+2]=S*(1-.89*M),c[p+3]=w*(1-.12*M),S>12&&y<95){const v=h?((x+.5-s)*u-(_+.5-r)*f)*h/ti:void 0;this.onWipe?.(p,S-c[p+2],v)}(c[p]!==A||c[p+1]!==y||c[p+2]!==S||c[p+3]!==w)&&(this.modified=!0)}this.modified&&(this.dirty=!0,this.used|=1<<this.tool,this.lastTool=this.tool)}finishData(){let e=0;const t=this.zones.map(r=>{let s=0;for(const o of r){const c=1-this.data[o]/this.base[o],l=$n((this.data[o+1]+this.data[o+3]*2)/158),u=this.data[o+2]/255;(this.data[o+1]>74||this.data[o+3]>76||this.data[o]>98)&&e++,s+=c*(1-.38*l-.155*u)}return s/r.length}),n=t.reduce((r,s)=>r+s,0)/5;return{score:Math.min(e>62?99:100,Math.round(100*$n(n/.985))),weakest:t.indexOf(Math.min(...t)),levels:t}}score(){return this.finishData().score}}class Iv extends ht{constructor(e,t,n,a=128){if(t<=0||n<=0||a<=0)throw new Error("THREE.GroundedSkybox: height, radius, and resolution must be positive.");const r=new Qi(n,2*a,a);r.scale(1,1,-1);const s=r.getAttribute("position"),o=new I;for(let c=0;c<s.count;++c)if(o.fromBufferAttribute(s,c),o.y<0){const l=-t*3/2,u=o.y<l?-t/o.y:1-o.y*o.y/(3*l*l);o.multiplyScalar(u),o.toArray(s.array,3*c)}s.needsUpdate=!0,super(r,new Pr({map:e,depthWrite:!1}))}}const fa=new I;function Qt(i,e,t,n,a,r){const s=2*Math.PI*a/4,o=Math.max(r-2*a,0),c=Math.PI/4;fa.copy(e),fa[n]=0,fa.normalize();const l=.5*s/(s+o),u=1-fa.angleTo(i)/c;return Math.sign(fa[t])===1?u*l:o/(s+o)+l+l*(1-u)}class vi extends ai{constructor(e=1,t=1,n=1,a=2,r=.1){const s=a*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:a,radius:r},s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new I,l=new I,u=new I(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,x=f.length/6,_=new I,g=.5/s;for(let p=0,C=0;p<f.length;p+=3,C+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[p+0]=u.x*Math.sign(c.x)+l.x*r,f[p+1]=u.y*Math.sign(c.y)+l.y*r,f[p+2]=u.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/x)){case 0:_.set(1,0,0),h[C+0]=Qt(_,l,"z","y",r,n),h[C+1]=1-Qt(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),h[C+0]=1-Qt(_,l,"z","y",r,n),h[C+1]=1-Qt(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),h[C+0]=1-Qt(_,l,"x","z",r,e),h[C+1]=Qt(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),h[C+0]=1-Qt(_,l,"x","z",r,e),h[C+1]=1-Qt(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),h[C+0]=1-Qt(_,l,"x","y",r,e),h[C+1]=1-Qt(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),h[C+0]=Qt(_,l,"x","y",r,e),h[C+1]=1-Qt(_,l,"y","x",r,t);break}}static fromJSON(e){return new vi(e.width,e.height,e.depth,e.segments,e.radius)}}const Uv=""+new URL("wash-bay-CB-dOqEL.webp",import.meta.url).href;function Nv(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),a=new Set(Object.keys(i[0].morphAttributes)),r={},s={},o=i[0].morphTargetsRelative,c=new Wt;let l=0;for(let u=0;u<i.length;++u){const f=i[u];let d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in f.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in f.morphAttributes){if(!a.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.morphAttributes[h])}if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(t){let u=0;const f=[];for(let d=0;d<i.length;++d){const h=i[d].index;for(let x=0;x<h.count;++x)f.push(h.getX(x)+u);u+=i[d].attributes.position.count}c.setIndex(f)}for(const u in r){const f=yc(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in s){const f=s[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){const h=[];for(let _=0;_<s[u].length;++_)h.push(s[u][_][d]);const x=yc(h);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}}return c}function yc(i){let e,t,n,a=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=u.gpuType),a!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const s=new e(r),o=new jt(s,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let d=0,h=u.count;d<h;d++)for(let x=0;x<t;x++){const _=u.getComponent(d,x);o.setComponent(d+f,x,_)}}else s.set(u.array,c);c+=u.count*t}return a!==void 0&&(o.gpuType=a),o}const qt=Math.PI,ur=1578775,Un=2762018,pa=1670517,fn=16771525,Mt=13223096,ma=1.1;function Vv(i,e){const t=new Wi;i.add(t);const n=[],a=new Map,r=[[],[],[],[]];let s,o=-1;function c(M,A,y="paint",S=[0,0,0],w=[0,0,0]){M.rotateX(w[0]),M.rotateY(w[1]),M.rotateZ(w[2]),M.translate(...S);const v=s!==void 0,b=[v,y,A,o].join("/");let R=a.get(b);if(!R){const N=y==="steel"||y==="hub",L=y==="glass"||y==="light",F=new Vn({color:A,roughness:N?.138:L?.09:y==="paint"?.174:.77,metalness:N?.94:y==="paint"?.41:y==="glass"?.32:y==="light"?.6:.02,envMapIntensity:N?1.44:L?1.92:y==="paint"?1.73:.54});y==="glass"&&(F.transparent=!0,F.opacity=.39,F.depthWrite=!1,F.side=pn,F.forceSinglePass=!0),y==="light"&&F.emissive.setHex(A).multiplyScalar(.11),v&&e(F),R={m:F,list:[],wash:v,kit:o},a.set(b,R)}M.index||M.setIndex(Array.from({length:M.attributes.position.count},(N,L)=>L));const D=M.attributes.position,P=new jt(new Float32Array(D.count*2),2);if(s!==void 0)for(let N=0;N<D.count;N++){const L=D.getX(N),F=D.getY(N),X=D.getZ(N),K=s>=2&&s<=3&&F<1.1&&Math.abs(L)>.655?Math.sign(L)*.71*Math.max(0,1.735-Math.abs(X))*gi.smoothstep(Math.abs(L),.655,.79):0;P.setXY(N,...xu(s,L+K,F,X))}M.setAttribute("uv",P),M.clearGroups(),R.list.push(M)}const l=(M,A,y,S=.012,w="paint",v=[0,0,0])=>c(S>0?new vi(...A,2,S):new ai(...A),y,w,M,v),u=(M,A,y,S="steel")=>c(new Qi(1,24,14).scale(...A),y,S,M),f=(M,A,y,S,w="steel",v=!1,b=36)=>c(new Va(A,A,y,b),S,w,M,v?[0,0,qt/2]:[qt/2,0,0]),d=(M,A,y,S,w="steel",v=!1)=>c(new Uo(A,y,8,44),S,w,M,v?[0,qt/2,0]:[0,0,0]);function h(M,A,y,S="seal"){const w=M.map(b=>new I(...b)),v=w.length===2?new Jc(w[0],w[1]):new Zc(w);c(new No(v,w.length===2?1:Math.max(8,M.length*2),A,7,!1),y,S)}function x(M,A,y,S,w="paint",v=!1){const b=new na(1,1,A,y);for(let R=0;R<=y;R++)for(let D=0;D<=A;D++)b.attributes.position.setXYZ(R*(A+1)+D,...M(v?1-D/A:D/A,1-R/y));b.computeVertexNormals(),c(b,S,w)}const _=(M,A,y)=>M+(A-M)*y,g=M=>Math.sqrt(Math.max(0,.354**2-(Math.abs(M)-ma)**2)),p=M=>.831-.023*((M-.84)/.57)**2;for(const M of[-1,1]){s=M===1?0:1,x((w,v)=>{const b=_(1.584,-1.584,w),R=_(.287+g(b),1.099,v);return[M*p(R),R,b]},160,9,pa,"paint",M<0);for(const w of[-ma,ma]){const v=[];for(let b=0;b<=30;b++){const R=b*qt/30,D=.294+.353*Math.sin(R);v.push([M*(p(D)+.005),D,w+.353*Math.cos(R)])}h(v,.018,pa,"paint"),h(v.map(([b,R,D])=>[b-M*.012,R-.012,D]),.011,ur)}for(const w of[-1,1])s=w<0?3:2,x((R,D)=>{const P=R*qt/2,N=_(.287,1.099,D);return[M*(p(N)-.151+.151*Math.cos(P)),N,w*(1.584+.151*Math.sin(P))]},14,10,pa,"paint",w*M>0);s=M===1?0:1,l([M*.827,.378,0],[.024,.044,1.42],pa,.012),l([M*.828,.705,0],[.017,.018,3.13],4428167,.007);for(const w of[-.72,.563,1.542])h([[M*.831,.695,w],[M*.834,.935,w],[M*.828,1.115,w],[M*.81,1.705,w]],.0045,1978415);for(const w of[.695,.409])l([M*.836,.989,w],[.015,.05,.2],ur,.007,"seal"),l([M*.85,1.004,w],[.024,.028,.175],Mt,.011,"steel"),f([M*.845,.923,w+.051],.013,.018,Mt,"steel",!0);for(let w=0;w<7;w++)l([M*.832,.76+w*.036,-1.329],[.017,.016,.323],1456697,.006,"seal");const A=w=>.827-(w-1.1)*.054,y=w=>1.7-(w-1.1)*.397;x((w,v)=>{const b=1.099+.098*v;return[M*A(b),b,_(y(b),-1.66,w)]},32,3,fn,"paint",M<0);const S=[[-1.647,-.748],[-.681,.509],[.586,1.62]];for(const[w,v]of S){const b=(R,D,P=0)=>{const N=_(1.188,1.772,D),L=.045*(1-Math.sqrt(Math.max(0,1-Math.max(0,1-Math.min(D,1-D)*13)**2)));return[M*(A(N)+P+.008*Math.sin(qt*R)*Math.sin(qt*D)),N,_(v-(v>1?.211*D:0)-L,w+L,R)]};x(b,12,24,5138287,"glass",M<0);for(const R of[0,1])h(Array.from({length:25},(D,P)=>b(R,P/24,.002)),.019,Un),h(Array.from({length:16},(D,P)=>b(P/15,R,.002)),.017,Un);v>1&&h([b(.21,0,.008),b(.21,1,.008)],.013,Mt,"steel"),v<1&&h([b(.46,0,.006),b(.46,1,.006)],.011,Un)}for(const w of[-1.657,-.713,.549])l([M*.8,1.48,w],[.056,.622,w<-1?.114:.076],fn,.012,"paint",[0,0,M*.053]);h([[M*.816,1.765,1.445],[M*.828,1.14,1.686],[M*.813,1.065,1.652]],.051,fn,"paint"),h([[M*.797,1.79,-1.635],[M*.822,1.13,-1.655]],.06,fn,"paint"),l([M*.806,1.801,-.115],[.069,.084,3.175],fn,.023),h([[M*.838,1.081,-1.595],[M*.838,1.081,1.58]],.009,Mt,"steel");for(const w of[-ma,ma]){const v=b=>[b*M,.303,w];s=void 0,x((b,R)=>[.66*M,.296+R*Math.sqrt(Math.max(0,.355**2-((b-.5)*.71)**2)),w+(.5-b)*.71],42,2,1052430,"seal",M<0),s=M===1?0:1,f(v(.743),.278,.178,ur,"tire",!0,56);for(const b of[.677,.726,.774,.805])d(v(b),.259,.045,2236704,"tire",!0);for(const b of[.218,.235,.251])d(v(.848),b,.0035,3683635,"tire",!0);for(let b=0;b<54;b++){const R=b*qt/27;l([M*.744,.303+Math.cos(R)*.301,w+Math.sin(R)*.301],[.142,.009,.021],1184273,0,"tire",[R,.12,0])}for(f(v(.838),.189,.025,2434340,"seal",!0),d(v(.853),.182,.012,Mt,"steel",!0),o=0;o<4;o++){const b=o===2,R=o===3,D=o===1,P=D?14853171:R?2565158:b?Mt:fn;if(f(v(.858),.174,.018,b?Mt:D||R?1578777:fn,b?"hub":"paint",!0),d(v(.875),.167,.009,R?12875841:Mt,"hub",!0),b){u(v(.865),[.052,.162,.162],Mt,"hub");continue}const N=D?16:R?5:10;for(let L=0;L<N;L++){const F=L*2*qt/N,X=D||R?.1:.133,K=[M*.875,.303+Math.cos(F)*X,w+Math.sin(F)*X];o?l(K,[.026,.138,R?.048:.016],P,.005,"hub",[F,0,0]):f(K,.019,.008,2368032,"seal",!0,12)}if(u(v(.877),[.032,o?.055:.099,o?.055:.099],o?P:Mt,"hub"),o)for(let L=0;L<5;L++)f([M*.894,.303+Math.sin(2*qt*L/5)*.062,w+Math.cos(2*qt*L/5)*.062],.012,.023,Mt,"hub",!0,6)}o=-1}}for(const M of[1,-1]){s=M===1?2:3,x((S,w)=>{const v=_(.287,1.1,w);return[_(.151-p(v),p(v)-.151,S),v,M*(1.735+.013*Math.sin(qt*S)*Math.sin(qt*w))]},20,11,pa,"paint",M<0);const A=S=>M>0?1.708-.257*S:-1.708+.046*S,y=(S,w)=>[(S-.5)*(1.59-.054*w),1.157+.617*w,A(w)+M*.029*Math.sin(qt*S)*Math.sin(qt*w)];x(y,26,14,6321786,"glass",M<0);for(const S of[0,1])h(Array.from({length:14},(w,v)=>y(v/13,S)),.023,Un),h(Array.from({length:14},(w,v)=>y(S,v/13)),.026,Un);l([0,1.126,M*1.669],[1.646,.085,.149],fn,.041),l([0,1.799,A(1)],[1.631,.078,.123],fn,.033),l([0,.326,M*1.771],[1.716,.112,.117],Mt,.04,"steel");for(const S of[-1,1])if(l([S*.645,.328,M*1.831],[.077,.137,.043],Un,.02,"seal"),M<0){l([S*.647,.649,-1.745],[.146,.345,.051],Un,.024,"seal");for(let w=0;w<3;w++)l([S*.647,.548+w*.105,-1.77],[.117,.096,.029],[15020054,11667203,16741380][w],.013,"light")}}s=2;for(const M of[-1,1]){const A=.589*M;f([A,.755,1.743],.174,.061,Un,"seal"),d([A,.755,1.779],.147,.022,Mt),d([A,.755,1.786],.129,.008,4538423),u([A,.755,1.783],[.127,.127,.042],15525333,"light");for(let S=-7;S<=7;S++){const w=S*.016,v=Math.sqrt(.125**2-w*w);h([[A+w,.755-v,1.789],[A+w,.755,1.783+.042*v/.125],[A+w,.755+v,1.789]],.0022,11577238,"steel")}l([A,1.002,1.75],[.182,.088,.041],Un,.021,"seal"),l([A,1.002,1.77],[.157,.067,.026],15496465,.014,"light"),f([M*.396,.455,1.8],.081,.065,Mt),u([M*.396,.455,1.837],[.068,.068,.02],16760134,"light"),h([[M*.758,1.112,1.698],[M*.892,1.344,1.68],[M*.955,1.409,1.627]],.014,Mt,"steel"),u([M*.965,1.411,1.635],[.093,.098,.044],Mt),u([M*.965,1.411,1.61],[.085,.088,.026],5400438);const y=M*.384;f([y+.206,1.128,1.745],.025,.03,Mt),h([[y+.206,1.128,1.76],[y-.082,1.2,1.727]],.009,Mt,"steel"),h([[y-.321,1.203,1.711],[y,1.229,1.717],[y+.26,1.239,1.7]],.011,1579546)}for(let M=-9;M<=9;M++)l([M*.042,.652,1.75],[.024,.159,.018],1185557,.009,"seal");l([0,.446,1.752],[.546,.067,.032],1382167,.012,"seal"),s=3,l([0,.64,-1.753],[.466,.184,.026],2769475,.012,"seal"),l([0,.64,-1.769],[.402,.142,.019],14736836,.008),l([0,.819,-1.77],[.181,.041,.04],Mt,.012,"steel");for(const M of[-1,1])h([[M*.544,.393,-1.746],[M*.553,.795,-1.744],[M*.562,1.08,-1.745]],.0045,3159350);h([[-.32,1.205,-1.736],[.2,1.34,-1.733]],.012,ur),s=4,l([0,1.862,-.113],[1.68,.181,3.247],fn,.089),l([0,1.803,-.113],[1.697,.035,3.256],14865079,.015);for(let M=-3;M<=3;M++)l([M*.19,1.952,-.13],[.056,.018,2.814],fn,.009);s=void 0,l([0,.475,0],[1.328,.39,3.352],1513753,.038,"seal"),l([0,1.031,1.46],[1.53,.234,.401],3551533,.036,"leather"),l([0,1.746,1.414],[.275,.086,.041],1579032,.02,"seal");for(const M of[-1,1])for(const A of[-1.075,-.241,.649]){l([M*.383,1.133,A],[.621,.534,.171],5323307,.069,"leather",[.14,0,0]),l([M*.383,1.46,A-.063],[.389,.186,.124],4534822,.05,"leather");for(let y=-3;y<=3;y++)l([M*.383+y*.066,1.225,A+.066],[.053,.26,.034],6309431,.014,"leather",[.14,0,0])}d([-.386,1.168,1.249],.191,.017,2300950,"seal"),h([[-.57,1.174,1.246],[-.386,1.156,1.238],[-.201,1.174,1.246]],.011,Mt,"steel"),f([-.386,1.166,1.235],.051,.119,1512982,"seal");for(const M of a.values()){const A=Nv(M.list,!1),y=new ht(A,M.m);if(t.add(y),M.wash){let S=0;const w=M.list.map(D=>{D.computeBoundingBox();const P={start:S,count:D.index.count,bounds:D.boundingBox};return S+=P.count,P}),v=new Po,b=new tt,R=y.raycast.bind(y);A.computeBoundingBox(),A.computeBoundingSphere(),y.raycast=(D,P)=>{if(v.copy(D.ray).applyMatrix4(b.copy(y.matrixWorld).invert()),!!v.intersectsBox(A.boundingBox))try{for(const N of w)v.intersectsBox(N.bounds)&&(A.setDrawRange(N.start,N.count),R(D,P))}finally{A.setDrawRange(0,1/0)}},n.push(y)}M.kit>=0&&r[M.kit].push(y);for(const S of M.list)S.dispose()}function C(M){r.forEach((A,y)=>{for(const S of A)S.visible=M===y})}return C(0),{car:t,outside:n,wheels:C}}class Fv{constructor(e){this.count=0,this.debt=0,this.dirty=!1,this.absorb=(t,n,a)=>{if(n<5)return;const r=this.pixels;r[t+3]===0&&(this.live[this.count++]=t);const s=r[t+2]*r[t+3]/255;if(a!==void 0){const o=Math.min(255,Math.max(0,128+Math.round(605*a)));r[t]=r[t+1]===0?o:Math.round((s*r[t]+o*n)/(s+n)),r[t+1]=255}r[t+2]=Math.min(255,s+n),r[t+3]=255,this.dirty=!0},this.clear=()=>{this.count&&this.pixels.fill(0),this.dirty=this.dirty||this.count>0,this.count=this.debt=0},this.pixels=new Uint8Array(e*e*4),this.live=new Uint32Array(e*e)}step(e){const t=this.pixels;if(this.count){this.debt+=e*278;const a=Math.floor(this.debt);if(this.debt-=a,a){let r=0;for(let s=0;s<this.count;s++){const o=this.live[s];if(t[o+3]<=a){t[o]=t[o+1]=t[o+2]=t[o+3]=0;continue}t[o+3]=t[o+3]-a,this.live[r++]=o}this.count=r,this.dirty=!0}}const n=this.dirty;return this.dirty=!1,n}}const kv=`
uniform sampler2D dryingMap;
uniform float showFilm;
uniform vec3 towelPoint,towelRight,towelUp;
uniform vec4 towelTravel;
struct CapW { vec2 slope; float body; float rim; float glint; };
CapW lensW(vec2 at, float r, float pixel, float stretch, float wet){
 vec2 p=at/vec2(r,r*stretch);
 float d=length(p);
 float aa=clamp(.46*pixel/r,.065,1.18);
 float disk=(1.-smoothstep(1.-aa,1.+aa,d))*wet;
 float edge=disk*smoothstep(.45,1.,d);
 // A broad lower caustic and a smaller highlight on the light-facing shoulder.
 float shine=1.-smoothstep(.065,.31+aa*.84,length(p-vec2(-.32,.42)));
 float base=smoothstep(.10,.82,-p.y)*(1.-smoothstep(.67,1.+aa,d));
 return CapW(p*disk*.78,disk,edge,(shine*1.04+base*.48)*disk);
}
`,qv=`
vec2 uvW=patchUV*7.111111;
vec2 duW=dFdx(uvW),dvW=dFdy(uvW);
float pixelW=max(.00012,min(length(duW),length(dvW)));
vec4 markW=texture2D(dryingMap,patchUV);
float afterW=markW.b*markW.a*showFilm*(1.-waterW);
float ridgeW=0.,trailW=0.,trickleW=0.,filmW=0.;
CapW capW=CapW(vec2(0.),0.,0.,0.);
if(waterW>.012||afterW>.004){
 float exposedW=(1.-sudsW)*(1.-slickW*.8);
 vec3 fromPadW=panelPoint-towelPoint;
 float leadW=dot(fromPadW,towelTravel.xyz);
 // Confine the meniscus to the forward edges of the actual folded cloth.
 vec2 onPadW=vec2(dot(fromPadW,towelRight),dot(fromPadW,towelUp));
 vec2 edgeW=abs(onPadW)-vec2(.135,.077);
 float rimDistW=length(max(edgeW,vec2(0.)))+min(max(edgeW.x,edgeW.y),0.)-.031-.008*rippleW.x;
 ridgeW=towelTravel.w*smoothstep(.02,.095,leadW)*max(waterW,.52*afterW)*exposedW*
     (1.-smoothstep(.0,.012,abs(rimDistW)))*smoothstep(.27,.8,flowW)*
     (1.-smoothstep(.2,.25,length(fromPadW)));
 vec2 outwardW=vec2(patchUV.y>.66||patchUV.x<.586?fromPadW.z:fromPadW.x,
                         patchUV.y>.66?fromPadW.x:fromPadW.y);
 vec2 pushedW=uvW-outwardW*(.19*ridgeW);
 // A second, sparse population of larger drops. Only the heaviest ones
 // sag and release down upright panels, each with its own speed and phase.
 vec2 cellsW=pushedW*vec2(12.4,10.2);
 float colW=floor(cellsW.x);
 vec4 laneW=texture2D(gritMap,(vec2(colW,102.)+.5)/128.);
 float movingW=patchUV.y<.66?smoothstep(.43,.97,laneW.x):0.;
 float ageW=runoff*(.39+laneW.z*.52)+laneW.y*6.283;
 cellsW.y+=laneW.z*9.+movingW*(ageW-.78*sin(ageW));
 vec4 seedW=texture2D(gritMap,(floor(cellsW)+.5)/128.);
 vec2 offW=fract(cellsW)-.5-(seedW.xy-.5)*.56;
 float heavyW=max(.53*movingW,seedW.b*seedW.b);
 offW.x+=.022*movingW*sin(uvW.y*38.+colW);
 float amountW=smoothstep(.1,.7,waterW)*exposedW;
 float bigW=smoothstep(.11,.52,seedW.a)*amountW;
 float radiusW=(.0044+.0096*heavyW)*(.45+.55*waterW);
 float stretchW=1.+movingW*(.36+.58*heavyW);
 CapW largeW=lensW(offW/vec2(12.4,10.2),radiusW,pixelW,stretchW,bigW);
 trickleW=bigW*heavyW*movingW*smoothstep(.03,.18,offW.y)*(1.-smoothstep(.19,.34,offW.y))
          *(1.-smoothstep(.012,.066,abs(offW.x)));
 vec2 fineW=pushedW*26.3+vec2(12.3,43.97);
 vec4 dotSeedW=texture2D(gritMap,(floor(fineW)+.5)/128.);
 float beadSizeW=.0014+.0058*dotSeedW.z*dotSeedW.z;
 float fineCoverW=smoothstep(.37,.89,dotSeedW.a)*amountW*smoothstep(.14,.77,beadSizeW/pixelW);
 CapW smallW=lensW((fract(fineW)-.5-(dotSeedW.xy-.5)*.62)/26.3,
                     beadSizeW,pixelW,1.,fineCoverW*(1.-largeW.body));
 capW.slope=smallW.slope+largeW.slope;
 capW.body=smallW.body+largeW.body;
 capW.rim=smallW.rim+largeW.rim;
 capW.glint=largeW.glint+.49*smallW.glint;
 // Only water absorbed by a moving towel leaves short-lived directional lines.
 float stripeW=markW.r/max(.001,markW.g);
 float fibersW=noiseW(vec2(stripeW*63.,17.5))*.62+noiseW(vec2(stripeW*26.,3.5))*.38;
 trailW=markW.g*smoothstep(.36,.83,fibersW)*afterW*exposedW*(.55+.45*flowW);
 filmW=clamp(.12*afterW+trailW*.51+ridgeW+trickleW*.49,0.,1.);
 diffuseColor.rgb*=1.-.17*filmW-.10*capW.body;
 diffuseColor.a=mix(diffuseColor.a,1.,capW.body*.36);
}
`,Bv=`
vec3 dpW=dFdx(-vViewPosition),dqW=dFdy(-vViewPosition);
vec3 rightW=cross(dqW,normal),upW=cross(normal,dpW);
vec3 basisXW=rightW*duW.x+upW*dvW.x;
vec3 basisYW=rightW*duW.y+upW*dvW.y;
float normScaleW=inversesqrt(max(1.e-20,max(dot(basisXW,basisXW),dot(basisYW,basisYW))));
normal=normalize(normal+normScaleW*(basisXW*capW.slope.x+basisYW*capW.slope.y));
`,Ov=`
outgoingLight*=1.-capW.rim*.48;
outgoingLight+=vec3(.85,.94,1.)*(capW.glint+.032*filmW+.056*trailW+.064*ridgeW+.071*trickleW);
`,zv=`
uniform sampler2D finishMap,gritMap;
uniform float runoff,inspectionEdge;
uniform sampler2D beforeWashMap;
varying vec2 clipWash;
varying vec2 patchUV;
varying vec3 panelPoint;
float noiseW(vec2 p){return texture2D(gritMap,p/128.).r;}
`,Gv=`
// Sample dried deposits in object space to avoid stretching them across mouldings and rounded panels.
vec2 pW=vec2(panelPoint.x+.706*panelPoint.z,panelPoint.y-.615*panelPoint.z);
vec2 fallW=vec2(panelPoint.x+.81*panelPoint.z,panelPoint.y);
vec2 rippleW=vec2(noiseW(pW*88.),noiseW(pW*83.))-.5;
vec4 stateW=texture2D(finishMap,patchUV+rippleW*.0015);
// The before side uses precisely the same mesh, UV and angle. A strip of
// reflected inspection light catches only the clear coat exposed by washing.
float polishW=0.;
if(inspectionEdge<1.1){
 float sx=.5+.5*clipWash.x/clipWash.y;
 float distW=sx-inspectionEdge;
 vec4 untreated=texture2D(beforeWashMap,patchUV+rippleW*.0015);
 float exposed=smoothstep(.0,.43,(untreated.r-stateW.r)/max(.045,untreated.r));
 polishW=exposed*(1.-smoothstep(.22,.73,roughness))*(1.-smoothstep(.02,.28,stateW.r+stateW.g+stateW.a))
    *(.058*exp(-380.*distW*distW)+.32*exp(-32000.*distW*distW));
 stateW=mix(stateW,untreated,smoothstep(-.002,.002,distW));
}
float detailW=texture2D(gritMap,pW*.85).g;
float sandyW=noiseW(pW*7.)*.25+noiseW(pW*18.)*.26+noiseW(pW*43.)*.22+detailW*.16+noiseW(pW*203.)*.11;
float sprayW=smoothstep(.69,.88,detailW)*smoothstep(.065,.45,stateW.r);
float earthW=max(sprayW,smoothstep(.264,.69,stateW.r+(sandyW-.5)*1.19))*smoothstep(.01,.12,stateW.r);
float waterW=stateW.b;
float slickW=stateW.a;
vec3 earthColor=mix(vec3(.047,.018,.007),vec3(.368,.221,.117),smoothstep(.15,.83,sandyW));
earthColor*=1.+rippleW.x*.21-waterW*.58;
vec2 cellW=fract(pW*98.+rippleW*.61)-.5;
float flowW=noiseW(vec2(fallW.x*38.,fallW.y*4.+runoff*.25));
float foamTrail=0.;
if(patchUV.y<.66){
 foamTrail=texture2D(finishMap,patchUV+vec2(0.,.022*pow(flowW,3.))).g;
}
float sudsW=smoothstep(.013,.91,max(stateW.g,foamTrail*.77)+(sandyW-.5)*.49)*smoothstep(.01,.21,max(stateW.g,foamTrail*.63));
float beadW=length(cellW);
vec3 foamW=mix(vec3(.39,.45,.51),vec3(1.,.99,.94),.62+.57*rippleW.x+.18*sandyW);
foamW-=smoothstep(.15,.42,beadW)*.21+slickW*.3;
foamW+=.29*(1.-smoothstep(.01,.07,abs(beadW-.38)));
diffuseColor.rgb=mix(diffuseColor.rgb,mix(earthColor,vec3(.094,.045,.013),slickW*.62),max(earthW,slickW*.74));
diffuseColor.rgb=mix(diffuseColor.rgb,foamW,sudsW);
float layerW=max(max(earthW,sudsW),slickW);
float ledgeW=smoothstep(.0,.034,1.083-panelPoint.y)*(1.-smoothstep(.034,.106,1.083-panelPoint.y));
float lowerW=smoothstep(.12,.75,panelPoint.y);
diffuseColor.rgb*=(.56+.44*lowerW)*(1.-.19*ledgeW);
diffuseColor.a=mix(diffuseColor.a,1.,max(layerW,waterW*.23));
`;function Wv(i,e,t,n){const a=[],r=new Vn({color:12434614,metalness:.9,roughness:.21}),s=new Vn({color:1975334,roughness:.58}),o=new Vn({color:14191913,metalness:.68,roughness:.23}),c=new I,l=new I,u=new I(0,1,0),f=new tt,d=new ro(new Qi(1,5,4),new Pr({color:14741498,transparent:!0,opacity:.67,depthWrite:!1}),150);d.frustumCulled=!1,d.visible=!1,i.add(d);for(let p=0;p<4;p++){let C=function(A,y,S,w,v){const b=new ht(A,y);return b.position.set(S,w,v),M.add(b),b};const M=new Wi;if(M.visible=!1,i.add(M),a.push(M),p<2){const A=(y,S,w,v,b)=>C(new Va(y,S,w,20),b,0,v,0);A(.032,.042,.14,-.07,s),A(.033,.033,.022,0,o),A(.022,.022,.026,.018,r),A(.022,.022,.21,-.215,r),A(.048,.049,.29,-.42,s);for(let y=0;y<10;y++)A(.052,.051,.009,-.286-.021*y,s);A(.054,.054,.032,-.539,o),C(new vi(.135,.37,.115,2,.024),s,0,-.7,0),p===1&&(A(.103,.11,.268,-.746,new Vn({color:15722189,roughness:.43})).position.x=.115)}else{const A=new Vn({color:p===2?16758304:7321823,roughness:.98}),y=C(new vi(.313,.196,p===2?.119:.054,3,.037),A,0,0,.058);if(p===2){const S=new ro(new Qi(1,6,4),new Vn({color:13530640}),142);for(let w=0;w<142;w++){const v=.002+.004*Math.abs(Math.sin(w*38));S.setMatrixAt(w,f.makeScale(v,v,.002).setPosition(.122*Math.sin(w*863),.073*Math.sin(w*151),.059))}y.add(S)}else C(new vi(.312,.19,.035,2,.015),A,0,0,.094),C(new vi(.303,.182,.024,2,.011),A,.012,.01,.117)}}const h=new I,x=new I,_=new I,g=new ht(new Do(1,1,28,1,!0),new $t({transparent:!0,depthWrite:!1,side:pn,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){gl_FragColor=vec4(.88,.94,1.,(.13+.14*sin(127.*v.x)*sin(127.*v.x))*(.7+v.y*.32));}"}));return g.visible=!1,i.add(g),(p,C,M,A,y)=>{if(a.forEach((w,v)=>w.visible=!!C&&v===y),d.visible=g.visible=!!C&&y<2,!C)return;const S=a[y];if(h.set(1,0,0).applyQuaternion(p.quaternion),x.set(0,1,0).applyQuaternion(p.quaternion),_.set(0,0,1).applyQuaternion(p.quaternion),y>=2){S.position.copy(C).addScaledVector(M,.018),S.quaternion.setFromUnitVectors(new I(0,0,1),M),S.rotateZ(-.39+.085*Math.sin(A*7)),y===3&&(t.set(1,0,0).applyQuaternion(S.quaternion),n.set(0,1,0).applyQuaternion(S.quaternion));return}S.position.copy(C).addScaledVector(h,.427).addScaledVector(x,-.375).addScaledVector(_,.57),l.subVectors(C,S.position),S.quaternion.setFromUnitVectors(u,l.clone().normalize()),g.position.copy(C).lerp(S.position,.5),g.scale.set(e.radius,l.length(),e.radius),g.quaternion.setFromUnitVectors(u,l.clone().normalize().negate());for(let w=0;w<150;w++){const v=(w*.618+A*(3.11+.38*Math.sin(w*75)))%1;c.copy(S.position).lerp(C,v),c.addScaledVector(h,v*e.radius*Math.cos(w*1.4)).addScaledVector(x,v*e.radius*.81*Math.sin(w*3.71)),w>91&&c.copy(C).addScaledVector(M,.17*Math.sin(v*_u)).addScaledVector(h,.223*v*Math.sin(w*38)).addScaledVector(x,.16*v*Math.cos(w*13)-.35*v*v);const b=y===1?.007+.012*v:.002+.005*v,R=y===1?b:w>91?.014:.029;d.setMatrixAt(w,f.makeRotationFromQuaternion(S.quaternion).scale(new I(b,R,b)).setPosition(c))}d.instanceMatrix.needsUpdate=!0}}const _u=Math.PI;function Hv(i,e){const t=new Hi(e.data,rt,rt,zt);t.magFilter=t.minFilter=St,t.needsUpdate=!0;const n=new Hi(e.base,rt,rt,zt);n.magFilter=n.minFilter=St,n.needsUpdate=!0;const a=new Uint8Array(16384*4);let r=724;for(let v=0;v<a.length;v++)r=Math.imul(r,1664525)+1013904223>>>0,a[v]=r>>>24;const s=new Hi(a,128,128,zt);s.magFilter=s.minFilter=St,s.wrapS=s.wrapT=Ar,s.needsUpdate=!0;const o=new Fv(rt);e.onWipe=o.absorb,e.clearFilm=o.clear;const c=new Hi(o.pixels,rt,rt,zt);c.magFilter=c.minFilter=St,c.needsUpdate=!0;const l=new I,u=new I,f=new I,d=new dt(0,0,0,0),h=new I,x=new I;let _=!1;const g={inspectionEdge:{value:2},beforeWashMap:{value:n},finishMap:{value:t},gritMap:{value:s},runoff:{value:0},towelRight:{value:h},towelUp:{value:x},dryingMap:{value:c},showFilm:{value:0},towelPoint:{value:l},towelTravel:{value:d}};function p(v){v.onBeforeCompile=b=>{Object.assign(b.uniforms,g),b.vertexShader=`varying vec2 clipWash;varying vec2 patchUV;varying vec3 panelPoint;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
patchUV=uv;panelPoint=position;`).replace("#include <project_vertex>",`#include <project_vertex>
clipWash=gl_Position.xw;`),b.fragmentShader=zv+kv+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Gv+qv).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor*(1.-.6*waterW),.84-.34*waterW,layerW);
roughnessFactor=mix(roughnessFactor,.055,min(1.,capW.body+filmW*.66));`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-layerW;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+Bv).replace("#include <opaque_fragment>",Ov+`
outgoingLight+=polishW*vec3(.86,.94,1.);
#include <opaque_fragment>`)}}i.clear(),i.background=new ze(4799538),i.environment=null;const C=new Er(16771792,2.16);C.position.set(4.6,6.8,-2.13);const M=new Er(16774378,1.25);M.position.set(-3,4,5),i.add(C,M,new so(16773858,7361601,1.05));const A=Vv(i,p),y=Wv(i,e,h,x);A.car.visible=!1;const S=new ht(new na(6,8),new $t({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 ground;void main(){ground=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 ground;
   void main(){
    vec2 a=abs(ground);
    float tire=length((a-vec2(.74,1.1))*vec2(1.,.8));
    float base=length(max(vec2(0.),a-vec2(.59,1.48)));
    float diff=length(max(vec2(0.),abs(ground+vec2(.27,.14))-vec2(.69,1.45)));
    float o=.71*exp(-base*base*7.)+.23*exp(-diff*diff*2.5)+.65*exp(-tire*tire*25.);
    gl_FragColor=vec4(.047,.029,.013,min(.975,o));
   }`}));S.position.y=.009,S.rotation.x=-_u/2,i.add(S),i.userData.ready=new Th().loadAsync(Uv).then(v=>{v.colorSpace=Kt;const b=v.clone();b.mapping=dr,b.needsUpdate=!0,i.environment=b,i.environmentIntensity=1.32;const R=new Iv(v,1.75,22,80);R.position.y=1.75,R.material.depthWrite=!0,R.material.toneMapped=!1,R.rotation.y=-.2,i.environmentRotation.y=-.2,i.add(R),A.car.visible=!0,A.car.updateMatrixWorld(!0)});let w=0;return{van:A,draw(v,b,R,D,P=!1,N=2){if(g.inspectionEdge.value=N,e.dirty&&(t.needsUpdate=!0,e.dirty=!1),o.step(v)&&(c.needsUpdate=!0),g.showFilm.value=P||e.done?0:1,!P&&R&&e.active&&e.tool===3&&!e.done){l.copy(R),f.subVectors(l,u);const L=f.length();_&&L>25e-5&&L<.4?(f.normalize(),d.set(f.x,f.y,f.z,Math.min(1,L/Math.max(.002,v*.36)))):d.w*=Math.exp(-v*14),u.copy(l),_=!0}else _=!1,d.w=0;w+=v,g.runoff.value=w,g.finishMap.value=P?n:t,A.wheels(!P&&e.mounted?e.gift+1:0),y(b,!P&&e.active&&!e.done?R:void 0,D,w,e.tool)}}}const ga=gi.clamp;class Xv{constructor(e,t){this.s=e,this.meshes=t,this.camera=new Pt(46,.57,.06,65),this.yaw=.55,this.tilt=.27,this.zoom=1,this.dx=0,this.dy=0,this.ray=new tu,this.normal=new I,this.rotating=!1,this.pivot={x:0,y:0},this.timer=0,this.touchedAt=-1e3,this.dragged=!1,this.liftCorrection=0,this.pinch=!1,this.resetButton=()=>{},this.hull=[];for(const n of[-1,1])for(const a of[-1,1])for(const r of[.2,1.87])this.hull.push(new I(n*.817,r,a*(a===1&&r>1?1.478:1.758))),this.hull.push(new I(n*.773,r===.2?.003:1.962,a*1.189));for(const n of[-1,1]){this.hull.push(new I(n*1.068,1.415,1.645));for(const a of[-1,1])this.hull.push(new I(n*.871,.34,a*1.827),new I(n*.848,1.895,a*1.739))}this.frame(this.camera,.57)}frame(e,t){this.camera=e,e.aspect=t,e.near=.055,e.far=65,e.clearViewOffset();const n=this.yaw,a=this.tilt,r=5.94;e.position.set(r*Math.cos(a)*Math.sin(n),.977+r*Math.sin(a),r*Math.cos(a)*Math.cos(n)),e.lookAt(0,.977,0),e.updateMatrixWorld(!0);let s=99,o=-99,c=-99,l=99;for(const x of this.hull){const _=x.clone().applyMatrix4(e.matrixWorldInverse);s=Math.min(s,-_.x/_.z),o=Math.max(o,-_.x/_.z),c=Math.max(c,-_.y/_.z),l=Math.min(l,-_.y/_.z)}const u=Math.max((o-s)/t/.935,(c-l)/.883)/2,f=this.s.done?1:this.zoom;e.fov=gi.radToDeg(2*Math.atan(u/f)),e.updateProjectionMatrix();const d=(s+o)/2/(u*t),h=(c+l)/2/u;e.projectionMatrix.elements[8]=d*f+(this.s.done?0:this.dx),e.projectionMatrix.elements[9]=h*f+(this.s.done?0:this.dy),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}reset(){this.yaw=.55,this.tilt=.27,this.zoom=1,this.dx=this.dy=0,this.cursor=this.tip=void 0,this.rotating=this.pinch=!1,this.update()}update(){this.frame(this.camera,this.camera.aspect),this.resetButton()}magnify(e,t=0,n=0){const a=ga(e,1,2.8),r=a/this.zoom;this.dx=ga((this.dx+t)*r-t,1-a,a-1),this.dy=ga((this.dy+n)*r-n,1-a,a-1),this.zoom=a,this.update()}bind(e,t){this.resetButton=t;const n=new Map,a=()=>{const[s,o]=Array.from(n.values());return{cx:(s.x+o.x)/2,cy:(s.y+o.y)/2,d:Math.max(14,Math.hypot(s.x-o.x,s.y-o.y))}};e.addEventListener("wheel",s=>{if(this.s.done||this.busy)return;s.preventDefault();const o=e.getBoundingClientRect();this.magnify(this.zoom*Math.exp(-s.deltaY*.0016),2*(s.clientX-o.left)/o.width-1,1-2*(s.clientY-o.top)/o.height)},{passive:!1}),e.addEventListener("pointerdown",s=>{this.s.done||s.pointerType!=="touch"||(n.set(s.pointerId,{x:s.clientX,y:s.clientY}),n.size===2&&(this.pinch=!0,this.s.end(!this.dragged&&performance.now()-this.touchedAt<170),this.rotating=!1,this.cursor=this.tip=void 0,e.setPointerCapture(s.pointerId)))},!0),e.addEventListener("pointermove",s=>{if(!n.has(s.pointerId))return;const o=n.size===2?a():null;if(n.set(s.pointerId,{x:s.clientX,y:s.clientY}),o&&this.pinch){const c=a(),l=e.getBoundingClientRect();this.zoom<1.035&&c.d<=o.d*1.01?(this.yaw-=(c.cx-o.cx)*4/l.width,this.tilt=ga(this.tilt+(c.cy-o.cy)*3/l.height,.045,1.47)):(this.dx-=2*(c.cx-o.cx)/l.width,this.dy+=2*(c.cy-o.cy)/l.height),this.magnify(this.zoom*c.d/o.d,2*(o.cx-l.left)/l.width-1,1-2*(o.cy-l.top)/l.height)}},!0);const r=s=>{n.delete(s.pointerId),n.size||(this.pinch=!1,t())};e.addEventListener("pointerup",r,!0),e.addEventListener("pointercancel",r,!0),window.addEventListener("blur",()=>{n.clear(),this.pinch=!1})}get busy(){return this.rotating||this.pinch||this.s.active}get point(){return this.tip}get direction(){return this.normal}hit(e,t){this.ray.setFromCamera(new Ce(e,-t),this.camera);const n=this.ray.intersectObjects(this.meshes.filter(s=>s.visible),!1)[0];if(!n?.uv||!n.face)return;this.normal.copy(n.face.normal).transformDirection(n.object.matrixWorld),this.normal.dot(this.ray.ray.direction)>0&&this.normal.negate(),this.tip=n.point;const{x:a,y:r}=n.uv;return{u:a,v:r,face:Au(a,r),world:n.point}}input(e,t){if(this.s.done||this.pinch)return;if(e==="cancel"){this.s.end(!0),this.cursor=this.tip=void 0,this.rotating=!1;return}const n=t.fingerZ??t.z;if(e==="down"){this.touchedAt=performance.now(),this.dragged=!1,this.liftCorrection=0;let a=this.hit(t.x,t.z);if(!a&&t.fingerZ!==void 0)for(const r of[.33,.67,1]){const s=(n-t.z)*r;if(a=this.hit(t.x,t.z+s),a){this.liftCorrection=s;break}}this.rotating=!a,this.cursor=t,this.pivot={x:t.x,y:n},a&&(this.s.begin(),this.s.stroke(a),this.timer=0);return}if(this.cursor){if(this.rotating)this.yaw-=(t.x-this.pivot.x)*2.53,this.tilt=ga(this.tilt+(n-this.pivot.y)*1.72,.038,1.476),this.pivot={x:t.x,y:n},this.update();else if(this.s.active){Math.hypot(t.x-this.pivot.x,n-this.pivot.y)>.009&&(this.dragged=!0);const a=this.cursor,r=t.x-a.x,s=t.z-a.z,o=Math.min(26,Math.max(1,Math.ceil(Math.hypot(r,s/this.camera.aspect)/.082)));for(let c=1;c<=o;c++){const l=this.hit(a.x+r*c/o,a.z+s*c/o+this.liftCorrection);l||(this.tip=void 0),this.s.stroke(l)}}this.cursor=t,e==="up"&&(this.s.end(),this.cursor=this.tip=void 0,this.rotating=!1)}}tick(e){this.timer+=e,this.timer>.082&&(this.s.rinseHeld(),this.timer=0)}}const Kv="data:audio/mpeg;base64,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lRBJKyypYejiWTEpHDmNUaAsLCkAbSz1IIyMNHNgOaCEWCkTlh9qyVIoiUejYf/7gsTrgNSVfTiHsNcC+TWmEPSPoeyRicejrxqnC8pddKkhON8yEjpkqKKWdXNfaDQRsESwrcNBoQgYXIpDWfEsQleyyjI2TM49WqZe/VaAkfD89SmAkqS6SBcWQmHMYCCOuDyaEozQBGBYIlIhLywOwFhuCRaDkDqkqiS5dKXDdYfNHwSk1c+4+YmJUMxFOkbpKBsTm3YBBoSVogrVKox+Z4+rJyUnD7SqaGTzVjnq2WmLuPatge9M9MET21W1ouSwnNN7La7QonVGwY6qok1DMpBSY1/qrfysMjXnRIUrGAgolEVBU6WEqz2DV54qvlXP+VpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7gMTmgdTFVy0GMM/CsbGkAMYOuKqqqqqqqqqqqqqqmZ3nmWkq8mlZWexHS9StghYXqB2HEqHuCUPYtBIroC51pcnH0EhrIglHohFsSXDJvlpJGB8MrPp4VbBFRE0FQ8jUhax0wTJsrVGWIgqHkahY6SCYhYJk49CsdQGkKW3BEVYaVrZXklVDQpGih9ny2OIiJc81GV5vuty8RFV3NRq/6z+vGt/Sak3Yaxqs1jkatZPVBQaCho94SfkRjWBJ6AoaPS1YxFVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//uCxKaD1MWY+gYke0AAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV",Yv="data:audio/mpeg;base64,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Z9N3YW7mwTpijkm9nMyZZzzmM1Kn4h85urkDNc2D5PGnmpHGJlFuhy7JZ2ZMpZcfbdv5wln4GvjKASFAKYWV2FQYYGYB1QQhFZBeM6ABIlDij3HW8gOga21lrrLmel+B4MvyxF/CNGShoHVeViqdkE2Hk9sfnxLSwIRKEKqpGhlRcIZZHpc26YnK0mn5idQLVLBh+UWQHG1x5YieRLmoIvfUsP1U1DLw2GFgof5A2hQMe1dQLHneZ3On//uCxPKAFAGXEu0YeMMONeBFphshS1pubLtoSyYmO3xhgqsAC+tcgwccIivhyDcyUQ73SMZYIwuZsCAMqyg8CBoBSUxEMVIVXjzGLO00VYUyBf4trLoFWymE6ytrPFD0IYGepY0slcYo1x7GJJiViueXMjGMmpjAXHh+sKtFpWcJxkhwJT3EI8LZUIyVTDxjypE26thUszsAam0o+tKJx6k3SMFsill87fubnwkRO2e4Bsq8/liO5yNS5HITAiZV/LswKNOq4JpAsEaIyBL5wMeVv7+jYXFwXvl8/md8/muGPG1MQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//uAxO0AFLGlCyywc4qksyCZhhqhVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUAAaiUzHJgUo8y0FkTirypoHHBpZY6tHQ1akzVDVqRtY5Ms/zsNQwJyZYatKhk1I2BoLEhqTNY4lgqGawxLBY7lMmpH2ORr//w1aOTLHGYMDQcSwWPS9ZUPyZY4zBgaDiWCw/2DTPRTJadUkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+4LEiIPNXWT/Qwxt6AAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=",Zv="data:audio/mpeg;base64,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VTmuKVSXUUVIrNx70OJ5fn5J4zGpRgzllkmZKXUMZXldVL2s5eys7VkKth7VIZH1v3VisJGPKpk+q2V+0jquv++7BekDAAHkmm4NgqQbGob0aaYmkKbwKMBXtMEBTxZK2NmL5NOcRuLXIGyIiUyPCILjw4GGFkLCiRZZtUZgdJW4//uAxKwC0dVlFg0wb8Ixs+JVpIqwzQiA3JJAgbPoSzbZ6Es1YhmqgedjqHyRSaZ8b7OIJxnVTQyQGMOQRIo1GQjK0HejpLdVMVURTK9qGNqq5zGS7NotlQ1zlbZnR+v0k1/+ph9SCAFOzaHR2MJgDKl4TcMMcAChPS1ZgF6INKVYy18LD2v7lDL008WIEY3RKMzTWIkhwoiKiI0S6hIIzYgLPXRokJtO0a5dDUX4wlNHj6bpZZM4hZiisqwgbbgiZZXZ1vW122Cr4O9Z83JylOVKjmbmZL98tVz9vJsp7fCmh7nkbWFX4pXuR+fzs/+gjuWqPAwIgm+DDEEIl4B5ASV9B3krVa0ZlsOPG6mDiMDUjctkU8HEyVnglPqCrYnOWYDgriOYD0OpbOyQfUqelNpI0878exOJ9yO1JT3NEsEECPOaqjk/oe6cqRu6Sqae7WUMC8Kw+xQm4nH3rpTpZ4aH1sy63az/WiM7/5f/+4LEyoJRtZ8QrSSxwjIy4dmUjniu+R9rGKadMAUBho4DhwIh0QEwGUcfOAiRFAGNufp/+7pAABi9pAAOcCDpmIBmbLRUtbqnS0Za0EuSPoFgiCYXDiOpeEpsxiOT1MZNntYBKSE5OTXDJGcnqU9w6fMXFzzSTmqJJGhJZGCSYBglvOucYlZGyOEtmYBiiXnKrm6aics3K7wk6LVs06JSUz6lknn1puzLVs4dlU84dptGoslpuHZW+crfVzLJOixsEtlFknrTcOSeYnKp5w7QqLCxZYKmjYUXJKySOFQoWOTZM0aKykxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+4LE6YETaUcOzDDPwr4z38mGGbGqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=";function Jv(i){const e=[Kv,Yv,Zv].map(u=>fetch(u).then(f=>f.arrayBuffer()).catch(()=>{})),t=[];let n,a=-1,r=0,s=0,o=0;const c=new Map;function l(){for(const[u,f]of c){const d=f.context.currentTime;f.gain.cancelScheduledValues(d),f.gain.setTargetAtTime(0,d,.012),u.stop(d+.056)}c.clear(),a=-1,r=s=0}return window.addEventListener("pagehide",l),document.addEventListener("visibilitychange",()=>{document.hidden&&l()}),(u,f,d=!1)=>{const h=i();if(!h||!f||document.hidden||h.state!=="running"){a!==-1&&l();return}if(!n){n=h.createBuffer(1,h.sampleRate*2,h.sampleRate);const g=n.getChannelData(0);for(let p=0;p<g.length;p++)g[p]=Math.random()*2-1;e.forEach(async(p,C)=>{const M=await p;if(M)try{t[C]=await h.decodeAudioData(M)}catch{}})}const x=h.currentTime;if(a!==u&&l(),d&&(s=x+.094),u>1&&x>s){a!==-1&&l();return}function _(g,p,C,M=!1){if(!h)return;const A=h.createBufferSource(),y=h.createGain(),S=h.createBiquadFilter();A.buffer=g,A.loop=M,A.playbackRate.value=C,S.type=M?"bandpass":"lowpass",S.frequency.value=[3800,1650,1340,4600][u],S.Q.value=.68,y.gain.value=0,y.gain.setTargetAtTime(p,x,.011),A.connect(S).connect(y).connect(h.destination),c.set(A,y),A.onended=()=>c.delete(A),A.start()}if(u<2&&a!==u&&_(n,u===0?.09:.058,1,!0),a=u,!(x<r))if(u<2)t[0]&&_(t[0],u===0?.32:.15,.92+Math.random()*.24),r=x+.48;else{const g=t[1+o++%2];g&&_(g,u===2?.76:.51,(u===2?.79:1.14)+Math.random()*.16),r=x+.244}}}const xr=2.35,Mu=i=>Math.max(0,Math.min(1,i)),_s=i=>{const e=Mu(i);return e*e*(3-2*e)};function Qv(i,e,t,n){const a=1-_s(i/xr),r=_s((i-.12)/1.62),s=_s((i-.44)/1.75),o=Math.sin(2*e)<0?-1:1;return{yaw:e+o*.49*a,tilt:t+(.225-t)*a*.63,edge:r<1?1.18*r-.09:2,points:s===1?n:Math.floor(n*s),locked:s===1}}function jv(i,e,t){let n,a,r,s=!1,o=!1,c=!1,l=!1,u=0,f=0,d=0,h=0,x=0,_=-1,g,p=2,C=!1,M=2,A=0,y=!1,S;function w(N,L=!1){s&&(d=-1/0,o=!0,p=N,C=L,r.setAttribute("aria-pressed",String(C)))}function v(N=!1){if(g===void 0)return;g=void 0;const L=N&&!C?y?Math.max(.06,Math.min(.94,p)):2:M,F=L!==M;M=L,w(M),F&&(i.yaw=u,i.tilt=f,i.frame(i.camera,i.camera.aspect),t(M,!1),S?.())}function b(N,L){n=N.closest("main").querySelector(".stage");const F=n.querySelector(".board");a=N.querySelector("#score"),r=document.createElement("button"),r.className="mud-compare",r.type="button",r.textContent=L,r.hidden=!0,n.append(r);const X=J=>{const W=F.getBoundingClientRect();w(Mu((J.clientX-W.left)/W.width))};for(const J of[F,r]){J.addEventListener("pointerdown",W=>{!s||g!==void 0||W.button!==0||(W.preventDefault(),g=W.pointerId,A=W.clientX,y=!1,J.setPointerCapture(g),J===r?w(2,!0):X(W))});for(const W of["pointercancel","pointerup","lostpointercapture"])J.addEventListener(W,$=>{$.pointerId===g&&(W==="pointerup"&&J===F&&y&&X($),v(W==="pointerup"&&J===F))})}F.addEventListener("pointermove",J=>{J.pointerId!==g||C||(y||(y=Math.abs(J.clientX-A)>=6),X(J))}),r.onkeydown=J=>{(J.key===" "||J.key==="Enter")&&(J.preventDefault(),w(2,!0))},r.onkeyup=()=>w(M),r.onblur=()=>{C&&w(M)};const K=()=>{v(),C&&w(M)};window.addEventListener("blur",K),document.addEventListener("visibilitychange",()=>{document.hidden&&K()})}function R(N){M=2,S=N,u=i.yaw,f=i.tilt,x=parseInt(a.textContent,10),l=matchMedia("(prefers-reduced-motion: reduce)").matches,s=o=!0,c=C=!1,_=-1,h=-1/0,p=2,a.setAttribute("aria-label",a.textContent),r.hidden=!1,r.setAttribute("aria-pressed","false"),d=l?-1/0:performance.now()}function D(N){if(!s||!o&&(h-d>=xr*1e3||N-h<30))return!1;const L=(N-d)/1e3,F=Qv(L,u,f,x);return i.yaw=F.yaw,i.tilt=F.tilt,i.frame(i.camera,i.camera.aspect),t(L>=xr?p:F.edge,C),F.points!==_&&(a.textContent=F.points+" / 100",!F.locked&&_>=0&&Math.floor(_/25)!==Math.floor(F.points/25)&&e("touch"),_=F.points),F.locked&&!c&&(c=!0,n.dataset.washSettled="",!document.hidden&&(l||L<=xr+.3)&&e("success")),h=N,o=!1,!0}function P(){s&&(s=!1,g=void 0,r.hidden=!0,S=void 0,delete n.dataset.washSettled,a.removeAttribute("aria-label"),i.yaw=u,i.tilt=f,t(2,!1))}return{bind:b,open:R,draw:D,close:P}}function $v(i,e){const t=new Dv,n=Hv(i,t),a=new Xv(t,n.van.outside);let r=0,s={},o=()=>{},c,l=!1;const u=(h,x=!1)=>n.draw(h,a.camera,a.point,a.direction,x),f=jv(a,e,(h,x)=>n.draw(0,a.camera,void 0,a.direction,x,h)),d=(h=!1)=>c?.(t.tool,!l&&t.active&&!!a.point&&!t.done,h);return{wash:t,view:a,showcase:f,attachAudio(h){c=Jv(h)},frameView(h,x){a.frame(h,x)},installReward(h,x,_){const g=Aa[x],p=h.querySelector(".play"),C=h.closest("main").querySelector(".stage");f.bind(h,g.compare);const M=document.createElement("div"),A=document.createElement("div");A.className="mud-kit",M.className="mud-actions",C.append(M),p.prepend(A);function y(D,P,N){const L=document.createElement("button");return L.type="button",L.textContent=P,D.append(L),L.onclick=()=>{a.busy||l||t.done||(N(),o(),e("touch"))},L}const S=y(M,"↶ "+g.undo,()=>t.undo()),w=y(M,"＋ "+g.zoom,()=>a.magnify(a.zoom>1?1:1.75)),v=y(M,g.wheel,()=>{t.mounted=!t.mounted,u(0)}),b=h.closest("main").querySelector("#sound");b&&M.append(b);const R=g.tools.map((D,P)=>{const N=y(A,D,()=>{t.tool=P}),L=document.createElement("i");return L.ariaHidden="true",N.prepend(L),N});o=()=>{S.disabled=!t.undoable,w.textContent=a.zoom>1?"↙ 1×":"＋ "+g.zoom,w.setAttribute("aria-pressed",String(a.zoom>1)),v.hidden=t.gift<0,v.setAttribute("aria-pressed",String(t.mounted)),R.forEach((D,P)=>D.setAttribute("aria-pressed",String(t.tool===P)))},a.bind(C.querySelector(".board"),o),Lv("van-wash",()=>s,()=>t.changed&&!a.busy&&t.gift<0&&!t.done,D=>{t.grant(D),o(),u(0)})(h,x,D=>{l=D,d(),_(D)}),o()},input(h,x){a.input(h,x),d(h==="move"),h!=="move"&&o()},tick(h,x){r+=h,a.tick(h),x||(d(),u(r),r=0)},reset(){t.reset(),a.reset(),s={},o(),u(0)},hint(h){const x=Aa[h];return a.zoom>1.01?x.pinch:t.changed?x.rotate:x.guide+" · "+x.rotate},canAdvance:()=>t.changed&&!a.busy,finishLabel:h=>Aa[h].photo,finish(){t.done=!0,d(),u(0)},singleAttemptFinished:()=>t.done,score:()=>t.score(),rework:{label:h=>Aa[h].edit,resume(){t.done=!1,a.update(),u(0),o()}}}}const ex=Object.freeze(Object.defineProperty({__proto__:null,createWash:$v},Symbol.toStringTag,{value:"Module"}));
